import { h } from 'preact'
import { useState, useEffect, useRef, useLayoutEffect } from 'preact/hooks'
import { getTranslation, localizationKeys } from 'src/util/regionspecific'
import { deleteConfig, getDefaultConfig, getSavedConfigs, Config, saveConfig } from 'src/util/ConfigManager'


const ConfigEditor = (
    props: {
        language: string
    }
) => {
    const [savedConfigs, setSavedConfigs] = useState<Config[]>([])
    const [config, setConfig] = useState<Config>(getDefaultConfig())
    const [deleteBtnText, setDeleteBtnText] = useState("delete")
    const [showErrors, setShowErrors] = useState(false)
    const [nameError, setNameError] = useState(false)


    useLayoutEffect(() => {
        updateSavedConfigs()
    }, [])

    const updateSavedConfigs = async () => {
        const configs = await getSavedConfigs()
        setSavedConfigs(configs)
        if (config.uuid === 'default') {
            setConfig(configs[0])
        }
    }

    useEffect(() => {
        updateSavedConfigs()
    }, [props.language])


    async function updateList() {
        getSavedConfigs().then(sp => {
            setSavedConfigs(sp)
        })
    }

    const handleSelect = (config: Config) => {
        setShowErrors(false)
        setConfig(config)
        setDeleteBtnText("delete")
    }


    const handleAdd = () => {
        setShowErrors(false)
        setConfig({ ...config, name: '' })
        setConfig({ ...config, text: '' })

        setDeleteBtnText("delete")
        if (nameInputRef.current) {
            nameInputRef.current.focus()
        }
    }

    const handleSave = async () => {
        setShowErrors(true)
        // if (nameError || textError || webResultsError || queryError) {
        //     return
        // }

        await saveConfig(config)
        await updateList()
    }

    const handleDeleteBtnClick = () => {
        if (deleteBtnText === "delete") {
            setDeleteBtnText("check")
        } else {
            handleDelete()
        }
    }

    const handleDelete = async () => {
        await deleteConfig(config)
        updateList()
        handleAdd()
    }


    const nameInputRef = useRef<HTMLInputElement>(null)
    const textareaRef = useRef<HTMLTextAreaElement>(null)


   
    const handleInputChange = (e:any , key:any) => {
        const { value } = e.target;
        setConfig((prevConfig) => ({ ...prevConfig, [key]: value }));
      };
      const handleDuoChangey = (e: Event) => {
        const text = (e.target as HTMLInputElement).value
            //setTextError(false)
            setConfig({ ...config, text })
      }
    

    const ConfigList = (
        <div>
            <button
                type={"button"}
                className="wcg-btn-primary wcg-btn wcg-w-full wcg-text-base"
                onClick={handleAdd}>
                <span class="material-symbols-outlined wcg-mr-2">
                    add_circle
                </span>
                {getTranslation(localizationKeys.buttons.newConfig)}
            </button>
            <ul className="wcg-scroll-y wcg-menu wcg-mt-4 wcg-flex wcg-max-h-96 wcg-scroll-m-0 wcg-flex-col
                    wcg-flex-nowrap wcg-overflow-auto wcg-border-2
                    wcg-border-solid wcg-border-white/20 wcg-p-0">
                {savedConfigs.map((savedconfig: Config) => (
                    <li
                        key={savedconfig.uuid}
                        onClick={() => handleSelect(savedconfig)}
                    >
                        
                        <a className={`wcg-text-base ${savedconfig.uuid === config.uuid ? 'wcg-active' : ''}`}>
                            📝 {savedconfig.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )

    const nameInput = (
        <input
            ref={nameInputRef}
            className={`wcg-input-bordered wcg-input wcg-flex-1
                        ${showErrors && nameError ? "wcg-input-error" : ""}`
            }
            placeholder={getTranslation(localizationKeys.placeholders.namePlaceholder)}
            value={config.name}
            onInput={(e: Event) => {
                setNameError(false)
                setConfig({ ...config, name: (e.target as HTMLInputElement).value })
            }}
            disabled={config.uuid === 'default' || config.uuid === 'default_en'}
        />
    )

    const btnDelete = (
        <button
            type={"button"}
            className={`wcg-btn wcg-text-base
                    ${deleteBtnText === "check" ? "wcg-btn-error" : "wcg-btn-primary"}
                    ${config.uuid === 'default' || config.uuid === 'default_en' ? "wcg-hidden" : ""}`}
            onClick={handleDeleteBtnClick}
        >
            <span class="material-symbols-outlined">
                {deleteBtnText}
            </span>
        </button>
    )

const configInputRefs = Array.from({ length: 36 }, () => useRef<HTMLInputElement>(null));

const inputs = Object.entries(localizationKeys.configEntries).map(([key, value], i) => (
    <div key={i} className="wcg-input-container" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
      <div className="wcg-column">
        <label htmlFor={`input-${i}`} className="wcg-input-label">
          {key}
        </label>
      </div>
      <div className="wcg-column">
        <input
          key={i}
          className={`wcg-input-bordered wcg-input wcg-flex-1
            ${showErrors && nameError ? "wcg-input-error" : ""}
            wcg-mt-2 wcg-h-10 wcg-resize-none wcg-text-base`}
          value={config[key]|| ''}
          onInput={(e) => handleInputChange(e, key)}
          title="Input text"
        />
      </div>
    </div>
  ));
  
    return (
        <div className="wcg-rounded-box wcg-flex wcg-min-h-[32rem] wcg-w-4/5 wcg-flex-col wcg-gap-4 wcg-border wcg-py-6">
            
            <h1 className="wcg-m-0 wcg-p-2 wcg-text-2xl">Config Editor</h1>
            <div className="wcg-flex wcg-flex-row wcg-gap-4">
                <div className="wcg-w-1/5">
                    {ConfigList}
                </div>

                <div className="wcg-flex wcg-w-4/5 wcg-flex-col">
                    <div className="wcg-flex wcg-flex-row wcg-items-center wcg-gap-2">
                        {nameInput}
                        {btnDelete}
                    </div>
                    {inputs}
                </div>
                <button
                type={"button"}
                className="wcg-btn-primary wcg-btn wcg-text-base"
                onClick={handleSave}
            >
                {getTranslation(localizationKeys.buttons.save)}
            </button>
            </div >
        </div >
    )
}

export default ConfigEditor
