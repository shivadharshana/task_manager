import React, { useState } from 'react';
import { FiPlus, FiChevronDown } from 'react-icons/fi';

const TodoForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) return;
        onAdd({ title, description, priority });
        setTitle('');
        setDescription('');
        setPriority('Medium');
        // Close accordion after creating task
        setIsExpanded(false);
    };

    return (
        <div className="glass-panel p-6 mb-8 transform transition-all duration-300 relative">
            <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <h5 className="mb-0 text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Add New Task</h5>
                <button
                    type="button"
                    className="accordion-toggle-btn"
                    aria-label={isExpanded ? 'Collapse' : 'Expand'}
                >
                    {isExpanded ? <FiChevronDown size={22} /> : <FiPlus size={22} />}
                </button>
            </div>

            <div className={`accordion-content ${isExpanded ? 'expanded' : 'collapsed'}`}>
                <form onSubmit={handleSubmit} className="mt-1">
                    <div className="row g-4">
                        <div className="col-md-5">
                            <input
                                className="input-void focus:border-violet-500/50"
                                placeholder="Task Name (Title)"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-7">
                            <input
                                className="input-void focus:border-violet-500/50"
                                placeholder="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-4">
                            <div className="relative">
                                <select
                                    className="input-void cursor-pointer appearance-none focus:border-violet-500/50"
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                >
                                    <option value="Low" className="bg-slate-900 text-emerald-400">Low Priority</option>
                                    <option value="Medium" className="bg-slate-900 text-amber-400">Medium Priority</option>
                                    <option value="High" className="bg-slate-900 text-red-400">High Priority</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-secondary">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8 d-grid">
                            <button
                                type="submit"
                                className="btn-glow flex items-center justify-center gap-2 group"
                                disabled={!title.trim() || !description.trim()}
                            >
                                <span className="tracking-wider">Create Task</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TodoForm;
