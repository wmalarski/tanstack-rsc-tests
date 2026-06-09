import { TodoListFragment } from "#/modules/dashboard/todo-list-fragment";
import {
  infiniteQueryOptions,
  mutationOptions,
  QueryClient,
  queryOptions,
} from "@tanstack/react-query";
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
    return { Renderable, args: data };
  });

export const getTodosListFragmentQueryOptions = (args: GetTodosArgs) => {
  return queryOptions({
    queryKey: ["getTodosListFragment", args] as const,
    structuralSharing: false,
    queryFn: (context) =>
      getTodoListFragmentServerFunction({
        data: context.queryKey[1],
        signal: context.signal,
      }),
  });
};

export const getTodosListFragmentInfiniteQueryOptions = () => {
  return infiniteQueryOptions({
    getNextPageParam: (_page, _allPages, lastPageParam) => lastPageParam + 5,
    initialPageParam: 0,
    queryKey: ["getTodosListFragmentInfinite"] as const,
    structuralSharing: false,
    queryFn: async (context) =>
      getTodoListFragmentServerFunction({
        data: { size: 5, start: context.pageParam },
        signal: context.signal,
      }),
  });
};

const invalidateGetTodosListFragmentQuery = (client: QueryClient) => {
  const options = getTodosListFragmentQueryOptions({ size: 0, start: 0 });
  const queryKey = options.queryKey.slice(0, 1);

  const options2 = getTodosListFragmentInfiniteQueryOptions();

  return Promise.all([
    client.invalidateQueries({ queryKey }),
    client.invalidateQueries({ queryKey: options2.queryKey }),
  ]);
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
