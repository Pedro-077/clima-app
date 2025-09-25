const frases = {
  manha: [
    "☀️ Bom dia! Que seja um ótimo começo de dia!",
    "🌞 Bom dia! Acorde com muita energia!",
    "🌤️ Bom dia! Que seu dia seja incrível!"
  ],
  tarde: [
    "🌇 Boa tarde! Espero que seu dia esteja ótimo!",
    "🌤️ Boa tarde! Continue aproveitando o seu dia!",
    "🧠 Boa tarde! Vamos fazer essa tarde ser produtiva!"
  ],
  noite: [
    "🌙 Boa noite! Descanse bem!",
    "🌌 Boa noite! Tenha uma noite tranquila!",
    "😴 Boa noite! Que seu sono seja revigorante!"
  ],
  descanso: [
    "🌃 Hora de descansar. Durma bem!",
    "🌜 Hora de descansar. Que a noite seja tranquila!",
    "💤 Hora de descansar. Recarregue suas energias!"
  ]
};

const imagensFundo = {
  manha: "url('sun-and-moon.jpg')",
  tarde: "url('sun-and-moon.jpg')",
  noite: "url('sun-and-moon.jpg')",
  descanso: "url('img/madrugada.jpg')"
};

let intervaloFrases;

function getPeriodo(hora) {
  if (hora >= 6 && hora < 12) return "manha";
  if (hora >= 12 && hora < 18) return "tarde";
  if (hora >= 18 && hora < 24) return "noite";
  return "descanso";
}

function trocarAutomaticamente() {
  const agora = new Date();
  const hora = agora.getHours();
  const periodo = getPeriodo(hora);
  const listaFrases = frases[periodo];
  const imagem = imagensFundo[periodo];

  let contador = 0;

  const atualizarFrase = () => {
    const titulo = document.getElementById("titulo");
    titulo.innerHTML = listaFrases[contador];
    contador = (contador + 1) % listaFrases.length;
  };

  if (intervaloFrases) clearInterval(intervaloFrases);

  atualizarFrase();
  intervaloFrases = setInterval(atualizarFrase, 7000);

  document.body.style.backgroundImage = imagem;

  document.documentElement.style.setProperty("--bg-color", "rgba(255, 255, 255, 0)");
  document.documentElement.style.setProperty("--text-color", periodo === "descanso" ? "white" : "#000");
}

function atualizarRelogio() {
  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString("pt-BR");
  const horaFormatada = agora.toLocaleTimeString("pt-BR");

  const diasSemana = [
    "domingo", "segunda-feira", "terça-feira",
    "quarta-feira", "quinta-feira", "sexta-feira", "sábado"
  ];

  const diaSemana = diasSemana[agora.getDay()];
  const ehDiaUtil = agora.getDay() >= 1 && agora.getDay() <= 5;
  const tipoDia = ehDiaUtil ? "Dia útil" : "Fim de semana";

  const texto = `📅 ${dataFormatada} | ⏰ ${horaFormatada} | ${diaSemana}, ${tipoDia}`;
  document.getElementById("dataHora").innerText = texto;
}


window.onload = () => {
  atualizarRelogio();
  trocarAutomaticamente();
};

setInterval(atualizarRelogio, 1000);