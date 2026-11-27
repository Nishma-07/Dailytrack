
// Load saved tasks
let tasks = [];

try {
    tasks = JSON.parse(
        localStorage.getItem("dailyTrackTasks") || "[]"
    );

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    tasks = [];
}

// Save tasks
function saveTasks() {
    localStorage.setItem(
        "dailyTrackTasks",
        JSON.stringify(tasks)
    );
}

// Add a new task
function addTask() {
    const input = document.getElementById("taskInput");
    const priority = document.getElementById("priority");
    const date = document.getElementById("taskDate");

    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        input.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        priority: priority.value,
        dueDate: date.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    input.value = "";
    date.value = "";

    displayTasks();
}

// Complete or uncomplete a task
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    displayTasks();
}

// Delete a task
function deleteTask(id) {
    if (!confirm("Do you want to delete this task?")) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

// Display tasks
function displayTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchTask");
    const filter = document.getElementById("filterTasks");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!list || !search || !filter || !emptyMessage) {
        console.error("To-Do page elements are missing.");
        return;
    }

    list.innerHTML = "";

    const searchText = search.value.toLowerCase();
    const filterValue = filter.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = String(task.name || "")
            .toLowerCase()
            .includes(searchText);

        const matchesFilter =
            filterValue === "all" ||
            (filterValue === "pending" && !task.completed) ||
            (filterValue === "completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(task.completed);

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const name = document.createElement("span");
        name.textContent = task.name;
        name.className = "task-name";

        if (task.completed) {
            name.classList.add("completed-task");
        }

        const details = document.createElement("small");
        details.className = "task-details";
        details.textContent =
            task.priority + (task.dueDate ? " | Due: " + task.dueDate : "");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(checkbox, name, details, deleteButton);
        list.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateStats();
}

// Update task statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("todoProgressFill").style.width =
        percentage + "%";

    document.getElementById("todoProgressText").textContent =
        percentage + "% completed";
}

// Start the To-Do page
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("addTaskButton")
        .addEventListener("click", addTask);

    document.getElementById("taskInput")
        .addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                addTask();
            }
        });

    document.getElementById("searchTask")
        .addEventListener("input", displayTasks);

    document.getElementById("filterTasks")
        .addEventListener("change", displayTasks);

    displayTasks();
});
