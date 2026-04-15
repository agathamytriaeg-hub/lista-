let tarefas = [];

function adicionarTarefa() {
  const nome = document.getElementById("tarefa").value;
  const horas = parseFloat(document.getElementById("horas").value);
  const valorHora = parseFloat(document.getElementById("valorHora").value);

  if (!nome || !horas || !valorHora) {
    alert("Preencha todos os campos!");
    return;
  }

  const custo = horas * valorHora;

  const tarefa = {
    nome,
    horas,
    valorHora,
    custo
  };

  tarefas.push(tarefa);
  atualizarLista();

  document.getElementById("tarefa").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("valorHora").value = "";
}

function atualizarLista() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  tarefas.forEach((t) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${t.nome} - ${t.horas}h - R$${t.valorHora}/h
    `;
    lista.appendChild(li);
  });
}

function gerarOrcamento() {
  document.querySelector(".container").style.display = "none";
  document.getElementById("orcamentoPage").classList.remove("hidden");

  const lista = document.getElementById("orcamentoLista");
  lista.innerHTML = "";

  let total = 0;

  tarefas.forEach((t) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><strong>${t.nome}</strong> → R$ ${t.custo.toFixed(2)}</p>
    `;
    lista.appendChild(div);

    total += t.custo;
  });

  document.getElementById("total").innerText =
    "Total do Projeto: R$ " + total.toFixed(2);
}

function voltar() {
  document.querySelector(".container").style.display = "block";
  document.getElementById("orcamentoPage").classList.add("hidden");
}