// Initial tasks array
const tasks = [
    { id: 1, title: "Buy groceries", done: false },
    { id: 2, title: "Clean room", done: true },
];

// DOM elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Function to display tasks
const displayTasks = () => {
    taskList.innerHTML = ""; // Clear the list
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title + (task.done ? " ✅" : " ❌");
        li.style.cursor = "pointer";

        // Toggle done status on click
        li.addEventListener("click", () => {
            task.done = !task.done;
            displayTasks(); // Refresh list
        });

        taskList.appendChild(li);
    });
};

// Function to add a new task
const addTask = () => {
    const title = taskInput.value.trim();
    if (title) {
        tasks.push({ id: tasks.length + 1, title, done: false });
        taskInput.value = ""; // Clear input
        displayTasks();
    } else {
        alert("Please enter a task!");
    }
};

// Event listener for Add Task button
addTaskBtn.addEventListener("click", () => addTask());

// Initial display
displayTasks();