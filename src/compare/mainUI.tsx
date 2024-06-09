// importing the elements and styles for the web document
//npm run build-prod
import '../style/base.css'
import { h, render } from 'preact'
import {  getBlockImage, getAnswer, getForm, getJiaButton, getHeader, getTextArea, getFooter, getRootElement, getSubmitButton, getChatbioGPTControlbar } from '../util/elementFinder'
import Controlbar from 'src/components/controlbar'

//Load the functions 
import ErrorMessage from 'src/components/errorMessage'
import { getConfig, Config } from 'src/util/ConfigManager'
import { SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './web_search'

import createInsertionRoot from 'src/util/createInsertionRoot'
import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer, compilePrompt_primer_designer_education } from 'src/util/promptOrganizer'

// content.ts

// Function to change background color


// Call the function when the DOM content is loaded

let isProcessing = false
let updatingUI = false


// // capture the root element of html documents
const rootEl = getRootElement()
const TA = getTextArea()
const form = getForm()
const answer = getAnswer()
let Jiajia   : HTMLButtonElement | null | undefined
let btnSubmit: HTMLButtonElement | null | undefined
let blockimage: HTMLElement | null
let btnForm: HTMLFormElement | null
let textarea: HTMLTextAreaElement | null
let chatGptFooter: HTMLDivElement | null
let controlbar: HTMLElement | null
let parsedString : string | null


// a"listening function" when a mouse is clicked or keyboard enter is pressed-> it will trigger handleSubmit function
  
export async function onDesigner_Declare() {

  //const userConfig = await getConfig();
  var query = (await compilePrompt_primer_designer()).toString()

  textarea = getTextArea()
  btnSubmit = getSubmitButton()
  
  //await handleSubmit(query)

  if (textarea && btnSubmit) {

      textarea.value = query;

      // Trigger input event on the textarea to simulate user input
      const inputEvent = new Event("input", { bubbles: true });
      textarea.dispatchEvent(inputEvent);

      // Trigger change event on the textarea if needed
      // const changeEvent = new Event("change", { bubbles: true });
      // textArea.dispatchEvent(changeEvent);
      // Enable the button if it's disabled
      //if (btnSubmit.disabled) {
          btnSubmit.disabled = false;
      // Trigger a click event on the button to simulate user clicking
          btnSubmit.click();
      //}
  }

  
 }

// //@@@@@@@@@@@@@@@@@@@@ control bar session below @@@@@@@@@@@@@@@@@@@@@@@

async function renderControlbar() {

  try {
      const textareaParentParent = textarea?.parentElement?.parentElement?.parentElement
      const { insertionRootDiv, insertionRoot } = await createInsertionRoot('content-scripts/mainUI.css')
      insertionRootDiv.classList.add('wcg-toolbar')
      textareaParentParent?.appendChild(insertionRootDiv)
      //render(<Controlbar textarea={textarea} />, insertionRoot)
      //render(<MyComponent/>, textareaParentParent)
      //render(<Toolbar textarea={textarea} />, textareaParentParent)
      console.log("renderControlbar() is just triggered")

  } catch (e) 
  {
      if (e instanceof Error) 
      {
          showErrorMessage(Error(`Error loading ChatbioGPT Controlbar: ${e.message}. Please reload the page (F5).`))
      }
  }
}
//@@@@@@@@@@@@@@@@@@@@ tool bar session above @@@@@@@@@@@@@@@@@@@@@@@
// take the query from chatGPT textarea and return a download primer file 
async function processQuery_primer(query: string | undefined, userConfig: Config) {
    // retired
    // const containsWebResults = await promptContainsWebResults()
    
    // if (!containsWebResults) 
    // {
    //     return undefined
    // }


    let accession_search_results: SearchResult[]
    let primer_design_link : string | undefined;
    
    const searchRequest: SearchRequest = 
    {
            query:query ||"",
            userConfig
    }

    accession_search_results = await accessionSearch(searchRequest, userConfig);
    console.log("accessionSearch result in processQuery_primer, number of results :"+accession_search_results.length)
    if(accession_search_results.length > 0 || accession_search_results[0].url!="")
    {
            primer_design_link = await submitPrimerBLAST_link_return(accession_search_results[0].body);
            console.log("in processQuery_primer, primer_design_link :"+primer_design_link);
            if(primer_design_link == null)
            {
              alert("primer design link is null")
            }
    }
    else
    {
      console.log("accessionSearch returns no result as indicated on carring out processQuery_primer function")
    }
    
    return primer_design_link
}

// a error message showing function
function showErrorMessage(error: Error) 
{

    console.info("ChatbioGPT error --> API error: ", error)
    
    const div = document.createElement('div')

    document.body.appendChild(div)
    
    render(<ErrorMessage message={error.message} />, div)
}

// A User interface update function, when triggered, the web page will change
async function updateUI() {


    alert("152");

    if (updatingUI)  return  

        updatingUI = true

        textarea = getTextArea()
        btnSubmit = getSubmitButton()
      
            //@@@@@ medline search @@@@@@@@@
            controlbar = getChatbioGPTControlbar()
            // console.info("toolbar --> ", toolbar)
            if (!textarea) {
                controlbar?.remove()
                return
            }
      
    if (controlbar) return

    await renderControlbar()
    
    btnSubmit?.addEventListener("click", onSubmit)

    textarea?.addEventListener("keydown", onSubmit)
    
    updatingUI = false


}
//data-message-author-role="user"
function observeMutations(targetNode: HTMLElement) 
{
   textarea = getTextArea()
  // textarea.readOnly= false
  textarea.style.background = "#FF5733"
    return new Promise<void>((resolve) => {
      const observer = new MutationObserver(async (mutationsList, observer) => {
        for (const mutation of mutationsList) {
          const targetElement = mutation.target as HTMLElement;

          if (
            targetElement.textContent?.match(/@[^@]+@/) &&
            targetElement.nodeName.toString() === "DIV" //&&
            //Array.from(targetElement.classList)[0] === "min-h-[20px]"
          ) {
            const text = targetElement.textContent;
            const match = text?.match(/@([^@]+)@/);
            const parsedString = match ? match[1] : undefined;
            ;
            
            if ( Array.from(targetElement.classList).join("_").toString()=="flex_flex-grow_flex-col_max-w-full"){
              targetElement.textContent="you just asked a smart question1";
              targetElement.innerText="you just asked a smart question2";
              targetElement.innerHTML="you just asked a smart question3";
              alert("hit" );
            }
            var primer_design_link =null
            //alert(Array.from(targetElement.classList)[0])
            if ( Array.from(targetElement.classList).join("_").toString()=="markdown_prose_w-full_break-words_dark:prose-invert_light"){
              console.log("parse string with Mutation Observer "+parsedString);
              
              try {
                const userConfig = await getConfig();
                primer_design_link = await processQuery_primer(parsedString, userConfig);

                //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
                //%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
                //$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
                alert(primer_design_link)
                console.log("primer_design_link in Mutation Observer "+primer_design_link)
                let compiledPrompt = ""
                //"result-streaming markdown prose w-full break-words dark:prose-invert light"
                if(primer_design_link == null)
                {
                   console.log("primer_design_link is null when used at observeMutations")
                }
                else
                {
                  if (primer_design_link !== undefined) {
                  compiledPrompt = await compilePrompt_primer_design_link(primer_design_link);
                  }

                }
                
                //textarea.value = compiledPrompt;
                targetElement.textContent="";
                var link = document.createElement('a');

                if (primer_design_link !== undefined) {
                      link.href=primer_design_link;
                      link.textContent = compiledPrompt;
                      targetElement.appendChild(link);
                } else {
                   // Handle the case where primer_design_link is undefined
                   targetElement.textContent="Sorry, I could not find any qualified PCR primers design with the criteria that you provided at this time";
                    console.error("The primer_design_link is undefined.");
                }

              } catch (error) {
                if (error instanceof Error) {
                  showErrorMessage(error);
                }
              }
            }
          }
          // 
          if (targetElement.nodeName.toString() === "DIV" && targetElement.hasAttribute("data-message-author-role")) {
            const text = targetElement.textContent;
            //if ( Array.from(targetElement.classList).join("_").toString()=="criteria_flex_flex-grow_flex-col_max-w-full")
            {
              //targetElement.innerText="Hi I have removed the input"
              //alert("cigaret")
              console.log(text)
            }
          }
        }
        resolve(); // Resolve the promise when done processing mutations.
      });
  
      const config: MutationObserverInit = {
        attributes: true,
        childList: true,
        subtree: true,
      };
      observer.observe(targetNode, config);
    });
  }
  
  window.onload = function () {
    alert("281")
    console.log("test 281")
    updateUI();
    observeMutations(rootEl)
      .then(() => {
        console.log('Mutation observation completed.');
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

async function processQuery_medline(query: string|undefined, userConfig: Config) {

  let results: PubMedSearchResult[]
  
  const searchRequest: SearchRequest = {
      query,
      userConfig
  }

  results = await pubmedSearch(searchRequest, userConfig)

  return results
}

// Given rs id, return a  PubMedSearchResult json object ( multiple records)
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

      // forming a proper PubMedSearchResult json object so from given pmcids and their corresponding abstract pages
      // 2  abstract pages (pmcids) are used for per  var id
  results_for_pubmed= await processPmcids(pmcids.slice(0,2), userConfig);
  

  
  console.log("in processQuery_litvar end,  %%%%%%%%%%%%%%%%%"+results_for_pubmed[0]['url']);

  return results_for_pubmed
}

// Given an array of pmcids, return a  PubMedSearchResult json object ( multiple records)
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
      console.log("--------");
    }
  }
  return results;
}

async function onSubmit(event: MouseEvent | KeyboardEvent) {

  if (!textarea) return

  const isKeyEvent = event instanceof KeyboardEvent

  if (isKeyEvent && event.shiftKey && event.key === 'Enter') return

  if (isKeyEvent && event.key === 'Enter' && event.isComposing) return

  if (!isProcessing && (event.type === "click" || (isKeyEvent && event.key === 'Enter'))) {

      event.preventDefault();
      event.stopPropagation();
      const query = textarea?.value.trim()

      if (!query) return

      isProcessing = true
      textarea.style.background = "#F9EE01"
      //textarea.textContent = ''
      //textarea.innerText=''
      textarea.value=''

      textarea.innerHTML=''
      textarea.readOnly=true
      await handleSubmit(query)
      textarea.readOnly=false
      textarea.style.background = "#FF5733"
      isProcessing = false
  }
}

async function handleSubmit(query: string) {

  if (!textarea) return

  const userConfig = await getConfig()

  
  if (userConfig.webAccess == 2) {

      textarea.value = query
      pressEnter()
      console.log("in handleSubmit: userConfig.webAccess:"+userConfig.webAccess +"and the query is: "+query)
      alert("in handleSubmit, in pcr designer model")
      return
  }
  else{
    
    try {
      alert("in handleSubmit "+userConfig.education)

        textarea.style.background = "#4CFF33"
  
        let results: PubMedSearchResult[] | undefined
        let compiledPrompt: string = ""
        if(userConfig.webAccess == 3)
        {
           results = await processQuery_litvar(query, userConfig)
           for (const result of results) {
            // Access properties of each result
            console.log("Title:", result.title);
            ///console.log("Body:", result.body);
            console.log("URL:", result.url);
            console.log("--------");
          }
           compiledPrompt = await varCompilePrompt(results,query, userConfig.education)
        }
         if(userConfig.webAccess == 1)
        {
           //results = await processQuery_medline(query, userConfig)
           //compiledPrompt = await pubMedCompilePrompt(results,query,, userConfig.education)
        }
  
        console.log("in handleSubmit, "+results?.toString())
  

        
        textarea.value = compiledPrompt
        
        console.log("in handleSubmit, prior to pressEnter")
  
        pressEnter()
      

  } catch (error) {
      if (error instanceof Error) {

          showErrorMessage(error)

      }
  }

  }


}

function pressEnter() {

  console.log("in pressEnter, pressEnter is triggerred")
  if (!textarea)
  {
      console.log("in pressEnter,textarea is not captured")
      textarea = getTextArea()
      //textarea.value = query
  }
  if (textarea)
  {

      textarea = getTextArea()
      btnSubmit = getSubmitButton()
      console.log("in pressEnter, textarea is captured"+textarea.value)
      const inputEvent = new Event("input", { bubbles: true });
      textarea.dispatchEvent(inputEvent);
      
      btnSubmit.click();
      textarea.value = ''
      console.log("in pressEnter, the textarea shows :"+textarea.value);
  }

}