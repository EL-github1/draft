import Browser from "webextension-polyfill"

async function createInsertionRoot(pathToCSS: string) {
    const insertionRootDiv = document.createElement('div')
    const insertionRoot = insertionRootDiv.attachShadow({ mode: 'open' })
    const style = document.createElement('style')
    style.textContent = await fetch(Browser.runtime.getURL(pathToCSS)).then(response => response.text())
    insertionRoot.append(style)
    return { insertionRootDiv, insertionRoot }
}

export default createInsertionRoot
