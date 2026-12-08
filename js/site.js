// Seu WhatsApp (55 + DDD + número)
const WHATSAPP = "5561998432799";
const MSG_PADRAO = "Olá! Vim pelo site da Vitre e quero um orçamento.";

document.querySelectorAll(".wa-link").forEach(a => {
  const msg = a.dataset.msg || MSG_PADRAO;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  a.target = "_blank";
  a.rel = "noopener";
});
document.getElementById("ano").textContent = new Date().getFullYear();

// Animação ao rolar
const els = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
  }), { threshold: .12 });
  els.forEach(el => io.observe(el));
} else {
  els.forEach(el => el.classList.add("on"));
}

// Balão do Vito perto do botão do WhatsApp
const tip = document.getElementById("waTip");
let tipOff = false;
try { tipOff = sessionStorage.getItem("vitoTip") === "off"; } catch (e) {}
if (tip && !tipOff) {
  setTimeout(() => tip.classList.add("show"), 4000);
  setTimeout(() => tip.classList.remove("show"), 16000);
  document.getElementById("waTipX").addEventListener("click", () => {
    tip.classList.remove("show");
    try { sessionStorage.setItem("vitoTip", "off"); } catch (e) {}
  });
}
