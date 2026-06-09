import { useSuspenseQuery } from "@tanstack/react-query";
import type { FunctionComponent } from "react";
import { getTodosListFragmentQueryOptions } from "./options-factories";

export const TodoList: FunctionComponent = () => {
  const getTodosListFragmentQuery = useSuspenseQuery(
    getTodosListFragmentQueryOptions({ size: 5, start: 0 }),
  );

  return <ul>{getTodosListFragmentQuery.data?.Renderable}</ul>;
};
