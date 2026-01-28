import React, { useState } from 'react';

const TaskForm = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        onAdd(text, priority);
        setText('');
        setPriority('Medium');
    };

    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input"
                placeholder="Add a new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="select-wrapper">
                <select
                    className="priority-select"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Low">Low</option>
                </select>
                <i className="fa-solid fa-chevron-down"></i>
            </div>
            <button type="submit" className="btn-add">
                <i className="fa-solid fa-plus"></i> Add Task
            </button>
        </form>
    );
};

export default TaskForm;
