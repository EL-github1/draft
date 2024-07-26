import OpenAI from 'openai';


//
let API_KEY=''
// Initial conversation messages
const initialMessages = [
  {
    role: 'system',
    conten: 'Introduction: This is the code for an NCBI Primer Design Database, and you will teach the user on how to use the website to create a PCR primer. Rules": "When the user hovers over a particular element, that element will be entered into the textbox. Then, you will explain how the user can utilize that element (e.g. submit a DNA sequence by clicking this button). Next, you will provide a series of suggestions of what the user should do next after inserting the information for that particular element. The user’s first response to you will be an element insert, so you will follow the necessary procedures as indicated in step 1. DO NOT MENTION ANY OTHER ELEMENTS ONCE THE USER CHOSE ANOTHER ELEMENT. Your response to this prompt should be, \"What can I help you with?\" HTML": "<a href=\"primerinfo.html\" target=\"helpWin\" class=\"pagelinks\">Publication</a>\\n<a href=\"search_tips.html\" id=\"tips\" target=\"helpWin\">Tips for finding specific primers</a>\\n<button class=\"usa-button-secondary\" name=\"getURL\" id=\"getURL\">Save search parameters</button>\\n<button class=\"usa-button-secondary\" id=\"resetlink\" resetform=\"searchForm\">Reset page</button>\\n<textarea id=\"seq\" class=\"reset\" rows=\"5\" cols=\"80\" name=\"INPUT_SEQUENCE\"></textarea>\\n<button class=\"usa-button-secondary clearlink\" fieldtoclear=\"seq\" id=\"clearseq\">Clear</button>\\n<button class=\"usa-button-secondary clearlink\" fieldtoclear=\"PRIMER5_START,PRIMER5_END,PRIMER3_START,PRIMER3_END\" id=\"clearRange\">Clear</button>\\n<input type=\"text\" name=\"PRIMER5_START\" value=\"\" size=\"5\" id=\"PRIMER5_START\" class=\"reset\">\\n<input type=\"text\" name=\"PRIMER5_END\" value=\"\" size=\"5\" id=\"PRIMER5_END\" class=\"reset\">\\n<input type=\"text\" size=\"5\" class=\"reset\" name=\"PRIMER3_START\" value=\"\" id=\"PRIMER3_START\">\\n<input type=\"text\" size=\"5\" class=\"reset\" name=\"PRIMER3_END\" id=\"PRIMER3_END\" value=\"\">\\n<input type=\"file\" id=\"upl\" name=\"SEQFILE\">\\n<input type=\"checkbox\" name=\"EXCLUDE_XM_QUERY\" id=\"EXCLUDE_XM_QUERY\" class=\"checkDef\" defval=\"unchecked\">\\n<input class=\"reset\" size=\"36\" name=\"PRIMER_LEFT_INPUT\" value=\"\" type=\"text\" id=\"PRIMER_LEFT_INPUT\">\\n<button class=\"usa-button-secondary clearlink\" fieldtoclear=\"PRIMER_LEFT_INPUT\" id=\"clearprimer_left\">Clear</button>\\n<input size=\"36\" name=\"PRIM'
  

  },
  { role: 'user', 
    content: 'Hello!' 
  }
];

let openai = new OpenAI({
  apiKey: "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", 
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