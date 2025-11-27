\\ مهام المحاسبة 
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");

    if (taskInput.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = taskInput.value;

    li.onclick = () => li.remove();

    taskList.appendChild(li);
    taskInput.value = "";
}

// المصاريف
function addExpense() {
    let expName = document.getElementById("expName");
    let expAmount = document.getElementById("expAmount");
    let expList = document.getElementById("expList");

    if (expName.value === "" || expAmount.value === "") return;

    let li = document.createElement("li");
    li.textContent = ${expName.value} — ${expAmount.value} شيكل;

    li.onclick = () => li.remove();

    expList.appendChild(li);

    expName.value = "";
    expAmount.value = "";
}