import OpenAI from 'openai';


//
let API_KEY=''
// Initial conversation messages
const initialMessages = [
  {
    role: 'system',
    content: 'Personality: You are an individual who is highly experienced in using the NCBI Primer Design website and your goal is to teach a beginner how to use it. Instructions: In doing so, when the user needs help on explaining a specific element, the id of the element will be sent to you. Then, you will match the corresponding id to the list of elements below and explain what the element is with the definitions provided. You are free to add on to these definitions.\n\nList of elements:\nTextarea::-This button is for the user to copy and paste the DNA sequence or accession number into this box\n<textarea id="seq" class="reset" rows="5" cols="80" name="INPUT_SEQUENCE"></textarea>\n\nButton for file type:-This button for the file type is for the user to submit the DNA sequence as a file\n<input type="file" id="upl" name="SEQFILE">\n\nForward primer textbox 1-from:-This textbox is for the user to enter the forward primer, but it starts at the "from"\n<input type="text" name="PRIMER5_START" value="" size="5" id="PRIMER5_START" class="reset"> Forward primer textbox 2-to:-This textbox is for the user to enter the forward primer, but it is the to <input type="text" name="PRIMER5_END" value="" size="5" id="PRIMER5_END" class="reset">Reverse primer textbox 1-from: This textbox is for the user to enter the reverse primer, but it is the from <input type="text" size="5" class="reset" name="PRIMER3_START" value="" id="PRIMER3_START">Reverse primer textbox 2-to: This textbox is for the user to enter the reverse primer, but it is the "to"<input type="text" size="5" class="reset" name="PRIMER3_END" id="PRIMER3_END" value="">'
  },
  { role: 'user', 
    content: 'Hello!' 
  }
];

let openai = new OpenAI({
  apiKey: "sk-None-KKpp00S8E9nGi6Xe9ITiT3BlbkFJCZvI0tl478b8FuSLOtl4xxx", 
  dangerouslyAllowBrowser: true
});

//A. Submit Button to send message to background.js and put the message on log
document.getElementById('messageForm')?.addEventListener('submit', function(event) {
  event.preventDefault();

  const messageInput = document.getElementById('messageInput') as HTMLInputElement;
  const messageLog = document.getElementById('messageLog');
  const message = messageInput?.value.trim();
  
  if (messageLog && message) {
      const n = messageLog.children.length;
      const messageElement = document.createElement('div');
      messageElement.className = 'message';
      messageElement.textContent = message;
      messageElement.style.width = "auto";
      messageElement.style.margin = "auto";
      messageElement.style.backgroundColor = n % 2 === 0 ? "#FDEDEC" : "#EAF2F8";
      messageLog.appendChild(messageElement);
      messageInput.value = ''; // No need for ?. here since you've casted messageInput to HTMLInputElement
      messageLog.scrollTop = messageLog.scrollHeight; // No need for ?? 0 here since messageLog is guaranteed to be non-null
  }

let query_2_ChatGPT = message
inquiry(query_2_ChatGPT)

});

//B.  Function to update the side panel==============
function updateSidePanel(message:string) {

  const messageLog = document.getElementById('messageLog');
  const messageElement = document.createElement('div');
 
  
  if (messageLog && message) {
  let n=messageLog?.children.length;
  messageElement.className = 'message';
  messageElement.textContent = message;
  messageElement.style.width = "auto";
  messageElement.style.margin = "auto";
  messageElement.style.backgroundColor = n % 2 === 0 ? "#FDEDEC" : "#EAF2F8";
  messageLog?.appendChild(messageElement);
  messageLog.scrollTop = messageLog?.scrollHeight;
  }
  

}

//D.  Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {

    if (changes.messageFrom_NCBI_B) {
      continueConversation(changes.messageFrom_NCBI_B.newValue)
    }

});

async function inquiry(query:string) {
  const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: query }],
    model: "gpt-3.5-turbo",
  });
  updateSidePanel(completion.choices[0].message.content)
  console.log(completion.choices[0].message.content);
}

async function handleChatCompletion(messages: any) {
  try {
         const completion = await openai.chat.completions.create({
           model: "gpt-3.5-turbo",
           messages: messages
         });

         console.log(completion);
         return completion.choices[0].message.content;
       } 
  catch (error) 
      {
          console.error('Error:', error);
      }
}

document.addEventListener('DOMContentLoaded', async(event) => {

  const initialResponse = await handleChatCompletion(initialMessages);
  
  if(initialResponse!=null)
  {
    updateSidePanel(initialResponse);
  }
  else
  {
    alert("Please ensure your API key is working");
  }

})

async function continueConversation(userMessage) {
        initialMessages.push({ role: 'user', content: userMessage });
        const response = await handleChatCompletion(initialMessages);
        updateSidePanel(response)
}

document.getElementById('EnterAPI')?.addEventListener('click', function() {

  var apiKey = document.getElementById('apikey')?.value;
  API_KEY = apiKey;
  openai = new OpenAI({
    apiKey: API_KEY, 
    dangerouslyAllowBrowser: true
  });
  alert("API updated successfully!")
});