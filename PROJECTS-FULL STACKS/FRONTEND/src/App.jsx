import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // fetch all todos when component mounts
  useEffect(() => {
    axios.get("http://localhost:5000/todos")
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  }, []);

  // add new todo
  const addTodo = async () => {
    if (!text) return;
    try {
      const res = await axios.post("http://localhost:5000/todos", { text });
      setTodos([...todos, res.data]); // add new todo to state
      setText(""); // clear input
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo App</h2>
      <input 
        value={text} 
        onChange={e => setText(e.target.value)} 
        placeholder="Enter todo" 
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(t => <li key={t._id}>{t.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
