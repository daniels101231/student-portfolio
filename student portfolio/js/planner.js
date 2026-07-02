// Get the HTML elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", function () {

    const task = taskInput.value.trim();
    const time = timeInput.value;

    // Check if the user entered a task
    if (task === "" || time === "") {
        alert("Please enter both a task and a time.");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create task text
    const taskText = document.createElement("span");
    taskText.textContent = time + " - " + task;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Delete task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add elements to list item
    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    // Add list item to task list
    taskList.appendChild(li);

    // Clear input fields
    taskInput.value = "";
    timeInput.value = "";

});