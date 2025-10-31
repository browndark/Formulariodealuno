# Sistema de Gerenciamento de Alunos - DevTech Academy

## Informações do Projeto

**Aluno:** Bruno Custodio de Castro  
**Professor:** Daniel  
**Data:** Outubro 2025

## Descrição

Sistema web para cadastro e gerenciamento de alunos da DevTech Academy. O sistema permite cadastrar alunos com foto, dados pessoais e notas, além de visualizar o status de aprovação baseado na nota final.

## Funcionalidades

- **Cadastro de Alunos**: Nome, idade, curso, nota e foto
- **Upload de Foto**: Permite adicionar foto do aluno
- **Lista de Alunos**: Visualização em tabela com todas as informações
- **Edição**: Possibilidade de editar dados dos alunos cadastrados
- **Exclusão**: Remoção de alunos com confirmação
- **Status Automático**: Aprovado (nota >= 7) ou Reprovado (nota < 7)
- **Persistência**: Dados salvos no Local Storage do navegador

## Cursos Disponíveis

- JavaScript
- Python
- Java
- React
- Node.js

## Tecnologias Utilizadas

- **HTML5**: Estrutura da página
- **CSS3**: Estilização e design responsivo
- **JavaScript**: Lógica do sistema e manipulação do DOM
- **Bootstrap 5**: Framework CSS para interface
- **Font Awesome**: Ícones
- **Local Storage**: Armazenamento local dos dados

## Como Usar

1. Abra o arquivo `index.html` em um navegador web
2. Preencha o formulário com os dados do aluno
3. Clique em "Escolher Foto" para adicionar uma imagem (opcional)
4. Clique em "Cadastrar Aluno" para salvar
5. Os alunos aparecerão na tabela abaixo
6. Use os botões "Editar" ou "Excluir" conforme necessário

## Estrutura do Projeto

```
Formulariodealuno/
├── index.html          # Página principal
├── css/
│   ├── style.css       # Estilos personalizados
│   └── bootstrap files # Arquivos do Bootstrap
├── js/
│   ├── script.js       # Lógica do sistema
│   └── bootstrap files # Arquivos JavaScript do Bootstrap
└── README.md           # Este arquivo
```

## Características Técnicas

- **Design Responsivo**: Funciona em desktop, tablet e mobile
- **Validação de Formulário**: Campos obrigatórios e validação de notas
- **Interface Moderna**: Cards, gradientes e animações
- **Armazenamento Local**: Dados persistem entre sessões
- **Upload de Imagens**: Fotos salvas em Base64

## Critérios de Aprovação

- Nota maior ou igual a 7.0: Aluno APROVADO
- Nota menor que 7.0: Aluno REPROVADO

## Navegadores Suportados

- Chrome (recomendado)
- Firefox
- Safari
- Edge

## Observações

- Os dados são salvos localmente no navegador
- As fotos são armazenadas em formato Base64
- Não há limite de alunos cadastrados
- Sistema funciona offline após primeiro carregamento