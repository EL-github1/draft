//A. Submit Button to send message to background.js and put the message on log
document.getElementById('messageForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const messageInput = document.getElementById('messageInput');
  const messageLog = document.getElementById('messageLog');

  const message = messageInput.value.trim();
  if (message) {
      const messageElement = document.createElement('div');
      messageElement.className = 'message';
      messageElement.textContent = message;
      messageLog.appendChild(messageElement);
      messageInput.value = '';
  }

//---------------------------------------------------------------------------------------------------------
let query_2_ChatGPT = message
chrome.runtime.sendMessage({ type: "FROM_SIDE_PANEL", data: query_2_ChatGPT }, (response) => {
  console.log("Listener A. in script.js is triggered and get response from background.js", response.response);
});
//---------------------------------------------------------------------------------------------------------

});


//B.  Function to update the side panel==============
function updateSidePanel(message) {
  const messageLog = document.getElementById('messageLog');
  const messageElement = document.createElement('div');
  messageElement.className = 'message';
  messageElement.textContent = message;
  messageLog.appendChild(messageElement);
}

//C.  Send message button works as the the submit button above  (A.)
// document.getElementById("sendMessage").addEventListener("click", () => {
//   chrome.runtime.sendMessage({ type: "FROM_SIDE_PANEL", data: "It is a new inquery, please ignore everything previously I enter.It is from the side panel" }, (response) => {
//     console.log("Listener C. in script.js is triggered and get response from background.js", response.response);
//   });
//   useStoredElements();
// });

//D.  Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  //if (namespace === 'local') 
  {
    useStoredElements();

    if (changes.messageFrom_ChatGPT_store_B) {
      updateSidePanel(changes.messageFrom_ChatGPT_store_B.newValue)
      //updateSidePanel("messageFrom_ChatGPT via storage: "+ changes.messageFrom_ChatGPT_via_storage.newValue)
      //updateSidePanel("messageFrom_ChatGPT via storage: " + changes.messageFrom_ChatGPT_via_storage.newValue);
    }
    if (changes.messageFromSidePanel) {
      updateSidePanel("Message from side panel: " + changes.messageFromSidePanel.newValue);
    }

  }
});

// Get the initial message from storage when the side panel script loads
chrome.storage.local.get(['messageFrom_ChatGPT_via_Background', 'messageFromSidePanel'], (result) => {
  if (result.messageFrom_ChatGPT_via_storage) {
    updateSidePanel("messageFrom_ChatGPT via Background: " + result.messageFrom_ChatGPT_via_storage);
  }
  if (result.messageFromSidePanel) {
    updateSidePanel("Message from side panel: " + result.messageFromSidePanel);
  }
});


function useStoredElements() {
  console.log(" useStoredElements is called ")
  const messageLog = document.getElementById('messageLog');
  chrome.storage.local.get(['savedElements'], function(result) {

  
      if (result.savedElements) {
          const elementsHTML = result.savedElements;
          let n=0;
          messageLog.innerHTML = ''; 
          
          elementsHTML.forEach(html => {
              // Create a new element from the stored outerHTML
              const tempDiv = document.createElement('div');

              tempDiv.innerHTML = html;
              const element = tempDiv.firstChild;
             // if(n>=2 && n>=elementsHTML.length-2)
              {
                 element.style.width = "auto";
                // element.style.height = "100px";
                element.style.margin = "auto";
        
                // Assign alternating background colors
                element.style.backgroundColor = n % 2 === 0 ? "#FDEDEC" : "#EAF2F8";
                  messageLog.appendChild(element);
              }
              n++;

              
          });
    // if (result.savedElements && result.savedElements.length > 0) {
    //       const elementsHTML = result.savedElements;
    //       const lastElementHTML = elementsHTML[elementsHTML.length - 1];
    //       let latest_text_content="x";
    //       elementsHTML.forEach(html => {
    //         // Create a new element from the stored outerHTML
    //         const tempDiv = document.createElement('div');
    //         tempDiv.innerHTML = html;
    //         const element = tempDiv.firstChild;
    //         if(element.html.textContent!== undefined && element.html.textContent!==null)
    //           {
    //             latest_text_content = element.html.textContent
    //           }
    //     }
    //   );
    //   const tempDiv1 = document.createElement('div');
    //   tempDiv1.innerHTML = html;
    //   const element = tempDiv1.firstChild;
    //   element.textContent = latest_text_content
    //   messageLog.appendChild(element);

          console.log('Last stored element used');
      } else {
          console.log('No elements found in storage');
      }
  });
}




