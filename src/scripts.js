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



// Send a message to the background script
port.postMessage({ type: 'send message to background FROM_SIDE_PANEL', data: 'Hello from the side panel!' });
console.log('Message sent to background script');
});

  // Establish connection with the background script
  const port = chrome.runtime.connect({ name: "sidePanel" });

  port.onMessage.addListener((message) => {
      console.log('Message from background script:', message);
      const messageLog = document.getElementById('messageLog');
    const messageElement = document.createElement('div');
    messageElement.className = 'message';
    messageElement.textContent = message.data;

    messageLog.appendChild(messageElement);
  });
  
  port.onDisconnect.addListener(() => {
      console.log('Disconnected from background script');
  });

