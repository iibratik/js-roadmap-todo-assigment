import { setTasks } from "./html_manipulations.js";

export const state = {
    _taskList: [],
    get tasks() {
        return this._taskList;
    },
    set tasks(newTasks) {
        this._taskList = newTasks;
        setTasks(newTasks);
    },
    addTask(taskName) {
        const newTask = {
            userId: 1,
            id: this._taskList[this._taskList.length - 1].id + 1,
            title: taskName,
            completed: false,
        }
        this.tasks = [...this._taskList, newTask];
    },
    filterTasksBySearch(filteredTasksList) {
        this.tasks = filteredTasksList
    },
    editTask(taskId, updatedTask) {
        this.tasks = this.tasks.map(task => task.id === taskId ? { ...task, ...updatedTask } : task)
    },
    removeTask(taskId) {
        this.tasks = this._taskList.filter(t => t.id !== taskId);
    }
};

