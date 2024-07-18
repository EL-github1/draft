// importing the elements and styles for the web document
//npm run build-prod
import '../style/base.css'
import { h, render } from 'preact'
import {  getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo } from '../tools/elementFinder'
import React from 'react';
import Controlbar from '../components/controlbar'
import SidePanel from '../components/sidepanel'
//import ErrorMessage from 'src/components/errorMessage'
import { getConfig, Config } from '../tools/configManager'
import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './triggerSearch'
import createInsertionRoot from '../tools/createInsertionRoot'
import createInsertionRootPanel from '../tools/createInsertionRootPanel'
import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer , compilePrompt_primer_designer_education} from '../tools/promptOrganizer'
let GPT_complete=false
let isProcessing = false
let updatingInterface = false
// const textarea=document.querySelector('textarea')
// if(textarea)
//   {
//     textarea.style.backgroundColor="green"
//   }
// capture the root element of html documents
let rootEl = getRootElement()
//### subject ###
let channel = new BroadcastChannel('text-content-channel');
//### subject ###
let submitButton: HTMLButtonElement | null | undefined
let textArea: HTMLTextAreaElement | null
let controlbar: HTMLElement | null

 // main.1
export async function onPCR_Designer_Declare() {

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

 
// a"listening function" when a mouse is clicked or keyboard enter is pressed-> it will trigger handleSubmit function
 // main.2
 export async function onPCR_Designer_Declare_Education() {

  const userConfig = await getConfig();
  var query = (await compilePrompt_primer_designer_education()).toString();
  textArea = getTextArea();
  submitButton = getSubmitButton();
  
  //await handleSubmit(query)

  if (textArea && submitButton) {

      textArea.value = query;
      textArea.style.backgroundColor="light blue"
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);

          submitButton.disabled = false;
          submitButton.click();

  } 
 } 

//main.3 
 export async function onPCR_Designer_Declare_Education_Element_Conversation(query) {

 
  textArea = getTextArea()
  submitButton = getSubmitButton()

  if (textArea && submitButton) {
      textArea.value = query;
      textArea.innerText =query;
      //alert(textArea.value)
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);
      textArea.style.backgroundColor="green"
      submitButton.disabled = false;
      submitButton.click();

  } 
 } 

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW Makeup session for the control bar BELOW  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// elijia note
// making Jia button to ensure the these custom control bar can be properly placed 
// Jia Button has a simpler makeup and easiler to debug
// usage : replace renderControlbar with renderJiabutton to ensure the source of problem not from ChatGPT page
// function MyComponent() {
//   return (
//     <div>
//       <h6>Please Consult </h6>
//       <h6> The Great Instructor:</h6>
//       <button  id="Jiajia" onClick={alert("Jia wee")}>Jia</button>
//     </div>
//   );
// };

// function renderJiabutton() {
//   let div = document.querySelector('div.test')
//   if (div) div.remove()

//   div = document.createElement('div')
//   div.className = "test"
//   textArea = getTextArea()
//   const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement
 
//   textareaParentParent?.insertBefore(div, textareaParentParent.firstChild)
//   render(<MyComponent />, div)
//   console.log("renderJiabutton() is just triggered")
// }

// elijia note
// main.4
async function renderControlbar() {
  try {
     
      textArea = getTextArea()
      const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement
      const { insertionRootDiv, insertionRoot } = await createInsertionRoot('content-scripts/mainUI.css')
      insertionRootDiv.classList.add('cb-toolbar')
      textareaParentParent?.appendChild(insertionRootDiv)

      render(<Controlbar textarea={textArea} />, insertionRoot)
      //render(<MyComponent />,  insertionRootDiv)
      console.log("renderControlbar() is just triggered")
  } catch (e) 
  {
      if (e instanceof Error) 
      {
          //showErrorMessage(Error(`Error loading ChatbioGPT Controlbar: ${e.message}. Please reload the page (F5).`))
      }
  }
}

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE Makeup session for the control bar ABOVE  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@


// take the query from chatGPT textarea and return a download primer file 
//main.5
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

    accession_search_results = await accessionSearch(searchRequest, userConfig);
    console.log("accessionSearch result in processQuery_primer, number of results :"+accession_search_results[0].url)
    if(accession_search_results.length > 0 || accession_search_results[0].url!="")
    {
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

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW User Interface Update function BELOW  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// A User interface update function, when triggered, the web page will change
//main.6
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

    submitButton?.addEventListener("click", onSubmit)

    textArea?.addEventListener("keydown", onSubmit)
    
    updatingInterface = false
    
//elijia note
// //renderSidePanel2()
// let textArea=document.querySelector('textarea')
if(textArea)
   {
     textArea.style.backgroundColor="lightblue"
    //await renderJiabutton()
    // Eli noted
    // const main = () => {
    //   const rootElement = createSidebar();
    //   document.body.appendChild(rootElement);
    // };
    // main();
    // Eli noted
  }
   // elijia note
   
}

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE User Interface Update function ABOVE  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@



//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW Web Page monitoring function BELOW  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// monitor any change event from web page
function observeMutations(targetNode: HTMLElement) 
{
 
   textArea = getTextArea()
   let GPTs_reply =Math.random().toString();
   channel.postMessage(GPTs_reply);
  //textArea.style.background = "#FF5733"
    return new Promise<void>((resolve) => {

      const observer = new MutationObserver(async (mutationsList, observer) => {
        for (const mutation of mutationsList) {
          const targetElement = mutation.target as HTMLElement;
        
          if (targetElement.hasAttribute("data-message-author-role")) {  
            let GPTs_reply = targetElement.firstChild?.textContent?.toString().trim();
    
            if(GPTs_reply !="")
              {
                //alert(GPTs_reply)
                GPTs_reply =Math.random().toString();
                // sendMessageToSidePanel(GPTs_reply)
                // sendMessageToBackground_C(GPTs_reply)
                // Example usage:
                //unblocked at7/2/2024 please
                // const elements = getElementsByDataMessageAuthorRole();
                // saveElements(elements);
                 //unblocked  at7/2/2024 please             
                //##########subject #################
                channel.postMessage(GPTs_reply);
                //##########subject##################
                // console.log("following")
                // console.log(elements.length-1);
                // console.log(elements[elements.length-1].outerText);
                // console.log("above")


              

                 //alert(GPTs_reply)
                  // temporary disable 6/15 7:22pm
                  //sendMessageToBackground(GPTs_reply )
                  //const data = { 'data-message-author-role-assistant': GPTs_reply  };
                //  working below
                //   chrome.storage.local.set({ messageFrom_ChatGPT_via_Background: GPTs_reply }, () => {
                //   //alert( "data-message-author-role-assistant's  reply saved");
                //   console.log("data-message-author-role-assistant's  reply saved");
                // });
                
  
                
              }
            }
          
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
             let primer_design_link = ""
            if ( Array.from(targetElement.classList).join("_").toString()=="markdown_prose_w-full_break-words_dark:prose-invert_light"){
             // console.log("parse string with Mutation Observer "+parsedOrg+" "+parsedGene);
              
              try {
                const userConfig = await getConfig();
              //   for (const [key, value] of Object.entries(userConfig)) {
              //     console.log(`Key: ${key}, Value: ${value}`);
              // }
              
                primer_design_link =await processQuery_primer(parsedOrg+" "+parsedGene, userConfig);


                console.log("primer_design_link in Mutation Observer "+primer_design_link)
                let compiledPrompt = ""
                //"result-streaming markdown prose w-full break-words dark:prose-invert light"
                if(primer_design_link == null)
                {
                   console.log("primer_design_link is null when used at observeMutations")
                }
                else if(primer_design_link =="Zero_accessionSearch"){
                  //alert("accession Search return no accession: "+ primer_design_link)
                  compiledPrompt =" Sorry, given the gene and organism, within a reasonable range of DNA template can not be found! "
                }
                else
                {
                  if (primer_design_link != "Zero_accessionSearch") {
                    //alert("ncbi link,"+primer_design_link+",")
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

          //if (targetElement.nodeName.toString() === "DIV" && targetElement.hasAttribute("data-message-author-role")) {
          //  {  
          // const text = targetElement.firstChild?.textContent;
  
          //   {
          //     alert(text)
          //   }
          // }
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
  
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE Web Page monitoring function ABOVE  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 


//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW Everything from Here Main Entrance of Extension BELOW  @@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 
  window.onload = function () {

      
  upDateInterface();

  
  //Eli  noted

  if (window.location.href.startsWith("https://chatgpt.com/"))
    {


      observeMutations(rootEl)
      .then(() => {
        console.log('Mutation observation completed.');
      })
      .catch((error) => {
        console.error('Error:', error);
      });
      return 
    }
  //Eli noted  


  };

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE Everything from Here Main Entrance of Extension ABOVE  @@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 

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
        //textArea.style.background = "#F9EE01"
        textArea.value=''
  
        textArea.innerHTML=''
        textArea.readOnly=true
        await handleSubmit(query)
        textArea.readOnly=false
        //textArea.style.background = "#FF5733"
        isProcessing = false
    }
  }
  
  
  
  async function handleSubmit(query: string) {
  
    if (!textArea) return
  
    const userConfig = await getConfig()
  
  
  
    if (userConfig.webAccess == 2  &&  !userConfig.education_mode) {
  
        textArea.value = query
        pressEnter()
        console.log("in handleSubmit: userConfig.webAccess: "+userConfig.webAccess +" and the query is: "+query)
    }
    else{
         // alert(userConfig.education_mode)
      try {
          let results: PubMedSearchResult[] | undefined
          let compiledPrompt: string = ""
          if(userConfig.webAccess == 3 &&  !userConfig.education_mode)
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
           if(userConfig.webAccess == 1  &&  !userConfig.education_mode)
          {
             results = await processQuery_medline(query, userConfig)
             //alert(" number of public medline search results "+results.length)
             compiledPrompt = await pubMedCompilePrompt(results,query, userConfig.education, userConfig.language)
          }
  
          if(!userConfig.education_mode)
          {
              console.log("in handleSubmit, "+results?.toString())
          
              textArea.value = compiledPrompt
              
              console.log("in handleSubmit, prior to pressEnter")
  
          }
          // toggle switch status: alert(userConfig.education_mode)
  
    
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





//====================================================================
// code below is for ncbi page: Function to handle mouse hover over input elements

function sendMessageToBackground_N(text) {

  chrome.runtime.sendMessage({ message: "input_element_from_ncbi", text: text }, function(response) {
    console.log("Response from background:", response);
  });
}
function sendMessageToBackground_C(text) {

  chrome.runtime.sendMessage({ message: "input_element_from_chatgpt", text: text }, function(response) {
    console.log("Response from background:", response);
  });
}
function handleMouseOver(event: MouseEvent) {
  //const elements = getElementsByDataMessageAuthorRole();
  //saveElements(elements);
  
  const target = event.target as HTMLElement;
  if (target.tagName.toLowerCase() === 'input')
  {

    if (target) { 
      
      //temporary disable 6/15/7:17pm 
      //sendMessageToBackground_N(target.id)
      //temporary disable 6/18 11:39 pm
      //sendMessageToSidePanel(target.id);
      //not working 6/20 9:33 am
      //sendMessageToEveryOne(target.id+"2ChatGPT")
      addHoverEffect(target);
      
    }
    
  }
  

}

let hoverTimer: NodeJS.Timeout | null = null; 
function addHoverEffect(element: HTMLElement): void {
  
  
  element.addEventListener('mouseenter', () => {
    // hoverTimer = window.setTimeout(() => {
    //   element.classList.add('red-border');
    // }, 1000);
    hoverTimer = setTimeout(() => sendMessageToBackground_N(element.id), 3000);
    element.classList.add('red-border');
  });

  element?.addEventListener('mouseout', function() {
    if (hoverTimer) {
      clearTimeout(hoverTimer); // Clear the timeout if it exists
      hoverTimer = null; // Reset hoverTimer after clearing
    }
    element.classList.remove('red-border');
  });

  // element.addEventListener('mouseleave', () => {
  //   if (hoverTimer !== null) {
  //     clearTimeout(hoverTimer);
  //     hoverTimer = null;
      
  //   }
  //   element.classList.remove('red-border');
  // });
}



// Function to enable mouseover detection
function enableMouseOverDetection() {
  document.addEventListener('mouseover', handleMouseOver);

}

// // Function to disable mouseover detection
// function disableMouseOverDetection() {
//   document.removeEventListener('mouseover', handleMouseOver);
// }

// Listener for messages from the background script
// chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
//   if (message.action === 'enableMouseOverDetection') {
//     enableMouseOverDetection();

//   } else if (message.action === 'disableMouseOverDetection') {
//     disableMouseOverDetection();
//   }
// });

// Check the current page URL to set the initial state
if (window.location.href.includes('https://www.ncbi.nlm.nih.gov/tools/primer-blast/')) {
  enableMouseOverDetection();
}

// content.ts --receiving message sent from step 3. - chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.message=="input_element_from_ncbi_B"  ) {
    //alert("receiving")
    //Following is a debug session for NCBI primer design page
    // In case, the mouse hover doesn't trigger a message for chatGPT conversation input
    // this blocked session can be used for debugging

    // Create a new div element
    // alert(request.text);
    // const messageDiv = document.createElement('div');
    // messageDiv.textContent = request.message;

    // // Style the div (optional)
    // messageDiv.style.position = 'fixed';
    // messageDiv.style.top = '10px';
    // messageDiv.style.right = '10px';
    // messageDiv.style.backgroundColor = 'yellow';
    // messageDiv.style.padding = '10px';
    // messageDiv.style.zIndex = '1000';
    // messageDiv.style.border = '1px solid black';

    // // Append the div to the body
    // document.body.appendChild(messageDiv);

    // // Remove the message after a few seconds (optional)
    // setTimeout(() => {
    //   document.body.removeChild(messageDiv);
    // }, 3000);

    // sendResponse({ status: "Message received and displayed" });

    // the following function will be triggered when each time it receives
    // request message- input_element_from_ncbi- from background 
    onPCR_Designer_Declare_Education_Element_Conversation(request.text);

  }

  if (request.message=="input_inquery_from_side_panel_B")
  {
      const elements = getElementsByDataMessageAuthorRole();
      saveElements(elements);
  }
});

function sendMessageToSidePanel(message) {
  chrome.storage.local.set({ messageFrom_ChatGPT_via_Background: message }, () => {
    console.log("Message sent to side panel from ncbi via storage:", message);
  });
}

// Not working  below becasue of Violation] Added non-passive event listener to a scroll-blocking <some> event. Consider marking event handler as 'passive' to make the page more responsive. See <URL>
// function sendMessageToEveryOne(message) {
//   chrome.storage.local.set({ messageToEveryOne: message }, () => {
//     console.log("Message sent to Every One:", message);
//   });
// }

// chrome.storage.onChanged.addListener((changes, namespace) => {
//   //alert(changes.messageToEveryOne.newValue)
//   //if (namespace === 'local') {
//     {
//       if (changes.messageToEveryOne) {

//        if(changes.messageToEveryOne.newValue.containsString("_2ChatGPT"))
//         {
//           alert(changes.messageToEveryOne.newValue)
//           //onPCR_Designer_Declare_Education_Element_Conversation("now my mouse hoves over "+changes.messageToEveryOne.newValue);
//         }
//       if(changes.messageToEveryOne.newValue.containsString("_2SidePanel"))
//         {
//             // enter to side panel
//         }
//     }
//   }
// });
// Not working  above
function getElementsByDataMessageAuthorRole(): HTMLElement[] {
  // Use querySelectorAll to find all elements with the specified attribute
  const elements = document.querySelectorAll('[data-message-author-role]');
  // Convert NodeList to Array
  const elementsArray = Array.from(elements) as HTMLElement[];

  return elementsArray;
}
function saveElements(elements) {
  // Serialize the elements (convert to outerHTML or some identifying attributes)
  const serializedElements = elements.map(el => el.outerHTML);

  // Save serialized elements to chrome.storage.local
  chrome.storage.local.set({ savedElements: serializedElements }, function() {
      console.log('Elements saved to chrome.storage');
  });
}

// document.body.addEventListener('mousemove', function(event) {
//   const elements = getElementsByDataMessageAuthorRole();
//   saveElements(elements);
// });
//==============enhance trigger channel direct side panel to content script====================
// chrome.runtime.onMessage.addListener(
//     (request, sender, sendResponse) => 
//   {

//     if (request.message=="FROM_SIDE_PANEL_call_via_B2") 
//     {
//       console.log("Listener B2 in MainUI is triggered  by  FROM_SIDE_PANEL_call");
//       let  result="cc";
//       //working below:
//      //const elements = getElementsByDataMessageAuthorRole();
//      //saveElements(elements);
//      //working above

//      //sendResponse({ status: "Successfully save the update elements on MainUI- FROM_SIDE_PANEL_call_via_B2" });
//      //alert("hit");
//      //const result=getSingleElementsByDataMessageAuthorRole();
//      //sendResponse({ status: "Message received and UI updated" });
//     }
//     //return true;
//   }
// );




function getSingleElementsByDataMessageAuthorRole(): string {
  // Use querySelectorAll to find all elements with the specified attribute
  const elements = document.querySelectorAll('[data-message-author-role]');
  // Convert NodeList to Array
  const elementsArray = Array.from(elements) as HTMLElement[];
  if (elementsArray.length >0)
  {
    return elementsArray[0].textContent;
  }
  else{
    return "x";
  }

}
//==============enhance trigger channel direct side panel to content script====================

// Function to send a message to another tab


// Listen for messages from other tabs
// chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
//   if (request.message) {
//     // Update the UI based on the received message
//     console.log("get response...at UI")
//     sendResponse({ status: "Message received and UI updated" });
//   }
// });




