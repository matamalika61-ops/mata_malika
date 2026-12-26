import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { homedir } from "node:os";
import { join } from "node:path";
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, unlinkSync, createReadStream } from "node:fs";

const root = join(homedir(), ".malumela-portal");
mkdirSync(root, { recursive: true, mode: 0o700 });
const account = join(root, "account.json");
const manifest = join(root, "slides.json");
const token = () => randomBytes(32).toString("hex");
const derive = promisify(scrypt);
const slides = () => existsSync(manifest) ? JSON.parse(readFileSync(manifest, "utf8")) : [];
function save(list) {
  writeFileSync(manifest + ".tmp", JSON.stringify(list));
  renameSync(manifest + ".tmp", manifest);
}
let session, expires = 0, attempts = [];

export async function portal(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const send = (data, status = 200) => {
    res.writeHead(status, {"Content-Type":"application/json"});
    res.end(JSON.stringify(data));
  };
  const fail = (error, status = 400) => send({error}, status);
  try {
    const host = req.headers.host;
    if (!/^127\.0\.0\.1:\d+$/.test(host) || req.socket.remoteAddress !== "127.0.0.1" ||
        (req.method !== "GET" && (req.headers.origin !== "http://" + host || req.headers["x-portal"] !== "1")))
      return fail("Local access only", 403);
    const url = new URL(req.url, "http://" + host);
    const route = url.pathname;
    const authenticated = Date.now() < expires && req.headers.cookie?.split("; ").includes("malumela=" + session);
    if (req.method === "GET") {
      if (route === "/status") return send({setup: !existsSync(account), loggedIn: !!authenticated});
      const list = slides();
      if (route === "/slides") return send(list);
      const item = list.find(s => route === "/media/" + s.id);
      if (!item) return fail("Not found", 404);
      res.setHeader("Content-Type", item.type);
      createReadStream(join(root,item.id)).on("error", () => res.destroy()).pipe(res);
      return;
    }
    if (req.method !== "POST") return fail("Method not allowed",405);
    const login = route === "/login" || route === "/setup";
    if (!login && !authenticated) return fail("Please sign in again",401);
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > (route === "/upload" ? 64 * 1024 * 1024 : 4096)) return fail("File or form too large",413);
      chunks.push(chunk);
    }
    const body = Buffer.concat(chunks);
    if (login) {
      attempts = attempts.filter(t => Date.now() - t < 60000);
      if (attempts.length >= 5) return fail("Try again in a minute",429);
      attempts.push(Date.now());
      const {username,password} = JSON.parse(body.toString());
      if (!username?.trim() || typeof password !== "string" || password.length < 12) return fail("Enter a username and at least 12 password characters");
      if (route === "/setup") {
        if (existsSync(account)) return fail("Account already exists",409);
        const salt = token();
        const hash = (await derive(password,salt,64)).toString("hex");
        writeFileSync(account,JSON.stringify({username,salt,hash}),{flag:"wx",mode:0o600});
      } else {
        const user = JSON.parse(readFileSync(account,"utf8"));
        const hash = await derive(password,user.salt,64);
        if (!timingSafeEqual(hash,Buffer.from(user.hash,"hex")) || username !== user.username) return fail("Invalid credentials",401);
      }
      attempts = [];
      session = token();
      expires = Date.now() + 8 * 3600000;
      res.setHeader("Set-Cookie","malumela="+session+"; HttpOnly; SameSite=Strict; Path=/api; Max-Age=28800");
      return send(true);
    }
    if (route === "/logout") {
      expires = 0;
      return send(true);
    }
    const list = slides();
    const id = url.searchParams.get("id");
    const index = list.findIndex(s => s.id === id);
    if (route === "/upload") {
      const ad = url.searchParams.get("ad") === "1";
      const type = body.subarray(0,3).toString("hex") === "ffd8ff" ? "image/jpeg"
        : body.subarray(0,8).toString("hex") === "89504e470d0a1a0a" ? "image/png"
        : body.toString("ascii",0,4) === "RIFF" && body.toString("ascii",8,12) === "WEBP" ? "image/webp"
        : ad && body.toString("ascii",4,8) === "ftyp" ? "video/mp4" : null;
      if (!type) return fail("Use JPEG, PNG, WebP or an MP4 advertisement");
      if (!ad && list.filter(s => !s.ad).length >= 6) return fail("Remove a photo before adding another");
      const item = {id:token(),ad,type,title:(url.searchParams.get("title") || "").slice(0,120)};
      const old = ad && list.find(s => s.ad);
      writeFileSync(join(root,item.id),body);
      save(ad ? [item,...list.filter(s=>!s.ad)] : [...list,item]);
      if (old) unlinkSync(join(root,old.id));
    } else if (route === "/remove" && index >= 0) {
      list.splice(index,1);
      save(list);
      unlinkSync(join(root,id));
    } else if (route === "/up" && index > 0 && !list[index-1].ad) {
      [list[index-1],list[index]] = [list[index],list[index-1]];
      save(list);
    } else return fail("Slide not found",404);
    send(slides());
  } catch {
    fail("Could not save or load data. Refresh and try again.",500);
  }
}
