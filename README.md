# Instituto Philip Schaff — Traduções de História da Igreja

Site editorial, bilíngue e acessível de acesso aberto dedicado a fontes primárias da História da Igreja em língua portuguesa.

🌐 **Site publicado:** https://institutophilipschaff.github.io/

## Recursos Principais

- **4 Temas de Acessibilidade (WCAG AA/AAA):** Papel Editorial, Sépia de Arquivo, Noturno Scriptorium e Alto Contraste AAA, além de ajuste de tamanho de fonte, alternância para **Atkinson Hyperlegible** e modos de espaçamento confortável/dislexia.
- **Catálogo Filtravel:** Busca textual, ordenação cronológica/alfabética e filtros combináveis por período histórico (Séc. I–XIX) e idioma original (Grego Koiné/Patrístico, Latim, Alemão e Inglês).
- **Linha do Tempo Interativa:** Marcos conciliares, patrísticos, medievais, reformados e modernos integrados diretamente ao leitor.
- **Leitor Imersivo Bilíngue:** Texto paralelo sincronizado (`Original | Português`), modos de coluna única, **Modo Foco**, barra de progresso e folha de estilos de impressão.
- **Notas Críticas Clicáveis:** Marcadores numéricos interativos no texto conectados ao painel lateral de aparato filológico/histórico com retorno de foco ao trecho.
- **Gerador de Citação ABNT:** Referências prontas segundo a **ABNT NBR 6023:2018**, citações no texto (**NBR 10520**) e exportação **BibTeX** (com cópia formatada para Word/Google Docs).
- **Estúdio do Tradutor:** Bancada completa para preparar novas edições bilíngues com paleta de caracteres gregos/latinos/alemães, editor de notas críticas, prévia ao vivo, teste imediato no Leitor e exportação/importação em JSON e Markdown.

## Estrutura do Projeto

```text
├── index.html
├── .nojekyll
├── assets/
│   ├── favicon.svg
│   └── images/
├── css/
│   ├── tokens.css
│   ├── base.css
│   └── components.css
└── js/
    ├── app.js
    ├── data/
    │   ├── corpus.js
    │   └── timeline.js
    ├── utils/
    │   ├── a11y.js
    │   └── abnt.js
    └── views/
        ├── catalog.js
        ├── timeline.js
        ├── reader.js
        └── studio.js
```

## Licença

Os textos históricos originais encontram-se em **Domínio Público**. As traduções, notas críticas e o código-fonte deste acervo são disponibilizados sob licença **CC BY-SA 4.0**.
