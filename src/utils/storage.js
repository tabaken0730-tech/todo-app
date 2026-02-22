import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Supabase が設定されていない場合は null を返す
export const supabase = (SUPABASE_URL && SUPABASE_ANON_KEY)
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const LOCAL_STORAGE_KEY = 'obsidian_helix_tasks';

/**
 * タスクの取得
 */
export const getTasks = async () => {
    if (supabase) {
        const { data, error } = await supabase
            .from('tasks')
            .select('*')
            .order('created_at', { ascending: false });
        if (!error) return data;
    }

    // Fallback to localStorage
    const localData = localStorage.getItem(LOCAL_STORAGE_KEY);
    return localData ? JSON.parse(localData) : [];
};

/**
 * タスクの追加
 */
export const addTask = async (task) => {
    const newTask = {
        ...task,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        completed: false,
        completed_at: null
    };

    if (supabase) {
        const { data, error } = await supabase
            .from('tasks')
            .insert([newTask])
            .select();
        if (!error) return data[0];
    }

    // Fallback to localStorage
    const tasks = await getTasks();
    const updatedTasks = [newTask, ...tasks];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTasks));
    return newTask;
};

/**
 * タスクの更新 (完了・復元)
 */
export const updateTask = async (id, updates) => {
    if (supabase) {
        const { data, error } = await supabase
            .from('tasks')
            .update(updates)
            .eq('id', id)
            .select();
        if (!error) return data[0];
    }

    // Fallback to localStorage
    const tasks = await getTasks();
    const updatedTasks = tasks.map(t => t.id === id ? { ...t, ...updates } : t);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTasks));
    return updatedTasks.find(t => t.id === id);
};
