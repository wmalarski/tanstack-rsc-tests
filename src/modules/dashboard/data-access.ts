import * as v from "valibot";

export type TodoModel = {
  id: string;
  done: boolean;
  text: string;
};

const todos: TodoModel[] = [];

const withDelay = <T>(value: T, timeout = 100): Promise<T> => {
  return new Promise<T>((resolve) => setTimeout(() => resolve(value), timeout));
};

export const getTodosSchema = v.object({
  start: v.number(),
  size: v.number(),
});

export type GetTodosArgs = v.InferOutput<typeof getTodosSchema>;

export const getTodos = (args: GetTodosArgs) => {
  return withDelay(todos.slice(args.start, args.start + args.size));
};

export const pushTodoSchema = v.object({
  id: v.string(),
  text: v.string(),
});

export type PushTodoArgs = v.InferOutput<typeof pushTodoSchema>;

export const pushTodo = (args: PushTodoArgs) => {
  return withDelay(todos.push({ ...args, done: false }));
};

export const removeTodoSchema = v.object({
  id: v.string(),
});

export type RemoveTodoArgs = v.InferOutput<typeof removeTodoSchema>;

export const removeTodo = (args: RemoveTodoArgs) => {
  const index = todos.findIndex((todo) => todo.id === args.id);
  return withDelay(todos.splice(index, 1));
};

export const updateTodoSchema = v.object({
  id: v.string(),
  text: v.optional(v.string()),
  done: v.optional(v.boolean()),
});

export type UpdateTodoArgs = v.InferOutput<typeof updateTodoSchema>;

export const updateTodo = (args: UpdateTodoArgs) => {
  const index = todos.findIndex((todo) => todo.id === args.id);
  return withDelay(todos.splice(index, 1, { ...todos[index], ...args }));
};
