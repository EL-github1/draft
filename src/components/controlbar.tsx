import { h } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { icons } from '../tools/icons'
import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from '../tools/configManager'
import regionOptions from '../tools/regionOptions.json'
import Browser from 'webextension-polyfill'
import Dropdown from './dropdown'
import { getTranslation, localizationKeys, setLocaleLanguage } from '../tools/regionspecific'
import Footer from './footer'
import {onPCR_Designer_Declare,onPCR_Designer_Declare_Education } from '../content-scripts/mainUI'
import React from 'react';
type DropdownItem = {
    target: {
        value: string
    }
}


const functionalOptions=[
    { "value": 1, "label": "PubMed Reporter" },
    { "value": 2, "label": "PCR Designer" },
    { "value": 3, "label": "Genome Curator" }
]

const numResultsOptions = Array.from({ length: 10 }, (_, i) => i + 1).map((num) => ({
    value: num,
    label: `${num} result${num === 1 ? '' : 's'}`
}))

numResultsOptions.push({
    value: 100,
    label: 'Max results'
})

const educationOptions=[
    { "value": 'elementary', "label": "Elementary School" },
    { "value": 'middle school', "label": "Middle School" },
    { "value": 'high school', "label": "High School" },
    { "value": 'college', "label": "College" },
    { "value": 'gradaute school', "label": "Gradaute school" }
]

const languageOptions=[

    { "value": 'auto',"label": "Auto"},
    { "value": 'en',"label": "English"},
    { "value": 'de',"label": "Deutsch"},
    { "value": 'es',"label": "Español"},
    { "value": 'fa',"label": "Persian (فارسی)"},
    { "value": 'fr',"label": "Français"},
    { "value": 'in',"label": "Indonesia"},
    { "value": 'it',"label": "Italiano"},
    { "value": 'ja',"label": "日本語"},
    { "value": 'ko',"label": "한국어"},
    { "value": 'pl',"label": "Polski"},
    { "value": 'pt',"label": "Português"},
    { "value": 'ru',"label": "Русский"},
    { "value": 'zh',"label": "中文"},
    { "value": "zh-TW","label":"中文（臺灣）"},
    { "value": 'he',"label": "עברית"},
    { "value": 'bg',"label":"Български" }
]
interface ControlProps {
    textarea: HTMLTextAreaElement | null
}


const Controlbar = ({ textarea }: ControlProps) => {
    const [webAccess, setWebAccess] = useState(1)
    const [numResults, setNumResults] = useState(3)
    const [timePeriod, setTimePeriod] = useState('')
    const [region, setRegion] = useState('wt-wt')
    const [language, setLanguage] = useState('en')
    const [education, setEducation] = useState('high school')
    const [uuid, setUUID] = useState<string>('default_uuid')
    const [configs, setConfigs] = useState(getDefaultConfigs())
    const [isChecked, setIsChecked] = useState(false);
    useEffect(() => {
        getConfig().then((userConfig) => {
            setWebAccess(userConfig.webAccess)
            setNumResults(userConfig.numWebResults)
            setTimePeriod(userConfig.timePeriod)
            setRegion(userConfig.region)
            setLanguage(userConfig.language)
            setEducation(userConfig.education)
            setUUID(userConfig.uuid)
            setLocaleLanguage(userConfig.language)
            setIsChecked(userConfig.education_mode)
        })

    }, [])

    
    const handleWebAccessChange = (e: DropdownItem) => {

        const value = parseInt(e.target.value, 4) // then value needs to be larger than the length of list
        setWebAccess(value)
        updateConfig({ webAccess: value })
        if(value ==2)
        {
            onPCR_Designer_Declare();  
        }
        
    }




    // const handleNumResultsChange = (e: DropdownItem) => {
    //     const value = parseInt(e.target.value, 10)
    //     setNumResults(value)
    //     updateConfig({ numWebResults: value })
    // }

    const handleRegionChange = (e: DropdownItem) => {
        setRegion(e.target.value)
        updateConfig({ region: e.target.value })
    }
    const handleLanguageChange = (e: DropdownItem) => {
        setLanguage(e.target.value)
        updateConfig({ language: e.target.value })
    }
    const handleEducationChange = (e: DropdownItem) => {
        setEducation(e.target.value)
        updateConfig({ education: e.target.value })
    }

    const handleEducationButtonClick2 = () => {

        console.log('controlbar: Education Demo Button 2clicked!');
        Browser.runtime.sendMessage({ type: 'test' , message : 'execise'});

    };
    const handleEducationButtonClick = () => {
        onPCR_Designer_Declare_Education();
        console.log('controlbar: Education Demo Button clicked!');
        Browser.runtime.sendMessage("education_demo");
        chrome.runtime.sendMessage({ type: 'open_side_panel' });
    };
    const handleToggle = () => {

        setIsChecked(!isChecked);
        if(!isChecked)
        {
            updateConfig({ education_mode: true })
            //onPCR_Designer_Declare_Education();
            handleEducationButtonClick();
            updateConfig({ education_mode: true })
        }
        else{
            updateConfig({ education_mode: false })
        }



    };

const webAccessMenu =
<div class="cba-group cba-relative cba-flex">
<label> Role</label>
  <label class="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center">
  <Dropdown
           value={webAccess}
           onChange={handleWebAccessChange}
           options={functionalOptions} />
  </label>
</div>

//<button id="education_demo" onClick={handleEducationButtonClick}>Education Model</button>

    return(
<div className="cba-group cba-relative cba-flex">
    <div className="cba-flex cba-gap-0 w-[10px]">
        <div className="cba-toolbar cba-flex cba-items-center cba-gap-2 cba-rounded-md">
           
            <div>
                <h5 style={{  marginTop: '0', marginBottom: '0' }}>AIChatBio By EL</h5>
            </div>
            <div className="cba-scrollbar-hidden cba-flex cba-items-center cba-justify-between cba-gap-2 cba-overflow-x-scroll lg:cba-overflow-x-hidden">
                <div className="cba-group cba-relative cba-flex" style={{ marginBottom: '0' }}>
                
                
                
                <label className="switch">
                    <input type="checkbox" checked={isChecked} onChange={handleToggle} />
                    <span className="slider"></span>
                </label>
                
                
                <button id="education_demo" onClick={handleEducationButtonClick2}>Education Model</button>
                <script src="script.js" type="module"></script>
                    <label style={{ marginBottom: '0' }}>Role</label>
                    <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center" style={{ marginBottom: '0' }}>
                        <Dropdown
                            value={webAccess}
                            onChange={handleWebAccessChange}
                            options={functionalOptions}
                        />
                    </label>
                
                <label style={{ marginBottom: '0' }}>Easy Level</label>
                <Dropdown
                    value={education}
                    onChange={handleEducationChange}
                    options={educationOptions}
                />
                <label style={{ marginBottom: '0' }}>Language</label>
                <Dropdown
                    value={language}
                    onChange={handleLanguageChange}
                    options={languageOptions}
                />
                </div>
            </div>
        </div>
    </div>
</div>


    )}



export default Controlbar