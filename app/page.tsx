import { getAllTodos } from "@/api";
import AddTask from "./component/addTask";
import TaskList from "./component/tasklist";

export interface todoProp {
  id: string;
  text: string
}

export default async function Home() {
  const todos: todoProp[] = await getAllTodos()
  console.log(todos)
  return (
      <main className="max-w-4xl mx-auto mt-4 text-white ">
        <div className="my-5 flex flex-col gap-4">
          <h1 className="text-center font-bold text-2xl ">Todo List App</h1>
          <AddTask/>
        </div>
        <TaskList todos={todos}/>
      </main>
  );
}
