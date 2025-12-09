import React, { useState } from 'react'
import Modal from 'react-modal';
import { FaCirclePlus } from "react-icons/fa6";
import { IoCloseCircle } from "react-icons/io5";




function PopUp({tableData,setTableData,modalIsOpen,setIsOpen,name,setName,age,setAge,address,setAddress,isPopUpOpenedForEdit}) {

    const customStyles = {
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
        },
    };




    function openModal() {
        setIsOpen(true);
    }

    function afterOpenModal() {
        // references are now sync'd and can be accessed.
        // subtitle.style.color = '#f00';
    }

    function closeModal() {
        setIsOpen(false);
    }


    function submit(e){
        e.preventDefault()


        const newUser = {
            id:Math.floor(Math.random()),
            name : name,
            age:age,
            address 
        }

        // Step 1 : Close modal
        setIsOpen(false)

        // If opened for edit, edit the existing record
        if(isPopUpOpenedForEdit){
            const allRecords = [...tableData]

            

        }
        // Else  create new record
        else{

            // Step 2 : Add new User to table
            const copyOfTableData = [...tableData]
            copyOfTableData.push(newUser)
    
    
           setTableData(copyOfTableData)
        }



        console.log(newUser,'new user added')
    }


    console.log(isPopUpOpenedForEdit,'is pop up opened for edit')
  
    return (
        <div>

            <div>
                <button onClick={openModal}> 
                    <FaCirclePlus />
                </button>
                <Modal
                    isOpen={modalIsOpen}
                    onAfterOpen={afterOpenModal}
                    onRequestClose={closeModal}
                    style={customStyles}
                >
                    <button onClick={closeModal}>
                        <IoCloseCircle  size={50}/>
                    </button>

                    <form onSubmit={submit} >
                        <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='Name'  className="bg-neutral-secondary-medium border border-default-medium text-fg-disabled text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"  />

                        <input onChange={(e)=>setAge(e.target.value)} value={age} type="text" placeholder='age'  className="bg-neutral-secondary-medium border border-default-medium text-fg-disabled text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"  />

                        <input onChange={(e)=>setAddress(e.target.value)} value={address} type="text" placeholder='address'  className="bg-neutral-secondary-medium border border-default-medium text-fg-disabled text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"  />

                        <input type="submit" value={isPopUpOpenedForEdit ? "Edit" : "Submit"} className='bg-green-400 w-full cursor-pointer' />
                    </form>
                </Modal>
            </div>

        </div>
    )
}

export default PopUp