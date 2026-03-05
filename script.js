// Get DOM elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add Task function
function addTask() {
    const taskText = taskInput.value.trim(); // remove extra spaces

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");
    li.textContent = taskText;

    // Create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Delete button click event
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(li);
    });

    // Append delete button to list item
    li.appendChild(deleteBtn);

    // Append list item to task list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}

// Event listener for Add button
addBtn.addEventListener("click", addTask);

// Optional: allow pressing Enter to add task
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});