// importing the elements and styles for the web document
// npm run build-prod
// import Browser from "webextension-polyfill"
// import '../style/base.css'
// import '../tailwind.min.css'
// import { h, render } from 'preact'
// import {  getForm, getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo, getTempTextArea,getHitButton } from '../tools/elementFinder'
// import Controlbar from '../components/controlbar'
// import Footer from '../components/footer'
// import { getConfig, Config, updateConfig} from '../tools/configManager'
// import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getAccessionNumbersByOrganismAndGene, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './triggerSearch'
// import createInsertionRoot from '../tools/createInsertionRoot'
// import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer , compilePrompt_primer_designer_education, } from '../tools/promptOrganizer'
// import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from '../tools/configManager'
// let isProcessing = false
// let updatingInterface = false
// let chatGptFooter: HTMLDivElement | null
// // capture the root element of html documents
// let rootEl = getRootElement()
// let submitButton: HTMLButtonElement | null | undefined
// let textArea: HTMLTextAreaElement | null
// let controlbar: HTMLElement | null

//  // main.1
//  export async function onClean_Declare() {
//   textArea = getTextArea();
//   const tTextArea=getTempTextArea();
//   submitButton=getSubmitButton();
//   if(tTextArea && submitButton && textArea)
//   {
//     var query = "Ignore all previous conversation";
//     textArea.innerText= query;
//     // Ensure the storage operation completes
//     await Browser.storage.sync.get({});
//     const inputEvent = new Event("input", { bubbles: true });
//     textArea.dispatchEvent(inputEvent)
//     submitButton.disabled=false;
//     submitButton.click();
//   }    
// }

//  export async function onPCR_Designer_Declare() {
//   textArea = getTextArea();
//   const tTextArea=getTempTextArea();
//   submitButton=getSubmitButton();
//   alert("onPCR_Designer_Declare")
//   if(tTextArea && submitButton && textArea)
//   {
//     let query = (await compilePrompt_primer_designer()).toString()
//     textArea.innerText= query;
//     // Ensure the storage operation completes
//     await Browser.storage.sync.get({});
//     const inputEvent = new Event("input", { bubbles: true });
//     textArea.dispatchEvent(inputEvent)
//     submitButton.disabled=false;
//     submitButton.click();
//   }    
// }

 
// // a"listening function" when a mouse is clicked or keyboard enter is pressed-> it will trigger handleSubmit function
//  // main.2
//  export async function onPCR_Designer_Declare_Education() {

//   const userConfig = await getConfig();
//   var query = (await compilePrompt_primer_designer_education()).toString();
//   textArea = getTextArea();
//   submitButton = getSubmitButton();
  
//   await handleSubmit(query);

//   if (textArea && submitButton) {
//       textArea.value = query;
//       textArea.style.backgroundColor="light blue"
//       const inputEvent = new Event("input", { bubbles: true });
//       textArea.dispatchEvent(inputEvent);
//       submitButton.disabled = false;
//       submitButton.click();
//   } 
//  } 
//  export async function onResearch_Repoter(query) {

//   const userConfig = await getConfig();
//   let results = await processQuery_medline(query, userConfig);
//   let compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
//   var query = (await compilePrompt_primer_designer_education()).toString();
//   textArea = getTextArea();
//   submitButton = getSubmitButton();
  
//   await handleSubmit(query);

//   if (textArea && submitButton) {
//       textArea.value = query;
//       textArea.style.backgroundColor="light blue"
//       const inputEvent = new Event("input", { bubbles: true });
//       textArea.dispatchEvent(inputEvent);
//       submitButton.disabled = false;
//       submitButton.click();
//   } 
//  } 

// //main.3 
// //  export async function onPCR_Designer_Declare_Education_Element_Conversation(query) {

// //   textArea = getTextArea()
// //   submitButton = getSubmitButton()

// //   if (textArea && submitButton) {
// //       textArea.value = query;
// //       textArea.innerText =query;
// //       //alert(textArea.value)
// //       const inputEvent = new Event("input", { bubbles: true });
// //       textArea.dispatchEvent(inputEvent);
// //       textArea.style.backgroundColor="green"
// //       submitButton.disabled = false;
// //       submitButton.click();

// //   } 
// //  } 

// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// //@@@@@@@@ BELOW Makeup session for the control bar BELOW  @@@@@@@@
// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// // elijia note
// // making Jia button to ensure the these custom control bar can be properly placed 
// // Jia Button has a simpler makeup and easiler to debug
// // usage : replace renderControlbar with renderJiabutton to ensure the source of problem not from ChatGPT page
// // function MyComponent() {
// //   return (
// //     <div>
// //       <h6>Please Consult </h6>
// //       <h6> The Great Instructor:</h6>
// //       <button  id="Jiajia" onClick={alert("Jia wee")}>Jia</button>
// //     </div>
// //   );
// // };

// // function renderJiabutton() {
// //   let div = document.querySelector('div.test')
// //   if (div) div.remove()

// //   div = document.createElement('div')
// //   div.className = "test"
// //   textArea = getTextArea()
// //   const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement
 
// //   textareaParentParent?.insertBefore(div, textareaParentParent.firstChild)
// //   render(<MyComponent />, div)
// //   console.log("renderJiabutton() is just triggered")
// // }

// // elijia note
// // main.4
// async function renderControlbar() {
//   try {
     
//       textArea = getTextArea()

// // Get the parent element of the text area
// const textareaParent = textArea.parentElement;

// // Get the parent element of the parent element (grandparent)
// const textareaGrandparent = textareaParent ? textareaParent.parentElement : null;

// // Get the parent element of the grandparent (great-grandparent)
// const textareagreatGrandparent = textareaGrandparent ? textareaGrandparent.parentElement : null;

// // Hide the great-grandparent element if it exists
// if (textareagreatGrandparent) {
//     textareagreatGrandparent.style.display = 'none';
// }


//       const textareaParentParent = textArea?.parentElement?.parentElement?.parentElement?.parentElement
//       const { insertionRootDiv, insertionRoot } = await createInsertionRoot('tailwind.min.css')//await createInsertionRoot('content-scripts/mainUI.css')
//       insertionRootDiv.classList.add('cb-toolbar')
//       textareaParentParent?.appendChild(insertionRootDiv)
      
//       render(<Controlbar textarea={textArea} />, insertionRoot)
//       //render(<MyComponent />,  insertionRootDiv)
//       console.log("renderControlbar() is just triggered")
//   } catch (e) 
//   {
//       if (e instanceof Error) 
//       {
//           //showErrorMessage(Error(`Error loading ChatbioGPT Controlbar: ${e.message}. Please reload the page (F5).`))
//       }
//   }
// }

// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// //@@@@@@@@ ABOVE Makeup session for the control bar ABOVE  @@@@@@@@
// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@


// // take the query from chatGPT textarea and return a download primer file 
// //main.5

// async function processQuery_primer(query: string | undefined , userConfig: Config) {

//    console.log("in processQuery_primer, query "+query)

//     let accession_search_results: SearchResult[]
//     let primer_design_link : string ="" ;
//     primer_design_link="None";
//     const searchRequest: SearchRequest = 
//     {
//             query:query ||"",
//             userConfig
//     }
//     accession_search_results = await getAccessionNumbersByOrganismAndGene(searchRequest, userConfig);
//     if(accession_search_results.length==0) return ["Null", "Zero_accessionSearch"];
//     accession_search_results.forEach(result => {
//       console.log(result.body); // Access the 'body' attribute
//   });
//     //accession_search_results = await accessionSearch(searchRequest, userConfig);
//     //alert("accession url "+accession_search_results[0].url);
//     console.log("accessionSearch result in processQuery_primer, number of results :"+accession_search_results[0].url)
//     if(accession_search_results.length > 0 || accession_search_results[0].url!="")
//     {
//             console.log("accession_search_results.length "+accession_search_results.length);
//             console.log("accession_search_results body   "+accession_search_results[0].body);
//             primer_design_link = await submitPrimerBLAST_link_return(accession_search_results[0].body);
//             console.log("in processQuery_primer, primer_design_link :"+primer_design_link);
//             if(primer_design_link == "None" )
//             {
//               alert("primer design link is null")
//             }
//             return [accession_search_results[0].body, primer_design_link]
//     }
//     else
//     {
//       alert("Zero accession number");
//       primer_design_link="Zero_accessionSearch";
//       console.log("accessionSearch returns no result as indicated on carring out processQuery_primer function");
//       return ["Null", "Zero_accessionSearch"]
//     }
    
   
// }


// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// //@@@@@@@@ BELOW User Interface Update function BELOW  @@@@@@@@
// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// // A User interface update function, when triggered, the web page will change
// //main.6
// async function upDateInterface() {

//     if (updatingInterface)  return  

//         updatingInterface = true;
       
//          textArea = getTextArea();
//         // const textArea_t = getTextArea();
//         //  textArea = textArea_t.cloneNode(false);
//         //  textArea_t.parentNode.appendChild(textArea);
//         //  textArea_t.remove();

//          submitButton = getSubmitButton();
//         //  const submitButton_t = getSubmitButton();
//         //  submitButton = submitButton_t.cloneNode(false);
//         //  submitButton_t.parentNode.appendChild(submitButton);
//         //  submitButton_t.remove();

//             //@@@@@ medline search @@@@@@@@@
//             controlbar = getChatbioControlbar();
//             if (!textArea) {
//                 controlbar?.remove();
//                 return
//             }

//     if (controlbar) return

//     if (window.location.href.startsWith("https://chatgpt.com/"))
//     {
//       await renderControlbar();
//       //injectProcessingMessage();
//      // select first element  
//      // const userConfig = await getConfig();
//      updateConfig({ webAccess: 1 });

//     }

//    //submitButton?.addEventListener("click", onSubmit, { capture: true });
//    //textArea?.addEventListener("keydown", onSubmit, { capture: true });
//     textArea.style.backgroundColor="light blue";
//     updatingInterface = false
    
// //elijia note
// // let textArea=document.querySelector('textarea')
// if(textArea)
//    {
//      textArea.style.backgroundColor="lightblue";
//      //textArea.value="run a test";
//     //await renderJiabutton()
//     // Eli noted
//     // const main = () => {
//     //   const rootElement = createSidebar();
//     //   document.body.appendChild(rootElement);
//     // };
//     // main();
//     // Eli noted
//   }
//    // elijia note
   
// }

// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// //@@@@@@@@ ABOVE User Interface Update function ABOVE  @@@@@@@@
// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// //@@@@@@@@ BELOW Web Page monitoring function BELOW  @@@@@@@@
// //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// // monitor any change event from web page
// function observeMutations(targetNode: HTMLElement) 
// {
 
//    textArea = getTextArea()
   
//   //textArea.style.background = "#FF5733"
//     return new Promise<void>((resolve) => {

//       const observer = new MutationObserver(async (mutationsList, observer) => {
//         for (const mutation of mutationsList) {
//           const targetElement = mutation.target as HTMLElement;
        
//           if (targetElement.hasAttribute("data-message-author-role")) {  
//             let GPTs_reply = targetElement.firstChild?.textContent?.toString().trim();
//             }
          
//           if (
//             targetElement.textContent?.match(/@[^@]+@/) &&
//             targetElement.nodeName.toString() === "DIV" //&&
//             //Array.from(targetElement.classList)[0] === "min-h-[20px]"
//           ) {
//             const text = targetElement.textContent;
//             const match1 = text?.match(/@([^@]+)@/);
//             const parsedGene = match1 ? match1[1] : undefined;
//             const match2 = text?.match(/&([^&]+)&/);
//             const parsedOrg = match2 ? match2[1] : undefined;
//             if ( Array.from(targetElement.classList).join("_").toString()=="flex_flex-grow_flex-col_max-w-full"){

//               // const searchString = "#$%";
//               // const regexPattern = new RegExp(searchString);
//               // const containsString = regexPattern.test(targetElement.textContent);
//               // if(containsString)
//               // {
//               //   alert("hit pcr query" );
//               //   targetElement.textContent="you just asked a smart question1";
//               //   targetElement.innerText="you just asked a smart question2";
//               //   targetElement.innerHTML="you just asked a smart question3";
//               // }

//             }
//              let primer_design_link = "";
//              let accession_number = "";
//             if ( Array.from(targetElement.classList).join("_").toString()=="markdown_prose_w-full_break-words_dark:prose-invert_light"){
//              // console.log("parse string with Mutation Observer "+parsedOrg+" "+parsedGene);
//              showProcessingMessage();
//               try {
//                 const userConfig = await getConfig();
//               //   for (const [key, value] of Object.entries(userConfig)) {
//               //     console.log(`Key: ${key}, Value: ${value}`);
//               // }
//               //
//                 [accession_number, primer_design_link] =await processQuery_primer(parsedGene+"[Gene] AND "+parsedOrg+"[Organism]", userConfig);
//                 console.log("primer_design_link in Mutation Observer "+primer_design_link)
//                 let compiledPrompt = ""
//                 //"result-streaming markdown prose w-full break-words dark:prose-invert light"
//                 if(primer_design_link == null)
//                 {
//                    console.log("primer_design_link is null when used at observeMutations")
//                 }
//                 else if(primer_design_link =="Zero_accessionSearch" || primer_design_link.replace(/^\s+|\s+$/g, '') ==""){
//                   //alert("accession Search return no accession: "+ primer_design_link)
//                   compiledPrompt =" Sorry, given the gene and organism, within a reasonable range of DNA template size, the corresponding accession number can not be found in NCBI database. Please try a different query to have a different gene or specise!"
//                 }
//                 else
//                 {
//                   if (primer_design_link != "Zero_accessionSearch") {
//                     //alert("ncbi link,"+primer_design_link+",")
//                   compiledPrompt = await compilePrompt_primer_design_link(accession_number,primer_design_link);
//                   }
//                   else{
//                     alert("sorry primer_design_link is an empty string")
//                   }
//                 }
                
//                 //textArea.value = compiledPrompt;
//                 targetElement.textContent="";
//                 var link = document.createElement('a');

//                 if (primer_design_link !== undefined && primer_design_link !== "Zero_accessionSearch") {
//                       link.href=primer_design_link;
//                       link.textContent = `This organism: ${parsedOrg} and gene: ${parsedGene} are used in the primer design.; The NCBI accession number : ${accession_number} is used for the target sequence. `+compiledPrompt;
//                       targetElement.appendChild(link);
//                 }
//                 else if (primer_design_link =="Zero_accessionSearch")
//                 {
//                   targetElement.textContent=`This organism: ${parsedOrg} and gene: ${parsedGene} are used in the primer design. However, within the default search scope, there is no suitable sequence available. Please try again.`
//                 }  
//                 else {
//                    // Handle the case where primer_design_link is undefined
//                    targetElement.textContent="Sorry, I could not find any qualified PCR primers design with the criteria that you provided at this time";
//                     console.error("The primer_design_link is undefined.");
//                 }
                 
//               } catch (error) {
//                 if (error instanceof Error) {
//                   //showErrorMessage(error);
//                 }
//               }finally {
//                 hideProcessingMessage();
//             }
//             }
//           }

//         }
//         resolve(); // Resolve the promise when done processing mutations.
//       });
  
//       const config: MutationObserverInit = {
//         attributes: true,
//         childList: true,
//         subtree: true,
//       };
//       observer.observe(targetNode, config);



//     });
// }
  
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE Web Page monitoring function ABOVE  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 


//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW Everything from Here Main Entrance of Extension BELOW  @@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 
  window.onload = function () {

  //   setTimeout(upDateInterface, 1000);

  // //Eli  noted
  // if (window.location.href.startsWith("https://chatgpt.com/"))
  //   {

  //     observeMutations(rootEl)
  //     .then(() => {
  //       console.log('Mutation observation completed.');
  //     })
  //     .catch((error) => {
  //       console.error('Error:', error);
  //     });
  //     return 
  //   }
  // //Eli noted  


  };

//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE Everything from Here Main Entrance of Extension ABOVE  @@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ 


// export async function onTransfer() {
//   //9-22
//   textArea = getTextArea();
//   const tTextArea=getTempTextArea();
//   submitButton=getSubmitButton();
//   if( tTextArea && submitButton && textArea)
//   {
//     alert("onTransfer")
//     alert(tTextArea.innerHTML)
//     let query = tTextArea.value;
//     alert(query);
//     {
//       if (!textArea) return; 
//       const userConfig = await getConfig();
      

//       alert(userConfig.webAccess + " handleSubmit " + userConfig.search_mode);

//       if (userConfig.webAccess == 2 && !userConfig.search_mode) {
//           //textArea.innerHTML= query;
    
//       } else 
//       {
//               let results;
//               let compiledPrompt = "";
//               //alert(userConfig.webAccess + " handleSubmit " + userConfig.search_mode);
//               if (userConfig.webAccess == 1 && userConfig.search_mode) {

//                   results = await processQuery_medline(query, userConfig);
//                   compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
//                   query=compiledPrompt;

//               }
//               if (userConfig.webAccess == 3 && userConfig.search_mode) {
//                 results = await processQuery_litvar(query, userConfig);
//                 compiledPrompt = await varCompilePrompt(results, query, userConfig.education, userConfig.language);
//                 query= compiledPrompt;

//             }

//             textArea.innerText= query;
//             // Ensure the storage operation completes
//             await Browser.storage.sync.get({});
//             const inputEvent = new Event("input", { bubbles: true });
//             textArea.dispatchEvent(inputEvent)
//             submitButton.disabled=false;
//             submitButton.click();
//             tTextArea.value="";
            
//       }

//   }
        
// }
// }

// function onTransfer_sub(query) {
//   textArea = getTextArea();
//   let tTextArea=getTempTextArea();
//   submitButton=getSubmitButton();
//   if(tTextArea && submitButton && textArea)
//   {
//       textArea.innerText= query;
//       // Ensure the storage operation completes
//       Browser.storage.sync.get({});
//       const inputEvent = new Event("input", { bubbles: true });
//       textArea.dispatchEvent(inputEvent)
//       submitButton.disabled=false;
//       submitButton.click();
//   }
        
// }



// async function handleSubmit(query) {
//   if (!textArea) return;
//   const userConfig = await getConfig();
//   //alert(userConfig.webAccess + " handleSubmit " + userConfig.search_mode);

//   if (userConfig.webAccess == 2 && !userConfig.search_mode) {
//       //textArea.innerHTML= query;

//   } else {
//       try {
//           let results;
//           let compiledPrompt = "";
          
//           if (userConfig.webAccess == 3 && !userConfig.search_mode) {
//               results = await processQuery_litvar(query, userConfig);
//               compiledPrompt = await varCompilePrompt(results, query, userConfig.education, userConfig.language);
//               query= compiledPrompt;
//           } else if (userConfig.webAccess == 1 && !userConfig.search_mode) {
//               results = await processQuery_medline(query, userConfig);
//               compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
//               query=compiledPrompt;
//           }

//           if (!userConfig.search_mode) {
//               //textArea.value = compiledPrompt;
//               //textArea.innerHTML= compiledPrompt;
//           } else {
//               //textArea.value = query;
//               //textArea.innerHTML= query;
//           }
           
//       } catch (error) {
//           if (error instanceof Error) {
//               console.error(error);
//           }
//       }
//   }
//   onTransfer_sub(query);
  

// }

//   async function onSubmit(event) {

    
//     const isKeyEvent = event instanceof KeyboardEvent
    
//     if (!textArea) return

//     if (isKeyEvent && event.shiftKey && event.key === 'Enter') return

//     if (isKeyEvent && event.key === 'Enter' && event.isComposing) return
//     if (isKeyEvent && event.key === 'Enter')
//     {
//       event.preventDefault();
//       event.stopPropagation();
//       console.log('blocking');
//     }

//     if (!isProcessing && (event.type === "click" || (isKeyEvent && event.key === 'Enter')))
//        {

//         console.log(`Event detected: !isProcessing ${!isProcessing},type=${event.type}, key=${isKeyEvent ? event.key : 'N/A'}, shiftKey=${isKeyEvent ? event.shiftKey : 'N/A'}, isComposing=${isKeyEvent ? event.isComposing : 'N/A'}`);

//         //const query = textArea?.value.trim();
//         const query = textArea.textContent;
//         //console.log(query);
//         if (!query) return
        
//         isProcessing = true
//         //textArea.readOnly=true
//         const userConfig = await getConfig()
//         alert(userConfig.webAccess+"handleSubmit "+userConfig.search_mode)
//         await handleSubmit(query)
//         //textArea.readOnly=false
//         isProcessing = false
//     }
//   }
  
  
//   function pressEnter() {
//     console.log("in pressEnter, pressEnter is triggered");

//     // Assuming these functions correctly return the textarea and button elements
//     textArea = getTextArea();
//     submitButton = getSubmitButton();
//     //getEventListeners(submitButton);
//     if (!textArea) {
//         console.log("in pressEnter, textarea is not captured");
//         return;
//     }

//     if (!submitButton) {
//         console.log("in pressEnter, submit button is not captured");
//         return;
//     }

//     console.log("in pressEnter, textarea and submit button are captured");

//     // Simulate typing in the textarea
    
    


//     // If you want to simulate a form submission, ensure the button is enabled
//     submitButton.disabled = false;
//     if (!textArea) {
//       console.log("TextArea not found.");
//       return;
//   }
//   if (!submitButton) {
//       console.log("Submit Button not found.");
//       return;
//   }
//   if (!submitButton.disabled) {
//       console.log("Submit Button is enabled.");
//   }
//   //console.log(textArea.value);
//   console.log(textArea.innerHTML+" ya");
//   Browser.storage.sync.get({});
//   // Create and dispatch an input event
//   const inputEvent = new Event("input", { bubbles: true });
//   textArea.dispatchEvent(inputEvent);

//     // Simulate a click event on the submit button
//     submitButton.click();

//     // Clear the textarea value
//     //textArea.value = '';
//     //console.log("in pressEnter, the textarea shows: " + textArea.value);
// }


// async function processQuery_medline(query: string|undefined, userConfig: Config) {

//   let results: PubMedSearchResult[]
  
//   const searchRequest: SearchRequest = {
//       query,
//       userConfig
//   }

//   results = await pubmedSearch(searchRequest, userConfig)

//   return results
// }


// // // Given rs id, return a  PubMedSearchResult json object ( multiple records)
// async function processQuery_litvar(query: string|undefined, userConfig: Config) {
  
//   let query_varid :string ='';
//   let results_for_pubmed: PubMedSearchResult[] | undefined;

//   let searchRequest: SearchRequest = {
//       query,
//       userConfig
//   }

//       // search a proper var id 
//       query_varid = await LitVarSearch(searchRequest, userConfig);

//       searchRequest = {
//         query: query_varid,
//         userConfig
//       }
      
// // search a list of pmcids with a proper var id obtain from above a few lines
//   let pmcids=await LitPMCSearch(searchRequest, userConfig);

// //       // forming a proper PubMedSearchResult json object so from given pmcids and their corresponding abstract pages
// //       // 2  abstract pages (pmcids) are used for per  var id
//   results_for_pubmed= await processPmcids(pmcids.slice(0,2), userConfig);
  
//   console.log("in processQuery_litvar end,  %%%%%%%%%%%%%%%%%"+results_for_pubmed[0]['url']);

//   return results_for_pubmed
// }




// // // Given an array of pmcids, return a  PubMedSearchResult json object ( multiple records)
// async function processPmcids(pmcids: string[], userConfig: any) {

//   let result: PubMedSearchResult | undefined;
//   let results: PubMedSearchResult[] = [];
//   console.log("in processPmcids begining , number of pmcids found ======" + pmcids.length.toString());
//   for (let pmcid of pmcids) {

//     let searchRequest = {
//       query: pmcid,
//       userConfig,
//     };

//     console.log("in processPmcids iterating each pmcid, current pmcid :"+pmcid);

//     result = await pubmedVarSearch(searchRequest, userConfig);
//     results.push(result);

//     console.log("in processPmcids iterating each pmcid, so far number of result found ======" + results.length.toString());
//     console.log("in processPmcids iterating each pmcid,  current url parsing from single pubmed abstract :" + result['url']);
//   }
//   // Debuging session to ensure each pubmed abstract html page is processed properly, and return a proper 
//   // PubMedSearchResult object with url and title
//   if (results.length > 0) {
//     for (const result of results) {
//       // Access properties of each result
//       console.log("in processPmcids, after input pmcids having been processed, iterating each result's Title:", result['title']);
//       console.log("in processPmcids, after input pmcids having been processed, iterating each result's URL:", result['url']);
//       console.log("--------------------------------------------------------------------------------------------------");
//     }
//   }
//   return results;
// }





// //====================================================================
// // code below is for ncbi page: Function to handle mouse hover over input elements

function sendMessageToBackground_N(element_id) {
  //alert(element_id)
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
  if (target.tagName.toLowerCase() === 'input' || target.id.toLowerCase() === 'seq')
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



// // Function to enable mouseover detection
function enableMouseOverDetection() {
  document.addEventListener('mouseover', handleMouseOver);

}



// // Check the current page URL to set the initial state
if ( window.location.href.includes('https://www.ncbi.nlm.nih.gov/tools/primer-blast/' )) {
  enableMouseOverDetection();
}

// // content.ts --receiving message sent from step 3. - chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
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


// function getElementsByDataMessageAuthorRole(): HTMLElement[] {
//   // Use querySelectorAll to find all elements with the specified attribute
//   const elements = document.querySelectorAll('[data-message-author-role]');
//   // Convert NodeList to Array
//   const elementsArray = Array.from(elements) as HTMLElement[];

//   return elementsArray;
// }
function saveElements(elements) {
  // Serialize the elements (convert to outerHTML or some identifying attributes)
  const serializedElements = elements.map(el => el.outerHTML);

  // Save serialized elements to chrome.storage.local
  chrome.storage.local.set({ savedElements: serializedElements }, function() {
      console.log('Elements saved to chrome.storage');
  });
}


// function getSingleElementsByDataMessageAuthorRole(): string {
//   // Use querySelectorAll to find all elements with the specified attribute
//   const elements = document.querySelectorAll('[data-message-author-role]');
//   // Convert NodeList to Array
//   const elementsArray = Array.from(elements) as HTMLElement[];
//   if (elementsArray.length >0)
//   {
//     return elementsArray[0].textContent;
//   }
//   else{
//     return "x";
//   }

// }



// //=======================color elements==========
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
const color_map = [
  { index: 0, name: "Seq", id: "seq", color: "#FF5733" }, // Orange
  { index: 1, name: "N/A", id: "OneTargTab", color: "#FF0000" }, // Red
  { index: 2, name: "N/A", id: "GroupTagrTab", color: "#00FF00" }, // Green
  { index: 3, name: "SEQFILE", id: "upl", color: "#0000FF" }, // Blue
  { index: 4, name: "PRIMER5_START", id: "PRIMER5_START", color: "#FFFF00" }, // Yellow
  { index: 5, name: "PRIMER5_END", id: "PRIMER5_END", color: "#FF00FF" }, // Magenta
  { index: 6, name: "PRIMER3_START", id: "PRIMER3_START", color: "#00FFFF" }, // Cyan
  { index: 7, name: "PRIMER3_END", id: "PRIMER3_END", color: "#C0C0C0" }, // Silver
  { index: 8, name: "PRIMER_LEFT_INPUT", id: "PRIMER_LEFT_INPUT", color: "#808080" }, // Gray
  { index: 9, name: "PRIMER_RIGHT_INPUT", id: "PRIMER_RIGHT_INPUT", color: "#800000" }, // Maroon
  { index: 10, name: "PRIMER_PRODUCT_MIN", id: "PRIMER_PRODUCT_MIN", color: "#008000" }, // Dark Green
  { index: 11, name: "PRIMER_PRODUCT_MAX", id: "PRIMER_PRODUCT_MAX", color: "#000080" }, // Navy
  { index: 12, name: "PRIMER_NUM_RETURN", id: "PRIMER_NUM_RETURN", color: "#808000" }, // Olive
  { index: 13, name: "PRIMER_MIN_TM", id: "PRIMER_MIN_TM", color: "#800080" }, // Purple
  { index: 14, name: "PRIMER_OPT_TM", id: "PRIMER_OPT_TM", color: "#008080" }, // Teal
  { index: 15, name: "PRIMER_MAX_TM", id: "PRIMER_MAX_TM", color: "#FF6347" }, // Tomato
  { index: 16, name: "PRIMER_MAX_DIFF_TM", id: "PRIMER_MAX_DIFF_TM", color: "#40E0D0" }, // Turquoise
  { index: 17, name: "SPLICE_SITE_OVERLAP_5END", id: "SPLICE_SITE_OVERLAP_5END", color: "#F0E68C" }, // Khaki
  { index: 18, name: "SPLICE_SITE_OVERLAP_3END", id: "SPLICE_SITE_OVERLAP_3END", color: "#E6E6FA" }, // Lavender
  { index: 19, name: "SPLICE_SITE_OVERLAP_3END_MAX", id: "SPLICE_SITE_OVERLAP_3END_MAX", color: "#FFFACD" }, // Lemon Chiffon
  { index: 20, name: "SPAN_INTRON", id: "SPAN_INTRON", color: "#D3D3D3" }, // Light Gray
  { index: 21, name: "MIN_INTRON_SIZE", id: "MIN_INTRON_SIZE", color: "#C71585" }, // Medium Violet Red
  { index: 22, name: "MAX_INTRON_SIZE", id: "MAX_INTRON_SIZE", color: "#DC143C" }, // Crimson
  { index: 23, name: "SEARCH_SPECIFIC_PRIMER", id: "SEARCH_SPECIFIC_PRIMER", color: "#FF1493" }, // Deep Pink
  { index: 24, name: "CUSTOMSEQFILE", id: "N/A", color: "#FF4500" }, // Orange Red
  { index: 25, name: "N/A", id: "primerSpecDBID", color: "#FFD700" }, // Gold
  { index: 26, name: "EXCLUDE_XM", id: "EXCLUDE_XM", color: "#ADFF2F" }, // Green Yellow
  { index: 27, name: "EXCLUDE_ENV", id: "EXCLUDE_ENV", color: "#F5F5DC" }, // Beige
  { index: 28, name: "ORGANISM", id: "ORGANISM", color: "#DCDCDC" }, // Gainsboro
  { index: 29, name: "N/A", id: "AddOrg", color: "#F0F8FF" }, // Alice Blue
  { index: 30, name: "ALLOW_NO_ORGANISM", id: "ALLOW_NO_ORGANISM", color: "#FAEBD7" }, // Antique White
  { index: 31, name: "N/A", id: "numOrg", color: "#D3D3D3" }, // Light Gray
  { index: 32, name: "ORG_DBS", id: "orgDbs", color: "#D8BFD8" }, // Thistle
  { index: 33, name: "slctOrg", id: "slctOrg", color: "#FFE4C4" }, // Bisque
  { index: 34, name: "ENTREZ_QUERY", id: "ENTREZ_QUERY", color: "#B0E0E6" }, // Powder Blue
  { index: 35, name: "MAX_TARGET_SIZE", id: "MAX_TARGET_SIZE", color: "#C6E2FF" }, // Light Sky Blue
  { index: 36, name: "ALLOW_TRANSCRIPT_VARIANTS", id: "ALLOW_TRANSCRIPT_VARIANTS", color: "#E0FFFF" }, // Light Cyan
  { index: 37, name: "N/A", id: "N/A", color: "#F5FFFA" }, // Mint Cream
  { index: 38, name: "NEWWIN", id: "nw1", color: "#F0FFFF" }, // Azure
  { index: 39, name: "SHOW_SVIEWER", id: "show_sviewer1", color: "#F0F8FF" }, // Alice Blue
  { index: 40, name: "UNGAPPED_BLAST", id: "UNGAPPED_BLAST", color: "#F5F5F5" }, // White Smoke
  { index: 41, name: "NUM_TARGETS", id: "NUM_TARGETS", color: "#FFE4E1" }, // Misty Rose
  { index: 42, name: "NUM_TARGETS_WITH_PRIMERS", id: "NUM_TARGETS_WITH_PRIMERS", color: "#F4A460" }, // Sandy Brown
  { index: 43, name: "MAX_TARGET_PER_TEMPLATE", id: "MAX_TARGET_PER_TEMPLATE", color: "#FAF0E6" }, // Linen
  { index: 44, name: "PRODUCT_MIN_TM", id: "PRODUCT_MIN_TM", color: "#F5DEB3" }, // Wheat
  { index: 45, name: "PRODUCT_OPT_TM", id: "PRODUCT_OPT_TM", color: "#FDF5E6" }, // Old Lace
  { index: 46, name: "PRODUCT_MAX_TM", id: "PRODUCT_MAX_TM", color: "#FFEBCD" }, // Blanched Almond
  { index: 47, name: "PRIMER_MIN_SIZE", id: "PRIMER_MIN_SIZE", color: "#FFF5EE" }, // Seashell
  { index: 48, name: "PRIMER_OPT_SIZE", id: "PRIMER_OPT_SIZE", color: "#F0E68C" }, // Khaki
  { index: 49, name: "PRIMER_MAX_SIZE", id: "PRIMER_MAX_SIZE", color: "#D3D3D3" }, // Light Gray
  { index: 50, name: "PRIMER_MIN_GC", id: "PRIMER_MIN_GC", color: "#F0F8FF" }, // Alice Blue
  { index: 51, name: "PRIMER_MAX_GC", id: "PRIMER_MAX_GC", color: "#D8BFD8" }, // Thistle
  { index: 52, name: "GC_CLAMP", id: "GC_CLAMP", color: "#D3D3D3" }, // Light Gray
  { index: 53, name: "POLYX", id: "POLYX", color: "#F0F8FF" }, // Alice Blue
  { index: 54, name: "PRIMER_MAX_END_STABILITY", id: "PRIMER_MAX_END_STABILITY", color: "#F5F5F5" }, // White Smoke
  { index: 55, name: "PRIMER_MAX_END_GC", id: "PRIMER_MAX_END_GC", color: "#F5FFFA" }, // Mint Cream
  { index: 56, name: "TH_OLOGO_ALIGNMENT", id: "TH_OLOGO_ALIGNMENT", color: "#F0FFFF" }, // Azure
  { index: 57, name: "TH_TEMPLATE_ALIGNMENT", id: "TH_TEMPLATE_ALIGNMENT", color: "#F0F8FF" }, // Alice Blue
  { index: 58, name: "PRIMER_MAX_TEMPLATE_MISPRIMING_TH", id: "PRIMER_MAX_TEMPLATE_MISPRIMING_TH", color: "#F5F5F5" }, // White Smoke
  { index: 59, name: "PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH", id: "PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH", color: "#F5F5F5" }, // White Smoke
  { index: 60, name: "PRIMER_MAX_SELF_ANY_TH", id: "PRIMER_MAX_SELF_ANY_TH", color: "#F5F5F5" }, // White Smoke
  { index: 61, name: "PRIMER_MAX_SELF_END_TH", id: "PRIMER_MAX_SELF_END_TH", color: "#F5F5F5" }, // White Smoke
  { index: 62, name: "PRIMER_PAIR_MAX_COMPL_ANY_TH", id: "PRIMER_PAIR_MAX_COMPL_ANY_TH", color: "#F5F5F5" }, // White Smoke
  { index: 63, name: "PRIMER_PAIR_MAX_COMPL_END_TH", id: "PRIMER_PAIR_MAX_COMPL_END_TH", color: "#F5F5F5" }, // White Smoke
  { index: 64, name: "PRIMER_MAX_HAIRPIN_TH", id: "PRIMER_MAX_HAIRPIN_TH", color: "#F5F5F5" }, // White Smoke
  { index: 65, name: "PRIMER_MAX_TEMPLATE_MISPRIMING", id: "PRIMER_MAX_TEMPLATE_MISPRIMING", color: "#F5F5F5" }, // White Smoke
  { index: 66, name: "PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING", id: "PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING", color: "#F5F5F5" }, // White Smoke
  { index: 67, name: "SELF_ANY", id: "SELF_ANY", color: "#F5F5F5" }, // White Smoke
  { index: 68, name: "SELF_END", id: "SELF_END", color: "#F5F5F5" }, // White Smoke
  { index: 69, name: "PRIMER_PAIR_MAX_COMPL_ANY", id: "PRIMER_PAIR_MAX_COMPL_ANY", color: "#F5F5F5" }, // White Smoke
  { index: 70, name: "PRIMER_PAIR_MAX_COMPL_END", id: "PRIMER_PAIR_MAX_COMPL_END", color: "#F5F5F5" }, // White Smoke
  { index: 71, name: "EXCLUDED_REGIONS", id: "EXCLUDED_REGIONS", color: "#F5F5F5" }, // White Smoke
  { index: 72, name: "OVERLAP", id: "OVERLAP", color: "#F5F5F5" }, // White Smoke
  { index: 73, name: "OVERLAP_5END", id: "OVERLAP_5END", color: "#F5F5F5" }, // White Smoke
  { index: 74, name: "OVERLAP_3END", id: "OVERLAP_3END", color: "#F5F5F5" }, // White Smoke
  { index: 75, name: "MONO_CATIONS", id: "MONO_CATIONS", color: "#F5F5F5" }, // White Smoke
  { index: 76, name: "DIVA_CATIONS", id: "DIVA_CATIONS", color: "#F5F5F5" }, // White Smoke
  { index: 77, name: "CON_DNTPS", id: "CON_DNTPS", color: "#F5F5F5" }, // White Smoke
  { index: 78, name: "CON_ANEAL_OLIGO", id: "CON_ANEAL_OLIGO", color: "#F5F5F5" }, // White Smoke
  { index: 79, name: "NO_SNP", id: "NO_SNP", color: "#F5F5F5" }, // White Smoke
  { index: 80, name: "LOW_COMPLEXITY_FILTER", id: "LOW_COMPLEXITY_FILTER", color: "#F5F5F5" }, // White Smoke
  { index: 81, name: "PICK_HYB_PROBE", id: "PICK_HYB_PROBE", color: "#F5F5F5" }, // White Smoke
  { index: 82, name: "PRIMER_INTERNAL_OLIGO_MIN_SIZE", id: "PRIMER_INTERNAL_OLIGO_MIN_SIZE", color: "#F5F5F5" }, // White Smoke
  { index: 83, name: "PRIMER_INTERNAL_OLIGO_OPT_SIZE", id: "PRIMER_INTERNAL_OLIGO_OPT_SIZE", color: "#F5F5F5" }, // White Smoke
  { index: 84, name: "PRIMER_INTERNAL_OLIGO_MAX_SIZE", id: "PRIMER_INTERNAL_OLIGO_MAX_SIZE", color: "#F5F5F5" }, // White Smoke
  { index: 85, name: "PRIMER_INTERNAL_OLIGO_MIN_TM", id: "PRIMER_INTERNAL_OLIGO_MIN_TM", color: "#F5F5F5" }, // White Smoke
  { index: 86, name: "PRIMER_INTERNAL_OLIGO_OPT_TM", id: "PRIMER_INTERNAL_OLIGO_OPT_TM", color: "#F5F5F5" }, // White Smoke
  { index: 87, name: "PRIMER_INTERNAL_OLIGO_MAX_TM", id: "PRIMER_INTERNAL_OLIGO_MAX_TM", color: "#F5F5F5" }, // White Smoke
  { index: 88, name: "PRIMER_INTERNAL_OLIGO_MIN_GC", id: "PRIMER_INTERNAL_OLIGO_MIN_GC", color: "#F5F5F5" }, // White Smoke
  { index: 89, name: "PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT", id: "PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT", color: "#F5F5F5" }, // White Smoke
  { index: 90, name: "PRIMER_INTERNAL_OLIGO_MAX_GC", id: "PRIMER_INTERNAL_OLIGO_MAX_GC", color: "#F5F5F5" }, // White Smoke
  { index: 91, name: "N/A", id: "N/A", color: "#F5F5F5" }, // White Smoke
  { index: 92, name: "NEWWIN", id: "nw2", color: "#F5F5F5" }, // White Smoke
  { index: 93, name: "SHOW_SVIEWER", id: "show_sviewer2", color: "#F5F5F5" }, // White Smoke
  { index: 94, name: "LINK_LOC", id: "LINK_LOC", color: "#F5F5F5" }, // White Smoke
  { index: 95, name: "N/A", id: "show_sviewer_input", color: "#F5F5F5" }, // White Smoke
  { index: 96, name: "SVIEWER_DATA_KEY", id: "SVIEWER_DATA_KEY", color: "#F5F5F5" }, // White Smoke
  { index: 97, name: "CMD", id: "cmd", color: "#F5F5F5" }, // White Smoke
  { index: 98, name: "NUM_DIFFS", id: "NUM_DIFFS", color: "#F5F5F5" }, // White Smoke
  { index: 99, name: "NUM_OPTS_DIFFS", id: "NUM_OPTS_DIFFS", color: "#F5F5F5" }, // White Smoke
  { index: 100, name: "N/A", id: "primerBlastSpec", color: "#F5F5F5" }, // White Smoke
];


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
      element.style.setProperty('border', `6px solid ${info.color}`, 'important');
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
