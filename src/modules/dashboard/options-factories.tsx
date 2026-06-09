import { TodoListFragment } from "#/modules/dashboard/todo-list-fragment";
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
  .validator(getTodosSchema)
  .handler(async ({ data }) => {
    const Renderable = await renderServerComponent(<TodoListFragment args={data} />);
    return { Renderable };
  });

export const getTodosListFragmentQueryOptions = (args: GetTodosArgs) => {
  return queryOptions({
    queryKey: ["getTodosListFragment", args] as const,
    structuralSharing: false,
    queryFn: async (context) => {
      console.log("[getTodosListFragment]", context.queryKey, context.pageParam);
      const result = await getTodoListFragmentServerFunction({
        data: context.queryKey[1],
        signal: context.signal,
      });
      console.log("[Renderable]", result);
      return result.Renderable;
    },
  });
};

const invalidateGetTodosListFragmentQuery = (client: QueryClient) => {
  const options = getTodosListFragmentQueryOptions({ size: 0, start: 0 });
  const queryKey = options.queryKey.slice(0, 1);
  console.log("[queryKey]", queryKey);
  return client.invalidateQueries({ queryKey });
};

const pushTodoServerFunction = createServerFn({ method: "POST" })
  .validator(pushTodoSchema)
  .handler(({ data }) => pushTodo(data));

export const pushTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (args: PushTodoArgs) => pushTodoServerFunction({ data: args }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};

const removeTodoServerFunction = createServerFn({ method: "POST" })
  .validator(removeTodoSchema)
  .handler(({ data }) => removeTodo(data));

export const removeTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (args: RemoveTodoArgs) => removeTodoServerFunction({ data: args }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};

const updateTodoServerFunction = createServerFn({ method: "POST" })
  .validator(updateTodoSchema)
  .handler(({ data }) => updateTodo(data));

export const updateTodoMutationOptions = () => {
  return mutationOptions({
    mutationFn: (args: UpdateTodoArgs) => updateTodoServerFunction({ data: args }),
    onSuccess: async (_data, _variables, _result, context) =>
      invalidateGetTodosListFragmentQuery(context.client),
  });
};
