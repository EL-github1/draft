export function getBody(): HTMLTextAreaElement {
    return document.querySelector('body')
}
export function getEducationDemo(): HTMLTextAreaElement {
    return document.querySelector('#education_demo')
}

export function getTextArea(): HTMLTextAreaElement {
    return document.querySelector('#prompt-textarea'); //document.querySelector('textarea')
}
export function getHitButton() {
    // Locate the #prompt-textarea element
    const textAreaElement = document.querySelector('#prompt-textarea');
    
    if (textAreaElement) {
        // Navigate up the DOM tree to reach the shadow host
        // Adjust the `.parentElement` accesses based on your DOM structure
        const shadowHost = textAreaElement.parentElement?.parentElement?.parentElement?.parentElement?.firstChild?.nextSibling.shadowRoot;

        if (shadowHost) {
            // Query the button within the Shadow DOM
            return shadowHost.querySelector('#hit');
        }
    }
    // Return null if the button is not found
    return null;
}
export function getTempTextArea(): HTMLTextAreaElement {
      // Locate the #prompt-textarea element
      const textAreaElement = document.querySelector('#prompt-textarea');
    
      if (textAreaElement) {
          // Navigate up the DOM tree to reach the shadow host
          // Adjust the `.parentElement` accesses based on your DOM structure
          
          const shadowHost = textAreaElement.parentElement?.parentElement?.parentElement?.parentElement?.firstChild?.nextSibling.shadowRoot;

  
          if (shadowHost) {
              // Query the button within the Shadow DOM
              return shadowHost.querySelector('#textarea-hit');
          }
      }
      
      // Return null if the button is not found
      return null;
}
export function getFooter(): HTMLDivElement {
    return document.querySelector("div[class*='absolute bottom-0']")
}

export function getRootElement(): HTMLDivElement {
    return document.querySelector('main')
}

export function getChatbioControlbar(): HTMLElement {
    return document.querySelector("div[class*='cb-toolbar']")
}

export function getSubmitButton(): HTMLButtonElement {
    const textarea = getTextArea()
    if (!textarea) {
        return null
    }
    return textarea.parentNode.parentNode.parentNode.querySelector("button")
}

export function getForm(): HTMLFormElement {
    const textarea = getTextArea()
    if (!textarea) {
        return null
    }
    return document.querySelector("form")
}

export function getHeader(): HTMLHeadElement {
    return document.querySelector('header')
}

export function getTextAreaAboveElement(): null { //

// Get a reference to the header element (replace 'h1' with the appropriate tag)

var  lastChildElement=document.querySelector("div")

const headerElement = document.querySelector("header");

    if (headerElement) {
      // Get the parent element of the header element
      const parentElement = headerElement.parentElement;
    //alert("header")
      if (parentElement) {
          // Get the last child element of the parent

          if (parentElement.lastElementChild) {
            // Now you can work with the last child element
            alert(parentElement.lastElementChild.innerHTML)
          } 
          else {
            alert("Parent element does not have any child elements.");
           }
        } else {
            alert("Parent element not found using the provided selector.");
        }
   }
   
}
export function getJiaButton(): HTMLButtonElement { 
    return  document.getElementById("Jiajia");
}




//    flex, flex-col, text-sm, dark:bg-gray-800
// flex, flex-grow, flex-col, gap-3, max-w-full
// relative, flex, w-[calc(100%-50px)], flex-col, gap-1, md:gap-3, lg:w-[calc(100%-115px)]
//flex-1, text-ellipsis, max-h-5, overflow-hidden, break-all, relative



