# Portal da Reforma Tributária — Sefaz Salvador (Mockup)

Protótipo navegável do Portal da Reforma Tributária da Secretaria Municipal da Fazenda de Salvador, construído sobre a identidade visual oficial do site institucional [www2.sefaz.salvador.ba.gov.br](https://www2.sefaz.salvador.ba.gov.br).

## Como visualizar

Basta abrir o `index.html` em qualquer navegador moderno (Chrome, Firefox, Safari, Edge). Não há build nem servidor — é um protótipo estático.

```bash
open index.html
```

ou, se preferir um servidor local:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Estrutura do projeto

```
Portal Tributário - Mockup/
├── index.html                  # Página principal (hero + 6 abas + footer)
├── README.md                   # Este arquivo
├── pages/                      # Sub-páginas simuladas (ambiente completo)
│   ├── perfil/                 #   Páginas dedicadas por perfil
│   │   ├── cidadao.html
│   │   ├── mei.html
│   │   ├── empresa.html
│   │   ├── contador.html
│   │   └── gestor.html
│   ├── noticia/                #   Notícias com layout de leitura completo
│   │   ├── portal-equipe-tecnica.html
│   │   ├── regulamento-ibs-617-artigos.html
│   │   └── webinar-regimes-especificos.html
│   └── publicacao/             #   Páginas de publicação (cartilha, manual, relatório)
│       ├── cartilha-cidada.html
│       ├── manual-contador.html
│       └── estudo-impacto.html
└── assets/
    ├── css/
    │   └── portal.css          # Estilos customizados (paleta Sefaz, abas, timeline, publicações, páginas internas)
    └── js/
        ├── portal.js           # Lógica do index (abas, FAQ, timeline interativa, busca/filtros/paginação de publicações)
        └── include.js          # Header e footer compartilhados das sub-páginas (injeção dinâmica)
```

## Identidade visual

Cores e tipografia extraídas do site oficial da Sefaz Salvador:

| Token             | Hex        | Uso                              |
|-------------------|-----------|----------------------------------|
| `--blue-sefaz`    | `#005aa9`  | Cor primária (texto, links, ícones) |
| `--blue-sefaz-2`  | `#004080`  | Cor secundária (títulos, hovers)    |
| `--blue-sefaz-3`  | `#e6f0fa`  | Fundo claro / chips                  |
| `--yellow-smed`   | `#fbbf24`  | Acento (CTA, borda do menu)          |
| Fonte             | Inter      | Toda a tipografia                    |

A borda inferior amarela do menu superior (`border-b-[6px] border-yellow-smed`) é a marca de assinatura do portal Sefaz e foi mantida.

## Conteúdo organizado em 6 abas

Como solicitado pela área gestora, todo o conteúdo do mockup conceitual foi reorganizado em **abas**, e não em menu:

1. **Entenda a Reforma** — Linha do tempo horizontal (5 marcos: 2026 → 2033) + 3 cards das principais mudanças (Simplificação, Tributação no destino, Não-cumulatividade plena).
2. **Para o Contribuinte** — 4 cards de perfis + FAQ filtrável por perfil (Cidadão, MEI, Empresa, Contador, Gestor) + Mitos e Verdades.
3. **Área Técnica** — Documentação para integradores: Notas Técnicas, schemas XML, manual WebService, calendário 2026-2033, e mock JSON com aviso técnico vigente.
4. **Capacitações** — Agenda de eventos da Escola Fazendária (próximos e realizados).
5. **Publicações** — Notícias institucionais + cartilhas/eBooks/relatórios para download.
6. **Projeto Institucional** — As três vertentes (Estratégica, Orgânica, Social) + indicadores numéricos do projeto.

## Funcionalidades JavaScript

- **Sistema de abas** com sincronização via hash da URL (compartilhável: `index.html#aba-tecnica`).
- **Timeline interativa** — cada marco da transição (2026 → 2033) abre um painel com detalhamento das mudanças, ações para o contribuinte e documentos relacionados. Navegação por clique, setas ou teclado.
- **Aba Publicações com filtros e paginação** — 12 publicações categorizadas (notícia, cartilha, relatório, vídeo) com busca textual em tempo real, filtros por categoria e paginação de 8 itens por vez.
- **FAQ por perfil** com filtros dinâmicos.
- **Contagem regressiva** ao alvo de 1º jan/2029 (atualizada a cada minuto).
- **Botão voltar-ao-topo** com fade-in após scroll.
- **Smooth scroll** em todas as âncoras.
- **Header/footer compartilhados** — `include.js` injeta o cabeçalho e o rodapé da Sefaz dinamicamente em todas as sub-páginas, mantendo identidade visual única e DRY.

## Ambiente simulado completo

A partir do `index.html` é possível navegar até **11 sub-páginas reais** que simulam o portal final:

- **Acesso Rápido** abre as páginas dedicadas dos perfis Cidadão, Contador e Gestor Público (e a aba Publicações para a quarta opção).
- **Cards de perfil** na aba "Para o Contribuinte" levam às respectivas páginas dedicadas (5 perfis).
- **Cards de notícia** abrem páginas de leitura completa, com hero, corpo do artigo, imagem, citações, navegação anterior/próximo e tags.
- **Cards de publicação** abrem páginas dedicadas com capa do documento, atributos, sumário, citação acadêmica e materiais relacionados.
- **Sidebar "Últimas publicações"** na aba Entenda também direciona para as mesmas páginas.

## Compatibilidade

- ✅ Desktop e mobile (responsivo, breakpoints `md` e `lg` do Tailwind).
- ✅ Tailwind CSS via CDN (não requer build).
- ✅ Font Awesome 6.4 para os ícones.
- ✅ Google Fonts (Inter).

## Próximos passos sugeridos

- Substituir os logotipos e imagens placeholder por arquivos finais aprovados.
- Migrar os textos definitivos da área de comunicação.
- Conectar o FAQ a um CMS para edição não-técnica.
- Adicionar trilha de acessibilidade (ARIA + atalhos de teclado).
- Preparar versão dark mode (já há tokens reservados no CSS).
