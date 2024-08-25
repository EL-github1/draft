// importing the elements and styles for the web document
//npm run build-prod
import '../style/base.css'
import { h, render } from 'preact'
import {  getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo } from '../tools/elementFinder'
import Controlbar from '../components/controlbar'
import Footer from '../components/footer'
import { getConfig, Config } from '../tools/configManager'
import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './triggerSearch'
import createInsertionRoot from '../tools/createInsertionRoot'
import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer , compilePrompt_primer_designer_education, } from '../tools/promptOrganizer'
let isProcessing = false
let updatingInterface = false
let chatGptFooter: HTMLDivElement | null
// const textarea=document.querySelector('textarea')
// if(textarea)
//   {
//     textarea.style.backgroundColor="green"
//   }
// capture the root element of html documents
let rootEl = getRootElement()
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
 export async function onPCR_Designer_Declare_EducationUCSD() {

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
//  export async function onPCR_Designer_Declare_Education_Element_Conversation(query) {

//   textArea = getTextArea()
//   submitButton = getSubmitButton()

//   if (textArea && submitButton) {
//       textArea.value = query;
//       textArea.innerText =query;
//       //alert(textArea.value)
//       const inputEvent = new Event("input", { bubbles: true });
//       textArea.dispatchEvent(inputEvent);
//       textArea.style.backgroundColor="green"
//       submitButton.disabled = false;
//       submitButton.click();

//   } 
//  } 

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
            if(primer_design_link == "None" )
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
    
    return [accession_search_results[0].body, primer_design_link]
}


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
    
    if (window.location.href.startsWith("https://chatgpt.com/"))
    {
      await renderControlbar();
    }




    submitButton?.addEventListener("click", onSubmit)

    textArea?.addEventListener("keydown", onSubmit)
    
    updatingInterface = false
    
//elijia note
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
  //textArea.style.background = "#FF5733"
    return new Promise<void>((resolve) => {

      const observer = new MutationObserver(async (mutationsList, observer) => {
        for (const mutation of mutationsList) {
          const targetElement = mutation.target as HTMLElement;
        
          if (targetElement.hasAttribute("data-message-author-role")) {  
            let GPTs_reply = targetElement.firstChild?.textContent?.toString().trim();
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
             let primer_design_link = "";
             let accession_number = "";
            if ( Array.from(targetElement.classList).join("_").toString()=="markdown_prose_w-full_break-words_dark:prose-invert_light"){
             // console.log("parse string with Mutation Observer "+parsedOrg+" "+parsedGene);
              
              try {
                const userConfig = await getConfig();
              //   for (const [key, value] of Object.entries(userConfig)) {
              //     console.log(`Key: ${key}, Value: ${value}`);
              // }
              
                [accession_number, primer_design_link] =await processQuery_primer(parsedOrg+" "+parsedGene, userConfig);
                console.log("primer_design_link in Mutation Observer "+primer_design_link)
                let compiledPrompt = ""
                //"result-streaming markdown prose w-full break-words dark:prose-invert light"
                if(primer_design_link == null)
                {
                   console.log("primer_design_link is null when used at observeMutations")
                }
                else if(primer_design_link =="Zero_accessionSearch" || primer_design_link.replace(/^\s+|\s+$/g, '') ==""){
                  //alert("accession Search return no accession: "+ primer_design_link)
                  compiledPrompt =" Sorry, given the gene and organism, within a reasonable range of DNA template can not be found! "
                }
                else
                {
                  if (primer_design_link != "Zero_accessionSearch") {
                    //alert("ncbi link,"+primer_design_link+",")
                  compiledPrompt = await compilePrompt_primer_design_link(accession_number,primer_design_link);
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
    

    const isKeyEvent = event instanceof KeyboardEvent
    console.log(`Event detected: type=${event.type}, key=${isKeyEvent ? event.key : 'N/A'}, shiftKey=${isKeyEvent ? event.shiftKey : 'N/A'}, isComposing=${isKeyEvent ? event.isComposing : 'N/A'}`);
    if (!textArea) return
  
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
  
    alert("handleSubmit "+userConfig.education_mode)
  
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
              console.log("in handleSubmit, "+results?.toString());
          
              textArea.value = compiledPrompt;
              
              console.log("in handleSubmit, prior to pressEnter");
  
          }else{
            textArea.value =  query;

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
    textArea = getTextArea()
    submitButton = getSubmitButton()
    if (!textArea)
    {
        console.log("in pressEnter,textarea is not captured")
        textArea = getTextArea()
    }
    if (textArea && submitButton)
    {

        console.log("in pressEnter, textarea is captured")
        alert(textArea.value)
        const inputEvent = new Event("input", { bubbles: true });
        textArea.dispatchEvent(inputEvent);
        submitButton.click();
        //textArea.value = ''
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

function sendMessageToBackground_N(element_id) {
  alert(element_id)
  chrome.runtime.sendMessage({ message: "input_element_from_ncbi", text: element_id }, function(response) {
    console.log("Response from background:", response);
  });
  //extra adding 7/26 2024
  // chrome.storage.local.set({ messageFrom_NCBI_B: text }, () => {
  //   console.log("Message sent to side panel via storage in sendMessageToBackground_N : ", text);
  // });
}

function handleMouseOver(event: MouseEvent) {
  //const elements = getElementsByDataMessageAuthorRole();
  //saveElements(elements);
  
  const target = event.target as HTMLElement;
  if (target.tagName.toLowerCase() === 'input')
  {
    target.classList.add('red-border')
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
  // if (target.tagName.toLowerCase() === 'th')
  // {
  //   addHoverEffect(target);
  // }
  

}

let hoverTimer: NodeJS.Timeout | null = null; 
function addHoverEffect(element: HTMLElement): void {
  
  
  element.addEventListener('mouseenter', () => {
    hoverTimer = setTimeout(() => sendMessageToBackground_N(element.id), 500);
    element.classList.add('red-border');
    //element.style.setProperty('border', '5px solid RED', 'important');
  });

  element?.addEventListener('mouseout', function() {
    if (hoverTimer) {
      clearTimeout(hoverTimer); // Clear the timeout if it exists
      hoverTimer = null; // Reset hoverTimer after clearing
    }
    element.classList.remove('red-border');
  });


}



// Function to enable mouseover detection
function enableMouseOverDetection() {
  document.addEventListener('mouseover', handleMouseOver);

}



// Check the current page URL to set the initial state
if (window.location.href.includes('https://genome.ucsc.edu/cgi-bin/hgPcr') || window.location.href.includes('https://www.ncbi.nlm.nih.gov/tools/primer-blast/' )) {
  enableMouseOverDetection();
}

// content.ts --receiving message sent from step 3. - chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
// chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
//   if (request.message=="input_element_from_ncbi_B") {
//     onPCR_Designer_Declare_Education_Element_Conversation(request.text);
//   }

  // if (request.message=="input_inquery_from_side_panel_B")
  // {
  //     const elements = getElementsByDataMessageAuthorRole();
  //     saveElements(elements);
  // }
// });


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



//=======================color elements==========
chrome.storage.onChanged.addListener((changes, namespace) => {

  chrome.storage.local.get('savedIndices', function(result) {
    if (result.savedIndices) {
      removeColorBorders();
      const indices = result.savedIndices;
      console.log('Retrieved indices:', indices);
      const colorInfo = getColorInfo(indices);
       applyBorderColor(colorInfo);
      // indices.forEach(index => {
      // alert(index)
      // });
    } else {
      console.log('No indices found in storage');
    }

});
})
const color_map= [
  {"index": 1, "name": "getURL", "id": "getURL", "color": "#FF5733"},
  {"index": 2, "name": "resetlink", "id": "resetlink", "color": "#33FF57"},
  {"index": 3, "name": "INPUT_SEQUENCE", "id": "seq", "color": "#5733FF"},
  {"index": 4, "name": "PRIMER5_START", "id": "PRIMER5_START", "color": "#FF33A1"},
  {"index": 5, "name": "PRIMER5_END", "id": "PRIMER5_END", "color": "#33FFF7"},
  {"index": 6, "name": "PRIMER3_START", "id": "PRIMER3_START", "color": "#A133FF"},
  {"index": 7, "name": "PRIMER3_END", "id": "PRIMER3_END", "color": "#FF8F33"},
  {"index": 8, "name": "SEQFILE", "id": "upl", "color": "#33FF8F"},
  {"index": 9, "name": "EXCLUDE_XM_QUERY", "id": "EXCLUDE_XM_QUERY", "color": "#8F33FF"},
  {"index": 10, "name": "PRIMER_LEFT_INPUT", "id": "PRIMER_LEFT_INPUT", "color": "#FF3333"},
  {"index": 11, "name": "PRIMER_RIGHT_INPUT", "id": "PRIMER_RIGHT_INPUT", "color": "#33FF33"},
  {"index": 12, "name": "PRIMER_PRODUCT_MIN", "id": "PRIMER_PRODUCT_MIN", "color": "#3333FF"},
  {"index": 13, "name": "PRIMER_PRODUCT_MAX", "id": "PRIMER_PRODUCT_MAX", "color": "#FF33FF"},
  {"index": 14, "name": "PRIMER_NUM_RETURN", "id": "PRIMER_NUM_RETURN", "color": "#33FFFF"},
  {"index": 15, "name": "PRIMER_OPT_TM", "id": "PRIMER_OPT_TM", "color": "#A1FF33"},
  {"index": 16, "name": "PRIMER_MAX_TM", "id": "PRIMER_MAX_TM", "color": "#FF8FFF"},
  {"index": 17, "name": "PRIMER_MAX_DIFF_TM", "id": "PRIMER_MAX_DIFF_TM", "color": "#FF8F8F"},
  {"index": 18, "name": "PRIMER_ON_SPLICE_SITE", "id": "PRIMER_ON_SPLICE_SITE", "color": "#8FFF8F"},
  {"index": 19, "name": "SPLICE_SITE_OVERLAP_5END", "id": "SPLICE_SITE_OVERLAP_5END", "color": "#8F8FFF"},
  {"index": 20, "name": "SPLICE_SITE_OVERLAP_3END", "id": "SPLICE_SITE_OVERLAP_3END", "color": "#FF8FA1"},
  {"index": 21, "name": "SPLICE_SITE_OVERLAP_3END_MAX", "id": "SPLICE_SITE_OVERLAP_3END_MAX", "color": "#8FFFF7"},
  {"index": 22, "name": "MIN_INTRON_SIZE", "id": "MIN_INTRON_SIZE", "color": "#A18FFF"},
  {"index": 23, "name": "MAX_INTRON_SIZE", "id": "MAX_INTRON_SIZE", "color": "#FF8F57"},
  {"index": 24, "name": "SEARCH_SPECIFIC_PRIMER", "id": "SEARCH_SPECIFIC_PRIMER", "color": "#8FFF57"},
  {"index": 25, "name": "SEARCHMODE", "id": "SEARCHMODE", "color": "#5733A1"},
  {"index": 26, "name": "PRIMER_SPECIFICITY_DATABASE", "id": "PRIMER_SPECIFICITY_DATABASE", "color": "#A1FF8F"},
  {"index": 27, "name": "EXCLUDE_XM", "id": "EXCLUDE_XM", "color": "#FF5733"},
  {"index": 28, "name": "EXCLUDE_ENV", "id": "EXCLUDE_ENV", "color": "#33A1FF"},
  {"index": 29, "name": "ORGANISM", "id": "ORGANISM", "color": "#FFA1FF"},
  {"index": 30, "name": "ENTREZ_QUERY", "id": "ENTREZ_QUERY", "color": "#A1FFA1"},
  {"index": 31, "name": "TOTAL_PRIMER_SPECIFICITY_MISMATCH", "id": "PRIMER_SPECIFICITY_MISMATCH", "color": "#8F5733"},
  {"index": 32, "name": "PRIMER_3END_SPECIFICITY_MISMATCH", "id": "PRIMER_3END_SPECIFICITY_MISMATCH", "color": "#57A1FF"},
  {"index": 33, "name": "MISMATCH_REGION_LENGTH", "id": "MISMATCH_REGION_LENGTH", "color": "#A1FF57"},
  {"index": 34, "name": "TOTAL_MISMATCH_IGNORE", "id": "TOTAL_MISMATCH_IGNORE", "color": "#5733FF"},
  {"index": 35, "name": "MAX_TARGET_SIZE", "id": "MAX_TARGET_SIZE", "color": "#A157FF"},
  {"index": 36, "name": "NEWWIN", "id": "nw1", "color": "#A1A1FF"},
  {"index": 37, "name": "SHOW_SVIEWER", "id": "show_sviewer1", "color": "#33A157"},
  {"index": 38, "name": "HITSIZE", "id": "HITSIZE", "color": "#FFA157"},
  {"index": 39, "name": "EVALUE", "id": "EVALUE", "color": "#A1FF33"},
  {"index": 40, "name": "WORD_SIZE", "id": "WORD_SIZE", "color": "#FF5733"}
]

function getColorInfo(inputList) {
  return inputList.map(num => {
    const colorInfo = color_map.find(item => item.index === num);
    return colorInfo ? { id: colorInfo.id, color: colorInfo.color } : null;
  }).filter(item => item !== null);
}

function applyBorderColor(elementsInfo) {
  elementsInfo.forEach(info => {
    const element = document.getElementById(info.id);
    if (element) {
      element.style.setProperty('border', `2px solid ${info.color}`, 'important');
    }
  });
}

function removeColorBorders() {
  color_map.forEach(item => {
      const element = document.getElementById(item.id);
      if (element) {
          element.style.borderColor = 'transparent';
      }
  });
}