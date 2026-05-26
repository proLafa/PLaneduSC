# EduControl - Sistema de Gestão Escolar com IA

Este é um sistema completo para gerenciamento de alunos, aulas, materiais e avaliações, integrado com a API da Groq para análise inteligente de desempenho.

## 🚀 Como Rodar o Projeto

Para rodar o projeto localmente, siga os passos abaixo:

### 1. Clonar o repositório e instalar as dependências
```bash
# Se você acabou de baixar o código:
npm install
```

### 2. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
O aplicativo estará disponível em [http://localhost:3000](http://localhost:3000).

### 3. Configurar a API da Groq (Opcional, mas recomendado)
Para utilizar os recursos de inteligência artificial:
1. Vá até a aba **Configurações** no menu lateral.
2. Insira sua **Groq API Key** (você pode obter uma em [console.groq.com](https://console.groq.com/)).
3. Clique em **Salvar**.

## 🛠️ Principais Funcionalidades

- **Dashboard:** Visão geral da turma, médias e gráficos de desempenho.
- **Alunos:** Cadastro e importação em massa (CSV/Lista), diferenciação entre Premium e Visitante.
- **Aulas:** Agenda e controle de cronograma.
- **Materiais:** Repositório de arquivos e links didáticos.
- **Avaliações:** Lançamento de notas por trimestre e matéria.
- **IA Groq:** Geração de insights pedagógicos e análise de tendência dos alunos.
- **Exportação:** Botão para gerar planilha Excel (XLSX) de todo o controle de alunos.

## 🧰 Tecnologias Utilizadas

- **Next.js 15+** (App Router)
- **Tailwind CSS** (Estilização)
- **TypeScript** (Segurança de tipos)
- **Recharts** (Gráficos)
- **XLSX** (Exportação de planilhas)
- **Groq SDK** (Integração com IA)
- **Lucide React** (Ícones)
