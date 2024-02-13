export function getTextArea(): HTMLTextAreaElement {
    return document.querySelector('textarea')
}

export function getFooter(): HTMLDivElement {
    return document.querySelector("div[class*='absolute bottom-0']")
}

export function getRootElement(): HTMLDivElement {
    return document.querySelector('div[id="__next"]')
}

export function getChatbioGPTControlbar(): HTMLElement {
    return document.querySelector("div[class*='wcg-toolbar']")
}

export function getSubmitButton(): HTMLButtonElement {
    const textarea = getTextArea()
    if (!textarea) {
        return null
    }
    return textarea.parentNode.querySelector("button")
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

export function getAnswer(): HTMLElement { 
    return  document.querySelector(".markdown.prose.w-full.break-words.dark\\:prose-invert.light");

}

export function getBlockImage(): HTMLElement { 
    return  document.getElementById("blockimage");

}
//    flex, flex-col, text-sm, dark:bg-gray-800
// flex, flex-grow, flex-col, gap-3, max-w-full
// relative, flex, w-[calc(100%-50px)], flex-col, gap-1, md:gap-3, lg:w-[calc(100%-115px)]
//flex-1, text-ellipsis, max-h-5, overflow-hidden, break-all, relative



