import { useState } from 'react'
import './App.css'
import AddTodo from './comonents/AddTodo'
import Todos from './comonents/Todo'

function App() {
  const [editingTodo, setEditingTodo] = useState(null); // to hold todo being edited

  const handleEdit = (todo) => {
    setEditingTodo(todo); // pass selected todo to AddTodo
  };

  const cancelEdit = () => {
    setEditingTodo(null); // reset editing mode after update
  };

  return (
    <>
      <AddTodo editingTodo={editingTodo} cancelEdit={cancelEdit} />
      <Todos onEdit={handleEdit} />
    </>
  );
}

export default App;
