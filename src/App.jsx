import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import TodoForm from "./components/TodoForm/TodoForm.jsx";
import TodoList from "./components/TodoList/TodoList.jsx"
import FilterBar from './components/FilterBar/FilterBar.jsx';

function App() {
  //data utama tugas untuk disimpan di localStorage otomatis
  const [todos, setTodos] = useLocalStorage("todo_app_v1_item", []);
  //filter aktif, all, active, completed
  const [filter, setFilter] = useState("all");

  //fungsi menambahkan tugas baru
  const addTodo = (text) => {
    //buat variabel untuk membersikan teks dari spasi
    const cleanText = text.trim();
    if (!cleanText) return;

    // membuat ojek tugas
    const newTodo = {
      id: Date.now().toString(),
      text: cleanText,
      completed: false,
    };

    //update state todos dengan menambahkan tugas baru
    setTodos([...todos, newTodo]);
  };

  // fungsi untuk centang / batal centang tugas
  const handleToggleTodo = (id) => {
    const updateTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updateTodos);
  };

  //simpan hasil edit teks tugas
  const handleEditTodo = (id, newText) => {
    //buat variabel untuk membersikan teks dari spasi
    const cleanText = newText.trim();
    if (!cleanText) return;

    //update state todos dengan menambahkan tugas baru
    const updateTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, text: cleanText };
      }
      return todo;
    });

    //update state todos dengan hasil edit
    setTodos(updateTodos);
  };

  //fungsi hapus/delete todo
  const handleDeleteTodo = (id) => {
    const remainingTodos = todos.filter((todo) => {
      return todo.id !== id;
    });

    setTodos(remainingTodos);
  };

  //fungsi hapus semua tugas yg udah selesai
  const handleClearCompleted = () => {
    const activeTodos = todos.filter((todo) => {
      return !todo.completed;
    });

    setTodos(activeTodos);
  };

  //hitung daftar yg tampil sesuai filter
  const filteredTodos = todos.filter((todo) => {
    //kalau filter all, tampilkan semua
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // Hitung sisa tugas aktif & apakah ada yang selesai
  const activeCount = todos.filter((todo) => !todo.completed).length;
  const hasCompleted = todos.some((todo) => todo.completed);

  return (
    <>
      <main className="app-shell">
        <div className="app-card">
          <header className="app-header">
            <h1 className="app-title">Daily Todo List</h1>
            <p className="app-subtitle">Catat tugas harimu dengan rapih</p>
          </header>
          <TodoForm onAddTodo={addTodo} />

          {/* FILTER BAR */}
          <FilterBar
            activeCount={activeCount}
            Filter={filter}
            hasCompleted={hasCompleted}
            onFilterChange={setFilter}
            onClearCompleted={handleClearCompleted}
          />

          <TodoList
            filter={filter}
            onDeleteTodo={handleDeleteTodo}
            onEditTodo={handleEditTodo}
            onToggleTodo={handleToggleTodo}
            todos={filteredTodos}
          />

          {/* Informasi statistik tugas */}
          {/* <div className="todo-info">
            <p className="app-subtitle-info">Total tugas: {todos.length}</p>

            <p className="app-subtitle-info">Aktif: {activeCount}</p>

            <p className="app-subtitle-info">Tampil: {filteredTodos.length}</p>
          </div>

          {hasCompleted && (
            <button type="button" onClick={handleClearCompleted}>
              Clear Completed
            </button>
          )} */}
        </div>
      </main>
    </>
  );
}

export default App;
