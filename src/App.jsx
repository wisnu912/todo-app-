import React, { useEffect  , useState } from "react";
import './App.css'
import TodoList from "./component/TodoList";
import TodoCreate from "./component/TodoCreate";

const App = () => {
    const [todos, setTodos] = useState(() => {
    // ⬇️ ambil dari localStorage waktu pertama kali render
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const createTodo = (newTodo) => {
    setTodos([
      ...todos,
      { ...newTodo, id: Math.floor(Math.random() * 777) },
    ]);
  };
 
  const Completed = (id) => {
    
      const completedUpdate  = todos.map((t) =>
        t.id === id ? { ...t, completed: true } : t
      )
    setTodos(completedUpdate);
  };

  const Delete = (id) =>  {
    const deleteData = todos.filter((td) => {
       return td.id != id;
    } 
  );
     setTodos(deleteData);
  }

  
  const Undo = (id) => {
  const undoData = todos.map((t) =>
    t.id === id ? { ...t, completed: false } : t
  );
  setTodos(undoData);
};


  return (
    <>
    
 
  <div className="p-6">
      <TodoCreate createTodo={createTodo}/>
      <TodoList
        todos={todos}
        Completed={Completed}
        Delete={Delete}
        Undo={Undo}
      />
    </div>
   
  
    </>
    
  );
};

export default App;
