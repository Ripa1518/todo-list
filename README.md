# My Tasks – To-Do App (CSE-2340)

A simple to-do app: load tasks, add new ones, mark them complete and delete them, with a "X of Y completed" counter.

- **API:** tasks are loaded from the JSONPlaceholder todos endpoint (`https://jsonplaceholder.typicode.com/todos?_limit=10`). Changes are kept in memory only, so refreshing reloads the original list.
- **`js/api.js`** fetches the data from the API (never touches the DOM).
- **`js/ui.js`** builds and updates the HTML (never calls `fetch`).
- **`js/main.js`** holds the `tasks` array, handles events and connects the other two files.
- **How to run:** open the folder in VS Code and use **Live Server** on `index.html`. Double-clicking `index.html` won't work, because browsers block ES modules on `file://`.
