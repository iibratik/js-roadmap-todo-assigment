import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.7/+esm";
import { state } from "./states.js";

async function getTasks() {
    try {
        const request = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=7')
        if (request.status == 200) {
            state.tasks = request.data;
        }
    } catch (error) {
        console.error(error)
        return
    }
}
async function deleteTask(taskId) {
    try {
        const request = await axios.delete(`https://jsonplaceholder.typicode.com/todos/${taskId}`)
        if (request.status == 200) {
            state.removeTask(taskId)
        }
    } catch (error) {
        console.error(error)
    }
}
async function addTask(taskName) {
    try {
        const request = await axios.post('https://jsonplaceholder.typicode.com/todos', taskName)
        if (request.status == 201) {
            state.addTask(taskName)
        }
    } catch (error) {
        console.error(error)

    }
}
async function editTask(taskId, task) {
    try {
        const request = await axios.put(`https://jsonplaceholder.typicode.com/todos/${taskId}`, task)
        if (request.status == 200) {
            state.editTask(taskId, task)
        }
    } catch (error) {
        console.error(error)

    }
}
async function searchTask(taskName) {
    try {
        const request = await axios.get(`https://jsonplaceholder.typicode.com/todos?title_like=${taskName}`)
        state.filterTasksBySearch(request.data)
    } catch (error) {
        console.error(error)

    }
}
export { getTasks, deleteTask, addTask, editTask, searchTask };