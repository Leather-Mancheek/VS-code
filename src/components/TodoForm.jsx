import { React, useState } from 'react';

function TodoForm({addTodo}) {
    const [text, setText] = useState('');

    const  handleSubmit = () => {
        if (text.trim()) {
            addTodo(text);
            setText('');
        }
    };

    return (
    <div className="todo-form">
        <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="todo-input"
        placeholder="Добавить задачу"
        />
        <button onClick={handleSubmit} className="todo-button">
            Добавить
        </button>
    </div>
    );
}

export default TodoForm;