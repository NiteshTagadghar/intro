import { useState } from "react"

function TodoList(){

    const [inputValue,setInputValue] = useState('') //a
    const [taskItems,setTaskItems]= useState(['task 1','task 2','task 3'])




    // On submit of form
    function formSubmit(e){
        e.preventDefault()

        // Create a new array with spread so that react understands new array is created
        const allTasks = [...taskItems]

        // Add new task from inputVAlue
        allTasks.push(inputValue)

        // Update task items
        setTaskItems(allTasks)

        // Clear input value 
        setInputValue("")

    }



    // "acbjc"
    function inputValueValidation (inputText){
        console.log(inputValue)
        const alphabets = "abcdefghijklmnopqrstuvwxyz"

        inputText = inputText.toLowerCase()

        if(!alphabets.includes(inputText[inputText.length-1])){
            console.log("invalid")
            return 
        }

        console.log("valid")
        setInputValue(inputText)


    }


    return <>
        <form onSubmit={formSubmit}>
            <input type="text" value={inputValue}  onChange={(e)=>inputValueValidation(e.target.value)} />
            <input type="submit" value="Add" />
        </form>
        <ul>

            {taskItems.map((task,index)=>{
                return <li key={`${index}-${task}`}>{task}</li>
            })}
            {/* <li>{taskItems[0]}</li>
            <li>{taskItems[1]}</li>
            <li>{taskItems[2]}</li> */}
            
        </ul>

        {/* <p>{inputValue}</p> */}
    </>
}

export default TodoList