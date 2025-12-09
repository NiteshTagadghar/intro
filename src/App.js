import { useRef, useState } from "react";
import Counter from "./components/Counter";
import SearchInfo from "./components/SearchInfo";
import TodoList from "./components/TodoList";
import Table from "./components/Table";
import PopUp from "./components/PopUp";


function App() {

  const [tableData, setTableData] = useState(
    [
      { id: 1, name: "Nitesh", age: 9, address: "HYD" },
      { id: 2, name: "Shiva", age: 32, address: "BNG" },
      { id: 3, name: "Kushal", age: 12, address: "HYD" }
    ]
  )
  const [modalIsOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [address, setAddress] = useState("")
  const [isPopUpOpenedForEdit,setIsPopUpOpenedForEdit] = useState(false)
  const heading = useRef()

  // Edit record
  function editRecord(data) {

    console.log(data,'data of selected record')

    // Step 1 : Open pop up
    setIsOpen(true)


    // Step 2 : Update name, age and address state

    setName(data.name)
    setAge(data.age)
    setAddress(data.address)

    // Change status of pop up opened for edit to true
    setIsPopUpOpenedForEdit(true)




  }


  function editRecord(){
    
  }



  return (
    <div>
      <h1 ref={heading}></h1>


      {/* <Counter heading={heading} /> */}

      <div className="flex">
        <Table tableData={tableData} setTableData={setTableData} modalIsOpen={modalIsOpen} setIsOpen={setIsOpen} editRecord={editRecord}  />
        <PopUp
          tableData={tableData}
          setTableData={setTableData}
          modalIsOpen={modalIsOpen}
          setIsOpen={setIsOpen}
          name={name}
          setName={setName}
          age={age}
          setAge={setAge}
          address={address}
          setAddress={setAddress}
          isPopUpOpenedForEdit={isPopUpOpenedForEdit}
        />

      </div>


    </div>

  );
}



export default App;
