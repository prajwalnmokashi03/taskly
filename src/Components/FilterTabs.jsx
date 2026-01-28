import React from 'react';

const FilterTabs = ({ currentFilter, setFilter, counts }) => {
    return (
        <div className="filter-tabs">
            <button
                className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
            >
                All <span className="badge">{counts.total}</span>
            </button>
            <button
                className={`filter-btn ${currentFilter === 'pending' ? 'active' : ''}`}
                onClick={() => setFilter('pending')}
            >
                Pending <span className="badge">{counts.pending}</span>
            </button>
            <button
                className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
            >
                Completed <span className="badge">{counts.completed}</span>
            </button>
        </div>
    );
};

export default FilterTabs;
