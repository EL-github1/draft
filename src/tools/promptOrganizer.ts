import Browser from "webextension-polyfill"
import { v4 as uuidv4 } from 'uuid'
import { getCurrentLanguageName, getLocaleLanguage, getTranslation, localizationKeys } from "./regionspecific"
import {  PubMedSearchResult, SearchResult } from "src/content-scripts/triggerSearch"

export const SAVED_PROMPTS_KEY = 'saved_prompts'
export const SAVED_PROMPTS_MOVED_KEY = 'saved_prompts_moved_to_local'

export interface Prompt {
    uuid?: string,
    name: string,
    text: string
}


export const compilePrompt_primer_design_link = async (pimer_design_link: string) => {

    const currentPrompt = await getCurrentPrompt()

    currentPrompt.text = currentPrompt.text + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : '')
    
    const prompt = replaceVariables(currentPrompt.text, {
        '{web_results}': pimer_design_link,
        '{current_date}': new Date().toLocaleDateString()
    })

    return prompt
}

export const compilePrompt_primer_designer= async () => {

    const currentPrompt = await getDefaulPCRDesignerPrompt()

    currentPrompt.text = currentPrompt.text + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : '')
    
    const prompt = replaceVariables(currentPrompt.text, {
        '{web_results}': '',
        '{current_date}': ''
    })

    return prompt
}

export const pubMedCompilePrompt = async (results: PubMedSearchResult[] | undefined, query: string, education: string ) => {
    const currentPrompt = await getDefaultPubMedPrompt()
    currentPrompt.text = currentPrompt.text + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : '')
    
    const prompt = replaceVariables(currentPrompt.text, {
         '{web_results}': formatWebResults(results),
         '{education_level}': education,
         '{query}': query,
         '{current_date}': new Date().toLocaleDateString()
     })
    console.log("in promptManager: compilePrompt "+prompt)
    return prompt
}
export const varCompilePrompt = async (results: PubMedSearchResult[] | undefined, query: string , education: string) => {
    const currentPrompt = await getDefaultVarPrompt()
    currentPrompt.text = currentPrompt.text + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : '')
    //let prompt = currentPrompt.text;
    const prompt = replaceVariables(currentPrompt.text, {
         '{web_results}': formatWebResults(results),
         '{education_level}': education,
         '{query}': query,
         '{current_date}': new Date().toLocaleDateString()
     })
    console.log("in promptManager: compilePrompt X"+prompt)
    return prompt
}
const formatWebResults = (results: PubMedSearchResult[] | undefined) => {
    if (!results) {
        return ""
    }

    if (results.length === 0) {
        return "No results found.\n"
    }

    let counter = 1
    return results.reduce((acc, result): string => acc += `[${counter++}] "${result.body}"\nURL: ${result.url}\n\n`, "")
}

const replaceVariables = (prompt: string, variables: { [key: string]: string }) => {
    let newPrompt = prompt
    for (const key in variables) {
        try {
            console.info("replaceVariables============>Key"+key+"  "+variables[key]);
            newPrompt = newPrompt.replaceAll(key, variables[key])
        } catch (error) {
            console.info("replaceVariables error --> promot can not be replaced with certain key - value pairs ", error)
        }
    }
    return newPrompt
}

export const getDefaultPrompt = () => {
    return {
        name: 'Default prompt',
        text: getTranslation(localizationKeys.defaultPrompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
        uuid: 'default'
    }
}
export const getDefaultPubMedPrompt = () => {
    return {
        name: 'Default Pubmed prompt',
        text: getTranslation(localizationKeys.default_pubmed_prompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
        uuid: 'defaultpubmed'
    }
}
export const getDefaultVarPrompt = () => {
    return {
        name: 'Default Var prompt',
        text: getTranslation(localizationKeys.default_var_prompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
        uuid: 'defaultvar'
    }
}
export const getDefaulPCRDesignerPrompt = () => {
    return {
        name: 'default_pcr_designer_prompt',
        text: getTranslation(localizationKeys.default_pcr_designer_prompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
        uuid: 'defaultpcr'
    }
}
const getDefaultEnglishPrompt = () => {
    return { name: 'Default English', text: getTranslation(localizationKeys.defaultPrompt, 'en'), uuid: 'default_en' }
}

export const getCurrentPrompt = async () => {
    return getDefaultPrompt()
}

