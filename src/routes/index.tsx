import { CreateTodoForm } from "#/modules/dashboard/create-todo-form";
import { TodoList } from "#/modules/dashboard/todo-list";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense } from "react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <CreateTodoForm />
      <Link to="/dashboard">Dashboard</Link>
      <Suspense>
        <TodoList />
      </Suspense>
    </div>
  );
}
