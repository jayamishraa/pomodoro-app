import React, { useState } from 'react'

const Tasks = () => {
    const [newTask, setNewTask] = useState('');
    const [activeTask, setActiveTask] = useState('No active task');
    const [tasks, setTasks] = useState([
        {
            id: 1, 
            value: "sample task1",
            done: false
        },
        {
            id: 2, 
            value: "sample task2",
            done: false
        }       
    ]);

    const addNewTask = (value) => {
        if(value == '') return;
        setTasks(oldTasks => [...oldTasks, {
            id: Math.floor(Math.random() * 1_000_000_000),
            value: value,
            done: false
        }])
        setNewTask('');
    }

    const markDone = (id) => {
        setTasks(prev => {
            const updated = prev.map(task =>
                task.id === id ? { ...task, done: true } : task
            );
            return [
                ...updated.filter(t => !t.done),
                ...updated.filter(t => t.done)
            ];
        });
        if(activeTask === id) setActiveTask('No active task');
    }

    const editTask = (id, value) => {
        const v = prompt('Edit task', value);
        if(!v) return;
        setTasks(prev =>
            prev.map(task =>
                task.id === id ? { ...task, value: v } : task
            )
        );
    }

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
        if(activeTask === id) setActiveTask('No active task');
    }

  return (
    <div>
        <div
            className="relative flex items-center justify-between px-5 py-4 rounded-2xl
                bg-gradient-to-r from-emerald-500/25 to-cyan-500/25
                backdrop-blur-xl
                border border-emerald-400/40
                shadow-[0_0_35px_rgba(16,185,129,0.35)]
                transition m-3"
            >
            <span
                className="pointer-events-none absolute inset-0 rounded-2xl
                bg-gradient-to-r from-emerald-400/10 to-cyan-400/10
                blur-lg animate-pulse"
            />
            <p className="relative text-white text-sm font-semibold break-words flex items-center gap-3">
                <span
                    className="shrink-0 w-2.5 h-2.5 rounded-full
                    bg-emerald-400 animate-pulse"
                />
                <span className="leading-snug">
                    {tasks.find(task => task.id === activeTask)?.value || 'No active task'}
                </span>
            </p>

            { activeTask !== "No active task" && <div className="relative flex gap-2 shrink-0">
                <button className="px-3 py-1 rounded-lg text-xs font-medium
                bg-emerald-500/30 text-emerald-200 hover:bg-emerald-500/40 transition"
                onClick={() => markDone(activeTask)}>
                done
                </button>

                <button className="px-3 py-1 rounded-lg text-xs font-medium
                bg-blue-500/30 text-blue-200 hover:bg-blue-500/40 transition"
                onClick={() => editTask(activeTask, tasks.find(t => t.id === activeTask)?.value)}>
                edit
                </button>

                <button className="px-3 py-1 rounded-lg text-xs font-medium
                bg-red-500/30 text-red-200 hover:bg-red-500/40 transition"
                onClick={() => deleteTask(activeTask)}>
                ✕
                </button>
            </div> }
        </div> 

        <div className="flex gap-3 mt-4 m-4">
            <input
                type="text"
                placeholder="Enter new task"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 backdrop-blur text-white placeholder-white/50 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
            <button className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition" onClick={  ()=> addNewTask(newTask)}>
                Add Task
            </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto pr-2">
        {tasks
            .filter(task => task.id !== activeTask)
            .map((task, i) => (
            <div
            key={i}
            className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/10 shadow-sm hover:bg-white/15 transition m-2"
            >
            <p
                className={`text-white text-sm font-medium break-words ${task.done ? 'line-through text-white/40' : ''}`}
                onDoubleClick={() => !task.done && setActiveTask(task.id)}
            >
                {task.value}
            </p>

            <div className="flex gap-2 shrink-0">
                {!task.done && (
                <button className="px-3 py-1 rounded-lg text-xs bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition"
                onClick={() => markDone(task.id)}>
                done
                </button>
                )}
                <button className="px-3 py-1 rounded-lg text-xs bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition"
                onClick={() => editTask(task.id, task.value)}>
                edit
                </button>
                <button className="px-3 py-1 rounded-lg text-xs bg-red-500/20 text-red-300 hover:bg-red-500/30 transition"
                onClick={() => deleteTask(task.id)}>
                ✕
                </button>
            </div>
            </div>
        ))}
        </div>
    </div>
  )
}

export default Tasks
