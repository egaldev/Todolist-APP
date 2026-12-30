import TodoItem from '../TodoItem/TodoItem.jsx';
import './TodoList.css';

const TodoList = ({
    todos, 
    filter,
    onToggleTodo, 
    onEditTodo,
    onDeleteTodo
}) => {
    //conditional rendering empty message
    if (todos.length === 0) {
        let emptyMessage = 'belum ada tugas, silahkan buat tugas terlebih dahulu';
        if (filter === 'active') {
            emptyMessage = 'Tidak ada tugas aktif';
        } else if (filter === 'completed') {
            emptyMessage = 'Belum ada tugas yang selesai';
        }

        return <p className='empty-message'>{emptyMessage}</p>
    }

    return (
        <ul className='todo-list'>
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggleTodo={onToggleTodo}
                    onEditTodo={onEditTodo}
                    onDeleteTodo={onDeleteTodo}
                />
            ))}
        </ul>
    )
}


export default TodoList