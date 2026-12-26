import React from "react";
import Layout from "./components/Layout";
import { pages } from "./pages/Home";
import { sections } from "./routes";

const Admin = import.meta.env.DEV ? React.lazy(() => import("./pages/Admin")) : null;
const path = location.pathname.replace(/\/?$/, "/");
const legacy = sections.find(s => s.path === path && path !== "/");
if (legacy) location.replace("/#" + legacy.key);

export default function App() {
  if (Admin && path === "/admin/") {
    return <React.Suspense fallback="Loading..."><Admin /></React.Suspense>;
  }
  return <Layout>{sections.map(({key}) => {
    const Section = pages[key];
    return <Section key={key} />;
  })}</Layout>;
}
