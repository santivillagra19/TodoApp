export interface Todo {
    id: number
    title: string
    completed: boolean
}

export type TodoId = Pick<Todo, 'id'>
export type TodoTitle = Pick<Todo, 'title'>


export type TodoList = Todo[]
export type FilterValue = typeof TODO_FILTERS[keyof typeof TODO_FILTERS]