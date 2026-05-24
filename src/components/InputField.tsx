import React from 'react'
import { Todo } from '../App';

interface Props {
todo: string;
setTodo: React.Dispatch<React.SetStateAction<string>>;
todos: Todo[];
setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const InputField = ({ todo, setTodo, todos, setTodos }: Props) => {
    const handleAdd = () => {
        if (todo.trim()) {
            setTodos([...todos, { id: Math.random(), todo: todo.trim() }]);
            setTodo("");
        }
    }
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    }
    
  return (
      <div className='input'>
      <input 
        type="text" 
        placeholder='Enter a new task...' 
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default InputField
