/* Pagina de start, panoul din stânga și uneltele. Se încarcă după app.js. */

/* ---- Subiecte BAC: materiile și anii disponibili ---- */
const interval = function (a, b) { const r = []; for (let an = b; an >= a; an--) r.push(an); return r; };
const SITE_MINISTER = "https://subiecte.edu.ro";
const BAC = [
  ["Română", interval(2014, 2026)],
  ["Matematică", interval(2007, 2026)],
  ["Istorie", interval(2012, 2026)],
  ["Biologie 9-10", interval(2011, 2026)],
  ["Biologie 11-12", interval(2015, 2026)],
  ["Fizică", interval(2010, 2026)],
  ["Informatică", interval(2009, 2026)],
  ["Logică", interval(2013, 2026).concat(2008)],
  ["Chimie", interval(2016, 2026)],
  ["Geografie", interval(2008, 2026)],
  ["Psihologie", interval(2018, 2026)],
  ["Sociologie", interval(2018, 2026)],
  ["Filosofie", interval(2018, 2026)],
  ["Economie", interval(2018, 2026)]
];
/* Șterge de aici profilurile de care nu ai nevoie */
const PROFILURI = ["Real", "Uman", "Tehnologic",
  "Minoritatea maghiară – teoretic real",
  "Minoritatea maghiară – teoretic umanist",
  "Minoritatea maghiară – tehnologic"];

/* PDF-urile: completezi când ai lista. Cheia este "Materie|Profil|An".
   Exemplu de formă: "Materie|Profil|An": "nume-fisier.pdf" */
const PDF_BAC = {};

let bacMaterie = null, bacProfil = 0;

function randeazaBac() {
  const buton = function (activ, actiune, nume) {
    return '<button class="btn"' + (activ ? ' aria-pressed="true"' : '') + ' onclick="' + actiune + '">' + nume + '</button>';
  };
  let h = '<p><a class="btn" href="' + SITE_MINISTER + '" target="_blank" rel="noopener">Site-ul oficial al ministerului</a></p>';
  if (bacMaterie === null) {
    h += '<div class="grila">' + BAC.map(function (m, i) { return buton(false, "deschideBac(" + i + ")", m[0]); }).join("") + '</div>';
  } else {
    const nume = BAC[bacMaterie][0];
    h += '<h2>Alege profilul</h2><div class="grila profiluri">' +
      PROFILURI.map(function (p, i) { return buton(i === bacProfil, "alegeProfil(" + i + ")", p); }).join("") +
      '</div><h2>Alege anul</h2><div class="grila ani">' +
      BAC[bacMaterie][1].map(function (an) { return buton(false, "alegeAn(" + an + ")", an); }).join("") +
      '</div><div id="rezultatAn" aria-live="polite"></div>';
    el("titluView").textContent = "Subiecte BAC: " + nume;
  }
  el("v-unealta").innerHTML = h;
}

function deschideBac(i) {
  bacMaterie = i; bacProfil = 0;
  arata("bac");
  randeazaBac();
  inchidePeTelefon();
}

function alegeProfil(i) { bacProfil = i; randeazaBac(); }

function alegeAn(an) {
  const cheie = BAC[bacMaterie][0] + "|" + PROFILURI[bacProfil] + "|" + an;
  const titlu = BAC[bacMaterie][0] + ", " + PROFILURI[bacProfil] + ", " + an;
  el("rezultatAn").innerHTML = '<div class="rand"><p><b>' + titlu + '</b></p>' + (PDF_BAC[cheie]
    ? '<a class="btn" href="' + encodeURI(PDF_BAC[cheie]) + '" target="_blank" rel="noopener">Deschide PDF</a>'
    : '<p class="mu">PDF-ul nu este încă adăugat.</p>') + '</div>';
  el("rezultatAn").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---- Calendar BAC 2027, sesiunea iunie–iulie ---- */
const CALENDAR = [
  ["22–25 martie 2027", "Simularea probelor scrise"],
  ["12–23 aprilie 2027", "Probele de competențe"],
  ["14 iunie 2027", "Limba și literatura română (scris)"],
  ["15 iunie 2027", "Proba obligatorie a profilului"],
  ["17 iunie 2027", "Proba la alegere"],
  ["18 iunie 2027", "Limba și literatura maternă"],
  ["23 iunie 2027", "Rezultate inițiale și contestații"],
  ["1 iulie 2027", "Rezultate finale"]
];

/* ---- Teste: [întrebare, variante, indexul răspunsului corect] ---- */
const TESTE = [
  ["Cine a scris „Plumb”?", ["Tudor Arghezi", "George Bacovia", "Ion Barbu"], 1],
  ["În ce an a apărut romanul „Ion”?", ["1920", "1881", "1840"], 0],
  ["Câte capitole are „Moara cu noroc”?", ["4", "12", "17"], 2],
  ["Cât este i²?", ["1", "−1", "i"], 1],
  ["Două drepte perpendiculare (cu pante) au produsul pantelor:", ["1", "0", "−1"], 2]
];

const UNELTE = [["bac", "Subiecte BAC"], ["teste", "Teste de antrenament"], ["calendar", "Calendar BAC"]];
let vedere = "materie";
const el = function (id) { return document.getElementById(id); };

function panou(deschis) {
  el("app").classList.toggle("inchis", !deschis);
  el("comutator").setAttribute("aria-expanded", deschis);
  el("comutator").textContent = deschis ? "✕ Închide" : "☰ Meniu";
}

function meniu() {
  const buton = function (activ, actiune, nume) {
    return '<button class="btn"' + (activ ? ' aria-current="page"' : '') + ' onclick="' + actiune + '">' + nume + '</button>';
  };
  el("listaMaterii").innerHTML = MATERII.map(function (m, i) {
    return buton(vedere === "materie" && stare.materie === i, "deschideMaterie(" + i + ")", m.nume);
  }).join("");
  el("listaUnelte").innerHTML = UNELTE.map(function (u) {
    let h = buton(vedere === u[0], "deschideUnealta('" + u[0] + "')", u[1]);
    if (u[0] === "bac" && vedere === "bac") {
      h += '<div class="submeniu">' + BAC.map(function (m, i) {
        return buton(bacMaterie === i, "deschideBac(" + i + ")", m[0]);
      }).join("") + '</div>';
    }
    return h;
  }).join("");
}

function arata(nume) {
  vedere = nume;
  el("start").hidden = true;
  el("app").hidden = false;
  el("v-materie").hidden = nume !== "materie";
  el("v-unealta").hidden = nume === "materie";
  meniu();
  window.scrollTo(0, 0);
}

function inchidePeTelefon() { if (window.innerWidth < 800) panou(false); }

function deschideMaterie(i) {
  alegeMaterie(i);
  el("titluView").textContent = MATERII[i].nume;
  arata("materie");
  inchidePeTelefon();
}

function deschideUnealta(id) {
  let h = "";
  bacMaterie = null;
  if (id === "bac") {
  } else if (id === "calendar") {
    h = CALENDAR.map(function (c) { return '<div class="rand"><b>' + c[0] + '</b><br>' + c[1] + '</div>'; }).join("") +
      '<p class="mu">Datele pot fi modificate; verifică pe edu.ro.</p>';
  } else {
    h = TESTE.map(function (t, i) {
      return '<div class="rand"><p>' + t[0] + '</p>' + t[1].map(function (v, k) {
        return '<button class="btn" onclick="raspunde(this,' + (k === t[2]) + ')">' + v + '</button>';
      }).join("") + '<div aria-live="polite"></div></div>';
    }).join("");
  }
  el("v-unealta").innerHTML = h;
  el("titluView").textContent = UNELTE.find(function (u) { return u[0] === id; })[1];
  arata(id);
  if (id === "bac") randeazaBac(); else inchidePeTelefon();
}

function raspunde(b, corect) {
  b.parentNode.lastChild.textContent = corect ? "✅ Corect!" : "❌ Mai încearcă.";
}

/* ---- butoanele de pe pagina de start: deschid și panoul ---- */
function porneste(id) {
  if (id === "materie") deschideMaterie(0); else deschideUnealta(id);
  panou(true);
}

function acasa() { el("app").hidden = true; el("start").hidden = false; window.scrollTo(0, 0); }

/* ---- confeti la răspuns corect ---- */
document.addEventListener("click", function (ev) {
  const b = ev.target.closest(".rand button");
  if (!b || !b.parentNode.lastChild.textContent.startsWith("✅")) return;
  const r = b.getBoundingClientRect();
  for (let i = 0; i < 24; i++) {
    const c = document.createElement("i");
    c.className = "confeti";
    c.style.cssText = "left:" + (r.left + r.width / 2) + "px;top:" + r.top + "px;background:" + COLORI[i % COLORI.length] +
      ";--x:" + (Math.random() * 220 - 110) + "px;--y:" + (Math.random() * 200 - 140) + "px";
    document.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 1000);
  }
});
