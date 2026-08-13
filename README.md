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
├── index.html                  # Página principal (hero + 5 abas + footer)
├── README.md                   # Este arquivo
├── docs/                       # Documentos de homologação e requisitos (fonte das alterações)
├── pages/                      # Sub-páginas simuladas (ambiente completo)
│   ├── perfil/                 #   Páginas dedicadas por perfil
│   │   ├── cidadao.html
│   │   ├── mei.html
│   │   ├── empresa.html
│   │   ├── contador.html
│   │   ├── gestor.html         #   Perfil Gestor + conteúdo do Projeto Institucional (fundidos)
│   │   └── colaboradores-grupos-tecnicos.html
│   └── setor-imobiliario/      #   Sub-portal do Setor Imobiliário (25 telas, roteamento por hash)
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
| Fonte             | Lato       | Toda a tipografia (mesma do site institucional) |
| Ícones            | Font Awesome 6.5 | Toda a iconografia — o mockup não usa emojis |

A borda inferior amarela do menu superior (`border-b-[6px] border-yellow-smed`) é a marca de assinatura do portal Sefaz e foi mantida.

## Conteúdo organizado em 5 abas

Como solicitado pela área gestora, todo o conteúdo do mockup conceitual foi reorganizado em **abas**, e não em menu:

1. **Entenda a Reforma** — Linha do tempo horizontal (5 marcos: 2026 → 2033) + 3 cards das principais mudanças (Simplificação, Tributação no destino, Não-cumulatividade plena).
2. **Para o Contribuinte** — 5 cards de perfis + FAQ filtrável por perfil (Cidadão, MEI/Simples, Empresa, Contador) + Mitos e Verdades.
3. **Área Técnica** — Links para os repositórios oficiais (Notas Técnicas do CGNFS-e e Integração da Nota Salvador com o leiaute nacional) + canal de dúvidas.
4. **Capacitações** — Agenda de eventos da Escola Fazendária (vazia até a produção dos eventos).
5. **Publicações** — Biblioteca com busca, filtros e paginação (vazia até a produção dos materiais).

> A aba **Projeto Institucional** foi fundida ao perfil **Gestor Público** (`pages/perfil/gestor.html`), conforme homologação de 13/07/2026. O sub-portal do **Setor Imobiliário** é acessado pelo 5º card de "Por onde começar?".

## Funcionalidades JavaScript

- **Sistema de abas** com sincronização via hash da URL (compartilhável: `index.html#aba-tecnica`).
- **Timeline interativa** — cada marco da transição (2026 → 2033) abre um painel com detalhamento das mudanças, ações para o contribuinte e documentos relacionados. Navegação por clique, setas ou teclado.
- **Aba Publicações com filtros e paginação** — leiaute preparado para publicações categorizadas (notícia, cartilha, relatório, vídeo), com busca textual em tempo real, filtros por categoria e paginação de 8 itens por vez. Sem itens até a produção dos materiais.
- **Sub-portal do Setor Imobiliário** — SPA de arquivo único com roteamento por hash (`#/perfil/incorporadoras`, `#/tema/cadastro-imobiliario`, `#/timeline`…), linha do tempo interativa e filtros da Biblioteca Técnica.
- **FAQ por perfil** com filtros dinâmicos.
- **Contagem regressiva** ao alvo de 1º jan/2029 (atualizada a cada minuto).
- **Botão voltar-ao-topo** com fade-in após scroll.
- **Smooth scroll** em todas as âncoras.
- **Header/footer compartilhados** — `include.js` injeta o **cabeçalho e o rodapé institucionais da Sefaz** (logo da Prefeitura, busca, Atendimento Virtual, menu Home/Secretaria/Serviços/Legislação/Notícias/Reforma Tributária com a borda amarela, Central de Atendimento, rodapé com endereço, redes sociais e links gerais) em todas as sub-páginas, incluindo o sub-portal do Setor Imobiliário — o mesmo layout do `index.html`.
- **Layout de página interna igual ao do site institucional** — reproduz o padrão de `www2.sefaz.salvador.ba.gov.br/servico/...`: faixa azul (`#147bd1`, 136px) com o título da página à esquerda e o breadcrumb à direita, e **menu lateral de 256px** em pílulas (`#e1effe` com borda `#147bd1`; ativa em `#1c64f2`) sobre fundo `#f3f4f6`. O `include.js` monta tudo e move o conteúdo da página para a coluna da direita.
- **Grade de 1200px centralizada** — medida diretamente do site institucional e replicada aqui: `.container` de `max-width: 1200px` com `padding: 0 15px`, centralizado; dentro dele um grid de 12 colunas em que o conteúdo ocupa da 2ª à 12ª coluna (a 1ª é a calha do menu). O menu lateral é `position: absolute` e sangra até a borda esquerda da tela, exatamente como no original. Resultado conferido em viewport de 1670px: container 1200px e coluna de conteúdo 1073px, os mesmos números do site real.
- **Configuração por página** (atributos no `<body>`):
  - `data-base` — caminho até a raiz (`../../`);
  - `data-secao` — item destacado no menu lateral (`entenda`, `contribuinte`, `tecnica`, `capacitacoes`, `publicacoes`, `imobiliario`);
  - `data-titulo` — título exibido na faixa azul.

  O breadcrumb da faixa é montado a partir do `<nav class="breadcrumb">` já escrito na página. Páginas com navegação interna própria podem declarar `window.SEFAZ_SUBMENU = [{key, label, href}]` (e `window.SEFAZ_SUBMENU_TITULO`) para ganhar um segundo grupo no menu lateral — é o que o sub-portal do Setor Imobiliário faz com as suas seis seções, atualizando título, breadcrumb e item ativo a cada troca de rota.

## Ambiente simulado completo

A partir do `index.html` é possível navegar pelo ambiente que simula o portal final:

- **Acesso Rápido** (5 cards) abre as páginas dos perfis Cidadão, Contador e Gestor Público, a aba Publicações e o **sub-portal do Setor Imobiliário**.
- **Cards de perfil** na aba "Para o Contribuinte" levam às respectivas páginas dedicadas (5 perfis).
- **Sub-portal do Setor Imobiliário** — 25 telas navegáveis (Visão Geral, 5 temas do Regime Específico, 10 perfis, Operações, Cadastro/CIB/SINTER, ITIV × IBS, Biblioteca, Casos Práticos e Linha do Tempo), com cabeçalho e rodapé institucionais da Sefaz e navegação própria.
- As páginas-modelo de **notícia** e **publicação** foram removidas na revisão de padronização: eram artefatos de exemplo, não eram linkadas de lugar nenhum e reintroduziam conteúdo que a homologação mandou retirar (sandbox, alíquotas de referência, projeções de arrecadação). Continuam recuperáveis no histórico do git.

## Compatibilidade

- Desktop e mobile (responsivo, breakpoints `md` e `lg` do Tailwind).
- Tailwind CSS via CDN (não requer build).
- Font Awesome 6.5 para os ícones.
- Google Fonts (Lato).

## Próximos passos sugeridos

- Substituir os logotipos e imagens placeholder por arquivos finais aprovados.
- Migrar os textos definitivos da área de comunicação.
- Conectar o FAQ a um CMS para edição não-técnica.
- Adicionar trilha de acessibilidade (ARIA + atalhos de teclado).
- Preparar versão dark mode (já há tokens reservados no CSS).

## Publicação (GitHub Pages)

O mockup é publicado em [tarcisionovais.github.io/portalsefaz](https://tarcisionovais.github.io/portalsefaz/) a partir da branch `main`.

As referências a `portal.css`, `portal.js` e `include.js` carregam um sufixo `?v=<hash>` derivado do conteúdo do próprio arquivo. Sem isso, o CDN do GitHub Pages e o cache do navegador continuam servindo a versão anterior dos assets depois de um deploy — o HTML chega novo e o CSS antigo, e a página aparece sem estilo.

**Ao alterar qualquer um dos três arquivos, regenere os sufixos antes de commitar:**

```bash
python3 - <<'PY'
import hashlib, re, glob
ASSETS = ['assets/css/portal.css', 'assets/js/portal.js', 'assets/js/include.js']
ver = {a: hashlib.md5(open(a,'rb').read()).hexdigest()[:8] for a in ASSETS}
for p in ['index.html'] + sorted(glob.glob('pages/*/*.html')):
    s = open(p, encoding='utf-8').read()
    for a, h in ver.items():
        nome = a.split('/')[-1]
        s = re.sub(r'((?:\.\./)*assets/(?:css|js)/' + re.escape(nome) + r')(\?v=[0-9a-f]+)?',
                   r'\1?v=' + h, s)
    open(p, 'w', encoding='utf-8').write(s)
print({a: h for a, h in ver.items()})
PY
```

A pasta `docs/` (homologação, requisitos e capturas) está no `.gitignore`: são documentos internos e o repositório é público.
