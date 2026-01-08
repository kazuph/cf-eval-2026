import { render } from 'hono/jsx/dom'
import { useState, useEffect } from 'hono/jsx'
import { createRestClient } from 'hono-typed-rest'
import type { AppType } from './api'
import type { Todo } from './types'

const client = createRestClient<AppType>({
  baseUrl: window.location.origin + '/api'
})

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')

  useEffect(() => {
    client.get('/todos').then(res => setTodos(res as unknown as Todo[]))
  }, [])

  const addTodo = async (e: Event) => {
    e.preventDefault()
    if (!input) return
    const newTodo = await client.post('/todos', { json: { title: input } })
    setTodos([newTodo as unknown as Todo, ...todos])
    setInput('')
  }

  const toggleTodo = async (todo: Todo) => {
    const newCompleted = todo.completed ? 0 : 1
    const updated = await client.put('/todos/:id', { 
        params: { id: todo.id.toString() },
        json: { completed: newCompleted }
    })
    setTodos(todos.map(t => t.id === todo.id ? updated as unknown as Todo : t))
  }

  const deleteTodo = async (id: number) => {
    await client.delete('/todos/:id', { params: { id: id.toString() } })
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Hono SSR Todo</h1>
      
      <form onSubmit={addTodo} className="flex gap-2 mb-4">
        <input 
          value={input}
          onInput={(e) => setInput((e.target as HTMLInputElement).value)}
          className="border p-2 flex-1 rounded" 
          placeholder="New Todo" 
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded cursor-pointer">Add</button>
      </form>

      <ul className="space-y-2">
        {todos.map(todo => (
          <li key={todo.id} className="flex items-center gap-2 border p-2 rounded shadow-sm">
            <div className="flex-1 flex items-center gap-2">
              <button onClick={() => toggleTodo(todo)} className="cursor-pointer">
                {todo.completed ? "✅" : "⬜"}
              </button>
              <span className={todo.completed ? "line-through text-gray-500" : ""}>{todo.title}</span>
            </div>
            <button onClick={() => deleteTodo(todo.id)} className="text-red-500 cursor-pointer">🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

render(<App />, document.getElementById('app')!)
