// Seleciona o formulário
const form = document.getElementById('qualifyForm');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // Impede envio tradicional

  // Captura os valores dos campos
  const nome = document.getElementById('nome').value;
  const tempo = document.getElementById('tempo').value;
  const faturamento = document.getElementById('faturamento').value;
  const desafio = document.getElementById('desafio').value;

  // Monta a mensagem para o WhatsApp
  const mensagem = `Olá! Quero qualificar minha empresa:\n\nNome: ${nome}\nTempo de empresa: ${tempo}\nFaturamento anual: ${faturamento}\nDesafios: ${desafio}`;

  // Codifica a mensagem para URL
  const urlWhats = `https://wa.me/message/JGB5J2WILQ64I1?text=${encodeURIComponent(mensagem)}`;

  // Abre o link do WhatsApp em nova aba
  window.open(urlWhats, '_blank');

  // Feedback visual no botão
  const btn = document.querySelector('.submit-btn');
  btn.textContent = "Enviando...";
  btn.style.background = "#00aaff";

  // Volta ao estado original após 1.5 segundos
  setTimeout(() => {
    btn.textContent = "Enviar";
    btn.style.background = "#ff7f50";
    form.reset();
  }, 1500);
});