import React from 'react';

const TodoFilters = ({ filter, setFilter }) => {
    const filters = ['All', 'Active', 'Completed'];

    return (
        <div className="d-flex gap-3 mb-6 justify-center">
            {filters.map(f => (
                <button
                    key={f}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 filter-btn ${filter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                >
                    {f}
                </button>
            ))}
        </div>
    );
};

export default TodoFilters;
