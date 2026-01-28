// Initial Sample Data
const initialTasks = [
    { id: 1, text: "Review project proposal", priority: "High", completed: false },
    { id: 2, text: "Schedule team meeting", priority: "Medium", completed: false },
    { id: 3, text: "Update documentation", priority: "Low", completed: true },
    { id: 4, text: "Prepare presentation slides", priority: "High", completed: false },
    { id: 5, text: "Send weekly report", priority: "Medium", completed: true }
];

// State
let tasks = JSON.parse(localStorage.getItem('taskly-tasks')) || initialTasks;
let currentFilter = 'all';

// DOM Elements
const taskListEl = document.getElementById('task-list');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const filterBtns = document.querySelectorAll('.filter-btn');

// Stats Elements
const totalTasksEl = document.getElementById('total-tasks');
const pendingTasksEl = document.getElementById('pending-tasks');
const completedTasksEl = document.getElementById('completed-tasks');
const completionRateEl = document.getElementById('completion-rate');

// Badges
const badgeAll = document.getElementById('badge-all');
const badgePending = document.getElementById('badge-pending');
const badgeCompleted = document.getElementById('badge-completed');

// Initialize
function init() {
    renderTasks();
    updateStats();
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    // Form Submit
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask();
    });

    // Validates input slightly (visual feedback could be added)
    taskInput.addEventListener('input', () => {
        // Remove error styles if we had them
    });

    // Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Set filter
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });
}

// Add Task
function addTask() {
    const text = taskInput.value.trim();
    if (!text) return; // Basic validation

    const priority = prioritySelect.value;
    
    const newTask = {
        id: Date.now(),
        text: text,
        priority: priority,
        completed: false
    };

    tasks.unshift(newTask); // Add to top
    saveTasks();
    renderTasks();
    updateStats();

    // Reset form
    taskInput.value = '';
    prioritySelect.value = 'Medium';
}

// Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
}

// Toggle Task Completion
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
    updateStats();
}

// Save to LocalStorage
function saveTasks() {
    localStorage.setItem('taskly-tasks', JSON.stringify(tasks));
}

// Update Stats & Badges
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Update Dashboard Cards
    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pending;
    completedTasksEl.textContent = completed;
    completionRateEl.textContent = rate;

    // Update Filter Tab Badges
    badgeAll.textContent = total;
    badgePending.textContent = pending;
    badgeCompleted.textContent = completed;
}

// Render Tasks
function renderTasks() {
    // 1. Filter
    let filteredTasks = tasks;
    if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    // 2. Clear List
    taskListEl.innerHTML = '';

    // 3. Render Items
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="task-checkbox" onclick="toggleTask(${task.id})">
                <i class="fa-solid fa-check check-icon"></i>
            </div>
            <div class="task-content">
                <span class="task-title">${escapeHtml(task.text)}</span>
                <span class="task-priority-badge priority-${task.priority.toLowerCase()}">${task.priority}</span>
            </div>
            <button class="btn-delete" onclick="deleteTask(${task.id})">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;
        
        taskListEl.appendChild(li);
    });
}

// Utility to prevent XSS
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Run
init();
