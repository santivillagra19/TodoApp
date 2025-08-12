import { useState } from "react";
import { Todos } from "./components/Todos";
import type { FilterValue, Todo } from "./types";
import { TODO_FILTERS } from "./consts";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

const mockTodos: Todo[] = [
  {
    id: 1,
    title: "Estudiar para Base de datos",
    completed: true,
  },
  {
    id: 2,
    title: "Salir a trotar 5km",
    completed: false,
  },
  {
    id: 3,
    title: "Aprender React con Typescript",
    completed: false,
  },
];

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [filterSelected, setFilterSelected] = useState<FilterValue>(TODO_FILTERS.ALL);

  const handleRemove = (id: number): void => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  type TodoToggle = Pick<Todo, 'id' | 'completed'>
  const handleCompleted = ({ id, completed }: TodoToggle): void => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed } : todo
      )
    );
  };

  const handleFilterChange = (filter: FilterValue): void => {
    setFilterSelected(filter);
  }

  const handleRemoveCompleted = (): void => {
    const newTodos = todos.filter(todo => !todo.completed);
    setTodos(newTodos);
  }

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.length - activeCount;

  const filteredTodos = todos.filter(todo => {
    if (filterSelected === TODO_FILTERS.ACTIVE) return !todo.completed;
    if (filterSelected === TODO_FILTERS.COMPLETED) return todo.completed;
    return true;
  })

  const handleAddTodo = (title: string): void => {
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    const newTodo = {
      id: newId,
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };


  return (
    <div className="todoapp">
      <Header saveTodo={handleAddTodo}></Header>
      <Todos
        onToggleCompletedTodo={handleCompleted}
        todos={filteredTodos}
        onRemoveTodo={handleRemove}
      />
      <Footer
        activeCount={activeCount}
        completedCount={completedCount}
        filterSelected={filterSelected}
        onClearCompleted={handleRemoveCompleted}
        handleFilterChange={handleFilterChange}
      />
    </div>
  );
};

export default App;
