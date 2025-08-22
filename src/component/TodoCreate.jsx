import React from "react";
import { useState } from "react";
import Todo from "../data/Todo";


const TodoCreate  = ({createTodo}) => {
 const initial = 
  { 
  id: "" , 
  todo:  "",
  completed: false 
}
   
    const [formData ,  setFormData]  = useState(initial)
    const {todo} = formData

    const handleSubmit = (e) => {
      e.preventDefault();

       if(!formData.todo){
        console.log("data tidak boleh kosong");
     }else{
      createTodo(formData) 
     }

     setFormData(initial);
  
 
    }

    const handleChange = (e) => {
   
       setFormData({...formData  , [e.target.name] : e.target.value} )
    }
   return(
    <>

   <h1 className="text-center text-3xl sm:text-4xl font-bold mt-6 sm:mt-8">
  Todolist
</h1>

<div className="flex justify-center items-center m-4 sm:m-8">
  <form 
    onSubmit={handleSubmit} 
    className="flex flex-col sm:flex-row gap-3 w-full max-w-lg"
  >
    <input
      onChange={handleChange}
      value={todo}
      type="text"
      name="todo"
      placeholder="Add task"
      className="flex-1 p-2 rounded-md shadow-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
    />

    <button
      type="submit"
      className="bg-sky-400 px-4 py-2 rounded-md shadow-sm cursor-pointer hover:bg-sky-500 transition"
    >
      Add Task
    </button>
  </form>
</div>

    </>
   )
}


export default TodoCreate;