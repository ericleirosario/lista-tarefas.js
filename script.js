let inputElement = document.querySelector("#task-input");
let buttonElement = document.querySelector("#add-btn");
let listElement = document.querySelector("#task-list");

let tasks = JSON.parse(localStorage.getItem("@minhasTarefas")) || [];

function renderTask() {
    listElement.innerHTML = "";

    tasks.forEach((task, index) => {
        let liElement = document.createElement("li");
        liElement.classList.add("task-item");

        let labelElement = document.createElement("label");
        labelElement.classList.add("task-label");

        let checkboxElement = document.createElement("input");
        checkboxElement.type = "checkbox";
        checkboxElement.classList.add("task-checkbox");

        let textElement = document.createElement("span");
        textElement.classList.add("task-text");
        textElement.textContent = task;

        let deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Remover";
        deleteButton.onclick = () => removeTask(index);

        labelElement.appendChild(checkboxElement);
        labelElement.appendChild(textElement);

        liElement.appendChild(labelElement);
        liElement.appendChild(deleteButton);

        listElement.appendChild(liElement);
    });

    saveData();
}

renderTask();

function addTask() {

    if (inputElement.value === '') {
        alert("Digite alguma tarefa");
        return false;
    } else {
        let newTask = inputElement.value;

        tasks.push(newTask);
        inputElement.value = "";

        renderTask();

    }
}

buttonElement.onclick = addTask;

function removeTask(index) {
    tasks.splice(index, 1);
    renderTask();
    saveData();
}

function saveData() {
    localStorage.setItem("@minhasTarefas", JSON.stringify(tasks));
}