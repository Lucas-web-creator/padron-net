document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  const hasGSAP = typeof window.gsap !== 'undefined';
  if (hasGSAP && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================
  // IMAGENS DO .NET AGENTE POR TEMA / PORTFÓLIO + L.P SOCIAL
  // =========================================================
  const AGENT_IMAGES = {
    default: 'ImgAgente/agenteprincipal.png',
    ti: 'ImgAgente/agenteti.png',
    ia: 'ImgAgente/agenteai.png',
    adm: 'ImgAgente/agenteadm.png',
    identity: 'ImgAgente/agenteid.png',
    design: 'ImgAgente/agentedesign.png',
    cursos: 'ImgAgente/agentecurso.png',
    social: 'ImgAgente/agenteprincipal.png',
    visited: 'ImgAgente/agenteprincipal.png'
  };

  // =========================================================
  // CONFIGURAÇÃO DAS 6 DIVISÕES (IMAGENS NO LUGAR DOS VÍDEOS)
  // =========================================================
  const PORTFOLIOS = [
    {
      id: 'ti',
      short: 'TI',
      code: 'SYS.PN-01',
      index: '01 / 06',
      title: 'TI',
      tagline: 'TECNOLOGIA. DESENVOLVIMENTO. SISTEMAS.',
      colors: { light: '#67e8f9', base: '#0284c7', dark: '#041326' },
      description:
        'Desenvolvimento web full-stack, arquitetura de sistemas, bancos de dados relacionais e soluções digitais construídas com foco em performance e escalabilidade.',
      specs: [
        { icon: 'code-2', text: 'Desenvolvimento Web Full-Stack' },
        { icon: 'cpu', text: 'Arquitetura de Sistemas & APIs' },
        { icon: 'database', text: 'Banco de Dados Relacionais (SQL)' },
        { icon: 'git-merge', text: 'Integração de Sistemas & APIs' }
      ],
      imageSrc: 'DivisaoImagens/ALYZ.jpeg',
      link: '#social',
      keywords: ['ti', 'site', 'web', 'sistema', 'sistemas', 'codigo', 'código', 'programacao', 'programação', 'software', 'app', 'banco', 'dados', 'fullstack', 'api', 'backend', 'frontend'],
      agentDetailedReply:
        'Entendi perfeitamente. Se o seu foco envolve desenvolvimento de sites, sistemas web sob medida, APIs ou estruturação de bancos de dados, a Divisão TI concentra toda a minha engenharia de software voltada para performance, código limpo e escalabilidade. Posso abrir essa divisão agora para você conferir os detalhes técnicos.'
    },
    {
      id: 'ia',
      short: 'IA',
      code: 'SYS.PN-02',
      index: '02 / 06',
      title: 'IA',
      tagline: 'INTELIGÊNCIA ARTIFICIAL. AUTOMAÇÃO. FLUXOS.',
      colors: { light: '#fda4af', base: '#e11d48', dark: '#26040d' },
      description:
        'Aplicação estratégica de Inteligência Artificial, engenharia de prompts, agentes especializados e automação de fluxos operacionais.',
      specs: [
        { icon: 'bot', text: 'Agentes Especializados e Assistentes' },
        { icon: 'sparkles', text: 'Engenharia de Prompts & Contexto' },
        { icon: 'workflow', text: 'Automação de Processos Digitais' },
        { icon: 'bar-chart-2', text: 'Análise Preditiva e Dados' }
      ],
      imageSrc: 'DivisaoImagens/SYRZ.jpeg',
      link: '#social',
      keywords: ['ia', 'inteligencia', 'inteligência', 'artificial', 'automacao', 'automação', 'agente', 'bot', 'prompt', 'chatbot', 'modelo', 'fluxo'],
      agentDetailedReply:
        'Ótima escolha. Na Divisão IA eu reúno projetos e arquiteturas baseadas em agentes especializados, engenharia de contexto/prompts e automação inteligente de fluxos digitais para reduzir tarefas manuais e acelerar decisões. Clique abaixo para explorar como aplico IA na prática.'
    },
    {
      id: 'adm',
      short: 'ADM',
      code: 'SYS.PN-03',
      index: '03 / 06',
      title: 'ADM',
      tagline: 'ADMINISTRAÇÃO. ORGANIZAÇÃO. GESTÃO.',
      colors: { light: '#fde047', base: '#d97706', dark: '#241702' },
      description:
        'Diagnóstico organizacional, padronização de processos, análise estratégica e estruturação de operações digitais orientadas a resultados.',
      specs: [
        { icon: 'trending-up', text: 'Planejamento Estratégico & Diagnóstico' },
        { icon: 'clipboard-check', text: 'Padronização de Processos e Rotinas' },
        { icon: 'pie-chart', text: 'Indicadores, Custos e Precificação' },
        { icon: 'briefcase', text: 'Estruturação de Operações Digitais' }
      ],
      imageSrc: 'DivisaoImagens/LYNX.jpeg',
      link: '#social',
      keywords: ['adm', 'administracao', 'administração', 'gestao', 'gestão', 'negocio', 'negócio', 'empresa', 'processos', 'estrategia', 'estratégia', 'financeiro', 'precificacao', 'precificação', 'organizacao', 'organização'],
      agentDetailedReply:
        'Para estruturar rotinas, organizar processos operacionais, definir precificação ou melhorar a gestão estratégica de um projeto, a Divisão ADM é o caminho mais indicado. Ela conecta visão administrativa com eficiência digital para dar previsibilidade ao negócio.'
    },
    {
      id: 'identity',
      short: 'IDENTITY',
      code: 'SYS.PN-04',
      index: '04 / 06',
      title: 'IDENTITY CREATOR',
      tagline: 'IDENTIDADE VISUAL. MARCAS. CRIATIVIDADE.',
      colors: { light: '#6ee7b7', base: '#059669', dark: '#021f13' },
      description:
        'Criação de identidades visuais completas, logotipos vetoriais, sistemas cromáticos, brandboards e diretrizes de posicionamento de marca.',
      specs: [
        { icon: 'pen-tool', text: 'Logotipos, Símbolos e Vetorização' },
        { icon: 'palette', text: 'Sistemas Cromáticos & Tipografia' },
        { icon: 'book-open', text: 'Brandboards e Manuais de Marca' },
        { icon: 'compass', text: 'Posicionamento Visual Estratégico' }
      ],
      imageSrc: 'DivisaoImagens/YRAZ.jpeg',
      link: '#social',
      keywords: ['identidade', 'marca', 'logo', 'logotipo', 'visual', 'brand', 'branding', 'cores', 'paleta', 'identity', 'simbolo', 'símbolo', 'tipografia'],
      agentDetailedReply:
        'Construir uma presença forte começa pela identidade. Em Identity Creator, desenvolvo desde a concepção do logotipo e escolha tipográfica até paletas cromáticas e diretrizes completas de marca para que o projeto transmita profissionalismo e consistência.'
    },
    {
      id: 'design',
      short: 'DESIGN',
      code: 'SYS.PN-05',
      index: '05 / 06',
      title: 'DESIGN',
      tagline: 'UI/UX. WEB DESIGN. EXPERIÊNCIAS.',
      colors: { light: '#d8b4fe', base: '#7c3aed', dark: '#170629' },
      description:
        'Design de interfaces modernas, arquitetura de informação, sistemas visuais responsivos e microinterações com foco na experiência do usuário.',
      specs: [
        { icon: 'layout', text: 'UI Design & Interfaces Futuristas' },
        { icon: 'mouse-pointer-click', text: 'UX Research & Arquitetura de Fluxo' },
        { icon: 'smartphone', text: 'Design Responsivo Multiplataforma' },
        { icon: 'wand-2', text: 'Prototipagem & Design Systems' }
      ],
      imageSrc: 'DivisaoImagens/QUARK.jpeg',
      link: '#social',
      keywords: ['design', 'ui', 'ux', 'interface', 'layout', 'webdesign', 'web design', 'prototipo', 'protótipo', 'experiencia', 'experiência', 'tela', 'visual'],
      agentDetailedReply:
        'Se você busca direção estética, arquitetura de interface (UI) ou melhoria na jornada de navegação (UX), a Divisão Design reúne minhas soluções visuais responsivas, protótipos interativos e sistemas de design pensados para engajar o usuário.'
    },
    {
      id: 'cursos',
      short: 'CURSOS',
      code: 'SYS.PN-06',
      index: '06 / 06',
      title: 'CURSOS E INSTITUIÇÕES',
      tagline: 'CONHECIMENTO. EDUCAÇÃO. FORMAÇÃO.',
      colors: { light: '#f8fafc', base: '#94a3b8', dark: '#0f1217' },
      description:
        'Trajetória técnica e acadêmica reunindo formações em Desenvolvimento de Sistemas, Administração, Web Design, Programação e certificações complementares.',
      specs: [
        { icon: 'graduation-cap', text: 'Técnico em Desenvolvimento de Sistemas' },
        { icon: 'award', text: 'Técnico em Administração' },
        { icon: 'monitor', text: 'Formação em Web Design & Programação' },
        { icon: 'book-marked', text: 'Certificações em Tecnologia e Gestão' }
      ],
      imageSrc: 'DivisaoImagens/WYRZ.jpeg',
      link: '#social',
      keywords: ['curso', 'cursos', 'instituicao', 'instituição', 'instituicoes', 'formacao', 'formação', 'certificado', 'estudo', 'senac', 'tecnico', 'técnico', 'curriculo', 'currículo', 'habilidades'],
      agentDetailedReply:
        'Na divisão Cursos e Instituições você encontra a base técnica que sustenta todo o ecossistema Padrón .Net — incluindo minhas formações técnicas em Desenvolvimento de Sistemas, Administração, Web Design e especializações contínuas em tecnologia e dados.'
    }
  ];

  // =========================================================
  // 0. VÍDEO DE INTRODUÇÃO (10 SEGUNDOS + DISSOLUÇÃO SUAVE)
  // =========================================================
  const introLoader = document.getElementById('intro-loader');
  const introVideo = document.getElementById('intro-video');
  const introSkipBtn = document.getElementById('intro-skip-btn');

  let heroRevealed = false;
  let introFinished = false;
  let introFallbackTimer = null;

  function playHeroEntrance() {
    if (heroRevealed || !hasGSAP) return;
    heroRevealed = true;

    gsap.from(
      '.hero-manifesto, .hero-kicker, .hero-title-wrapper, .hero-pillars, .cta-cyber',
      {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out'
      }
    );
  }

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;

    if (introFallbackTimer) {
      window.clearTimeout(introFallbackTimer);
      introFallbackTimer = null;
    }

    document.documentElement.classList.remove('is-booting');
    playHeroEntrance();

    if (introLoader) {
      introLoader.classList.add('is-fading');
      window.setTimeout(() => {
        if (introVideo) {
          introVideo.pause();
          introVideo.removeAttribute('src');
          introVideo.load();
        }
        introLoader.classList.add('is-hidden');
      }, 950);
    }
  }

  if (introLoader && introVideo && !reducedMotion) {
    introFallbackTimer = window.setTimeout(finishIntro, 10000);

    introVideo.addEventListener('ended', finishIntro);
    introVideo.addEventListener('error', finishIntro);

    const playPromise = introVideo.play();

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        finishIntro();
      });
    }

    introSkipBtn?.addEventListener('click', finishIntro);
  } else {
    document.documentElement.classList.remove('is-booting');

    if (introLoader) {
      introLoader.classList.add('is-hidden');
    }

    playHeroEntrance();
  }

  // =========================================================
  // 1. CANVAS AMBIENTAL + PARTÍCULAS LOCAIS INTERATIVAS
  // =========================================================
  function createParticleLayer(canvas, density = 1) {
    if (!canvas) return;

    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let particles = [];

    const localPointer = {
      x: -1000,
      y: -1000,
      active: false
    };

    const palette = ['#00b4ff', '#8b5cf6', '#00e676', '#f5b700'];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(
        18,
        Math.min(64, Math.round(((width * height) / 20000) * density))
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.5 + 0.55,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2
      }));
    }

    function draw() {
      if (document.hidden) {
        frame = requestAnimationFrame(draw);
        return;
      }

      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.phase += 0.012;
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;

        const dx = particle.x - localPointer.x;
        const dy = particle.y - localPointer.y;
        const distance = Math.hypot(dx, dy);

        if (localPointer.active && distance < 125 && distance > 0) {
          const force = ((125 - distance) / 125) * 0.42;
          particle.x += (dx / distance) * force;
          particle.y += (dy / distance) * force;
        }

        const alpha = 0.28 + (Math.sin(particle.phase) + 1) * 0.2;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.globalAlpha = alpha;
        context.fill();
        context.globalAlpha = 1;

        if (index % 2 === 0) {
          for (
            let next = index + 1;
            next < Math.min(index + 7, particles.length);
            next++
          ) {
            const other = particles[next];
            const lineDistance = Math.hypot(
              particle.x - other.x,
              particle.y - other.y
            );

            if (lineDistance < 78) {
              context.beginPath();
              context.moveTo(particle.x, particle.y);
              context.lineTo(other.x, other.y);
              context.strokeStyle = particle.color;
              context.globalAlpha = (1 - lineDistance / 78) * 0.12;
              context.lineWidth = 0.65;
              context.stroke();
              context.globalAlpha = 1;
            }
          }
        }
      });

      frame = requestAnimationFrame(draw);
    }

    const host = canvas.parentElement;

    host?.addEventListener(
      'pointermove',
      (event) => {
        const rect = canvas.getBoundingClientRect();

        localPointer.x = event.clientX - rect.left;
        localPointer.y = event.clientY - rect.top;
        localPointer.active = true;

        host.style.setProperty('--pointer-x', `${localPointer.x}px`);
        host.style.setProperty('--pointer-y', `${localPointer.y}px`);
      },
      { passive: true }
    );

    host?.addEventListener('pointerleave', () => {
      localPointer.active = false;
      localPointer.x = -1000;
      localPointer.y = -1000;
    });

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(host || canvas);

    if (!reducedMotion) {
      frame = requestAnimationFrame(draw);
    } else {
      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.globalAlpha = 0.45;
        context.fill();
      });

      context.globalAlpha = 1;
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }

  const globalCanvas = document.getElementById('bg-canvas');

  if (globalCanvas) {
    createParticleLayer(globalCanvas, 0.5);
  }

  document.querySelectorAll('.section-particles').forEach((canvas) => {
    createParticleLayer(canvas, 0.85);
  });

  // =========================================================
  // 2. ANIMAÇÕES DE SCROLL (SCROLLTRIGGER)
  // =========================================================
  if (hasGSAP && window.ScrollTrigger) {
    gsap.from('.portfolio-panel .panel-info', {
      scrollTrigger: {
        trigger: '#portfolios',
        start: 'top 75%',
        once: true
      },
      y: 30,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out'
    });

    gsap.from('.reveal-social', {
      scrollTrigger: {
        trigger: '#social',
        start: 'top 78%',
        once: true
      },
      y: 30,
      opacity: 0,
      duration: 0.75,
      ease: 'power3.out'
    });
  }

  // =========================================================
  // 3. FAIXAS EDITORIAIS DINÂMICAS & TELEMETRIA DE 3 SETORES
  // =========================================================
  const editorialTopTag = document.getElementById('editorial-top-tag');
  const editorialRailLabel = document.getElementById('editorial-rail-label');
  const railProgress = document.getElementById('rail-progress');

  const navPills = document.querySelectorAll('.nav-pill');
  const sectorDots = document.querySelectorAll('.sector-dot');

  const pnAgent = document.getElementById('pn-agent');
  const agentModePill = document.getElementById('agent-mode-pill');
  const agentMessage = document.getElementById('agent-message');
  const agentCtaText = document.getElementById('agent-cta-text');
  const agentNextBtn = document.getElementById('agent-next-btn');

  let activeRecommendationId = null;

  let currentAgentAction = () => {
    document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });
  };

  const SECTION_CONTEXT = {
    inicio: {
      mode: 'MODO PORTAL',
      agentMsg:
        'Olá! Sou o .Net Agente, seu guia inteligente no Padrón .Net. Conte o que você precisa (ex: criar um site, identidade visual, automação com IA, gestão ou redes sociais) que eu analiso e te levo direto à divisão ideal:',
      ctaText: 'Explorar Portfólios',
      action: () => {
        document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });
      },
      progress: '33%'
    },
    portfolios: {
      mode: 'MODO DIVISÕES',
      agentMsg:
        'Você está no núcleo das 6 divisões do ecossistema. Passe o cursor sobre qualquer coluna para expandir os detalhes ou digite abaixo o tipo de solução que procura.',
      ctaText: 'Ir para l.p Social',
      action: () => {
        document.getElementById('social').scrollIntoView({ behavior: 'smooth' });
      },
      progress: '66%'
    },
    social: {
      mode: 'MODO SOCIAL',
      agentMsg:
        'Aqui está o hub l.p Social, onde centralizo repositórios, redes profissionais e canais de contato direto. Você também pode me pedir recomendações sobre qualquer uma das 6 áreas.',
      ctaText: 'Voltar ao Início',
      action: () => {
        document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' });
      },
      progress: '100%'
    }
  };

  if (hasGSAP && window.ScrollTrigger) {
    document.querySelectorAll('section[data-editorial]').forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => updateEditorialContext(sec),
        onEnterBack: () => updateEditorialContext(sec)
      });
    });
  }

  function updateEditorialContext(sec) {
    const id = sec.id;

    editorialTopTag.textContent = sec.dataset.editorial;
    editorialRailLabel.textContent = sec.dataset.rail;

    navPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.target === id);
    });

    sectorDots.forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.target === id);
    });

    const ctxData = SECTION_CONTEXT[id];

    if (ctxData) {
      railProgress.style.height = ctxData.progress;

      if (!activeRecommendationId) {
        agentModePill.textContent = ctxData.mode;
        agentMessage.textContent = ctxData.agentMsg;
        agentCtaText.textContent = ctxData.ctaText;
        currentAgentAction = ctxData.action;
      }
    }
  }

  // =========================================================
  // 4. EXPANSÃO PROPORCIONAL DOS 6 PAINÉIS + ATALHOS 1..6
  // =========================================================
  const panels = hasGSAP
    ? gsap.utils.toArray('.portfolio-panel')
    : Array.from(document.querySelectorAll('.portfolio-panel'));

  const panelsContainer = document.getElementById('panels-container');

  const isDesktop = () => window.innerWidth > 960;

  function expandPanel(activeIndex) {
    if (!isDesktop()) return;

    panelsContainer.classList.add('has-hover');

    panels.forEach((panel, idx) => {
      const isTarget = idx === activeIndex;
      panel.classList.toggle('is-active', isTarget);

      if (hasGSAP) {
        gsap.to(panel, {
          flexGrow: isTarget ? 2.65 : 0.68,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      } else {
        panel.style.flexGrow = isTarget ? '2.65' : '0.68';
      }
    });
  }

  function resetPanels() {
    if (!isDesktop()) return;

    panelsContainer.classList.remove('has-hover');

    panels.forEach((panel) => {
      panel.classList.remove('is-active');

      if (hasGSAP) {
        gsap.to(panel, {
          flexGrow: 1,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      } else {
        panel.style.flexGrow = '1';
      }
    });
  }

  panels.forEach((panel, idx) => {
    panel.addEventListener('mouseenter', () => expandPanel(idx));
    panel.addEventListener('focus', () => expandPanel(idx));
    panel.addEventListener('click', () => openPortfolioModal(idx));

    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPortfolioModal(idx);
      }
    });
  });

  panelsContainer.addEventListener('mouseleave', resetPanels);

  document.querySelectorAll('.hex-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index);

      document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => expandPanel(idx), 550);
    });
  });

  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement?.tagName;

    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

    const num = Number(e.key);

    if (num >= 1 && num <= PORTFOLIOS.length) {
      openPortfolioModal(num - 1);
    }
  });

  // =========================================================
  // 5. .NET AGENTE CAMALEÔNICO (INICIA OFF + IMAGENS POR PORTFÓLIO)
  // =========================================================
  const toggleAgentHud = document.getElementById('toggle-agent-hud');
  const agentHudLabel = document.getElementById('agent-hud-label');
  const agentMinimize = document.getElementById('agent-minimize');
  const agentDisable = document.getElementById('agent-disable');
  const agentAvatar = document.querySelector('.agent-avatar');
  const agentAvatarImg = document.getElementById('agent-avatar-img');
  const agentBadgeImg = document.getElementById('agent-badge-img');
  const hudAgentIcon = document.querySelector('.hud-agent-icon');
  const agentForm = document.getElementById('agent-form');
  const agentInput = document.getElementById('agent-input');
  const agentRecommendation = document.getElementById('agent-recommendation');
  const recTag = document.getElementById('rec-tag');
  const recTitle = document.getElementById('rec-title');
  const agentStatusText = document.getElementById('agent-status-text');

  // Inicia desligado por padrão até o usuário ativar no botão superior
  let agentEnabled = false;

  function applyAgentTheme(themeId, statusLabel = 'ATIVO') {
    pnAgent.dataset.agentTheme = themeId;

    const imgSrc = AGENT_IMAGES[themeId] || AGENT_IMAGES.default;

    if (agentAvatarImg) agentAvatarImg.src = imgSrc;
    if (agentBadgeImg) agentBadgeImg.src = imgSrc;
    if (hudAgentIcon) hudAgentIcon.src = imgSrc;

    if (agentStatusText) {
      agentStatusText.textContent = statusLabel;
    }

    if (hasGSAP && !reducedMotion) {
      gsap.fromTo(
        '.agent-avatar, .agent-box',
        { scale: 0.96 },
        { scale: 1, duration: 0.35, ease: 'back.out(1.6)', overwrite: 'auto' }
      );
    }
  }

  function transitionAgentAfterVisit(portfolioTitle) {
    activeRecommendationId = null;

    applyAgentTheme('visited', 'CONCLUÍDO');

    agentModePill.textContent = 'ROTA CONCLUÍDA';
    recTag.textContent = 'PORTFÓLIO ACESSADO';
    recTitle.textContent = `${portfolioTitle} // CONCLUÍDO`;

    agentMessage.textContent = `Você concluiu a visualização de ${portfolioTitle}. Caso queira comparar outra especialidade — como TI, IA, ADM, Identity Creator ou Design — basta me dizer o que precisa.`;

    agentCtaText.textContent = 'Explorar Outras Divisões';

    currentAgentAction = () => {
      applyAgentTheme('default', 'ATIVO');
      agentRecommendation.hidden = true;

      document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });
    };
  }

  function setAgentState(enabled) {
    agentEnabled = enabled;

    pnAgent.classList.toggle('is-disabled', !enabled);
    toggleAgentHud.classList.toggle('off', !enabled);

    agentHudLabel.textContent = enabled ? '.NET AGENTE ON' : '.NET AGENTE OFF';

    if (enabled) {
      pnAgent.classList.remove('is-minimized');
    }
  }

  // Garante o estado OFF imediato ao carregar a página
  setAgentState(false);

  toggleAgentHud.addEventListener('click', () => setAgentState(!agentEnabled));
  agentDisable.addEventListener('click', () => setAgentState(false));
  agentMinimize.addEventListener('click', () => pnAgent.classList.add('is-minimized'));
  agentAvatar.addEventListener('click', () => pnAgent.classList.remove('is-minimized'));

  function analyzeUserIntent(rawQuery) {
    const query = rawQuery.trim().toLowerCase();

    if (!query) return;

    // 1. Saudações e perguntas gerais sobre quem é / como funciona o portal
    const greetingWords = [
      'oi',
      'ola',
      'olá',
      'bom dia',
      'boa tarde',
      'boa noite',
      'eai',
      'e aí',
      'tudo bem',
      'quem e voce',
      'quem é você',
      'ajuda',
      'o que voce faz',
      'o que você faz'
    ];

    if (
      greetingWords.some(
        (w) =>
          query === w ||
          query.startsWith(w + ' ') ||
          query.includes('quem é você') ||
          query.includes('o que você faz')
      )
    ) {
      activeRecommendationId = null;

      applyAgentTheme('default', 'ONLINE');
      agentRecommendation.hidden = false;

      agentModePill.textContent = 'ASSISTENTE PADRÓN';
      recTag.textContent = 'VISÃO GERAL DO ECOSSISTEMA';
      recTitle.textContent = '6 Divisões + Hub l.p Social';

      agentMessage.textContent =
        'Olá! Eu sou o .Net Agente, assistente de navegação do Padrón .Net. Posso analisar o seu objetivo e indicar a divisão exata entre TI, IA, ADM, Identity Creator, Design ou Formação. Me diga qual projeto ou ideia você quer tirar do papel!';

      agentCtaText.textContent = 'Ver Todas as Divisões';

      currentAgentAction = () => {
        document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });
      };

      return;
    }

    // 2. Canais sociais e contato
    const socialWords = [
      'rede',
      'redes',
      'social',
      'github',
      'linkedin',
      'behance',
      'instagram',
      'youtube',
      'contato',
      'lp',
      'falar',
      'whatsapp',
      'email'
    ];

    if (socialWords.some((w) => query.includes(w))) {
      activeRecommendationId = 'social';

      applyAgentTheme('social', 'SETOR SOCIAL');
      agentRecommendation.hidden = false;

      agentModePill.textContent = 'MODO SOCIAL';
      recTag.textContent = 'SETOR RECOMENDADO';
      recTitle.textContent = '03 // l.p Social';

      agentMessage.textContent =
        'Para acompanhar atualizações em tempo real, acessar repositórios de código no GitHub, ver publicações profissionais ou entrar em contato direto, tudo está centralizado no hub l.p Social.';

      agentCtaText.textContent = 'Ir para l.p Social';

      currentAgentAction = () => {
        document.getElementById('social').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => transitionAgentAfterVisit('l.p Social'), 700);
      };

      return;
    }

    // 3. Pontuação por palavras-chave nas 6 divisões (suporta combinações)
    const scored = PORTFOLIOS.map((item, idx) => {
      let score = 0;

      item.keywords.forEach((kw) => {
        if (query.includes(kw)) score += 2;
      });

      return { item, idx, score };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    const second = scored[1];

    const chosen = best.item;
    const bestIndex = best.idx;
    const maxScore = best.score;

    activeRecommendationId = chosen.id;

    applyAgentTheme(chosen.id, `MODO ${chosen.short}`);

    agentRecommendation.hidden = false;

    agentModePill.textContent = `MODO ${chosen.short}`;
    recTag.textContent =
      maxScore > 0
        ? 'ANÁLISE DE INTENÇÃO // MELHOR MATCH'
        : 'SUGESTÃO ESTRATÉGICA';

    recTitle.textContent = `${chosen.index} — ${chosen.title}`;

    if (maxScore > 0 && second && second.score > 0) {
      agentMessage.textContent = `${chosen.agentDetailedReply} Como seu pedido também toca em ${second.item.title}, você pode começar por ${chosen.title} e complementar com ${second.item.title} logo em seguida.`;
    } else if (maxScore > 0) {
      agentMessage.textContent = chosen.agentDetailedReply;
    } else {
      agentMessage.textContent = `Analisei sua mensagem ("${rawQuery.trim()}"). Como ponto de partida versátil no ecossistema Padrón .Net, recomendo começar pela divisão ${chosen.title} (${chosen.tagline.toLowerCase()}) e, se quiser, me detalhar um pouco mais o seu objetivo.`;
    }

    agentCtaText.textContent = `Acessar ${chosen.title}`;

    currentAgentAction = () => {
      document.getElementById('portfolios').scrollIntoView({ behavior: 'smooth' });

      setTimeout(() => expandPanel(bestIndex), 420);

      setTimeout(() => {
        openPortfolioModal(bestIndex);
        transitionAgentAfterVisit(chosen.title);
      }, 820);
    };
  }

  agentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    analyzeUserIntent(agentInput.value);
    agentInput.value = '';
  });

  document.querySelectorAll('.agent-chip').forEach((chip) => {
    chip.addEventListener('click', () => analyzeUserIntent(chip.dataset.query));
  });

  agentNextBtn.addEventListener('click', () => {
    if (typeof currentAgentAction === 'function') {
      currentAgentAction();
    }
  });

  // =========================================================
  // 6. MODAL DE APRESENTAÇÃO INDIVIDUAL (COM IMAGEM)
  // =========================================================
  const modal = document.getElementById('portfolio-modal');
  const modalShell = document.getElementById('modal-shell');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalActionLink = document.getElementById('modal-action-link');
  const modalMediaContainer = document.getElementById('modal-media-container');
  const modalMediaCode = document.getElementById('modal-media-code');
  const modalIndex = document.getElementById('modal-index');
  const modalSectorPill = document.getElementById('modal-sector-pill');
  const modalTitle = document.getElementById('modal-title');
  const modalTagline = document.getElementById('modal-tagline');
  const modalDescription = document.getElementById('modal-description');
  const modalSpecs = document.getElementById('modal-specs');

  let currentOpenPortfolio = null;

  function createPortfolioImage(data) {
    const img = document.createElement('img');

    img.className = 'portfolio-modal-image';
    img.src = data.imageSrc;
    img.alt = `${data.title} — ${data.code}`;
    img.loading = 'eager';
    img.decoding = 'async';

    img.addEventListener('error', () => {
      console.error(
        `[Padrón .Net] Erro ao carregar a imagem da divisão ${data.title}.`,
        { source: data.imageSrc }
      );
      if (modalMediaContainer) {
        modalMediaContainer.replaceChildren(createPortfolioFallback(data));
        if (window.lucide) {
          lucide.createIcons();
        }
      }
    });

    return img;
  }

  function createPortfolioFallback(data) {
    const fallback = document.createElement('div');

    fallback.className = 'portfolio-modal-media-fallback';

    fallback.style.cssText = `
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      text-align: center;
      background: radial-gradient(
        circle at 50% 45%,
        ${data.colors.base}44 0%,
        #020408 78%
      );
    `;

    fallback.innerHTML = `
      <div style="
        width: 88px;
        height: 88px;
        border-radius: 50%;
        border: 2px solid ${data.colors.light};
        display: flex;
        align-items: center;
        justify-content: center;
        color: ${data.colors.light};
        box-shadow: 0 0 36px ${data.colors.base}88;
        margin-bottom: 1.25rem;
      ">
        <i data-lucide="image" style="width:36px;height:36px;"></i>
      </div>

      <span style="
        font-family: var(--font-display);
        font-weight: 700;
        font-style: italic;
        font-size: 1.55rem;
        color: #fff;
        margin-bottom: 0.35rem;
      ">
        ${data.title}
      </span>

      <span style="
        font-family: var(--font-mono);
        font-size: 0.72rem;
        letter-spacing: 0.16em;
        color: ${data.colors.light};
      ">
        ${data.code} // IMAGE SLOT
      </span>
    `;

    return fallback;
  }

  function openPortfolioModal(index) {
    const data = PORTFOLIOS[index];

    if (!data || !modal || !modalShell || !modalMediaContainer) {
      console.error('[Padrón .Net] Não foi possível abrir o modal.', {
        index,
        portfolio: data
      });

      return;
    }

    currentOpenPortfolio = data;

    modalShell.style.setProperty('--m-light', data.colors.light);
    modalShell.style.setProperty('--m-base', data.colors.base);
    modalShell.style.setProperty('--m-dark', data.colors.dark);

    modalMediaCode.textContent = data.code;
    modalIndex.textContent = data.index;
    modalSectorPill.textContent = `DIVISÃO ${data.short}`;
    modalTitle.textContent = data.title;
    modalTagline.textContent = data.tagline;
    modalDescription.textContent = data.description;

    modalActionLink.setAttribute('href', data.link || '#social');

    modalSpecs.innerHTML = data.specs
      .map(
        (item) => `
          <li>
            <i data-lucide="${item.icon}"></i>
            <span>${item.text}</span>
          </li>
        `
      )
      .join('');

    if (data.imageSrc) {
      modalMediaContainer.replaceChildren(createPortfolioImage(data));
    } else {
      modalMediaContainer.replaceChildren(createPortfolioFallback(data));
    }

    if (window.lucide) {
      lucide.createIcons();
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (hasGSAP && !reducedMotion) {
      gsap.fromTo(
        modalShell,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out'
        }
      );
    }
  }

  function closePortfolioModal() {
    if (!modal || !modal.classList.contains('is-open')) {
      return;
    }

    const portfolioBeingClosed = currentOpenPortfolio;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    modalMediaContainer.replaceChildren();

    if (
      portfolioBeingClosed &&
      activeRecommendationId === portfolioBeingClosed.id
    ) {
      transitionAgentAfterVisit(portfolioBeingClosed.title);
    }

    currentOpenPortfolio = null;
  }

  modalCloseBtn.addEventListener('click', closePortfolioModal);
  modalActionLink.addEventListener('click', closePortfolioModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closePortfolioModal();
    }
  });

  // =========================================================
  // 7. TRÊS FAIXAS DE GAMES INTERATIVAS (RUNNER / ARENA / PORTAL)
  // =========================================================
  document.querySelectorAll('.arcade-marquee').forEach((marquee) => {
    const arcadeTrack = marquee.querySelector('.arcade-track');
    const arcadeGroup = arcadeTrack?.querySelector('.arcade-group');
    const arcadeToggle = marquee.querySelector('.arcade-toggle');
    const arcadeWindow = marquee.querySelector('.arcade-window');
    const scoreDisplay = marquee.querySelector('.score-val');

    if (!arcadeTrack || !arcadeGroup || !arcadeToggle) return;

    const duplicate = arcadeGroup.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    arcadeTrack.appendChild(duplicate);

    let score = 0;
    let arcadePaused = reducedMotion;

    const addPoints = (pts, targetEl) => {
      score += pts;

      if (scoreDisplay) {
        scoreDisplay.textContent = String(score).padStart(4, '0');
      }

      if (targetEl) {
        targetEl.classList.remove('is-hit');
        void targetEl.offsetWidth;
        targetEl.classList.add('is-hit');
      }
    };

    marquee.addEventListener('click', (event) => {
      const node = event.target.closest('.game-interactive-node');

      if (!node) return;

      const pts = Number(node.dataset.points || 100);
      addPoints(pts, node);
    });

    const renderArcadeState = () => {
      arcadeTrack.style.animationPlayState = arcadePaused ? 'paused' : 'running';

      arcadeToggle.setAttribute('aria-pressed', String(arcadePaused));

      arcadeToggle.innerHTML = arcadePaused
        ? '<i data-lucide="play"></i>'
        : '<i data-lucide="pause"></i>';

      if (window.lucide) {
        lucide.createIcons();
      }
    };

    arcadeToggle.addEventListener('click', () => {
      if (reducedMotion) return;

      arcadePaused = !arcadePaused;
      renderArcadeState();
    });

    arcadeWindow?.addEventListener('pointerenter', () => {
      if (!reducedMotion && !arcadePaused) {
        arcadeTrack.style.animationDuration = '14s';
      }
    });

    arcadeWindow?.addEventListener('pointerleave', () => {
      if (!reducedMotion && !arcadePaused) {
        arcadeTrack.style.animationDuration = '24s';
      }
    });

    if (reducedMotion) {
      arcadeToggle.disabled = true;
    }

    renderArcadeState();
  });

  // =========================================================
  // 8. MICROINTERAÇÕES — FEEDBACK VISUAL
  // =========================================================
  const interactiveTargets = document.querySelectorAll(
    '.nav-pill, .hex-item, .portfolio-panel, .panel-cta, .cta-cyber, .social-hub-cta, .hud-btn, .agent-chip, .agent-cta'
  );

  interactiveTargets.forEach((element) => {
    element.addEventListener(
      'pointermove',
      (event) => {
        const rect = element.getBoundingClientRect();

        element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        element.style.setProperty('--my', `${event.clientY - rect.top}px`);
      },
      { passive: true }
    );

    element.addEventListener('pointerenter', () => {
      if (!reducedMotion && hasGSAP) {
        gsap.to(element, {
          y: -2,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }
    });

    element.addEventListener('pointerleave', () => {
      if (!reducedMotion && hasGSAP) {
        gsap.to(element, {
          y: 0,
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }
    });
  });

  // =========================================================
  // 9. RECÁLCULO RESPONSIVO DO SCROLLTRIGGER
  // =========================================================
  let resizeTimer;

  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);

      resizeTimer = window.setTimeout(() => {
        if (window.ScrollTrigger) {
          ScrollTrigger.refresh();
        }
      }, 180);
    },
    { passive: true }
  );
});
