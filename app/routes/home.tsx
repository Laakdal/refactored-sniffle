import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
  return [{ title: "refactored-sniffle" }];
}

export default function Home() {
  return (
    <main className="home">
      <h1>refactored-sniffle</h1>
    </main>
  );
}
