// Definir a data do casamento
const countDownDate = new Date("Nov 20, 2026 16:00:00").getTime();

// Atualizar a contagem regressiva a cada 1 segundo
const countdownFunction = setInterval(function() {

  // Obter a data e hora atual
  const now = new Date().getTime();

  // Encontrar a distância entre agora e a data do casamento
  const distance = countDownDate - now;

  // Cálculos de tempo para dias, horas, minutos e segundos
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Exibir o resultado nos elementos correspondentes
  document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
  document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

  // Se a contagem regressiva terminar, exibir uma mensagem
  if (distance < 0) {
    clearInterval(countdownFunction);
    document.getElementById("countdown").innerHTML = "<p style='font-family: var(--font-serif); font-size: 1.5rem; color: var(--primary-color);'>Chegou o grande dia!</p>";
  }
}, 1000);

// Funções para Modais
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "block";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";
    }
}

// Fechar modal ao clicar fora dele
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
    }
}
