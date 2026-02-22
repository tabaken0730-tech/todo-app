import React, { useState, useEffect } from 'react';
import { getTasks, addTask, updateTask } from './utils/storage';
import {
    getToday,
    getNextBusinessDay,
    getLastBusinessDayOfWeek,
    getLastBusinessDayOfMonth,
    isOverdue,
    isHoliday,
    formatDisplayDate,
    formatToSimpleDate
} from './utils/dateUtils';
import { isWeekend } from 'date-fns';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './styles/index.css';

const App = () => {
    const [tasks, setTasks] = useState([]);
    const [activeTab, setActiveTab] = useState('today');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setLoading(true);
        const data = await getTasks();
        setTasks(data);
        setLoading(false);
    };

    const handleAddTask = async (formData) => {
        const today = getToday();
        let dueDate = today;

        if (formData.category === 'today') {
            if (isWeekend(today) || isHoliday(today)) {
                dueDate = getNextBusinessDay(today);
            }
        } else if (formData.category === 'week') {
            dueDate = getLastBusinessDayOfWeek(today);
        } else if (formData.category === 'month') {
            dueDate = getLastBusinessDayOfMonth(today);
        }

        const newTask = {
            title: formData.title,
            category: formData.category,
            due_date: formatToSimpleDate(dueDate),
            reply: formData.workItems.includes('reply'),
            process: formData.workItems.includes('process'),
            form: formData.workItems.includes('form'),
            upload: formData.workItems.includes('upload'),
        };

        await addTask(newTask);
        fetchTasks();
    };

    const handleCompleteTask = async (id) => {
        await updateTask(id, {
            completed: true,
            completed_at: new Date().toISOString()
        });
        fetchTasks();
    };

    const handleRestoreTask = async (id) => {
        await updateTask(id, {
            completed: false,
            completed_at: null
        });
        fetchTasks();
    };

    const handleToggleWorkItem = async (taskId, field) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        await updateTask(taskId, {
            [field]: !task[field]
        });
        fetchTasks();
    };

    const filteredTasks = tasks.filter(task => {
        if (activeTab === 'history') return task.completed;
        if (task.completed) return false;
        return task.category === activeTab;
    });

    const getTabLabel = (id) => {
        const labels = {
            today: '当日',
            week: '今週',
            month: '今月',
            history: '履歴'
        };
        const today = getToday();
        const displayToday = (isWeekend(today) || isHoliday(today))
            ? getNextBusinessDay(today)
            : today;

        const date = {
            today: formatDisplayDate(displayToday),
            week: formatDisplayDate(getLastBusinessDayOfWeek()),
            month: formatDisplayDate(getLastBusinessDayOfMonth())
        };
        return id === 'history' ? labels[id] : `${labels[id]} (${date[id]})`;
    };

    const hasOverdue = tasks.some(task => !task.completed && isOverdue(task.due_date));

    return (
        <div className="app-container">
            <header>
                <h1 style={{
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    color: hasOverdue ? '#ef4444' : 'inherit',
                    transition: 'color 0.3s ease'
                }}>KEN営業ToDo</h1>
            </header>

            <div className="glass" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <TaskForm onAdd={handleAddTask} />
            </div>

            <div className="tabs">
                {['today', 'week', 'month', 'history'].map(id => (
                    <div
                        key={id}
                        className={`tab ${activeTab === id ? 'active' : ''}`}
                        onClick={() => setActiveTab(id)}
                    >
                        {getTabLabel(id)}
                    </div>
                ))}
            </div>

            {loading ? (
                <div className="empty-state">読み込み中...</div>
            ) : (
                <TaskList
                    tasks={filteredTasks}
                    onComplete={handleCompleteTask}
                    onRestore={handleRestoreTask}
                    onToggleWorkItem={handleToggleWorkItem}
                    isHistory={activeTab === 'history'}
                />
            )}
        </div>
    );
};

export default App;
