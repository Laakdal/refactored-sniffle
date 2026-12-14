import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

function describeError(error: unknown) {
  if (isRouteErrorResponse(error)) {
    return error.status === 404
      ? { title: "404", details: "The requested page could not be found." }
      : { title: "Error", details: error.statusText || "Request failed." };
  }
  if (import.meta.env.DEV && error instanceof Error) {
    return { title: "Error", details: error.message, stack: error.stack };
  }
  return { title: "Error", details: "An unexpected error occurred." };
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { title, details, stack } = describeError(error);
  return (
    <main className="error">
      <h1>{title}</h1>
      <p>{details}</p>
      {stack ? (
        <pre>
          <code>{stack}</code>
        </pre>
      ) : null}
    </main>
  );
}
