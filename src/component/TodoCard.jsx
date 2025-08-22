import React from "react";

const TodoCard = ({ data, Completed , Delete  , Undo }) => {
  const { todo, id, completed } = data;

  const handleSubmit = (e) => {
    e.preventDefault();
    Completed(id); 
  };

  return (

    
    <div className="flex justify-center items-center">
      {todo.length === 0 ? ('todo belum ada' ) : (
      <ul className="w-[500px] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-2xl">
        <li
          className="border border-gray-400 p-4 
          rounded-xl shadow-md mb-4 flex justify-between items-center"
        >
          <span className={completed ? "line-through text-gray-500 text-1xl" :
             "text-1xl"}>
            {todo}
          </span>
          {completed ? <div className="flex gap-4">
            <button onClick={() => Delete(id) } className="text-sm bg-red-400 px-3 py-1 rounded-lg
             cursor-pointer">delete</button>
            
              <button onClick={() => Undo(id)}  className="text-sm bg-sky-400 px-3 py-1 rounded-lg 
              cursor-pointer">undo</button>
          </div> :   <button
            onClick={handleSubmit}
            className="text-sm bg-green-200 px-3 py-1 rounded-lg cursor-pointer"
          >
            Completed
          </button> }
        
        </li>
      </ul>
      )}
      
    </div>
  );
};

export default TodoCard;
