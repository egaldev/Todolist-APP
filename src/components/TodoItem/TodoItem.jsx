import { useState } from "react";
import "./TodoItem.css";

const TodoItem = ({
  // menerima 4 props
  todo,
  onToggleTodo,
  onEditTodo,
  onDeleteTodo,
}) => {
  //membuat 2 state mode edit dan penyimpanan draft
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(todo.text);

  //fungsi tombol edit
  function handleStartEdit() {
    setDraftText(todo.text);
    setIsEditing(true);
  }

  function handleSaveEdit() {
    const cleanText = draftText.trim();
    if (!cleanText) return;

    onEditTodo(todo.id, cleanText);
    setIsEditing(false);
  }

  //membuat fungsi cancel edit
  function handleCancelEdit() {
    setDraftText(todo.text);
    setIsEditing(false);
  }

  //membuat fungsi event triger tombol enter
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  }

  return (
    <>
      <li className={`todo-item ${todo.completed ? "is-completed" : ""}`}>
        {isEditing ? (
          <div className="todo-edit-row">
            <input
              type="text"
              className="todo-edit-input"
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Edit teks tugas"
            />
            <button
              type="button"
              className="todo-btn todo-btn-save"
              onClick={handleSaveEdit}
            >
              Simpan
            </button>
            <button
              type="button"
              className="todo-btn todo-btn-cancel"
              onClick={handleCancelEdit}
            >
              Batal
            </button>
          </div>
        ) : (
          <>
            <label className="todo-main">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => onToggleTodo(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
            </label>

            <div className="todo-actions">
              <button
                type="button"
                className="todo-btn todo-btn-edit"
                onClick={handleStartEdit}
              >
                Edit
              </button>
              <button
                type="button"
                className="todo-btn todo-btn-delete"
                onClick={() => onDeleteTodo(todo.id)}
                aria-label={`Hapus ${todo.text}`}
              >
                Hapus
              </button>
            </div>
          </>
        )}
      </li>
    </>
  );
};

export default TodoItem;
