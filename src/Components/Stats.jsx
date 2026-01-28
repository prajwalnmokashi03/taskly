import React from 'react';

const Stats = ({ tasks }) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <section className="stats-grid">
            <div className="stat-card">
                <div className="stat-header">
                    <i className="fa-solid fa-list-ul"></i>
                    <span>Total Tasks</span>
                </div>
                <div className="stat-value">{total}</div>
            </div>
            <div className="stat-card">
                <div className="stat-header">
                    <i className="fa-regular fa-circle"></i>
                    <span>Pending</span>
                </div>
                <div className="stat-value">{pending}</div>
            </div>
            <div className="stat-card">
                <div className="stat-header">
                    <i className="fa-regular fa-circle-check"></i>
                    <span>Completed</span>
                </div>
                <div className="stat-value">{completed}</div>
            </div>
            <div className="stat-card">
                <div className="stat-header">
                    <span>Completion Rate</span>
                </div>
                <div className="stat-value">
                    {rate}<span className="unit">%</span>
                </div>
            </div>
        </section>
    );
};

export default Stats;
