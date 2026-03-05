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
import Navbar from "./components/Navbar";
import { Footer } from "./components/Footer";

export const meta = () => ([
    { title: "Desarrollo Web Integral" }
])

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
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
    return (
    <>
    <Navbar/>
    <main>
      <Outlet/>
    </main>
    <Footer/>    
    </>
  );
}
