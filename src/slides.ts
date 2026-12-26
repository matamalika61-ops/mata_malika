export type Slide = {id:string; type:string; title:string; ad:boolean};

export async function api(path:string, body?:BodyInit) {
  const response = await fetch("/api/"+path, body === undefined ? {} : {
    method:"POST", headers:{"X-Portal":"1"}, body
  });
  if (!response.headers.get("content-type")?.includes("application/json")) throw Error("Portal server unavailable");
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
