import {useState} from 'react';
import "./TodoItem.css";


const TodoItem = ({
    // menerima 4 props
    todo, 
    onToggleTodo,
    onEditTodo, 
    onDeleteTodo
}) => {
    //membuat 2 state mode edit dan penyimpanan draft
    const [isEditing, setIsEditing] = useState(false);
    const [draftText, setDraftText] = useState(todo.text)

    //fungsi tombol edit
    function handleStartEdit() {
        setDraftText(todo.text);
        setIsEditing(true);
    }

    function handleSaveEdit() {
        const cleanText = draftText.trim();
        if(!cleanText) return

        onEditTodo(todo.id, cleanText);
        setIsEditing(false)
    }

    //membuat fungsi cancel edit
    function handleCancelEdit() {
        setDraftText(todo.text)
        setIsEditing(false);
    }

    //membuat fungsi event triger tombol enter
    function handleKeyDown(e) {
        if(e.key === "Enter") {
            handleSaveEdit();
        }else if(e.key === "Escape") {
            handleCancelEdit()
        }
    }


    return(
        <>
        
        </>
    )
}


export default TodoItem;