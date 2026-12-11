/* StudyEra — Gislene (Preparação Pré-Edital · Prefeitura de Taiobeiras - MG / COTEC-FADENOR)
   Base 100% independente e zerada para começar do básico ao avançado, em ordem linear. */
window.REAL = {
  meta: {
    backupDate: "2026-12-10",
    totalTlogSessions: 0,
    totalMinutes: 0,
    totalQuestionsF: 0,
    totalQuestionsA: 0,
    totalErrors: 0,
    totalPA: 0,
    totalUQ: 0,
    totalQS: 0,
    totalTent: 0,
    totalLeiSeca: 8,
    totalTabuada: 0,
    streak: 0
  },
  dayMin: {},
  dayQ: {},
  subjMin: {},
  subjQ: {},
  nh: {},
  sessions: [],
  erros: [],
  reviews: [],
  sims: [],
  uq: [],
  paSamples: [],
  tentSamples: [],
  historicoImportadoKeys: [],
  acadDays: [],
  tabSummary: {},
  seedQuestions: [],
  lawsFull: [],
  uqCompact: [],

  /* ==================== 38 ASSUNTOS EM ORDEM LINEAR (DO MAIS FÁCIL AO MAIS DIFÍCIL) ==================== */
  topics: [
    // PORTUGUÊS (12 tópicos — peso histórico: 50 pts / 10 questões)
    { id:"p1",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 1 · Base", name:"Leitura e interpretação de textos (ideia central e informações explícitas)", day:1,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p2",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 1 · Base", name:"Fonética, ortografia, divisão silábica e acentuação gráfica", day:2,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p3",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 2 · Palavras", name:"Morfologia: estrutura e formação de palavras (derivação e composição)", day:4,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p4",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 2 · Palavras", name:"Classes de palavras I: substantivos, adjetivos, artigos e numerais", day:5,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p5",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 2 · Palavras", name:"Classes de palavras II: pronomes e verbos (flexões e conjugação)", day:7,  base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p6",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 2 · Palavras", name:"Classes de palavras III: advérbios, preposições e conjunções", day:10, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p7",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 3 · Sintaxe", name:"Frase, oração, período, sujeito e predicado", day:13, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p8",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 3 · Sintaxe", name:"Transitividade verbal e complementos (objetos, adjuntos e aposto)", day:16, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p9",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 4 · Normas", name:"Pontuação (emprego da vírgula e demais sinais) e Concordância verbal e nominal", day:19, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p10", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 4 · Normas", name:"Regência verbal e nominal + Crase", day:22, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p11", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 5 · Avançado", name:"Colocação pronominal (próclise, mesóclise e ênclise) e Orações", day:25, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"p12", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Português", sub:"Etapa 5 · Avançado", name:"Semântica (sinônimos, antônimos, homônimos, parônimos), figuras de linguagem e inferências", day:28, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },

    // MATEMÁTICA (14 tópicos — peso histórico: 20 pts / 5 questões)
    { id:"m1",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 1 · Base", name:"Quatro operações, números inteiros e sistemas de numeração", day:1,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m2",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 1 · Base", name:"Frações e números decimais (operações básicas)", day:2,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m3",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 1 · Base", name:"Números primos, critérios de divisibilidade, MMC e MDC", day:4,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m4",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 2 · Essencial", name:"Potenciação, radiciação e sistemas de medida", day:7,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m5",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 2 · Essencial", name:"Razão, proporção e regra de três (simples e composta)", day:10, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m6",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 2 · Essencial", name:"Porcentagem, médias (simples e ponderada) e juros simples", day:11, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m7",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 3 · Álgebra", name:"Álgebra básica e equações de 1º grau (módulo, desigualdades e intervalos)", day:13, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m8",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 3 · Álgebra", name:"Equações de 2º grau e sistemas lineares básicos", day:16, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m9",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 4 · Intermediário", name:"Estatística básica (gráficos, tabelas, moda, mediana e desvio padrão)", day:19, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m10", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 4 · Intermediário", name:"Relações e Funções (1º e 2º grau, domínio, imagem, inversa, par/ímpar)", day:22, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m11", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 4 · Intermediário", name:"Sequências: Progressão Aritmética (PA) e Progressão Geométrica (PG)", day:28, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m12", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 5 · Avançado", name:"Matrizes, determinantes e sistemas lineares", day:31, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m13", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 5 · Avançado", name:"Análise combinatória (PFC, arranjo, permutação, combinação) e Probabilidade", day:34, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"m14", exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Matemática", sub:"Etapa 6 · Aprofundamento", name:"Geometria (plana, espacial, analítica), Trigonometria, Exponenciais/Logaritmos e Polinômios", day:36, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },

    // INFORMÁTICA (6 tópicos — peso histórico: 20 pts / 5 questões)
    { id:"i1",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 1 · Base", name:"Windows: conceitos básicos, arquivos, pastas, Windows Explorer e atalhos", day:1,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"i2",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 1 · Base", name:"Internet, navegadores, pesquisas e navegação segura", day:4,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"i3",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 2 · Essencial", name:"E-mail (correio eletrônico), antivírus e segurança da informação", day:7,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"i4",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 3 · Office", name:"Editor de texto (Word): criação de documentos, formatação e impressão", day:10, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"i5",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 3 · Office", name:"Planilhas eletrônicas (Excel): básico, fórmulas, funções e referências", day:16, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"i6",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Informática", sub:"Etapa 4 · Complemento", name:"Banco de dados (Access básico) e revisão geral de Informática", day:22, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },

    // ADMINISTRAÇÃO PÚBLICA (6 tópicos — peso histórico: 10 pts / 5 questões)
    { id:"a1",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 1 · Base", name:"Princípios fundamentais da Administração Pública (LIMPE e descrição)", day:3,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"a2",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 1 · Base", name:"Administração Municipal: conceitos, administração direta e indireta e organização", day:6,  base:true,  studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"a3",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 2 · Estatuto", name:"Estatuto do Servidor Municipal (Lei 719/93): cargo, posse, exercício, estágio e estabilidade", day:14, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"a4",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 2 · Estatuto", name:"Estatuto do Servidor (Lei 719/93): provimento, vacância, direitos, licenças, deveres e processo disciplinar", day:20, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"a5",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 3 · Leis Locais", name:"Estrutura Orgânica Municipal de Taiobeiras (Lei 1.361/19)", day:32, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 },
    { id:"a6",  exam:"TAIOBEIRAS", cargo:"Administrativo", subj:"Administração Pública", sub:"Etapa 3 · Leis Locais", name:"Planos de Cargos, Remuneração e Carreira (Lei 1.362/19 e Lei 1.363/19)", day:35, base:false, studied:false, qDone:false, nivel:null, lastStudy:null, nextRev:null, r1:false, r7:false, r30:false, min:0, qA:0, qF:0 }
  ],

  /* ==================== PLANO LINEAR DE 12 SEMANAS (36 DIAS DE 2h · META 6h/SEMANA) ==================== */
  plan: [
    // Semana 1
    { dayNum:1,  exam:"TAIOBEIRAS", b1:"Semana 1 · Português: Interpretação textual (base) · 48 min", b2:"Matemática: Quatro operações e números inteiros (42 min) + Informática: Windows, arquivos e pastas (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:2,  exam:"TAIOBEIRAS", b1:"Semana 1 · Português: Ortografia e acentuação gráfica · 48 min", b2:"Matemática: Frações básicas (42 min) + Informática: Windows Explorer e atalhos (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:3,  exam:"TAIOBEIRAS", b1:"Semana 1 · Revisão cumulativa: Interpretação, Ortografia e Frações · 50 min", b2:"Administração Pública: Princípios fundamentais (LIMPE) (40 min) + 10 a 15 questões fáceis (30 min)", qSubj:"Administração Pública", done:false, date:null, qF:0, qA:0 },
    // Semana 2
    { dayNum:4,  exam:"TAIOBEIRAS", b1:"Semana 2 · Português: Formação de palavras e substantivos · 48 min", b2:"Matemática: Números decimais e divisibilidade (42 min) + Informática: Internet e navegadores (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:5,  exam:"TAIOBEIRAS", b1:"Semana 2 · Português: Adjetivos, artigos e numerais · 48 min", b2:"Matemática: Números primos, MMC e MDC (42 min) + Questões de Informática (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:6,  exam:"TAIOBEIRAS", b1:"Semana 2 · Revisão da semana: Classes de palavras + MMC/MDC · 50 min", b2:"Administração Pública: Administração direta e indireta (40 min) + 15 questões comentadas (30 min)", qSubj:"Informática", done:false, date:null, qF:0, qA:0 },
    // Semana 3
    { dayNum:7,  exam:"TAIOBEIRAS", b1:"Semana 3 · Português: Pronomes (pessoais, possessivos, demonstrativos) · 48 min", b2:"Matemática: Potenciação e radiciação (42 min) + Informática: E-mail e boas práticas (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:8,  exam:"TAIOBEIRAS", b1:"Semana 3 · Português: Verbos e conjugação básica · 48 min", b2:"Matemática: Sistemas de medida, razão e proporção (42 min) + Informática: Antivírus e segurança (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:9,  exam:"TAIOBEIRAS", b1:"Semana 3 · Revisão cumulativa: Pronomes, Verbos e Razão · 50 min", b2:"Administração Pública: Organização municipal (40 min) + 15 questões da semana (30 min)", qSubj:"Administração Pública", done:false, date:null, qF:0, qA:0 },
    // Semana 4
    { dayNum:10, exam:"TAIOBEIRAS", b1:"Semana 4 · Português: Advérbios e preposições · 48 min", b2:"Matemática: Regra de três simples e composta (42 min) + Informática: Word básico e criação de documentos (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:11, exam:"TAIOBEIRAS", b1:"Semana 4 · Português: Conjunções (sentido e coesão) · 48 min", b2:"Matemática: Porcentagem e médias simples/ponderada (42 min) + Informática: Word formatação e impressão (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:12, exam:"TAIOBEIRAS", b1:"Semana 4 · Revisão do Mês 1 (meta 50–60% de acertos) · 60 min", b2:"Administração Pública: Ética no serviço público (30 min) + 20 questões mistas (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    // Semana 5
    { dayNum:13, exam:"TAIOBEIRAS", b1:"Semana 5 · Português: Frase, oração e período · 48 min", b2:"Matemática: Álgebra básica e equações de 1º grau (42 min) + Informática: Word revisão e atalhos (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:14, exam:"TAIOBEIRAS", b1:"Semana 5 · Português: Sujeito e predicado · 48 min", b2:"Matemática: Problemas com equações de 1º grau e intervalos (42 min) + Adm. Pública: Cargo, posse e exercício (Lei 719/93) (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:15, exam:"TAIOBEIRAS", b1:"Semana 5 · Revisão: Sujeito/Predicado + Equações de 1º grau · 50 min", b2:"Caderno de erros (30 min) + 20 questões (40 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    // Semana 6
    { dayNum:16, exam:"TAIOBEIRAS", b1:"Semana 6 · Português: Transitividade verbal (VTD, VTI, VI, VL) · 48 min", b2:"Matemática: Equações de 2º grau (42 min) + Informática: Excel básico e planilhas (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:17, exam:"TAIOBEIRAS", b1:"Semana 6 · Português: Complementos verbais e nominais, adjuntos e aposto · 48 min", b2:"Matemática: Sistemas lineares 2x2 (42 min) + Adm. Pública: Estágio probatório e estabilidade (Lei 719/93) (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:18, exam:"TAIOBEIRAS", b1:"Semana 6 · Revisão semanal: Sintaxe + Sistemas + Excel básico · 50 min", b2:"20 a 25 questões mistas + revisão de erros (70 min)", qSubj:"Informática", done:false, date:null, qF:0, qA:0 },
    // Semana 7
    { dayNum:19, exam:"TAIOBEIRAS", b1:"Semana 7 · Português: Pontuação e emprego da vírgula · 48 min", b2:"Matemática: Juros simples + interpretação de gráficos e tabelas (42 min) + Informática: Excel fórmulas e funções (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:20, exam:"TAIOBEIRAS", b1:"Semana 7 · Português: Concordância verbal e nominal · 48 min", b2:"Matemática: Estatística básica (moda, mediana, desvio padrão) (42 min) + Adm. Pública: Provimento e vacância (Lei 719/93) (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:21, exam:"TAIOBEIRAS", b1:"Semana 7 · Revisão: Pontuação, Concordância e Excel fórmulas · 50 min", b2:"25 questões estilo COTEC/FADENOR + correção (70 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    // Semana 8
    { dayNum:22, exam:"TAIOBEIRAS", b1:"Semana 8 · Português: Regência verbal e nominal · 48 min", b2:"Matemática: Relações e Funções de 1º grau (42 min) + Informática: Banco de dados (Access básico) (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:23, exam:"TAIOBEIRAS", b1:"Semana 8 · Português: Crase (casos obrigatórios, proibidos e facultativos) · 48 min", b2:"Matemática: Função de 2º grau + noções de geometria (42 min) + Adm. Pública: Direitos e licenças (Lei 719/93) (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:24, exam:"TAIOBEIRAS", b1:"Semana 8 · Revisão do Mês 2 (meta 65–75% de acertos) · 60 min", b2:"Refazer Caderno de Erros + 25 questões mistas (60 min)", qSubj:"Informática", done:false, date:null, qF:0, qA:0 },
    // Semana 9
    { dayNum:25, exam:"TAIOBEIRAS", b1:"Semana 9 · Português: Colocação pronominal (próclise, mesóclise, ênclise) · 48 min", b2:"Matemática: Função inversa, crescente/decrescente, par e ímpar (42 min) + Informática: Revisão de segurança (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:26, exam:"TAIOBEIRAS", b1:"Semana 9 · Português: Orações coordenadas e subordinadas · 48 min", b2:"Matemática: Exercícios de Funções (42 min) + Adm. Pública: Acumulação e deveres (Lei 719/93) (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:27, exam:"TAIOBEIRAS", b1:"Semana 9 · Revisão semanal + Caderno de Erros · 50 min", b2:"25 a 30 questões das 4 matérias (70 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    // Semana 10
    { dayNum:28, exam:"TAIOBEIRAS", b1:"Semana 10 · Português: Coesão, coerência e semântica (sinônimos, homônimos, parônimos) · 48 min", b2:"Matemática: Progressão Aritmética (PA) (42 min) + Informática: Revisão Office (Word e Excel) (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:29, exam:"TAIOBEIRAS", b1:"Semana 10 · Português: Denotação, conotação e ambiguidade · 48 min", b2:"Matemática: Progressão Geométrica (PG) (42 min) + Adm. Pública: Penalidades e processo disciplinar (Lei 719/93) (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:30, exam:"TAIOBEIRAS", b1:"Semana 10 · Revisão cumulativa: Semântica + PA/PG · 50 min", b2:"30 questões + revisão de erros (70 min)", qSubj:"Administração Pública", done:false, date:null, qF:0, qA:0 },
    // Semana 11
    { dayNum:31, exam:"TAIOBEIRAS", b1:"Semana 11 · Português: Figuras de linguagem e gêneros textuais · 48 min", b2:"Matemática: Matrizes e determinantes (42 min) + Informática: Revisão geral de Informática (30 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    { dayNum:32, exam:"TAIOBEIRAS", b1:"Semana 11 · Português: Interpretação avançada (ironia, implícitos e pressupostos) · 48 min", b2:"Matemática: Sistemas lineares (42 min) + Adm. Pública: Estrutura Orgânica Municipal (Lei 1.361/19) (30 min)", qSubj:"Administração Pública", done:false, date:null, qF:0, qA:0 },
    { dayNum:33, exam:"TAIOBEIRAS", b1:"Semana 11 · Revisão semanal + Caderno de Erros · 50 min", b2:"30 questões mistas (70 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 },
    // Semana 12
    { dayNum:34, exam:"TAIOBEIRAS", b1:"Semana 12 · Português: Inferências, intertextualidade e revisão geral · 48 min", b2:"Matemática: Análise combinatória e probabilidade (42 min) + Revisão Estatuto Municipal (30 min)", qSubj:"Matemática", done:false, date:null, qF:0, qA:0 },
    { dayNum:35, exam:"TAIOBEIRAS", b1:"Semana 12 · Adm. Pública: Planos de Cargos e Carreira (Leis 1.362/19 e 1.363/19) · 50 min", b2:"Revisão de todos os pontos fracos + Caderno de Erros (70 min)", qSubj:"Administração Pública", done:false, date:null, qF:0, qA:0 },
    { dayNum:36, exam:"TAIOBEIRAS", b1:"Semana 12 · Simulado completo (25 questões: 10 Port, 5 Mat, 5 Inf, 5 Adm) · 75 min", b2:"Correção completa do simulado + planejamento do aprofundamento pós-12 semanas (45 min)", qSubj:"Português", done:false, date:null, qF:0, qA:0 }
  ],

  lsArticles: [
    { id:"cf:37caput", law:"CF/88 · Administração Pública", art:"Art. 37, caput (LIMPE)", due:"2026-12-12", lv:1, ok:0, er:0, rd:null },
    { id:"cf:37i", law:"CF/88 · Administração Pública", art:"Art. 37, I e II (Cargos e Concurso)", due:"2026-12-13", lv:1, ok:0, er:0, rd:null },
    { id:"cf:37iii", law:"CF/88 · Administração Pública", art:"Art. 37, III (Validade do Concurso)", due:"2026-12-14", lv:1, ok:0, er:0, rd:null },
    { id:"cf:37xvi", law:"CF/88 · Administração Pública", art:"Art. 37, XVI (Acumulação de Cargos)", due:"2026-12-15", lv:1, ok:0, er:0, rd:null },
    { id:"cf:41", law:"CF/88 · Servidores Públicos", art:"Art. 41 (Estabilidade — 3 anos)", due:"2026-12-16", lv:1, ok:0, er:0, rd:null },
    { id:"adm:dir", law:"Noções de Administração Municipal", art:"Administração Direta e Indireta", due:"2026-12-17", lv:1, ok:0, er:0, rd:null },
    { id:"adm:est", law:"Estatuto do Servidor (Noções Gerais)", art:"Posse, Exercício e Estágio Probatório", due:"2026-12-18", lv:1, ok:0, er:0, rd:null },
    { id:"adm:vac", law:"Estatuto do Servidor (Noções Gerais)", art:"Formas de Provimento e Vacância", due:"2026-12-19", lv:1, ok:0, er:0, rd:null }
  ],

  /* ==================== 24 QUESTÕES BÁSICAS COMENTADAS (DO FÁCIL AO MÉDIO · ESTILO COTEC/FADENOR) ==================== */
  seedCompact: [
    // PORTUGUÊS (6)
    ["g:p1:1","p1","Leia o trecho:\n\n“Estudar um pouco todos os dias, com regularidade, constrói uma base mais firme do que tentar aprender tudo de uma só vez às vésperas da prova.”\n\nSegundo o texto, a ideia central é que:",["a constância diária nos estudos gera aprendizado mais sólido do que estudar tudo de última hora.","estudar apenas na véspera da prova garante melhor memorização.","o tempo total de estudo não influencia o desempenho em provas.","a regularidade só funciona para quem já domina o conteúdo."],0,"O texto compara estudar com regularidade a tentar aprender tudo de uma vez na véspera, defendendo que a constância constrói base mais firme.","F"],
    ["g:p2:1","p2","Assinale a alternativa em que TODAS as palavras estão acentuadas corretamente:",["público, fácil, órgão, também.","publico, facil, orgão, tambem.","público, fácil, orgão, tambem.","público, facil, órgão, também."],0,"Público (proparoxítona), fácil (paroxítona terminada em L), órgão (paroxítona terminada em ÃO) e também (oxítona terminada em EM) levam acento.","F"],
    ["g:p4:1","p4","Na frase “O servidor atento organizou os documentos antigos”, as palavras “atento” e “antigos” são classificadas como:",["adjetivos.","substantivos.","verbos.","advérbios."],0,"“Atento” caracteriza o substantivo “servidor” e “antigos” caracteriza o substantivo “documentos”; palavras que dão característica a substantivos são adjetivos.","F"],
    ["g:p5:1","p5","Assinale a alternativa em que o verbo está conjugado no tempo FUTURO DO PRESENTE:",["A prefeitura abrirá novas inscrições na segunda-feira.","A prefeitura abriu novas inscrições ontem.","A prefeitura abre inscrições todos os anos.","A prefeitura abria inscrições no verão."],0,"“Abrirá” indica uma ação que ainda vai acontecer (futuro do presente). “Abriu” é pretérito perfeito; “abre” é presente; “abria” é pretérito imperfeito.","F"],
    ["g:p9:1","p9","Assinale a alternativa em que a concordância verbal está CORRETA de acordo com a norma padrão:",["Os servidores públicos participaram da reunião.","Os servidores públicos participou da reunião.","A equipe de técnicos chegaram cedo demais.","Houveram muitos inscritos no concurso municipal."],0,"O sujeito plural “Os servidores públicos” exige o verbo no plural “participaram”. Em D, o verbo “haver” no sentido de existir é impessoal (correto: “Houve muitos inscritos”).","M"],
    ["g:p10:1","p10","Assinale a alternativa em que o sinal indicativo de crase foi empregado CORRETAMENTE:",["Entreguei o requerimento à secretária do setor.","Fui à pé até a prefeitura de Taiobeiras.","O atendimento começa à partir das oito horas.","Agradecemos à todos os participantes."],0,"Quem entrega, entrega algo a alguém (preposição a) + artigo feminino “a” antes de “secretária” = à. Não há crase antes de palavra masculina (“pé”), verbo (“partir”) nem pronome indefinido masculino (“todos”).","M"],

    // MATEMÁTICA (6)
    ["g:m1:1","m1","Uma secretaria municipal comprou 12 caixas com 25 canetas em cada caixa e distribuiu igualmente entre 5 setores. Quantas canetas cada setor recebeu?",["60 canetas.","50 canetas.","75 canetas.","45 canetas."],0,"Total de canetas: 12 × 25 = 300. Dividindo igualmente por 5 setores: 300 ÷ 5 = 60 canetas para cada setor.","F"],
    ["g:m2:1","m2","Gislene estudou 3/4 de uma apostila de 80 páginas. Quantas páginas ela já estudou?",["60 páginas.","40 páginas.","20 páginas.","64 páginas."],0,"Para calcular 3/4 de 80: dividimos 80 por 4 (= 20) e multiplicamos por 3 (= 60 páginas).","F"],
    ["g:m3:1","m3","Dois ônibus saem da rodoviária ao mesmo tempo: um sai a cada 12 minutos e outro a cada 18 minutos. Depois de quantos minutos eles voltarão a sair juntos novamente?",["36 minutos.","24 minutos.","30 minutos.","72 minutos."],0,"Questões de “quando se encontram novamente” se resolvem pelo MMC. MMC(12, 18) = 36 minutos.","F"],
    ["g:m5:1","m5","Se 4 impressoras imprimem 200 folhas em 10 minutos, quantas folhas 6 impressoras iguais imprimirão nos mesmos 10 minutos?",["300 folhas.","250 folhas.","350 folhas.","400 folhas."],0,"Regra de três simples direta: 4 impressoras → 200 folhas (50 por impressora). Logo, 6 × 50 = 300 folhas.","F"],
    ["g:m6:1","m6","Um livro de concursos custava R$ 120,00 e recebeu um desconto de 15%. Qual é o valor final do livro com o desconto?",["R$ 102,00.","R$ 105,00.","R$ 108,00.","R$ 98,00."],0,"10% de 120 = 12; 5% de 120 = 6. Logo, 15% = 18 reais de desconto. Valor final: 120 − 18 = R$ 102,00.","M"],
    ["g:m7:1","m7","Qual é o valor de x na equação do 1º grau: 3x + 7 = 22?",["x = 5.","x = 4.","x = 6.","x = 7."],0,"3x = 22 − 7 → 3x = 15 → x = 15 ÷ 3 → x = 5.","F"],

    // INFORMÁTICA (6)
    ["g:i1:1","i1","No Windows, qual atalho de teclado é utilizado para COPIAR um arquivo ou texto selecionado?",["Ctrl + C.","Ctrl + V.","Ctrl + X.","Ctrl + Z."],0,"Ctrl + C copia; Ctrl + V cola; Ctrl + X recorta; Ctrl + Z desfaz a última ação.","F"],
    ["g:i1:2","i1","No Windows Explorer (Explorador de Arquivos), para apagar um arquivo permanentemente sem enviá-lo para a Lixeira, utiliza-se o atalho:",["Shift + Delete.","Ctrl + Delete.","Alt + Delete.","Tab + Delete."],0,"Delete envia o arquivo para a Lixeira; Shift + Delete exclui o arquivo permanentemente.","F"],
    ["g:i2:1","i2","Ao navegar na internet, o cadeado e o prefixo “https://” na barra de endereços indicam principalmente que:",["a comunicação entre o navegador e o site utiliza criptografia (camada segura).","o site não consome dados de internet.","o computador está imune a qualquer vírus.","o download de arquivos foi bloqueado."],0,"HTTPS (Hypertext Transfer Protocol Secure) significa que os dados trafegam criptografados entre o navegador e o servidor.","F"],
    ["g:i3:1","i3","No envio de um e-mail, quando você coloca o endereço de um destinatário no campo CCO (Cópia Oculta), o que acontece?",["Os demais destinatários não conseguem ver o endereço de quem está em CCO.","O e-mail não é enviado para quem está em CCO.","O destinatário em CCO recebe a mensagem sem anexos.","Todos os destinatários veem quem está em CCO."],0,"CCO significa Com Cópia Oculta: a pessoa recebe a mensagem normalmente, mas seu endereço fica oculto para os outros destinatários.","F"],
    ["g:i4:1","i4","No Microsoft Word, qual atalho aplica o estilo NEGRITO ao texto selecionado (versão em português)?",["Ctrl + N.","Ctrl + S.","Ctrl + I.","Ctrl + P."],0,"No Word em português: Ctrl + N = Negrito, Ctrl + I = Itálico, Ctrl + S = Sublinhado e Ctrl + P = Imprimir.","F"],
    ["g:i5:1","i5","No Microsoft Excel, se a célula A1 contém 10, A2 contém 20 e A3 contém 30, qual será o resultado da fórmula =SOMA(A1:A3)?",["60.","30.","20.","40."],0,"O operador dois-pontos (:) indica intervalo contínuo (de A1 até A3). Logo, 10 + 20 + 30 = 60.","M"],

    // ADMINISTRAÇÃO PÚBLICA (6)
    ["g:a1:1","a1","Segundo o art. 37 da Constituição Federal, os cinco princípios expressos da Administração Pública (mnemônico LIMPE) são:",["Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.","Legalidade, Igualdade, Moralidade, Prioridade e Economia.","Liberdade, Impessoalidade, Modernidade, Publicidade e Eficácia.","Legalidade, Integridade, Motivação, Publicidade e Eficiência."],0,"LIMPE = Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (art. 37, caput, CF/88).","F"],
    ["g:a1:2","a1","Pelo princípio da LEGALIDADE aplicado à Administração Pública, o servidor público:",["só pode fazer aquilo que a lei autoriza ou determina.","pode fazer tudo o que a lei não proíbe, igual ao particular.","pode ignorar a lei quando achar mais rápido.","só precisa seguir a lei quando houver fiscalização."],0,"Para o particular, vale fazer tudo que a lei não proíbe; já para a Administração Pública, só é permitido agir conforme o que a lei autoriza ou determina.","F"],
    ["g:a2:1","a2","Fazem parte da Administração Pública INDIRETA:",["Autarquias, Fundações Públicas, Empresas Públicas e Sociedades de Economia Mista.","Prefeitura Municipal e Secretarias Municipais.","Apenas a Câmara de Vereadores e o Gabinete do Prefeito.","Somente empresas privadas sem vínculo com o Estado."],0,"Prefeitura e Secretarias integram a Administração Direta. A Indireta é composta por Autarquias, Fundações Públicas, Empresas Públicas e Sociedades de Economia Mista (FASE).","F"],
    ["g:a3:1","a3","De acordo com a Constituição Federal (art. 41), após quanto tempo de efetivo exercício o servidor nomeado por concurso público adquire estabilidade?",["3 anos (mediante avaliação especial de desempenho).","1 ano de serviço.","2 anos sem necessidade de avaliação.","5 anos de serviço."],0,"A estabilidade é adquirida após 3 anos de efetivo exercício, mediante avaliação especial de desempenho por comissão instituída para essa finalidade.","F"],
    ["g:a3:2","a3","No serviço público, a investidura em cargo público ocorre com:",["a posse.","a publicação do edital.","a inscrição no concurso.","o primeiro pagamento de salário."],0,"A nomeação chama o candidato; a investidura no cargo ocorre com a POSSE; e o efetivo desempenho das atribuições começa com o EXERCÍCIO.","M"],
    ["g:a4:1","a4","O prazo de validade de um concurso público, segundo a Constituição Federal (art. 37, III), será de:",["até 2 anos, prorrogável uma vez, por igual período.","exatamente 1 ano, sem prorrogação.","até 5 anos, prorrogável quantas vezes a prefeitura quiser.","até 6 meses, prorrogável por 2 anos."],0,"Art. 37, III, CF/88: o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período.","F"]
  ]
};
