// Rearranges the Markdown page for reading: each tool becomes a card with its pictures beside the
// text, plan names become tags, and a list of the tools stays in view. Without it the page is
// still complete, only plainer.
(() => {
  const main = document.getElementById("main");
  const EMOJI = /^[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D\s]+/u;
  const PLAN = /\s*·\s*(Free|Plus|Pro|Ücretsiz)\s*$/;

  for (const h of main.querySelectorAll("h2, h3, h4")) {
    const first = h.firstChild;
    if (first?.nodeType === 3) first.data = first.data.replace(EMOJI, "");
    const last = h.lastChild;
    const plan = last?.nodeType === 3 && last.data.match(PLAN);
    if (!plan) continue;
    last.data = last.data.replace(PLAN, "");
    const tag = document.createElement("span");
    tag.className = `tag tag-${plan[1].toLowerCase()}`;
    tag.textContent = plan[1];
    h.append(tag);
  }

  for (const ul of main.querySelectorAll("ul")) {
    const starts = [...ul.children].map((li) => li.firstChild);
    if (!starts.length || !starts.every((n) => n?.nodeType === 3 && /^\s*✅/.test(n.data))) continue;
    ul.classList.add("checks");
    for (const n of starts) n.data = n.data.replace(/^\s*✅\s*/, "");
  }

  for (const t of main.querySelectorAll("table")) {
    const box = document.createElement("div");
    box.className = "scroll";
    t.replaceWith(box);
    box.append(t);
  }

  // A tool: its h3 (with the link target before it) up to the next heading of the same or a higher level.
  const isTarget = (e) => e?.matches?.("a[id], p") && !e.textContent.trim() && !!(e.id || e.querySelector("a[id]"));
  const tools = [];
  for (const h of [...main.querySelectorAll(":scope > h3")]) {
    const card = document.createElement("section");
    card.className = "tool";
    const before = h.previousElementSibling;
    const parts = [];
    for (let e = h; e; e = e.nextElementSibling) {
      if (e !== h && (/^H[123]$/.test(e.tagName) || e.tagName === "HR")) break;
      if (e !== h && isTarget(e)) break;
      parts.push(e);
    }
    h.before(card);
    if (isTarget(before)) {
      card.id = before.id || before.querySelector("a[id]").id;
      before.remove();
    }
    const pictures = parts.filter((e) => e.matches('p[align="center"]'));
    const small = [];
    for (const p of pictures) small.push(...p.querySelectorAll("img"));
    // The size comes from the attributes, so links to a section land right before the pictures load.
    const fit = (img, cap) => {
      const w = Number(img.getAttribute("width"));
      const h = Number(img.getAttribute("height"));
      if (w && h) img.style.width = `${Math.round(Math.max(Math.min(w, (cap * w) / h), Math.min(w, 260)))}px`;
    };
    const narrow = small.every((i) => Number(i.getAttribute("width")) <= 440);
    if (pictures.length === 1 && narrow) {
      const words = document.createElement("div");
      words.className = "words";
      const media = document.createElement("div");
      media.className = small.length === 1 ? "media" : "media pair";
      if (small.length === 1) card.classList.add("side");
      words.append(...parts.filter((e) => e !== pictures[0]));
      for (const img of small) fit(img, small.length === 1 ? 480 : 520);
      media.append(...small);
      pictures[0].remove();
      card.append(words, media);
    } else card.append(...parts);
    tools.push({ card, h });
  }

  if (tools.length > 6) {
    const toc = document.createElement("aside");
    toc.className = "toc";
    const list = document.createElement("nav");
    list.className = "toc-in";
    list.setAttribute("aria-label", document.documentElement.lang === "tr" ? "Araçlar" : "Tools");
    const links = new Map();
    for (const { card, h } of tools) {
      const id = card.id || h.id;
      if (!id) continue;
      const a = document.createElement("a");
      a.href = `#${id}`;
      a.textContent = (h.firstChild?.textContent || "").split(/ — /)[0].trim();
      links.set(card, a);
      list.append(a);
    }
    toc.append(list);
    main.before(toc);
    main.parentElement.classList.add("has-toc");
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const a = links.get(e.target);
        a.classList.remove("on");
        if (!e.isIntersecting) continue;
        for (const other of links.values()) other.classList.remove("on");
        a.classList.add("on");
        const [top, end] = [a.offsetTop, a.offsetTop + a.offsetHeight];
        if (top < list.scrollTop || end > list.scrollTop + list.clientHeight) list.scrollTop = top - list.clientHeight / 2;
      }
    }, { rootMargin: "-25% 0px -65% 0px" });
    for (const card of links.keys()) seen.observe(card);
  }

  // Pictures open in full size.
  const box = document.createElement("dialog");
  const full = document.createElement("img");
  const close = document.createElement("button");
  close.type = "button";
  close.className = "close";
  close.textContent = "×";
  close.autofocus = true;
  close.setAttribute("aria-label", document.documentElement.lang === "tr" ? "Kapat" : "Close");
  box.append(close, full);
  document.body.append(box);
  box.addEventListener("click", () => box.close());
  for (const img of main.querySelectorAll("img")) {
    if (img.closest("a")) continue;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "zoom";
    img.replaceWith(b);
    b.append(img);
    b.addEventListener("click", () => {
      full.src = img.src;
      full.alt = img.alt;
      full.classList.toggle("tall", Number(img.getAttribute("height")) > Number(img.getAttribute("width")));
      box.setAttribute("aria-label", img.alt);
      box.showModal();
      box.scrollTo(0, 0);
    });
  }

  // The cards moved: go to the address's target again.
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})();
