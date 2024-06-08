
// importing the elements and styles for the web document
import '../style/base.css'
import { h, render } from 'preact'
import {  getAnswer, getForm, getJiaButton, getHeader, getTextArea, getFooter, getRootElement, getSubmitButton, getWebChatGPTToolbar } from '../util/elementFinder'
import Toolbar from 'src/components/toolbar'

//Load the functions 
import ErrorMessage from 'src/components/errorMessage'
import { getUserConfig, UserConfig } from 'src/util/userConfig'
import { SearchRequest, SearchResult, webSearch, submitPrimerBLAST , processResults} from './web_search'

import createShadowRoot from 'src/util/createShadowRoot'
import { templatePrompt, compilePrompt, promptContainsWebResults } from 'src/util/promptManager'
import SlashCommandsMenu, { slashCommands } from 'src/components/slashCommandsMenu'
import { apiExtractText } from './api'

let isProcessing = false
let updatingUI = false
let ask_jia = false

// capture the root element of html documents
const rootEl = getRootElement()
const TA = getTextArea()
const form = getForm()
const answer = getAnswer()
let Jiajia   : HTMLButtonElement | null | undefined
let btnSubmit: HTMLButtonElement | null | undefined
let btnForm: HTMLFormElement | null
let textarea: HTMLTextAreaElement | null
let chatGptFooter: HTMLDivElement | null
let toolbar: HTMLElement | null
//
function MyComponent() {
    return (
      <div>
        <h6>Please Consult </h6>
        <h6> The Great Instructor:</h6>
        <button  id="Jiajia" onClick={onJiaDeclare}>Jia</button>
      </div>
    );
  };

  function renderJiabutton() {

    let div = document.querySelector('div.test')
    if (div) div.remove()

    div = document.createElement('div')
    div.className = "test"
    const textareaParentParent = textarea?.parentElement?.parentElement?.parentElement.parentElement
   
    textareaParentParent?.insertBefore(div, textareaParentParent.firstChild)
    render(<MyComponent />, div)
}
// A User interface update function, when triggered, the web page will change
async function updateUI() {

    if (updatingUI)  return  

        updatingUI = true

        textarea = getTextArea()
        btnSubmit = getSubmitButton()
        Jiajia = getJiaButton()
        await renderJiabutton()

    updatingUI = false

}