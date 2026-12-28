import {useState} from 'react';
import './TodoForm.css';


const TodoForm = ({onAddTodo}) => {
    //membuat useState untuk menyimpan data teks input 
    const [text , setText] = useState('');

    //buat handle submit
    const handleSubmit = (event) => {
        event.preventDefault();

        //buuat variabel untuk membersihkan teks dari spasi
        const cleanText = text.trim(); 
        if(!cleanText) return;

        //panggil fungsi onAddTodo dari props untuk menambahkan todo baru
        onAddTodo(cleanText);
        //reset input setelah submit
        setText('');

    }


    return(
        <>
            <form className="todo-form" onSubmit={handleSubmit}>
                <label htmlFor="todo-input" className="sr-only">
                    Tambah tugas baru
                </label>

                <input
                    id="todo-input"
                    type="text"
                    className="todo-input"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    placeholder="Masukkan tugas baru"
                />

                <button className="todo-add-btn" type="submit">
                    Tambah
                </button>
            </form>
        </>
    )
}



export default TodoForm;