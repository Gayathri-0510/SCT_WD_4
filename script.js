let tasks = [];

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        
        const taskText = document.createElement("span");
        taskText.textContent = `${task.name} ${task.dateTime ? "(" + task.dateTime + ")" : ""}`;
        if (task.completed) {
            taskText.classList.add("completed");
        }

        const actionsDiv = document.createElement("div");
        actionsDiv.classList.add("actions");

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✅ Complete";
        completeBtn.classList.add("complete");
        completeBtn.onclick = () => toggleComplete(index);

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏ Edit";
        editBtn.classList.add("edit");
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑 Delete";
        deleteBtn.classList.add("delete");
        deleteBtn.onclick = () => deleteTask(index);

        actionsDiv.appendChild(completeBtn);
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(taskText);
        li.appendChild(actionsDiv);
        taskList.appendChild(li);
    });
}

function addTask() {
    const taskName = document.getElementById("taskInput").value.trim();
    const taskDateTime = document.getElementById("taskDateTime").value;

    if (taskName === "") {
        alert("Please enter a task name.");
        return;
    }

    tasks.push({
        name: taskName,
        dateTime: taskDateTime,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDateTime").value = "";
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function editTask(index) {
    const newName = prompt("Edit task name:", tasks[index].name);
    const newDateTime = prompt("Edit date & time:", tasks[index].dateTime);

    if (newName !== null && newName.trim() !== "") {
        tasks[index].name = newName.trim();
    }
    if (newDateTime !== null) {
        tasks[index].dateTime = newDateTime;
    }
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);  // delete directly
    renderTasks();
}

// allow Enter key to add task
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});
document.getElementById("taskDateTime").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

renderTasks();
