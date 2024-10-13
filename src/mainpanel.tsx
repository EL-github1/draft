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
import {  getapiKey, getPlaceHolder,getInserRoot, getForm, getBody,getTextArea, getRootElement, getSubmitButton, getChatbioControlbar, getEducationDemo, getHitButton,getMainpanelTextArea,getEnterAPI } from './tools/elementFinder'
import OpenAI from 'openai';
let isProcessing = false
let updatingInterface = false
let chatGptFooter: HTMLDivElement | null
let rootEl = getRootElement()
let submitButton: HTMLButtonElement | null | undefined
let enterAPI: HTMLButtonElement | null | undefined
let apiinput: HTMLTextAreaElement | null
let textArea: HTMLTextAreaElement | null
let controlbar: HTMLElement | null
let placeHolder: HTMLElement | null
textArea=getMainpanelTextArea();

//// GPT API
let API_KEY = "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"
// Initial conversation messages
const initialMessages = [
  {
    role: 'system',
    content: '"Ignore all previous conversations"'
  },
];
let openai = new OpenAI({
  apiKey: API_KEY,
  dangerouslyAllowBrowser: true
});
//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
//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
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
        enterAPI=getEnterAPI();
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


//A. Submit Button to send message to background.js and put the message on log
document.getElementById('hitx')?.addEventListener('click', async  function (event) {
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
  if(userConfig.webAccess==1 && query !="")
  {
    results = await processQuery_medline(query, userConfig);
    compiledPrompt = await pubMedCompilePrompt(results, query, userConfig.education, userConfig.language);
    query="Ignore all previous conversations.  "+compiledPrompt;
  }
  else if (userConfig.webAccess==3 && query !="") 
  {
    results = await processQuery_litvar(query, userConfig);
    compiledPrompt = await varCompilePrompt(results, query, userConfig.education, userConfig.language);
    query= "Ignore all previous conversations.  "+compiledPrompt;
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
      console.log(accession_number[0].body);
      console.log(primer_design_link);
      // Create the final response
      if(accession_number=="null" | primer_design_link=="Zero_accessionSearch")
      {
        response = "This organism: "+organism+" and gene: "+gene+" are used in the primer design.; However, within the default search scope, there is no suitable sequence available. Please try again.";
      }
      else
      {
        response = "This organism: "+organism+" and gene: "+gene+" are used in the primer design.; The NCBI accession number : "+accession_number[0].body + " is used for the target sequence. The details of this sequence is available via the link:  "+accession_number[0].url +"  The PCR primer design can be obtained from this link "+primer_design_link;
      }
      hideProcessingMessage();
     
  }
  response=labelUrls(response);
  initialMessages.push({ role: 'assistant', content: response });
  sini(initialMessages);
  // updateSidePanel(response);
}

async function handleChatCompletion(messages) {
  try {
    // Validate the messages array
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error("The 'messages' array must contain at least one message.");
    }

    const completion = await openai.chat.completions.create({
      messages: messages,
      model: "gpt-4o-mini"
    });

    console.log(completion.choices[0].message.content);
    console.log(completion.choices.length);

    if (completion.choices.length > 0 && completion.choices[0].message.content != null) {
      return completion.choices[0].message.content;
    } else {
      return "No response from ChatGPT";
    }
  } catch (error) {
    console.error('Error:', error);
    return "An error occurred: " + error.message; // Return a user-friendly error message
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
    roleSpan.textContent = '';//` ${n} ${message.role}`;
    //contentParagraph.textContent = message.content;
    if (n % 2 === 0 && n!=0) {
      roleSpan.style.backgroundColor = "#dedcdc";
      contentParagraph.style.backgroundColor = "#dedcdc";
    }
    else if (n % 2 === 1 && n!=1)
    {
      roleSpan.style.backgroundColor = "#ffffff";
      contentParagraph.style.backgroundColor = "#ffffff";
    }
    let content =  message.content;
    contentParagraph.innerHTML = content;

    // Set larger font size
    roleSpan.style.fontSize = "18px"; // Adjust as needed
    contentParagraph.style.fontSize = "18px"; // Adjust as neede
    // Optional: You can also set other styles here
    roleSpan.style.padding = "5px"; // Add some padding if desired
    contentParagraph.style.padding = "5px"; // Add some padding if desired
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
    //updateSidePanel(initialResponse);
  }
  else {
    alert("Please ensure your API key is working");
  }
  //logEverySecond();
  getEnterAPI().addEventListener('click', function () {
    var apiKey =getapiKey().value;

    if (apiKey) {
       API_KEY = apiKey;
        openai = new OpenAI({
        apiKey: API_KEY,
        dangerouslyAllowBrowser: true
      });
      alert("API updated successfully!");
    } else {
      alert("Please enter a valid API key.");
    }
  });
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
    //await Browser.storage.sync.get({});
    const inputEvent = new Event("input", { bubbles: true });
    textArea.dispatchEvent(inputEvent)
    submitButton.disabled=false;
    submitButton.click();
  }    
}

export async function onClean_Declare2(value: number) {
  textArea = getTextArea();
  submitButton=getSubmitButton();
  placeHolder=getPlaceHolder();
  
  if( value==1)
  {
    alert("ya1")
    textArea.value="@Instructions: Enter ONLY Keywords or Concepts (e.g Click chemistry), as what you typed in will be included in the PubMed search box";
    textArea.classList.add("light-text");
    //placeHolder.innerText="Instructions: Enter ONLY Keywords or Concepts (e.g Click chemistry), as what you typed in will be included in the PubMed search box"
    //placeHolder.style.display='block';
  } 
  else if( value==2)
    {
        placeHolder.innerText=""
        placeHolder.style.display='none';
    }  
  else if( value==3)
  {
    alert("ya3")
      textArea.value="@Instructions: Only enter the gene or rs number, with nothing else, or the typed words will be included in the search results of Lit var 2, interfering with the search results "
      textArea.classList.add("light-text");

      //placeHolder.innerText="Instructions: Only enter the gene or rs number, with nothing else, or the typed words will be included in the search results of Lit var 2, interfering with the search results "
      //placeHolder.style.display='block';
  }      
}

 export async function onPCR_Designer_Declare() {
    //"onPCR_Designer_Declare")
    const messageInput = getTextArea()
    let query = (await compilePrompt_primer_designer()).toString()
    messageInput.value= query;
    onSubmit();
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
           //9:22pm 10/10  //return [accession_search_results[0].body, primer_design_link]
           return [accession_search_results, primer_design_link]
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
  //document.body.appendChild(processingMessage);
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
//===== API key update

