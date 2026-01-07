import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import HomePage from "~/homepage/HomePage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <QueryClientProvider client={new QueryClient()}>
       <HomePage />
     </QueryClientProvider>;
}
