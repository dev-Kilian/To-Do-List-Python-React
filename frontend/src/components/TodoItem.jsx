import { Link } from "react-router-dom";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between gap-2 border border-slate-900 rounded px-3 py-2">
      <div className="flex gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="flex"
        />

        <div className="flex flex-col items-start">
          <span
            className={
              "text-xl font-bold" +
              (todo.completed ? " line-through text-slate-400" : "")
            }
          >
            {todo.title}
          </span>

          <span
            className={
              "text-sm" +
              (todo.completed ? " line-through text-slate-400" : "")
            }
          >
            {todo.description}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* <Link
          to={`/todo/${todo.id}`}
          className="text-xs bg-blue-500 hover:bg-blue-800 text-white font-bold rounded py-2 px-4"
        >
          Ver
        </Link> */}
        <button
          onClick={() => onDelete(todo.id)}
          className="text-xs bg-red-500 hover:bg-red-800 text-white font-bold rounded py-2 px-4 hover:cursor-pointer"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
