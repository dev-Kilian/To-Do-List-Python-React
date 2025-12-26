import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  if (!todos.length) {
    return (
      <p className="text-sm text-slate-500">
        No tasks yet.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
