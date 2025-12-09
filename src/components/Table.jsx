import { useState } from "react"
import { AiFillEdit } from "react-icons/ai";


function Table({tableData,setTableData,modalIsOpen,setIsOpen,editRecord}) {

 

    function deleteRecord(dataToDelete) {
        // dataToDelete = { id: 2, name: "Shiva", age: 32, address: "BNG" }
        const updatedData = tableData.filter((user)=>user.id !== dataToDelete.id)
        setTableData(updatedData)
    }

   



    return (
        <div>
            <div class="flex flex-col">
                <div class="-m-1.5 overflow-x-auto">
                    <div class="p-1.5 min-w-full inline-block align-middle">
                        <div class="overflow-hidden">
                            <table class="mindeleteRecord-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th scope="col" class="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Name</th>
                                        <th scope="col" class="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Age</th>
                                        <th scope="col" class="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Address</th>
                                        <th scope="col" class="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-200">
                                    {
                                        tableData.map((data) => {
                                            return <tr>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{data.name}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{data.age}</td>
                                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{data.address}</td>

                                                <td class="px-6 py-4 whitespace-nowrap text-end text-sm font-medium flex gap-3">
                                                    <button onClick={()=>deleteRecord(data)} type="button" class="inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent text-blue-600 hover:text-blue-800 focus:outline-hidden focus:text-blue-800 disabled:opacity-50 disabled:pointer-events-none">
                                                        Delete
                                                    </button>
                                                    <button onClick={()=>editRecord(data)}>
                                                        <AiFillEdit />
                                                    </button>
                                                </td>
                                            </tr>

                                        })
                                    }




                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Table