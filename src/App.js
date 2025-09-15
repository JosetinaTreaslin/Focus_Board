import React, { useState } from 'react';
import './App.css';
// TodoItem Component to render individual tasks
const TodoItem = ({ todo, handleDelete }) => {
return (
<div className="todo-item">
<span>{todo.text}</span>
<button onClick={() => handleDelete(todo.id)}>Delete</button>
</div>
);
};
// TodoList Component to render the list of tasks
const TodoList = ({ todos, handleDelete }) => {
return (
<div className="todo-list">
{todos.map((todo) => (
<TodoItem key={todo.id} todo={todo} handleDelete={handleDelete} />
))}
</div>
);
};
// InputForm Component to add new tasks
const InputForm = ({ addTodo }) => {
const [input, setInput] = useState('');
const handleInputChange = (e) => {
setInput(e.target.value);
};
const handleSubmit = (e) => {
e.preventDefault();
if (input.trim()) {
addTodo(input);
setInput( '');
}
};
return (
<form onSubmit={handleSubmit} className="input-form">
<input
type="text"
value={input}
onChange={handleInputChange}
placeholder="Enter a new task"
/>
<button type="submit">Add</button>
</form>
);
};
const App = () => {
const [todos, setTodos] = useState([]);
const addTodo = (text) => {
const newTodo = {
id: Date.now(),
text,
};
setTodos([...todos, newTodo]);
};
const handleDelete = (id) => {
setTodos(todos.filter(todo => todo.id !== id));
};
return (
<div className="App">
<h1>To-Do List</h1>
<InputForm addTodo={addTodo} />
<TodoList todos={todos} handleDelete={handleDelete} />
</div>
);
};
export default App;