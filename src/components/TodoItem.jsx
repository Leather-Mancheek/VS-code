import { motion } from 'framer-motion';

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <motion.li
      className="todo-item"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)} className="delete-button">
        Удалить
      </button>
    </motion.li>
  );
}

export default TodoItem;