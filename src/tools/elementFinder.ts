export function getBody(): HTMLTextAreaElement {
    return document.querySelector('body')
}
export function getEducationDemo(): HTMLTextAreaElement {
    return document.querySelector('#education_demo')
}

export function getTextArea(): HTMLTextAreaElement {
    return document.querySelector('#textarea-hit'); //document.querySelector('textarea')
}
export function getPlaceHolder(): HTMLTextAreaElement {
    return document.querySelector('#placeholderText'); //document.querySelector('textarea')
}
export function getEnterAPI(): HTMLButtonElement {
    return document.querySelector('#EnterAPI'); //document.querySelector('textarea')
}
export function getapiKey(): HTMLTextAreaElement {
    return document.querySelector('#apikey'); //document.querySelector('textarea')
}
export function getInserRoot(): HTMLTextAreaElement {
    return document.querySelector('#insert-root'); //document.querySelector('textarea')
}
export function getSubmitButton(): HTMLButtonElement {
    return document.querySelector('#hit'); //document.querySelector('textarea')
}
export function  getTempTextArea() : HTMLTextAreaElement {
    // Locate the #prompt-textarea element
    const textAreaElement = document.querySelector('#textarea-hit');
    return textAreaElement;
}

////====================Popup================================ 
export function getPopupTextArea() : HTMLTextAreaElement {
    // Locate the #prompt-textarea element
    const textAreaElement = document.querySelector('#prompt-textarea');
    return null;
}
////====================Main panel================================ 
export function getMainpanelTextArea(): HTMLTextAreaElement {
    // Locate the #prompt-textarea element
    const textAreaElement = document.querySelector('#prompt-textarea');
    return null;
}
export function getMainpanelButton(): HTMLTextAreaElement {
    // Locate the #prompt-textarea element
    const textAreaElement = document.querySelector('#hit');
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

export function getSubmitButtonx(): HTMLButtonElement {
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



