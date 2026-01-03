"use client"

import { AiOutlinePlus } from "react-icons/ai";
import Modal from "./modal";
import { FormEventHandler, useState } from "react";
import { addTodos } from "@/api";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";



export default function AddTask() {
    const [ModalOpen, setModalOpen ] = useState<boolean>(false)
    const [addTask, setAddTask ] = useState<string>('')

    const router = useRouter()

const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) =>{
    e.preventDefault();
    await addTodos({
      id: uuid(),
      text: addTask
    })
    setAddTask("")
    setModalOpen(false)
    router.refresh()
    }
    return (   
       <div>
         <button onClick={()=> setModalOpen(true)} className="btn btn-primary w-full">Add new Task <AiOutlinePlus size="18" className="ml-4" /> </button>
         <Modal  ModalOpen={ModalOpen} setModalOpen={setModalOpen}>
            <h3 className="font-bold text-lg text-center mb-8">Add new Task</h3>
            <form onSubmit={handleSubmit} className="flex">
            <input type="text"
            placeholder="Type here" 
            className="input w-full"
            value={addTask} 
            onChange={e => setAddTask(e.target.value)}/>
            <button type="submit" className="btn btn-primary">Submit</button>
            </form>
         </Modal>
       </div>
    )
}