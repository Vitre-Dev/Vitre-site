// Teste "Seu negócio está perdendo clientes?" da página inicial.
// Cada resposta "ruim" soma pontos e liga uma recomendação; no final, a mensagem
// do WhatsApp leva o resumo das respostas (o cliente já chega explicando o caso).
(function () {
  var box = document.getElementById("quiz");
  if (!box) return;
  var Q = [
    { q: "Quando alguém pesquisa o seu serviço no Google, o seu negócio aparece?",
      a: [["Sim, apareço bem", 0], ["Às vezes, lá embaixo", 1], ["Não aparece / não sei", 2]],
      rec: { min: 1, t: "Site profissional", d: "para ser encontrado no Google e passar confiança antes do primeiro contato." } },
    { q: "Como você controla agendamentos, clientes e pagamentos hoje?",
      a: [["Num sistema próprio", 0], ["Planilha", 1], ["Caderno, WhatsApp ou de cabeça", 2]],
      rec: { min: 1, t: "Sistema de gestão", d: "para ter clientes, agenda e cobranças num painel só, sem planilha." } },
    { q: "Quantas vezes por dia você responde as mesmas perguntas no WhatsApp?",
      a: [["Quase nunca", 0], ["Algumas vezes", 1], ["O dia inteiro", 2]],
      rec: { min: 1, t: "Automação no WhatsApp", d: "para respostas, confirmações e lembretes saírem sozinhos." } },
    { q: "Neste mês, algum cliente faltou sem avisar ou atrasou o pagamento?",
      a: [["Não", 0], ["Uma ou duas vezes", 1], ["Sim, várias vezes", 2]],
      rec: { min: 1, t: "Lembretes e cobrança automática", d: "para reduzir faltas e receber no Pix sem precisar cobrar ninguém." } },
    { q: "O seu cliente consegue agendar, comprar ou pedir algo sozinho, a qualquer hora?",
      a: [["Sim", 0], ["Só falando comigo", 1], ["Não", 2]],
      rec: { min: 1, t: "App ou agendamento online", d: "para o seu negócio atender 24h, até enquanto você dorme." } }
  ];
  var LV = [
    { max: 2, k: "DIAGNÓSTICO: BEM ENCAMINHADO", t: "O seu negócio já está à frente de muita gente 👏", x: "Ainda dá para ganhar tempo e clientes com alguns ajustes. Veja onde:" },
    { max: 5, k: "DIAGNÓSTICO: ATENÇÃO", t: "Você está deixando clientes e tempo na mesa", x: "Os pontos abaixo provavelmente já custam clientes todo mês, e o seu concorrente que resolver isso primeiro leva esses clientes:" },
    { max: 10, k: "DIAGNÓSTICO: ALERTA VERMELHO", t: "Tem cliente indo embora toda semana 🚨", x: "A boa notícia: cada ponto abaixo tem solução, e quanto antes começar, menos clientes você perde. Por onde começar:" }
  ];
  var i = 0, ans = [];
  var $ = function (id) { return document.getElementById(id); };

  function render() {
    var pct = Math.round(i / Q.length * 100);
    $("qzFill").style.width = pct + "%"; $("qzPct").textContent = pct + "%";
    if (i >= Q.length) return result();
    $("qzStep").textContent = "Pergunta " + (i + 1) + " de " + Q.length;
    var q = Q[i];
    $("qzBody").innerHTML = '<h3 class="qz-q">' + q.q + '</h3><div class="qz-opts">' +
      q.a.map(function (a, k) { return '<button type="button" class="qz-opt" data-k="' + k + '">' + a[0] + '</button>'; }).join("") +
      '</div>' + (i > 0 ? '<button type="button" class="qz-back">← Voltar</button>' : '');
  }
  function result() {
    $("qzStep").textContent = "Pronto! Seu diagnóstico";
    $("qzBody").innerHTML = "";
    var score = ans.reduce(function (s, a) { return s + a; }, 0);
    var lv = LV.filter(function (l) { return score <= l.max; })[0];
    var recs = Q.filter(function (q, k) { return ans[k] >= q.rec.min; });
    if (!recs.length) recs = [{ rec: { t: "Site profissional", d: "para mostrar ao mundo o negócio organizado que você já tem." } }];
    $("qzLevel").textContent = lv.k; $("qzTitle").textContent = lv.t; $("qzText").textContent = lv.x;
    $("qzMeter").style.width = Math.max(8, Math.round(score / 10 * 100)) + "%";
    $("qzRecs").innerHTML = recs.map(function (q) { return "<li><b>" + q.rec.t + "</b> " + q.rec.d + "</li>"; }).join("");
    var resumo = Q.map(function (q, k) { return "• " + q.q + " → " + q.a.filter(function (a) { return a[1] === ans[k]; })[0][0]; }).join("\n");
    var msg = "Olá, Vitre! 👋 Fiz o teste do site e meu diagnóstico deu *" + lv.k.replace("DIAGNÓSTICO: ", "").toLowerCase() + "*.\n\n" +
      "*O que apareceu pra mim:* " + recs.map(function (q) { return q.rec.t; }).join(", ") + "\n\n*Minhas respostas:*\n" + resumo +
      "\n\nQuero receber o plano gratuito para o meu negócio.";
    $("qzWa").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    $("qzResult").hidden = false;
    box.classList.add("done");
  }
  box.addEventListener("click", function (e) {
    var o = e.target.closest(".qz-opt");
    if (o) {
      o.classList.add("sel");
      ans[i] = Q[i].a[+o.dataset.k][1];
      setTimeout(function () { i++; render(); }, 220);
      return;
    }
    if (e.target.closest(".qz-back")) { i--; render(); }
  });
  $("qzAgain").addEventListener("click", function () { i = 0; ans = []; $("qzResult").hidden = true; box.classList.remove("done"); render(); });
  render();
})();
