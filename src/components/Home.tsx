'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './Header';
import TaskInput from './TaskInput';
import TaskList from './TaskList';
import styles from './Home.module.css'

interface Task{
    id: number;
    description: string;
    completed: boolean;
}

export default function Home(){
    const [tasks, setTasks]= useState<Task[]>([]);
    const [newTask, setNewTask]= useState('');
    const [loading, setLoading]= useState(true);

    const API_URL= 'http://localhost:8080/api/tasks';

    const fetchTasks=async()=> {
        try {
            const res= await axios.get(API_URL);
            setTasks(res.data);
        } catch (error) {
            console.error('Error fetching tasks: ', error);            
        } finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask=async()=>{
        if(!newTask.trim()) return;
        try{
            const res= await axios.post(API_URL, {description: newTask, completed: false});
            setTasks([...tasks, res.data]);
            setNewTask('');
        }catch(error){
            console.error('Error adding task: ', error);
        }
    };

    const toggleComplete= async(id: number)=> {
        const task= tasks.find(t=> t.id===id);
        if(!task) return;
        try{
            const res= await axios.put(`${API_URL}/${id}`, {...task, completed: ! task.completed});
            setTasks(tasks.map(t=> t.id === id ? res.data: t));
        }catch(error){
            console.error('Error updating the task: ',error);
        }
    };

    const deleteTask= async(id:number)=> {
        const task= tasks.find(t=> t.id===id);
        if(!task){
            console.error('Task not found');
        }try{
            await axios.delete(`${API_URL}/${id}`);
            setTasks(tasks.filter(t=>t.id !== id));
        }catch(error){
            console.error('Error deleting task: ',error);
        }
    };

    return(
        <div className={styles.container}>
            <div className={styles.card}>
                <Header />
                <TaskInput newTask= {newTask} setNewTask={setNewTask} addTask={addTask} />
                <TaskList tasks={tasks} onToggle={toggleComplete} onDelete={deleteTask} loading={loading} />  
            </div>
        </div>
    )
}