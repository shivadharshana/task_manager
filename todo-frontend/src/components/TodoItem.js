import React, { useState } from 'react';
import { FiEdit2, FiTrash2, FiSave, FiX, FiCheck } from "react-icons/fi";

const TodoItem = ({ todo, onUpdate, onDelete, onToggle }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const [editDescription, setEditDescription] = useState(todo.description);
    const [editPriority, setEditPriority] = useState(todo.priority);

    const handleUpdate = () => {
        onUpdate(todo._id, {
            title: editTitle,
            description: editDescription,
            priority: editPriority
        });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="glass-panel p-4 mb-3 border-l-4 border-violet-500">
                <div className="flex flex-col gap-3">
                    <input
                        className="input-void text-lg font-semibold"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Mission title"
                    />
                    <textarea
                        className="input-void min-h-[80px]"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Protocol details..."
                    />
                    <div className="flex justify-between items-center gap-3">
                        <select
                            className="input-void w-full md:w-1/3"
                            value={editPriority}
                            onChange={(e) => setEditPriority(e.target.value)}
                        >
                            <option value="Low" className="bg-slate-900">Low Priority</option>
                            <option value="Medium" className="bg-slate-900">Medium Priority</option>
                            <option value="High" className="bg-slate-900">High Priority</option>
                        </select>
                        <div className="flex gap-2">
                            <button className="btn-glow px-4 py-2 flex items-center gap-2" onClick={handleUpdate}>
                                <FiSave /> Save
                            </button>
                            <button
                                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                                onClick={() => setIsEditing(false)}
                            >
                                <FiX />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={`todo-item-premium flex items-start md:items-center gap-4 group ${todo.completed ? 'opacity-60' : ''}`}>
            <label className="relative flex items-center justify-center cursor-pointer mt-1 md:mt-0 p-1">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo._id, !todo.completed)}
                    className="appearance-none w-6 h-6 border-2 border-violet-500/50 rounded-lg bg-violet-500/10 checked:bg-violet-500 checked:border-violet-500 transition-all cursor-pointer"
                />
                {todo.completed && (
                    <span className="absolute text-white pointer-events-none text-sm">
                        <FiCheck strokeWidth={4} />
                    </span>
                )}
            </label>

            <div className="flex-grow-1 min-w-0">
                <div className="d-flex align-items-center gap-3 mb-1 flex-wrap">
                    <h6 className={`mb-0 text-lg font-medium truncate ${todo.completed ? 'line-through text-secondary' : 'text-primary'}`}>
                        {todo.title}
                    </h6>
                    <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${todo.priority === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
                        todo.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]' :
                            'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                        }`}>
                        {todo.priority}
                    </span>
                </div>
                <p className="text-sm text-secondary mb-0 font-light truncate">{todo.description}</p>
            </div>

            <div className="flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    className="p-2 rounded-lg text-secondary hover:text-white hover:bg-white/10 transition-all"
                    onClick={() => setIsEditing(true)}
                    title="Edit Protocol"
                >
                    <FiEdit2 size={18} />
                </button>
                <button
                    className="p-2 rounded-lg text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    onClick={() => onDelete(todo._id)}
                    title="Terminate Protocol"
                >
                    <FiTrash2 size={18} />
                </button>
            </div>
        </div>
    );
};

export default TodoItem;
