import Browser from "webextension-polyfill"
import { v4 as uuidv4 } from 'uuid'
import { getCurrentLanguageName, getLocaleLanguage, getTranslation, localizationKeys, getSystemLanguage  } from "./regionspecific"
export const SAVED_CONFIGS_KEY = 'saved_configs'
export const SAVED_CONFIGS_MOVED_KEY = 'saved_configs_moved_to_local'
import { defaults } from 'lodash-es'

export async function getConfig(): Promise<Config> {
    const config = await Browser.storage.sync.get(getDefaultConfig())
    return defaults(config, getDefaultConfig())
}

export async function updateConfig(config: Partial<Config>): Promise<void> {
    await Browser.storage.sync.set(config)
}

export interface Config {
    uuid: string,
    name: string,
    numWebResults: number,
    webAccess: number,
    region: string,
    education: string,
    timePeriod: string,
    promptUUID: string,
    trimLongText: boolean,
    text: string,
    language: string,

    //accession
    numberGene: number,
    sequenceLengthUp: number,
    sequenceLengthLow: number,
    accessionnumResults: number,
    //pubmed
    numberPubMedResults: number
    // primer
    INPUT_SEQUENCE: string,
    SEQFILE: string,
    PRIMER5_START: string,
    PRIMER5_END: string,
    PRIMER3_START: string,
    PRIMER3_END: string,
    PRIMER_LEFT_INPUT:  string,
    PRIMER_RIGHT_INPUT:  string,
    PRIMER_PRODUCT_MIN:  number,
    PRIMER_PRODUCT_MAX:  number,
    PRIMER_NUM_RETURN:  number,
    PRIMER_MIN_TM:  number,
    PRIMER_OPT_TM:  number,
    PRIMER_MAX_TM:  number,
    PRIMER_MAX_DIFF_TM:  number,
    PRIMER_ON_SPLICE_SITE:  number,
    SPLICE_SITE_OVERLAP_5END:  number,
    SPLICE_SITE_OVERLAP_3END:  number,
    SPLICE_SITE_OVERLAP_3END_MAX:  number,
    SPAN_INTRON:  string,
    MIN_INTRON_SIZE:  number,
    MAX_INTRON_SIZE:  number
    
}


// export const getDefaultConfigx = () => {
//     return {
//         name: 'Default config',
//         text: getTranslation(localizationKeys.defaultPrompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
//         uuid: 'default'
//     }
// }

export const getDefaultConfig = () => {
    return {
        uuid: 'default_uuid',
        name: 'default',
        numWebResults: 3,
        webAccess: 1,
        language: getSystemLanguage(),
        region: 'wt-wt',
        education: 'high school',
        timePeriod: '',
        promptUUID: 'uuid',
        trimLongText: true,
        text: 'chatbio',
        numberGene: 3000,
        sequenceLengthUp: 2000,
        sequenceLengthLow: 40000,
        accessionnumResults: 1,
        numberPubMedResults: 3,
        INPUT_SEQUENCE: '',//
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

export const getDefaultConfigs = () => {
    return [ {
        uuid: 'default_uuid',
        name: 'default',
        numWebResults: 3,
        webAccess: 1,
        language: getSystemLanguage(),
        region: 'wt-wt',
        education: 'high school',
        timePeriod: '',
        promptUUID: 'uuid',
        trimLongText: true,
        text: 'test',
        numberGene: 3000,
        sequenceLengthUp: 2000,
        sequenceLengthLow: 40000,
        accessionnumResults: 1,
        numberPubMedResults: 3,
        INPUT_SEQUENCE: '',//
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
       },
       {}
    ]
}
export const saveConfig = async (config: Config) => {
    const savedConfigs = await getSavedConfigs()
    const index = savedConfigs.findIndex((i: Config) => i.uuid === config.uuid)
    if (index >= 0) {
        savedConfigs[index] = config
    } else {
        config.uuid = uuidv4()
        savedConfigs.push(config)
    }
    await Browser.storage.local.set({ [SAVED_CONFIGS_KEY]: savedConfigs })
    //await Browser.storage.local.set({ [SAVED_CONFIGS_KEY]: undefined })
}

export const deleteConfig = async (config: Config) => {
    console.log("deleteConfig")
    console.log(SAVED_CONFIGS_KEY)
    let savedConfigs = await getSavedConfigs()
    savedConfigs = savedConfigs.filter((i: Config) => i.uuid !== config.uuid)
    await Browser.storage.local.set({ [SAVED_CONFIGS_KEY]: savedConfigs })
    //await Browser.storage.local.set({ [SAVED_CONFIGS_KEY]: [] })
}

// export const getCurrentConfig = async () => {
//     const userConfig = await getUserConfig()
//     const currentConfigUuid = userConfig.promptUUID
//     const savedConfigs = await getSavedConfigs()
//     return savedConfigs.find((i: Config) => i.uuid === currentConfigUuid) || getDefaultConfig()
// }

export const getSavedConfigs = async (addDefaults = true) => {
    const { [SAVED_CONFIGS_KEY]: localConfigs, [SAVED_CONFIGS_MOVED_KEY]: configsMoved } = await Browser.storage.local.get({ [SAVED_CONFIGS_KEY]: [], [SAVED_CONFIGS_MOVED_KEY]: false })

    let savedConfigs = localConfigs
    //
    console.log("getsaved")
    console.log(SAVED_CONFIGS_KEY)
    if (!configsMoved) {
        const syncStorage = await Browser.storage.sync.get({ [SAVED_CONFIGS_KEY]: [] })
        const syncConfigs = syncStorage?.[SAVED_CONFIGS_KEY] ?? []

        savedConfigs = localConfigs.reduce((configs: Config[], config: Config) => {
            if (!configs.some(({ uuid }) => uuid === config.uuid)) configs.push(config);
            return configs
        }, syncConfigs)

        await Browser.storage.local.set({ [SAVED_CONFIGS_KEY]: savedConfigs, [SAVED_CONFIGS_MOVED_KEY]: true })
        await Browser.storage.sync.set({ [SAVED_CONFIGS_KEY]: [] })
    }
    console.log(savedConfigs)
    return savedConfigs//addDefaults ? addDefaultConfigs(savedConfigs) : savedConfigs 
}

// retired
// export const getCurrentTemplateConfig = async () => {
//     return  getTemplateConfig()
// }
//retired
//const removeCommands = (query: string) => query.replace(/\/page:(\S+)\s*/g, '').replace(/\/site:(\S+)\s*/g, '')
//retired
// export const configContainsWebResults = async () => {
//     const currentConfig = await getCurrentConfig()
//     return currentConfig.text.includes('{web_results}')
// }

//retired
// export const compileConfig_primer_design_link = async (pimer_design_link: string) => {
//     const currentConfig = await getCurrentConfig()
//     //alert(" compileConfig_primer_design_link "+pimer_design_link);
//     const config = replaceVariables(currentConfig.text, {
//         '{web_results}': pimer_design_link,
//         '{current_date}': new Date().toLocaleDateString()
//     })
//     return config
// }
//retired
// export const compileConfig = async (results: SearchResult[] ) => {
//     const currentConfig = await getCurrentConfig()
//     const config = replaceVariables(currentConfig.text, {
//          '{web_results}': formatWebResults(results),
//          '{current_date}': new Date().toLocaleDateString()
//      })
//     console.log("in configManager: compileConfig "+config)
//     return config
// }
//retired
// export const pubMedCompileConfig = async (results: SearchResult[] , query: string ) => {
//     const currentConfig = await getDefaultPubMedConfig()
//     const config = replaceVariables(currentConfig.text, {
//          '{web_results}': formatWebResults(results),
//          '{query}': removeCommands(query),
//          '{current_date}': new Date().toLocaleDateString()
//      })
//     console.log("in configManager: compileConfig "+config)
//     return config
// }
// retired
// export const  templateConfig = async () => {
    
//     const currentConfig = await getCurrentTemplateConfig()

//     return currentConfig
// }
//retired
// const formatWebResults = (results: SearchResult[] | undefined) => {
//     if (!results) {
//         return ""
//     }

//     if (results.length === 0) {
//         return "No results found.\n"
//     }

//     let counter = 1
//     return results.reduce((acc, result): string => acc += `[${counter++}] "${result.body}"\nURL: ${result.url}\n\n`, "")
// }
//retired
// const replaceVariables = (config: string, variables: { [key: string]: string }) => {
//     let newConfig = config
//     for (const key in variables) {
//         try {
//             newConfig = newConfig.replaceAll(key, variables[key])
//         } catch (error) {
//             console.info("ChatbioGPT error --> API error: ", error)
//         }
//     }
//     return newConfig
// }

//retired
// export const getDefaultPubMedConfig = () => {
//     return {
//         name: 'Default config',
//         text: getTranslation(localizationKeys.defaultPrompt, 'en1') + (getLocaleLanguage() !== 'en1' ? `\nReply in ${getCurrentLanguageName()}` : ''),
//         uuid: 'default'
//     }
// }
// export const getTemplateConfig = () => {
//     return {
//         name: 'Template config',
//         text: getTranslation(localizationKeys.templatePrompt, 'en') + (getLocaleLanguage() !== 'en' ? `\nReply in ${getCurrentLanguageName()}` : ''),
//         uuid: 'template'
//     }
// }
// retired
// const getDefaultEnglishConfig = () => {
//     return { name: 'Default English', text: getTranslation(localizationKeys.defaultPrompt, 'en'), uuid: 'default_en' }
// }



// retired
// function addDefaultConfigs(configs: Config[]) {

//     if (getLocaleLanguage() !== 'en') {
//         addConfig(configs, getDefaultEnglishConfig())
//     }
//     addConfig(configs, getDefaultConfig())
//     return configs

//     function addConfig(configs: Config[], config: Config) {
//         const index = configs.findIndex((i: Config) => i.uuid === config.uuid)
//         if (index >= 0) {
//             configs[index] = config
//         } else {
//             configs.unshift(config)
//         }
//     }
// }


    // SEARCH_SPECIFIC_PRIMER: 'on',
    // SEARCHMODE:  0,
    // PRIMER_SPECIFICITY_DATABASE:  'refseq_mrna',
    // CUSTOMSEQFILE:  '',
    // EXCLUDE_XM:  '',
    // EXCLUDE_ENV:  '',
    // ORGANISM:  'Homo sapiens',
    // slctOrg:  '',
    // ENTREZ_QUERY:  '',
    // TOTAL_PRIMER_SPECIFICITY_MISMATCH:  1,
    // PRIMER_3END_SPECIFICITY_MISMATCH:  1,
    // MISMATCH_REGION_LENGTH:  5,
    // TOTAL_MISMATCH_IGNORE:  6,
    // MAX_TARGET_SIZE:  4000,
    // ALLOW_TRANSCRIPT_VARIANTS:  '',
    // NEWWIN:  '',　　   
    // SHOW_SVIEWER:  on,
    // HITSIZE:  50000,
    // EVALUE:  30000,
    // WORD_SIZE:  7,
    // MAX_CANDIDATE_PRIMER:  500,
    // NUM_TARGETS:  20,
    // NUM_TARGETS_WITH_PRIMERS:  1000,
    // MAX_TARGET_PER_TEMPLATE:  100,
    // PRODUCT_MIN_TM:  '',
    // PRODUCT_OPT_TM:  '',
    // PRODUCT_MAX_TM:  '',
    // PRIMER_MIN_SIZE:  15,
    // PRIMER_OPT_SIZE:  20,
    // PRIMER_MAX_SIZE:  25,
    // PRIMER_MIN_GC:  20.0,
    // PRIMER_MAX_GC:  80.0,
    // GC_CLAMP:  0,
    // POLYX:  5,
    // PRIMER_MAX_END_STABILITY:  9,
    // PRIMER_MAX_END_GC:  5,
    // TH_OLOGO_ALIGNMENT:  '',
    // TH_TEMPLATE_ALIGNMENT: '',
    // PRIMER_MAX_TEMPLATE_MISPRIMING_TH:  40.00,
    // PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING_TH:  70.00,
    // PRIMER_MAX_SELF_ANY_TH:  45.0,
    // PRIMER_MAX_SELF_END_TH:  35.0,
    // PRIMER_PAIR_MAX_COMPL_ANY_TH:  45.0,
    // PRIMER_PAIR_MAX_COMPL_END_TH:  35.0,
    // PRIMER_MAX_HAIRPIN_TH:  24.0,
    // PRIMER_MAX_TEMPLATE_MISPRIMING:  12.00,
    // PRIMER_PAIR_MAX_TEMPLATE_MISPRIMING:  24.00,
    // SELF_ANY:  8.00,
    // SELF_END:  3.00,
    // PRIMER_PAIR_MAX_COMPL_ANY:  8.00,
    // PRIMER_PAIR_MAX_COMPL_END:  3.00,
    // EXCLUDED_REGIONS:'',
    // OVERLAP:  '',
    // OVERLAP_5END:  7,
    // OVERLAP_3END:  4,
    // MONO_CATIONS:  50.0,
    // DIVA_CATIONS:  1.5,
    // CON_DNTPS:  0.6,
    // SALT_FORMULAR:  1,
    // TM_METHOD:  1,
    // CON_ANEAL_OLIGO :  50.0,
    // NO_SNP: '',
    // PRIMER_MISPRIMING_LIBRARY:  'AUTO',
    // LOW_COMPLEXITY_FILTER:  'on',
    // PICK_HYB_PROBE:  '',
    // PRIMER_INTERNAL_OLIGO_MIN_SIZE:  18,
    // PRIMER_INTERNAL_OLIGO_OPT_SIZE:  20,
    // PRIMER_INTERNAL_OLIGO_MAX_SIZE:  27,
    // PRIMER_INTERNAL_OLIGO_MIN_TM:  57.0,
    // PRIMER_INTERNAL_OLIGO_OPT_TM:  60.0,
    // PRIMER_INTERNAL_OLIGO_MAX_TM:  63.0,
    // PRIMER_INTERNAL_OLIGO_MIN_GC:  20.0,
    // PRIMER_INTERNAL_OLIGO_OPT_GC_PERCENT:  50,
    // PRIMER_INTERNAL_OLIGO_MAX_GC :  80.0,
    // NEWWIN:  'on',
    // SHOW_SVIEWER:  'on'