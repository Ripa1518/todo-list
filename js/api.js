// api.js
// This file ONLY talks to the API. It never touches the page or the DOM.

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

// Fetches the list of todos from JSONPlaceholder and returns them as an array.
// If the server answers with an error status (e.g. 404 or 500), we throw an Error
// so that main.js can catch it and show a friendly message.
export async function fetchTodos() {
  const response = await fetch(API_URL);

  // fetch() does not throw on HTTP errors, so we check response.ok ourselves
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }

  const todos = await response.json();
  return todos;
}
