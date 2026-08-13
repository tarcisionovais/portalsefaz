/* ================================================================
   include.js — Injeta header e footer institucionais da Sefaz
   nas páginas internas, replicando o layout do index.html.

   Uso: páginas em pages/<categoria>/<arquivo>.html devem definir
   <body data-base="../../"> e ter <div id="site-header"></div>
   e <div id="site-footer"></div>.

   Opcional: <body data-secao="tecnica"> destaca o item correspondente
   na barra do Portal da Reforma Tributária.
   =================================================================*/
(function () {
  const base   = document.body.getAttribute('data-base') || '';
  const secao  = document.body.getAttribute('data-secao') || '';

  /* Barra de seções do Portal da Reforma Tributária */
  const SECOES = [
    { key: 'entenda',      label: 'Entenda a Reforma', icon: 'fa-solid fa-circle-info',      href: base + 'index.html#aba-entenda' },
    { key: 'contribuinte', label: 'Contribuinte',      icon: 'fa-solid fa-users',            href: base + 'index.html#aba-contribuinte' },
    { key: 'tecnica',      label: 'Área Técnica',      icon: 'fa-solid fa-code',             href: base + 'index.html#aba-tecnica' },
    { key: 'capacitacoes', label: 'Capacitações',      icon: 'fa-solid fa-chalkboard-user',  href: base + 'index.html#aba-capacitacoes' },
    { key: 'publicacoes',  label: 'Publicações',       icon: 'fa-regular fa-newspaper',      href: base + 'index.html#aba-publicacoes' },
    { key: 'imobiliario',  label: 'Setor Imobiliário', icon: 'fa-solid fa-building-columns', href: base + 'pages/setor-imobiliario/index.html' }
  ];

  /* Menu lateral das páginas internas (mesmo padrão de pílulas do site institucional).
     Páginas com navegação própria podem acrescentar um segundo grupo declarando
     window.SEFAZ_SUBMENU = [{ key, label, href }] antes do carregamento. */
  const submenu = Array.isArray(window.SEFAZ_SUBMENU) ? window.SEFAZ_SUBMENU : [];
  const submenuHtml = submenu.length ? `
    <div class="int-side-group">
      <div class="int-side-group-title">${window.SEFAZ_SUBMENU_TITULO || 'Nesta seção'}</div>
      ${submenu.map(i => `<a href="${i.href}" data-key="${i.key}" class="int-side-sublink">${i.label}</a>`).join('')}
    </div>` : '';

  const menuLateralHtml = SECOES.map(s => `
    <a href="${s.href}" class="int-side-link${s.key === secao ? ' active' : ''}">${s.label}</a>`).join('') +
    submenuHtml +
    `<a href="${base}index.html" class="int-side-back">&larr; Voltar ao portal</a>`;

  /* Faixa azul com título da página + breadcrumb à direita */
  function bandHtml(titulo, crumb) {
    return `
    <div class="page-band">
      <div class="page-band-inner">
        <div class="page-band-side">
          <div class="page-band-side-title">Reforma Tributária</div>
          <div class="page-band-side-search"><i class="fa-solid fa-magnifying-glass"></i> O que está buscando?</div>
        </div>
        <div class="page-band-main">
          <h1 class="page-band-title">${titulo}</h1>
          <div class="page-band-crumb">${crumb || ''}</div>
        </div>
      </div>
    </div>`;
  }

  const HEADER = `
    <div class="mockup-banner">
      <span>&#9733;</span> Mockup Conceitual <span>&middot;</span> Portal da Reforma Tributária <span>&middot;</span> Sefaz Salvador <span>&middot;</span> Documento de Trabalho <span>&#9733;</span>
    </div>

    <header id="top" class="bg-white border-b border-gray-200 hidden lg:block">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-6 items-center py-5">
          <div class="col-span-3">
            <a href="${base}index.html" class="block">
              <img class="w-full max-w-[230px]" src="https://www2.sefaz.salvador.ba.gov.br/img/logo-prefeitura.svg" alt="Prefeitura de Salvador - Sefaz">
            </a>
          </div>
          <div class="col-span-7">
            <form action="#" method="get" class="relative flex">
              <input name="busca" placeholder="Digite aqui sua busca" class="placeholder:text-blue-300 h-[50px] w-full rounded bg-blue-100 border-0 text-gray-700 pl-4 pr-14 focus:outline-none focus:ring-2 focus:ring-yellow-smed transition" type="text">
              <button type="submit" class="absolute right-0 top-0 h-[50px] px-4 border-0 bg-yellow-smed hover:bg-amber-500 rounded-tr rounded-br transition" aria-label="Buscar">
                <i class="fa-solid fa-magnifying-glass text-blue-sefaz-2"></i>
              </button>
            </form>
          </div>
          <div class="col-span-2">
            <a href="https://fas.sefaz.salvador.ba.gov.br/" target="_blank" rel="noopener" class="bg-yellow-smed hover:bg-amber-500 transition rounded-md py-3 px-3 flex items-center justify-center font-bold text-xs text-blue-sefaz-2 uppercase tracking-wider">
              <i class="fa-solid fa-headset mr-2"></i> Atendimento Virtual
            </a>
          </div>
        </div>
      </div>
    </header>

    <nav class="bg-white text-blue-sefaz hidden lg:block border-b-[6px] border-yellow-smed shadow-sm">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-12 gap-4 items-center">
          <div class="col-span-9">
            <ul class="flex flex-row gap-1 items-center list-none p-0 m-0">
              <li>
                <a href="https://www2.sefaz.salvador.ba.gov.br/" target="_blank" rel="noopener" class="text-sm xl:text-base text-blue-sefaz hover:text-blue-sefaz-2 py-7 px-4 flex items-center gap-2 transition font-medium">
                  <i class="fa-solid fa-house"></i> Home
                </a>
              </li>
              <li>
                <a href="https://www2.sefaz.salvador.ba.gov.br/a-sefaz/institucional" target="_blank" rel="noopener" class="text-sm xl:text-base text-blue-sefaz hover:text-blue-sefaz-2 py-7 px-4 flex items-center gap-2 transition font-medium">
                  <i class="fa-solid fa-building"></i> Secretaria
                  <i class="fa-solid fa-chevron-down text-[10px] ml-1 opacity-60"></i>
                </a>
              </li>
              <li>
                <a href="https://www2.sefaz.salvador.ba.gov.br/servicos" target="_blank" rel="noopener" class="text-sm xl:text-base text-blue-sefaz hover:text-blue-sefaz-2 py-7 px-4 flex items-center gap-2 transition font-medium">
                  <i class="fa-solid fa-list-check"></i> Serviços
                  <i class="fa-solid fa-chevron-down text-[10px] ml-1 opacity-60"></i>
                </a>
              </li>
              <li>
                <a href="https://www2.sefaz.salvador.ba.gov.br/legislacao" target="_blank" rel="noopener" class="text-sm xl:text-base text-blue-sefaz hover:text-blue-sefaz-2 py-7 px-4 flex items-center gap-2 transition font-medium">
                  <i class="fa-solid fa-gavel"></i> Legislação
                  <i class="fa-solid fa-chevron-down text-[10px] ml-1 opacity-60"></i>
                </a>
              </li>
              <li>
                <a href="https://www2.sefaz.salvador.ba.gov.br/noticias" target="_blank" rel="noopener" class="text-sm xl:text-base text-blue-sefaz hover:text-blue-sefaz-2 py-7 px-4 flex items-center gap-2 transition font-medium">
                  <i class="fa-regular fa-newspaper"></i> Notícias
                </a>
              </li>
              <li>
                <a href="${base}index.html" class="font-bold text-sm xl:text-base text-blue-sefaz py-7 px-4 flex items-center gap-2 border-b-4 border-yellow-smed -mb-[6px]">
                  <i class="fa-solid fa-flag"></i> Reforma Tributária
                </a>
              </li>
            </ul>
          </div>
          <div class="col-span-3 flex justify-end">
            <div class="flex items-center gap-3">
              <div class="w-[42px] h-[42px] bg-blue-sefaz-3 rounded-lg flex items-center justify-center">
                <i class="fa-solid fa-phone text-blue-sefaz"></i>
              </div>
              <div class="flex flex-col">
                <div class="text-blue-sefaz-2 text-2xs uppercase tracking-wider font-semibold">Central de Atendimento</div>
                <div class="text-blue-sefaz text-base font-bold">(71) 3202-8200</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <header class="lg:hidden bg-white border-b-4 border-yellow-smed py-4 px-4 flex justify-between items-center">
      <a href="${base}index.html"><img class="h-10" src="https://www2.sefaz.salvador.ba.gov.br/img/logo-prefeitura.svg" alt="Sefaz Salvador"></a>
      <button class="text-blue-sefaz text-2xl border-0 bg-transparent" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
    </header>

  `;

  const FOOTER = `
    <footer class="bg-gray-100 pt-12 pb-8 border-t border-gray-200">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          <div class="md:col-span-6 flex flex-col gap-4 items-center md:items-start">
            <a href="${base}index.html" class="block max-w-[260px]">
              <img class="w-full" src="https://www2.sefaz.salvador.ba.gov.br/img/logo-prefeitura.svg" alt="Logo Prefeitura Salvador">
            </a>
            <div class="text-blue-sefaz-2 font-medium text-sm text-center md:text-left">
              Posto Central &mdash; Rua das Vassouras, n&ordm; 01 &mdash; Centro Histórico<br>
              CEP 40020-010 &mdash; Salvador, Bahia
            </div>
            <div class="flex flex-col sm:flex-row gap-4 mt-2">
              <div class="flex items-center gap-3">
                <div class="w-[40px] h-[40px] bg-white shadow-sm rounded-lg flex items-center justify-center text-blue-sefaz">
                  <i class="fa-solid fa-phone"></i>
                </div>
                <div>
                  <div class="text-blue-sefaz-2 text-2xs uppercase tracking-wider font-semibold">Central de atendimento</div>
                  <div class="text-blue-sefaz font-bold">(71) 3202-8200</div>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-[40px] h-[40px] bg-white shadow-sm rounded-lg flex items-center justify-center text-blue-sefaz">
                  <i class="fa-regular fa-clock"></i>
                </div>
                <div>
                  <div class="text-blue-sefaz-2 text-2xs uppercase tracking-wider font-semibold">Horário</div>
                  <div class="text-blue-sefaz font-bold text-sm">Segunda a sexta, das 09h às 16h</div>
                </div>
              </div>
            </div>
          </div>

          <div class="md:col-span-6 flex flex-col gap-3 items-center md:items-end">
            <div class="flex flex-row gap-2">
              <a href="https://www.instagram.com/sefazsalvador/" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="https://www.facebook.com/salvadorsefaz/" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="https://www.youtube.com/sefazsalvadoroficial" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
              <a href="https://twitter.com/SalvadorSefaz" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="Twitter X"><i class="fa-brands fa-x-twitter"></i></a>
              <a href="https://www.linkedin.com/company/sefazsalvador/" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="https://www.threads.net/@sefazsalvador" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-sefaz text-white flex items-center justify-center rounded shadow-sm hover:bg-blue-sefaz-2 transition" aria-label="Threads"><i class="fa-brands fa-threads"></i></a>
        </div>
            <div class="text-blue-sefaz text-lg font-bold mt-2">A SEFAZ quer ouvir você</div>
            <a href="https://forms.office.com/r/3ETAqE7FRi" target="_blank" rel="noopener" class="bg-yellow-smed hover:bg-amber-500 transition text-blue-sefaz-2 font-bold rounded py-3 px-6 uppercase text-2xs tracking-widest shadow-sm">
              Avalie a Sefaz
            </a>
          </div>
        </div>

        <div class="h-px bg-gray-300 w-full mb-6"></div>

        <ul class="flex flex-wrap gap-4 md:gap-7 items-center justify-center text-sm font-bold mb-5 list-none p-0 m-0">
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www2.sefaz.salvador.ba.gov.br/ouvidoria" target="_blank" rel="noopener">Ouvidoria</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www2.sefaz.salvador.ba.gov.br/links-externos" target="_blank" rel="noopener">Links Gerais</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www.transparencia.salvador.ba.gov.br/#/" target="_blank" rel="noopener">Transparência</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www2.sefaz.salvador.ba.gov.br/servicos/rede-sim" target="_blank" rel="noopener">Redesim</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="http://cartografia.salvador.ba.gov.br" target="_blank" rel="noopener">Mapeamento Cartográfico</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="http://www.dom.salvador.ba.gov.br/" target="_blank" rel="noopener">Diário Oficial</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www.salvador.ba.gov.br" target="_blank" rel="noopener">Prefeitura de Salvador</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://nota.salvador.ba.gov.br/index.asp" target="_blank" rel="noopener">Nota Salvador</a></li>
          <li><a class="text-blue-sefaz hover:text-yellow-smed transition" href="https://www2.sefaz.salvador.ba.gov.br/perguntas-frequentes/plantao-fiscal" target="_blank" rel="noopener">Perguntas Frequentes</a></li>
        </ul>

        <div class="text-center text-xs text-gray-500 border-t border-gray-200 pt-5">
          &copy; 2026 Prefeitura Municipal de Salvador &middot; Secretaria Municipal da Fazenda &middot; Todos os direitos reservados
        </div>
      </div>
    </footer>

    <button id="back-to-top" class="back-to-top" aria-label="Voltar ao topo"><i class="fa-solid fa-arrow-up"></i></button>
  `;

  /* Reaproveita o breadcrumb já escrito na página para montar o da faixa azul */
  function extrairCrumb() {
    const nav = document.querySelector('nav.breadcrumb');
    if (!nav) return '';
    const partes = [];
    nav.querySelectorAll('a, .breadcrumb-current').forEach(el => {
      const txt = el.textContent.trim();
      if (!txt) return;
      partes.push(el.tagName === 'A'
        ? `<a href="${el.getAttribute('href')}">${txt}</a>`
        : `<span>${txt}</span>`);
    });
    // remove o bloco original (e a seção que só existia para contê-lo)
    const secao = nav.closest('section');
    if (secao && secao.textContent.trim() === nav.textContent.trim()) secao.remove();
    else nav.remove();
    return partes.join('<span class="sep">&rsaquo;</span>');
  }

  function inject() {
    const headerSlot = document.getElementById('site-header');
    const footerSlot = document.getElementById('site-footer');
    if (!headerSlot || !footerSlot) return;

    // Páginas com navegação própria (ex.: sub-portal do Setor Imobiliário)
    // recebem só o cabeçalho e o rodapé: data-shell="off".
    const usaShell = document.body.getAttribute('data-shell') !== 'off';

    if (!usaShell) {
      headerSlot.outerHTML = HEADER;
      footerSlot.outerHTML = FOOTER;
      ligarBackTop();
      return;
    }

    const crumb  = extrairCrumb();
    const titulo = document.body.getAttribute('data-titulo')
      || (document.title.split(/[·|]/)[0] || '').trim();

    headerSlot.outerHTML = HEADER + bandHtml(titulo, crumb);

    // Envolve o conteúdo da página no layout "menu lateral + conteúdo"
    const band = document.querySelector('.page-band');
    if (band) {
      const shell = document.createElement('div');
      shell.className = 'int-shell';
      shell.innerHTML =
        `<aside class="int-side">${menuLateralHtml}</aside>` +
        `<div class="int-shell-inner"><div class="int-main"></div></div>`;
      const main = shell.querySelector('.int-main');

      const nos = [];
      for (let n = band.nextSibling; n && n !== footerSlot; n = n.nextSibling) nos.push(n);
      band.after(shell);
      nos.forEach(n => main.appendChild(n));
    }

    footerSlot.outerHTML = FOOTER;
    ligarBackTop();

    // Avisa a página de que a faixa e o menu lateral já existem no DOM
    document.dispatchEvent(new CustomEvent('sefaz:shell'));
  }

  function ligarBackTop() {
    const backTop = document.getElementById('back-to-top');
    if (!backTop) return;
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.scrollY > 400);
    });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
