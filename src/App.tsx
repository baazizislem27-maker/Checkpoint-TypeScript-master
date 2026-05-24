import { useState } from 'react';
import './App.css';
import InputField from './components/InputField';
import TodoList from './components/TodoList';

export interface Todo{
  id: number;
  todo: string;
}
const App: React.FC = () => {
  const [todo, settodo] = useState<string>("");
  const [todods, settodods] = useState<Todo[]>([]);
  
  const handleDelete = (id: number) => {
    settodods(todods.filter(item => item.id !== id));
  };
  
  return (
    <div className="App">
      <h1>To-Do List App</h1>
      <h2 className="sous-titre">Manage your tasks efficiently!</h2>
      <InputField todo={todo} setTodo={settodo} todos={todods} setTodos={settodods} />
      <TodoList todos={todods} onDelete={handleDelete} />
    </div>
  );
}

export default App;
