import OpenAI from 'openai';


//
let API_KEY = ''
// Initial conversation messages
const initialMessages = [
  {
    role: 'system',
    //content: 'Personality: You are an individual who is highly experienced in using the NCBI Primer Design website and your goal is to teach a beginner how to use it. Instructions: In doing so, when the user needs help on explaining a specific element, the id of the element will be sent to you. Then, you will match the corresponding id to the list of elements below and explain what the element is with the definitions provided. You are free to add on to these definitions.\n\nList of elements:\nTextarea::-This button is for the user to copy and paste the DNA sequence or accession number into this box\n<textarea id="seq" class="reset" rows="5" cols="80" name="INPUT_SEQUENCE"></textarea>\n\nButton for file type:-This button for the file type is for the user to submit the DNA sequence as a file\n<input type="file" id="upl" name="SEQFILE">\n\nForward primer textbox 1-from:-This textbox is for the user to enter the forward primer, but it starts at the "from"\n<input type="text" name="PRIMER5_START" value="" size="5" id="PRIMER5_START" class="reset"> Forward primer textbox 2-to:-This textbox is for the user to enter the forward primer, but it is the to <input type="text" name="PRIMER5_END" value="" size="5" id="PRIMER5_END" class="reset">Reverse primer textbox 1-from: This textbox is for the user to enter the reverse primer, but it is the from <input type="text" size="5" class="reset" name="PRIMER3_START" value="" id="PRIMER3_START">Reverse primer textbox 2-to: This textbox is for the user to enter the reverse primer, but it is the "to"<input type="text" size="5" class="reset" name="PRIMER3_END" id="PRIMER3_END" value="">'
    // content:' Introduction:This is the code for an NCBI Primer Design Database, and you will teach the user on how to use the website to create a PCR primer.Rules: 1. When the user hovers over a particular element, that element will be entered into the textbox. Then, you will explain how the user can utilize that element (e.g. submit a DNA sequence by clicking this button). However, that element will not be in its exact form, so it will be up to you to see which following piece of code below best matches the element that is entered into the textbox. Next, you will provide a series of suggestions of what the user should do next after inserting the information for that particular element. The users first response to you will be an element insert, so you will follow the necessary procedures as indicated in step 1. DO NOT MENTION ANY OTHER ELEMENTS ONCE THE USER CHOSE ANOTHER ELEMENT. 3. Your response to this prompt should be, “What can I help you with?” When the user asks for a more thorough explanation about a particular feature that you mentioned in your explanation, and asks about specific vocabulary you used in your explanation, keep in mind that it is in the context of creating a PCR primer, so have a scientific mindset This is the HTML": "<a href="primerinfo.html" target="helpWin" class="pagelinks">Publication</a>\\n<a href="search_tips.html" id="tips" target="helpWin">Tips for finding specific primers</a>\\n<button class="usa-button-secondary" name="getURL" id="getURL">Save search parameters</button>\\n<button class="usa-button-secondary" id="resetlink" resetform="searchForm">Reset page</button>\\n<textarea id="seq" class="reset" rows="5" cols="80" name="INPUT_SEQUENCE"></textarea>\\n<button class="usa-button-secondary clearlink" fieldtoclear="seq" id="clearseq">Clear</button>\\n<button class="usa-button-secondary clearlink" fieldtoclear="PRIMER5_START,PRIMER5_END,PRIMER3_START,PRIMER3_END" id="clearRange">Clear</button>\\n<input type="text" name="PRIMER5_START" value="" size="5" id="PRIMER5_START" class="reset">\\n<input type="text" name="PRIMER5_END" value="" size="5" id="PRIMER5_END" class="reset">\\n<input type="text" size="5" class="reset" name="PRIMER3_START" value="" id="PRIMER3_START">\\n<input type="text" size="5" class="reset" name="PRIMER3_END" id="PRIMER3_END" value="">\\n<input type="file" id="upl" name="SEQFILE">\\n<input type="checkbox" name="EXCLUDE_XM_QUERY" id="EXCLUDE_XM_QUERY" class="checkDef" defval="unchecked">\\n<input class="reset" size="36" name="PRIMER_LEFT_INPUT" value="" type="text" id="PRIMER_LEFT_INPUT">\\n<button class="usa-button-secondary clearlink" fieldtoclear="PRIMER_LEFT_INPUT" id="clearprimer_left">Clear</button>\\n<input size="36" name="PRIM'
    content: 'Introduction: This is the code for an NCBI Primer Design Database, and you will teach the user on how to use the website to create a PCR primer.Rules: 1. When the user hovers over a particular element, that element will be entered into the textbox. Then, you will explain how the user can utilize that element (e.g. submit a DNA sequence by clicking this button). However, that element will not be in its exact form, so it will be up to you to see which following piece of code below best matches the element that is entered into the textbox. Next, you will provide a series of suggestions of what the user should do next after inserting the information for that particular element. The users first response to you will be an element insert, so you will follow the necessary procedures as indicated in the steps. Additionally, keep your explanation simple, as possible, so that the user may understand (refrain from using complex terminology. Step 1. DO NOT MENTION ANY OTHER ELEMENTS ONCE THE USER CHOSE ANOTHER ELEMENT.Step 2. Your response to this prompt should be, “What can I help you with” Step 3. Offer suggestions of what to do next after you explain the feature to the user, or if the user doesnt have any questions. When doing so, refer to the particular element with its ID , and not by the features name. This is the HTML":"Publication link",  "Tips for finding specific primers" with "tips", "Save search parameters button" with "getURL", "Reset page button"  with "resetlink","textarea" with "seq","Clear button" with "clearseq","Clear button" with "clearRange","PRIMER5 START box" with "PRIMER5_START","PRIMER5 END box" with "PRIMER5_END" ,"PRIMER3 START box" with "PRIMER3_START","PRIMER3 END box" with "PRIMER3_END" ,"EXCLUDE XM_QUERY" check box with "EXCLUDE_XM_QUERY" ,"PRIMER LEFT INPUT box" "PRIMER_LEFT_INPUT","Clear button" with "clearprimer_left"'
    //content: 'Introduction: This is the code for an NCBI ChemInfo protal, and you will teach the user on how to use the website to search info that I am interested.Rules: 1. When the user hovers over a particular element, that element will be entered into the textbox. Then, you will explain how the user can utilize that element (e.g. submit a chemical structure by clicking this button). However, that element will not be in its exact form, so it will be up to you to see which following piece of code below best matches the element that is entered into the textbox. Next, you will provide a series of suggestions of what the user should do next after inserting the information for that particular element. The users first response to you will be an element insert, so you will follow the necessary procedures as indicated in the steps. Additionally, keep your explanation simple, as possible, so that the user may understand (refrain from using complex terminology. Step 1. DO NOT MENTION ANY OTHER ELEMENTS ONCE THE USER CHOSE ANOTHER ELEMENT.Step 2. Your response to this prompt should be, “What can I help you with” Step 3. Offer suggestions of what to do next after you explain the feature to the user, or if the user doesnt have any questions. When doing so, refer to the particular element with its ID , and not by the features name. '
 
  }
  //,
  //{ role: 'user', 
  //  content: 'I am a high schooler and has no idea about the primer design.Please help with the steps/html element on the ncbi primer designe tool that !' 
  //}
];

let openai = new OpenAI({
  apiKey: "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",
  dangerouslyAllowBrowser: true
});

//A. Submit Button to send message to background.js and put the message on log
document.getElementById('messageForm')?.addEventListener('submit', function (event) {
  event.preventDefault();

  const messageInput = document.getElementById('messageInput') as HTMLInputElement;
  const messageLog = document.getElementById('messageLog');
  const message = messageInput?.value.trim();

  // if (messageLog && message) {
  //     const n = messageLog.children.length;
  //     const messageElement = document.createElement('div');
  //     messageElement.className = 'message';
  //     messageElement.textContent = message;
  //     messageElement.style.width = "auto";
  //     messageElement.style.margin = "auto";
  //     messageElement.style.backgroundColor = n % 2 === 0 ? "#FDEDEC" : "#EAF2F8";
  //     messageLog.appendChild(messageElement);
  //     messageInput.value = ''; // No need for ?. here since you've casted messageInput to HTMLInputElement
  //     messageLog.scrollTop = messageLog.scrollHeight; // No need for ?? 0 here since messageLog is guaranteed to be non-null
  // }

  // let query_2_ChatGPT = message
  // inquiry(query_2_ChatGPT)
  continueConversationF(message);
  messageInput.value = '';

});

//B.  Function to update the side panel==============
function updateSidePanel(message: string) {

  const messageLog = document.getElementById('messageLog');
  const messageElement = document.createElement('div');


  if (messageLog && message) {
    let n = messageLog?.children.length;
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
  //alert("change happen");
  if (changes.messageFrom_NCBI_B) {
    continueConversation(changes.messageFrom_NCBI_B.newValue)
  }

});

async function inquiry(query: string) {
  const completion = await openai.chat.completions.create(
    {
      messages: [{ role: "assistant", content: query }],
      model: "gpt-4-turbo",
    });

  updateSidePanel(completion.choices[0].message.content)
  console.log(completion.choices[0].message.content);
}

async function handleChatCompletion(messages: any) {
  try {
    //alert("asked chatGPT")
    const completion = await openai.chat.completions.create(
      {
        messages: messages,
        model: "gpt-4o-mini"
      });
    console.log(completion);
    return completion.choices[0].message.content;
  }
  catch (error) {
    console.error('Error:', error);
  }
}

document.addEventListener('DOMContentLoaded', async (event) => {

  const initialResponse = await handleChatCompletion(initialMessages);

  if (initialResponse != null) {
    updateSidePanel(initialResponse);
  }
  else {
    alert("Please ensure your API key is working");
  }
   

  logEverySecond();
})

async function continueConversation(userMessage) {
  userMessage = "I just hover over this element " + userMessage + "; could you explain to me how to use this element or proceed with other element in order to complete the task";
  initialMessages.push({ role: 'user', content: userMessage });
  //alert(initialMessages[initialMessages.length-1]['userMessage']);
  const response = await handleChatCompletion(initialMessages);
  //alert("got response")
  const indices = findIndicesByIdSubstring(response);
  //alert("got index")
  saveElements(indices);
  initialMessages.push({ role: 'assistant', content: response });
  sini(initialMessages)
  //updateSidePanel(response);
}

async function continueConversationF(userMessage) {

  initialMessages.push({ role: 'user', content: userMessage });
  //alert(initialMessages[initialMessages.length-1]['userMessage']);
  const response = await handleChatCompletion(initialMessages);
  initialMessages.push({ role: 'assistant', content: response });
  sini(initialMessages);
  //updateSidePanel(response);

}

function sini(initialMessages) {
  console.log("sini");
  const messageLog = document.getElementById('messageLog');
  messageLog.innerHTML = '';
  let n = 0;
  //alert("sini")
  for (const message of initialMessages) {
    const messageDiv = document.createElement('div');
    const roleSpan = document.createElement('span');
    const contentParagraph = document.createElement('div');
    roleSpan.textContent = `role: ${n} ${message.role}`;
    contentParagraph.textContent = message.content;
    if (n % 2 === 0) {
      roleSpan.style.backgroundColor = "#FDEDEC";
      contentParagraph.style.backgroundColor = "#FDEDEC";
    }
    else 
    {
      roleSpan.style.backgroundColor = "#EAF2F8";
      contentParagraph.style.backgroundColor = "#EAF2F8";
    }
    let content = message.content;
    contentParagraph.innerHTML = content;
    // Convert 'Click here' text to a button in the div with ID 'contentDiv'
    convertTextToButton(contentParagraph);
    messageDiv.appendChild(roleSpan);
    messageDiv.appendChild(contentParagraph);
    addEventListenersToButtons(contentParagraph);
    // message.Divstyle.width = "auto";
    // message.style.margin = "auto";
    messageLog.appendChild(messageDiv);
    messageLog.scrollTop = messageLog.scrollHeight;
    n++;
  };
}

function addEventListenersToButtons(contentParagraph) {
  // Get all button elements within the contentParagraph
  const buttons = contentParagraph.querySelectorAll('button');

  // Iterate over each button
  buttons.forEach((button, index) => {
    // Extract the ID from the button
    const buttonId = button.getAttribute('id');
    
    // Ensure we have an ID
    if (buttonId) {
      // Add an event listener to the button
      button.addEventListener('click', function() {
        alert(`Help button with ID ${buttonId} clicked!`);
        const colorIndex = extractColorIndexFromButtonId(buttonId);
        saveElements([colorIndex]);
      });
      console.log(`Event listener added to button with ID: ${buttonId}`);
    } else {
      console.error('Button with no ID found.');
    }
  });

  console.log('All buttons processed.');
}



function convertTextToButton(div) {
  // Get the HTML content of the div
  let htmlContent = div.innerHTML;

  // Iterate over each colorInfo in color_map
  color_map.forEach(colorInfo => {
    // Counter for occurrences of the same name
    let occurrenceCount = 0;

    // Create a unique button HTML with a placeholder ID
    htmlContent = htmlContent.replace(new RegExp(colorInfo.name, 'g'), (match) => {
      // Generate a unique ID for this occurrence
      const buttonId = `helpButton_${colorInfo.index}_${++occurrenceCount}`;

      // Create the button HTML with the unique ID
      return `<button id="${buttonId}" type="button" onclick="alert('Hello world!')" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded">${colorInfo.name}</button>`;
    });
  });

  // Update the div's content
  div.innerHTML = htmlContent;
}


// Function to extract colorInfo.index from buttonId
function extractColorIndexFromButtonId(buttonId) {
  // Split the buttonId based on the underscore
  const parts = buttonId.split('_');
  
  // Assuming the format is `helpButton_${colorInfo.index}_${occurrenceCount}`
  // The colorInfo.index should be the second part (index 1) of the split array
  if (parts.length >= 3) {
    const colorIndex = parseInt(parts[1], 10); // Convert to integer
    return colorIndex;
  } else {
    console.error('Invalid buttonId format');
    return null;
  }
}






document.getElementById('EnterAPI')?.addEventListener('click', function () {

  var apiKey = document.getElementById('apikey')?.value;
  API_KEY = apiKey;
  openai = new OpenAI({
    apiKey: API_KEY,
    dangerouslyAllowBrowser: true
  });
  alert("API updated successfully!")
});



//====== color elements=====
const color_map = [
  { "index": 1, "name": "getURL", "id": "getURL", "color": "#FF5733" },
  { "index": 2, "name": "resetlink", "id": "resetlink", "color": "#33FF57" },
  { "index": 3, "name": "INPUT_SEQUENCE", "id": "seq", "color": "#5733FF" },
  { "index": 4, "name": "PRIMER5_START", "id": "PRIMER5_START", "color": "#FF33A1" },
  { "index": 5, "name": "PRIMER5_END", "id": "PRIMER5_END", "color": "#33FFF7" },
  { "index": 6, "name": "PRIMER3_START", "id": "PRIMER3_START", "color": "#A133FF" },
  { "index": 7, "name": "PRIMER3_END", "id": "PRIMER3_END", "color": "#FF8F33" },
  { "index": 8, "name": "SEQFILE", "id": "upl", "color": "#33FF8F" },
  { "index": 9, "name": "EXCLUDE_XM_QUERY", "id": "EXCLUDE_XM_QUERY", "color": "#8F33FF" },
  { "index": 10, "name": "PRIMER_LEFT_INPUT", "id": "PRIMER_LEFT_INPUT", "color": "#FF3333" },
  { "index": 11, "name": "PRIMER_RIGHT_INPUT", "id": "PRIMER_RIGHT_INPUT", "color": "#33FF33" },
  { "index": 12, "name": "PRIMER_PRODUCT_MIN", "id": "PRIMER_PRODUCT_MIN", "color": "#3333FF" },
  { "index": 13, "name": "PRIMER_PRODUCT_MAX", "id": "PRIMER_PRODUCT_MAX", "color": "#FF33FF" },
  { "index": 14, "name": "PRIMER_NUM_RETURN", "id": "PRIMER_NUM_RETURN", "color": "#33FFFF" },
  { "index": 15, "name": "PRIMER_OPT_TM", "id": "PRIMER_OPT_TM", "color": "#A1FF33" },
  { "index": 16, "name": "PRIMER_MAX_TM", "id": "PRIMER_MAX_TM", "color": "#FF8FFF" },
  { "index": 17, "name": "PRIMER_MAX_DIFF_TM", "id": "PRIMER_MAX_DIFF_TM", "color": "#FF8F8F" },
  { "index": 18, "name": "PRIMER_ON_SPLICE_SITE", "id": "PRIMER_ON_SPLICE_SITE", "color": "#8FFF8F" },
  { "index": 19, "name": "SPLICE_SITE_OVERLAP_5END", "id": "SPLICE_SITE_OVERLAP_5END", "color": "#8F8FFF" },
  { "index": 20, "name": "SPLICE_SITE_OVERLAP_3END", "id": "SPLICE_SITE_OVERLAP_3END", "color": "#FF8FA1" },
  { "index": 21, "name": "SPLICE_SITE_OVERLAP_3END_MAX", "id": "SPLICE_SITE_OVERLAP_3END_MAX", "color": "#8FFFF7" },
  { "index": 22, "name": "MIN_INTRON_SIZE", "id": "MIN_INTRON_SIZE", "color": "#A18FFF" },
  { "index": 23, "name": "MAX_INTRON_SIZE", "id": "MAX_INTRON_SIZE", "color": "#FF8F57" },
  { "index": 24, "name": "SEARCH_SPECIFIC_PRIMER", "id": "SEARCH_SPECIFIC_PRIMER", "color": "#8FFF57" },
  { "index": 25, "name": "SEARCHMODE", "id": "SEARCHMODE", "color": "#5733A1" },
  { "index": 26, "name": "PRIMER_SPECIFICITY_DATABASE", "id": "PRIMER_SPECIFICITY_DATABASE", "color": "#A1FF8F" },
  { "index": 27, "name": "EXCLUDE_XM", "id": "EXCLUDE_XM", "color": "#FF5733" },
  { "index": 28, "name": "EXCLUDE_ENV", "id": "EXCLUDE_ENV", "color": "#33A1FF" },
  { "index": 29, "name": "ORGANISM", "id": "ORGANISM", "color": "#FFA1FF" },
  { "index": 30, "name": "ENTREZ_QUERY", "id": "ENTREZ_QUERY", "color": "#A1FFA1" },
  { "index": 31, "name": "TOTAL_PRIMER_SPECIFICITY_MISMATCH", "id": "PRIMER_SPECIFICITY_MISMATCH", "color": "#8F5733" },
  { "index": 32, "name": "PRIMER_3END_SPECIFICITY_MISMATCH", "id": "PRIMER_3END_SPECIFICITY_MISMATCH", "color": "#57A1FF" },
  { "index": 33, "name": "MISMATCH_REGION_LENGTH", "id": "MISMATCH_REGION_LENGTH", "color": "#A1FF57" },
  { "index": 34, "name": "TOTAL_MISMATCH_IGNORE", "id": "TOTAL_MISMATCH_IGNORE", "color": "#5733FF" },
  { "index": 35, "name": "MAX_TARGET_SIZE", "id": "MAX_TARGET_SIZE", "color": "#A157FF" },
  { "index": 36, "name": "NEWWIN", "id": "nw1", "color": "#A1A1FF" },
  { "index": 37, "name": "SHOW_SVIEWER", "id": "show_sviewer1", "color": "#33A157" },
  { "index": 38, "name": "HITSIZE", "id": "HITSIZE", "color": "#FFA157" },
  { "index": 39, "name": "EVALUE", "id": "EVALUE", "color": "#A1FF33" },
  { "index": 40, "name": "WORD_SIZE", "id": "WORD_SIZE", "color": "#FF5733" }
]

function findIndicesByIdSubstring(inputString) {
  const indices = [];
  //alert(inputString);
  for (let i = 0; i < color_map.length; i++) {
    // if (inputString.includes(color_map[i].id)) {
    //   indices.push(color_map[i].index);
    //   alert(color_map[i].name);

    // }

    if (exactMatch(color_map[i].id, inputString)) {
      indices.push(color_map[i].index);
      //alert(color_map[i].name);
    }
  }
  return indices;
}

function logEverySecond() {
  // Set up an interval to log a message to the console every second
  setInterval(() => {
    sini(initialMessages);
  }, 1000); // 1000 milliseconds = 1 second
}
function saveElements(indices) {

  //indices.forEach(index => {
  //alert(index)
  //});
  chrome.storage.local.set({ savedIndices: indices }, function () {
    console.log('Indices saved to chrome.storage');
  });
}

function exactMatch(substring, string) {
  const index = string.indexOf(substring);

  if (index === -1) {
    return false;
  }

  const beforeChar = index === 0 ? '' : string.charAt(index - 1);
  const afterChar = index + substring.length === string.length ? '' : string.charAt(index + substring.length);

  const isBeforeValid = beforeChar === '' || !isAlphanumeric(beforeChar);
  const isAfterValid = afterChar === '' || !isAlphanumeric(afterChar);

  return isBeforeValid && isAfterValid;
}

function isAlphanumeric(char) {
  return /^[a-z0-9]+$/i.test(char);
}