import { SignInForm } from "#/modules/auth/sign-in-form";
import { TodoList } from "#/modules/dashboard/todo-list";
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { renderServerComponent } from "@tanstack/react-start/rsc";

const getGreeting = createServerFn().handler(async () => {
  const Renderable = await renderServerComponent(<TodoList />);
  return { Renderable };
});

export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async () => {
    const { Renderable } = await getGreeting();
    return { Greeting: Renderable };
  },
});

function HomePage() {
  const { Greeting } = Route.useLoaderData();

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <SignInForm />
      <Link to="/dashboard">Dashboard</Link>
      <div>{Greeting}</div>
    </div>
  );
}
