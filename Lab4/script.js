class Task {
    constructor(title) {
        this.title = title;
        this.completed = false;
    }

    toggle() {
        this.completed = !this.completed;
    }
}

let tasks = [];

function addTask() {
    const input = document.getElementById('taskInput');
    const name = input.value.trim();

    if (name === '') {
        return;
    }

    const task = new Task(name);
    tasks.push(task);
    input.value = '';
    build();
}

function toggleTask(index) {
    tasks[index].toggle();
    build();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    build();
}

function build() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');
        
        const span = document.createElement('span');
        span.textContent = task.title;
        span.onclick = () => toggleTask(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

document.getElementById('addButton').onclick = addTask;
document.getElementById('taskInput').onkeypress = (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
};