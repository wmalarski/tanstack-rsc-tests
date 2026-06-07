import type { FunctionComponent } from "react";
import { getTodos } from "./data-access";

const size = 5;

type TodoListFragmentProps = {
  start: number;
};

export const TodoListFragment: FunctionComponent<TodoListFragmentProps> = async ({ start }) => {
  const todos = await getTodos({ size, start });

  console.log("TodoList", todos);

  return (
    <>
      {todos.map((todo) => (
        <li key={todo.id}>
          <pre>{JSON.stringify(todo, null, 2)}</pre>
        </li>
      ))}
    </>
  );
};
