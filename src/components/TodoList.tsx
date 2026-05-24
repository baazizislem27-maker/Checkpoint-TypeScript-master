import React from 'react'
import { Todo } from '../App';
import './TodoList.css';

interface Props{
    todos: Todo[],
    onDelete?: (id: number) => void
}

const TodoList = ({ todos, onDelete }: Props) => {
  return (
    <div className='todo-container'>
        {todos.length === 0 ? (
          <div className='empty-state'>
            <p>No tasks yet. Add one to get started and manage your tasks!</p>
          </div>
        ) : (
          <div className='todo-list'>
            {todos.map((el) => (
              <div key={el.id} className='todo-item'>
                <div className='todo-content'>
                  <span className='todo-text'>{el.todo}</span>
                </div>
                {onDelete && (
                  <button 
                    className='delete-btn' 
                    onClick={() => onDelete(el.id)}
                    title='Delete task'
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
    </div>
  )
}

export default TodoList
