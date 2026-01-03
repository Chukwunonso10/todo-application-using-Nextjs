import { todoProp } from "@/app/page"
import Task from "./task"



export default function TaskList({ todos }: {todos: todoProp[]}){
    if (todos.length == 0) return (<div className="rounded-l shadow  text-2xl font-semibold text-center mt-30"> No items found</div>)
    return (
            <div className="overflow-x-auto">
                <table className="table w-full text-sm">

                    <thead>
                    <tr>
                        <th></th>
                        <th>Name</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {todos.map((todo)=>{
                        
                        return (
                            <Task key={todo.id} todo={todo}/>
                        )
                    })}
                
                    </tbody>
                </table>
            </div>
    )
}