import type { FunctionComponent } from "react";
import { getTodos, type GetTodosArgs } from "./data-access";
import { RemoveTodoForm } from "./remove-todo-form";

type TodoListFragmentProps = {
  args: GetTodosArgs;
};

export const TodoListFragment: FunctionComponent<TodoListFragmentProps> = async ({ args }) => {
  const todos = await getTodos(args);

  return (
    <>
      {todos.map((todo) => (
        <li key={todo.id}>
          <pre>{JSON.stringify(todo, null, 2)}</pre>
          <RemoveTodoForm todoId={todo.id} />
        </li>
      ))}
    </>
  );
};
