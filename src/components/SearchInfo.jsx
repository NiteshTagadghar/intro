import { useState } from "react"

function SearchInfo(props) {


    console.log(props,'props in SearchInfo')

    const [heading,setHeading] = useState('W3 Schools')
    const [updatedHeading,setUpdatedHeading] = useState('') // abc

    // Submit function
    function formSubmit(e){
        e.preventDefault()
        setHeading(updatedHeading)
    }

    // Update state on change in input
    function getInputValue (e){
        console.log(e.target.value,'input value')
        setUpdatedHeading(e.target.value)
    }

    return <div>

        <div>
            <form onSubmit={formSubmit} >
                <input type="text" onChange={getInputValue} />
                <button type="submit">Change heading </button>

            </form>
        </div>

        <h1>{heading}</h1>
        <a href="https://www.w3schools.com/react/react_components.asp">https://www.w3schools.com/react/react_components.asp</a>


            <h2>{props.fristHeading}</h2>
            <h3>{props.secondHeading}</h3>


        {/* <h2>React Components</h2>
        <p>Components are independent and reusable bits of code. They serve the same purpose as JavaScript functions, but work in isolation and return HTML.
        </p> */}
    </div>
}

export default SearchInfo