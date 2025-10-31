
class Aluno {
  constructor(nome, idade, curso, notaFinal, foto = null) {
    this.nome = nome;
    this.idade = Number(idade);
    this.curso = curso;
    this.notaFinal = Number(notaFinal);
    this.foto = foto;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  getStatusBadge() {
    if (this.isAprovado()) {
      return '<span class="status-aprovado">✅ Aprovado</span>';
    } else {
      return '<span class="status-reprovado">❌ Reprovado</span>';
    }
  }

  getFotoUrl() {
    return this.foto || 'https://via.placeholder.com/50x50/6c757d/ffffff?text=👤';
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

// Carrega dados do Local Storage
alunos = JSON.parse(localStorage.getItem("alunos"))?.map(
  a => new Aluno(a.nome, a.idade, a.curso, a.notaFinal, a.foto)
) || [];

const form = document.getElementById("form-aluno");
const tabela = document.getElementById("tabela-alunos");
const fotoInput = document.getElementById("foto");
const fotoPreview = document.getElementById("foto-preview");
const emptyState = document.getElementById("empty-state");

// =========================
// UPLOAD DE FOTO
// =========================
fotoInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      fotoPreview.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Clique na foto para abrir seletor
fotoPreview.addEventListener("click", () => {
  fotoInput.click();
});

// =========================
// SUBMIT: cadastrar/editar
// =========================
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = document.getElementById("idade").value;
  const curso = document.getElementById("curso").value;
  const notaFinal = document.getElementById("nota").value;
  const foto = fotoPreview.src.startsWith('data:') ? fotoPreview.src : null;

  if (!nome || !idade || !curso || !notaFinal) {
    alert("⚠️ Preencha todos os campos obrigatórios!");
    return;
  }

  if (notaFinal < 0 || notaFinal > 10) {
    alert("⚠️ A nota deve estar entre 0 e 10!");
    return;
  }

  const aluno = new Aluno(nome, idade, curso, notaFinal, foto);

  if (editIndex === null) {
    alunos.push(aluno);
    alert(`✅ Aluno cadastrado com sucesso!\n${aluno.toString()}`);
  } else {
    alunos[editIndex] = aluno;
    alert(`✅ Aluno atualizado com sucesso!\n${aluno.toString()}`);
    editIndex = null;
    document.querySelector('button[type="submit"]').textContent = "✅ Cadastrar Aluno";
  }

  form.reset();
  fotoPreview.src = "https://via.placeholder.com/120x120/6c757d/ffffff?text=📷";
  salvarLocal(); // Salva no Local Storage
  renderTabela();
});

// =========================
// RENDER TABELA
// =========================
function renderTabela() {
  tabela.innerHTML = "";

  if (alunos.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "none";
  }

  alunos.forEach((aluno, index) => {
    const row = document.createElement("tr");
    
    // Ícone do curso
    const cursoIcon = {
      'JavaScript': '🟡',
      'Python': '🐍',
      'Java': '☕',
      'React': '⚛️',
      'Node.js': '🟢'
    };

    row.innerHTML = `
      <td class="text-center">
        <img src="${aluno.getFotoUrl()}" class="foto-tabela" alt="Foto do aluno">
      </td>
      <td class="fw-bold">${aluno.nome}</td>
      <td class="text-center">${aluno.idade} anos</td>
      <td class="text-center">${cursoIcon[aluno.curso] || '💻'} ${aluno.curso}</td>
      <td class="text-center fw-bold ${aluno.isAprovado() ? 'text-success' : 'text-danger'}">${aluno.notaFinal}</td>
      <td class="text-center">${aluno.getStatusBadge()}</td>
      <td class="text-center">
        <button class="btn btn-warning btn-sm" onclick="editarAluno(${index})" title="Editar aluno">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-danger btn-sm" onclick="excluirAluno(${index})" title="Excluir aluno">
          <i class="fas fa-trash"></i>
        </button>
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
  
  // Carrega a foto se existir
  if (aluno.foto) {
    fotoPreview.src = aluno.foto;
  } else {
    fotoPreview.src = "https://via.placeholder.com/120x120/6c757d/ffffff?text=📷";
  }
  
  editIndex = index;
  document.querySelector('button[type="submit"]').textContent = "✏️ Atualizar Aluno";
  
  // Scroll para o formulário
  document.getElementById("form-aluno").scrollIntoView({ behavior: 'smooth' });
}

function excluirAluno(index) {
  const aluno = alunos[index];
  if (confirm(`🗑️ Tem certeza que deseja excluir o aluno "${aluno.nome}"?\n\nEsta ação não pode ser desfeita.`)) {
    alunos.splice(index, 1);
    salvarLocal(); // Salva no Local Storage
    renderTabela();
    
    // Toast de sucesso (opcional)
    alert(`✅ Aluno "${aluno.nome}" foi removido com sucesso!`);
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
