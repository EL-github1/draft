import { h } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { icons } from 'src/tools/icons'
import { Config, getConfig, updateConfig,getSavedConfigs, getDefaultConfigs } from 'src/tools/configManager'
import timePeriodOptions from 'src/tools/timePeriodOptions.json'
import regionOptions from 'src/tools/regionOptions.json'
import Browser from 'webextension-polyfill'
import Dropdown from './dropdown'
import { getTranslation, localizationKeys, setLocaleLanguage } from 'src/tools/regionspecific'
import Footer from './footer'
//import {onDesigner_Declare} from 'src/content-scripts/mainUI'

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

interface ControlProps {
    textarea: HTMLTextAreaElement | null
}


const Controlbar = ({ textarea }: ControlProps) => {
    const [webAccess, setWebAccess] = useState(1)
    const [numResults, setNumResults] = useState(3)
    const [timePeriod, setTimePeriod] = useState('')
    const [region, setRegion] = useState('wt-wt')
    const [education, setEducation] = useState('high school')
    const [uuid, setUUID] = useState<string>('default_uuid')
    const [configs, setConfigs] = useState(getDefaultConfigs())
      
    useEffect(() => {
        getConfig().then((userConfig) => {
            setWebAccess(userConfig.webAccess)
            setNumResults(userConfig.numWebResults)
            setTimePeriod(userConfig.timePeriod)
            setRegion(userConfig.region)
            setEducation(userConfig.education)
            setUUID(userConfig.uuid)
            setLocaleLanguage(userConfig.language)
        })

    }, [])

    const handleConfigClick = () => updateConfigs()

    const updateConfigs = () => {
        getSavedConfigs().then((savedConfigs) => {
            setConfigs(savedConfigs)
        })
    }

    const handleWebAccessToggle = () => {

        //onDesigner_Declare();

    }
    const handleWebAccessChange = (e: DropdownItem) => {
        //Browser.runtime.sendMessage("change-web-access")
        //alert("handleWebAccessChange in control bar "+e.target.value)

        const value = parseInt(e.target.value, 4) // then value needs to be larger than the length of list
        setWebAccess(value)
        updateConfig({ webAccess: value })
        if(value ==2)
        {
            //onDesigner_Declare();  
        }
        
    }
    // const handleNumResultsChange = (e: DropdownItem) => {
    //     const value = parseInt(e.target.value, 10)
    //     setNumResults(value)
    //     updateConfig({ numWebResults: value })
    // }

    // const handleTimePeriodChange = (e: DropdownItem) => {
    //     setTimePeriod(e.target.value)
    //     updateConfig({ timePeriod: e.target.value })
    // }

    const handleRegionChange = (e: DropdownItem) => {
        setRegion(e.target.value)
        updateConfig({ region: e.target.value })
    }
    const handleEducationChange = (e: DropdownItem) => {
        setEducation(e.target.value)
        updateConfig({ education: e.target.value })
    }
    const handleConfigChange = (e: DropdownItem) => {

        const uuid = e.target.value
 
        if (uuid === 'wcg-new-config') {
            Browser.runtime.sendMessage("show_options")
            e.target.value = uuid
            return
        }

        setUUID(uuid)
        
        updateConfig({ uuid: uuid })
    }


const webAccessMenu =
<div class="wcg-group wcg-relative wcg-flex">
<label> Role</label>
  <label class="wcg-relative wcg-inline-flex wcg-cursor-pointer wcg-items-center">
  <Dropdown
           value={webAccess}
           onChange={handleWebAccessChange}
           options={functionalOptions} />
  </label>
</div>




    return (
        <div className="wcg-flex wcg-flex-col wcg-gap-0">
            <div className="wcg-toolbar wcg-flex wcg-items-center wcg-gap-2 wcg-rounded-md wcg-px-1">
                <div className="wcg-btn-xs wcg-btn focus:wcg-ring-2 focus:wcg-ring-white"
                    tabIndex={0}
                    onClick={() => Browser.runtime.sendMessage("show_options")}
                >
                    {icons.tune}
                </div>

                <div class="wcg-scrollbar-hidden wcg-flex wcg-items-center wcg-justify-between wcg-gap-2 wcg-overflow-x-scroll wcg-px-1 lg:wcg-overflow-x-hidden">
                {webAccessMenu}
                    <label> Easy Level</label>
                    <Dropdown
                        value={education}
                        onChange={handleEducationChange}
                        options={educationOptions} />
                    <label> Configuration</label>
                    <label> Location</label>
                    <Dropdown
                        value={region}
                        onChange={handleRegionChange}
                        options={regionOptions} />
                    <label> Configuration</label>
                    <Dropdown
                        value={uuid}
                        onChange={handleConfigChange}
                        options={
                            configs.map((config) => ({ value: config.uuid ?? 'undefined', label: config.name || 'DefaultLabel' }))
                                .concat({ value: 'wcg-new-config', label: `+ ${getTranslation(localizationKeys.buttons.newConfig)}` })
                        }
                        onClick={handleConfigClick}
                    />
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Controlbar