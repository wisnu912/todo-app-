import React from "react";
import TodoCard from "./TodoCard";

const TodoList = ({ todos, Completed, Delete, Undo }) => {
  return (
    <>

      <div className="flex justify-center items-center flex-col">
      
    <div className="mb-4 ">
      <div className="flex gap-4">
     <p>Todo  :  {todos.length > 0  ? todos.length : 0}</p> 
  
      </div>
     
    </div>
      {todos.length === 0 ? (
        <p className="text-gray-500 text-xl font-bold" >Todo belum ada</p>
      ) : (
        todos.map((t) => (
          <TodoCard
            key={t.id}
            data={t}
            Completed={Completed}
            Delete={Delete}
            Undo={Undo}
          />
        ))
      )}
    </div>
    </>
  
  );
};

export default TodoList;
