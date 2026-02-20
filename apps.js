let tasks = [];
let currentFilter = "all";

const addtask = document.getElementById("addtask");
const ulfortask = document.getElementById("ulfortask");
const all = document.getElementById("All");
const completed = document.getElementById("Completed");
const pending = document.getElementById("Pending");


// ================= RENDER =================
function renderTasks(list = tasks) {
    ulfortask.innerHTML = "";

    list.forEach(function(task) {
        let li = document.createElement("li");
        li.textContent = task.title;

        if (task.completed) {
            li.classList.add("checked");
        }

        li.dataset.id = task.id;

        let span = document.createElement("span");
        span.textContent = "\u00d7";

        li.appendChild(span);
        ulfortask.appendChild(li);
    });
}
// ================= ADD =================
function taskadd() {
    if (addtask.value === '') {
        alert("you must write something!");
        return;
    }

    const task = {
        id: Date.now(),
        title: addtask.value,
        completed: false
    };

    tasks.push(task);
    addtask.value = "";
    renderTasks();
}

// ================= DELETE + TOGGLE =================
ulfortask.addEventListener("click", function(e) {

    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (e.target.tagName === "SPAN") {
        tasks = tasks.filter(task => task.id !== id);
    } else {
        tasks = tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );
    }

    renderTasks();
});
all.addEventListener("click", function() {
    renderTasks(tasks);
});

completed.addEventListener("click", function() {
    const completedTasks = tasks.filter(task => task.completed);
    renderTasks(completedTasks);
});

pending.addEventListener("click", function() {
    const pendingTasks = tasks.filter(task => !task.completed);
    renderTasks(pendingTasks);
});