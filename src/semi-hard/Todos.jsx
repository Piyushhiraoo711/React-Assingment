import React, { useState } from "react";

function TodoItem({ task, deleteTask, toggleCompleted }) {
  function handleChange() {
    toggleCompleted(task.id);
  }


  return (
    <div
      className="todo-item"
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "8px",
      }}>
      <input type="checkbox" checked={task.completed} onChange={handleChange} />
      <p style={{color: '#888', textDecoration:'none'}}>{task.text}</p>
      <button onClick={() => deleteTask(task.id)}>X</button>
    </div>
  );
}

function Todos() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Play Football",
      completed: true,
    },
    {
      id: 2,
      text: "Play carom",
      completed: false,
    },
  ]);

  const [text, setText] = useState("");
  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setText("");
  }
  
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function toggleCompleted(id) {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, completed: !task.completed };
        } else {
          return task;
        }
      })
    );
  }
  return (
    <div className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleCompleted={toggleCompleted}
        />
      ))}
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => addTask(text)}>Add</button>
    </div>
  );
}
export default Todos;
