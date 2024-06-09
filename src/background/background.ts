import Browser from 'webextension-polyfill'
import { getHtmlAccessionNumberSearch, getHtmlPubMedSearch,getHtmlVariantSearch,getHtmlPMCSearch,getHtmlPubMedVarSearch } from '../content-scripts/triggerSearch'
let sender_tab_id=""
const manifest_version = Browser.runtime.getManifest().manifest_version

Browser.runtime.onInstalled.addListener(async () => launchChatGPTWebpage())

function launchChatGPTWebpage() {
    Browser.tabs.create({
        url: "https://chatgpt.com/?oai-dm=1",
    })
}

//////////////////////////////

// const GOOGLE_ORIGIN = 'https://blank.org/';

//       chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true })
//       .catch((error) => console.error(error));
    
//     chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
    
//       if (!tab.url) return;
//       const url = new URL(tab.url);
//       console.log((tab.url === GOOGLE_ORIGIN));
//       await chrome.sidePanel.setOptions({
//         path: 'sidepanel.html',
//         enabled: true
//       });
//     });

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'openSidePanel',
    title: 'Open side panel',
    contexts: ['all']
  });
 // chrome.tabs.create({ url: 'page.html' });
});

// chrome.contextMenus.onClicked.addListener((info, tab) => {
//   if (info.menuItemId === 'openSidePanel') {
//     // This will open the panel in all the pages on the current window.
//     chrome.sidePanel.open({ windowId: tab.windowId });
//   }
// });

chrome.runtime.onMessage.addListener((message, sender) => {
  // The callback for runtime.onMessage must return falsy if we're not sending a response
  (async () => {
    if (message.type === 'open_side_panel') {
      sender_tab_id=sender.tab.id
      console.log("this is sender id: "+sender.tab.id)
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
      const tabId = tab.id;
      console.log("open")
      if (typeof tabId === 'number') 
        {
        // Browser.scripting.executeScript({
        //   target: { tabId: tabId },
        //   files: ['side_panel.js'] // Adjust the path here
        // });//.catch(error => console.error(`Error executing script: ${error}`));

        Browser.scripting.insertCSS({
          target: { tabId: tabId },
          files: ['ncbi.css']
        }).then(() => {
          console.log('CSS injected.');
        }).catch((error) => {
          console.error('Error injecting CSS:', error);
        });

        console.log("inject css")
      } 
      else {
        console.error('Failed to get tab ID');
      }
    })
  }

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
    
})

// chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
//   if (changeInfo.status === 'complete' && tab.url) 
//     {
//     if (tab.url.includes('https://www.ncbi.nlm.nih.gov/tools/primer-blast/')) 
//       {
//       chrome.tabs.sendMessage(tabId, { action: 'enableMouseOverDetection' });
//     } 
//     else 
//     {
//       chrome.tabs.sendMessage(tabId, { action: 'disableMouseOverDetection' });
//     }
//   }
// });

// chrome.tabs.onActivated.addListener(activeInfo => {
//   chrome.tabs.get(activeInfo.tabId, (tab) => {
//     if (tab.url && tab.url.includes('https://www.ncbi.nlm.nih.gov/tools/primer-blast/')) {
//       chrome.tabs.sendMessage(tab.id, { action: 'enableMouseOverDetection' });
//     } else {
//       chrome.tabs.sendMessage(tab.id, { action: 'disableMouseOverDetection' });
//     }
//   });
// });
Browser.runtime.onMessage.addListener((request) => 
  {
    if (request === "show_options") 
    {
        Browser.runtime.openOptionsPage()
    }
    if (request === "education_demo") 
      {
        openTabWithSidePanel("https://www.ncbi.nlm.nih.gov/tools/primer-blast/")
      }
    })

    // Browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    //   console.log(`Tab updated: ${tabId}, status: ${changeInfo.status}`);
    //   if (changeInfo.status === 'complete') {
    //     console.log(`Injecting CSS into tab: ${tabId}`);
    //     Browser.scripting.insertCSS({
    //       target: { tabId: tabId },
    //       files: ['ncbi.css']
    //     }).then(() => {
    //       console.log('CSS injected.');
    //     }).catch((error) => {
    //       console.error('Error injecting CSS:', error);
    //     });
    //   }
    // });
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
      if (request.action === "sendText") {
        // Assuming you want to send the message to all tabs for demonstration purposes
        chrome.tabs.query({}, function(tabs) {
          tabs.forEach(tab => {
            //if (tab.id !== sender.tab.id) {
              if (tab.id == sender_tab_id) {
              chrome.tabs.sendMessage(tab.id, { action: "receiveText", text: request.text });
              chrome.tabs.sendMessage(tab.id, { message: "Hello from background script", text: request.text });
              console.log(tab.id," tab id going to receive the message", request.text);
            }
          });
        });
        sendResponse({ status: "Message sent to other tabs" });
      }
    });

    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
      if (request.action === "receiveText") {
        console.log("Received text:", request.text, " from ", sender.tab.id );
        // You can now do something with the received text
      }
    });
    


