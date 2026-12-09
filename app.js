/* Homenagem · Turma 4301 · Novas Aventuras — montagem da página e modo telão */
(() => {
  "use strict";
  const CORES = ["#e63946", "#ffb703", "#219ebc", "#6a994e", "#8e5cc4", "#fb8500", "#ef6fa3", "#2a9d8f"];
  const CORES_GRUPO = ["#e63946", "#219ebc", "#8e5cc4", "#fb8500", "#2a9d8f", "#ef6fa3"];
  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  /* ---------- nomes curtos ---------- */
  const DUPLOS = ["Ana", "Maria", "Juan", "Lara", "Carlos"];
  function apelido(nome) {
    const p = nome.split(" ");
    return DUPLOS.includes(p[0]) ? p[0] + " " + p[1] : p[0];
  }

  /* ---------- foto: prefere a versão "Pixar" se existir ---------- */
  function carregaFoto(img, base) {
    const fontes = [`fotos/pixar/${base}.png`, `fotos/pixar/${base}.jpg`, `fotos/estilizadas/${base}.jpg`];
    let i = 0;
    img.onerror = () => { i++; if (i < fontes.length) img.src = fontes[i]; else img.onerror = null; };
    img.src = fontes[0];
  }

  /* ---------- casinha voadora (SVG desenhado aqui) ---------- */
  function rnd(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
  function casaSVG(qtd, seed = 7) {
    const r = rnd(seed);
    const cx = 192, cy = 216; // saída dos fios (chaminé)
    let fios = "", baloes = "";
    const lista = [];
    for (let k = 0; k < qtd; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r());
      const x = 150 + Math.cos(a) * 118 * d, y = 105 + Math.sin(a) * 88 * d;
      lista.push({ x, y, rr: 12 + r() * 7, c: CORES[Math.floor(r() * CORES.length)] });
    }
    lista.sort((p, q) => p.y - q.y);
    for (const b of lista) {
      fios += `<path d="M${cx} ${cy} Q ${(cx + b.x) / 2 + 6} ${(cy + b.y) / 2 + 10} ${b.x.toFixed(1)} ${(b.y + b.rr * 1.15).toFixed(1)}" />`;
    }
    for (const b of lista.reverse()) {
      baloes += `<g><ellipse cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" rx="${b.rr.toFixed(1)}" ry="${(b.rr * 1.17).toFixed(1)}" fill="${b.c}" stroke="rgba(0,0,0,.12)"/>` +
        `<ellipse cx="${(b.x - b.rr * .35).toFixed(1)}" cy="${(b.y - b.rr * .45).toFixed(1)}" rx="${(b.rr * .25).toFixed(1)}" ry="${(b.rr * .35).toFixed(1)}" fill="#fff" opacity=".45" transform="rotate(-25 ${b.x.toFixed(1)} ${b.y.toFixed(1)})"/></g>`;
    }
    return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Casinha voando presa a balões">
      <g stroke="rgba(70,70,70,.55)" stroke-width="1" fill="none">${fios}</g>
      ${baloes}
      <!-- chaminé -->
      <rect x="184" y="214" width="17" height="40" fill="#b5523b" stroke="#6b2f22" stroke-width="2"/>
      <rect x="181" y="210" width="23" height="7" fill="#8f3e2d" stroke="#6b2f22" stroke-width="2"/>
      <!-- telhado -->
      <polygon points="74,278 160,206 246,278" fill="#6d5a8a" stroke="#3d3152" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="96,270 160,218 224,270" fill="#857099"/>
      <circle cx="160" cy="250" r="11" fill="#fff3c4" stroke="#3d3152" stroke-width="3"/>
      <!-- corpo da casa -->
      <rect x="90" y="276" width="140" height="104" fill="#a8d8e0" stroke="#2f5d66" stroke-width="3"/>
      <g stroke="#8cc2cc" stroke-width="2">
        <line x1="92" y1="292" x2="228" y2="292"/><line x1="92" y1="308" x2="228" y2="308"/>
        <line x1="92" y1="324" x2="228" y2="324"/><line x1="92" y1="340" x2="228" y2="340"/>
        <line x1="92" y1="356" x2="228" y2="356"/><line x1="92" y1="372" x2="228" y2="372"/>
      </g>
      <!-- janelas e porta -->
      <rect x="104" y="296" width="30" height="30" fill="#fff3c4" stroke="#fff" stroke-width="4"/>
      <line x1="119" y1="296" x2="119" y2="326" stroke="#fff" stroke-width="3"/>
      <rect x="186" y="296" width="30" height="30" fill="#fff3c4" stroke="#fff" stroke-width="4"/>
      <line x1="201" y1="296" x2="201" y2="326" stroke="#fff" stroke-width="3"/>
      <rect x="146" y="324" width="28" height="56" rx="3" fill="#e76f51" stroke="#8a3520" stroke-width="3"/>
      <circle cx="168" cy="354" r="2.5" fill="#ffd166"/>
      <!-- varanda -->
      <polygon points="84,322 236,322 230,314 90,314" fill="#f4a261" stroke="#9c5a26" stroke-width="2"/>
      <rect x="84" y="378" width="152" height="9" rx="2" fill="#c9a27a" stroke="#7d5a3a" stroke-width="2"/>
      <g fill="#fff" stroke="#9aa" stroke-width="1">
        <rect x="94" y="360" width="5" height="18"/><rect x="108" y="360" width="5" height="18"/>
        <rect x="122" y="360" width="5" height="18"/><rect x="193" y="360" width="5" height="18"/>
        <rect x="207" y="360" width="5" height="18"/><rect x="221" y="360" width="5" height="18"/>
      </g>
      <rect x="90" y="357" width="44" height="5" fill="#fff" stroke="#9aa"/>
      <rect x="186" y="357" width="44" height="5" fill="#fff" stroke="#9aa"/>
    </svg>`;
  }
  function desenhaCasas(raiz = document) {
    raiz.querySelectorAll(".casa").forEach((c, i) => { c.innerHTML = casaSVG(+c.dataset.baloes || 40, 11 + i * 5); });
  }

  /* ---------- balão de retrato ---------- */
  function balaoRetrato(aluno) {
    const b = el("div", "balao");
    const bolha = el("div", "bolha");
    const img = el("img");
    img.alt = "Retrato estilizado de " + aluno.nome;
    img.loading = "lazy";
    carregaFoto(img, aluno.foto);
    bolha.append(img);
    b.append(bolha, el("span", "no"));
    b.insertAdjacentHTML("beforeend", '<svg class="fio" viewBox="0 0 20 26"><path d="M10 0 C 2 8, 18 14, 10 26" stroke="#777" stroke-width="1.6" fill="none"/></svg>');
    return b;
  }
  function insignia(aluno) {
    const s = el("span", "insignia");
    s.append(el("span", "emo", aluno.emoji), el("span", null, aluno.insignia));
    return s;
  }

  /* ---------- carta, cartões, álbum, final ---------- */
  function montaPagina() {
    $("#cartaTitulo").textContent = CARTA.titulo;
    CARTA.paragrafos.forEach(p => $("#cartaTexto").append(el("p", null, p)));
    $("#cartaAssinatura").textContent = CARTA.assinatura;

    const box = $("#expedicoes");
    let n = 0;
    GRUPOS.forEach((g, gi) => {
      const sec = el("div", "expedicao");
      sec.style.setProperty("--cor", CORES_GRUPO[gi % CORES_GRUPO.length]);
      const cab = el("div", "expedicao-cab");
      cab.append(el("span", "expedicao-num", "Expedição " + g.n), el("h3", null, g.titulo), el("p", null, g.sub));
      const grade = el("div", "cartoes");
      ALUNOS.filter(a => a.g === g.n).forEach(a => {
        const c = el("article", "cartao");
        c.tabIndex = 0;
        c.style.setProperty("--cor", CORES[n % CORES.length]);
        c.style.setProperty("--atraso", (-(n * 0.7) % 6) + "s");
        c.append(balaoRetrato(a), el("h4", null, a.nome), insignia(a), el("p", "frase", a.frase));
        const idx = ALUNOS.indexOf(a);
        c.addEventListener("click", () => abreTelao(slideDoAluno(idx)));
        c.addEventListener("keydown", e => { if (e.key === "Enter") abreTelao(slideDoAluno(idx)); });
        grade.append(c);
        n++;
      });
      sec.append(cab, grade);
      box.append(sec);
    });

    ALBUM.forEach((f, i) => {
      const fig = el("figure", "polaroid");
      const img = el("img");
      img.src = f.foto; img.alt = f.legenda; img.loading = "lazy";
      fig.append(img, el("figcaption", null, f.legenda));
      fig.tabIndex = 0;
      fig.title = "Clique para ampliar";
      fig.addEventListener("click", () => abreFoto(i));
      fig.addEventListener("keydown", e => { if (e.key === "Enter") abreFoto(i); });
      $("#albumFotos").append(fig);
    });

    $("#finalTitulo").textContent = FINAL.titulo;
    FINAL.paragrafos.forEach(p => $("#finalTexto").append(el("p", null, p)));
    $("#finalAssinatura").textContent = FINAL.assinatura;
  }

  /* ---------- balões soltos ---------- */
  function soltaBalao(texto, opts = {}) {
    const camada = opts.camada || $("#camadaBaloes");
    const b = el("div", "solto");
    const t = opts.t || (texto ? 74 + Math.random() * 18 : 34 + Math.random() * 26);
    b.style.setProperty("--t", t + "px");
    b.style.setProperty("--cor", CORES[Math.floor(Math.random() * CORES.length)]);
    b.style.left = (opts.x != null ? opts.x : Math.random() * 94) + "vw";
    const dur = opts.dur || 7 + Math.random() * 5;
    b.style.animationDuration = dur + "s";
    b.style.animationDelay = (opts.atraso || 0) + "s";
    const corpo = el("div", "corpo", texto || "");
    b.append(corpo, el("div", "linha"));
    camada.append(b);
    setTimeout(() => b.remove(), (dur + (opts.atraso || 0)) * 1000 + 200);
  }
  function soltaTurma() {
    const nomes = ALUNOS.map(a => apelido(a.nome));
    nomes.sort(() => Math.random() - .5).forEach((n, i) => soltaBalao(n, { atraso: i * 0.22 }));
    for (let i = 0; i < 25; i++) soltaBalao("", { atraso: Math.random() * 6 });
    soltaBalao("4301", { atraso: 7, t: 110, x: 45, dur: 10 });
  }

  /* ---------- modo telão ---------- */
  const SLIDES = [];
  function montaSlides() {
    SLIDES.push({ tipo: "capa" }, { tipo: "carta" });
    GRUPOS.forEach((g, gi) => {
      SLIDES.push({ tipo: "grupo", g, cor: CORES_GRUPO[gi % CORES_GRUPO.length] });
      ALUNOS.forEach((a, i) => { if (a.g === g.n) SLIDES.push({ tipo: "aluno", i }); });
    });
    SLIDES.push({ tipo: "final" });
  }
  const slideDoAluno = i => SLIDES.findIndex(s => s.tipo === "aluno" && s.i === i);
  let atual = 0;

  function textoSlide(cls, titulo, paragrafos, assinatura) {
    const d = el("div", "slide-texto entrar " + cls);
    d.append(el("h2", null, titulo));
    paragrafos.forEach(p => d.append(el("p", null, p)));
    d.append(el("p", "assinatura manuscrito", assinatura));
    return d;
  }

  function mostra(k) {
    atual = Math.max(0, Math.min(SLIDES.length - 1, k));
    const s = SLIDES[atual];
    const box = $("#telaoSlide");
    box.innerHTML = "";
    box.scrollTop = 0;
    if (s.tipo === "capa") {
      const d = el("div", "slide-capa entrar");
      d.innerHTML = '<div class="casa" data-baloes="50"></div>';
      d.append(el("span", "kicker", "Turma 4301 · 2024 – 2026"), el("h2", null, "Novas Aventuras"),
        el("p", null, "Uma homenagem aos aventureiros que agora levantam voo"));
      box.append(d);
      desenhaCasas(d);
    } else if (s.tipo === "carta") {
      box.append(textoSlide("", CARTA.titulo, CARTA.paragrafos, CARTA.assinatura));
    } else if (s.tipo === "grupo") {
      const d = el("div", "slide-capa entrar");
      d.style.setProperty("--cor", s.cor);
      d.append(el("span", "kicker", "Expedição " + s.g.n), el("h2", null, s.g.titulo), el("p", null, s.g.sub));
      const fila = el("div", "fila-baloes");
      ALUNOS.forEach((a, i) => {
        if (a.g !== s.g.n) return;
        const b = balaoRetrato(a);
        b.style.setProperty("--cor", CORES[i % CORES.length]);
        b.querySelector("img").loading = "eager";
        b.append(el("span", "nome-curto", apelido(a.nome)));
        fila.append(b);
      });
      d.append(fila);
      box.append(d);
    } else if (s.tipo === "aluno") {
      const a = ALUNOS[s.i];
      const d = el("div", "slide-aluno entrar");
      d.style.setProperty("--cor", CORES[s.i % CORES.length]);
      const bal = balaoRetrato(a);
      bal.querySelector("img").loading = "eager";
      const cartao = el("div", "cartao-telao");
      const g = GRUPOS.find(x => x.n === a.g);
      cartao.append(el("div", "rotulo", "Expedição " + g.n + " · " + g.titulo), el("h2", null, a.nome), insignia(a), el("p", "frase", a.frase));
      d.append(bal, cartao);
      box.append(d);
      for (let i = 0; i < 4; i++) soltaBalao("", { atraso: i * .35, dur: 6 + Math.random() * 3, camada: $("#telao .telao-ceu") });
    } else if (s.tipo === "final") {
      box.append(textoSlide("slide-final", FINAL.titulo, FINAL.paragrafos, FINAL.assinatura));
      soltaTurma();
    }
    const nAlunos = SLIDES.slice(0, atual + 1).filter(x => x.tipo === "aluno").length;
    $("#telaoPos").textContent = s.tipo === "aluno" ? `Aventureiro ${nAlunos} de ${ALUNOS.length}` : `${atual + 1} / ${SLIDES.length}`;
  }

  function abreTelao(k = 0) {
    const t = $("#telao");
    t.hidden = false;
    document.body.style.overflow = "hidden";
    mostra(k);
  }
  function fechaTelao() {
    $("#telao").hidden = true;
    document.body.style.overflow = "";
    if (document.fullscreenElement) document.exitFullscreen();
  }
  function telaCheia() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }

  /* ---------- foto ampliada (álbum) ---------- */
  let fotoAtual = 0;
  function mostraFoto(i) {
    fotoAtual = (i + ALBUM.length) % ALBUM.length;
    const f = ALBUM[fotoAtual];
    const img = $("#ampliadaImg");
    img.classList.remove("entrar");
    void img.offsetWidth; // reinicia a animação
    img.src = f.foto; img.alt = f.legenda;
    img.classList.add("entrar");
    $("#ampliadaLegenda").textContent = f.legenda + "  ·  " + (fotoAtual + 1) + " / " + ALBUM.length;
  }
  function abreFoto(i) {
    $("#ampliada").hidden = false;
    document.body.style.overflow = "hidden";
    mostraFoto(i);
    $("#ampFechar").focus();
  }
  function fechaFoto() {
    $("#ampliada").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- eventos ---------- */
  document.addEventListener("keydown", e => {
    if (!$("#ampliada").hidden) {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); mostraFoto(fotoAtual + 1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); mostraFoto(fotoAtual - 1); }
      else if (e.key === "Escape") fechaFoto();
      return;
    }
    if ($("#telao").hidden) return;
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); mostra(atual + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); mostra(atual - 1); }
    else if (e.key === "Home") mostra(0);
    else if (e.key === "End") mostra(SLIDES.length - 1);
    else if (e.key === "Escape") fechaTelao();
    else if (e.key === "f" || e.key === "F") telaCheia();
  });

  function iniciar() {
    montaPagina();
    montaSlides();
    desenhaCasas();
    $("#btnApresentar").addEventListener("click", () => abreTelao(0));
    $("#telaoAnt").addEventListener("click", () => mostra(atual - 1));
    $("#telaoProx").addEventListener("click", () => mostra(atual + 1));
    $("#telaoFechar").addEventListener("click", fechaTelao);
    $("#telaoTela").addEventListener("click", telaCheia);
    $("#btnSoltar").addEventListener("click", soltaTurma);
    $("#ampFechar").addEventListener("click", fechaFoto);
    $("#ampAnt").addEventListener("click", e => { e.stopPropagation(); mostraFoto(fotoAtual - 1); });
    $("#ampProx").addEventListener("click", e => { e.stopPropagation(); mostraFoto(fotoAtual + 1); });
    $("#ampliada").addEventListener("click", e => { if (e.target.id === "ampliada" || e.target.id === "ampliadaImg") fechaFoto(); });

    // solta a turma quando a despedida aparece pela primeira vez
    let soltou = false;
    new IntersectionObserver((ents, obs) => {
      if (ents[0].isIntersecting && !soltou) { soltou = true; soltaTurma(); obs.disconnect(); }
    }, { threshold: .35 }).observe($("#final"));

    // ?so=<id> mostra só uma seção (útil para capturas de tela)
    const so = new URLSearchParams(location.search).get("so");
    if (so) document.querySelectorAll("header.ceu, section.secao").forEach(x => { if (x.id !== so) x.style.display = "none"; });

    // ?foto=N abre a foto N do álbum ampliada (útil para testes)
    const qf = new URLSearchParams(location.search).get("foto");
    if (qf != null) abreFoto(+qf || 0);

    // ?telao=N abre direto no modo telão (útil para testes)
    const q = new URLSearchParams(location.search).get("telao");
    if (q != null) abreTelao(+q || 0);
  }
  iniciar();
})();
