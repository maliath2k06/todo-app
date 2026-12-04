
const taskList = document.getElementById("task-list");

// Show all tasks
export function renderTasks(tasks, toggleTask, deleteTask) {

    taskList.innerHTML = "";

    for (let task of tasks) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed === true) {
            li.className = "task-item completed";
        }

        // Create checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // Create task text
        const span = document.createElement("span");

        span.textContent = task.title;

        // Create delete button
        const button = document.createElement("button");

        button.textContent = "Delete";
        button.className = "delete-btn";

        button.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Add everything to the list
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(button);

        taskList.appendChild(li);
    }
}


// Show messages
export function showMessage(message, type = "") {

    const status = document.getElementById("status-message");

    status.textContent = message;
    status.className = type;
}


// Show completed count
export function updateCount(tasks) {

    let completed = 0;

    for (let task of tasks) {

        if (task.completed === true) {
            completed++;
        }
    }

    document.getElementById("task-count").textContent =
        completed + " of " + tasks.length + " completed";
}


// Show form error
export function showFormMessage(message) {

    document.getElementById("form-message").textContent = message;
}
