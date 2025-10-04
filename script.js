let pendingTasks = [];
let completedTasks = [];

function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const desc = document.getElementById('taskDesc').value.trim();

    if (!title || !desc) {
        alert("Please fill out both title and description.");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        description: desc,
        dateAdded: new Date().toLocaleString()
    };

    pendingTasks.push(task);
    renderTasks();

    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
}

function renderTasks() {
    const pendingList = document.getElementById('pendingTasks');
    const completedList = document.getElementById('completedTasks');

    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    pendingTasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${task.title}</strong><br>${task.description}<br><small>Added: ${task.dateAdded}</small>
                        <br><button class="complete" onclick="completeTask(${task.id})">Complete</button>
                        <button class="edit" onclick="editTask(${task.id})">Edit</button>
                        <button class="delete" onclick="deleteTask(${task.id}, 'pending')">Delete</button>`;
        pendingList.appendChild(li);
    });

    completedTasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${task.title}</strong><br>${task.description}<br><small>Added: ${task.dateAdded}</small><br>
                        <small>Completed: ${task.dateCompleted}</small>
                        <br><button class="edit" onclick="editTask(${task.id})">Edit</button>
                        <button class="delete" onclick="deleteTask(${task.id}, 'completed')">Delete</button>`;
        completedList.appendChild(li);
    });
}

function completeTask(taskId) {
    const index = pendingTasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
        const task = pendingTasks.splice(index, 1)[0];
        task.dateCompleted = new Date().toLocaleString();
        completedTasks.push(task);
        renderTasks();
    }
}

function deleteTask(taskId, listType) {
    if (listType === 'pending') {
        pendingTasks = pendingTasks.filter(task => task.id !== taskId);
    } else {
        completedTasks = completedTasks.filter(task => task.id !== taskId);
    }
    renderTasks();
}

function editTask(taskId) {
    let task = pendingTasks.find(t => t.id === taskId) || completedTasks.find(t => t.id === taskId);

    if (!task) return;

    const newTitle = prompt("Edit Task Title:", task.title);
    const newDesc = prompt("Edit Task Description:", task.description);

    if (newTitle !== null && newDesc !== null) {
        task.title = newTitle.trim();
        task.description = newDesc.trim();
        renderTasks();
    }
}

window.onload = renderTasks;
