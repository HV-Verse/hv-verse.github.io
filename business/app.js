{
  const all = (s, r = document) => [...r.querySelectorAll(s)], one = (s, r) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const press = (box, on) => all("button", box).forEach((b) => b.setAttribute("aria-pressed", b === on));
  const portals = all(".portal"), PATH = { a: "assess", r: "reset", i: "ai" };

  const NAMES = { connect: "Connect", start: "Getting started", contact: "Ask for a demo" };
  const show = (first) => {
    const h = location.hash.slice(1), p = portals.find((x) => x.dataset.p === h.split("-")[0]) || portals[0], k = p.dataset.p;
    const page = one(`.view[data-view="${h}"]`, p), view = page ? h : k, spot = !page && h && document.getElementById(h);
    portals.forEach((x) => { x.hidden = x !== p; menu(x, false); });
    all(".view", p).forEach((v) => (v.hidden = v.dataset.view !== view)); one(".next", p).hidden = view.endsWith("-contact");
    const name = one(".brand span", p).textContent + " for business", sub = NAMES[view.split("-")[1]]; document.title = sub ? sub + " | " + name : name;
    all("nav a", p).forEach((a) => (a.hash === "#" + view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    const addr = document.getElementById("addr"); if (addr) { addr.textContent = p.dataset.at; press(addr.closest(".preview"), one(`[data-go=${k}]`, document)); }
    if (spot) spot.scrollIntoView(); else { scrollTo(0, 0); if (!first) one(`.view[data-view="${view}"] h1`, p).focus({ preventScroll: true }); }
  };
  const menu = (p, open) => { one("nav", p).classList.toggle("open", open); one(".burger", p).setAttribute("aria-expanded", open); };
  all("[data-go]").forEach((b) => (b.onclick = () => { if (location.hash === "#" + b.dataset.go) show(); else location.hash = b.dataset.go; }));
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); show(); } });
  addEventListener("hashchange", () => show());

  const ASK = document.body.dataset.ask || "https://partners.thehvverse.com/ask";
  const call = async (body) => { try { return await (await fetch(ASK, { method: body ? "POST" : "GET", headers: body ? { "Content-Type": "application/json" } : {}, body: body && JSON.stringify(body), signal: AbortSignal.timeout(15000) })).json(); } catch (e) { return null; } };
  const ticket = async () => {
    const at = Date.now(), t = await call(); if (!t || !t.ticket) throw new Error("no ticket"); const pre = t.ticket.split(".").slice(0, 2).join(".") + ".", enc = new TextEncoder();
    for (let i = 0; ; i += 64) { const l = await Promise.all(Array.from({ length: 64 }, (_, n) => crypto.subtle.digest("SHA-256", enc.encode(pre + (i + n))))), hit = l.findIndex((h) => { const x = new DataView(h).getUint32(0); return Math.clz32(x) >= t.bits; }); if (hit >= 0) return { ticket: t.ticket, sum: String(i + hit), at }; }
  };

  const COLOURS = [["#1F5FBF", "Blue"], ["#0F766E", "Teal"], ["#9A3412", "Rust"], ["#6D28D9", "Violet"], ["#A3154B", "Pink"]];
  const OURS = { a: "#127A4F", r: "#3F62B5", i: "#5146C8" }; const LEVELS = [["Mirrors", 38], ["Refraction", 75], ["Lens power", 88]];
  const SCREENS = {
    a: () => `<small>Light, week 2</small><h4>Your result</h4><p style="margin:12px 0 14px"><span class="big">18</span>&nbsp; <small>of 25 marks, rank 7</small></p><div class="box" style="gap:12px"><b>Marks by topic</b>${LEVELS.map(([n, p]) => `<div class="mk"><span>${n}</span><span>${p}%</span><u><i style="width:${p}%"></i></u></div>`).join("")}</div><div class="box" style="margin-top:12px;grid-template-columns:1fr auto;align-items:center"><span>Work on <b>Mirrors</b></span><b style="color:var(--b)">Add to plan</b></div>`,
    r: () => `<small style="color:#2B3550">Monday, 4 January</small><h4 style="margin-bottom:14px">1 of 3 done</h4><div class="box"><small>Next</small><h4 style="font-size:18px">Mirrors: 8 sums</h4><small>Science, 40 minutes</small><div class="go">Start</div></div><div class="box" style="margin-top:12px"><b>After that</b><small style="color:#17181C">English: a letter to the principal, 20 minutes</small></div>`,
    i: () => `<small>Your question</small><h4 style="font-size:18px;margin-bottom:12px">What is the mirror formula?</h4><div class="box"><p>It joins three distances: the object, the image and the focal length.</p><p><b>1/v + 1/u = 1/f</b></p><small>From your notes: Light, page 2</small></div><div class="row" style="gap:8px;margin-top:12px"><span class="box" style="padding:8px 11px">Explain more simply</span><span class="box" style="padding:8px 11px">Ask my teacher</span></div>`,
  };
  const copy = async (b, text, from) => { const was = b.dataset.was || (b.dataset.was = b.textContent); try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch (e) { getSelection().selectAllChildren(from); b.textContent = "Selected, now copy"; } setTimeout(() => (b.textContent = was), 2500); };
  const states = [];

  portals.forEach((p) => {
    const $ = (s) => one(s, p), k = p.dataset.p, key = p.dataset.key, st = { look: "own", colour: COLOURS[0][0] };
    $(".burger").onclick = () => menu(p, !$("nav").classList.contains("open"));
    p.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("nav").classList.contains("open")) { menu(p, false); $(".burger").focus(); } });

    const kinds = KINDS.filter((x) => !key || x[key]), sel = $(`#${k}-kind`);
    const card = (x, e, f) => `<div class="fit${f ? "" : " off"} p-${PATH[e]}"><div class="eh"><img src="${ENGINES[e][1]}" alt=""><span>${ENGINES[e][0]}</span></div>${f ? `<p>${f.say}</p>${key ? "" : `<p><a class="tx" href="${ENGINES[e][2]}">See ${ENGINES[e][0]}</a></p>`}` : "<p>Not needed here.</p>"}</div>`;
    const kind = (id) => {
      const x = kinds.find((y) => y.id === id), rest = Object.keys(ENGINES).filter((e) => e !== key && x[e]), dl = `<dl><dt>Words</dt><dd>${x.words}</dd><dt>Way in</dt><dd>${x.way}</dd></dl>`;
      $(".kind").innerHTML = key
        ? `<div class="kmain"><h3>${x[key].say}</h3>${dl}<p class="kp">These parts are switched on at the start</p><ul class="parts">${x[key].on.map((n) => `<li>${PARTS[key][n]}</li>`).join("")}</ul></div>${rest.length ? `<div class="kside"><p class="kp">Goes well with</p>${rest.map((e) => `<a href="${href(e)}"><img src="${ENGINES[e][1]}" alt="" width="34" height="34"><span><b>${ENGINES[e][0]}</b>${x[e].say}${e === "i" ? " In testing." : ""}</span></a>`).join("")}</div>` : ""}`
        : `<div class="kmain wide1"><h3>${x.say}</h3>${dl}</div><div class="eng3">${Object.keys(ENGINES).map((e) => card(x, e, x[e])).join("")}</div>`;
    };
    const href = (e) => (portals.length > 1 ? ENGINES[e][2] : `https://${PATH[e]}.thehvverse.com/business/`);
    if (portals.length === 1) Object.keys(ENGINES).forEach((e) => { if (e !== key) ENGINES[e][2] = href(e); });
    $(".pick").innerHTML = kinds.map((x, i) => `<button type="button" data-k="${x.id}" aria-pressed="${!i}">${x.name}</button>`).join("");
    $(".pick").onclick = (e) => { const b = e.target.closest("button"); if (b) { press($(".pick"), b); kind(b.dataset.k); sel.value = b.textContent; } };
    kind(kinds[0].id);

    let draw = () => {};
    if (key) {
      const [name, icon] = ENGINES[key], scr = $(".scr"), field = $(".bizname"); scr.classList.add(key);
      draw = () => {
        const hv = st.look === "hv", biz = field.value.trim() || "Your business"; $(".sw").inert = hv; scr.style.setProperty("--b", hv ? OURS[key] : st.colour);
        scr.innerHTML = `<div class="ph">${hv ? `<img src="${icon}" alt="">` : `<i class="lg">${esc([...biz][0].toUpperCase())}</i>`}<span>${esc(hv ? name : biz)}</span>${hv ? `<small>${esc(biz)}</small>` : ""}</div>${SCREENS[key]()}<div class="pw">Powered by <img src="${icon}" alt=""><b>${name}</b></div>`;
      };
      $(".sw").innerHTML = COLOURS.map(([c, n]) => `<button type="button" data-c="${c}" aria-label="${n}" aria-pressed="${c === st.colour}"><i style="--c:${c}"></i></button>`).join("");
      $(".look").onclick = (e) => { const b = e.target.closest("button"); if (b) { st.look = b.dataset.look; press($(".look"), b); draw(); } };
      $(".sw").onclick = (e) => { const b = e.target.closest("button"); if (b) { st.colour = b.dataset.c; press($(".sw"), b); draw(); } };
      field.addEventListener("input", draw); draw();
      const code = (c) => { [$(".codesay").textContent, $("pre code").textContent] = CODE[key][c]; }; code("ticket");
      $(".codetabs").onclick = (e) => { const b = e.target.closest("button"); if (b) { press($(".codetabs"), b); code(b.dataset.code); } };
      $(".copycode").onclick = (e) => copy(e.currentTarget, $("pre code").textContent, $("pre code"));
    }

    sel.innerHTML = kinds.map((x) => `<option>${x.name}</option>`).join("") + "<option>Something else</option>";
    let mail = "", work = null; const errs = all(".err", p), to = document.body.dataset.mail || $(".mail").textContent, el = (i) => $(`#${k}-${i}`), v = (i) => el(i).value.trim(), send = $("form [type=submit]"), begin = () => (work = work || ticket().catch(() => (work = null)));
    $("form").addEventListener("input", begin); ["name", "biz", "to"].forEach((i, n) => el(i).addEventListener("input", () => (errs[n].textContent = "")));
    $("form").onsubmit = async (e) => {
      e.preventDefault(); if (send.disabled) return; const eng = all(".ck input", p).filter((c) => c.checked).map((c) => c.value), say = (n, t) => (errs[n].textContent = t);
      say(0, v("name") ? "" : "Please write your name."); say(1, v("biz") ? "" : "Please write the name of your business."); say(2, v("to") ? "" : "Please write an email address or a phone number."); say(3, eng.length ? "" : "Please choose at least one."); say(4, ""); $(".out").hidden = true;
      const bad = !v("name") ? el("name") : !v("biz") ? el("biz") : !v("to") ? el("to") : !eng.length ? $(".ck input") : null; if (bad) return bad.focus();
      send.disabled = true; send.textContent = "Sending"; let r = null;
      for (let n = 0; n < 2 && !(r && (r.ok || r.error !== "again")); n++) { const w = await begin(); if (!w) { r = null; break; } const wait = w.at + 3300 - Date.now(); if (wait > 0) await new Promise((ok) => setTimeout(ok, wait)); r = await call({ ticket: w.ticket, sum: w.sum, name: v("name"), business: v("biz"), contact: v("to"), kind: v("kind"), size: v("size"), products: eng, brand: v("brand"), text: v("text"), extra: el("x").value }); if (r && r.error === "again") work = null; }
      send.disabled = false; send.textContent = "Send";
      if (r && r.ok) { work = null; $("form").hidden = true; $(".sent h3").textContent = `Sent. Thank you, ${v("name")}.`; $(".senttext").textContent = `We have your request for ${v("biz")}. We answer to ${v("to")}.`; $(".sent").hidden = false; $(".sent h3").focus({ preventScroll: true }); $(".sent").scrollIntoView({ block: "center" }); return; }
      const at = r && { name: 0, business: 1, contact: 2 }[r.error]; if (at != null) { say(at, r.message); return el(["name", "biz", "to"][at]).focus(); }
      say(4, "It was not sent. " + (r && r.message ? r.message : "Check your internet and press Send again.")); mail = `Hello HV Verse team,\n\nwe would like to see a demo.\n\nBusiness: ${v("biz")}\nKind: ${v("kind")}\nPeople: ${v("size")}\nEngines: ${eng.join(", ")}\nBranding: ${v("brand")}${v("text") ? "\n\n" + v("text") : ""}\n\n${v("name")}\n${v("to")}`;
      $(".mailtext").textContent = mail; $(".mailgo").href = `mailto:${to}?subject=` + encodeURIComponent("Demo for " + v("biz")) + "&body=" + encodeURIComponent(mail.replace(/\n/g, "\r\n")); $(".out").hidden = false;
    };
    $(".again").onclick = () => { el("text").value = ""; $(".sent").hidden = true; $("form").hidden = false; el("text").focus(); };
    $(".mailcopy").onclick = (e) => copy(e.currentTarget, mail, $(".mailtext"));
    states.push([st, () => { if (!key) return; press($(".look"), $(`[data-look=${st.look}]`)); press($(".sw"), $(`[data-c="${st.colour}"]`)); draw(); }]);
  });
  show(true);
  all("footer>p").forEach((e) => { e.innerHTML = e.innerHTML.replace("© 2026", "© " + Math.max(2026, new Date().getFullYear())); });

  const fields = all("input,select,textarea"), hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ f: fields.map((f) => [f.id, f.type === "checkbox" ? f.checked : f.value]), s: states.map(([s]) => ({ ...s })) }));
  if (hot && hot.ready) hot.ready((d) => { if (!d || !d.f) return; d.f.forEach(([i, v]) => { const f = document.getElementById(i); if (f) f.type === "checkbox" ? (f.checked = v) : (f.value = v); }); d.s.forEach((s, n) => { if (states[n]) { Object.assign(states[n][0], s); states[n][1](); } }); });
}
