import React from 'react';

// Sub-component for individual item to keep it clean
const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div
                className="task-checkbox"
                onClick={() => onToggle(task.id)}
            >
                <i className="fa-solid fa-check check-icon"></i>
            </div>
            <div className="task-content">
                <span className="task-title">{task.text}</span>
                <span className={`task-priority-badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>
            </div>
            <button
                className="btn-delete"
                onClick={() => onDelete(task.id)}
            >
                <i className="fa-regular fa-trash-can"></i>
            </button>
        </li>
    );
};

const TaskList = ({ tasks, onToggle, onDelete }) => {
    return (
        <ul className="task-list">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
};

export default TaskList;
