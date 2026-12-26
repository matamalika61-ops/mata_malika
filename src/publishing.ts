import { useEffect, useState } from "react";

type Item = {
  kind: "News" | "Photo" | "Video" | "Advertisement";
  id: string;
  title: string;
  body: string;
  source: string;
  date: string;
  links: {label:string; url:string}[];
  url: string;
  type: string;
};

const origin = "https://malumela-publishing.useemid10521.chatgpt.site";
const feed: Promise<Item[]> = fetch(origin + "/feed", {
  credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(8000)
}).then(async response => {
  if (!response.ok) throw Error("Feed unavailable");
  const {items} = await response.json();
  return items.filter((item:Item) => item.kind === "News" ||
    item.url.startsWith(origin + "/files/") ||
    item.url.startsWith("https://www.matamalikaenergy.com.np/media/"));
}).catch(() => []);

export function usePublished() {
  const [items,setItems] = useState<Item[]>();
  useEffect(()=>{ void feed.then(setItems); },[]);
  return items;
}
