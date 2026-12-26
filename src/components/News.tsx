import { useEffect, useState } from "react";

type Update = { date:string; source:string; title:string; body:string; links:{label:string; url:string}[] };

export default function News() {
  const [updates,setUpdates] = useState<Update[]>([]);
  useEffect(()=>{
    fetch("/news.json",{cache:"no-cache"}).then(r=>r.json()).then(data=>{
      if(Array.isArray(data)) setUpdates(data);
    }).catch(()=>setUpdates([]));
  },[]);
  return (
    <section id="news" aria-labelledby="news-heading" className="border-t py-16 text-neutral-900">
      <div className="mx-auto max-w-6xl px-4">
        <h2 id="news-heading" className="font-serif text-4xl font-bold mb-8">News &amp; Updates</h2>
        <p className="mb-5 text-sm text-neutral-600">Official letters require ChatGPT sign-in and access to the project archive.</p>
        <div className="divide-y border-y">
          {updates.map(({ date, source, title, body, links }) => (
            <article key={date+title} className="grid md:grid-cols-4 gap-3 md:gap-8 py-7">
              <div>
                <p className="font-semibold">{date}</p>
                <p className="mt-1 text-sm text-neutral-600">{source}</p>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-serif text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{body}</p>
                <div className="mt-4 flex flex-wrap gap-5">
                  {links?.filter(link=>link.url.startsWith("https://")).map(link=>
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">{link.label} letter ↗</a>)}
                </div>
              </div>
            </article>
          ))}
        </div>
        <h3 className="mt-8 font-serif text-2xl font-semibold">Project Brochures</h3>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4 font-medium underline underline-offset-4">
          <a href="https://www.scribd.com/document/873020427/Malumela-Seti-Nadi-PHP-Changed2" target="_blank" rel="noopener noreferrer">
            Malumela Seti Nadi · Scribd ↗
          </a>
          <a href="https://www.scribd.com/document/873020437/Maakali-Seti-Cascade-PHP-Changed2" target="_blank" rel="noopener noreferrer">
            Maakali Seti Cascade · Scribd ↗
          </a>
        </div>
      </div>
    </section>
  );
}
