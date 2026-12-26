import Layout from "./components/Layout";
import { pages } from "./pages/Home";
import { sections } from "./routes";

const path = location.pathname.replace(/\/?$/, "/");
const legacy = sections.find(s => s.path === path && path !== "/");
if (legacy) location.replace("/#" + legacy.key);

export default function App() {
  if (path === "/admin/") {
    location.replace("https://malumela-publishing.useemid10521.chatgpt.site/");
    return null;
  }
  return <Layout>{sections.map(({key}) => {
    const Section = pages[key];
    return <Section key={key} />;
  })}</Layout>;
}
