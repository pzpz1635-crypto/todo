let tasks = JSON.parse(localStorage.getItem('dailyTasks')) || [];

document.getElementById('dateInput').value = new Date().toISOString().split('T')[0];

renderTasks();
updateStats();

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    const category = document.getElementById('categorySelect').value;
    const priority = document.getElementById('priorityCheck').checked;
    const date = document.getElementById('dateInput').value;
    
    if (text === '') {
        alert('Введите задачу!');
        return;
    }
    
    tasks.push({
        text: text,
        completed: false,
        category: category,
        priority: priority,
        date: date
    });
    
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
    input.value = '';
    document.getElementById('priorityCheck').checked = false;
    renderTasks();
    updateStats();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
    renderTasks();
    updateStats();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
    renderTasks();
    updateStats();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    localStorage.setItem('dailyTasks', JSON.stringify(tasks));
    renderTasks();
    updateStats();
}

function renderTasks() {
    const list = document.getElementById('taskList');
    const selectedDate = document.getElementById('dateInput').value;
    list.innerHTML = '';
    
    const filteredTasks = tasks.filter(task => task.date === selectedDate);
    
    if (filteredTasks.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #999;">Нет задач на этот день</p>';
        return;
    }
    
    filteredTasks.forEach((task, index) => {
        const realIndex = tasks.indexOf(task);
        const li = document.createElement('li');
        
        li.className = `${task.category} ${task.priority ? 'priority' : ''} ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${realIndex})">
            <span>${task.text}</span>
            <span class="category-badge ${task.category}">${getCategoryName(task.category)}</span>
            <button onclick="deleteTask(${realIndex})">Удалить</button>
        `;
        
        list.appendChild(li);
    });
}

function updateStats() {
    const selectedDate = document.getElementById('dateInput').value;
    const dayTasks = tasks.filter(task => task.date === selectedDate);
    const doneTasks = dayTasks.filter(task => task.completed).length;
    
    document.getElementById('doneCount').textContent = `Выполнено: ${doneTasks}`;
    document.getElementById('totalCount').textContent = `Всего: ${dayTasks.length}`;
}

function getCategoryName(cat) {
    if (cat === 'work') return 'Работа';
    if (cat === 'study') return 'Учёба';
    if (cat === 'personal') return 'Личное';
}

document.getElementById('dateInput').addEventListener('change', function() {
    renderTasks();
    updateStats();
});
