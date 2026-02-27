export let BreadCrumb = ({ value, value1, value2,value3 }) => {
    return (
        <>
            <nav className="container  border-b-2 border-gray-300 w-full p-2">
                <ol className="list-reset rounded flex bg-grey-light text-grey">
                    <li className="px-2">
                        <a href="#" className="no-underline text-indigo">
                            {value}
                        </a>
                    </li>
                    <li>/</li>
                    <li className="px-2">
                        <a href="#" className="no-underline text-indigo">
                            {value1}
                        </a>
                    </li>
                    <li>{value2 != '' ? value2 : ''}</li>

                    <li className="px-2">{value3}</li>
                </ol>
            </nav>

        </>
    )
}