import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Panta Web" },
    { name: "description", content: "Welcome to Panta Web!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
