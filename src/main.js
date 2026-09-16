let mainForm = document.getElementById("main_form");
let createInput = document.getElementById("create_input")
let errorMsg = document.getElementById("error_msg")
let total_task_count = document.getElementById("total_task_count")
let clear_task = document.getElementById("clear_task")
let taskListParent = document.getElementById('task-list-parent');
let submit_form_btn = document.getElementById("submit_form_btn")
let taskList = [];
let editItemId = null;
import Toastify from 'toastify-js';
import "toastify-js/src/toastify.css";

import AOS from "aos";

AOS.init();

// This is event handler to add task;
mainForm.addEventListener("submit", addOrUpdateToDo)

// Function for adding task to list by event listener;
function addOrUpdateToDo(event) {
  event.preventDefault();
  let inputValue = createInput.value;

  if (inputValue == "") {
    errorMsg.classList.remove("hidden");
    return;
  }

  if (editItemId) {
    // Update item;

    const updateListAfterEdit = taskList.map((item) => {
      if (("edit-" + item.id) == editItemId) {
        return {
          ...item,
          title: inputValue
        }
      }

      else {
        return item;
      }
    })

    taskList = updateListAfterEdit;
    submit_form_btn.innerText = "Add"
    editItemId = null;

    Toastify({
      text: "Task updated successfully",
      className: "success",
      style: {
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      }
    }).showToast();


  } else {
    // Add item;
    taskList.push({
      id: crypto.randomUUID(),
      title: inputValue,
      isDone: false,
    })

    Toastify({
      text: "Task added successfully",
      className: "success",
      style: {
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      }
    }).showToast();
  }


  renderHtmlElement();

  // createInput.value = ""
  mainForm.reset();
  calculateTotalTask();
}


// Render tasks to html element;
function renderHtmlElement() {

  let updateElements = taskList.map((item, index) => {
    return `
    
    <div class="flex bg-green-100 rounded-md items-center p-1 mb-2">
        <p class="${item.isDone == true ? "w-full line-through opacity-80" : "w-full"}">${index + 1} ${item.title}</p>
        <div class="flex gap-1">
          <button 
            type="button"
            id="done-${item.id}"
            class="text-fg-brand done-btn bg-neutral-primary border border-brand hover:bg-brand hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Done</button>
          <button type="button"
          id="edit-${item.id}"
            class="text-success edit-btn bg-neutral-primary border border-success hover:bg-success hover:text-white focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Edit</button>
          <button 
          id="${item.id}"
            type="button"
            class="text-danger delete-btn bg-neutral-primary border border-danger hover:bg-danger hover:text-white focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Del</button>
        </div>
      </div>
    
    `;
  })

  taskListParent.innerHTML = updateElements.join("")

}

renderHtmlElement();


// Edit task;
taskListParent.addEventListener("click", (event) => {
  let checkEditBtn = event.target.classList.contains("edit-btn");

  if (checkEditBtn == false) {
    return;
  }

  let idFromBtnTag = event.target.getAttribute("id");

  editItemId = idFromBtnTag;

  let editItem = taskList.find((item) => {
    return ("edit-" + item.id) == editItemId;
  });

  if (!editItem) return;

  createInput.value = editItem.title;
  submit_form_btn.innerText = "Update"

  console.log(editItemId);

})


// Delete task;

taskListParent.addEventListener('click', (event) => {
  let checkDeleteBtn = event.target.classList.contains("delete-btn");

  if (checkDeleteBtn == false) {
    return;
  }

  let isConfirm = confirm("Are you sure you want to remove it?")

  if (isConfirm == false) {
    return;
  }

  // delete code;
  let idFromBtnTag = event.target.getAttribute("id");

  let updateTasksAfterDelete = taskList.filter((task) => {
    return task.id != idFromBtnTag;
  })

  taskList = updateTasksAfterDelete;

  renderHtmlElement()
  calculateTotalTask();

  Toastify({
    text: "Task removed successfully",
    className: "success",
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    }
  }).showToast();

})

// Change status;
taskListParent.addEventListener('click', (event) => {
  let checkDoneBtn = event.target.classList.contains("done-btn");

  if (!checkDoneBtn) {
    return;
  }

  let idFromDoneBtn = event.target.getAttribute("id");
  const updateListAfterChangingStatus = taskList.map((item) => {
    if (("done-" + item.id) === idFromDoneBtn) {
      return {
        ...item,
        isDone: !item.isDone
      }
    }

    else {
      return item;
    }
  })

  taskList = updateListAfterChangingStatus;

  renderHtmlElement()


})


// Clear task;


// Remove error msg;
function removeErrorMsg() {
  createInput.addEventListener('keydown', () => {
    errorMsg.classList.add("hidden");
  })
}

removeErrorMsg()

// Total task count;
function calculateTotalTask() {
  total_task_count.innerHTML = taskList.length;
}

calculateTotalTask();


// Clear all tasks;
function clearAllTasks() {
  clear_task.addEventListener("click", () => {
    taskList = [];
    renderHtmlElement();
    calculateTotalTask()
  })
}

clearAllTasks()



