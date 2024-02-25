// importing the elements and styles for the web document
//npm run build-prod
import '../style/base.css'
import { h, render } from 'preact'
import {  getTextArea, getRootElement, getSubmitButton, getChatbioControlbar } from '../tools/elementFinder'
import Controlbar from '../components/controlbar'
//import ErrorMessage from 'src/components/errorMessage'
import { getConfig, Config } from '../tools/configManager'
import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './triggerSearch'
import createInsertionRoot from '../tools/createInsertionRoot'
import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer } from '../tools/promptOrganizer'


let isProcessing = false
let updatingInterface = false


// capture the root element of html documents
const rootEl = getRootElement()

let submitButton: HTMLButtonElement | null | undefined
let textArea: HTMLTextAreaElement | null
let controlbar: HTMLElement | null

// a"listening function" when a mouse is clicked or keyboard enter is pressed-> it will trigger handleSubmit function
  
export async function onDesigner_Declare() {

  const userConfig = await getConfig();
  var query = (await compilePrompt_primer_designer()).toString()

  textArea = getTextArea()
  submitButton = getSubmitButton()
  
  //await handleSubmit(query)

  if (textArea && submitButton) {

      textArea.value = query;
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);

          submitButton.disabled = false;
          submitButton.click();
  } 
 }

//  function renderJiabutton() {

//   let div = document.querySelector('div.test')
//   if (div) div.remove()

//   div = document.createElement('div')
//   div.className = "test"
//   const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement.parentElement
 
//   textareaParentParent?.insertBefore(div, textareaParentParent.firstChild)
//   render(<PcrTestComponent />, div)
// }
//@@@@@@@@@@@@@@@@@@@@ control bar session below @@@@@@@@@@@@@@@@@@@@@@@
// function renderJiabutton() {

//     let div = document.querySelector('div.test')
//     if (div) div.remove()

//     div = document.createElement('div')
//     div.className = "test"
//     const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement.parentElement
   
//     textareaParentParent?.insertBefore(div, textareaParentParent.firstChild)
//     render(<PcrTestComponent />, div)
// }
// function PcrTestComponent() {
//   return (
//     <div>
//       <h6>Please Consult </h6>
//       <h6> The Great Instructor:</h6>
//       <button  id="Jiajia" onClick={onDesigner_Declare}>Jia</button>
//       <button  id="Duo" onClick={onDesigner_Declare}>Duo</button>
//       <div class="progress-container">
//          <div class="progress-bar" id="progress-bar"></div>
//       </div>

//     </div>
//   );
// }

// async function renderControlbar() {
//   try {
//       const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement
//       const { insertionRootDiv, insertionRoot } = await createInsertionRoot('content-scripts/mainUI.css')
//       insertionRootDiv.classList.add('-toolbar')
//       textareaParentParent?.appendChild(insertionRootDiv)
//       render(<PcrTestComponent textarea={textArea} />, insertionRoot)
//       console.log("renderControlbar() is just triggered")
//   } catch (e) 
//   {
//       if (e instanceof Error) 
//       {
//           //showErrorMessage(Error(`Error loading ChatbioGPT Controlbar: ${e.message}. Please reload the page (F5).`))
//       }
//   }
// }

async function renderControlbar() {
  try {
      const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement
      const { insertionRootDiv, insertionRoot } = await createInsertionRoot('content-scripts/mainUI.css')
      insertionRootDiv.classList.add('cb-toolbar')
      textareaParentParent?.appendChild(insertionRootDiv)
      render(<Controlbar textarea={textArea} />, insertionRoot)
      console.log("renderControlbar() is just triggered")
  } catch (e) 
  {
      if (e instanceof Error) 
      {
          //showErrorMessage(Error(`Error loading ChatbioGPT Controlbar: ${e.message}. Please reload the page (F5).`))
      }
  }
}
//@@@@@@@@@@@@@@@@@@@@ tool bar session above @@@@@@@@@@@@@@@@@@@@@@@
// take the query from chatGPT textarea and return a download primer file 

async function processQuery_primer(query: string | undefined, userConfig: Config) {

   console.log("in processQuery_primer, query "+query)

    let accession_search_results: SearchResult[]
    let primer_design_link : string | undefined;
    primer_design_link="None";
    const searchRequest: SearchRequest = 
    {
            query:query ||"",
            userConfig
    }

    accession_search_results = await accessionSearch(searchRequest, userConfig);
    console.log("accessionSearch result in processQuery_primer, number of results :"+accession_search_results[0].url)
    if(accession_search_results.length > 0 || accession_search_results[0].url!="")
    {       
            alert("accession Number  "+accession_search_results[0].body)
            console.log("accession_search_results.length "+accession_search_results.length)
            console.log("accession_search_results body   "+accession_search_results[0].body)
            primer_design_link = await submitPrimerBLAST_link_return(accession_search_results[0].body);
            console.log("in processQuery_primer, primer_design_link :"+primer_design_link);
            if(primer_design_link == "None")
            {
              alert("primer design link is null")
            }
    }
    else
    {
      alert("Zero accession number")
      primer_design_link="Zero_accessionSearch"
      console.log("accessionSearch returns no result as indicated on carring out processQuery_primer function")
    }
    
    return primer_design_link
}



// a error message showing function


// function showErrorMessage(error: Error) 
// {

//     console.info("ChatbioGPT error --> API error: ", error)
    
//     const div = document.createElement('div')

//     document.body.appendChild(div)
    
//     render(<ErrorMessage message={error.message} />, div)
// }


// A User interface update function, when triggered, the web page will change

async function upDateInterface() {


    if (updatingInterface)  return  

        updatingInterface = true

        textArea = getTextArea()

        submitButton = getSubmitButton()

            //@@@@@ medline search @@@@@@@@@
            controlbar = getChatbioControlbar()
            if (!textArea) {
                controlbar?.remove()
                return
            }

    if (controlbar) return
    
    await renderControlbar()
    //await renderJiabutton()
    
    submitButton?.addEventListener("click", onSubmit)

    textArea?.addEventListener("keydown", onSubmit)
    
    updatingInterface = false


}
//data-message-author-role="user"
function observeMutations(targetNode: HTMLElement) 
{
   textArea = getTextArea()

  textArea.style.background = "#FF5733"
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
            const match1 = text?.match(/@([^@]+)@/);
            const parsedGene = match1 ? match1[1] : undefined;
            const match2 = text?.match(/&([^&]+)&/);
            const parsedOrg = match2 ? match2[1] : undefined;
            if ( Array.from(targetElement.classList).join("_").toString()=="flex_flex-grow_flex-col_max-w-full"){


              // const searchString = "#$%";
              // const regexPattern = new RegExp(searchString);
              // const containsString = regexPattern.test(targetElement.textContent);
              // if(containsString)
              // {
              //   alert("hit pcr query" );
              //   targetElement.textContent="you just asked a smart question1";
              //   targetElement.innerText="you just asked a smart question2";
              //   targetElement.innerHTML="you just asked a smart question3";
              // }

            }
             var primer_design_link = null
            if ( Array.from(targetElement.classList).join("_").toString()=="markdown_prose_w-full_break-words_dark:prose-invert_light"){
              console.log("parse string with Mutation Observer "+parsedOrg+" "+parsedGene);
              
              try {
                const userConfig = await getConfig();
                for (const [key, value] of Object.entries(userConfig)) {
                  console.log(`Key: ${key}, Value: ${value}`);
              }
              
                primer_design_link = await processQuery_primer(parsedOrg+" "+parsedGene, userConfig);


                console.log("primer_design_link in Mutation Observer "+primer_design_link)
                let compiledPrompt = ""
                //"result-streaming markdown prose w-full break-words dark:prose-invert light"
                if(primer_design_link == null)
                {
                   console.log("primer_design_link is null when used at observeMutations")
                }
                else if(primer_design_link =="Zero_accessionSearch"){
                  alert("accession Search return no accession: "+ primer_design_link)
                  compiledPrompt =" Sorry, given the gene and organism, within a reasonable range of DNA template can not be found! "
                }
                else
                {
                  if (primer_design_link != "Zero_accessionSearch") {
                    alert("ncbi link,"+primer_design_link+",")
                  compiledPrompt = await compilePrompt_primer_design_link(primer_design_link);
                  }
                  else{
                    alert("sorry primer_design_link is an empty string")
                  }

                }
                
                //textArea.value = compiledPrompt;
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
                  //showErrorMessage(error);
                }
              }
            }
          }

          if (targetElement.nodeName.toString() === "DIV" && targetElement.hasAttribute("data-message-author-role")) {
            const text = targetElement.textContent;
  
            {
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
    upDateInterface();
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




async function onSubmit(event: MouseEvent | KeyboardEvent) {

  if (!textArea) return

  const isKeyEvent = event instanceof KeyboardEvent

  if (isKeyEvent && event.shiftKey && event.key === 'Enter') return

  if (isKeyEvent && event.key === 'Enter' && event.isComposing) return

  if (!isProcessing && (event.type === "click" || (isKeyEvent && event.key === 'Enter'))) {

      event.preventDefault();
      event.stopPropagation();
      const query = textArea?.value.trim()

      if (!query) return

      isProcessing = true
      textArea.style.background = "#F9EE01"
      textArea.value=''

      textArea.innerHTML=''
      textArea.readOnly=true
      await handleSubmit(query)
      textArea.readOnly=false
      textArea.style.background = "#FF5733"
      isProcessing = false
  }
}



async function handleSubmit(query: string) {

  if (!textArea) return

  const userConfig = await getConfig()



  if (userConfig.webAccess == 2) {

      textArea.value = query
      pressEnter()
      console.log("in handleSubmit: userConfig.webAccess: "+userConfig.webAccess +" and the query is: "+query)
      // alert("in handleSubmit, in pcr designer model")
      // {
      //query="homosapien  TP53"
      //   const response=await getHtmlAccessionNumberSearch({ query, userConfig })
      //  alert((await response.url))
      //   //const results = htmlTo_AccessionNumber_SearchResults(response.html, userConfig)
      //   //console.log("testing")
      // }
      
      
      /////const short=await submitPrimerBLAST_link_return("JAFBMS010000052.1")
      //const response = await getHtmlPMCSearch({ query, userConfig })
      ////alert(short)
      //return
  }
  else{
    
    try {
      alert("in handleSubmit "+userConfig.education)
      alert("in handleSubmit "+userConfig.language)
        textArea.style.background = "#4CFF33"
  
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
           compiledPrompt = await varCompilePrompt(results,query, userConfig.education, userConfig.language)
        }
         if(userConfig.webAccess == 1)
        {
           results = await processQuery_medline(query, userConfig)
           alert(" number of public medline search results "+results.length)
           compiledPrompt = await pubMedCompilePrompt(results,query, userConfig.education, userConfig.language)
        }
  
        console.log("in handleSubmit, "+results?.toString())
        
        textArea.value = compiledPrompt
        
        console.log("in handleSubmit, prior to pressEnter")
  
        pressEnter()
      

  } catch (error) {
      if (error instanceof Error) {

          //showErrorMessage(error)

      }
  }

  }
}

function pressEnter() {

  console.log("in pressEnter, pressEnter is triggerred")
  
  if (!textArea)
  {
      console.log("in pressEnter,textarea is not captured")
      textArea = getTextArea()
  }
  if (textArea)
  {
      textArea = getTextArea()
      submitButton = getSubmitButton()
      console.log("in pressEnter, textarea is captured"+textArea.value)
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);
      submitButton.click();
      textArea.value = ''
      console.log("in pressEnter, the textarea shows :"+textArea.value);
  }

}