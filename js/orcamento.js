// Formulário de orçamento: monta a mensagem e abre o WhatsApp da Vitre (número em js/site.js).
(function () {
  var form = document.getElementById("orcForm");
  if (!form) return;
  var prev = document.getElementById("orcPrev"), err = document.getElementById("orcErr");

  function val(n) { return (form.elements[n].value || "").trim(); }
  function mensagem() {
    var linhas = ["Olá, Vitre! 👋 Quero um orçamento.", ""];
    linhas.push("*Categoria:* " + (val("cat") || "—"));
    if (val("nome")) linhas.push("*Nome:* " + val("nome"));
    if (val("negocio")) linhas.push("*Negócio:* " + val("negocio"));
    if (val("prazo")) linhas.push("*Prazo:* " + val("prazo"));
    if (val("ideia")) linhas.push("", "*O que preciso:*", val("ideia"));
    return linhas.join("\n");
  }
  function atualiza() { prev.textContent = mensagem(); }

  form.addEventListener("input", function () { err.textContent = ""; atualiza(); });
  form.addEventListener("change", atualiza);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!val("cat")) { err.textContent = "Escolha uma categoria para continuar."; form.elements.cat.focus(); return; }
    if (!val("nome")) { err.textContent = "Coloque o seu nome para a gente saber com quem fala."; form.elements.nome.focus(); return; }
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem()), "_blank", "noopener");
  });

  // Quem chega com orcamento.html?cat=Aplicativo já vem com a categoria escolhida
  var q = new URLSearchParams(location.search).get("cat");
  if (q) { [].forEach.call(form.elements.cat.options, function (o) { if (o.value === q) form.elements.cat.value = q; }); }
  atualiza();
})();
