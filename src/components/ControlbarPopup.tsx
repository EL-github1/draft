import { h } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { icons } from '../tools/icons'
import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from '../tools/configManager'
import regionOptions from '../tools/regionOptions.json'
import Browser from 'webextension-polyfill'
import Dropdown from './dropdown'
import { getTranslation,  setLocaleLanguage } from '../tools/regionspecific'
import Footer from './footer'
import {onClean_Declare,onClean_Declare2, onPCR_Designer_Declare, onSubmit } from '../mainpanel'
import React from 'react';
import {getTextArea } from '../tools/elementFinder'
type DropdownItem = {
    target: {
        value: string
    }
}


const functionalOptions=[
    { "value": 1, "label": "Research Reporter" },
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
    //textarea: HTMLTextAreaElement | null
}



export const ControlbarPopup = () => {
    const [isSearchmode, setisSearchmode] = useState(false)
    const [webAccess, setWebAccess] = useState(1)
    const [numResults, setNumResults] = useState(3)
    const [timePeriod, setTimePeriod] = useState('')
    const [region, setRegion] = useState('wt-wt')
    const [language, setLanguage] = useState('en')
    const [education, setEducation] = useState('high school')
    const [uuid, setUUID] = useState<string>('default_uuid')
    const [configs, setConfigs] = useState(getDefaultConfigs())
    //const [isChecked, setIsChecked] = useState(false);
    useEffect(() => {
        getConfig().then((userConfig) => {
            setisSearchmode(false)
            setWebAccess(1)//userConfig.webAccess)
            setNumResults(userConfig.numWebResults)
            setTimePeriod(userConfig.timePeriod)
            setRegion(userConfig.region)
            setLanguage(userConfig.language)
            setEducation(userConfig.education)
            setUUID(userConfig.uuid)
            setLocaleLanguage(userConfig.language)
            //setIsChecked(userConfig.education_mode)
        })

    }, [])

    const handleTransfer = async () => {
        await onSubmit(); // Call the async function
    };

    const handleWebAccessChange = (e: DropdownItem) => {
        //updateConfig({ webAccess: 2 });
        
        const value = parseInt(e.target.value, 4) // then value needs to be larger than the length of list
        onClean_Declare2(value);
        setWebAccess(value);
        updateConfig({ webAccess: value });
        //onClean_Declare2(value);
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
        alert("yax");
        setLanguage(e.target.value)
        updateConfig({ language: e.target.value })
    }
    const handleEducationChange = (e: DropdownItem) => {
        setEducation(e.target.value)
        updateConfig({ education: e.target.value })
    }

    const handleEducationButtonClick = () => {


        console.log('controlbar: Education Demo Button clicked!');
        Browser.runtime.sendMessage("education_demo");
        chrome.runtime.sendMessage({ type: 'open_side_panel' });
    };
    const handleTextAreaClick= () => {

        //const textarea = document.getElementById('textarea-hit');
        let textArea = getTextArea();
        //alert("clean textarea")
        // Check if the textarea content starts with ">Instructions:"
        if (textArea?.value.startsWith("@Instructions:")) {
            textArea.value = ""; // Clear the content
        }
    }
    const handleToggle = () => {

        setisSearchmode(!isSearchmode);
        
        if(!isSearchmode)
        {
            updateConfig({ education_mode: true })
            alert("searching now");
            onPCR_Designer_Declare();  
            alert("done");
        }
        else{
            updateConfig({ education_mode: false })
            alert("sleeping now")
        }
    };
    const SleepLabel=(<label>Sleep Mode</label>)
    const SearchLabel=(<label class="text-sm mt-2">AIChatBio By EL</label>)
    const NavigatorLabel=(<label class="text-sm mt-2">Primer-BLAST Navigator</label>)
    const Education_Icon = (
        <svg height="40px" width="40px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 17.211 17.211" xml:space="preserve" fill="#000000" stroke="#000000" stroke-width="0.00017211"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path style="fill:#fcfcfc;" d="M14.148,7.781l-5.579,3.327L3.097,7.781l-0.455,2.841c0.002-0.004,0.006-0.007,0.011-0.013 c-0.065,0.109-0.102,0.222-0.102,0.337c0,1.003,4.418,4.094,5.821,4.094c1.404,0,6.323-3.091,6.323-4.094 c0-0.109-0.036-0.214-0.092-0.532L14.148,7.781z"></path> <path style="fill:#fcfcfc;" d="M17.211,4.873L8.635,2.17l-7.66,2.443C0.867,4.63,0.765,4.658,0.684,4.706l0,0l0,0 c-0.098,0.058-0.165,0.142-0.17,0.266C0.473,5.468,0,11.17,0,11.17l0.514,1.708l0.477-1.708L0.789,5.294l7.823,4.813L17.211,4.873 z M8.015,5.118H0.783l0.756-0.413h6.385C8.007,4.56,8.203,4.458,8.431,4.458c0.304,0,0.55,0.181,0.55,0.403 c0,0.223-0.246,0.404-0.55,0.404C8.261,5.267,8.115,5.207,8.015,5.118z"></path> </g> </g> </g></svg>

                      );
    const DNA_Icon = (
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M19 21C19 20.663 18.9818 20.3293 18.9463 20M5 3C5 3.33701 5.01817 3.67071 5.0537 4M5 21C5 16.8566 7.74671 13.2152 11.7307 12.077L12.2693 11.923C16.2533 10.7848 19 7.14339 19 3M15 4H5.0537M12.5 8H6.46206M9 20H18.9463M11.5 16H17.5379M18.9463 20C18.7899 18.5509 18.2974 17.187 17.5379 16M17.5379 16C16.3482 14.1405 14.5033 12.7152 12.2693 12.077L11.7307 11.923C9.49674 11.2848 7.65184 9.8595 6.46206 8M5.0537 4C5.21006 5.44909 5.70259 6.81301 6.46206 8" stroke="#fafafa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                                      );
    const SearchIcon = ( <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
        <g id="SVGRepo_iconCarrier">
            <path clip-rule="evenodd" d="M15.5162 16.236C15.8424 15.9807 16.3137 16.0382 16.569 16.3644L20.6177 21.5377C20.873 21.8639 20.8155 22.3353 20.4893 22.5906C20.1631 22.8459 19.6918 22.7884 19.4365 22.4622L15.3878 17.2888C15.1325 16.9626 15.19 16.4913 15.5162 16.236Z" fill="#ffffff" fill-rule="evenodd"></path>
            <path clip-rule="evenodd" d="M20.4472 10.7236C20.4472 15.5415 16.5415 19.4472 11.7236 19.4472C6.90568 19.4472 3 15.5415 3 10.7236C3 5.90568 6.90568 2 11.7236 2C16.5415 2 20.4472 5.90568 20.4472 10.7236Z" fill="#ffffff" fill-rule="evenodd"></path>
        </g>
    </svg>
    );
                  
    const SleepIcon = (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path clip-rule="evenodd" d="M15.5162 16.236C15.8424 15.9807 16.3137 16.0382 16.569 16.3644L20.6177 21.5377C20.873 21.8639 20.8155 22.3353 20.4893 22.5906C20.1631 22.8459 19.6918 22.7884 19.4365 22.4622L15.3878 17.2888C15.1325 16.9626 15.19 16.4913 15.5162 16.236Z" fill="#ffffff" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M20.4472 10.7236C20.4472 15.5415 16.5415 19.4472 11.7236 19.4472C6.90568 19.4472 3 15.5415 3 10.7236C3 5.90568 6.90568 2 11.7236 2C16.5415 2 20.4472 5.90568 20.4472 10.7236ZM9.07196 8.07196C9.36486 7.77906 9.83973 7.77906 10.1326 8.07196L11.7236 9.66291L13.3145 8.07196C13.6074 7.77907 14.0823 7.77907 14.3752 8.07196C14.6681 8.36486 14.6681 8.83973 14.3752 9.13263L12.7842 10.7236L14.3753 12.3146C14.6682 12.6075 14.6682 13.0824 14.3753 13.3753C14.0824 13.6681 13.6075 13.6681 13.3146 13.3753L11.7236 11.7842L10.1325 13.3753C9.83965 13.6682 9.36478 13.6682 9.07189 13.3753C8.77899 13.0824 8.77899 12.6075 9.07189 12.3146L10.6629 10.7236L9.07196 9.13262C8.77907 8.83972 8.77907 8.36485 9.07196 8.07196Z" fill="#ffffff" fill-rule="evenodd"></path></g></svg>
   
    );

 
const webAccessMenu =

<div className="cba-group cba-relative cba-flex">
<label> Role</label>
<button 
    
    title="Toggle Theme" 
    className="
        w-12 
        h-6 
        rounded-full 
        p-1 
        bg-gray-400 
        dark:bg-gray-600 
        relative 
        transition-colors 
        duration-500 
        ease-in
        focus:outline-none 
        focus:ring-2 
        focus:ring-blue-700 
        dark:focus:ring-blue-600 
        focus:border-transparent
      ">
      <div id="toggle"
        className="
            rounded-full 
            w-4 
            h-4 
            bg-blue-600 
            dark:bg-blue-500 
            relative 
            ml-0 
            dark:ml-6 
            pointer-events-none 
            transition-all 
            duration-300 
            ease-out
        ">
      </div>
</button>
  <Dropdown 
           id="role"
           value={webAccess}
           onChange={handleWebAccessChange}
           options={functionalOptions} />

  
  

</div>

//<button id="education_demo" onClick={handleEducationButtonClick}>Education Model</button>

return (
    
    <div class="flex w-full flex-col gap-1.5 rounded-[26px] p-1.5 transition-colors bg-[#f4f4f4] dark:bg-token-main-surface-secondary">
       <div class="flex items-end gap-1.5 md:gap-2 w-full">

           <textarea id="textarea-hit" onClick={handleTextAreaClick} class="w-full flex-1 p-2 text-lg resize-none">@Instructions: Enter ONLY Keywords or Concepts (e.g Click chemistry), as what you typed in will be included in the PubMed search box</textarea>
           <div class="placeholder" id="placeholderText"></div>
           <button id="hit" onClick={handleTransfer} class="mb-1 me-1 flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:opacity-70 focus-visible:outline-none focus-visible:outline-black disabled:text-[#f4f4f4] disabled:hover:opacity-100 dark:bg-white dark:text-black dark:focus-visible:outline-white disabled:dark:bg-token-text-quaternary dark:disabled:text-token-main-surface-secondary disabled:bg-[#D7D7D7]">Hit</button>

       </div>   
      <div >
        <div >
            <div class="flex justify-between items-center">
            <div>{isSearchmode ? SleepLabel : SearchLabel}</div>    <div>{NavigatorLabel}</div>
            </div>

            <div className="w-full scrollbar-hidden flex items-center justify-between space-x-2" style={{ marginBottom: 0 }}>
                <div className="cba-group cba-relative cba-flex items-center justify-between space-x-2 w-auto scrollbar-hidden" style={{ marginBottom: 0 }}>
                    

   
                    <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center">
                            <input
                                type="checkbox"
                                id="switch-toggle"
                                className="peer sr-only"
                                title="Theme toggle"
                                checked={isSearchmode}
                                onChange={handleToggle}
                            />

                        </label>
                    </div>



                    <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center cba-font-bold cba-text-dark-brown text-sm mr-2">Role</label>
                    <Dropdown
                        id="ai_role"
                        value={webAccess}
                        onChange={handleWebAccessChange}
                        options={functionalOptions}
                        className="small-dropdown mr-2"
                    />
                    <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center cba-font-bold cba-text-dark-brown cba-text-sm cba-mr-2">Easy Level</label>
                    <Dropdown
                        value={education}
                        onChange={handleEducationChange}
                        options={educationOptions}
                        className="small-dropdown mr-2"
                    />
                    <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center cba-font-bold cba-text-dark-brown text-sm mr-2">Language</label>
                    <Dropdown
                        value={language}
                        onChange={handleLanguageChange}
                        options={languageOptions}
                        className="small-dropdown mr-2"
                    />
                   <label className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center mr-2">
                        <input
                            type="button"
                            id="switch-education"
                            className="peer sr-only"
                            title="Theme toggle"
                            onClick={handleEducationButtonClick}
                        />
                        <div className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center peer h-8 w-8 rounded-full transition duration-500 transform bg-yellow-500 -translate-x-1 p-0.5 text-white peer-checked:bg-gray-700 peer-checked:translate-x-full">
                            {DNA_Icon}
                        </div>
                    </label>
                    
                </div>
            </div>

        </div>
        

    </div>
    

  );
}

export default ControlbarPopup;

//<div className="cba-relative cba-inline-flex cba-cursor-pointer cba-items-center peer h-8 w-8 rounded-full transition duration-500 transform bg-yellow-500 -translate-x-1 p-0.5 text-white peer-checked:bg-gray-700 peer-checked:translate-x-full">
//{isSearchmode ? SleepIcon : SearchIcon}
//</div>