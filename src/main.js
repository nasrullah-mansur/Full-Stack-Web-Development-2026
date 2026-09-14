let mainForm = document.getElementById("main_form");
let createInput = document.getElementById("create_input")
let errorMsg = document.getElementById("error_msg")
let total_task_count = document.getElementById("total_task_count")
let clear_task = document.getElementById("clear_task")
let taskList = [];

// This is event handler to add task;
mainForm.addEventListener("submit", addToto)

// Function for adding task to list by event listener;
function addToto(event) {
  event.preventDefault();
  let inputValue = createInput.value;

  if (inputValue == "") {
    errorMsg.classList.remove("hidden");
    return;
  }

  taskList.push({
    id: crypto.randomUUID(),
    title: inputValue,
    isDone: false,
  })
  renderHtmlElement();

  // createInput.value = ""
  mainForm.reset();
  calculateTotalTask();
}


// Render tasks to html element;
function renderHtmlElement() {
  let taskListParent = document.getElementById('task-list-parent');
  let updateElements = taskList.map((item) => {
    return `
    
    <div class="flex bg-green-100 rounded-md items-center p-1 mb-2">
        <p class="w-full">${item.title}</p>
        <div class="flex gap-1">
          <button type="button"
            class="text-fg-brand bg-neutral-primary border border-brand hover:bg-brand hover:text-white focus:ring-4 focus:ring-brand-subtle font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Done</button>
          <button type="button"
            class="text-success bg-neutral-primary border border-success hover:bg-success hover:text-white focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Edit</button>
          <button type="button"
            class="text-danger bg-neutral-primary border border-danger hover:bg-danger hover:text-white focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none">Del</button>
        </div>
      </div>
    
    `;
  })

  taskListParent.innerHTML = updateElements.join("")

}

renderHtmlElement();


// Edit task;


// Update task;


// Delete task;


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