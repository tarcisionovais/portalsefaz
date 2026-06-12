/* ================================================================
   PORTAL DA REFORMA TRIBUTÁRIA — SEFAZ SALVADOR
   Lógica: abas, FAQ, contagem regressiva, scroll
   =================================================================*/

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initTabs();
    initFAQPerfis();
    initCountdown();
    initBackToTop();
    initSmoothAnchor();
    initTimelineMarcos();
    initPublicacoes();
  });

  /* ----------------- Aba Publicações: filtros + paginação + busca ----------------- */
  function initPublicacoes() {
    const grid    = document.getElementById('pub-grid');
    const filters = document.getElementById('pub-filters');
    const pag     = document.getElementById('pub-pagination');
    const info    = document.getElementById('pub-info');
    const search  = document.getElementById('pub-search');
    if (!grid || !filters || !pag) return;

    const cards = Array.from(grid.querySelectorAll('.pub-card'));
    const PER_PAGE = 8;
    let activeCat = 'todos';
    let activePage = 1;
    let term = '';

    function matches(card) {
      const cat = card.getAttribute('data-cat');
      const txt = (card.querySelector('.pub-title')?.innerText + ' ' + card.querySelector('.pub-excerpt')?.innerText).toLowerCase();
      const okCat  = activeCat === 'todos' || cat === activeCat;
      const okTerm = !term || txt.includes(term);
      return okCat && okTerm;
    }

    function render() {
      const filtered = cards.filter(matches);
      const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (activePage > totalPages) activePage = totalPages;
      const start = (activePage - 1) * PER_PAGE;
      const end   = start + PER_PAGE;

      cards.forEach(c => c.classList.add('pub-hidden'));
      filtered.slice(start, end).forEach(c => c.classList.remove('pub-hidden'));

      // Atualiza botões de página
      pag.querySelectorAll('[data-page]').forEach(b => {
        const p = b.getAttribute('data-page');
        if (p === 'prev') { b.disabled = activePage === 1; }
        else if (p === 'next') { b.disabled = activePage === totalPages; }
        else {
          const pageNum = parseInt(p, 10);
          b.classList.toggle('active', pageNum === activePage);
          b.style.display = pageNum <= totalPages ? '' : 'none';
        }
      });

      // Info
      const showing = filtered.length === 0 ? '0' : (start + 1) + '-' + Math.min(end, filtered.length);
      if (info) {
        info.innerHTML = filtered.length === 0
          ? '<em class="text-gray-400">Nenhuma publicação encontrada com os filtros aplicados.</em>'
          : 'Mostrando <strong class="text-blue-sefaz-2">' + showing + '</strong> de <strong class="text-blue-sefaz-2">' + filtered.length + '</strong> publicações';
      }
    }

    filters.querySelectorAll('.pub-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.querySelectorAll('.pub-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-cat');
        activePage = 1;
        render();
      });
    });

    pag.querySelectorAll('[data-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-page');
        const filtered = cards.filter(matches);
        const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
        if (p === 'prev' && activePage > 1) activePage--;
        else if (p === 'next' && activePage < totalPages) activePage++;
        else if (!isNaN(parseInt(p, 10))) activePage = parseInt(p, 10);
        render();
        const tabsBar = document.getElementById('tabs-bar');
        if (tabsBar) window.scrollTo({ top: tabsBar.offsetTop - 8, behavior: 'smooth' });
      });
    });

    if (search) {
      let t;
      search.addEventListener('input', (e) => {
        clearTimeout(t);
        t = setTimeout(() => {
          term = e.target.value.toLowerCase().trim();
          activePage = 1;
          render();
        }, 200);
      });
    }

    render();
  }

  /* ----------------- Timeline interativa ----------------- */
  const MARCOS = {
    '2026': {
      ano: '2026',
      status: 'Estamos aqui',
      statusColor: 'yellow',
      titulo: 'Ano de testes e adaptação',
      resumo: 'A NFS-e Salvador ganha novos campos informativos referentes ao IBS e à CBS, sem qualquer impacto financeiro. É o ano de adaptação dos sistemas corporativos, homologação e capacitação das equipes.',
      mudancas: [
        'NFS-e Salvador inclui campos informativos do IBS e da CBS.',
        'Início do programa de capacitações da Escola Fazendária para contadores e empresas.',
        'Ambiente de homologação (sandbox) liberado a partir de 01/08/2026.',
        'Publicação das Notas Técnicas n.º 003, 004 v2 e 007 do CGNFS-e.'
      ],
      contribuinte: 'Não há cobrança financeira nova nesta etapa. Empresas que emitem NFS-e devem se preparar para o preenchimento dos novos campos.',
      docs: [
        { titulo: 'NT CGNFS-e nº 007/2026', tipo: 'PDF', url: '#aba-tecnica' },
        { titulo: 'Calendário Técnico 2026-2033', tipo: 'PDF', url: '#aba-tecnica' }
      ]
    },
    '2027': {
      ano: '2027 e 2028',
      status: 'Próximo marco',
      statusColor: 'blue',
      titulo: 'CBS plena e IBS em teste',
      resumo: 'A CBS (tributo federal) entra em vigor pleno, substituindo PIS e COFINS. O IBS (tributo estadual e municipal) começa a ser cobrado em alíquota simbólica de 0,1%, apenas para validar a operacionalização do novo sistema.',
      mudancas: [
        'PIS e COFINS são extintos. Em seu lugar, entra a CBS em alíquota plena.',
        'IBS começa a ser cobrado em alíquota simbólica (0,1%) para teste do split payment.',
        'Empresas começam a usar créditos da CBS para abater valores devidos.',
        'Início do regime especial de cashback para famílias do CadÚnico.'
      ],
      contribuinte: 'Empresas precisam ter o ERP atualizado para apurar a CBS de forma plena. O IBS, por ser simbólico, não impacta significativamente o caixa.',
      docs: [
        { titulo: 'Manual de transição CBS', tipo: 'PDF', url: '#aba-publicacoes' },
        { titulo: 'FAQ Empresa em geral', tipo: 'Aba', url: '#aba-contribuinte' }
      ]
    },
    '2029': {
      ano: '2029 a 2032',
      status: 'Início da cobrança',
      statusColor: 'red',
      titulo: 'Transição financeira gradual',
      resumo: 'A alíquota do IBS sobe gradativamente ano a ano, enquanto ICMS e ISS são reduzidos na mesma proporção. É o período crítico em que os contribuintes operam sob os dois regimes simultaneamente.',
      mudancas: [
        'Em 2029: IBS sobe para 10% da alíquota de referência. ICMS e ISS caem 10%.',
        'Em 2030: 20% IBS / -20% ICMS-ISS.',
        'Em 2031: 30% IBS / -30% ICMS-ISS.',
        'Em 2032: 40% IBS / -40% ICMS-ISS.',
        'Convivência dos regimes (cumulativos vs não-cumulativo).'
      ],
      contribuinte: 'Período de maior complexidade operacional. Recomenda-se acompanhar de perto as orientações da Sefaz Salvador e capacitar continuamente a equipe contábil.',
      docs: [
        { titulo: 'Simulador de transição', tipo: 'Web', url: '#aba-tecnica' },
        { titulo: 'Calendário de obrigações 2029', tipo: 'PDF', url: '#aba-tecnica' }
      ]
    },
    '2032': {
      ano: '2032',
      status: 'Última fase de convivência',
      statusColor: 'orange',
      titulo: 'Convivência final dos regimes',
      resumo: 'Último ano em que o ICMS e o ISS coexistem com o IBS. As alíquotas dos tributos antigos chegam aos níveis residuais antes da extinção definitiva no ano seguinte.',
      mudancas: [
        'IBS atinge 40% da alíquota de referência.',
        'ICMS e ISS chegam ao patamar mínimo antes da extinção.',
        'Empresas finalizam adaptação de processos e sistemas.',
        'Encerramento do uso do simulador de transição.',
        'Fim do regime de incentivos fiscais municipais antigos (vinculados ao ISS).'
      ],
      contribuinte: 'Atenção redobrada à conciliação de créditos remanescentes. O contribuinte deve fechar pendências de ICMS e ISS antes da virada para 2033.',
      docs: [
        { titulo: 'Guia de encerramento ICMS/ISS', tipo: 'PDF', url: '#aba-publicacoes' },
        { titulo: 'Cartilha do contador 2032', tipo: 'PDF', url: '#aba-publicacoes' }
      ]
    },
    '2033': {
      ano: '2033',
      status: 'Vigência integral',
      statusColor: 'green',
      titulo: 'Extinção plena de ICMS e ISS',
      resumo: 'O ICMS e o ISS deixam de existir definitivamente. O IBS passa a vigorar integralmente como o tributo único sobre o consumo no nível estadual e municipal, junto da CBS no nível federal.',
      mudancas: [
        'Extinção definitiva do ICMS e do ISS.',
        'IBS atinge sua alíquota plena de referência.',
        'Distribuição de receita entre estados e municípios passa a ser regida pelo princípio do destino.',
        'Cashback para famílias do CadÚnico em pleno funcionamento.',
        'Encerramento da coexistência de regimes.'
      ],
      contribuinte: 'Sistema tributário simplificado e plenamente operante. As empresas trabalham sob o modelo dual (CBS + IBS), com não-cumulatividade plena.',
      docs: [
        { titulo: 'Manual definitivo do IBS', tipo: 'PDF', url: '#aba-publicacoes' },
        { titulo: 'Estudo do impacto pós-2033', tipo: 'PDF', url: '#aba-publicacoes' }
      ]
    }
  };

  const STATUS_BADGE = {
    yellow: { bg: 'bg-yellow-smed', text: 'text-blue-sefaz-2' },
    blue:   { bg: 'bg-blue-sefaz', text: 'text-white' },
    red:    { bg: 'bg-red-600', text: 'text-white' },
    orange: { bg: 'bg-orange-500', text: 'text-white' },
    green:  { bg: 'bg-emerald-600', text: 'text-white' }
  };

  function renderMarco(year) {
    const m = MARCOS[year];
    if (!m) return;
    const panel = document.getElementById('marco-detail');
    if (!panel) return;
    const badge = STATUS_BADGE[m.statusColor] || STATUS_BADGE.blue;

    const mudancasHtml = m.mudancas.map(c => `
      <li class="flex items-start gap-3 py-2">
        <span class="w-5 h-5 mt-0.5 rounded-full bg-blue-sefaz-3 text-blue-sefaz flex items-center justify-center shrink-0 text-[10px]"><i class="fa-solid fa-check"></i></span>
        <span class="text-sm text-gray-700 leading-relaxed">${c}</span>
      </li>`).join('');

    panel.innerHTML = `
      <div class="marco-fade">
        <div class="flex items-center gap-3 mb-3 flex-wrap">
          <span class="${badge.bg} ${badge.text} text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">${m.status}</span>
          <span class="text-2xs text-gray-500 uppercase tracking-wider font-semibold">Marco ${m.ano}</span>
        </div>
        <h3 class="text-xl lg:text-2xl font-extrabold text-blue-sefaz-2 mb-2 leading-tight">${m.titulo}</h3>
        <p class="text-gray-600 text-sm lg:text-base leading-relaxed mb-5">${m.resumo}</p>

        <h4 class="text-sm font-bold text-blue-sefaz uppercase tracking-wider mb-2"><i class="fa-solid fa-check-double mr-1"></i> O que muda</h4>
        <ul class="mb-5">${mudancasHtml}</ul>

        <div class="bg-blue-sefaz-3 border-l-4 border-blue-sefaz rounded-r-lg p-4">
          <div class="flex items-start gap-3">
            <i class="fa-solid fa-circle-info text-blue-sefaz mt-0.5"></i>
            <div>
              <div class="text-xs font-bold text-blue-sefaz uppercase tracking-wider mb-1">Para o contribuinte</div>
              <p class="text-sm text-gray-700 leading-relaxed">${m.contribuinte}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initTimelineMarcos() {
    const points = document.querySelectorAll('.timeline-point, .timeline-vert-btn');
    if (!points.length) return;

    const select = (year) => {
      document.querySelectorAll('.timeline-point, .timeline-vert-btn').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-marco') === year);
      });
      renderMarco(year);
    };

    points.forEach(p => {
      p.addEventListener('click', () => select(p.getAttribute('data-marco')));
    });

    renderMarco('2026');
  }

  /* ----------------- Sistema de Abas ----------------- */
  function initTabs() {
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (!tabLinks.length) return;

    tabLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('data-target');
        if (!target) return;

        tabLinks.forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.tab-link[data-target="' + target + '"]').forEach(l => l.classList.add('active'));

        tabPanes.forEach(p => p.classList.remove('active'));
        const pane = document.querySelector(target);
        if (pane) pane.classList.add('active');

        if (history.replaceState) {
          history.replaceState(null, '', target);
        }

        const tabsBar = document.getElementById('tabs-bar');
        if (tabsBar) {
          window.scrollTo({
            top: tabsBar.offsetTop - 8,
            behavior: 'smooth'
          });
        }
      });
    });

    if (window.location.hash) {
      const link = document.querySelector('.tab-link[data-target="' + window.location.hash + '"]');
      if (link) link.click();
    }
  }

  /* ----------------- FAQ por perfil ----------------- */
  function initFAQPerfis() {
    const buttons = document.querySelectorAll('.faq-perfil-btn');
    if (!buttons.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', function () {
        const perfil = this.getAttribute('data-perfil');
        buttons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        document.querySelectorAll('.faq-group').forEach(group => {
          group.style.display = 'none';
        });
        const targetGroup = document.querySelector('.faq-group[data-perfil="' + perfil + '"]');
        if (targetGroup) targetGroup.style.display = 'block';
      });
    });
  }

  /* ----------------- Contagem Regressiva (1º jan 2029) ----------------- */
  function initCountdown() {
    const elAnos  = document.getElementById('cd-anos');
    const elMeses = document.getElementById('cd-meses');
    const elDias  = document.getElementById('cd-dias');
    const elHoras = document.getElementById('cd-horas');
    if (!elAnos) return;

    function update() {
      const alvo = new Date('2029-01-01T00:00:00').getTime();
      const dif  = alvo - new Date().getTime();
      if (dif <= 0) {
        elAnos.textContent  = '0';
        elMeses.textContent = '0';
        elDias.textContent  = '0';
        elHoras.textContent = '0';
        return;
      }
      const anos  = Math.floor(dif / (1000 * 60 * 60 * 24 * 365.25));
      const dias  = Math.floor((dif % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
      const meses = Math.floor(dias / 30.44);
      const diasRest = Math.floor(dias - meses * 30.44);
      const horas = Math.floor((dif % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

      elAnos.textContent  = anos;
      elMeses.textContent = meses;
      elDias.textContent  = diasRest;
      elHoras.textContent = horas;
    }

    update();
    setInterval(update, 60 * 1000);
  }

  /* ----------------- Botão voltar ao topo ----------------- */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.remove('opacity-0', 'pointer-events-none');
        btn.classList.add('opacity-100');
      } else {
        btn.classList.add('opacity-0', 'pointer-events-none');
        btn.classList.remove('opacity-100');
      }
    });
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------- Smooth scroll ----------------- */
  function initSmoothAnchor() {
    document.querySelectorAll('a[href^="#"]:not(.tab-link)').forEach(a => {
      a.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#' || id.length < 2) return;
        const t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        window.scrollTo({ top: t.offsetTop - 8, behavior: 'smooth' });
      });
    });
  }
})();
