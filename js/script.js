let nomes = [];
let paresPrivados = {};

function adicionarNome() {
  let input = document.getElementById("nomeInput");
  let nome = input.value.trim();
  if (nome === "") { alert("⚠️ Por favor, insira um nome válido!"); return; }
  nomes.push(nome);
  atualizarLista();
  input.value = "";
  input.focus();
}

function atualizarLista() {
  let lista = document.getElementById("listaNomes");
  lista.innerHTML = "";
  nomes.forEach((nome, index) => {
    let li = document.createElement("li");
    li.textContent = nome;

    let btnVer = document.createElement("button");
    btnVer.textContent = "👀 Ver Sorteio";
    btnVer.classList.add("view-btn");
    btnVer.onclick = () => verPrivado(nome);

    let btnRemover = document.createElement("button");
    btnRemover.textContent = "❌";
    btnRemover.classList.add("remove-btn");
    btnRemover.onclick = () => removerNome(index);

    let actions = document.createElement("div");
    actions.appendChild(btnVer);
    actions.appendChild(btnRemover);

    li.appendChild(actions);
    lista.appendChild(li);
  });
}

function removerNome(index) { nomes.splice(index, 1); atualizarLista(); }

function limparLista() {
  if (nomes.length === 0) { alert("⚠️ A lista já está vazia!"); return; }
  if (confirm("Tem certeza que deseja limpar toda a lista?")) {
    nomes = [];
    paresPrivados = {};
    atualizarLista();
    document.getElementById("resultado").textContent = "";
  }
}

function sortearAmigo() {
  if (nomes.length === 0) { alert("⚠️ A lista está vazia!"); return; }
  let indiceAleatorio = Math.floor(Math.random() * nomes.length);
  let sorteado = nomes[indiceAleatorio];
  document.getElementById("resultado").textContent = "🎉 O amigo secreto é: " + sorteado + "!";
}

function sortearTodos() {
  if (nomes.length < 2) { alert("⚠️ É necessário pelo menos 2 participantes!"); return; }
  let embaralhados = [...nomes];
  let valido = false;
  while (!valido) {
    embaralhados = [...nomes].sort(() => Math.random() - 0.5);
    valido = true;
    for (let i = 0; i < nomes.length; i++) {
      if (nomes[i] === embaralhados[i]) { valido = false; break; }
    }
  }
  let pares = [];
  for (let i = 0; i < nomes.length; i++) {
    pares.push(`${nomes[i]} 👉 ${embaralhados[i]}`);
  }
  document.getElementById("resultado").innerHTML = "🎲 Sorteio Aberto:<br><br>" + pares.join("<br>");
}

function sortearPrivado() {
  if (nomes.length < 2) { alert("⚠️ É necessário pelo menos 2 participantes!"); return; }
  let embaralhados = [...nomes];
  let valido = false;
  while (!valido) {
    embaralhados = [...nomes].sort(() => Math.random() - 0.5);
    valido = true;
    for (let i = 0; i < nomes.length; i++) {
      if (nomes[i] === embaralhados[i]) { valido = false; break; }
    }
  }
  paresPrivados = {};
  for (let i = 0; i < nomes.length; i++) { paresPrivados[nomes[i]] = embaralhados[i]; }
  alert("✅ Sorteio privado concluído! Cada participante deve clicar em 'Ver Sorteio' ao lado do seu nome.");
  document.getElementById("resultado").textContent = "";
}

function verPrivado(nome) {
  if (!paresPrivados[nome]) { alert("⚠️ Ainda não foi feito o sorteio privado!"); return; }
  alert(`🤫 ${nome}, você tirou: ${paresPrivados[nome]}!`);
}
