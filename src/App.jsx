import React, { useState, useEffect } from 'react';
import './index.css'; // Assuming you have a CSS file for styling

// Define the key for localStorage
const LOCAL_STORAGE_KEY = 'react-todo-list.tasks';

function TodoList() {
    // 1. Task State (useState)
    const [tasks, setTasks] = useState([]);
    // 2. Task Input State (useState)
    const [taskInput, setTaskInput] = useState('');

    // --- Data Loading (useEffect - Mount) ---
    // Loads tasks from localStorage when the component mounts.
    useEffect(() => {
        const storedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedTasks) {
            try {
                // Parse the stored JSON string back into a JavaScript object/array
                setTasks(JSON.parse(storedTasks));
            } catch (error) {
                console.error("Error parsing stored tasks:", error);
                setTasks([]); // Fallback to an empty array on error
            }
        }
    }, []); // Empty dependency array means this runs only ONCE after the initial render (Mount)

    // --- Data Saving (useEffect - Update) ---
    // Saves tasks to localStorage whenever the tasks state changes.
    useEffect(() => {
        // Stringify the tasks array and save it to localStorage
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]); // Dependency array includes 'tasks', so it runs on initial render AND every time 'tasks' changes

    // --- Functionality ---

    // 3. Handling Input (onChange)
    const handleInputChange = (e) => {
        setTaskInput(e.target.value);
    };

    // 4. Add a new task
    const handleAddTask = (e) => {
        e.preventDefault(); // Prevent form submission if used within a form
        const text = taskInput.trim();
        if (text === '') {
            return; // Don't add empty tasks
        }

        const newTask = {
            // Use a timestamp or a more robust unique ID generator (like uuid) in a real app
            id: Date.now(),
            text: text,
            isCompleted: false,
        };

        // Update the tasks state by adding the new task
        setTasks((prevTasks) => [...prevTasks, newTask]);
        // Clear the input field
        setTaskInput('');
    };

    // 5. Toggle a task's isCompleted status
    const handleToggleTask = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) => {
                if (task.id === id) {
                    // Create a new task object with the toggled status
                    return { ...task, isCompleted: !task.isCompleted };
                }
                return task;
            })
        );
        // The Data Saving useEffect hook will run automatically here
    };

    // 6. Delete a task
    const handleDeleteTask = (id) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
        // The Data Saving useEffect hook will run automatically here
    };

    return (
        <div className="todo-container">
            <h1>📝 Simple Persistent To-Do List</h1>
            <form onSubmit={handleAddTask} className="task-input-form">
                <input
                    type="text"
                    value={taskInput}
                    onChange={handleInputChange}
                    placeholder="Enter a new task..."
                />
                <button type="submit">Add Task</button>
            </form>

            <ul className="task-list">
                {tasks.length === 0 ? (
                    <p className="no-tasks">No tasks yet! Add one above.</p>
                ) : (
                    tasks.map((task) => (
                        <li key={task.id} className={task.isCompleted ? 'completed' : ''}>
                            <span
                                onClick={() => handleToggleTask(task.id)}
                                className="task-text"
                            >
                                {task.text}
                            </span>
                            <button
                                onClick={() => handleDeleteTask(task.id)}
                                className="delete-button"
                            >
                                &times;
                            </button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default TodoList;