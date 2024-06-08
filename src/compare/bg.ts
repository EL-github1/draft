import Browser from 'webextension-polyfill'
import { getHtmlAccessionNumberSearch, getHtmlPubMedSearch,getHtmlVariantSearch,getHtmlPMCSearch,getHtmlPubMedVarSearch } from '../content-scripts/triggerSearch'
//  import { getWebpageTitleAndText } from 'src/content-scripts/api' //retired see code below :

  
const manifest_version = Browser.runtime.getManifest().manifest_version


Browser.runtime.onInstalled.addListener(async () => launchChatGPTWebpage())

function launchChatGPTWebpage() {
    Browser.tabs.create({
        url: "https://chat.openai.com/",
    })
    console.log("background launch launchChatGPTWebpage")
}

if (manifest_version == 2) {
    Browser.browserAction.onClicked.addListener(launchChatGPTWebpage)
} else {
    Browser.action.onClicked.addListener(launchChatGPTWebpage)
    console.log("background 21")
}
//retired
// Browser.commands.onCommand.addListener(async (command) => {
//     if (command === "change-web-access") {
//         Browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
//             const tab = tabs[0]
//             if (tab.url && tab.id && tab.url.startsWith("https://chat.openai.com/")) {
//                 Browser.tabs.sendMessage(tab.id, "change-web-access")
//             }
//         })
//     }
// })
//reactivate above

Browser.runtime.onMessage.addListener((request) => {
    if (request === "show_options") {
        Browser.runtime.openOptionsPage()
    }

})

Browser.runtime.onMessage.addListener((message) => {
    if (message.type === "getHtmlAccessionNumberSearch") {
        return getHtmlAccessionNumberSearch(message.search)
    }
    if (message.type === "getHtmlPubMedSearch") {
        return getHtmlPubMedSearch(message.search)
    }
    if (message.type === "getHtmlVariantSearch") {
        return getHtmlVariantSearch(message.search)
    }
    if (message.type === "getHtmlPMCSearch") {
        return getHtmlPMCSearch(message.search)
    }
    if (message.type ==="getHtmlPubMedVarSearch") {
        return getHtmlPubMedVarSearch(message.search)
    }
    
    // retire or used in other place
    // if (message.type === "get_webpage_text") {
    //     return getWebpageTitleAndText(message.url, message.html)
    // }
})
