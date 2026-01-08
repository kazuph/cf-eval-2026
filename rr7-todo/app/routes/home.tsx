import type { Route } from "./+types/home";
import { Form, useFetcher } from "react-router";
import { getServerClient } from "../lib/api.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "RR7 Todo" },
    { name: "description", content: "React Router v7 Todo App" },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const client = getServerClient(context.cloudflare.env);
  const { todos } = await client.get("/api/todos");
  return { todos };
}

export async function action({ request, context }: Route.ActionArgs) {
  const client = getServerClient(context.cloudflare.env);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "add") {
    const title = formData.get("title") as string;
    await client.post("/api/todos", { json: { title } });
  } else if (intent === "toggle") {
    const id = formData.get("id") as string;
    const completed = formData.get("completed") === "1" ? 0 : 1;
    await client.put("/api/todos/:id", { 
        params: { id },
        json: { completed } 
    });
  } else if (intent === "delete") {
    const id = formData.get("id") as string;
    await client.delete("/api/todos/:id", { params: { id } });
  }
  return null;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { todos } = loaderData;
  const fetcher = useFetcher();

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">React Router v7 Todo</h1>
      
      <Form method="post" className="flex gap-2 mb-4">
        <input name="title" className="border p-2 flex-1 rounded" placeholder="New Todo" required />
        <button type="submit" name="intent" value="add" className="bg-blue-500 text-white p-2 rounded cursor-pointer">Add</button>
      </Form>

      <ul className="space-y-2">
        {todos.map(todo => (
          <li key={todo.id} className="flex items-center gap-2 border p-2 rounded shadow-sm">
            <fetcher.Form method="post" className="flex-1 flex items-center gap-2">
              <input type="hidden" name="id" value={todo.id} />
              <input type="hidden" name="completed" value={todo.completed} />
              <button type="submit" name="intent" value="toggle" className="cursor-pointer">
                {todo.completed ? "✅" : "⬜"}
              </button>
              <span className={todo.completed ? "line-through text-gray-500" : ""}>{todo.title}</span>
            </fetcher.Form>
            <fetcher.Form method="post">
              <input type="hidden" name="id" value={todo.id} />
              <button type="submit" name="intent" value="delete" className="text-red-500 cursor-pointer">🗑️</button>
            </fetcher.Form>
          </li>
        ))}
      </ul>
    </div>
  );
}
