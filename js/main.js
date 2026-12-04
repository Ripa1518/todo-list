// main.js
// The ONLY file that connects api.js and ui.js.
// It holds the tasks array (the "state") and handles all user events.

import { fetchTodos } from "./api.js";
import {
  renderTasks,
  updateCount,
  showLoading,
  showError,
  hideStatus,
  showFormError,
  clearFormError,
} from "./ui.js";

// The single source of truth: every task the app knows about
let tasks = [];

// Elements we need to listen to
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const retryButton = document.querySelector("#retry-button");

// Redraws the whole list and the counter from the tasks array.
// Pattern: change the data first, then call render().
function render() {
  renderTasks(tasks);
  updateCount(tasks);
}

// Loads tasks from the API and shows loading / error states along the way.
async function loadTasks() {
  showLoading();
  // Stop the user clicking "Try again" many times while a request is running
  retryButton.disabled = true;

  try {
    tasks = await fetchTodos();
    hideStatus();
    render();
  } catch (error) {
    // Log the technical details for the developer only.
    // The user sees a readable sentence, never the raw error.
    console.error(error);
    showError("Couldn't load tasks. Please check your internet connection and try again.");
  } finally {
    // Runs whether the request worked or failed
    retryButton.disabled = false;
  }
}

// Adds a new task to the TOP of the list.
function addTask(title) {
  const newTask = {
    id: Date.now(), // unique enough for in-memory tasks
    title: title,
    completed: false,
  };
  tasks.unshift(newTask); // unshift = add to the start of the array
  render();
}

// Flips a task between completed and not completed.
function toggleTask(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  if (task) {
    task.completed = !task.completed;
  }
  render();
}

// Removes a task by keeping every task except the one with this id.
function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  render();
}

// Form submit: validate the input, then add the task.
taskForm.addEventListener("submit", (event) => {
  // Stop the browser from reloading the page
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    showFormError("Please enter a task title.");
    taskInput.focus();
    return;
  }

  clearFormError();
  addTask(title);
  taskInput.value = "";
  taskInput.focus();
});

// Hide the error message as soon as the user starts typing.
taskInput.addEventListener("input", () => {
  clearFormError();
});

// Event delegation: ONE listener on the <ul> handles clicks for every task.
// We read the data-id of the clicked <li> to know which task it was.
taskList.addEventListener("click", (event) => {
  const clickedElement = event.target;
  const listItem = clickedElement.closest("li");

  if (!listItem) {
    return;
  }

  // data-id is stored as text, so convert it back to a number
  const taskId = Number(listItem.dataset.id);

  if (clickedElement.classList.contains("task-checkbox")) {
    toggleTask(taskId);
  } else if (clickedElement.classList.contains("delete-button")) {
    deleteTask(taskId);
  }
});

// "Try again" simply runs the load function again.
retryButton.addEventListener("click", () => {
  loadTasks();
});

// Start the app
loadTasks();
