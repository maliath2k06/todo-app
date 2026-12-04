
// Import from api.js
import { getTasks } from "./api.js";

// Import from ui.js
import {
    renderTasks,
    showMessage,
    updateCount,
    showFormMessage
} from "./ui.js";


let tasks = [];


// Show tasks on webpage
function render() {

    renderTasks(tasks, toggleTask, deleteTask);

    updateCount(tasks);

    if (tasks.length === 0) {
        showMessage("No tasks available. Add a new task!");
    } else {
        showMessage("");
    }
}


// Complete or uncomplete a task
function toggleTask(id) {

    for (let task of tasks) {

        if (task.id === id) {

            task.completed = !task.completed;
        }
    }

    render();
}


// Delete a task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;
    });

    render();
}


// Load tasks from API
async function loadTasks() {

    showMessage("Loading tasks...");

    try {

        tasks = await getTasks();

        console.log(tasks);

        render();

    } catch (error) {

        showMessage(
            "Sorry, tasks could not be loaded. Please try again.",
            "error"
        );
    }
}


// Add a new task
const form = document.getElementById("task-form");

const input = document.getElementById("task-input");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = input.value.trim();

    if (title === "") {

        showFormMessage("Please enter a task!");

        return;
    }

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false
    };

    tasks.push(newTask);

    input.value = "";

    showFormMessage("");

    render();
});


// Start application
loadTasks();
