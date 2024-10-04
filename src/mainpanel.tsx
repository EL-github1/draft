import { h, render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { ControlbarPopup } from './components/ControlbarPopup'; // Import the Controlbar component
import createInsertionRoot from './tools/createInsertionRoot'


import Browser from "webextension-polyfill"
import './style/base.css'
import './tailwind.min.css'
import { getConfig, Config, updateConfig} from './tools/configManager'
import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getAccessionNumbersByOrganismAndGene, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './content-scripts/triggerSearch'
import createInsertionRoot from './tools/createInsertionRoot'
import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer , compilePrompt_primer_designer_education, } from './tools/promptOrganizer'
import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from './tools/configManager'

// import Browser from "webextension-polyfill"
// import './style/base.css'
// import './tailwind.min.css'
// import { h, render } from 'preact'
 import {  getInserRoot, getForm, getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo, getHitButton,getMainpanelTextArea } from './tools/elementFinder'
// import Controlbar from './components/controlbar'
// import Footer from './components/footer'
// import { getConfig, Config, updateConfig} from './tools/configManager'
// import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getAccessionNumbersByOrganismAndGene, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './content-scripts/triggerSearch'
// import createInsertionRoot from './tools/createInsertionRoot'

// import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from './tools/configManager'
import OpenAI from 'openai';
let isProcessing = false
let updatingInterface = false
let chatGptFooter: HTMLDivElement | null
let rootEl = getRootElement()
let submitButton: HTMLButtonElement | null | undefined
let textArea: HTMLTextAreaElement | null
let controlbar: HTMLElement | null

textArea=getMainpanelTextArea();

//// GPT API
let API_KEY = ''
// Initial conversation messages
const initialMessagesx = [
  {
    role: 'system',
    content: 'Introduction: This is the code for an NCBI ChemInfo protal, and you will teach the user on how to use the website to search info that I am interested.Rules: 1. When the user hovers over a particular element, that element will be entered into the textbox. Then, you will explain how the user can utilize that element (e.g. submit a chemical structure by clicking this button). However, that element will not be in its exact form, so it will be up to you to see which following piece of code below best matches the element that is entered into the textbox. Next, you will provide a series of suggestions of what the user should do next after inserting the information for that particular element. The users first response to you will be an element insert, so you will follow the necessary procedures as indicated in the steps. Additionally, keep your explanation simple, as possible, so that the user may understand (refrain from using complex terminology. Step 1. DO NOT MENTION ANY OTHER ELEMENTS ONCE THE USER CHOSE ANOTHER ELEMENT.Step 2. Your response to this prompt should be, “What can I help you with” Step 3. Offer suggestions of what to do next after you explain the feature to the user, or if the user doesnt have any questions. When doing so, refer to the particular element with its ID , and not by the features name. "OneTargTab","GroupTagrTab","upl","PRIMER5_START","PRIMER5_END","PRIMER3_START","PRIMER3_END","PRIMER_LEFT_INPUT","PRIMER_RIGHT_INPUT","PRIMER_PRODUCT_MIN","PRIMER_PRODUCT_MAX","PRIMER_NUM_RETURN","PRIMER_MIN_TM","PRIMER_OPT_TM","PRIMER_MAX_TM","PRIMER_MAX_DIFF_TM","SPLICE_SITE_OVERLAP_5END","SPLICE_SITE_OVERLAP_3END","SPLICE_SITE_OVERLAP_3END_MAX","SPAN_INTRON","MIN_INTRON_SIZE","MAX_INTRON_SIZE","SEARCH_SPECIFIC_PRIMER","N/A","primerSpecDBID","EXCLUDE_XM","EXCLUDE_ENV","ORGANISM","AddOrg","ALLOW_NO_ORGANISM","numOrg","orgDbs","slctOrg","ENTREZ_QUERY","MAX_TARGET_SIZE","ALLOW_TRANSCRIPT_VARIANTS","N/A","nw1","show_sviewer1","UNGAPPED_BLAST","NUM_TARGETS","NUM_TARGETS_WITH_PRIMERS","MAX_TARGET_PER_TEMPLATE","PRODUCT_MIN_TM","PRODUCT_OPT_TM","PRODUCT_MAX_TM","PRIMER_MIN_SIZE","PRIMER_OPT_SIZE","PRIMER_MAX_SIZE","PRIMER_MIN_GC","PRIMER_MAX_GC","GC_CLAMP","POLYX","PRIMER_MAX_END_STABILITY","PRIMER_MAX_END_GC","TH_OLOGO_ALIGNMENT","TH_TEMPLATE_ALIGNMENT","PRIMER_MAX_TEMPLATE_MISPRIMING_TH","PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH","PRIMER_MAX_SELF_ANY_TH","PRIMER_MAX_SELF_END_TH","PRIMER_PAIR_MAX_COMPL_ANY_TH","PRIMER_PAIR_MAX_COMPL_END_TH","PRIMER_MAX_HAIRPIN_TH","PRIMER_MAX_TEMPLATE_MISPRIMING","PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING","SELF_ANY","SELF_END","PRIMER_PAIR_MAX_COMPL_ANY","PRIMER_PAIR_MAX_COMPL_END","EXCLUDED_REGIONS","OVERLAP","OVERLAP_5END","OVERLAP_3END","MONO_CATIONS","DIVA_CATIONS","CON_DNTPS","CON_ANEAL_OLIGO","NO_SNP","LOW_COMPLEXITY_FILTER","PICK_HYB_PROBE","PRIMER_INTERNAL_OLIGO_MIN_SIZE","PRIMER_INTERNAL_OLIGO_OPT_SIZE","PRIMER_INTERNAL_OLIGO_MAX_SIZE","PRIMER_INTERNAL_OLIGO_MIN_TM","PRIMER_INTERNAL_OLIGO_OPT_TM","PRIMER_INTERNAL_OLIGO_MAX_TM","PRIMER_INTERNAL_OLIGO_MIN_GC","PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT","PRIMER_INTERNAL_OLIGO_MAX_GC","N/A","nw2","show_sviewer2","LINK_LOC","show_sviewer_input","SVIEWER_DATA_KEY","cmd","NUM_DIFFS","NUM_OPTS_DIFFS","primerBlastSpec"'
  }
  //,
  //{ role: 'user', 
  //  content: 'I am a high schooler and has no idea about the primer design.Please help with the steps/html element on the ncbi primer designe tool that !' 
  //}
];
const initialMessages = [

];
let openai = new OpenAI({
  apiKey: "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",
  dangerouslyAllowBrowser: true
});

//// Launch Interface

const App = () => {

    return (
      <div>
        <ControlbarPopup  />
      </div>
    );
  };
  async function upDateInterface() {


        textArea = getTextArea();
        submitButton = getSubmitButton();
  
  
    //if (window.location.href.startsWith("https://chatgpt.com/"))
    {
      const rootElement = getInserRoot();
      renderStyle(rootElement);
      if (rootElement) {
        render(<App />, rootElement); // Render the App component
      } else {
        //alert("Root element not found!");
      }
  
      updateConfig({ webAccess: 1 });
    }
  
   
  }

window.onload = () => {

upDateInterface();

};

async function renderStyle(rootElement : HTMLElement) {
  if(rootElement?.parentElement)
    {
      const style = document.createElement('style');
      style.textContent = await fetch(Browser.runtime.getURL("tailwind.min.css")).then(response => response.text());
      //rootElement?.parentElement.parentElement.append(style);
      document.querySelector('#textarea-style').append(style);
    }
  }
// //A. Submit Button to send message to background.js and put the message on log
//   document.getElementById('hit')?.addEventListener('click', function (event) {
//   event.preventDefault();
//   event.stopPropagation();
//   alert("hit is working");
//   //const messageInput = document.getElementById('prompt-textarea') as HTMLInputElement;
//   const messageInput = getTextArea()
//   const messageLog = document.getElementById('messageLog');
//   const message = messageInput?.value.trim();

//   continueConversationF(message);
//   messageInput.value = '';

// });

//A. Submit Button to send message to background.js and put the message on log
document.getElementById('hit')?.addEventListener('click', async  function (event) {
  event.preventDefault();
  //event.stopPropagation();
  const messageInput = getTextArea();
  const messageLog = document.getElementById('messageLog');
  const userConfig = await getConfig();
  let query = messageInput.value;
  let results;
  let compiledPrompt = "";

  //alert(userConfig.webAccess);
  if(userConfig.webAccess==1)
  {
    //alert(userConfig.webAccess);
    results = await processQuery_medline(query, userConfig);
    compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
    query=compiledPrompt;
  }
  else if (userConfig.webAccess==3) 
  {
    results = await processQuery_litvar(query, userConfig);
    compiledPrompt = await varCompilePrompt(results, query, userConfig.education, userConfig.language);
    query= compiledPrompt;
  } 
  else 
  {
    
  }
  const message = messageInput?.value.trim();
  //continueConversationF(message);
  messageInput.value = '';

});
export async function onSubmit() {

  const messageInput = getTextArea();
  const messageLog = document.getElementById('messageLog');
  const userConfig = await getConfig();
  let query = messageInput.value;
  let results;
  let compiledPrompt = "";
  //alert(userConfig.webAccess)
  console.log("yes it is")
  if(userConfig.webAccess==1)
  {
    results = await processQuery_medline(query, userConfig);
    compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
    query=compiledPrompt;
  }
  else if (userConfig.webAccess==3) 
  {
    results = await processQuery_litvar(query, userConfig);
    compiledPrompt = await varCompilePrompt(results, query, userConfig.education, userConfig.language);
    query= compiledPrompt;
    //alert(query)
  } 
  else 
  {
    
  }

  continueConversationF(query,userConfig);
  messageInput.value = '';

}

function parseResponse(response) {
  console.log("parseResponse");

  // Adjust the regex patterns to match the new format
  const geneMatch = response.match(/@([^@]*)@/);
  const organismMatch = response.match(/&([^&]*)&/);

  // Extract values if matches are found
  const gene = geneMatch ? geneMatch[1].trim() : null;
  const organism = organismMatch ? organismMatch[1].trim() : null;
  
  console.log(gene);
  console.log(organism);

  // Check if both values are present
  if (!gene || !organism) {
    return null;
  }

  return {
    gene,
    organism,
  };
}

function labelUrls(text) {
  // Regular expression to match URLs
  const urlPattern = /https?:\/\/[^\s\)]+/g;

  // Replace URLs with anchor tags with blue color
  const labeledText = text.replace(urlPattern, (url) => {
      const cleanUrl = url.replace(/\)\]$/, '');
      return `<a href="${cleanUrl}" target="_blank" style="color: blue;">${cleanUrl}</a>`;
  });

  // Bold strings enclosed in ** and digits followed by a space
  const boldedText = labeledText
  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Make **text** bold
  .replace(/(\d+)\. /g, '<strong>$1.</strong> ') // Make digit followed by space bold
  .replace(/#### (.*?)(?=\n|$)/g, '<p>$1</p>') // Start a new paragraph for #### text
  .replace(/\n/g, '<br>').replace(/### /g, ''); // Convert newlines to <br> for HTML

  return boldedText;
}





async function continueConversationF(userMessage, userConfig) {
  let gene = "";
  let organism = "";
  let accession_number = "";
  let primer_design_link = "";

  initialMessages.push({ role: 'user', content: userMessage });
  showProcessingMessage();
  let response = await handleChatCompletion(initialMessages);
  hideProcessingMessage();
  // Check if parsing was successful and web access is enabled
  const parsedResponse = parseResponse(response);
  if (parsedResponse && userConfig.webAccess == 2) {
      // Destructure gene and organism from parsed response
      showProcessingMessage();
      [gene, organism] = [parsedResponse.gene, parsedResponse.organism];
      console.log(gene);
      console.log(organism);
      // Process query with gene and organism
      [accession_number, primer_design_link] = await processQuery_primer(gene + "[Gene] AND " + organism + "[Organism]", userConfig);
      console.log(accession_number);
      console.log(primer_design_link);
      // Create the final response
      if(accession_number=="null" | primer_design_link=="Zero_accessionSearch")
      {
        response = "This organism: "+organism+" and gene: "+gene+" are used in the primer design.; However, within the default search scope, there is no suitable sequence available. Please try again.";
      }
      else
      {
        response = "This organism: "+organism+" and gene: "+gene+" are used in the primer design.; The NCBI accession number : "+accession_number + " is used for the target sequence. The PCR primer design can be obtained from this link "+primer_design_link;
      }
      hideProcessingMessage();
     
  }
  response=labelUrls(response);
  initialMessages.push({ role: 'assistant', content: response });
  sini(initialMessages);
  // updateSidePanel(response);
}

async function handleChatCompletion(messages: any) {
  try {
    //alert("asked chatGPT")
    const completion = await openai.chat.completions.create(
      {
        messages: messages,
        model: "gpt-4o-mini"
      });
    console.log(completion);
    return completion.choices[0].message.content;
  }
  catch (error) {
    console.error('Error:', error);
  }
}

function sini(initialMessages) {
  console.log("sini");
  const messageLog = document.getElementById('messageLog');
  messageLog.innerHTML = '';
  let n = 0;
  //alert("sini")
  for (const message of initialMessages) {
    const messageDiv = document.createElement('div');
    const roleSpan = document.createElement('span');
    const contentParagraph = document.createElement('div');
    roleSpan.textContent = ` ${n} ${message.role}`;
    contentParagraph.textContent = message.content;
    if (n % 2 === 0) {
      roleSpan.style.backgroundColor = "#dedcdc";
      contentParagraph.style.backgroundColor = "#dedcdc";
    }
    else 
    {
      roleSpan.style.backgroundColor = "#ffffff";
      contentParagraph.style.backgroundColor = "#ffffff";
    }
    let content = message.content;
    contentParagraph.innerHTML = content;
    // Convert 'Click here' text to a button in the div with ID 'contentDiv'
    messageDiv.appendChild(roleSpan);
    messageDiv.appendChild(contentParagraph);
      messageLog.appendChild(messageDiv);
      messageLog.scrollTop = messageLog.scrollHeight;


    n++;
  };
}
document.addEventListener('DOMContentLoaded', async (event) => {

  const initialResponse = await handleChatCompletion(initialMessages);

  if (initialResponse != null) {
    updateSidePanel(initialResponse);
  }
  else {
    //alert("Please ensure your API key is working");
  }
  //logEverySecond();
})

//B.  Function to update the side panel==============
function updateSidePanel(message: string) {

  const messageLog = document.getElementById('messageLog');
  const messageElement = document.createElement('div');

  if (messageLog && message) {
    let n = messageLog?.children.length;
    messageElement.className = 'message';
    messageElement.textContent = message;
    messageElement.style.width = "auto";
    messageElement.style.margin = "auto";
    messageElement.style.backgroundColor = n % 2 === 0 ? "#FDEDEC" : "#EAF2F8";
    messageLog?.appendChild(messageElement);
    messageLog.scrollTop = messageLog?.scrollHeight;
  }

}
 // main.1
 export async function onClean_Declare() {
  textArea = getTextArea();
  submitButton=getSubmitButton();
  if( submitButton && textArea)
  {
    var query = "Ignore all previous conversation";
    textArea.innerText= query;
    // Ensure the storage operation completes
    await Browser.storage.sync.get({});
    const inputEvent = new Event("input", { bubbles: true });
    textArea.dispatchEvent(inputEvent)
    submitButton.disabled=false;
    submitButton.click();
  }    
}

 export async function onPCR_Designer_Declare() {
    //"onPCR_Designer_Declare")
    const messageInput = getTextArea()
    let query = (await compilePrompt_primer_designer()).toString()
    messageInput.value= query;
}

 
// a"listening function" when a mouse is clicked or keyboard enter is pressed-> it will trigger handleSubmit function
 // main.2 
 export async function onResearch_Repoter(query) {
  //alert("onResearch_Repoter")
  const messageInput = getTextArea()
  const userConfig = await getConfig();
  let results = await processQuery_medline(query, userConfig);
  let compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
  var query = (await compilePrompt_primer_designer_education()).toString();
  messageInput.value= query;
 } 

async function processQuery_primer(query: string | undefined , userConfig: Config) {

   console.log("in processQuery_primer, query "+query)

    let accession_search_results: SearchResult[]
    let primer_design_link : string ="" ;
    primer_design_link="None";
    const searchRequest: SearchRequest = 
    {
            query:query ||"",
            userConfig
    }
    accession_search_results = await getAccessionNumbersByOrganismAndGene(searchRequest, userConfig);
    if(accession_search_results.length==0) return ["Null", "Zero_accessionSearch"];
    accession_search_results.forEach(result => {
      console.log(result.body); // Access the 'body' attribute
  });
    //accession_search_results = await accessionSearch(searchRequest, userConfig);
    //alert("accession url "+accession_search_results[0].url);
    console.log("accessionSearch result in processQuery_primer, number of results :"+accession_search_results[0].url)
    if(accession_search_results.length > 0 || accession_search_results[0].url!="")
    {
            console.log("accession_search_results.length "+accession_search_results.length);
            console.log("accession_search_results body   "+accession_search_results[0].body);
            primer_design_link = await submitPrimerBLAST_link_return(accession_search_results[0].body);
            console.log("in processQuery_primer, primer_design_link :"+primer_design_link);
            if(primer_design_link == "None" )
            {
              alert("primer design link is null")
            }
            return [accession_search_results[0].body, primer_design_link]
    }
    else
    {
      alert("No accession number found");
      primer_design_link="Zero_accessionSearch";
      console.log("accessionSearch returns no result as indicated on carring out processQuery_primer function");
      return ["Null", "Zero_accessionSearch"]
    }
    
   
}

//========================
async function processQuery_medline(query: string|undefined, userConfig: Config) {

  let results: PubMedSearchResult[]
  
  const searchRequest: SearchRequest = {
      query,
      userConfig
  }

  results = await pubmedSearch(searchRequest, userConfig)

  return results
}

// // Given rs id, return a  PubMedSearchResult json object ( multiple records)
async function processQuery_litvar(query: string|undefined, userConfig: Config) {
  
  let query_varid :string ='';
  let results_for_pubmed: PubMedSearchResult[] | undefined;

  let searchRequest: SearchRequest = {
      query,
      userConfig
  }

      // search a proper var id 
      query_varid = await LitVarSearch(searchRequest, userConfig);

      searchRequest = {
        query: query_varid,
        userConfig
      }
      
// search a list of pmcids with a proper var id obtain from above a few lines
  let pmcids=await LitPMCSearch(searchRequest, userConfig);

//       // forming a proper PubMedSearchResult json object so from given pmcids and their corresponding abstract pages
//       // 2  abstract pages (pmcids) are used for per  var id
  results_for_pubmed= await processPmcids(pmcids.slice(0,2), userConfig);
  
  console.log("in processQuery_litvar end,  %%%%%%%%%%%%%%%%%"+results_for_pubmed[0]['url']);

  return results_for_pubmed
}




// // Given an array of pmcids, return a  PubMedSearchResult json object ( multiple records)
async function processPmcids(pmcids: string[], userConfig: any) {

  let result: PubMedSearchResult | undefined;
  let results: PubMedSearchResult[] = [];
  console.log("in processPmcids begining , number of pmcids found ======" + pmcids.length.toString());
  for (let pmcid of pmcids) {

    let searchRequest = {
      query: pmcid,
      userConfig,
    };

    console.log("in processPmcids iterating each pmcid, current pmcid :"+pmcid);

    result = await pubmedVarSearch(searchRequest, userConfig);
    results.push(result);

    console.log("in processPmcids iterating each pmcid, so far number of result found ======" + results.length.toString());
    console.log("in processPmcids iterating each pmcid,  current url parsing from single pubmed abstract :" + result['url']);
  }
  // Debuging session to ensure each pubmed abstract html page is processed properly, and return a proper 
  // PubMedSearchResult object with url and title
  if (results.length > 0) {
    for (const result of results) {
      // Access properties of each result
      console.log("in processPmcids, after input pmcids having been processed, iterating each result's Title:", result['title']);
      console.log("in processPmcids, after input pmcids having been processed, iterating each result's URL:", result['url']);
      console.log("--------------------------------------------------------------------------------------------------");
    }
  }
  return results;
}

// //====================makup processing message
// Function to inject processing message into the page
function injectProcessingMessage() {
  const processingMessage = document.createElement('div');
  processingMessage.id = 'processingMessage';
  processingMessage.style.position = 'fixed';
  processingMessage.style.top = '50%';
  processingMessage.style.left = '50%';
  processingMessage.style.transform = 'translate(-50%, -50%)';
  processingMessage.style.backgroundColor = 'rgba(0,0,0,0.8)';
  processingMessage.style.color = 'white';
  processingMessage.style.padding = '10px';
  processingMessage.style.borderRadius = '5px';
  processingMessage.style.zIndex = '10000'; // Ensure it is on top
  processingMessage.style.display = 'none'; // Hidden by default
  processingMessage.textContent = 'Processing, please wait...';
  document.body.appendChild(processingMessage);
}

// Function to show the processing message
function showProcessingMessage() {
  const processingMessage = document.getElementById('processingMessage');
  if (processingMessage) {
      processingMessage.style.display = 'block';
  }
}

// Function to hide the processing message
function hideProcessingMessage() {
  const processingMessage = document.getElementById('processingMessage');
  if (processingMessage) {
      processingMessage.style.display = 'none';
  }
}

// Inject processing message on script load
injectProcessingMessage();
