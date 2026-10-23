"use strict";
let tasks = [];
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
function addTask() {
    if (taskInput.value.trim() === "") {
        return;
    }
    tasks.push({
        text: taskInput.value,
        completed: false
    });
    taskInput.value = "";
    render();
}
function deleteTask(index) {
    tasks.splice(index, 1);
    render();
}
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    render();
}
function render() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tasks[i].completed;
        checkbox.onchange = () => toggleTask(i);
        let span = document.createElement("span");
        span.textContent = tasks[i].text;
        if (tasks[i].completed) {
            span.className = "completed";
        }
        let delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteTask(i);
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    }
}
addBtn.onclick = () => {
    addTask();
};
taskInput.onkeydown = (e) => {
    if (e.key === "Enter") {
        addTask();
    }
};
