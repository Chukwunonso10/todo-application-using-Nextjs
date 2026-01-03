import { todoProp } from "./app/page"

const baseUrl = "http://localhost:3001"

export async function getAllTodos() {
    const response = await fetch(`${baseUrl}/tasks`, {cache: "no-store"})
    const data = await response.json()
    return data
}

export async function addTodos(todo: todoProp) {
    const res = await fetch(`${baseUrl}/tasks`, {
        method: "POST",
        headers: {"content-Type": "application/json"},
        body: JSON.stringify(todo)
    })

    const newTodo = await res.json()
    return newTodo
}
export async function editTodos(todo: todoProp) {
    const res = await fetch(`${baseUrl}/tasks/${todo.id}`, {
        method: "PUT",
        headers: {"content-Type": "application/json"},
        body: JSON.stringify(todo)
    })

    const updatedTodo = await res.json()
    return updatedTodo
}


export async function Deletetodos(id: string) {
    await fetch(`${baseUrl}/tasks/${id}`, {
        method: "DELETE"

    })
}