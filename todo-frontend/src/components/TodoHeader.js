import React from 'react';

const TodoHeader = ({ todosCount }) => {
    return (
        <div className="glass-panel p-5 mb-6 text-center shadow-2xl">
            <h1 className="text-gradient-premium text-5xl font-bold mb-2 tracking-tight">Todo Manager</h1>
            <p className="text-secondary mb-0 text-lg font-light">
                {todosCount} {todosCount === 1 ? 'task' : 'tasks'} remaining
            </p>
        </div>
    );
};

export default TodoHeader;
