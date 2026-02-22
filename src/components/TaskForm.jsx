import React, { useState } from 'react';

const WORK_ITEMS = [
    { id: 'reply', label: '要返信' },
    { id: 'process', label: '工程入力' },
    { id: 'form', label: '申込書送付' },
    { id: 'upload', label: 'データアップ' }
];

const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('today');
    const [workItems, setWorkItems] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd({ title, category, workItems });
        setTitle('');
        setWorkItems([]);
    };

    const toggleWorkItem = (id) => {
        setWorkItems(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    };

    const categories = [
        { id: 'today', label: '当日' },
        { id: 'week', label: '今週' },
        { id: 'month', label: '今月' }
    ];

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>項目名</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="案件名を入力..."
                    required
                />
            </div>

            <div className="form-group">
                <label>区分</label>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    {categories.map(cat => (
                        <label key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text)', cursor: 'pointer' }}>
                            <input
                                type="radio"
                                name="category"
                                value={cat.id}
                                checked={category === cat.id}
                                onChange={() => setCategory(cat.id)}
                            />
                            {cat.label}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label>作業項目</label>
                <div className="checkbox-group">
                    {WORK_ITEMS.map(item => (
                        <div
                            key={item.id}
                            className={`checkbox-item ${workItems.includes(item.id) ? 'active' : ''}`}
                            onClick={() => toggleWorkItem(item.id)}
                        >
                            {workItems.includes(item.id) ? '☑' : '☐'} {item.label}
                        </div>
                    ))}
                </div>
            </div>

            <button type="submit" className="btn-primary">追加</button>
        </form>
    );
};

export default TaskForm;
