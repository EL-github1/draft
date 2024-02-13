
import { htmlTo_Single_PubMedLiterature_SearchResults } from 'src/content-scripts/trigger_search'; // Replace 'your_module_name' with the correct path to your module

describe('htmlTo_Single_PubMedLiterature_SearchResults', () => {
    test('parses HTML and returns single PubMed literature search result', () => {
        // Sample HTML for testing
        const html = `
            <div class="abstract">
                <div id="eng-abstract">Abstract Text</div>
            </div>
            <a class="id-link" href="https://example.com/article1">Article Link</a>
            <div class="heading-title">Article Title</div>
        `;
         const userConfig={
            uuid: 'default_uuid',
            name: 'default',
            numWebResults: 3,
            webAccess: 1,
            language: "English",
            region: 'wt-wt',
            education: 'high school',
            timePeriod: '',
            promptUUID: 'uuid',
            trimLongText: true,
            text: 'chatbio',
            numberGene: 3000,
            sequenceLengthUp: 2000,
            sequenceLengthLow: 40000,
            accessionnumResults: 1,
            numberPubMedResults: 3,
            INPUT_SEQUENCE: '',//
            SEQFILE: '' ,
            PRIMER5_START: '' ,
            PRIMER5_END: '' ,
            PRIMER3_START: '' ,
            PRIMER3_END: '' ,
            PRIMER_LEFT_INPUT:  '' ,
            PRIMER_RIGHT_INPUT:  '' ,
            PRIMER_PRODUCT_MIN:  70,
            PRIMER_PRODUCT_MAX:  1000,
            PRIMER_NUM_RETURN:  10,
            PRIMER_MIN_TM:  57.0,
            PRIMER_OPT_TM:  60.0,
            PRIMER_MAX_TM:  63.0,
            PRIMER_MAX_DIFF_TM:  3,
            PRIMER_ON_SPLICE_SITE:  0,
            SPLICE_SITE_OVERLAP_5END:  7,
            SPLICE_SITE_OVERLAP_3END:  4,
            SPLICE_SITE_OVERLAP_3END_MAX:  8,
            SPAN_INTRON:  '' ,
            MIN_INTRON_SIZE:  1000,
            MAX_INTRON_SIZE:  1000000
           }
        // Call the function
        const result = htmlTo_Single_PubMedLiterature_SearchResults(html, userConfig);

        // Assert the result
        expect(result.title).toBe('Article Title');
        expect(result.body).toBe('Abstract Text');
        expect(result.url).toBe('https://example.com/article1');
    });

    // Add more test cases to cover other scenarios
});
