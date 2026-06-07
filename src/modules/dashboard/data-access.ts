export type TodoModel = {
  id: string;
  done: boolean;
  text: string;
};

const todos: TodoModel[] = [];

const withDelay = <T>(value: T, timeout = 100): Promise<T> => {
  return new Promise<T>((resolve) => setTimeout(() => resolve(value), timeout));
};

type GetTodosArgs = {
  start: number;
  size: number;
};

export const getTodos = (args: GetTodosArgs) => {
  return withDelay(todos.slice(args.start, args.start + args.size));
};

type PushTodoArgs = {
  id: string;
  text: string;
};

export const pushTodo = (args: PushTodoArgs) => {
  return withDelay(todos.push({ ...args, done: false }));
};

type RemoveTodoArgs = {
  id: string;
};

export const removeTodo = (args: RemoveTodoArgs) => {
  const index = todos.findIndex((todo) => todo.id === args.id);
  return withDelay(todos.splice(index, 1));
};

type UpdateTodoArgs = {
  id: string;
  done?: boolean;
  text?: string;
};

export const updateTodo = (args: UpdateTodoArgs) => {
  const index = todos.findIndex((todo) => todo.id === args.id);
  return withDelay(todos.splice(index, 1, { ...todos[index], ...args }));
};
