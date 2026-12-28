import { useState } from 'react'
import {useLocalStorage} from './hooks/useLocalStorage.js';



function App() {
  //data utama tugas untuk disimpan di localStorage otomatis
  const [todos, setTodos] = useLocalStorage("todo_app_v1_item" , []);
  //filter aktif, all, active, completed
 const [filter, setFilter] = useState("all");

 //fungsi menambahkan tugas baru
 const addTodo = (text) => {
  //buat variabel untuk membersikan teks dari spasi
  const cleanText = text.trim();
  if(!cleanText) return;

  // membuat ojek tugas 
  const newTodo = {
    id: Date.now().toString(),
    text: cleanText,
    completed: false
  } 

  //update state todos dengan menambahkan tugas baru
  setTodos([...todos, newTodo]);
 }

  return (
    <>

    </>
  )
}

export default App
