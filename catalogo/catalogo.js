/* ============ MASTER SOUD — CATÁLOGO (lógica) ============ */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var DATA = window.CATALOGO || { categorias: [] };
  var CATS = DATA.categorias;
  var WA = CFG.whatsapp || "5562998103265";
  var PAGE = document.body.getAttribute("data-cat") || "home";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ico(id, cls) { return '<svg class="ico' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg || CFG.whatsappDefaultMsg || "Olá!"); }
  function track(name, params) { try { if (window.gtag) gtag("event", name, params || {}); } catch (e) {} }
  function idOf(item) { return item.id || item.src.split("/").pop().replace(/\.[a-z0-9]+$/i, ""); }
  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- WhatsApp ---------- */
  function setWa(a, msg, origem) {
    a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener";
    if (!a._wa) { a._wa = 1; a.addEventListener("click", function () { track("generate_lead", { method: "whatsapp", origem: origem || ("catalogo_" + PAGE) }); }); }
  }
  function bindWa(root) { $$("[data-wa]", root).forEach(function (a) { setWa(a, a.getAttribute("data-wa")); }); }

  /* ---------- redes sociais (topo e rodapé) ---------- */
  function socials() {
    return [
      ["s-ig", "ig", "Instagram", CFG.instagram],
      ["s-tt", "tt", "TikTok", CFG.tiktok],
      ["s-yt", "yt", "YouTube", CFG.youtube],
      ["s-fb", "fb", "Facebook", CFG.facebook]
    ].filter(function (x) { return x[3]; });
  }
  function renderSocial() {
    var msg = "Olá! Vi o catálogo da Master Soud e quero um orçamento.";
    var top = $("#topSocial");
    if (top) {
      top.innerHTML = '<span class="lbl">Siga a gente</span>' + socials().map(function (x) {
        return '<a class="' + x[0] + '" href="' + esc(x[3]) + '" target="_blank" rel="noopener" aria-label="' + x[2] + '" title="' + x[2] + '">' + ico(x[1]) + "</a>";
      }).join("") + '<a class="s-wa" href="#" aria-label="WhatsApp">' + ico("wa") + "<span>WhatsApp</span></a>";
      setWa($(".s-wa", top), msg, "catalogo_topo");
    }
    var foot = $("#social");
    if (foot) {
      foot.innerHTML = '<a class="s-wa" href="#">' + ico("wa") + "<span>WhatsApp</span></a>" + socials().map(function (x) {
        return '<a class="' + x[0] + '" href="' + esc(x[3]) + '" target="_blank" rel="noopener">' + ico(x[1]) + "<span>" + x[2] + "</span></a>";
      }).join("");
      setWa($(".s-wa", foot), msg, "catalogo_rodape");
    }
    var at = $("#atualizado"); if (at) at.textContent = DATA.atualizado || "";
  }

  /* ---------- efeitos 3D ---------- */
  function bindTilt(root) {
    if (!finePointer || reduce) return;
    $$(".tilt", root).forEach(function (el) {
      if (el._tilt) return; el._tilt = 1;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      if (!$(".glare", el)) el.insertAdjacentHTML("beforeend", '<i class="glare"></i>');
      var max = el.classList.contains("item") ? 11 : el.classList.contains("esc") ? 10 : 6;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add("on");
        el.style.setProperty("--ry", ((x - .5) * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((.5 - y) * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerleave", function () {
        el.classList.remove("on"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg");
      });
    });
  }
  var revIO = ("IntersectionObserver" in window && !reduce) ? new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      setTimeout(function () {
        el.classList.add("vis");
        setTimeout(function () { el.classList.remove("reveal", "vis"); }, 900);
      }, +el.getAttribute("data-d") || 0);
      revIO.unobserve(el);
    });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  function bindReveal(root, sel) {
    $$(sel || ".op,.tom,.cuidados li,.passos li,.b-card,.cta-box,.outro,.item,.esc", root).forEach(function (el, i) {
      if (!revIO || el._rev) return; el._rev = 1;
      el.classList.add("reveal");
      el.setAttribute("data-d", (i % 4) * 80);
      revIO.observe(el);
    });
  }

  function heroStack(items, onClick) {
    var stack = $("#stack"); if (!stack) return;
    stack.innerHTML = items.slice(0, 3).map(function (it, i) {
      return '<div class="c3d" data-i="' + i + '"><img src="' + esc(it.capa) + '" alt="" width="432" height="768"' + (i === 0 ? ' fetchpriority="high"' : "") + ">" + (i === 0 && it.tipo !== "foto" ? '<span class="pl">' + ico("play") + "</span>" : "") + "</div>";
    }).join("");
    // o 1º vídeo fica no centro (2ª posição da pilha)
    var cards = $$(".c3d", stack);
    if (cards.length === 3) stack.insertBefore(cards[1], cards[0]);
    $$(".c3d", stack).forEach(function (el) { el.addEventListener("click", function () { onClick(+el.getAttribute("data-i")); }); });
    if (reduce) return;
    var t0 = performance.now(), px = null, py = null, raf = null;
    addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5;
    }, { passive: true });
    function loop(t) {
      var s = (t - t0) / 1000, ry, rx;
      if (px !== null) { ry = px * 34 - 6; rx = -py * 18 + 4; }
      else { ry = Math.sin(s * .5) * 16 - 4; rx = Math.cos(s * .4) * 5 + 6; }
      stack.style.setProperty("--ry", ry.toFixed(2) + "deg");
      stack.style.setProperty("--rx", rx.toFixed(2) + "deg");
      raf = requestAnimationFrame(loop);
    }
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(loop); }
      else { cancelAnimationFrame(raf); raf = null; }
    }).observe($("#stage"));
  }

  function toast(t) {
    var el = document.createElement("div");
    el.textContent = t; el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:200;background:#eaf1fa;color:#05070a;padding:10px 18px;border-radius:999px;font-weight:600;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.5)";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  /* =========================================================
     PÁGINA DE ESCOLHA (/catalogo/)
     ========================================================= */
  if (PAGE === "home") {
    renderSocial();
    $("#escolha").innerHTML = CATS.map(function (c) {
      return '<a class="esc tilt" href="' + esc(c.link) + '"><img src="' + esc(c.itens[0].capa) + '" alt="" width="432" height="768">' +
        "<div>" + ico(c.icone) + "<b>" + esc(c.nome) + "</b><small>" + c.itens.length + " vídeos de trabalhos " + ico("arrow") + "</small></div></a>";
    }).join("");
    bindTilt(document); bindReveal(document);
    return;
  }

  /* =========================================================
     PÁGINA DE CATEGORIA
     ========================================================= */
  var C = catById(PAGE) || CATS[0];
  if (C.visual) document.body.classList.add("visual");
  var OUTRA = CATS.filter(function (c) { return c.id !== C.id; })[0];
  var waGeral = "Olá! Vi o catálogo de " + C.nome.toLowerCase() + " da Master Soud e quero um orçamento. Meu carro é: ";
  var VITS = (C.vitrines || (C.vitrine ? [C.vitrine] : [])).map(function (v, k) {
    return { v: v, id: "vitrine-" + (v.id || k), items: C.itens.filter(function (it) { return it.tag === v.tag; }) };
  }).filter(function (x) { return x.items.length; });
  var VIT = [].concat.apply([], VITS.map(function (x) { return x.items; }));
  var GAL = C.itens.filter(function (it) { return VIT.indexOf(it) < 0; });
  function vitBy(re) { return VITS.filter(function (x) { return re.test(x.v.titulo + " " + x.v.tag); })[0]; }

  function cardHtml(it, i, big) {
    return '<button class="item tilt' + (big ? " big" : "") + (it.tipo === "foto" ? " foto" : "") + '" data-i="' + i + '" aria-label="Assistir: ' + esc(it.titulo) + '">' +
      '<img src="' + esc(it.capa || it.src) + '" alt="" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async" width="432" height="768">' +
      (it.tag ? '<span class="tag" data-t="' + esc(it.tag) + '">' + esc(it.tag) + "</span>" : "") +
      '<span class="n">' + pad(i + 1) + "</span>" +
      (it.tipo !== "foto" ? '<span class="play">' + ico("play") + "</span>" : "") +
      '<span class="t">' + esc(it.titulo) + "</span></button>";
  }

  // Em modo visual a vitrine vira uma grade sem buracos: o 1º trabalho fica grande
  // quando isso fecha as linhas; senão todos ficam do mesmo tamanho.
  function layoutRails() {
    if (!C.visual) return;
    var w = innerWidth, opts = w < 820 ? [2] : w < 1020 ? [3, 4] : [4, 5, 3];
    $$(".vit-rail").forEach(function (r) {
      var n = +r.getAttribute("data-n"), cols = opts[0], big = false, found = false;
      opts.some(function (c) { if ((n + 3) % c === 0) { cols = c; big = true; found = true; } return found; });
      if (!found) opts.some(function (c) { if (n % c === 0) { cols = c; found = true; } return found; });
      r.style.setProperty("--cols", cols);
      var first = $(".item", r); if (first) first.classList.toggle("big", big);
    });
  }

  function renderVitrine() {
    if (!VITS.length) return;
    var hb = $(".cta-row .btn-main");
    if (hb) { hb.href = "#" + VITS[0].id; hb.lastChild.textContent = "Ver as capas"; }
    var box = $("#vitrines");
    box.innerHTML = VITS.map(function (x) {
      var v = x.v, n = x.items.length, fotos = x.items.filter(function (i) { return i.tipo === "foto"; }).length;
      var cont = fotos === n ? n + " fotos" : fotos ? n + " trabalhos" : n + " vídeos";
      return '<section class="wrap sec vitrine' + (v.estilo ? " vit-" + v.estilo : "") + '" id="' + x.id + '" aria-labelledby="' + x.id + '-t">' +
        '<div class="vit-box"><div class="vit-head"><div>' +
        '<span class="eyebrow">' + esc(v.eyebrow || "Em destaque") + "</span>" +
        '<h2 id="' + x.id + '-t">' + esc(v.titulo) + "</h2>" +
        '<p class="vit-txt">' + esc(v.texto || "") + "</p>" +
        '<ul class="chips vit-selos"><li class="n">' + ico(fotos === n ? "camera" : "play") + cont + "</li>" +
        (v.selos || []).map(function (t) { return "<li>" + ico("check") + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<a class="btn btn-wa vit-wa" href="#">' + ico("wa") + "<span>Quero essa capa</span></a></div>" +
        '<p class="vit-hint">' + (innerWidth < 820 ? "Arraste para o lado para ver todos · toque para ampliar" : "Toque para ampliar") + "</p>" +
        '<div class="vit-rail" data-n="' + n + '">' + x.items.map(function (it, i) { return cardHtml(it, i, false); }).join("") + "</div></div></section>";
    }).join("");
    layoutRails();
    addEventListener("resize", layoutRails);
    VITS.forEach(function (x) {
      var sec = document.getElementById(x.id);
      setWa($(".vit-wa", sec), "Olá! Vi no catálogo a " + x.v.titulo.toLowerCase() + " e quero fazer no meu carro. Meu carro é: ", "catalogo_" + x.id);
      $$(".item", sec).forEach(function (b) { b.addEventListener("click", function () { openLb(x.items, +b.getAttribute("data-i")); }); });
      bindTilt(sec); bindReveal(sec, ".item");
    });
  }

  function renderHero() {
    $("#brandSub").textContent = "Catálogo · " + C.nome;
    $("#heroEyebrow").textContent = "Catálogo de " + C.nome.toLowerCase();
    $("#heroTitle").innerHTML = esc(C.tituloA) + ' <span class="grad">' + esc(C.tituloB) + "</span>";
    $("#heroSub").textContent = C.resumo;
    $("#heroChips").innerHTML = '<li class="n">' + ico("play") + C.itens.length + (C.itens.some(function (i) { return i.tipo === "foto"; }) ? " trabalhos reais" : " vídeos reais") + "</li>" +
      (C.chips || []).map(function (t) { return "<li>" + ico("check") + esc(t) + "</li>"; }).join("");
    setWa($("#heroWa"), waGeral, "catalogo_hero");
    var heroList = VIT.length ? VIT : C.itens;
    heroStack(heroList, function (i) { openLb(heroList, i); });
    var mq = (C.marquee || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    $("#marquee").innerHTML = mq + mq;
  }

  var filtro = "Todos";
  function renderFiltros() {
    var tags = {};
    GAL.forEach(function (it) { if (it.tag) tags[it.tag] = (tags[it.tag] || 0) + 1; });
    var keys = Object.keys(tags);
    var f = $("#filtros");
    if (keys.length < 2) { f.hidden = true; return; }
    f.innerHTML = ['<button class="filtro" aria-pressed="true" data-f="Todos">Todos<em>' + GAL.length + "</em></button>"].concat(keys.map(function (k) {
      return '<button class="filtro" aria-pressed="false" data-f="' + esc(k) + '">' + esc(k) + "<em>" + tags[k] + "</em></button>";
    })).join("");
    $$(".filtro", f).forEach(function (b) {
      b.addEventListener("click", function () {
        filtro = b.getAttribute("data-f");
        $$(".filtro", f).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderGaleria();
        track("catalog_filter", { categoria: C.id, filtro: filtro });
      });
    });
  }
  function lista() { return GAL.filter(function (it) { return filtro === "Todos" || it.tag === filtro; }); }
  function renderGaleria() {
    var g = $("#galeria"), list = lista();
    $("#trabNote").textContent = "Toque em um vídeo para assistir. Arraste para o lado para ver o próximo.";
    if (!list.length) { g.innerHTML = '<div class="vazio">Novos trabalhos chegando em breve.</div>'; return; }
    g.innerHTML = list.map(function (it, i) { return cardHtml(it, i, i === 0 && list.length >= 5); }).join("");
    $$(".item", g).forEach(function (b) { b.addEventListener("click", function () { openLb(list, +b.getAttribute("data-i")); }); });
    bindTilt(g); bindReveal(g, ".item");
  }

  function renderOpcoes() {
    $("#t-op").textContent = C.opcoesTitulo || "Opções";
    $("#opcoesGrid").innerHTML = (C.opcoes || []).map(function (o) {
      return '<article class="op tilt"><div class="op-top"><span class="op-ic">' + ico(o.icone || C.icone) + "</span>" + (o.selo ? '<span class="selo">' + esc(o.selo) + "</span>" : "") + "</div>" +
        "<h3>" + esc(o.nome) + '</h3><p class="dest">' + esc(o.destaque || "") + "</p>" +
        (o.tempo ? '<span class="tempo">' + ico("clock") + "Tempo de serviço: " + esc(o.tempo) + "</span>" : "") +
        "<ul>" + o.itens.map(function (t) { return "<li>" + ico("check") + "<span>" + esc(t) + "</span></li>"; }).join("") + "</ul>" +
        '<a class="btn btn-wa" data-wa="' + esc("Olá! Vi no catálogo a opção " + o.nome + " (" + C.nome + ") e quero saber mais. Meu carro é: ") + '" href="#">' + ico("wa") + "Quero essa opção</a></article>";
    }).join("");
  }

  function renderTons() {
    if (!C.legenda || !C.legenda.length) return;
    $("#tons").hidden = false;
    var bg = "/catalogo/capas/ms-19-windowblue-90-calor.webp";
    var nivel = { "G5": [.86, 4], "G20": [.68, 3], "G35": [.45, 2] };
    $("#tonsGrid").innerHTML = C.legenda.map(function (l) {
      var n = nivel[l[0]] || [.06, 1];
      var bars = [1, 2, 3, 4].map(function (k) { return '<span class="' + (k <= n[1] ? "on" : "") + '"></span>'; }).join("");
      return '<div class="tom tilt"><div class="tom-vis" style="background-image:url(' + bg + ");--o:" + n[0] + '"><b' + (l[0].length > 6 ? ' class="long"' : "") + '>' + esc(l[0]) + '</b><i title="Nível de escurecimento">' + bars + "</i></div><p>" + esc(l[1]) + "</p></div>";
    }).join("");
  }

  function renderResto() {
    $("#cuidadosList").innerHTML = (C.cuidados || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    $("#garantiaTxt").textContent = C.garantia || "";
    setWa($("#ctaWa"), waGeral, "catalogo_cta");
    var o = $("#outroCat");
    if (OUTRA) {
      o.href = OUTRA.link;
      o.innerHTML = '<img src="' + esc(OUTRA.itens[0].capa) + '" alt="" loading="lazy" width="74" height="110"><div><small>Também fazemos</small><b>' + esc(OUTRA.nome) + "</b><p>Veja " + OUTRA.itens.length + " vídeos de trabalhos</p></div>" + ico("arrow");
    } else o.hidden = true;
  }

  /* ---------- player ---------- */
  var lb = $("#lb"), lbList = [], lbI = 0, lastFocus = null;
  function openLb(list, i) {
    lbList = list; lbI = i; lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = "hidden";
    showLb();
    $(".lb-x", lb).focus({ preventScroll: true });
  }
  function showLb() {
    var it = lbList[lbI], m = $("#lbMedia");
    if (!it) return;
    m.classList.toggle("foto", it.tipo === "foto");
    if (it.tipo === "foto") m.innerHTML = '<img src="' + esc(it.src) + '" alt="' + esc(it.titulo) + '">';
    else {
      m.innerHTML = '<video src="' + esc(it.src) + '" poster="' + esc(it.capa || "") + '" controls playsinline preload="auto"></video>';
      var v = $("video", m), p = v.play();
      if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
    }
    var tag = $("#lbTag"); tag.textContent = it.tag || ""; tag.setAttribute("data-t", it.tag || ""); tag.hidden = !it.tag;
    $("#lbTitle").textContent = it.titulo;
    $("#lbCount").textContent = C.nome + " · " + (lbI + 1) + " de " + lbList.length;
    setWa($("#lbWa"), "Olá! Vi no catálogo o trabalho \"" + it.titulo + "\" (" + C.nome + ") e quero um igual. Meu carro é: ", "catalogo_video");
    $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
    history.replaceState(null, "", "#" + idOf(it));
    track("catalog_video_open", { categoria: C.id, video: idOf(it) });
  }
  function navLb(d) { if (lbList.length < 2) return; lbI = (lbI + d + lbList.length) % lbList.length; showLb(); }
  function closeLb() {
    var v = $("#lbMedia video"); if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    $("#lbMedia").innerHTML = "";
    lb.hidden = true; document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$("[data-close]", lb).forEach(function (b) { b.addEventListener("click", closeLb); });
  $("#lbPrev").addEventListener("click", function () { navLb(-1); });
  $("#lbNext").addEventListener("click", function () { navLb(1); });
  $("#lbShare").addEventListener("click", function () {
    var it = lbList[lbI], url = location.origin + location.pathname + "#" + idOf(it);
    if (navigator.share) navigator.share({ title: "Master Soud — " + it.titulo, text: "Olha esse trabalho da Master Soud:", url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("Link copiado!"); });
    track("share", { content_type: "video", item_id: idOf(it) });
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") navLb(1);
    else if (e.key === "ArrowLeft") navLb(-1);
    else if (e.key === "Tab") {
      var f = $$("button,a[href],video", lb).filter(function (x) { return x.offsetParent && !x.hidden; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  (function () {
    var sx = 0, sy = 0, box = $(".lb-media", lb);
    box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) navLb(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* =========================================================
     ASSISTENTE — respostas automáticas (sem preços)
     ========================================================= */
  var bot = { panel: $("#botPanel"), log: $("#botLog"), quick: $("#botQuick"), fab: $("#botFab"), peek: $("#botPeek"), badge: $("#botBadge"), started: false };
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function ul(arr) { return "<ul>" + arr.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>"; }
  function waBtn(txt, msg) { return '<a class="btn btn-wa" data-wa="' + esc(msg) + '" href="#">' + ico("wa") + esc(txt) + "</a>"; }
  function scrollBtn(id, txt) { return '<a href="#' + id + '" data-sec="' + id + '">' + esc(txt) + " →</a>"; }
  function opcoesTxt(c) {
    return (c.opcoes || []).map(function (o) {
      return "<b>" + esc(o.nome) + "</b>" + (o.tempo ? " · " + esc(o.tempo) : "") + "<br><span style=\"color:#94a5bb\">" + esc(o.itens.join(" · ")) + "</span>";
    }).join("<br><br>");
  }
  var isFilm = C.id === "insulfilme";
  var F = catById("insulfilme") || {};

  var INTENTS = [
    { id: "oi", k: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "eai", "opa", "salve", "tudo bem"],
      a: function () { return "Oi! 😊 Pode perguntar à vontade: opções, tempo de serviço, garantia, cuidados ou como usar o catálogo."; } },
    { id: "como", k: ["como funciona", "como usa", "como usar", "catalogo", "navegar", "ver os videos", "assistir", "onde vejo", "ajuda"],
      a: function () {
        return "É bem simples:" + ul([
          "Role a página até <b>Trabalhos realizados</b>.",
          "Use os filtros (Destaque, Processo, Resultado…) para achar o que procura.",
          "Toque num vídeo para assistir e <b>arraste para o lado</b> para ver o próximo.",
          "No vídeo, o botão verde abre o WhatsApp já falando daquele trabalho."
        ]) + scrollBtn("trabalhos", "Ir para os vídeos");
      } },
    { id: "opcoes", k: isFilm ? ["opcao", "opcoes", "qual a diferenca", "diferenca", "profissional", "premium", "window", "windowblue", "tipos"] : ["opcao", "opcoes", "qual a diferenca", "diferenca", "semi", "sintetic", "couro", "premium", "legitimo", "tipos", "costura"],
      a: function () { return (isFilm ? "Temos estas opções de película:" : "Temos dois tipos de capa:") + "<br><br>" + opcoesTxt(C) + "<br><br>" + VITS.map(function (x) { return scrollBtn(x.id, "Ver " + x.v.titulo.toLowerCase()) + "<br>"; }).join("") + scrollBtn("opcoes", "Ver as opções na página"); } },
    { id: "tom", k: ["g5", "g20", "g35", "tonalidade", "escura", "escuro", "clara", "claro", "transparente", "incolor", "qual pelicula", "qual escolher", "noite", "enxergar"],
      a: function () {
        return "Quanto menor o número, mais escura a película:" + ul((F.legenda || []).map(function (l) { return "<b>" + esc(l[0]) + "</b>: " + esc(l[1]); })) +
          "Na dúvida, o aplicador te ajuda a escolher na hora." + (isFilm ? " " + scrollBtn("tons", "Ver comparação") : "");
      } },
    { id: "preco", k: ["preco", "valor", "quanto custa", "quanto fica", "quanto e", "quanto sai", "custa", "custo", "orcamento", "tabela", "barato", "caro", "promocao", "desconto"],
      a: function () {
        return "Os valores mudam conforme o modelo do carro" + (isFilm ? " e a película escolhida" : " e o tipo de capa") +
          ". Mande o modelo e o ano no WhatsApp que a equipe te passa certinho. 👇" + waBtn("Pedir orçamento", waGeral);
      } },
    { id: "garantia", k: ["garantia", "garante", "dura", "durabilidade", "quantos anos", "descolar", "descola", "bolha", "estragar", "soltar"],
      a: function () { return esc(C.garantia || ""); } },
    { id: "cuidados", k: ["cuidado", "lavar", "limpar", "abaixar", "baixar o vidro", "subir o vidro", "secar", "secagem", "embacad", "depois do servico", "pos", "produto"],
      a: function () { return "<b>Depois do serviço:</b>" + ul((C.cuidados || []).map(esc)) + scrollBtn("cuidados", "Ver orientações"); } },
    { id: "tempo", k: ["tempo", "demora", "quanto tempo", "horas", "minutos", "fica pronto", "pronto", "rapido", "mesmo dia", "esperar"],
      a: function () {
        return isFilm
          ? "O tempo depende do carro e de quantos vidros vão receber a película. Combine o horário no WhatsApp que a equipe confirma o tempo certinho. Você pode esperar no local ou deixar o carro e buscar depois."
          : "Tempo médio:" + ul(["<b>Semissintética</b>: cerca de 30 minutos", "<b>Premium couro legítimo</b>: cerca de meio dia"]) + "Você pode esperar no local ou deixar o carro e buscar depois.";
      } },
    { id: "local", k: ["endereco", "onde fica", "onde e", "localizacao", "local", "mapa", "chegar", "rua", "bairro", "aparecida", "goiania", "horario", "abre", "fecha", "funciona", "sabado", "domingo", "aberto"],
      a: function () {
        return "<b>Endereço:</b> Rua Itu, Qd. 80, Lt. 2-A, Vila Brasília, Aparecida de Goiânia/GO<br><a href=\"" + esc($("#mapa").href) + "\" target=\"_blank\" rel=\"noopener\">Abrir no mapa →</a><br><br><b>Horário:</b><br>Segunda a sexta, 8h às 18h<br>Sábado, 8h às 12h";
      } },
    { id: "pagamento", k: ["pagamento", "pagar", "pix", "cartao", "credito", "debito", "dinheiro", "parcel", "vezes"],
      a: function () { return "Aceitamos <b>Pix, cartão de crédito, cartão de débito e dinheiro</b>. Para parcelamento, confirme as condições no WhatsApp."; } },
    { id: "domicilio", k: ["domicilio", "em casa", "na minha casa", "vai ate", "vem ate", "buscar", "atende fora", "leva e traz"],
      a: function () { return "Sim! Fazemos <b>atendimento a domicílio</b> em Aparecida de Goiânia e região. Mande seu bairro no WhatsApp que a gente confirma." + waBtn("Combinar atendimento", "Olá! Quero atendimento a domicílio (" + C.nome.toLowerCase() + "). Meu bairro é: "); } },
    { id: "residencial", k: ["residencial", "janela", "apartamento", "comercial", "empresa", "loja", "escritorio", "vidro da casa", "sacada", "vitrine"],
      a: function () { return "Fazemos <b>insulfilme residencial e comercial</b> também: janelas, sacadas, vitrines e escritórios. <a href=\"/residencial.html\" target=\"_blank\" rel=\"noopener\">Saiba mais →</a>"; } },
    { id: "outra", k: isFilm ? ["volante", "capa de volante"] : ["insulfilm", "insufilm", "pelicula", "filme", "vidro escuro", "fume"],
      a: function () { return "Fazemos sim! Temos um catálogo só de <b>" + esc(OUTRA.nome.toLowerCase()) + "</b>, com " + OUTRA.itens.length + " vídeos: <a href=\"" + esc(OUTRA.link) + "\">abrir catálogo →</a>"; } },
    { id: "redes", k: ["instagram", "insta", "tiktok", "youtube", "facebook", "rede", "redes sociais", "seguir", "perfil"],
      a: function () { return "Siga a Master Soud:" + ul(socials().map(function (x) { return '<a href="' + esc(x[3]) + '" target="_blank" rel="noopener">' + x[2] + "</a>"; })); } },
    { id: "humano", k: ["atendente", "humano", "pessoa", "falar com", "whatsapp", "whats", "zap", "agendar", "agenda", "marcar", "vaga", "ligar", "telefone", "contato"],
      a: function () { return "Claro! Toque abaixo e fale direto com a equipe no WhatsApp. 👇" + waBtn("Falar no WhatsApp", waGeral); } },
    { id: "obrigado", k: ["obrigad", "valeu", "vlw", "show", "top", "massa", "beleza", "blz", "ok", "certo", "entendi"],
      a: function () { return "Por nada! 🙌 Quando quiser, é só mandar o modelo do carro no WhatsApp para agendar." + waBtn("Agendar agora", waGeral); } }
  ];
  if (!isFilm) INTENTS = INTENTS.filter(function (i) { return i.id !== "residencial"; });
  [["semi", /semi/i, ["semissintetica", "semi sintetica", "semissintetico", "semi"]],
   ["premium", /premium|couro/i, ["premium", "couro legitimo", "couro", "legitimo", "costura na maquina", "fibra de carbono", "carbono", "perfurado"]]
  ].forEach(function (d) {
    var x = vitBy(d[1]); if (!x) return;
    INTENTS.push({ id: d[0], k: d[2], a: function () {
      var o = (C.opcoes || []).filter(function (op) { return d[1].test(op.nome); })[0];
      return "<b>" + esc(x.v.titulo) + "</b>: " + esc(x.v.texto) + (o && o.tempo ? "<br><br>Tempo de serviço: " + esc(o.tempo) + "." : "") + "<br><br>" + scrollBtn(x.id, "Ver os " + x.items.length + " trabalhos em destaque");
    } });
  });

  var QUICK = isFilm
    ? [["Como usar o catálogo", "como"], ["Opções de película", "opcoes"], ["Qual tonalidade escolher?", "tom"], ["Garantia", "garantia"], ["Cuidados depois", "cuidados"], ["Valores", "preco"], ["Endereço e horário", "local"], ["Atende a domicílio?", "domicilio"], ["Falar com atendente", "humano"]]
    : [["Como usar o catálogo", "como"], ["Capa premium em couro", "premium"], ["Capa semissintética", "semi"], ["Diferença entre as capas", "opcoes"], ["Tempo de serviço", "tempo"], ["Durabilidade", "garantia"], ["Cuidados", "cuidados"], ["Valores", "preco"], ["Endereço e horário", "local"], ["Falar com atendente", "humano"]];

  function intentById(id) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i]; }
  function match(text) {
    var t = " " + norm(text) + " ", best = null, score = 0;
    INTENTS.forEach(function (it) {
      var s = 0;
      it.k.forEach(function (k) { var nk = norm(k); if (t.indexOf(nk.length <= 3 ? " " + nk + " " : nk) >= 0) s += nk.length > 6 ? 2 : 1; });
      if (it.id === "oi" || it.id === "obrigado") s *= .6;
      if (it.id === "preco") s *= 1.3; // pergunta de valor tem prioridade
      if (it.id === "semi" || it.id === "premium") s *= 1.4;
      if (s > score) { score = s; best = it; }
    });
    return best;
  }
  function addMsg(html, who) {
    var d = document.createElement("div");
    d.className = "msg " + who; d.innerHTML = html;
    bot.log.appendChild(d);
    bindWa(d);
    $$("[data-sec]", d).forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (innerWidth < 560) closeBot();
        var el = document.getElementById(a.getAttribute("data-sec"));
        if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      });
    });
    bot.log.scrollTop = bot.log.scrollHeight;
    return d;
  }
  function botSay(html, delay) {
    var t = document.createElement("div");
    t.className = "msg b typing"; t.innerHTML = "<i></i><i></i><i></i>";
    bot.log.appendChild(t); bot.log.scrollTop = bot.log.scrollHeight;
    return new Promise(function (res) { setTimeout(function () { t.remove(); res(addMsg(html, "b")); }, reduce ? 0 : (delay || 650)); });
  }
  function ask(text, intentId) {
    addMsg(esc(text), "u");
    var it = intentId ? intentById(intentId) : match(text);
    track("chat_question", { categoria: C.id, intent: it ? it.id : "sem_resposta" });
    if (it) return botSay(it.a());
    return botSay("Essa eu não sei responder por aqui. 🤔 Mas a equipe responde rapidinho no WhatsApp: toque abaixo que sua pergunta já vai junto." +
      waBtn("Perguntar no WhatsApp", "Olá! Vi o catálogo de " + C.nome.toLowerCase() + " e tenho uma dúvida: " + text));
  }
  function renderQuick() {
    bot.quick.innerHTML = QUICK.map(function (q) { return '<button type="button" data-q="' + q[1] + '">' + esc(q[0]) + "</button>"; }).join("");
    $$("button", bot.quick).forEach(function (b) { b.addEventListener("click", function () { ask(b.textContent, b.getAttribute("data-q")); }); });
  }
  function greet() {
    if (bot.started) return;
    bot.started = true;
    botSay("Olá! 👋 Seja bem-vindo ao catálogo de <b>" + esc(C.nome.toLowerCase()) + "</b> da Master Soud.", 400)
      .then(function () {
        return botSay("Aqui estão <b>" + C.itens.length + " trabalhos reais</b> feitos na nossa oficina." + (VITS.length ? " Logo no topo estão em destaque: " + VITS.map(function (x) { return "<b>" + esc(x.v.titulo.toLowerCase()) + "</b>"; }).join(" e ") + "." : "") + " Toque em qualquer vídeo para assistir e arraste para o lado para ver o próximo. Mais abaixo você encontra as opções, " + (isFilm ? "as tonalidades, " : "") + "a garantia e os cuidados depois do serviço.", 1000);
      })
      .then(function () { return botSay("Ficou com alguma dúvida? Toque num assunto abaixo ou escreva sua pergunta. 👇", 700); });
  }
  function openBot() {
    bot.panel.hidden = false; bot.peek.hidden = true; bot.badge.hidden = true;
    bot.fab.setAttribute("aria-expanded", "true");
    $("#bot").classList.add("open");
    greet();
    if (finePointer) setTimeout(function () { $("#botInput").focus(); }, 300);
    track("chat_open", { categoria: C.id });
  }
  function closeBot() {
    bot.panel.hidden = true;
    bot.fab.setAttribute("aria-expanded", "false");
    $("#bot").classList.remove("open");
  }
  bot.fab.addEventListener("click", function () { bot.panel.hidden ? openBot() : closeBot(); });
  $("#botClose").addEventListener("click", function () { closeBot(); bot.fab.focus({ preventScroll: true }); });
  $("#botForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = $("#botInput"), v = i.value.trim();
    if (!v) return;
    i.value = ""; ask(v);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bot.panel.hidden && lb.hidden) closeBot(); });

  // resposta automática: o assistente se apresenta sozinho alguns segundos depois
  function autoPeek() {
    var key = "ms_cat_peek_" + C.id, visto = false;
    try { visto = sessionStorage.getItem(key) === "1"; } catch (e) {}
    setTimeout(function () {
      if (!bot.panel.hidden) return;
      bot.badge.hidden = false;
      if (visto) return;
      bot.peek.innerHTML = '<button class="px" aria-label="Fechar">' + ico("x") + "</button><b>Olá! 👋 Posso te ajudar?</b>Te explico como ver os vídeos, as opções, a garantia e os cuidados. Toque aqui.";
      bot.peek.hidden = false;
      try { sessionStorage.setItem(key, "1"); } catch (e) {}
      var y0 = scrollY;
      function esconde() { bot.peek.hidden = true; removeEventListener("scroll", onSc); }
      function onSc() { if (Math.abs(scrollY - y0) > 600) esconde(); }
      addEventListener("scroll", onSc, { passive: true });
      setTimeout(esconde, 11000);
      $(".px", bot.peek).addEventListener("click", function (e) { e.stopPropagation(); esconde(); });
    }, 2500);
  }
  bot.peek.addEventListener("click", openBot);

  /* ---------- início ---------- */
  renderSocial(); renderHero(); renderVitrine(); renderFiltros(); renderGaleria(); renderOpcoes(); renderTons(); renderResto(); renderQuick();
  bindWa(document); bindTilt(document); bindReveal(document);
  autoPeek();
  function abrirDoHash() {
    var id = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!id || !lb.hidden) return;
    [VIT, GAL].some(function (L) {
      var i = L.findIndex(function (it) { return idOf(it) === id; });
      if (i >= 0) openLb(L, i);
      return i >= 0;
    });
  }
  abrirDoHash();
  addEventListener("hashchange", abrirDoHash);
})();
