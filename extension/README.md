# Trilha da Posse — Extensão Chrome da Gislene

Extensão **100% passiva** para Google Chrome que registra automaticamente as questões respondidas no **Gran Questões** e no **Tec Concursos** e envia direto para o site **Trilha da Posse** da Gislene (`studyera_users/gislene_questions_inbox` no Firebase — 100% separada do StudyEra da Rapha).

## Como instalar no Chrome (Windows ou Mac)
1. Baixe ou clone o repositório `trilha-da-posse` (ou extraia a pasta `extension` em um local fixo, como `Documentos\trilha-da-posse-extensao`).
2. Abra o Google Chrome e digite na barra de endereços:
   ```
   chrome://extensions
   ```
3. Ative o **Modo do desenvolvedor** (*Developer mode*) no canto superior direito.
4. Clique em **Carregar sem compactação** (*Load unpacked*) e selecione a pasta `extension` (onde está o `manifest.json`).
5. Fixe o ícone verde **Trilha da Posse (✓)** na barra do Chrome.

## Como usar
- Abra o Gran Questões ou o Tec Concursos, clique no ícone verde **Trilha da Posse** e ligue **Captura ativa**.
- Todas as questões respondidas vão direto para o site dela (acertos na Nota Prevista e gráficos; erros completos no Banco, Caderno de Erros e Revisões R1/R7/R30).
