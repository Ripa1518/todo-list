// ui.js
// This file ONLY builds and updates the HTML. It never talks to the API.

// Grab the page elements once, so every function below can reuse them
const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");
const taskCount = document.querySelector("#task-count");
const progressBar = document.querySelector("#progress-bar");
const statusBox = document.querySelector("#status");
const statusMessage = document.querySelector("#status-message");
const retryButton = document.querySelector("#retry-button");
const formError = document.querySelector("#form-error");

// Builds ONE <li> for a single task.
// We use createElement + textContent (not innerHTML) so user input
// is always treated as plain text and can never inject HTML.
function createTaskElement(task) {
  const listItem = document.createElement("li");
  listItem.classList.add("task-item");
  // data-id lets main.js know which task was clicked (event delegation)
  listItem.dataset.id = task.id;

  if (task.completed) {
    listItem.classList.add("completed");
  }

  // The label wraps the checkbox and title, so clicking the text also ticks the box
  const label = document.createElement("label");
  label.classList.add("task-label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("task-checkbox");
  checkbox.checked = task.completed;

  const title = document.createElement("span");
  title.classList.add("task-title");
  title.textContent = task.title;

  label.append(checkbox, title);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.classList.add("delete-button");
  deleteButton.textContent = "✕";
  // Screen readers will read this instead of "✕"
  deleteButton.setAttribute("aria-label", "Delete task: " + task.title);

  listItem.append(label, deleteButton);
  return listItem;
}

// Clears the list and rebuilds it from the tasks array.
// If the array is empty, the "No tasks yet" message is shown instead.
export function renderTasks(tasks) {
  taskList.textContent = "";

  if (tasks.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  tasks.forEach((task) => {
    const taskElement = createTaskElement(task);
    taskList.append(taskElement);
  });
}

// Updates the "X of Y completed" text and the progress bar width.
export function updateCount(tasks) {
  const totalCount = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed);
  const completedCount = completedTasks.length;

  taskCount.textContent = completedCount + " of " + totalCount + " completed";

  // Avoid dividing by zero when there are no tasks
  let percent = 0;
  if (totalCount > 0) {
    percent = Math.round((completedCount / totalCount) * 100);
  }
  progressBar.style.width = percent + "%";
}

// Shows the loading message while tasks are being loaded.
export function showLoading() {
  taskList.textContent = "";
  emptyMessage.hidden = true;
  statusBox.classList.remove("status-error");
  statusMessage.textContent = "Loading your tasks…";
  retryButton.hidden = true;
  statusBox.hidden = false;
}

// Shows a friendly error sentence and the "Try again" button.
export function showError(message) {
  statusBox.classList.add("status-error");
  statusMessage.textContent = message;
  retryButton.hidden = false;
  statusBox.hidden = false;
}

// Hides the loading/error box once tasks have loaded.
export function hideStatus() {
  statusBox.hidden = true;
}

// Shows a validation message under the input (e.g. empty title).
export function showFormError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

// Hides the validation message.
export function clearFormError() {
  formError.textContent = "";
  formError.hidden = true;
}
