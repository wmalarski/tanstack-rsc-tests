import { TodoListFragment } from "#/modules/dashboard/todo-list";
import { mutationOptions, QueryClient, queryOptions } from "@tanstack/react-query";
import {
  getTodosSchema,
  pushTodo,
  pushTodoSchema,
  removeTodo,
  removeTodoSchema,
  updateTodo,
  updateTodoSchema,
  type GetTodosArgs,
  type PushTodoArgs,
  type RemoveTodoArgs,
  type UpdateTodoArgs,
} from "./data-access";
import { createServerFn } from "@tanstack/react-start";
import { renderServerComponent } from "@tanstack/react-start/rsc";

const getTodoListFragmentServerFunction = createServerFn()
  .inputValidator(getTodosSchema)
  .handler(async ({ data }) => {
    const Renderable = await renderServerComponent(<TodoListFragment args={data} />);
    return { Renderable };
  });

export const getTodosListFragmentQueryOptions = (args: GetTodosArgs) => {
  return queryOptions({
    queryKey: ["getTodosListFragment", args] as const,
    queryFn: (context) => getTodoListFragmentServerFunction({ data: context.queryKey[1] }),
  });
};

const invalidateGetTodosListFragmentQuery = (client: QueryClient) => {
  return client.invalidateQueries({
    queryKey: getTodosListFragmentQueryOptions({ size: 0, start: 0 }).queryKey.slice(0, 1),
  });
};

const pushTodoServerFunction = createServerFn({ method: "POST" })
  .inputValidator(pushTodoSchema)
  .handler(({ data }) => pushTodo(data));

export const pushTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (context: PushTodoArgs) => pushTodoServerFunction({ data: context }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};

const removeTodoServerFunction = createServerFn({ method: "POST" })
  .inputValidator(removeTodoSchema)
  .handler(({ data }) => removeTodo(data));

export const removeTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (context: RemoveTodoArgs) => removeTodoServerFunction({ data: context }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};

const updateTodoServerFunction = createServerFn({ method: "POST" })
  .inputValidator(updateTodoSchema)
  .handler(({ data }) => updateTodo(data));

export const updateTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (context: UpdateTodoArgs) => updateTodoServerFunction({ data: context }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};
