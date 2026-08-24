let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const timeInput = document.getElementById('timeInput');
    
    if (taskInput.value.trim() === '') {
        alert('Please enter a task!');
        return;
    }

    const task = {
        id: Date.now(),
        text: taskInput.value,
        time: timeInput.value || 'No time set',
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    
    taskInput.value = '';
    timeInput.value = '';
}

function toggleTask(id) {
    tasks = tasks.map(task => 
        task.id === id ? {...task, completed: !task.completed} : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    // Sort tasks by time
    tasks.sort((a, b) => {
        if (a.time === 'No time set') return 1;
        if (b.time === 'No time set') return -1;
        return a.time.localeCompare(b.time);
    });

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        
        li.innerHTML = `
            <div class="task-info" onclick="toggleTask(${task.id})">
                ${task.text}
                <span class="task-time">${task.time}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        
        taskList.appendChild(li);
    });
}

// Initial render
renderTasks();

// Add keyboard shortcut for adding tasks
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});