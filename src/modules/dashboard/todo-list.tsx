import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Fragment, type FunctionComponent } from "react";
import { getTodosListFragmentInfiniteQueryOptions } from "./options-factories";
import { Button } from "#/ui/button/button";

export const TodoList: FunctionComponent = () => {
  //   const getTodosListFragmentQuery = useSuspenseQuery(
  //     getTodosListFragmentQueryOptions({ size: 5, start: 0 }),
  //   );

  const getTodosListFragmentQuery = useSuspenseInfiniteQuery(
    getTodosListFragmentInfiniteQueryOptions(),
  );

  const onMoreClick = async () => {
    await getTodosListFragmentQuery.fetchNextPage();
  };

  return (
    <div className="flex flex-col gap-4">
      <ul>
        {getTodosListFragmentQuery.data.pages.map((page: any) => (
          <Fragment key={page.args.start}>{page.Renderable}</Fragment>
        ))}
      </ul>
      <Button onClick={onMoreClick} type="button">
        More
      </Button>
    </div>
  );
};
