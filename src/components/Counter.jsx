import { useState, useRef } from 'react'

function Counter({ heading  }) {


    const input = useRef()

    function submit(e){
        e.preventDefault()

        console.log(heading.current)

        heading.current.innerText = input.current.value

    }


    return <div>

    <form onSubmit={submit}>
        <input type="text" ref={input} onChange={() => {
            console.log(input.current.value, 'input from ref')
        }} />
        <input type="submit" />
    </form>

    </div>
}

export default Counter

