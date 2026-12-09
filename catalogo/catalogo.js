/* ============ MASTER SOUD — CATÁLOGO (lógica) ============ */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var DATA = window.CATALOGO || { categorias: [] };
  var CATS = DATA.categorias;
  var WA = CFG.whatsapp || "5562998103265";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ico(id) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function waLink(msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg || CFG.whatsappDefaultMsg || "Olá!"); }
  function track(name, params) { try { if (window.gtag) gtag("event", name, params || {}); } catch (e) {} }
  function idOf(item) { return (item.id || item.src.split("/").pop().replace(/\.[a-z0-9]+$/i, "")); }
  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }
  function totalItens() { return CATS.reduce(function (n, c) { return n + c.itens.length; }, 0); }

  /* ---------- WhatsApp ---------- */
  function bindWa(root) {
    $$("[data-wa]", root).forEach(function (a) {
      a.href = waLink(a.getAttribute("data-wa"));
      a.target = "_blank"; a.rel = "noopener";
      if (!a._wa) { a._wa = 1; a.addEventListener("click", function () { track("generate_lead", { method: "whatsapp", origem: "catalogo" }); }); }
    });
  }

  /* ---------- topo: stats + pilha 3D ---------- */
  function renderHero() {
    $("#stats").innerHTML =
      "<li><b>" + totalItens() + "</b>vídeos de trabalhos</li>" +
      "<li><b>" + CATS.length + "</b>menus de serviços</li>" +
      "<li><b>Windowblue</b>aplicador autorizado</li>";
    var order = [0, 1, 2].map(function (i) { return CATS[i]; }).filter(Boolean);
    // card do meio = insulfilme (o mais pedido)
    if (order.length === 3) order = [order[0], order[1], order[2]];
    $("#stack").innerHTML = order.map(function (c) {
      var capa = (c.itens[0] && c.itens[0].capa) || "/og-image.jpg";
      return '<div class="c3d" data-go="' + c.id + '"><img src="' + esc(capa) + '" alt="" width="432" height="768"><span>' + ico(c.icone) + esc(c.nome) + "</span></div>";
    }).join("");
    $$("#stack .c3d").forEach(function (el) {
      el.addEventListener("click", function () { selectCat(el.getAttribute("data-go"), true); });
    });

    var stack = $("#stack"), t0 = performance.now(), px = null, py = null, raf;
    if (!reduce) {
      window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5;
      }, { passive: true });
      var loop = function (t) {
        var s = (t - t0) / 1000, ry, rx;
        if (px !== null) { ry = px * 34 - 6; rx = -py * 18 + 4; }
        else { ry = Math.sin(s * .5) * 16 - 4; rx = Math.cos(s * .4) * 5 + 6; }
        stack.style.setProperty("--ry", ry.toFixed(2) + "deg");
        stack.style.setProperty("--rx", rx.toFixed(2) + "deg");
        raf = requestAnimationFrame(loop);
      };
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(loop); }
        else { cancelAnimationFrame(raf); raf = null; }
      });
      io.observe($("#stage"));
    }
  }

  /* ---------- abas ---------- */
  var current = null;
  function renderTabs() {
    $("#tabs").innerHTML = CATS.map(function (c) {
      return '<button class="tab" role="tab" id="tab-' + c.id + '" aria-controls="painel" aria-selected="false" data-cat="' + c.id + '">' +
        ico(c.icone) + "<span>" + esc(c.nome) + "</span><em>" + c.itens.length + "</em></button>";
    }).join("");
    $$("#tabs .tab").forEach(function (b) {
      b.addEventListener("click", function () { selectCat(b.getAttribute("data-cat"), true); });
    });
    $("#tabs").addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var i = CATS.findIndex(function (c) { return c.id === current; });
      i = (i + (e.key === "ArrowRight" ? 1 : -1) + CATS.length) % CATS.length;
      selectCat(CATS[i].id, false); $("#tab-" + CATS[i].id).focus();
    });
  }

  function selectCat(id, scroll) {
    var c = catById(id) || CATS[0];
    if (!c) return;
    var changed = current !== c.id;
    current = c.id;
    $$("#tabs .tab").forEach(function (b) {
      var on = b.getAttribute("data-cat") === c.id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    $("#painel").setAttribute("aria-labelledby", "tab-" + c.id);
    if (changed) { renderPainel(c); track("catalog_tab", { categoria: c.id }); }
    if (location.hash.split("/")[0] !== "#" + c.id) history.replaceState(null, "", "#" + c.id);
    if (scroll) {
      var topH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--top"), 10) || 64;
      var y = $("#painel").getBoundingClientRect().top + scrollY - topH - $(".tabs-wrap").offsetHeight + 4;
      scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    }
  }

  /* ---------- painel da categoria ---------- */
  var filtroAtual = "Todos";
  function renderPainel(c) {
    filtroAtual = "Todos";
    var h = '<div class="p-head"><span class="eyebrow">' + esc(c.nome) + "</span><h2>" + esc(c.titulo) + "</h2><p>" + esc(c.resumo) + "</p></div>";

    if (c.opcoes && c.opcoes.length) {
      h += '<div class="bloco"><h3>' + ico("layers") + "Opções</h3><div class=\"opcoes\">" + c.opcoes.map(function (o) {
        var msg = "Olá! Vi no catálogo a opção " + o.nome + " (" + c.nome + ") e quero um orçamento. Meu carro é: ";
        return '<article class="op tilt reveal"><div class="op-top"><div><h4>' + esc(o.nome) + '</h4><p class="dest">' + esc(o.destaque || "") + "</p></div>" +
          (o.selo ? '<span class="selo">' + esc(o.selo) + "</span>" : "") + "</div>" +
          (DATA.mostrarPrecos && o.preco ? '<p class="preco">' + esc(o.preco) + "<small>hatch e sedan</small></p>" : "") +
          (o.tempo ? '<span class="tempo">' + ico("clock") + "Tempo de serviço " + esc(o.tempo) + "</span>" : "") +
          "<ul>" + o.itens.map(function (t) { return "<li>" + ico("check") + "<span>" + esc(t) + "</span></li>"; }).join("") + "</ul>" +
          '<a class="btn btn-wa" data-wa="' + esc(msg) + '" href="#">' + ico("wa") + "Quero essa opção</a></article>";
      }).join("") + "</div></div>";
    }

    if (c.legenda && c.legenda.length) {
      h += '<div class="bloco"><h3>' + ico("sun") + 'Tonalidades <small>quanto menor o número, mais escura</small></h3><div class="legenda">' +
        c.legenda.map(function (l) { return '<div class="reveal"><b>' + esc(l[0]) + "</b>" + esc(l[1]) + "</div>"; }).join("") + "</div></div>";
    }

    if (c.servicos && c.servicos.length) {
      h += '<div class="bloco"><h3>' + ico("wrench") + 'Serviços <small>toque para saber mais</small></h3><div class="servicos">' +
        c.servicos.map(function (s) {
          var inner = ico(s.icone || "bolt") + "<span>" + esc(s.nome) + "</span>";
          return s.link ? '<a class="srv reveal" href="' + esc(s.link) + '" target="_blank" rel="noopener">' + inner + '<svg class="ico go"><use href="#i-arrow"/></svg></a>'
            : '<a class="srv reveal" data-wa="' + esc("Olá! Vi no catálogo e quero saber sobre: " + s.nome + ". Meu carro é: ") + '" href="#">' + inner + ico("wa").replace('class="ico"', 'class="ico go"') + "</a>";
        }).join("") + "</div></div>";
    }

    var tags = ["Todos"];
    c.itens.forEach(function (it) { if (it.tag && tags.indexOf(it.tag) < 0) tags.push(it.tag); });
    h += '<div class="bloco"><h3>' + ico("play") + "Trabalhos em vídeo <small>" + c.itens.length + " " + (c.itens.length === 1 ? "vídeo" : "vídeos") + "</small></h3>" +
      (tags.length > 2 ? '<div class="filtros" role="group" aria-label="Filtrar vídeos">' + tags.map(function (t) {
        return '<button class="filtro" aria-pressed="' + (t === "Todos") + '" data-f="' + esc(t) + '">' + esc(t) + "</button>";
      }).join("") + "</div>" : "") +
      '<div class="galeria" id="galeria"></div></div>';

    if (c.cuidados && c.cuidados.length) {
      h += '<div class="bloco"><h3>' + ico("shield") + "Orientações</h3><ul class=\"cuidados reveal\">" +
        c.cuidados.map(function (t) { return "<li>" + ico("check") + "<span>" + esc(t) + "</span></li>"; }).join("") + "</ul></div>";
    }

    h += '<div class="p-cta"><a class="btn btn-wa" data-wa="' + esc("Olá! Vi o catálogo de " + c.nome + " e quero um orçamento. Meu carro é: ") + '" href="#">' + ico("wa") + "Orçamento de " + esc(c.nome.toLowerCase()) + "</a><p>Resposta rápida, direto com a equipe.</p></div>";

    var p = $("#painel");
    p.classList.remove("entra"); void p.offsetWidth;
    p.innerHTML = h;
    if (!reduce) p.classList.add("entra");
    renderGaleria(c);
    $$(".filtro", p).forEach(function (b) {
      b.addEventListener("click", function () {
        filtroAtual = b.getAttribute("data-f");
        $$(".filtro", p).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderGaleria(c);
      });
    });
    bindWa(p); bindTilt(p); bindReveal(p);
  }

  function itensFiltrados(c) {
    return c.itens.filter(function (it) { return filtroAtual === "Todos" || it.tag === filtroAtual; });
  }

  function renderGaleria(c) {
    var g = $("#galeria"), list = itensFiltrados(c);
    if (!list.length) {
      g.innerHTML = '<div class="vazio"><b>Novos trabalhos chegando</b>Em breve publicamos mais vídeos aqui.</div>';
      return;
    }
    g.innerHTML = list.map(function (it, i) {
      return '<button class="item tilt reveal" data-i="' + i + '" aria-label="Assistir: ' + esc(it.titulo) + '">' +
        '<img src="' + esc(it.capa || it.src) + '" alt="" loading="lazy" decoding="async" width="432" height="768">' +
        (it.tag ? '<span class="tag" data-t="' + esc(it.tag) + '">' + esc(it.tag) + "</span>" : "") +
        (it.tipo !== "foto" ? '<span class="play">' + ico("play") + "</span>" : "") +
        '<span class="t">' + esc(it.titulo) + "</span></button>";
    }).join("");
    $$(".item", g).forEach(function (b) {
      b.addEventListener("click", function () { openLb(c, list, +b.getAttribute("data-i")); });
    });
    bindTilt(g); bindReveal(g);
  }

  /* ---------- efeitos 3D ---------- */
  function bindTilt(root) {
    if (!finePointer || reduce) return;
    $$(".tilt", root).forEach(function (el) {
      if (el._tilt) return; el._tilt = 1;
      if (!$(".glare", el) && getComputedStyle(el).position !== "static") el.insertAdjacentHTML("beforeend", '<i class="glare"></i>');
      else if (!$(".glare", el)) { el.style.position = "relative"; el.insertAdjacentHTML("beforeend", '<i class="glare"></i>'); }
      var max = el.classList.contains("item") ? 12 : 7;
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

  var revIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target, d = (+el.getAttribute("data-d") || 0);
        setTimeout(function () { el.classList.add("vis"); setTimeout(function () { el.classList.remove("reveal", "vis"); }, 800); }, d);
        revIO.unobserve(el);
      }
    });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  function bindReveal(root) {
    var els = $$(".reveal:not(.vis)", root);
    els.forEach(function (el, i) {
      if (!revIO || reduce) { el.classList.add("vis"); return; }
      el.setAttribute("data-d", (i % 4) * 70);
      revIO.observe(el);
    });
  }

  /* ---------- player ---------- */
  var lb = $("#lb"), lbList = [], lbI = 0, lbCat = null, lastFocus = null;
  function openLb(c, list, i) {
    lbCat = c; lbList = list; lbI = i; lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = "hidden";
    showLb(true);
    $(".lb-x", lb).focus();
  }
  function showLb(userGesture) {
    var it = lbList[lbI], m = $("#lbMedia");
    if (!it) return;
    if (it.tipo === "foto") {
      m.innerHTML = '<img src="' + esc(it.src) + '" alt="' + esc(it.titulo) + '">';
    } else {
      m.innerHTML = '<video src="' + esc(it.src) + '" poster="' + esc(it.capa || "") + '" controls playsinline preload="auto"></video>';
      var v = $("video", m);
      var p = v.play();
      if (p && p.catch) p.catch(function () { v.muted = true; v.play().catch(function () {}); });
    }
    var tag = $("#lbTag"); tag.textContent = it.tag || ""; tag.setAttribute("data-t", it.tag || ""); tag.hidden = !it.tag;
    $("#lbTitle").textContent = it.titulo;
    $("#lbCount").textContent = lbCat.nome + " · " + (lbI + 1) + " de " + lbList.length;
    $("#lbWa").href = waLink("Olá! Vi no catálogo o trabalho \"" + it.titulo + "\" (" + lbCat.nome + ") e quero um orçamento. Meu carro é: ");
    $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
    history.replaceState(null, "", "#" + lbCat.id + "/" + idOf(it));
    track("catalog_video_open", { categoria: lbCat.id, video: idOf(it) });
  }
  function navLb(d) { if (lbList.length < 2) return; lbI = (lbI + d + lbList.length) % lbList.length; showLb(true); }
  function closeLb() {
    var v = $("#lbMedia video"); if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    $("#lbMedia").innerHTML = "";
    lb.hidden = true; document.body.style.overflow = "";
    if (lbCat) history.replaceState(null, "", "#" + lbCat.id);
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-close]", lb).forEach(function (b) { b.addEventListener("click", closeLb); });
  $("#lbPrev").addEventListener("click", function () { navLb(-1); });
  $("#lbNext").addEventListener("click", function () { navLb(1); });
  $("#lbWa").addEventListener("click", function () { track("generate_lead", { method: "whatsapp", origem: "catalogo_video" }); });
  $("#lbShare").addEventListener("click", function () {
    var it = lbList[lbI], url = location.href.split("#")[0] + "#" + lbCat.id + "/" + idOf(it);
    var data = { title: "Master Soud — " + it.titulo, text: "Olha esse trabalho da Master Soud:", url: url };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast("Link copiado!"); }); }
    track("share", { content_type: "video", item_id: idOf(it) });
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") navLb(1);
    else if (e.key === "ArrowLeft") navLb(-1);
    else if (e.key === "Tab") { // mantém o foco dentro do player
      var f = $$("button:not([hidden]),a[href],video", lb).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  (function swipe() {
    var sx = 0, sy = 0, box = $(".lb-media", lb);
    box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) navLb(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  function toast(t) {
    var el = document.createElement("div");
    el.textContent = t;
    el.setAttribute("role", "status");
    el.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:200;background:#eaf1fa;color:#05070a;padding:10px 18px;border-radius:999px;font-weight:600;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.5)";
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  /* ---------- redes sociais ---------- */
  function renderSocial() {
    var s = [
      ["s-wa", "wa", "WhatsApp", waLink("Olá! Vi o catálogo da Master Soud e quero um orçamento.")],
      ["s-ig", "ig", "Instagram", CFG.instagram],
      ["s-tt", "tt", "TikTok", CFG.tiktok],
      ["s-yt", "yt", "YouTube", CFG.youtube],
      ["s-fb", "fb", "Facebook", CFG.facebook]
    ].filter(function (x) { return x[3]; });
    $("#social").innerHTML = s.map(function (x) {
      return '<a class="' + x[0] + '" href="' + esc(x[3]) + '" target="_blank" rel="noopener">' + ico(x[1]) + "<span>" + x[2] + "</span></a>";
    }).join("");
    $(".s-wa", $("#social")) && $(".s-wa", $("#social")).addEventListener("click", function () { track("generate_lead", { method: "whatsapp", origem: "catalogo_rodape" }); });
    $("#atualizado").textContent = DATA.atualizado || "";
  }

  /* =========================================================
     ASSISTENTE — respostas automáticas
     ========================================================= */
  var bot = {
    panel: $("#botPanel"), log: $("#botLog"), quick: $("#botQuick"), fab: $("#botFab"),
    peek: $("#botPeek"), badge: $("#botBadge"), started: false
  };
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function list(arr) { return "<ul>" + arr.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>"; }
  function waBtn(txt, msg) { return '<a class="btn btn-wa btn-sm" data-wa="' + esc(msg) + '" href="#">' + ico("wa") + esc(txt) + "</a>"; }
  function goBtn(cat, txt) { return '<a href="#' + cat + '" data-go="' + cat + '">' + esc(txt) + " →</a>"; }

  function optLines(c) {
    return (c.opcoes || []).map(function (o) {
      return "<b>" + esc(o.nome) + "</b>" + (DATA.mostrarPrecos && o.preco ? ": " + esc(o.preco) : "") + (o.tempo ? " · " + esc(o.tempo) : "") + "<br><span style=\"color:#94a5bb\">" + esc(o.itens.join(", ")) + "</span>";
    });
  }

  var V = catById("volante") || {}, F = catById("insulfilme") || {}, O = catById("outros") || {};
  var INTENTS = [
    { id: "oi", k: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "eai", "e ai", "opa", "salve", "tudo bem"],
      a: function () { return "Oi! 😊 Em que posso ajudar? Pode perguntar sobre preços, tempo de serviço, garantia, cuidados ou como usar o catálogo."; } },
    { id: "como", k: ["como funciona", "como usa", "como usar", "catalogo", "menu", "menus", "navegar", "ver os videos", "assistir", "onde vejo", "ajuda"],
      a: function () {
        return "É simples:" + list([
          "Lá em cima tem <b>3 menus</b>: Capa de volante, Insulfilme e Outros serviços.",
          "Toque num menu para ver as opções, valores e orientações.",
          "Toque em qualquer vídeo para assistir. Dá para <b>arrastar para o lado</b> e ver o próximo.",
          "No vídeo, o botão verde já abre o WhatsApp falando daquele trabalho."
        ]);
      } },
    { id: "volante", k: ["volante", "capa", "couro", "semi", "sintetic", "costura", "descascad", "gasto", "grudando"],
      a: function () {
        return "Temos 2 opções de capa de volante:<br><br>" + optLines(V).join("<br><br>") +
          "<br><br>O valor depende do modelo do volante, então é só mandar o carro no WhatsApp. " + goBtn("volante", "Ver vídeos de volante");
      } },
    { id: "insulfilme", k: ["insulfilm", "insufilm", "pelicula", "pelicola", "filme", "fume", "window", "windowblue", "vidro escuro", "escurecer"],
      a: function () {
        return "Nossas opções de insulfilme para carro (hatch e sedan):<br><br>" + optLines(F).join("<br><br>") +
          "<br><br>Somos aplicador autorizado Windowblue e Window Premium. " + goBtn("insulfilme", "Ver vídeos de insulfilme");
      } },
    { id: "tom", k: ["g5", "g20", "g35", "g 5", "g 20", "g 35", "tonalidade", "escura", "clara", "transparente", "incolor", "qual pelicula", "qual escolher", "noite"],
      a: function () {
        return "Quanto menor o número, mais escura a película:" + list((F.legenda || []).map(function (l) { return "<b>" + esc(l[0]) + "</b>: " + esc(l[1]); })) +
          "Na dúvida, o aplicador te ajuda a escolher na hora.";
      } },
    { id: "preco", k: ["preco", "valor", "quanto", "custa", "custo", "orcamento", "tabela", "barato", "caro", "promocao", "desconto"],
      a: function () {
        var f = [];
        if (DATA.mostrarPrecos) (F.opcoes || []).forEach(function (o) {
          if (!o.preco) return;
          f.push("<b>" + esc(o.nome) + "</b>: " + esc(o.preco) + (o.destaque ? " · " + esc(o.destaque) : ""));
          o.itens.forEach(function (t) { if (/R\$/.test(t)) f.push(esc(o.nome) + " " + esc(t.charAt(0).toLowerCase() + t.slice(1))); });
        });
        return (f.length ? "<b>Insulfilme</b> (hatch e sedan):" + list(f) : "") +
          "<b>Capa de volante</b> e <b>outros serviços</b>: o valor depende do modelo do carro. Mande o modelo e o ano que a equipe responde rapidinho." +
          waBtn("Pedir orçamento", "Olá! Vi o catálogo e quero um orçamento. Meu carro é: ");
      } },
    { id: "garantia", k: ["garantia", "garante", "dura", "durabilidade", "anos", "descolar", "descola", "bolha", "estragar"],
      a: function () {
        return "A garantia do insulfilme depende da película escolhida. A <b>G20</b>, por exemplo, tem <b>4 anos</b> de garantia. " +
          "Na capa de volante <b>Premium couro legítimo</b>, a durabilidade média é de <b>10 anos</b>.<br><br>Se aparecer qualquer problema, é só chamar a gente.";
      } },
    { id: "cuidados", k: ["cuidado", "lavar", "limpar", "limpeza do vidro", "abaixar", "baixar o vidro", "subir o vidro", "secar", "secagem", "embacad", "depois", "pos"],
      a: function () {
        return "<b>Depois do insulfilme:</b>" + list((F.cuidados || []).map(esc)) + "<b>Capa de volante:</b>" + list((V.cuidados || []).map(esc));
      } },
    { id: "tempo", k: ["tempo", "demora", "quanto tempo", "horas", "minutos", "fica pronto", "pronto", "rapido", "mesmo dia", "esperar"],
      a: function () {
        return "Tempo médio de serviço:" + list([
          "<b>Capa de volante semissintética</b>: cerca de 30 minutos",
          "<b>Capa premium couro legítimo</b>: cerca de meio dia",
          "<b>Insulfilme</b>: combine o horário no WhatsApp que a equipe confirma o tempo para o seu carro"
        ]) + "Você pode esperar no local ou deixar o carro e buscar depois.";
      } },
    { id: "local", k: ["endereco", "onde fica", "onde e", "localizacao", "local", "mapa", "chegar", "rua", "bairro", "aparecida", "goiania", "horario", "abre", "fecha", "funciona", "sabado", "domingo", "aberto"],
      a: function () {
        return "<b>Endereço:</b> Rua Itu, Qd. 80, Lt. 2-A, Vila Brasília, Aparecida de Goiânia/GO<br><a href=\"" + esc($("#mapa").href) + "\" target=\"_blank\" rel=\"noopener\">Abrir no mapa →</a><br><br>" +
          "<b>Horário:</b><br>Segunda a sexta, 8h às 18h<br>Sábado, 8h às 12h";
      } },
    { id: "pagamento", k: ["pagamento", "pagar", "pix", "cartao", "credito", "debito", "dinheiro", "parcel", "vezes", "boleto"],
      a: function () { return "Aceitamos <b>Pix, cartão de crédito, cartão de débito e dinheiro</b>. Para parcelamento, confirme as condições no WhatsApp."; } },
    { id: "domicilio", k: ["domicilio", "em casa", "na minha casa", "vai ate", "vem ate", "buscar", "atende fora", "delivery", "leva e traz"],
      a: function () { return "Sim! Fazemos <b>atendimento a domicílio</b> em Aparecida de Goiânia e região. Mande seu bairro no WhatsApp que a gente confirma." + waBtn("Combinar atendimento", "Olá! Quero atendimento a domicílio. Meu bairro é: "); } },
    { id: "residencial", k: ["residencial", "janela", "apartamento", "comercial", "empresa", "loja", "escritorio", "vidro da casa", "sacada", "vitrine"],
      a: function () { return "Fazemos <b>insulfilme residencial e comercial</b> também: janelas, sacadas, vitrines e escritórios, com Windowblue. <a href=\"/residencial.html\" target=\"_blank\" rel=\"noopener\">Saiba mais →</a>"; } },
    { id: "outros", k: ["outros", "outro servico", "som", "multimidia", "radio", "alarme", "trava", "vidro eletrico", "camera", "sensor", "re ", "led", "lampada", "farol", "polimento", "eletrica", "bloqueador", "higieniz", "limpeza", "teto", "plotagem", "soleira", "acessorio"],
      a: function () {
        return "Além de volante e insulfilme, fazemos:" + list((O.servicos || []).map(function (s) { return esc(s.nome); })) + goBtn("outros", "Ver outros serviços");
      } },
    { id: "redes", k: ["instagram", "insta", "tiktok", "youtube", "facebook", "rede", "redes sociais", "seguir"],
      a: function () { return "Siga a Master Soud e veja os trabalhos do dia a dia:" + list($$("#social a").map(function (a) { return '<a href="' + esc(a.href) + '" target="_blank" rel="noopener">' + esc(a.textContent) + "</a>"; })); } },
    { id: "humano", k: ["atendente", "humano", "pessoa", "falar com", "whatsapp", "whats", "zap", "agendar", "agenda", "marcar", "horario disponivel", "vaga", "ligar", "telefone", "contato"],
      a: function () { return "Claro! Toque no botão abaixo e fale direto com a equipe no WhatsApp. 👇" + waBtn("Falar no WhatsApp", "Olá! Vi o catálogo e quero falar com um atendente."); } },
    { id: "obrigado", k: ["obrigad", "valeu", "vlw", "show", "top", "massa", "beleza", "blz", "ok", "certo", "entendi"],
      a: function () { return "Por nada! 🙌 Se quiser, já pode mandar o modelo do seu carro no WhatsApp para agendar." + waBtn("Agendar agora", "Olá! Vi o catálogo e quero agendar. Meu carro é: "); } }
  ];

  var QUICK = [
    ["Como usar o catálogo", "como"], ["Capa de volante", "volante"], ["Insulfilme", "insulfilme"],
    ["Preços", "preco"], ["Qual película escolher?", "tom"], ["Garantia", "garantia"], ["Cuidados depois", "cuidados"],
    ["Tempo de serviço", "tempo"], ["Endereço e horário", "local"], ["Pagamento", "pagamento"],
    ["Outros serviços", "outros"], ["Falar com atendente", "humano"]
  ];

  function intentById(id) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i]; }
  function match(text) {
    var t = " " + norm(text) + " ", best = null, score = 0;
    INTENTS.forEach(function (it) {
      var s = 0;
      it.k.forEach(function (k) { if (t.indexOf(norm(k).length <= 3 ? " " + norm(k) + " " : norm(k)) >= 0) s += norm(k).length > 6 ? 2 : 1; });
      if (it.id === "oi" || it.id === "obrigado") s *= .6; // saudação perde para perguntas reais
      if (s > score) { score = s; best = it; }
    });
    return best;
  }

  function addMsg(html, who) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = html;
    bot.log.appendChild(d);
    bindWa(d);
    $$("[data-go]", d).forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); selectCat(a.getAttribute("data-go"), true); if (innerWidth < 560) closeBot(); });
    });
    bot.log.scrollTop = bot.log.scrollHeight;
    return d;
  }
  function botSay(html, delay) {
    var t = document.createElement("div");
    t.className = "msg b typing"; t.innerHTML = "<i></i><i></i><i></i>";
    bot.log.appendChild(t); bot.log.scrollTop = bot.log.scrollHeight;
    return new Promise(function (res) {
      setTimeout(function () { t.remove(); res(addMsg(html, "b")); }, reduce ? 0 : (delay || 650));
    });
  }
  function ask(text, intentId) {
    addMsg(esc(text), "u");
    var it = intentId ? intentById(intentId) : match(text);
    track("chat_question", { intent: it ? it.id : "sem_resposta" });
    if (it) return botSay(it.a());
    return botSay("Hmm, não tenho essa resposta aqui. 🤔 Mas a equipe responde rapidinho no WhatsApp: toque abaixo que sua pergunta já vai junto." +
      waBtn("Perguntar no WhatsApp", "Olá! Vi o catálogo e tenho uma dúvida: " + text));
  }

  function renderQuick() {
    bot.quick.innerHTML = QUICK.map(function (q) { return '<button type="button" data-q="' + q[1] + '">' + esc(q[0]) + "</button>"; }).join("");
    $$("button", bot.quick).forEach(function (b) {
      b.addEventListener("click", function () { ask(b.textContent, b.getAttribute("data-q")); });
    });
  }

  function greet() {
    if (bot.started) return;
    bot.started = true;
    var cat = catById(current);
    botSay("Olá! 👋 Seja bem-vindo ao <b>catálogo da Master Soud</b>.", 400).then(function () {
      return botSay("Aqui você vê nossos trabalhos reais em <b>3 menus</b>: Capa de volante, Insulfilme e Outros serviços. Toque num vídeo para assistir e arraste para o lado para ver o próximo." +
        (cat ? "<br><br>Agora você está vendo <b>" + esc(cat.nome) + "</b>." : ""), 900);
    }).then(function () {
      return botSay("Ficou com alguma dúvida? Toque num dos assuntos abaixo ou escreva sua pergunta. 👇", 700);
    });
  }

  function openBot() {
    bot.panel.hidden = false; bot.peek.hidden = true; bot.badge.hidden = true;
    bot.fab.setAttribute("aria-expanded", "true");
    document.getElementById("bot").classList.add("open");
    greet();
    if (finePointer) setTimeout(function () { $("#botInput").focus(); }, 300);
    track("chat_open", { origem: "catalogo" });
  }
  function closeBot() {
    bot.panel.hidden = true;
    bot.fab.setAttribute("aria-expanded", "false");
    document.getElementById("bot").classList.remove("open");
    bot.fab.focus({ preventScroll: true });
  }
  bot.fab.addEventListener("click", function () { bot.panel.hidden ? openBot() : closeBot(); });
  $("#botClose").addEventListener("click", closeBot);
  bot.peek.addEventListener("click", openBot);
  $("#botForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var i = $("#botInput"), v = i.value.trim();
    if (!v) return;
    i.value = ""; ask(v);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !bot.panel.hidden && lb.hidden) closeBot(); });

  // resposta automática: aparece sozinha poucos segundos depois de abrir o catálogo
  function autoPeek() {
    var visto = false;
    try { visto = sessionStorage.getItem("ms_cat_peek") === "1"; } catch (e) {}
    setTimeout(function () {
      if (!bot.panel.hidden) return;
      bot.badge.hidden = false;
      if (visto) return;
      bot.peek.innerHTML = "<b>Olá! 👋 Posso te ajudar?</b>Te explico como ver os trabalhos, valores, garantia e cuidados. Toque aqui.";
      bot.peek.hidden = false;
      try { sessionStorage.setItem("ms_cat_peek", "1"); } catch (e) {}
      var esconde = function () { bot.peek.hidden = true; removeEventListener("scroll", onSc); };
      var y0 = scrollY, onSc = function () { if (Math.abs(scrollY - y0) > 500) esconde(); };
      addEventListener("scroll", onSc, { passive: true });
      setTimeout(esconde, 10000);
    }, 2600);
  }

  /* ---------- início ---------- */
  function fromHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, "")).split("/");
    var c = catById(h[0]);
    return { cat: c ? c.id : null, vid: h[1] || null };
  }
  function init() {
    if (!CATS.length) return;
    renderHero(); renderTabs(); renderSocial(); renderQuick();
    var r = fromHash();
    selectCat(r.cat || CATS[0].id, false);
    if (r.cat) setTimeout(function () { selectCat(r.cat, true); }, 50);
    if (r.vid) {
      var c = catById(r.cat), idx = c.itens.findIndex(function (it) { return idOf(it) === r.vid; });
      if (idx >= 0) openLb(c, c.itens, idx);
    }
    bindWa(document); bindTilt(document); bindReveal(document);
    autoPeek();
    window.addEventListener("hashchange", function () {
      var r2 = fromHash();
      if (r2.cat && r2.cat !== current) selectCat(r2.cat, true);
      if (r2.vid && lb.hidden) {
        var c2 = catById(r2.cat), i2 = c2 ? c2.itens.findIndex(function (it) { return idOf(it) === r2.vid; }) : -1;
        if (i2 >= 0) openLb(c2, c2.itens, i2);
      }
    });
  }
  init();
})();
