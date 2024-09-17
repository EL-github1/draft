// loading javascript library  
import cheerio from 'cheerio'
import Browser from 'webextension-polyfill'
import { Config } from '../tools/configManager'
//import puppeteer from 'puppeteer-core'; // Import puppeteer-core instead of puppeteer
import axios from 'axios';
//import { Response } from 'node-fetch'; // for retry function Import Response type if you are using fetch for HTTP requests

// the url site for ncbi gene inquery 
const BASE_URL = 'https://www.ncbi.nlm.nih.gov/nuccore/';
const PubMed_URL = 'https://pubmed.ncbi.nlm.nih.gov/';
const LitVar_variant_URL = 'https://www.ncbi.nlm.nih.gov/research/litvar2-api/variant/autocomplete/';
const LitVar_PMC_URL = 'https://www.ncbi.nlm.nih.gov/research/litvar2-api/variant/get/';
// set up the data structure


export interface SearchRequest {
    query: string | undefined
    userConfig: Config
}

export interface SearchResponse {
    status: number
    html: string
    url: string
}

export interface AccessionSearchResult {
    title: string
    body: string
    nt_length: string
    url: string
}

export interface PubMedSearchResult {
    title: string
    body: string
    url: string
}

export interface LitVarSearchResult {
    title: string
    body: string
    url: string
}

export interface SearchResult {
    title: string
    body: string
    nt_length: string
    url: string
}

//  a function take the query (usually gene name) and inquery the gene seqeunces from ncbi nuccore, which will return whole html document
// AccessionSearchRequest feed the getHtml

export async function getAccessionNumbersByOrganismAndGene({ query, userConfig }: SearchRequest): Promise<AccessionSearchResult[]> {
    const { sequenceLengthUp, sequenceLengthLow, numberGene } = userConfig;

    // Split the query to get gene and organism (assuming query is in the format 'gene,organism')
   // const [gene, organism] = query.split(',');

    // Default page size
    const pageSize = numberGene || 1;

    try {
        // Construct the search term with organism and gene
        //const searchTerm = `${encodeURIComponent(gene)}[Gene] AND ${encodeURIComponent(organism)}[Organism]`;
        const searchTerm = `${encodeURIComponent(query)}`;
        // Search for sequences
        const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=nuccore&term=${searchTerm}&retmax=${pageSize}&retmode=xml`;
        console.log('searchUrl   '+searchUrl);
        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.text();
        const searchParser = new DOMParser();
        const searchXml = searchParser.parseFromString(searchData, 'text/xml');
        const idList = Array.from(searchXml.querySelectorAll('Id')).map(id => id.textContent);
        console.log("idList length: " + idList.length.toString());

        if (idList.length === 0) {
            console.log('No sequences found.');
            return [];
        }

        // Fetch detailed information including lengths
        const ids = idList.slice(0,5).join(',');
        const fetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&id=${ids}&rettype=gb&retmode=xml`;
        const fetchResponse = await fetch(fetchUrl);
        console.log('searchUrl   '+fetchUrl);
        const fetchData = await fetchResponse.text();
        const fetchXml = searchParser.parseFromString(fetchData, 'text/xml');

        // Extract accession numbers and lengths
       // Fetch detailed information including lengths
       for (const seq of fetchXml.querySelectorAll('GBSeq')) {
        const accession = seq.querySelector('GBSeq_accession-version')?.textContent;
        const length = parseInt(seq.querySelector('GBSeq_length')?.textContent, 10);
        const title = seq.querySelector('GBSeq_definition')?.textContent || '';
        const url = `https://www.ncbi.nlm.nih.gov/nuccore/${accession}`;
        console.log(length)
        if (accession && length > 500 && length < 50000) {
            console.log("acc")
            console.log(accession)
            return [{'title': title,'body': accession,'nt_length': length,'url': url}];
        }
    }

    // Return null if no result meets the criteria
    return [];

    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
}

export async function getHtmlAccessionNumberSearch({ query, userConfig }: SearchRequest): Promise<SearchResponse> {

    let sequenceLengthUp = userConfig.sequenceLengthUp;
    let sequenceLengthLow = userConfig.sequenceLengthLow;
    let numberGene = userConfig.numberGene;

    const params = new URLSearchParams();
    params.set('term', query || ''); // Set query if it's defined, otherwise set an empty string
    //params.set('slen', `${sequenceLengthLow}:${sequenceLengthUp}`);
    params.set('EntrezSystem2.PEntrez.Nuccore.Sequence_ResultsPanel.Sequence_DisplayBar.slen', `500:50000`);
    params.set('EntrezSystem2.PEntrez.Nuccore.Sequence_ResultsPanel.Sequence_DisplayBar.PageSize', numberGene.toString());
    params.set('EntrezSystem2.PEntrez.Nuccore.Sequence_ResultsPanel.Sequence_DisplayBar.sSort', 'SLEN');
    console.log(`getHtmlAccessionNumberSearch`)
    console.log(`${BASE_URL}?${params.toString()}`)
    console.log(`getHtmlAccessionNumberSearch`)
    const response = await fetch(`${BASE_URL}?${params.toString()}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
    }

    return { status: response.status, html: await response.text(), url: response.url };
}
export async function getHtmlPubMedSearch({ query, userConfig }: SearchRequest): Promise<SearchResponse> {
    
    //const params = new URLSearchParams({ 'term': query, 'format': 'abstract'})
    const params = new URLSearchParams();
    if(query)  params.append('term', query);
    params.append('format', 'abstract');

    let numberResults = userConfig.numberPubMedResults

    const response = await fetch(`${PubMed_URL}?${params.toString()}`)
    console.log("in getHtmlPubMedSearch "+response.text.toString())
    if (!response.ok) {
        console.log("in getHtmlPubMedSearch error :"+response.status.toString())
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
    }
    console.log("in getHtmlPubMedSearch status is"+response.status.toString())
    return { status: response.status, html: await response.text(), url: response.url }
}

//  a function take the query (usually gene name) and inquery the gene seqeunces from ncbi nuccore, which will return whole html document
// SearchRequest feed the getHtml

export async function getHtmlPubMedVarSearch({ query, userConfig }: SearchRequest): Promise<SearchResponse> {
    
    let pubmed_literature_link = "https://pubmed.ncbi.nlm.nih.gov/"+query;
    const response = await fetch(pubmed_literature_link);

    if (!response.ok) {
        console.log("in getHtmlPubMedVarSearch error :"+response.status.toString())
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
    }

    return { status: response.status, html: await response.text(), url: response.url }
}

//%%%%%Back ground Call ABOVE %%%%%%
// a function take the query (usually gene name) and inquery the gene seqeunces from ncbi nuccore, which will return whole html document
// SearchRequest feed the getHtml

export function htmlTo_AccessionNumber_SearchResults(html: string, userConfig: Config): AccessionSearchResult[] {
    const $ = cheerio.load(html);
    const results: AccessionSearchResult[] = [];
    let numResults = userConfig.accessionnumResults
    let sequenceLengthUp = userConfig.sequenceLengthUp
    let resultsAdded = 0;
    
    // Iterate through each ".rprt" element
    $('.rprt').each((index, rprtElement) => {
        // if (resultsAdded >= numResults) {
        //     // If the desired number of results has been reached, exit the loop
        //     return false; // This breaks out of the .each() loop
        // }

        // Retrieve text from the "rprt" class element
        const rprtText = $(rprtElement).text().trim();

        // Retrieve text from the "resc" class element within the parent element
        const rescText = $(rprtElement).find('.resc').text().trim();
        const accession_number = $(rprtElement).find('.resc dd').first().text().trim();
        const nt_length = $(rprtElement).find('.desc').text().trim();
        const title = $(rprtElement).find('.title');
        const titleText = title.text().trim();
        
        // Convert nt_length to a number
        const ntLengthNumber = parseInt(nt_length, 10);

        // Check if nt_length is within the specified limit
        if (!isNaN(ntLengthNumber) && ntLengthNumber <= sequenceLengthUp) {
            // Retrieve "href" attribute at "a" element within the parent element
            const hrefAttribute = $(rprtElement).closest('.rprt').find('a').attr('href');

            // Add the result to the array
            results.push({
                title: titleText,
                body: accession_number,
                nt_length: nt_length,
                url: extractRealUrl(title.attr('href') ?? ''),
            });

            // Increment the counter for results added
            resultsAdded++;
        }
    });

    return results;
}
//  a function take the query (usually gene name) and inquery the gene seqeunces from ncbi nuccore, which will return whole html document
// SearchRequest feed the getHtml
export async function getHtmlVariantSearch({ query, userConfig }: SearchRequest): Promise<SearchResponse> {
    

    const params = new URLSearchParams();
    if(query)  params.append('query', query);
    
    let numberResults = userConfig.numberPubMedResults

    const response = await fetch(`${LitVar_variant_URL}?${params.toString()}`)
    console.log("in getHtmlVariantSearch "+response.text.toString())
    if (!response.ok) {
        console.log("in getHtmlVariantSearch error :"+response.status.toString())
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
    }
    console.log("in getHtmlVariantSearch status is"+response.status.toString())
    return { status: response.status, html: await response.text(), url: response.url }
}
export async function getHtmlPMCSearch({ query, userConfig }: SearchRequest): Promise<SearchResponse> {
   

    //const response = await fetch("https://www.ncbi.nlm.nih.gov/research/litvar2-api/variant/get/litvar@rs113488022%23%23/publications");
    const encodedQuery = encodeURIComponent(query);
    let url = `https://www.ncbi.nlm.nih.gov/research/litvar2-api/variant/get/${encodedQuery}/publications`;
    const response = await fetch(url);


    if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
    }

    return { status: response.status, html: await response.text(), url: response.url }
}

function htmlTo_PubMed_SearchResults(html: string, userConfig: Config ): PubMedSearchResult[] {
    const $ = cheerio.load(html);
    const results: PubMedSearchResult[] = [];
    let numResults = userConfig.numberPubMedResults
    // Counter to keep track of the number of results added
    //let resultsAdded = 0;
    
    // Iterate through each ".rprt" element
    $('.results-article').each((index, article) => {

        // if (resultsAdded >= numResults) {
        //     // If the desired number of results has been reached, exit the loop
        //     return false; // This breaks out of the .each() loop
        // }

        // Retrieve text from the "rprt" class element
        const ArticleText = $(article).text().trim();
        console.log("articleText  "+article)
        // Retrieve text from the "resc" class element within the parent element
        var article_link = $(article).find('.full-text-links-list').find('a').attr('href');
        console.log("article link "+article_link)
        const article_abstract = $(article).find('.abstract').text().trim().replace(/\s+/g, ' ');
        console.log("article_abstract  "+article_abstract)
        const article_title = $(article).find('.heading-title').first().text().trim();
        console.log("title  "+ article_title)

        // Convert nt_length to a number
        // Check if nt_length is within the specified limit
        if (0 <= numResults) {
            // Retrieve "href" attribute at "a" element within the parent element
            const hrefAttribute = $(article).closest('docsum-title').find('a').attr('href');

            // Add the result to the array
            results.push({
                title: article_title,
                body: article_abstract,
                url: extractRealUrl(article_link ?? ''),
            });

            // Increment the counter for results added
            //resultsAdded++;
        }
    });

    return results;
}


export function htmlTo_Single_PubMedLiterature_SearchResults(html: string, userConfig: Config ): PubMedSearchResult {
    const $ = cheerio.load(html);
    let results: PubMedSearchResult;
    // Counter to keep track of the number of results added
    //let resultsAdded = 0;

    let ArticleText = $('.abstract').find('#eng-abstract').text().trim();
    let  article_links =$('a.id-link').map((index, element) => $(element).attr('href')).get();
    let  article_link = article_links[0];
    let article_title = $('.heading-title').text().trim();
    results={ title:article_title, body:ArticleText, url: article_link };
    return results;
}
//SEND to BACK GROUND 
export async function educationDemo() {
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "educationDemo"
    })
}

// check bg.ts =>a function which carries out websearch for ncbi nncore and process the html files into data structures defined on line 25
export async function accessionSearch(search: SearchRequest, userConfig: Config ): Promise<AccessionSearchResult[]> {
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "getHtmlAccessionNumberSearch",
        search
    })

    let results: AccessionSearchResult[] = [];
    let numResults = userConfig.accessionnumResults
    let sequenceLengthUp = userConfig.sequenceLengthUp

    console.log(response.url.toString())
    if (response.url.startsWith(BASE_URL)) 
    {

        results = htmlTo_AccessionNumber_SearchResults(response.html, userConfig)
        console.log("in accessionSearch, number of result found: "+results.length);
        if(results.length==0)
        {
            return [{
                title: "Title_Error_In_accessionSearch",
                body: "Error_In_accessionSearch",
                nt_length: "0",
                url: ""
            }]
        }
    } 
    else 
    {
        console.log("in webSearch, the response url doesn't start as default: "+results.length);
        return [{
            title: "Title_Error_In_accessionSearch",
            body: "Error_In_accessionSearch",
            nt_length: "0",
            url: ""
        }]
    }

    return results
}


// check bg.ts =>a function which carries out websearch for ncbi nncore and process the html files into data structures defined on line 25
export async function pubmedSearch(search: SearchRequest , userConfig: Config): Promise<PubMedSearchResult[]> {
   
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "getHtmlPubMedSearch",
        search
    })

    let results: PubMedSearchResult[] = [];

    console.log("in pubmedSearch response URL is "+ response.url)
    if (response.url.startsWith(PubMed_URL)) 
    {
        console.log("in pubmedSearch, number of result found: ");
        results = htmlTo_PubMed_SearchResults(response.html, userConfig)
        //console.log("in webSearch, number of result found: "+results.length);
    } 
    else 
    {
        console.log("in pubmedSearch, number of result not found:");

        return [{
            title: "Title_Error_In_PubMedSearch",
            body: "Error_In_accessionSearch",
            url: ""
        }]
    }

    return results
}

// FOR EACH PAGE PUBMED
// check bg.ts =>a function which carries out websearch for ncbi nncore and process the html files into data structures defined on line 25
export async function pubmedVarSearch(search: SearchRequest , userConfig: Config): Promise<PubMedSearchResult> {
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "getHtmlPubMedVarSearch",
        search
    })

    let result: PubMedSearchResult ;

    console.log("in pubmedVarSearch  response URL is "+ response.url.toString())
    if (response.url.startsWith(PubMed_URL)) 
    {
        console.log("in pubmedVarSearch,html  result found: "+response.url);
        result = htmlTo_Single_PubMedLiterature_SearchResults(response.html, userConfig)
        console.log("in pubmedVarSearch, number of result found: results[0]['url'] "+result['url'].toString());
    } 
    else 
    {
        console.log("in pubmedVarSearch, number of result not found:");
        return {
            title: "Title_Error_In_pubmedVarSearch response link PubMed_URL",
            body: "Error_In_pubmedVarSearch response link PubMed_URL",
            url: ""
        }
    }
    console.log("in  pubmedVarSearch end, parsing html found ==========: "+result['url'].toString());
    return result
}

export async function LitVarSearch(search: SearchRequest, userConfig: Config): Promise<string> {
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "getHtmlVariantSearch",
        search
    });

    let varid: string = "";

    if (response.url.startsWith(LitVar_variant_URL)) {
        //alert("LitVarSearch");

        // Explicitly specify the type of VarObjs
        let VarObjs: { [key: string]: { _id: string } }= JSON.parse(response.html);

        Object.keys(VarObjs).forEach((key: string) => {
            const value = VarObjs[key];
            const name = value._id;
            console.log("Name: " + name);
        });

        const keys: string[] = Object.keys(VarObjs);

        if (keys.length > 0) {
            const firstKey: string = keys[0];
            const firstValue = VarObjs[firstKey];
            console.log("first key");
            console.log(firstValue['_id']);
            varid = firstValue['_id'];
        }
        console.log("leaving LitVarSearch");
    } else {
        console.log("in LitVarSearch, number of results not found:");
        return "";
    }

    return varid;
}

// check bg.ts =>a function which carries out websearch for ncbi nncore and process the html files into data structures defined on line 25

export async function LitPMCSearch(search: SearchRequest, userConfig: Config): Promise<string[] > {

    console.log("LitPMCSearch");
    const response: SearchResponse = await chrome.runtime.sendMessage({
        type: "getHtmlPMCSearch",
        search
    });

    let pmcid: string | undefined = "None";
    let VarObjs: { [key: string]: [string] } = {};// Use string | number based on your requirements
    let pmcids: string[]=[];
    if(response.url!="")
    {
        if (response.url.startsWith(LitVar_PMC_URL)) {
            VarObjs = JSON.parse(response.html);
            console.log(response.html);
            const keys = Object.keys(VarObjs) as string[];
    
            if (keys.length > 0) {
                const pmcidKey = keys[0] as keyof typeof VarObjs; // Explicitly specify the type
                pmcids = VarObjs[pmcidKey];
                console.log("LitPMCSearch pmcid Key" + pmcids);
            }
            console.log("LitPMCSearch end " + VarObjs);
        } else {
            console.log("in LitVarSearch, number of result not found:");
            return [];
        }
    }


    return pmcids; // Ensure the return type is a string
}


// a function retrieve the url with a pattern matched information 
function extractRealUrl(url: string): string {
    const match = url.match(/RU=([^/]+)/)
    if (match && match[1]) {
        return decodeURIComponent(match[1])
    }
    return url
}


function generateURL(accessionNumber: string): string {
    const baseURL = "https://www.ncbi.nlm.nih.gov/tools/primer-blast/?INPUT_SEQUENCE=";
    const encodedAccessionNumber = encodeURIComponent(accessionNumber);
    return `${baseURL}${encodedAccessionNumber}`;
}

export async function processResults(results: SearchResult[]): Promise<SearchResult[]> {
    const processedResults: SearchResult[] = [];

    for (const result of results) {
        const { title, body, nt_length} = result;
        const url = generateURL(body); // Use the accession number from the 'body' field
        
        processedResults.push({
            title: title,
            body: body,
            nt_length: nt_length,
            url: url,
        });
    }

    return processedResults;
}


export async function submitPrimerBLAST_data_return(input_accession: string ) {

    if(! input_accession)
    {
        alert( "no accession number is found in the input of submitPrimerBLAST_data_return");
        return 
    }
    else
    {
        alert( "the accession number is found in the input of submitPrimerBLAST_data_return "+input_accession);
    }

    const url = 'https://www.ncbi.nlm.nih.gov/tools/primer-blast/primertool.cgi';
    const formData = new URLSearchParams();
    formData.append('INPUT_SEQUENCE', 'GAATTCCCCCAACAGAGCCAAGCTCTCCATCTAGTGGACAGGGAAGCTAGCAGCAAACCTTCCCTTCACTACAAAACTTCATTGCTTGGCCAAAAAGAGAGTTAATTCAATGTAGACATCTATGTAGGCAATTAAAAACCTATTGATGTATAAAACAGTTTGCATTCATGGAGGGCAACTAAATACATTCTAGGACTTTATAAAAGATCACTTTTTATTTATGCACAGGGTGGAACAAGATGGATTATCAAGTGTCAAGTCCAATCTATGACATCAATTATTATACATCGGAGCCCTGCCAAAAAATCAATGTGAAGCAAATCGCAGCCCGCCTCCTGCCTCCGCTCTACTCACTGGTGTTCATCTTTGGTTTTGTGGGCAACATGCTGGTCATCCTCATCCTGATAAACTGCAAAAGGCTGAAGAGCATGACTGACATCTACCTGCTCAACCTGGCCATCTCTGACCTGTTTTTCCTTCTTACTGTCCCCTTCTGGGCTCACTATGCTGCCGCCCAGTGGGACTTTGGAAATACAATGTGTCAACTCTTGACAGGGCTCTATTTTATAGGCTTCTTCTCTGGAATCTTCTTCATCATCCTCCTGACAATCGATAGGTACCTGGCTGTCGTCCATGCTGTGTTTGCTTTAAAAGCCAGGACGGTCACCTTTGGGGTGGTGACAAGTGTGATCACTTGGGTGGTGGCTGTGTTTGCGTCTCTCCCAGGAATCATCTTTACCAGATCTCAAAAAGAAGGTCTTCATTACACCTGCAGCTCTCATTTTCCATACA');//
    //formData.append('INPUT_SEQUENCE', input_accession);//
    formData.append('SEQFILE', '');
    formData.append('PRIMER5_START', '');
    formData.append('PRIMER5_END', '');
    formData.append('PRIMER3_START', '');
    formData.append('PRIMER3_END', '');
    formData.append('PRIMER_LEFT_INPUT', '');
    formData.append('PRIMER_RIGHT_INPUT', '');
    formData.append('PRIMER_PRODUCT_MIN', '70');
    formData.append('PRIMER_PRODUCT_MAX', '1000');
    formData.append('PRIMER_NUM_RETURN', '10');
    formData.append('PRIMER_MIN_TM', '57.0');
    formData.append('PRIMER_OPT_TM', '60.0');
    formData.append('PRIMER_MAX_TM', '63.0');
    formData.append('PRIMER_MAX_DIFF_TM', '3');
    formData.append('PRIMER_ON_SPLICE_SITE', '0');
    formData.append('SPLICE_SITE_OVERLAP_5END', '7');
    formData.append('SPLICE_SITE_OVERLAP_3END', '4');
    formData.append('SPLICE_SITE_OVERLAP_3END_MAX', '8');
    formData.append('SPAN_INTRON', '');
    formData.append('MIN_INTRON_SIZE', '1000');
    formData.append('MAX_INTRON_SIZE', '1000000');
    formData.append('SEARCH_SPECIFIC_PRIMER', 'on');
    formData.append('SEARCHMODE', '0');
    formData.append('PRIMER_SPECIFICITY_DATABASE', 'refseq_mrna');
    formData.append('CUSTOMSEQFILE', '');
    formData.append('EXCLUDE_XM', '');
    formData.append('EXCLUDE_ENV', '');
    formData.append('ORGANISM', 'Homo sapiens');
    formData.append('slctOrg', '');
    formData.append('ENTREZ_QUERY', '');
    formData.append('TOTAL_PRIMER_SPECIFICITY_MISMATCH', '1');
    formData.append('PRIMER_3END_SPECIFICITY_MISMATCH', '1');
    formData.append('MISMATCH_REGION_LENGTH', '5');
    formData.append('TOTAL_MISMATCH_IGNORE', '6');
    formData.append('MAX_TARGET_SIZE', '4000');
    formData.append('ALLOW_TRANSCRIPT_VARIANTS', '');
    formData.append('NEWWIN', '');           
    formData.append('SHOW_SVIEWER', 'on');
    formData.append('HITSIZE', '50000');
    formData.append('EVALUE', '30000');
    formData.append('WORD_SIZE', '7');
    formData.append('MAX_CANDIDATE_PRIMER', '500');
    formData.append('NUM_TARGETS', '20');
    formData.append('NUM_TARGETS_WITH_PRIMERS', '1000');
    formData.append('MAX_TARGET_PER_TEMPLATE', '100');
    formData.append('PRODUCT_MIN_TM', '');
    formData.append('PRODUCT_OPT_TM', '');
    formData.append('PRODUCT_MAX_TM', '');
    formData.append('PRIMER_MIN_SIZE', '15');
    formData.append('PRIMER_OPT_SIZE', '20');
    formData.append('PRIMER_MAX_SIZE', '25');
    formData.append('PRIMER_MIN_GC', '20.0');
    formData.append('PRIMER_MAX_GC', '80.0');
    formData.append('GC_CLAMP', '0');
    formData.append('POLYX', '5');
    formData.append('PRIMER_MAX_END_STABILITY', '9');
    formData.append('PRIMER_MAX_END_GC', '5');
    formData.append('TH_OLOGO_ALIGNMENT', '');     
    formData.append('TH_TEMPLATE_ALIGNMENT', '');      
    formData.append('PRIMER_MAX_TEMPLATE_MISPRIMING_TH', '40.00');
    formData.append('PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH', '70.00');
    formData.append('PRIMER_MAX_SELF_ANY_TH', '45.0');
    formData.append('PRIMER_MAX_SELF_END_TH', '35.0');
    formData.append('PRIMER_PAIR_MAX_COMPL_ANY_TH', '45.0');
    formData.append('PRIMER_PAIR_MAX_COMPL_END_TH', '35.0');
    formData.append('PRIMER_MAX_HAIRPIN_TH', '24.0');
    formData.append('PRIMER_MAX_TEMPLATE_MISPRIMING', '12.00');
    formData.append('PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING', '24.00');
    formData.append('SELF_ANY', '8.00');
    formData.append('SELF_END', '3.00');
    formData.append('PRIMER_PAIR_MAX_COMPL_ANY', '8.00');
    formData.append('PRIMER_PAIR_MAX_COMPL_END', '3.00');
    formData.append('EXCLUDED_REGIONS', '');
    formData.append('OVERLAP', '');
    formData.append('OVERLAP_5END', '7');
    formData.append('OVERLAP_3END', '4');
    formData.append('MONO_CATIONS', '50.0');
    formData.append('DIVA_CATIONS', '1.5');
    formData.append('CON_DNTPS', '0.6');
    formData.append('SALT_FORMULAR', '1');
    formData.append('TM_METHOD', '1');
    formData.append('CON_ANEAL_OLIGO ', '50.0');
    formData.append('NO_SNP', '');    
    formData.append('PRIMER_MISPRIMING_LIBRARY', 'AUTO');
    formData.append('LOW_COMPLEXITY_FILTER', 'on');
    formData.append('PICK_HYB_PROBE', '');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_SIZE', '18');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_SIZE', '20');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_SIZE', '27');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_TM', '57.0');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_TM', '60.0');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_TM', '63.0');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_GC', '20.0');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT', '50');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_GC ', '80.0');
    formData.append('NEWWIN', 'on');
    formData.append('SHOW_SVIEWER', 'on');

    var submitPrimerBLAST_primer_result :string =""
    try {
        const response = await axios.post(url, formData.toString(), {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        submitPrimerBLAST_primer_result =  response.data;
  
    } catch (error) {
        console.log('submitPrimerBLAST_primer_result :-', error);
    }
    return submitPrimerBLAST_primer_result 
}


function getMetaInnerText(htmlString: string) 
{
    var parser = new DOMParser();
    var doc = parser.parseFromString(htmlString, 'text/html');
    var metaElements = doc.getElementsByTagName('META');
    var metaInnerText = '';

    for (var i = 0; i < metaElements.length; i++) 
    {
        var name = metaElements[i].getAttribute('name');
        var content = metaElements[i].getAttribute('CONTENT')!.toString();//;
        if (content.indexOf("URL")>0) 
        {
            metaInnerText = content.replace(/^20; URL=/, '');;
        }
    }

    return metaInnerText;
}

// a function execpt input accession number and return the link for primer 
// 
export async function submitPrimerBLAST_link_return(input_accession: string) {
    
    const url = 'https://www.ncbi.nlm.nih.gov/tools/primer-blast/primertool.cgi';
    const formData = new URLSearchParams();
    //formData.append('INPUT_SEQUENCE', 'GAATTCCCCCAACAGAGCCAAGCTCTCCATCTAGTGGACAGGGAAGCTAGCAGCAAACCTTCCCTTCACTACAAAACTTCATTGCTTGGCCAAAAAGAGAGTTAATTCAATGTAGACATCTATGTAGGCAATTAAAAACCTATTGATGTATAAAACAGTTTGCATTCATGGAGGGCAACTAAATACATTCTAGGACTTTATAAAAGATCACTTTTTATTTATGCACAGGGTGGAACAAGATGGATTATCAAGTGTCAAGTCCAATCTATGACATCAATTATTATACATCGGAGCCCTGCCAAAAAATCAATGTGAAGCAAATCGCAGCCCGCCTCCTGCCTCCGCTCTACTCACTGGTGTTCATCTTTGGTTTTGTGGGCAACATGCTGGTCATCCTCATCCTGATAAACTGCAAAAGGCTGAAGAGCATGACTGACATCTACCTGCTCAACCTGGCCATCTCTGACCTGTTTTTCCTTCTTACTGTCCCCTTCTGGGCTCACTATGCTGCCGCCCAGTGGGACTTTGGAAATACAATGTGTCAACTCTTGACAGGGCTCTATTTTATAGGCTTCTTCTCTGGAATCTTCTTCATCATCCTCCTGACAATCGATAGGTACCTGGCTGTCGTCCATGCTGTGTTTGCTTTAAAAGCCAGGACGGTCACCTTTGGGGTGGTGACAAGTGTGATCACTTGGGTGGTGGCTGTGTTTGCGTCTCTCCCAGGAATCATCTTTACCAGATCTCAAAAAGAAGGTCTTCATTACACCTGCAGCTCTCATTTTCCATACA');//
    formData.append('INPUT_SEQUENCE', input_accession);//
    formData.append('SEQFILE', '');
    formData.append('PRIMER5_START', '');
    formData.append('PRIMER5_END', '');
    formData.append('PRIMER3_START', '');
    formData.append('PRIMER3_END', '');
    formData.append('PRIMER_LEFT_INPUT', '');
    formData.append('PRIMER_RIGHT_INPUT', '');
    formData.append('PRIMER_PRODUCT_MIN', '70');
    formData.append('PRIMER_PRODUCT_MAX', '1000');
    formData.append('PRIMER_NUM_RETURN', '10');
    formData.append('PRIMER_MIN_TM', '57.0');
    formData.append('PRIMER_OPT_TM', '60.0');
    formData.append('PRIMER_MAX_TM', '63.0');
    formData.append('PRIMER_MAX_DIFF_TM', '3');
    formData.append('PRIMER_ON_SPLICE_SITE', '0');
    formData.append('SPLICE_SITE_OVERLAP_5END', '7');
    formData.append('SPLICE_SITE_OVERLAP_3END', '4');
    formData.append('SPLICE_SITE_OVERLAP_3END_MAX', '8');
    formData.append('SPAN_INTRON', '');
    formData.append('MIN_INTRON_SIZE', '1000');
    formData.append('MAX_INTRON_SIZE', '1000000');
    formData.append('SEARCH_SPECIFIC_PRIMER', 'on');
    formData.append('SEARCHMODE', '0');
    formData.append('PRIMER_SPECIFICITY_DATABASE', 'refseq_mrna');
    formData.append('CUSTOMSEQFILE', '');
    formData.append('EXCLUDE_XM', '');
    formData.append('EXCLUDE_ENV', '');
    formData.append('ORGANISM', 'Homo sapiens');
    formData.append('slctOrg', '');
    formData.append('ENTREZ_QUERY', '');
    formData.append('TOTAL_PRIMER_SPECIFICITY_MISMATCH', '1');
    formData.append('PRIMER_3END_SPECIFICITY_MISMATCH', '1');
    formData.append('MISMATCH_REGION_LENGTH', '5');
    formData.append('TOTAL_MISMATCH_IGNORE', '6');
    formData.append('MAX_TARGET_SIZE', '4000');
    formData.append('ALLOW_TRANSCRIPT_VARIANTS', '');
    formData.append('NEWWIN', '');           
    formData.append('SHOW_SVIEWER', 'on');
    formData.append('HITSIZE', '50000');
    formData.append('EVALUE', '30000');
    formData.append('WORD_SIZE', '7');
    formData.append('MAX_CANDIDATE_PRIMER', '500');
    formData.append('NUM_TARGETS', '20');
    formData.append('NUM_TARGETS_WITH_PRIMERS', '1000');
    formData.append('MAX_TARGET_PER_TEMPLATE', '100');
    formData.append('PRODUCT_MIN_TM', '');
    formData.append('PRODUCT_OPT_TM', '');
    formData.append('PRODUCT_MAX_TM', '');
    formData.append('PRIMER_MIN_SIZE', '15');
    formData.append('PRIMER_OPT_SIZE', '20');
    formData.append('PRIMER_MAX_SIZE', '25');
    formData.append('PRIMER_MIN_GC', '20.0');
    formData.append('PRIMER_MAX_GC', '80.0');
    formData.append('GC_CLAMP', '0');
    formData.append('POLYX', '5');
    formData.append('PRIMER_MAX_END_STABILITY', '9');
    formData.append('PRIMER_MAX_END_GC', '5');
    formData.append('TH_OLOGO_ALIGNMENT', '');     
    formData.append('TH_TEMPLATE_ALIGNMENT', '');      
    formData.append('PRIMER_MAX_TEMPLATE_MISPRIMING_TH', '40.00');
    formData.append('PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH', '70.00');
    formData.append('PRIMER_MAX_SELF_ANY_TH', '45.0');
    formData.append('PRIMER_MAX_SELF_END_TH', '35.0');
    formData.append('PRIMER_PAIR_MAX_COMPL_ANY_TH', '45.0');
    formData.append('PRIMER_PAIR_MAX_COMPL_END_TH', '35.0');
    formData.append('PRIMER_MAX_HAIRPIN_TH', '24.0');
    formData.append('PRIMER_MAX_TEMPLATE_MISPRIMING', '12.00');
    formData.append('PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING', '24.00');
    formData.append('SELF_ANY', '8.00');
    formData.append('SELF_END', '3.00');
    formData.append('PRIMER_PAIR_MAX_COMPL_ANY', '8.00');
    formData.append('PRIMER_PAIR_MAX_COMPL_END', '3.00');
    formData.append('EXCLUDED_REGIONS', '');
    formData.append('OVERLAP', '');
    formData.append('OVERLAP_5END', '7');
    formData.append('OVERLAP_3END', '4');
    formData.append('MONO_CATIONS', '50.0');
    formData.append('DIVA_CATIONS', '1.5');
    formData.append('CON_DNTPS', '0.6');
    formData.append('SALT_FORMULAR', '1');
    formData.append('TM_METHOD', '1');
    formData.append('CON_ANEAL_OLIGO ', '50.0');
    formData.append('NO_SNP', '');    
    formData.append('PRIMER_MISPRIMING_LIBRARY', 'AUTO');
    formData.append('LOW_COMPLEXITY_FILTER', 'on');
    formData.append('PICK_HYB_PROBE', '');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_SIZE', '18');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_SIZE', '20');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_SIZE', '27');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_TM', '57.0');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_TM', '60.0');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_TM', '63.0');
    formData.append('PRIMER_INTERNAL_OLIGO_MIN_GC', '20.0');
    formData.append('PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT', '50');
    formData.append('PRIMER_INTERNAL_OLIGO_MAX_GC ', '80.0');
    formData.append('NEWWIN', 'on');
    formData.append('SHOW_SVIEWER', 'on');

    let submitPrimerBLAST_primer_result:string = '';
    if(! input_accession)
    {
        console.log( "no accession number is founnd in the input of submitPrimerBLAST_link_return");
        return 
    }
    else
    {
        console.log( "the accession number is found in the input of submitPrimerBLAST_link_return "+input_accession);
    }
    try {

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: formData.toString()
        });

        if (response.ok) 
        {
            const responseData = await response.text(); // Assuming the response is JSON, change this if response is different
            console.log('in submitPrimerBLAST_link_return Response Data:'+responseData);
            submitPrimerBLAST_primer_result =getMetaInnerText(responseData.toString())  
        }
        else 
        {
            alert('in submitPrimerBLAST_link_return function-HTTP Error:'+response.status.toString());
            throw new Error(`HTTP Error! status: ${response.status}`);
        }
    } 
    catch (error) 
    {
        alert('in submitPrimerBLAST_link_return function-Error:');
    }
    return submitPrimerBLAST_primer_result 
}









