
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = Number(idade);
    this.curso = curso;
    this.notaFinal = Number(notaFinal);
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    const status = this.isAprovado() ? "Aprovado ✅" : "Reprovado ❌";
    return `${this.nome} • ${this.curso} • Nota: ${this.notaFinal} • ${status}`;
  }
}

// =========================
// ESTADO
// =========================
let alunos = [];
let editIndex = null;

// (Opcional) Descomente para persistir no navegador
// alunos = JSON.parse(localStorage.getItem("alunos"))?.map(
//   a => new Aluno(a.nome, a.idade, a.curso, a.notaFinal)
// ) || [];

const form = document.getElementById("form-aluno");
const tabela = document.getElementById("tabela-alunos");

// =========================
// SUBMIT: cadastrar/editar
// =========================
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = document.getElementById("idade").value;
  const curso = document.getElementById("curso").value;
  const notaFinal = document.getElementById("nota").value;

  if (!nome || !idade || !curso || !notaFinal) {
    alert("Preencha todos os campos!");
    return;
  }

  const aluno = new Aluno(nome, idade, curso, notaFinal);

  if (editIndex === null) {
    alunos.push(aluno);
    alert(`Aluno cadastrado:\n${aluno.toString()}`);
  } else {
    alunos[editIndex] = aluno;
    alert(`Aluno atualizado:\n${aluno.toString()}`);
    editIndex = null;
  }

  form.reset();
  // salvarLocal(); // (Opcional) se ativar persistência
  renderTabela();
});

// =========================
// RENDER TABELA
// =========================
function renderTabela() {
  tabela.innerHTML = "";

  alunos.forEach((aluno, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${aluno.nome}</td>
      <td>${aluno.idade}</td>
      <td>${aluno.curso}</td>
      <td>${aluno.notaFinal} ${aluno.isAprovado() ? "✅" : "❌"}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editarAluno(${index})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="excluirAluno(${index})">Excluir</button>
      </td>
    `;

    tabela.appendChild(row);
  });
}

// =========================
// AÇÕES
// =========================
function editarAluno(index) {
  const aluno = alunos[index];
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("idade").value = aluno.idade;
  document.getElementById("curso").value = aluno.curso;
  document.getElementById("nota").value = aluno.notaFinal;
  editIndex = index;
}

function excluirAluno(index) {
  if (confirm("Tem certeza que deseja excluir este aluno?")) {
    alunos.splice(index, 1);
    // salvarLocal(); // (Opcional) se ativar persistência
    renderTabela();
  }
}

// =========================
// (Opcional) Persistência
// =========================
function salvarLocal() {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

// Inicializa a tabela ao carregar
renderTabela();
