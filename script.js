// ✏️ Poné tu número de WhatsApp con código de país (ej: "5492494123456") para mostrar el botón
const WHATSAPP = "5492494697318";
const INSTAGRAM = "https://www.instagram.com/inspirarte.aromas/";
const LOGO = "logo.png";

// 📷 Fotos de productos: una por página, en orden (URL o data:). Si falta, se muestra un marco con la flor de la marca.
const FOTOS = [
  "adorno.jpg",
  "velaceramica.jpg",
  "boxveladifusor.jpg",
  "jabonliquido.jpg",
  "perlas.jpg",
  "perfumepulserahombre.jpg",
  "perfumepulseramujer.jpg",
  "difusor.jpg",
  "bodysplash.jpg",
  "perfume.jpg",
  "difudeauto.jpg"
];
const FLOR = '<svg viewBox="0 0 100 100" fill="none" stroke="#fff" stroke-width="1.3"><g transform="translate(50 50)"><ellipse rx="9" ry="24" cy="-22"/><ellipse rx="9" ry="24" cy="-22" transform="rotate(72)"/><ellipse rx="9" ry="24" cy="-22" transform="rotate(144)"/><ellipse rx="9" ry="24" cy="-22" transform="rotate(216)"/><ellipse rx="9" ry="24" cy="-22" transform="rotate(288)"/><circle r="2.5"/></g></svg>';
const A = s => s.split(",").map(x => x.trim());
const SOLO_AROMAS = new Set([5]);
const TRES_AROMAS = new Set([1, 2, 3]);
const productos = [
  {n:"Adorno Navideño", d:"Para llenar tu árbol de magia y calidez.", p:"$18.000", a:"Vainilla,Lavanda,Coco,Bambú,Sándalo,Jazmín,Canela,Manzana verde,Frutos rojos,Cítricos,Eucalipto,Rosas,Pino navideño,Ámbar,Té blanco,Flor de cerezo"},
  {n:"Velas Aromáticas de Cerámica", d:"Velas aromáticas en cerámica artesanal, para disfrutar de su aroma y conservar el tazón o la bandeja como un lindo objeto decorativo. Incluyen su apagavelas.", p:"$38.000", a:"Vainilla,Canela y manzana,Naranja y clavo de olor,Pino,Chocolate,Caramelo,Lavanda,Sándalo,Coco,Frutos del bosque,Mandarina,Cedro,Almizcle,Algodón,Jengibre"},
  {n:"Vela Aromática y Difusor", d:"La combinación perfecta para perfumar tus espacios y aportar un toque de calidez y armonía.", p:"$48.000", a:"Brisa marina,Limón,Lavanda,Bambú,Pomelo,Vainilla,Flores blancas,Menta,Pino navideño,Manzana,Jazmín,Eucalipto,Cítricos,Rosas,Lino"},
  {n:"Jabón Líquido y Spray de Ambiente", d:"Tus manos siempre limpias e hidratadas. Presentados en un delicado neceser artesanal.", p:"$38.000", a:"Algodón,Lavanda,Talco,Vainilla,Flor de cerezo,Jazmín,Rosas,Coco,Bebé,Brisa de verano,Ámbar,Almizcle,Té verde,Peonía,Lirio"},
  {n:"Perlas Aromáticas", d:"Pequeñas perlas perfumadas que liberan una fragancia agradable, ideales para aromatizar placares o cajones. Presentación en hermosa bolsita de crochet.", p:"$18.000", a:"Sándalo,Palo santo,Lavanda,Rosas,Mirra,Incienso,Canela,Vainilla,Jazmín,Patchouli,Eucalipto,Naranja,Ruda,Copal,Citronela,Flores de loto"},
  {n:"Perfume Masculino y Pulsera o Difusor de Auto", d:"Una combinación de fragancia personal y una pulsera, o un aroma para tu vehículo, para llevar tu esencia a todos lados.", p:"$40.000", a:"Vainilla,Canela,Frutos rojos,Coco,Lavanda,Chocolate,Caramelo,Pino,Naranja,Manzana verde,Sándalo,Jazmín,Bambú,Menta,Café,Almendras"},
  {n:"Perfume Femenino y Pulsera", d:"Una fragancia para acompañarte todos los días, junto con un accesorio que complementa tu estilo.", p:"$40.000", a:"Lavanda,Eucalipto,Menta,Naranja dulce,Limón,Romero,Árbol de té,Ylang ylang,Cedro,Pino,Sándalo,Geranio,Bergamota,Pomelo,Manzanilla"},
  {n:"Difusor de Varilla", d:"Perfuma tus ambientes de manera continua y delicada, con un aroma exquisito.", p:"$30.000 chico · $36.000 grande", a:"Auto nuevo,Vainilla,Cítricos,Lavanda,Brisa marina,Manzana,Coco,Sándalo,Café,Cuero,Menta,Frutos rojos,Bambú,Ámbar,Pino"},
  {n:"Body Splash", d:"Ideal para después de la ducha, aporta una sensación de frescura y un aroma suave y agradable para sentirte bien durante el día.", p:"1 por $22.000 · 2 por $37.000", a:"Lavanda,Rosas,Vainilla,Coco,Eucalipto,Flor de cerezo,Jazmín,Avena y miel,Frutos rojos,Té verde,Naranja,Manzanilla,Almendras,Sándalo,Menta"},
  {n:"Perfume", d:"Fragancias que acompañan tu personalidad y dejan una huella única en cada momento. Inspirados en perfumes importados.", p:"1 por $32.000 · 2 por $54.000", a:"Lavanda,Rosas,Vainilla,Jazmín,Algodón,Talco,Sándalo,Canela,Naranja y clavo,Pino,Manzana,Coco,Flores blancas,Lirio,Ámbar,Cedro"},
  {n:"Difusor de Auto", d:"Mantiene tu vehículo siempre perfumado con tu aroma favorito, creando un ambiente agradable y fresco en cada viaje.", p:"$18.000", a:"Vainilla,Lavanda,Coco"}
];

const book = document.getElementById("book");
let html = `<section class="page cover"><img src="${LOGO}" alt="Inspirarte · Tienda de aromas"><div class="tag">Catálogo<b>Edición Navideña</b></div></section>`;
productos.forEach((p, i) => {
  const nro = i + 1;
  let variante = "";
  if (SOLO_AROMAS.has(nro)) {
    variante = "Variedad de aromas";
  } else if (TRES_AROMAS.has(nro)) {
    variante = "3 aromas disponibles";
  }
  html += `<section class="page"><div class="photo">${FOTOS[i] ? `<img src="${FOTOS[i]}" alt="${p.n}">` : FLOR}</div><h2>${p.n}</h2><div class="rule"></div><p class="desc">${p.d}</p>${p.p ? `<p class="price">${p.p}</p>` : ""}${variante ? `<p class="label">${variante}</p>` : ""}</section>`;
});
html += `<section class="page contact"><img class="logo" src="${LOGO}" alt="Inspirarte"><div class="star">✦</div><h2>Contacto</h2><div class="rule"></div><p>Hacé tu pedido o consultanos por aromas y combinaciones.<br>¡Felices Fiestas!</p><a class="btn fill" href="${INSTAGRAM}" target="_blank" rel="noopener">@inspirarte.aromas</a><a class="btn" id="wa" hidden target="_blank" rel="noopener">WhatsApp</a><p class="tel"><a href="tel:+542494697318">+54 249 4697318</a></p></section>`;
book.innerHTML = html;
if (WHATSAPP) { const w = document.getElementById("wa"); w.href = "https://wa.me/" + WHATSAPP; w.hidden = false; }

const pages = [...book.children], total = pages.length;
let cur = 0;
const prev = document.getElementById("prev"), next = document.getElementById("next"), dots = document.getElementById("dots");
function render() {
  pages.forEach((p, i) => { p.classList.toggle("flipped", i < cur); p.style.zIndex = i < cur ? 100 + i : 100 - i; });
  prev.disabled = cur === 0; next.disabled = cur === total - 1;
  dots.textContent = cur === 0 ? "" : cur + " / " + (total - 1);
}
function go(d) { const n = Math.max(0, Math.min(total - 1, cur + d)); if (n !== cur) { cur = n; render(); } }
prev.onclick = () => go(-1); next.onclick = () => go(1);
document.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
let sx = null, sy = null;
document.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
document.addEventListener("touchend", e => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  sx = null;
}, {passive:true});
render();

// Nieve suave
const c = document.getElementById("snow"), x = c.getContext("2d");
let W, H, flakes = [];
function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
size(); addEventListener("resize", size);
for (let i = 0; i < 40; i++) flakes.push({x:Math.random()*2000, y:Math.random()*1200, r:Math.random()*2+.8, v:Math.random()*.5+.25, o:Math.random()*.5+.25});
(function tick() {
  x.clearRect(0, 0, W, H);
  flakes.forEach(f => {
    f.y += f.v; f.x += Math.sin(f.y/50)*.3;
    if (f.y > H) { f.y = -5; f.x = Math.random()*W; }
    x.beginPath(); x.arc(f.x % W, f.y, f.r, 0, 6.3); x.fillStyle = "rgba(255,255,255," + f.o + ")"; x.fill();
  });
  requestAnimationFrame(tick);
})();