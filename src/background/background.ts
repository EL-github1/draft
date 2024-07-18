import Browser from 'webextension-polyfill'
import { getHtmlAccessionNumberSearch, getHtmlPubMedSearch,getHtmlVariantSearch,getHtmlPMCSearch,getHtmlPubMedVarSearch } from '../content-scripts/triggerSearch'
// step 1. below (NCBI page sending back to chatGPT)get the tab id from the original chatGPT tab , and have the tab id as sender_tab_id
let sender_tab_id=""
// step 1. above
const manifest_version = Browser.runtime.getManifest().manifest_version

Browser.runtime.onInstalled.addListener(async () => launchChatGPTWebpage())

function launchChatGPTWebpage() {
    Browser.tabs.create({
        url: "https://chatgpt.com/?oai-dm=1",
    })
}

//
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'openSidePanel',
    title: 'Open side panel',
    contexts: ['all']
  });
 // chrome.tabs.create({ url: 'page.html' });
});



// step 2. below (NCBI page sending back to chatGPT) listener for open_side_panel message, if got the message, open the side panel 
// and retrieve the tab id from sender and save as sender_tab_id
// the message is sent from handleEducationButtonClick function on controlbar.ts when clicked
chrome.runtime.onMessage.addListener((message, sender) => {
  // The callback for runtime.onMessage must return falsy if we're not sending a response
  (async () => {
    if (message.type === 'open_side_panel') {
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
        openTabWithSidePanel("https://www.ncbi.nlm.nih.gov/tools/primer-blast/")
    }
  })
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
//@@@@@@@@ ABOVE  Listener for page openning  ABOVE        @@@@@@@@
//@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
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
    // // Store data in Chrome storage
    // chrome.storage.local.set({ messageFromSidePanel: message.data }, () => {
    //   console.log("Data stored in Chrome storage"+message.data);

    //   // Optionally, send a response back to the side panel
    //   sendResponse({ response: "Data receive by background" });
    // });

    // Return true to indicate you want to send a response asynchronously
    return true;
  }
});

// Simulate sending a message to the side panel
function sendMessageToSidePanel(message) {
  chrome.storage.local.set({ messageFrom_NCBI_B: message }, () => {
    console.log("Message sent to side panel: x", message);
  });
}

//07142024 Retired at French National Date below port communication with side panel
//==============enhance trigger channel direct side panel to content script====================

// let sidePanelPort;

// // Listen for connections from the side panel
// chrome.runtime.onConnect.addListener((port) => {
//   if (port.name === "sidepanel") {
//     sidePanelPort = port;
//     console.log("Side panel connected");

//     // Listen for messages from the side panel
//     sidePanelPort.onMessage.addListener((msg) => {

//       console.log("CALLMain UI from side panel-shown on bG", msg.CALL_MainUI);
      
//       if (msg.CALL_MainUI) {

//         chrome.tabs.query({}, function(tabs) {
          
//           tabs.forEach(tab => {
//               if (tab.id == sender_tab_id) {
//                 console.log(sender_tab_id)
//                 focusTab(sender_tab_id)
//                 console.log("Sending  FROM_SIDE_PANEL_call_via_B2 to  MainUI by tab_id is triggered");
//                 chrome.tabs.sendMessage(tab.id, { message: "input_inquery_from_side_panel_B", text: "how to eat healthly" });
//                 console.log("Response from MainUI after FROM_SIDE_PANEL_call_via_B2:")
//               //   chrome.runtime.sendMessage({  message: "FROM_SIDE_PANEL_call_via_B2", tabId: tab.id }, (response) => {
//               //    console.log("Response from MainUI after FROM_SIDE_PANEL_call_via_B2:", response);
//               //  });


      
           
//               //enable this will allow side panel to tape message sended to ChatGPT:  sendMessageToSidePanel(message.text)
//             }
//           });
//         });

//         //sidePanelPort.postMessage({ response: "Hello from background script!" });
//         sendMessageToSidePanel_viaSend("Hello from background script!...triggering from sidepanel")
//       }
//     });

//     // Handle disconnect
//     sidePanelPort.onDisconnect.addListener(() => {
//       console.log("Side panel disconnected");
//       sidePanelPort = null;
//     });
//   }
// });

// // Example function to send a message to the side panel
// function sendMessageToSidePanel_viaSend(message) {
//   if (sidePanelPort) 
//   {
//     sidePanelPort.postMessage(message);
//   } 
//   else 
//   {
//     console.log("Side panel is not connected");
//   }
// }
// 07142024 Retired at French National Date above port communication with side panel 




//==============enhance trigger channel direct side panel to content script====================


// Function to focus a tab by its ID
function focusTab(tabId) {
  //chrome.tabs.update(tabId, { active: true });
  chrome.windows.update(tabId, { focused: true });
}

// Listener for messages to focus a tab
// chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
//   if (request.type === 'focusTab' && request.tabId) {
//     focusTab(request.tabId);
//     sendResponse({ status: 'success' });
//   }
// });
