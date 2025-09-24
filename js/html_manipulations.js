import { addTask, deleteTask, editTask, getTasks, searchTask } from "./server_requests.js";

const tasksList = document.querySelector('.todo-list')
const newTaskForm = document.getElementById('newTaskForm')
const newTaskInput = document.getElementById('newTaskInput')
const modalWin = document.querySelector('.modal-win')
const searchForm = document.querySelector('.search-form')
const searchInput = document.querySelector('.search-input')
const searchSubmitButton = document.getElementById('searchSubmitButton')

newTaskForm.addEventListener('submit', (event) => {
  event.preventDefault()
  if (newTaskInput.value.trim() != '') {
    addTask(newTaskInput.value.trim())
  }
})
function setTasks(tasks) {
  tasksList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "todo-list-item";
    li.innerHTML = `
      <div class="todo-item-body">
        <h3 class="todo-item-title title">${task.title}</h3>
      </div>
      <div class="todo-item-actions">
        <button class="todo-item-button edit-btn" data-edit-id="${task.id}">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="todo-item-button" data-delete-id="${task.id}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    li.setAttribute('data-edit-id', task.id)
    tasksList.appendChild(li);
  });
  const editActionBtn = document.querySelectorAll('.todo-item-button[data-edit-id]')
  const deleteActionBtn = document.querySelectorAll('.todo-item-button[data-delete-id]')
  editActionBtn.forEach(taskEditBtn => {
    taskEditBtn.addEventListener('click', () => {
      const itemIdelement = taskEditBtn.getAttribute('data-edit-id')
      const currentTask = tasks.find((task) => {
        return task.id == itemIdelement
      })
      modalWin.style.left = '0'

      modalWin.innerHTML = `
        <div class="modal-win-content container">
            <form class="modal-win__form">
                <input value="${currentTask.title}" type="text" id="editTaskInput" class="input modal-win__input">
                <div class="modal-win-actions">
                    <button type="submit" class="button">Save</button>
                    <button type="reset" class="button">Reset</button>
                </div>
            </form>
        </div>
        `
      const editTaskForm = document.querySelector('.modal-win__form')
      const editTaskInput = document.getElementById('editTaskInput')
      editTaskForm.addEventListener('submit', (event) => {
        event.preventDefault()
        if (editTaskInput.value.trim() !== '') {
          editTask(currentTask.id, {
            id: currentTask.id,
            title: editTaskInput.value.trim(),
            completed: false,
          })
          modalWin.style.left = '-100%'
        }
      })
      editTaskForm.addEventListener('reset', () => {
        modalWin.style.left = '-100%'
      })
    })
  });
  deleteActionBtn.forEach(taskDeleteBtn => {
    taskDeleteBtn.addEventListener('click', () => {
      const itemIdelement = taskDeleteBtn.getAttribute('data-delete-id')
      deleteTask(Number(itemIdelement))
    })
  });
}

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault()
  const formattedInput = searchInput.value.trim()
  if (formattedInput !== '' && searchSubmitButton.getAttribute('type') == 'submit') {
    await searchTask(formattedInput)
    searchForm.innerHTML = `
    <input type="text" value="${formattedInput}" placeholder="Search task" name="searchTask" class="input search-input">
                    <button class="submit-button" id="resetSearch" type="reset">
                     <i class="fa-solid fa-xmark"></i>
                    </button>
    `
    const resetBtn = document.getElementById('resetSearch')
    resetBtn.addEventListener('click', (event) => {
      searchInput.value = ''
      searchForm.innerHTML = `                    <input type="text" placeholder="Search task" name="searchTask" class="input search-input">
                    <button class="submit-button" id="searchSubmitButton" type="submit">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>`
      getTasks()
    })
  }
})


export { setTasks }