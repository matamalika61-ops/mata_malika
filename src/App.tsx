import React from "react";
import Layout from "./components/Layout";
import { pages } from "./pages/Home";
import { sections } from "./routes";

const Admin = import.meta.env.DEV ? React.lazy(() => import("./pages/Admin")) : null;
const path = location.pathname.replace(/\/?$/, "/");
const legacy = sections.find(s => "#" + s.key === location.hash);
if (path === "/" && legacy && legacy.key !== "home") location.replace(legacy.path);

export default function App() {
  if (Admin && path === "/admin/") {
    return <React.Suspense fallback="Loading..."><Admin /></React.Suspense>;
  }
  const section = sections.find(s => s.path === path);
  const Page = section && pages[section.key];
  return <Layout>{Page ? <Page /> : <a href="/">Return home</a>}</Layout>;
}
