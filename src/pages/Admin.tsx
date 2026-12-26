import { useEffect, useState } from "react";
import { ArrowUp, Trash2, LogOut, Waves } from "lucide-react";
import { api, Slide } from "../slides";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const [status,setStatus] = useState<{setup:boolean; loggedIn:boolean}>();
  const [items,setItems] = useState<Slide[]>([]);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const [ad,setAd] = useState(true);
  const [file,setFile] = useState<File>();
  const [preview,setPreview] = useState("");
  useEffect(()=>{
    if (!file) return;
    const src = URL.createObjectURL(file);
    setPreview(src);
    return ()=>URL.revokeObjectURL(src);
  },[file]);
  async function refresh() {
    const state = await api("status");
    setStatus(state);
    if(state.loggedIn) setItems(await api("slides"));
  }
  async function run(action:()=>Promise<void>) {
    setBusy(true);
    setError("");
    try { await action(); }
    catch(e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  useEffect(()=>{void run(refresh)},[]);
  const field = "block w-full mt-2 border border-gray-300 rounded-md p-3 text-base font-normal";
  return <div className="min-h-screen bg-stone-50 text-royal-blue">
    <header className="bg-royal-blue text-white">
      <div className="max-w-5xl mx-auto flex gap-3 items-center p-5">
        <Waves className="text-law-gold"/><b className="font-serif text-xl mr-auto">Malumela</b>
        <a href="/" target="_blank" rel="noreferrer" className="text-sm">View site</a>
        {status?.loggedIn && <button title="Sign out" disabled={busy} onClick={()=>run(async()=>{
          await api("logout",""); setFile(undefined); await refresh();
        })}><LogOut size={20}/></button>}
      </div>
    </header>
    <main className={"mx-auto px-5 py-12 "+(status?.loggedIn?"max-w-5xl":"max-w-md")}>
      <h1 className="font-serif text-3xl font-bold mb-7">{!status?"Admin portal":status.loggedIn?"Homepage slider":status.setup?"Create admin account":"Admin sign in"}</h1>
      {error && <p role="alert" className="mb-5 text-red-700">{error}</p>}
      {status && !status.loggedIn && <form className="space-y-5" onSubmit={e=>{
        e.preventDefault();
        const credentials = Object.fromEntries(new FormData(e.currentTarget));
        run(async()=>{await api(status.setup?"setup":"login",JSON.stringify(credentials)); await refresh()});
      }}>
        <label className="block">Username<input required defaultValue={import.meta.env.DEV ? import.meta.env.VITE_ADMIN_USER : ""} autoComplete="username" name="username" className={field}/></label>
        <label className="block">Password {status.setup && "(12 characters minimum)"}<input required minLength={12} name="password" type="password" autoComplete={status.setup?"new-password":"current-password"} className={field}/></label>
        <Button disabled={busy} className="w-full bg-royal-blue">{status.setup?"Create account":"Sign in"}</Button>
      </form>}
      {status?.loggedIn && <div className="grid md:grid-cols-2 gap-10">
        <form className="space-y-5" onSubmit={e=>{
          e.preventDefault();
          const form = e.currentTarget;
          const title = String(new FormData(form).get("title"));
          if (!file || (ad && items.some(s=>s.ad) && !confirm("Replace the current advertisement?"))) return;
          run(async()=>{
            setItems(await api("upload?ad="+Number(ad)+"&title="+encodeURIComponent(title),file));
            setFile(undefined); form.reset();
          });
        }}>
          <div className="flex gap-2">{["First slide · Ad","Project photo"].map((label,i)=>
            <Button key={label} type="button" disabled={busy} variant={ad===(i===0)?"default":"outline"} onClick={()=>{setAd(i===0);setFile(undefined)}}>{label}</Button>)}</div>
          <label className="block">{ad?"Image or MP4":"Image"} · 64 MB max
            <input key={String(ad)} className={field} required type="file" accept={"image/jpeg,image/png,image/webp"+(ad?",video/mp4":"")} onChange={e=>setFile(e.target.files?.[0])}/>
          </label>
          {file && (file.type==="video/mp4"?<video controls src={preview} className="max-h-60"/>:<img src={preview} alt="Preview" className="max-h-60"/>)}
          <label className="block">Accessible description<input name="title" className={field} required maxLength={120}/></label>
          <Button disabled={busy} className="bg-law-gold text-royal-blue">{busy?"Saving...":ad?"Publish advertisement":"Publish photo"}</Button>
        </form>
        <section>
          <h2 className="text-xl font-semibold mb-4">Published slides</h2>
          {!items.length && <p>Default project photos only</p>}
          {items.map((item,i)=><div key={item.id} className="flex items-center gap-3 border-b py-4">
            {item.ad?"Ad":"Photo"}
            <span className="flex-1 break-all">{item.title}</span>
            {i>0 && !items[i-1].ad && <button disabled={busy} title="Move up" onClick={()=>run(async()=>setItems(await api("up?id="+item.id,"")))}><ArrowUp/></button>}
            <button disabled={busy} title="Remove slide" onClick={()=>confirm("Remove this slide?") && run(async()=>setItems(await api("remove?id="+item.id,"")))}><Trash2 size={20}/></button>
          </div>)}
        </section>
      </div>}
    </main>
  </div>
}
