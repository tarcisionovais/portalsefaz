/* ================================================================
   include.js — Injeta header e footer comuns nas páginas internas
   Uso: páginas em pages/<categoria>/<arquivo>.html devem definir
   <body data-base="../../"> e ter <div id="site-header"></div>
   e <div id="site-footer"></div>.
   =================================================================*/
(function () {
  const base = document.body.getAttribute('data-base') || '';

  const HEADER = `
    <div class="mockup-banner">Mockup conceitual · Portal da Reforma Tributária · Sefaz Salvador</div>

    <header class="bg-blue-sefaz-2 text-white">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between text-xs">
        <div class="flex items-center gap-4 opacity-90">
          <span><i class="fa-solid fa-location-dot mr-1"></i> Salvador · Bahia</span>
          <span class="hidden md:inline"><i class="fa-regular fa-calendar mr-1"></i> ${new Date().toLocaleDateString('pt-BR', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}</span>
        </div>
        <div class="flex items-center gap-3">
          <a href="#" class="hover:text-yellow-smed transition"><i class="fa-solid fa-universal-access"></i> Acessibilidade</a>
          <span class="opacity-40">|</span>
          <a href="#" class="hover:text-yellow-smed transition">Mapa do site</a>
          <span class="opacity-40">|</span>
          <a href="#" class="hover:text-yellow-smed transition">Contato</a>
        </div>
      </div>
    </header>

    <div class="bg-white border-b-4 border-yellow-smed shadow-sm sticky top-0 z-40">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href="${base}index.html" class="flex items-center gap-3">
          <div class="w-12 h-12 bg-blue-sefaz-2 text-white rounded-full flex items-center justify-center font-extrabold text-lg shrink-0">
            <span>S</span>
          </div>
          <div class="leading-tight">
            <div class="font-extrabold text-blue-sefaz-2 text-base lg:text-lg">SEFAZ Salvador</div>
            <div class="text-2xs text-gray-500 uppercase tracking-wider">Portal da Reforma Tributária</div>
          </div>
        </a>

        <nav class="hidden lg:flex items-center gap-1">
          <a href="${base}index.html#aba-entenda" class="nav-pill">Entenda a Reforma</a>
          <a href="${base}index.html#aba-contribuinte" class="nav-pill">Contribuinte</a>
          <a href="${base}index.html#aba-tecnica" class="nav-pill">Área Técnica</a>
          <a href="${base}index.html#aba-publicacoes" class="nav-pill">Publicações</a>
          <a href="${base}index.html#aba-projeto" class="nav-pill">Projeto</a>
        </nav>

        <div class="flex items-center gap-2">
          <a href="${base}index.html" class="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-blue-sefaz hover:text-blue-sefaz-2 transition px-3">
            <i class="fa-solid fa-arrow-left text-xs"></i> Voltar ao portal
          </a>
          <button class="lg:hidden w-10 h-10 rounded-lg bg-gray-100 text-blue-sefaz-2 flex items-center justify-center" aria-label="Menu">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  const FOOTER = `
    <footer class="bg-blue-sefaz-4 text-white mt-16">
      <div class="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 bg-yellow-smed text-blue-sefaz-2 rounded-full flex items-center justify-center font-extrabold text-lg">S</div>
            <div>
              <div class="font-extrabold text-lg">SEFAZ Salvador</div>
              <div class="text-2xs uppercase tracking-wider opacity-80">Secretaria Municipal da Fazenda</div>
            </div>
          </div>
          <p class="text-sm opacity-85 leading-relaxed max-w-md mb-4">Portal institucional dedicado a informar e capacitar contribuintes, contadores e gestores sobre a Reforma Tributária do Consumo no município de Salvador.</p>
          <div class="text-xs opacity-70 leading-relaxed">
            <strong>Endereço:</strong> Av. Vale dos Barris, 125 — Barris, Salvador — BA<br>
            <strong>Telefone:</strong> (71) 3202-3000 · CAC: 156
          </div>
        </div>

        <div>
          <h4 class="font-bold text-yellow-smed text-sm uppercase tracking-wider mb-3">Acesso rápido</h4>
          <ul class="space-y-2 text-sm opacity-85">
            <li><a href="${base}index.html#aba-entenda" class="hover:text-yellow-smed">Entenda a Reforma</a></li>
            <li><a href="${base}index.html#aba-contribuinte" class="hover:text-yellow-smed">Para o Contribuinte</a></li>
            <li><a href="${base}index.html#aba-tecnica" class="hover:text-yellow-smed">Área Técnica</a></li>
            <li><a href="${base}index.html#aba-publicacoes" class="hover:text-yellow-smed">Publicações</a></li>
            <li><a href="${base}index.html#aba-projeto" class="hover:text-yellow-smed">Projeto Institucional</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold text-yellow-smed text-sm uppercase tracking-wider mb-3">Por perfil</h4>
          <ul class="space-y-2 text-sm opacity-85">
            <li><a href="${base}pages/perfil/cidadao.html" class="hover:text-yellow-smed">Cidadão</a></li>
            <li><a href="${base}pages/perfil/mei.html" class="hover:text-yellow-smed">MEI / Simples</a></li>
            <li><a href="${base}pages/perfil/empresa.html" class="hover:text-yellow-smed">Empresa</a></li>
            <li><a href="${base}pages/perfil/contador.html" class="hover:text-yellow-smed">Contador</a></li>
            <li><a href="${base}pages/perfil/gestor.html" class="hover:text-yellow-smed">Gestor Público</a></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-white/10">
        <div class="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs opacity-70">
          <span>© 2026 Prefeitura Municipal de Salvador · Secretaria Municipal da Fazenda</span>
          <span class="italic">Mockup conceitual sem valor legal</span>
        </div>
      </div>
    </footer>

    <button id="back-to-top" class="back-to-top" aria-label="Voltar ao topo"><i class="fa-solid fa-arrow-up"></i></button>
  `;

  function inject() {
    const headerSlot = document.getElementById('site-header');
    const footerSlot = document.getElementById('site-footer');
    if (headerSlot) headerSlot.outerHTML = HEADER;
    if (footerSlot) footerSlot.outerHTML = FOOTER;

    const backTop = document.getElementById('back-to-top');
    if (backTop) {
      window.addEventListener('scroll', () => {
        backTop.classList.toggle('visible', window.scrollY > 400);
      });
      backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
