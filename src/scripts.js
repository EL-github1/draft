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
document.getElementById("sendMessage").addEventListener("click", () => {
  chrome.runtime.sendMessage({ type: "FROM_SIDE_PANEL", data: "Hello from the side panel" }, (response) => {
    console.log("Listener C. in script.js is triggered and get response from background.js", response.response);
  });
});

//D.  Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local') {
    if (changes.messageFrom_ChatGPT_via_Background) {
      updateSidePanel("messageFrom_ChatGPT via Background: " + changes.messageFrom_ChatGPT_via_Background.newValue);
    }
    if (changes.messageFromSidePanel) {
      updateSidePanel("Message from side panel: " + changes.messageFromSidePanel.newValue);
    }
  }
});

// Get the initial message from storage when the side panel script loads
chrome.storage.local.get(['messageFrom_ChatGPT_via_Background', 'messageFromSidePanel'], (result) => {
  if (result.messageFrom_ChatGPT_via_Background) {
    updateSidePanel("messageFrom_ChatGPT via Background: " + result.messageFrom_ChatGPT_via_Background);
  }
  if (result.messageFromSidePanel) {
    updateSidePanel("Message from side panel: " + result.messageFromSidePanel);
  }
});