import Browser from 'webextension-polyfill'
import { getHtmlAccessionNumberSearch, getHtmlPubMedSearch,getHtmlVariantSearch,getHtmlPMCSearch,getHtmlPubMedVarSearch } from '../content-scripts/triggerSearch'
// step 1. get the tab id from the original chatGPT tab , and have the tab id as sender_tab_id
let sender_tab_id=""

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

// chrome.contextMenus.onClicked.addListener((info, tab) => {
//   if (info.menuItemId === 'openSidePanel') {
//     // This will open the panel in all the pages on the current window.
//     chrome.sidePanel.open({ windowId: tab.windowId });
//   }
// });

// step 2. listener for open_side_panel message, if got the message, open the side panel 
// and retrieve the tab id from sender and save as sender_tab_id
// the message is sent from handleEducationButtonClick function on controlbar.ts when clicked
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
    if (message.type ==="test") 
      {

        sendMessageToSidePanelx('Hello from the background script!');
        console.log('Message to side panel-test')
    }
})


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

    // step 3. Set up a listener to recieve the message sent from ncbi web page (sendMessageToBackground on mainUI)  when the mouse moves over input element
    // the request.txt is the info foer the imput elements, the info will be sent back to the original chatGPT tab
    chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
      if (message.message === "input_element_from_ncbi") {
        // Assuming you want to send the message to all tabs for demonstration purposes
        chrome.tabs.query({}, function(tabs) {
          tabs.forEach(tab => {
            //if (tab.id !== sender.tab.id) {
              if (tab.id == sender_tab_id) {
                
              //chrome.tabs.sendMessage(tab.id, { action: "input_element_from_ncbi", text: message.text });
              chrome.tabs.sendMessage(tab.id, { message: "input_element_from_ncbi", text: message.text });
              console.log(tab.id," tab id going to receive the input_element_from_ncbi ", message.text);
              sendResponse({ status: "Message sent to chatGPT tabs" });
            }
          });
        });
        
      }
    });

    // chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    //   if (request.action === "receiveText") {
    //     console.log("Received text:", request.text, " from ", sender.tab.id );
    //     // You can now do something with the received text
    //   }
    // });
    
    // Establish connection with the background script
    // let sidePanelPort;

    // chrome.runtime.onConnect.addListener((port) => {
    //     if (port.name === "sidePanel") {
    //         sidePanelPort = port;
    //         console.log('Side panel connected');
    
    //         sidePanelPort.onDisconnect.addListener(() => {
    //             console.log('Side panel disconnected');
    //             sidePanelPort = null;
    //         });
    
    //         sidePanelPort.onMessage.addListener((message) => {
    //             console.log('Message from side panel:', message.data);
    //         });
    //     }
    // });
    
    // // Function to send a message to the side panel
    // function sendMessageToSidePanel(message) {
    //     if (sidePanelPort) {
    //         console.log('Sending message to side panel:', message);
    //         sidePanelPort.postMessage({ type: 'send message to sidePanel FROM_BACKGROUND', data: message });
    //     } else {
    //         console.warn('Side panel is not connected');
    //     }
    // }
     function sendMessageToSidePanelx(message) {

      for (let key in ports) 
      {
        console.log('Sending message to side panel:', message);
        ports[key].postMessage({ type: 'send message to sidePanel FROM_BACKGROUND', data: message });
      }

    }   
    // // Example usage: Try to send a message to the side panel after 5 seconds
    // setTimeout(() => {
    //     sendMessageToSidePanel('Hello from the background script!');
    // }, 5000);
    
    let ports = {};

    // Listen for incoming connections
chrome.runtime.onConnect.addListener((port) => {
  console.log(`Connected to port: ${port.name}`);
  ports[port.name] = port;

  // port.onDisconnect.addListener(() => {
  //   delete ports[port.name];
  // });

  port.onMessage.addListener((message) => {
    if (message.type === 'test') {
      for (let key in ports) {
        ports[key].postMessage({ action: 'updatePanel', data: message.data });
      }
    }
  });
});