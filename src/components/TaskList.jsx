import React from 'react';
import { isOverdue, formatDisplayDate } from '../utils/dateUtils';
import { CheckCircle, RotateCcw } from 'lucide-react';

const TaskCard = ({ task, onComplete, onRestore, onToggleWorkItem, isHistory }) => {
    const overdue = !task.completed && isOverdue(task.due_date);

    const workItems = [
        { id: 'reply', label: '要返信', active: task.reply },
        { id: 'process', label: '工程入力', active: task.process },
        { id: 'form', label: '申込書送付', active: task.form },
        { id: 'upload', label: 'データアップ', active: task.upload }
    ].filter(item => item.active);

    const categoryLabels = {
        today: '当日',
        week: '今週',
        month: '今月'
    };

    const allDone = workItems.length === 0 || workItems.every(item => task[`${item.id}_done`]);

    return (
        <div className={`glass task-card ${overdue ? 'overdue' : ''}`}>
            <div className="task-header">
                <div>
                    <span className="task-title">{task.title}</span>
                    <span className="task-date" style={{ marginLeft: '0.5rem' }}>
                        ({categoryLabels[task.category]} {formatDisplayDate(new Date(task.due_date))})
                    </span>
                </div>
                {isHistory && task.completed_at && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        完了: {new Date(task.completed_at).toLocaleString()}
                    </div>
                )}
            </div>

            <div className="work-items">
                {workItems.map(item => {
                    const isDone = task[`${item.id}_done`];
                    return (
                        <div
                            key={item.id}
                            className={`work-item ${isDone ? 'checked' : ''}`}
                            onClick={() => !isHistory && onToggleWorkItem(task.id, `${item.id}_done`)}
                            style={{ cursor: isHistory ? 'default' : 'pointer', userSelect: 'none' }}
                        >
                            {isDone ? '☑' : '☐'} {item.label}
                        </div>
                    );
                })}
            </div>

            <div className="task-actions">
                {isHistory ? (
                    <button className="btn-complete" onClick={() => onRestore(task.id)}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <RotateCcw size={14} /> 戻す
                        </div>
                    </button>
                ) : (
                    <button
                        className="btn-complete"
                        onClick={() => onComplete(task.id)}
                        disabled={!allDone}
                        style={{
                            opacity: allDone ? 1 : 0.5,
                            cursor: allDone ? 'pointer' : 'not-allowed',
                            background: allDone ? 'var(--primary)' : 'transparent',
                            color: allDone ? 'white' : 'var(--primary)'
                        }}
                    >
                        完了
                    </button>
                )}
            </div>
        </div>
    );
};

const TaskList = ({ tasks, onComplete, onRestore, onToggleWorkItem, isHistory }) => {
    if (tasks.length === 0) {
        return <div className="empty-state">タスクはありません</div>;
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={onComplete}
                    onRestore={onRestore}
                    onToggleWorkItem={onToggleWorkItem}
                    isHistory={isHistory}
                />
            ))}
        </div>
    );
};

export default TaskList;
