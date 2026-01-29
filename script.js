// DATA DE HOJE
const hoje = new Date().toLocaleDateString("pt-BR");

// MOSTRA A DATA NA TELA
document.getElementById("data").innerText = "Hoje: " + hoje;

// CARREGA TEXTO DO DIA (SE EXISTIR)
const textoSalvo = localStorage.getItem(hoje);
if (textoSalvo) {
  document.getElementById("texto").value = textoSalvo;
}

// SALVAR TEXTO
function salvar() {
  const texto = document.getElementById("texto").value;
  localStorage.setItem(hoje, texto);
  alert("Diário salvo!");
}

// MOSTRAR HISTÓRICO
function mostrarHistorico() {
  const historico = document.getElementById("historico");
  historico.innerHTML = "";

  if (localStorage.length === 0) {
    historico.innerText = "Nenhum dia salvo ainda.";
    return;
  }

  for (let i = 0; i < localStorage.length; i++) {
    const data = localStorage.key(i);

    const item = document.createElement("div");
    item.className = "data";
    item.innerText = data;

    item.onclick = function () {
      document.getElementById("data").innerText = "Dia: " + data;
      document.getElementById("texto").value =
        localStorage.getItem(data);
    };

    historico.appendChild(item);
  }
}
