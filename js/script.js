const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// إضافة مهمة
addBtn.onclick = () => {
    const task = input.value.trim();
    if (task === "") return;

    addTaskToUI(task);
    input.value = "";
    saveTasks();
};

// عرض المهام عند التشغيل
window.onload = loadTasks;

function addTaskToUI(text) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const del = document.createElement("button");
    del.textContent = "حذف";
    del.className = "delete-btn";

    del.onclick = () => {
        li.remove();
        saveTasks();
    };

    li.appendChild(span);
    li.appendChild(del);
    taskList.appendChild(li);
}

// حفظ للمتصفح
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li span").forEach(span => {
        tasks.push(span.textContent);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحميل من LocalStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => addTaskToUI(task));
}