// top level await is available in ES modules loaded from script tags
// const [tab] = await chrome.tabs.query({
//     active: true,
//     lastFocusedWindow: true
//   });
  
//   const tabId = tab.id;
//   const button = document.getElementById('education_demo');
//   button.addEventListener('click', async () => {
//     await chrome.sidePanel.open({ tabId });
//     await chrome.sidePanel.setOptions({
//       tabId,
//       path: 'sidepanel-tab.html',
//       enabled: true
//     });
//   });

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
});

function update_function(message)
{
  const messageLog = document.getElementById('messageLog');
  if (message) {

    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = message;
    messageLog.appendChild(messageElement);

    messageInput.value = '';
  }
}
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes.myData) {
    console.log('Data changed:', changes.myData.newValue);
    // Use the updated data as needed
    // Initial retrieval (optional)
     // Verify that data is correctly set
     chrome.storage.local.get(['myData'], (result) => {
      if (result.myData) {
        update_function(result.myData['data-message-author-role-assistant']);
      } else {
        alert('No data found during verification');
      }
    });


    




   
  }
});

