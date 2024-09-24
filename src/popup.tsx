import { h, render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { ControlbarPopup } from './components/ControlbarPopup'; // Import the Controlbar component
import {  getPopupTextArea } from './tools/elementFinder'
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
// import {  getForm, getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo, getTempTextArea,getHitButton } from './tools/elementFinder'
// import Controlbar from './components/controlbar'
// import Footer from './components/footer'
// import { getConfig, Config, updateConfig} from './tools/configManager'
// import {getHtmlPMCSearch, htmlTo_AccessionNumber_SearchResults, getAccessionNumbersByOrganismAndGene, getHtmlAccessionNumberSearch, SearchRequest, SearchResult, PubMedSearchResult, pubmedSearch,  accessionSearch, LitVarSearch,LitPMCSearch,pubmedVarSearch, submitPrimerBLAST_link_return} from './content-scripts/triggerSearch'
// import createInsertionRoot from './tools/createInsertionRoot'
// import {varCompilePrompt,pubMedCompilePrompt, compilePrompt_primer_design_link, compilePrompt_primer_designer , compilePrompt_primer_designer_education, } from './tools/promptOrganizer'
// import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from './tools/configManager'
let textArea: HTMLTextAreaElement | null
textArea=getPopupTextArea();
const App = () => {
    const [textarea, setTextarea] = useState<HTMLTextAreaElement | null>(null);
  
    useEffect(() => {
      const textArea = getPopupTextArea(); // Ensure this function returns the correct textarea
      setTextarea(textArea);
    }, []);
  
    return (
      <div>
        <ControlbarPopup textarea={textarea} />
      </div>
    );
  };
window.onload = () => {
    alert('Popup is open!');
  
    const rootElement = document.getElementById('content');
    if (rootElement) {
      render(<App />, rootElement); // Render the App component
    } else {
      alert("Root element not found!");
    }
};

////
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
//let textArea: HTMLTextAreaElement | null
let controlbar: HTMLElement | null

 // main.1
 export async function onClean_Declare() {
  textArea = getTextArea();
  const tTextArea=getTempTextArea();
  submitButton=getSubmitButton();
  if(tTextArea && submitButton && textArea)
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
  textArea = getTextArea();
  const tTextArea=getTempTextArea();
  submitButton=getSubmitButton();
  if(tTextArea && submitButton && textArea)
  {
    let query = (await compilePrompt_primer_designer()).toString()
    textArea.innerText= query;
    // Ensure the storage operation completes
    await Browser.storage.sync.get({});
    const inputEvent = new Event("input", { bubbles: true });
    textArea.dispatchEvent(inputEvent)
    submitButton.disabled=false;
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
  
  await handleSubmit(query);

  if (textArea && submitButton) {
      textArea.value = query;
      textArea.style.backgroundColor="light blue"
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);
      submitButton.disabled = false;
      submitButton.click();
  } 
 } 
 export async function onResearch_Repoter(query) {

  const userConfig = await getConfig();
  let results = await processQuery_medline(query, userConfig);
  let compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
  var query = (await compilePrompt_primer_designer_education()).toString();
  textArea = getTextArea();
  submitButton = getSubmitButton();
  
  await handleSubmit(query);

  if (textArea && submitButton) {
      textArea.value = query;
      textArea.style.backgroundColor="light blue"
      const inputEvent = new Event("input", { bubbles: true });
      textArea.dispatchEvent(inputEvent);
      submitButton.disabled = false;
      submitButton.click();
  } 
 } 

