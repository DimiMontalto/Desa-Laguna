import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  component: () => (
    <main className="container-x py-24">
      <h1 className="h2">Espace équipe Desa Laguna</h1>
      <a className="mt-6 inline-block underline" href="/signin-with-chatgpt?return_to=%2Fadmin">
        Se connecter avec ChatGPT
      </a>
    </main>
  ),
});
