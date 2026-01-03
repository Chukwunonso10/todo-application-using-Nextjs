"use client"

import { FormEventHandler, useState } from "react";
import { todoProp } from "../page"
import { FaEdit, FaTrash } from "react-icons/fa";
import Modal from "./modal"
import { useRouter } from "next/navigation";
import { Deletetodos, editTodos } from "@/api";



export default function Task({todo}: {todo: todoProp}) {
    const [editModal, setEditModal ] = useState<boolean>(false)
    const [deleteModal, setDeleteModal] = useState<boolean>(false)

    const [taskToEdit, setTaskToEdit] = useState<string>(todo.text)

    const router = useRouter()

    const handleEdit: FormEventHandler<HTMLFormElement> =async  (e)=>{
        e.preventDefault();
        await editTodos({
        id: todo.id,
        text: taskToEdit
       })
        setTaskToEdit("")
        setEditModal(false)
        router.refresh()

    }

    const handleDelete = async (id: string)=>{
        await Deletetodos(id)
        setDeleteModal(false)
        router.refresh()
    }
 
    return (
        <>
            <tr key={todo.id} >
                <th ></th>

                <td className="w-full">{todo.text}</td>
                <td onClick={()=>setEditModal(true)} className="w-full"><FaEdit size={25} className="text-blue-500 cursor-pointer "/></td>
                <td onClick={()=>setDeleteModal(true)} className="w-full"><FaTrash size={25} className="text-red-500 cursor-pointer"/></td>
            </tr>
            <Modal  ModalOpen={editModal} setModalOpen={setEditModal}>
                <h3 className="font-bold text-lg text-center mb-8">Edit Task</h3>
                <form onSubmit={handleEdit} className="flex">
                <input type="text"
                placeholder="Edit here" 
                className="input w-full"
                value={taskToEdit} 
                onChange={e => setTaskToEdit(e.target.value)}/>
                <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </Modal>

            <Modal  ModalOpen={deleteModal} setModalOpen={setDeleteModal}>
                <h3 className="font-bold text-lg text-center mb-8">Are you sure you want to Delete this Task?</h3>
                <div className="modal-action">
                <button className="btn btn-primary" onClick={()=>handleDelete(todo.id)} >Yes</button>
                </div>
            </Modal>
        </>

        
    )
}