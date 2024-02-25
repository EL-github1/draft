import { h, render } from "preact"
import { getTranslation, localizationKeys, setLocaleLanguage } from "../tools/regionspecific"
import { useLayoutEffect, useState } from "preact/hooks"
import ConfigEditor from "../components/ConfigEditor"
import NavBar from "../components/navBar"
import { getConfig, updateConfig } from "../tools/ConfigManager"
import "../style/base.css"
import OptionsEditor from "../components/optionsEditor"


const Footer = () => (
    <div className="cba-flex cba-flex-col cba-items-center cba-p-4" >
        <p style={{ whiteSpace: "pre-line" }} className="cba-m-0 cba-p-1 cba-text-center cba-text-lg">
            {getTranslation(localizationKeys.UI.supportMe)}
        </p>
        <div className="cba-flex cba-flex-row cba-items-center cba-gap-4">
            <a className="cba-p-4" href="https://chrome.google.com/webstore/detail/ai-chat-bio/" target="_blank" rel="noopener noreferrer">
                <img src="../leave_review.png" alt="Review on Chrome Web Store" className="cba-h-[4.25em] cba-rounded-lg" />
            </a>
        </div>
    </div>
)

// const SocialCard = ({ icon, text, url }: { icon: JSX.Element, text: string, url: string }) => (
//     <a href={url} target="_blank" rel="noopener noreferrer">
//         <div className="cba-btn-ghost cba-btn cba-flex cba-h-28 cba-w-36 cba-flex-col cba-rounded-xl cba-p-2">
//             {icon}
//             <p className="cba-p-2 cba-normal-case cba-text-current cba-no-underline">{text}</p>
//         </div>
//     </a>
// )


export default function OptionsPage() {

    const [language, setLanguage] = useState<string | null>(null)


    useLayoutEffect(() => {
        getConfig().then(config => {
            setLanguage(config.language)
            setLocaleLanguage(config.language)
            console.log("options.tsx in useLayoutEffect")
        })
    }, [])

    const onLanguageChange = (language: string) => {
        setLanguage(language)
        updateConfig({ language })
        setLocaleLanguage(language)
        console.log("options.tsx in onLanguageChange")
    }
  
    if (!language) {
        console.log("options.tsx in "+language)
        return <div />
    }

    return (
        <div className="cba-flex cba-w-5/6 cba-flex-col cba-items-center">

            <NavBar
                language={language}
                onLanguageChange={onLanguageChange}
            />
            <div className="cba-flex cba-w-full cba-flex-col cba-items-center cba-gap-4 md:cba-w-6/6">

            <ConfigEditor
                    language={language}
                />

                <div className="cba-divider cba-m-0 cba-w-4/5 cba-self-center" />

                <OptionsEditor />

                <div className="cba-divider cba-m-0 cba-w-4/5 cba-self-center" />

                <div className="cba-flex cba-flex-col cba-items-center cba-self-center">
                    {/* <div className="cba-flex cba-flex-row cba-gap-4">
                        <SocialCard icon={icons.twitter} text={getTranslation(localizationKeys.socialButtonTips.twitter)} url="https://twitter.com/hahahahohohe" />
                        <SocialCard icon={icons.discord} text={getTranslation(localizationKeys.socialButtonTips.discord)} url="https://discord.gg/hjvAtVNtHa" />
                        <SocialCard icon={icons.github} text={getTranslation(localizationKeys.socialButtonTips.github)} url="https://github.com/qunash/chatgpt-advanced" />
                    </div> */}
                    <Footer />
                </div>
            </div>

        </div >
    )
}


render(<OptionsPage />, document.getElementById("options") as Element)
