import Browser from "webextension-polyfill"
import * as localizedStrings from './regionspecificStrings.json'

export const getSystemLanguage = () => Browser.i18n.getUILanguage().split("-")[0]

export const Languages = {
    auto: "Auto",
    en: "English",
    de: "Deutsch",
    es: "Español",
    fa: "Persian (فارسی)",
    fr: "Français",
    in: "Indonesia",
    it: "Italiano",
    ja: "日本語",
    ko: "한국어",
    pl: "Polski",
    pt: "Português",
    ru: "Русский",
    zh: "中文",
    "zh-TW": "中文（臺灣）",
    he: "עברית",
    bg: "Български"
}

const DEFAULT_LANGUAGE = 'en'


let language = getSystemLanguage()

export const getLocaleLanguage = () => language

export const getCurrentLanguageName = () => language === Languages.auto ? Languages.en : Languages[language]

export const setLocaleLanguage = (newLanguage: string) => {
    language = newLanguage === 'auto' ? getSystemLanguage() : newLanguage
}

interface LocalizedStrings {
    [key: string]: { [lang: string]: string };
  }

export const getTranslation = (key: string, lang?: string) => {
    if (lang) {
        return localizedStrings[key][lang]
    }
    if (language in localizedStrings[key]) {
        return localizedStrings[key][language]
    }
    return localizedStrings[key][DEFAULT_LANGUAGE]
}

export const localizationKeys = {
    defaultPrompt: 'default_prompt',
    default_pubmed_prompt: 'default_pubmed_prompt',
    default_var_prompt: 'default_var_prompt',
    default_pcr_designer_prompt: 'default_pcr_designer_prompt',
    templatePrompt: 'template_prompt',
    UI: {
        language: 'language',
        options: 'options',
        trimLongText: 'trim_long_text',
        supportThisProject: 'support_this_project',
        supportMe: 'support_me',
        chooseLanguage: 'choose_language',
        textareaPlaceholder: 'textarea_placeholder',
    },
    buttons: {
        save: 'save',
        newPrompt: 'new_prompt',
        newConfig: 'new_config'
    },
        placeholders: {
        namePlaceholder: 'name_placeholder',
    },
    placeHolderTips: {
        currentDate: 'current_date_placeholder_tip',
        webResults: 'web_results_placeholder_tip',
        query: 'query_placeholder_tip',
    },
    socialButtonTips: {
        twitter: 'twitter_button_tip',
        github: 'github_button_tip',
        discord: 'discord_button_tip',
    },
    configEntries: {
        uuid: 'uuid',
        name: 'default',
        numWebResults: 3,
        webAccess: 1,
        language: getSystemLanguage(),
        region: 'wt-wt',
        education: 'high school',
        timePeriod: '',
        promptUUID: 'uuid',
        trimLongText: true,
        text: 'default config setting',
        numberGene: 3000,
        sequenceLengthUp: 2000,
        sequenceLengthLow: 40000,
        accessionnumResults: 1,
        numberPubMedResults: 3,
        INPUT_SEQUENCE: '',
        SEQFILE: '' ,
        PRIMER5_START: '' ,
        PRIMER5_END: '' ,
        PRIMER3_START: '' ,
        PRIMER3_END: '' ,
        PRIMER_LEFT_INPUT:  '' ,
        PRIMER_RIGHT_INPUT:  '' ,
        PRIMER_PRODUCT_MIN:  70,
        PRIMER_PRODUCT_MAX:  1000,
        PRIMER_NUM_RETURN:  10,
        PRIMER_MIN_TM:  57.0,
        PRIMER_OPT_TM:  60.0,
        PRIMER_MAX_TM:  63.0,
        PRIMER_MAX_DIFF_TM:  3,
        PRIMER_ON_SPLICE_SITE:  0,
        SPLICE_SITE_OVERLAP_5END:  7,
        SPLICE_SITE_OVERLAP_3END:  4,
        SPLICE_SITE_OVERLAP_3END_MAX:  8,
        SPAN_INTRON:  '' ,
        MIN_INTRON_SIZE:  1000,
        MAX_INTRON_SIZE:  1000000
    }
}
