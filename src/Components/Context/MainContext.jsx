import { Children, createContext, useState } from "react"

export let GlobalContext = createContext();
export let MainContext = ({ children }) => {

    let [modal, openModal] = useState(false);

    let obj = { modal, openModal }
    return (

        <>
            <GlobalContext.Provider value={obj}>
                {children}
            </GlobalContext.Provider>
        </>
    )
}