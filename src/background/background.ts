import Browser from 'webextension-polyfill'
import { getHtmlAccessionNumberSearch, getHtmlPubMedSearch,getHtmlVariantSearch,getHtmlPMCSearch,getHtmlPubMedVarSearch } from '../content-scripts/triggerSearch'
// step 1. below (NCBI page sending back to chatGPT)get the tab id from the original chatGPT tab , and have the tab id as sender_tab_id
let sender_tab_id="";
let  ncbitabId="";
// step 1. above
const manifest_version = Browser.runtime.getManifest().manifest_version

Browser.runtime.onInstalled.addListener(async () => launchChatGPTWebpage())

function launchChatGPTWebpage() {
    Browser.tabs.create({
        url: "https://chatgpt.com/?oai-dm=1",
    })
}

//
// chrome.runtime.onInstalled.addListener(() => {
//   chrome.contextMenus.create({
//     id: 'openSidePanel',
//     title: 'Open side panel',
//     contexts: ['all'],
//     documentUrlPatterns: ["https://www.ncbi.nlm.nih.gov/tools/primer-blast/"]
//   });
// });



// step 2. below (NCBI page sending back to chatGPT) listener for open_side_panel message, if got the message, open the side panel 
// and retrieve the tab id from sender and save as sender_tab_id
// the message is sent from handleEducationButtonClick function on controlbar.ts when clicked
chrome.runtime.onMessage.addListener((message, sender) => {
  // The callback for runtime.onMessage must return falsy if we're not sending a response
  (async () => {
    if (message.type === 'open_side_panel' || message.type === 'open_side_panelUCSD') {
      sender_tab_id=sender.tab.id;
      console.log("this is sender id: "+sender.tab.id);
      // This will open a tab-specific side panel only on the current tab.
      await chrome.sidePanel.open({ tabId: sender.tab.id });
      await chrome.sidePanel.setOptions({
        tabId: sender.tab.id,
        path: 'sidepanel-tab.html',
        enabled: true
      });
    }
  })();
});


async function openTabWithSidePanel(url) {
     
    Browser.tabs.create({ url: url }).then((tab) => {
       
      console.log("open")
      if (typeof tab.id === 'number') 
      {
        Browser.scripting.insertCSS({
          target: { tabId: tab.id },
          files: ['ncbi.css']
        }).then(() => {
          console.log('CSS injected.');
        }).catch((error) => {
          console.error('Error injecting CSS:', error);
        });
        console.log("inject css");
      } 
      else 
      {
        //console.error('Failed to get tab ID');
      }
    })
  }

  // chrome.tabs.onActivated.addListener(async ({ tabId }) => {
    
  //   if (tabId == ncbitabId) {
  //     await chrome.sidePanel.setOptions({
  //       tabId: tabId,//ncbitabId,
  //       path: 'sidepanel-tab.html',
  //       enabled: true
  //     });
  //   }
  // });

  // chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
  //   if (!tab.url) return;
  //   const url = new URL(tab.url);
  //   // Enables the side panel on google.com
  //   if (url.origin === "https://www.ncbi.nlm.nih.gov/tools/primer-blast/") {
  //     await chrome.sidePanel.setOptions({
  //       tabId,
  //       path: 'sidepanel-tab.html',
  //       enabled: true
  //     });
  //   } else {
  //     // Disables the side panel on all other sites
  //     await chrome.sidePanel.setOptions({
  //       tabId,
  //       enabled: false
  //     });
  //   }
  // });
  
// step 2. above 

if (manifest_version == 2) {
    Browser.browserAction.onClicked.addListener(launchChatGPTWebpage)
} else {
    Browser.action.onClicked.addListener(launchChatGPTWebpage)
}


Browser.runtime.onMessage.addListener((message) => {
    if (message.type === "getHtmlAccessionNumberSearch") {
        return getHtmlAccessionNumberSearch(message.search)
    }
    if (message.type === "getHtmlPubMedSearch") {
        return getHtmlPubMedSearch(message.search)
    }
    if (message.type === "getHtmlVariantSearch") {
        return getHtmlVariantSearch(message.search)
    }
    if (message.type === "getHtmlPMCSearch") {
        return getHtmlPMCSearch(message.search)
    }
    if (message.type ==="getHtmlPubMedVarSearch") {
        return getHtmlPubMedVarSearch(message.search)
    }
    if (message.type ==="education_demo") 
    {
        // });
        // Browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
        //     const tab = tabs[0]
        //     if (tab.url && tab.id && tab.url.startsWith("https://chat.openai.com/")) {   
        //     }
        // })
    }
    if (message.type ==="test") 
    {
        // For the debug purpose to ensure background.js can send the message to side panel, if background receive a message with message.type = test
        sendMessageToSidePanel("Hello from the content script via background");
    }
})
// Example of sending a message to the side panel
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ BELOW Listener for page openning  BELOW  @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Browser.runtime.onMessage.addListener((request) => 
  {
    if (request === "show_options") 
    {
        Browser.runtime.openOptionsPage()
    }
    if (request === "education_demo") 
    {
        openTabWithSidePanel("https://www.ncbi.nlm.nih.gov/tools/primer-blast/");
    }
    if (request === "education_demoUCSD") 
      {
          openTabWithSidePanel("https://genome.ucsc.edu/cgi-bin/hgPcr");
      }
  })
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE  Listener for page openning  ABOVE        @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@


    // step 3. below (NCBI page sending back to chatGPT) Set up a listener to recieve the message sent from ncbi web page (sendMessageToBackground on mainUI)  when the mouse moves over input element
    // the request.txt is the info foer the imput elements, the info will be sent back to the original chatGPT tab
    chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) 
    {
      if (message.message === "input_element_from_ncbi") {
        console.log(" successfully receiving message at bg which is sent from NCBI webpage", message.text);
        //enable this will allow side panel to tape message sended to ChatGPT:  
        sendMessageToSidePanel(message.text)
      }
    });
    // step 3. above


  // Listen for the messages from the side panel when submit button/message send button is clicked
  // it sends a message for the listener below to receive, which will in turn update the message log on side panel 
  // via chrome.storage.onChanged.addListener on script.js
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FROM_SIDE_PANEL") {
    console.log("Message from side panel:", message.data);
    sendResponse({ response: "Data receive by background" });
    return true;
  }
});

// Simulate sending a message to the side panel
function sendMessageToSidePanel(message) {
  chrome.storage.local.set({ messageFrom_NCBI_B: message }, () => {
    console.log("Message sent to side panel: x", message);
  });
}



///================================================================

chrome.runtime.onInstalled.addListener(() => {

  chrome.contextMenus.create({
    id: "NCBI",
    title: "NCBI",
    contexts: ["action"]
  });

  chrome.contextMenus.create({
    id: "AIChatBio",
    title: "AIChatBio",
    contexts: ["action"]
  });

});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "NCBI") {
     chrome.tabs.create({ url: 'about:blank' }); // Replace with your desired URL
  }
  if (info.menuItemId === "AIChatBio") {
    chrome.tabs.create({ url: 'mainpanel.html' }); // Replace with your desired URL
  }
});
