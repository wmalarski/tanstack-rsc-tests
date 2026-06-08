import { SignInForm } from "#/modules/auth/sign-in-form";
import { TodoListFragment } from "#/modules/dashboard/todo-list";
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { renderServerComponent } from "@tanstack/react-start/rsc";
import * as v from "valibot";

const getTodoListFragment = createServerFn()
  .inputValidator(v.object({ start: v.number() }))
  .handler(async ({ data }) => {
    const Renderable = await renderServerComponent(
      <TodoListFragment args={{ ...data, size: 5 }} />,
    );
    return { Renderable };
  });

export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async () => {
    const { Renderable } = await getTodoListFragment({ data: { start: 0 } });
    return { TodoListFragmentRsc: Renderable };
  },
});

function HomePage() {
  const { TodoListFragmentRsc } = Route.useLoaderData();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <SignInForm />
      <Link to="/dashboard">Dashboard</Link>
      <ul>{TodoListFragmentRsc}</ul>
    </div>
  );
}
