import './styles.css';

const profile = {
  name: '张友',
  handle: 'zhangyou.dev',
  title: 'Java 后端开发工程师',
  summary: '7 年 Java 后端开发经验，聚焦微服务、交易链路、AI/RAG 工程化与企业级系统落地。',
  location: '北京 / 远程',
  status: 'Java · Spring Cloud · AI/RAG',
  terminal: [
    { type: 'cmd', text: '$ whoami' },
    { type: 'output', html: '<span class="output">张友</span>' },
    { type: 'blank' },
    { type: 'cmd', text: '$ cat about.md' },
    { type: 'output', html: '<span class="output">北京化工大学 · 电子信息工程 · 本科</span>' },
    { type: 'output', html: '<span class="output">Java 后端 / 微服务 / 企业应用开发</span>' },
    { type: 'output', html: '<span class="output">Spring Cloud · MyBatis · MySQL · Redis · MQ</span>' },
    { type: 'output', html: '<span class="output">AI/RAG 客服与销售系统工程化经验</span>' },
    { type: 'blank' },
    { type: 'cmd', text: '$ echo "build reliable services"' },
    { type: 'entry' }
  ]
};

let readyEnabled = false;
let hasEntered = false;
const initialHash = window.location.hash;

const journeyGroups = [
  {
    title: '教育与技术背景',
    messages: [
      ['interviewer', '你的教育背景是什么？', '2013.09 - 2017.07'],
      ['me', '北京化工大学，电子信息工程本科，211 / 双一流。'],
      ['interviewer', '你的核心技术方向？', 'Core Stack'],
      ['me', 'Java 后端开发，主线是 Spring Boot、Spring Cloud、MyBatis、MySQL、Redis 和消息队列。'],
      ['interviewer', '现在最有代表性的能力？'],
      ['me', '做过企业级客服、销售、订单交易系统，也有 RAG 知识库、智能问答和 AI Agent 相关项目落地经验。']
    ]
  },
  {
    title: '工作经历',
    messages: [
      ['interviewer', '最近一段工作经历？', '2023.06 - 2025.08'],
      ['me', '上海伟仕佳杰科技有限公司，Java 开发，负责客服、销售及 AI/RAG 相关后端服务建设。'],
      ['interviewer', '之前的经历？', '2021.11 - 2023.02'],
      ['me', '大象端脑，Java 开发，参与后端业务系统、服务接口和数据链路开发。'],
      ['interviewer', '更早期呢？', '2018.10 - 2021.09'],
      ['me', '北京图特美软件有限公司，Java 开发，积累企业应用、接口服务和后端工程基础。']
    ]
  }
];

const beliefs = [
  '复杂业务先拆边界，再谈技术实现。',
  '稳定的交易链路，来自状态、幂等、补偿和观测能力。',
  'AI 工程化不是接一个模型，而是把知识、流程和系统稳定接起来。'
];

const skillGroups = [
  ['后端基础', ['Java', 'Spring Boot', 'MyBatis', 'Dubbo', '接口设计', '权限校验', '限流熔断']],
  ['微服务', ['Spring Cloud', 'Nacos', 'Seata', 'XXL-Job', 'ELK', 'Jenkins', 'Docker']],
  ['数据存储', ['MySQL', 'Redis', 'MinIO', '分库分表', '缓存设计', '事务一致性']],
  ['消息队列', ['RabbitMQ', 'Kafka', 'RocketMQ', '异步任务', '事件驱动']],
  ['AI / RAG', ['RAG', 'Embedding', 'Milvus', 'BM25', 'MCP', 'Dify', 'DeepSeek']],
  ['部署与云服务', ['Nginx', 'AWS ECS', 'CI/CD', '服务监控', '日志排查']]
];

const projects = [
  {
    mark: 'RAG',
    title: '佳杰智能客服系统',
    period: '2024.02 - 2025.08',
    tag: 'Spring Cloud / Nacos / MyBatis / MySQL / Redis / XXL-Job / Seata / ELK / Jenkins',
    desc: '面向企业客服场景的智能客服系统，负责后端业务建模、订单状态流转、接口链路和 AI 能力接入。',
    points: [
      '使用 State Machine 管理订单生命周期，覆盖创建、审批、支付、售后等关键状态。',
      '围绕客服会话、知识库和工单流转设计服务接口，支撑多业务线接入。',
      '通过事务控制、日志追踪和异常补偿提升链路可排查性与稳定性。'
    ]
  },
  {
    mark: 'AI',
    title: '佳杰 AI 销售一触云二期',
    period: '2024.06 - 2025.05',
    tag: 'Dify / Docker / Spring Boot / 通义千问 / DeepSeek / Redis / MySQL / MinIO / Nginx',
    desc: '企业销售智能化项目，建设 Chat、RAG、知识库和模型调用链路，支撑销售问答与资料检索。',
    points: [
      '设计 MCP/RAG 知识库流程，支持 PDF、DOCX、TXT、Markdown 等文档解析和入库。',
      '结合 BGE Embedding、Milvus 向量检索和 BM25 关键词召回提升问答命中率。',
      '实现知识库上传、删除、清空、租户隔离、Agent 问答上下文和文件预览等能力。'
    ]
  },
  {
    mark: 'WEB3',
    title: 'Nova-Market',
    period: '2025.10 - 2025.12',
    tag: 'Solana / Go / Rust / Anchor / MySQL / Redis / RocketMQ',
    desc: '交易市场项目，围绕订单交易、状态机和链上链下协同设计后端服务。',
    points: [
      '设计订单与交易状态流转，处理创建、确认、完成、取消等关键节点。',
      '使用 Redis 与 MQ 处理异步任务和链路削峰，降低交易流程耦合。',
      '围绕接口鉴权、幂等、补偿和日志排查提升交易链路可靠性。'
    ]
  }
];

const collections = [
  ['代码仓库', 'GitHub: NickYo0202', 'GH', 'https://github.com/NickYo0202'],
  ['技术文章', '博客或掘金主页待补充', 'DOC', ''],
  ['项目 Demo', '项目在线演示待补充', 'DEMO', ''],
  ['简历入口', '公开版简历 PDF 待补充', 'CV', '']
];

const contactItems = [
  ['电话', '182-5056-6168', 'tel:18250566168'],
  ['邮箱', '17888832761@163.com', 'mailto:17888832761@163.com'],
  ['GitHub', 'github.com/NickYo0202', 'https://github.com/NickYo0202']
];

function createChat(group) {
  const messages = group.messages
    .map(([role, text, tag]) => {
      const cls = role === 'me' ? 'chat chat-me' : 'chat chat-other';
      const name = role === 'me' ? profile.name : '访谈';
      const tagHtml = tag ? `<div class="chat-tag">${tag}</div>` : '';
      return `
        <div class="${cls}">
          <div class="chat-name">${name}</div>
          ${tagHtml}
          <div class="chat-message">${text}</div>
        </div>
      `;
    })
    .join('');

  return `
    <article class="journey-window fade-up">
      <div class="window-bar">
        <div class="window-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <p>${group.title}</p>
      </div>
      <div class="chat-area">${messages}</div>
    </article>
  `;
}

function createProject(project) {
  const points = project.points.map((point) => `<li>${point}</li>`).join('');

  return `
    <article class="project-card fade-up" data-tilt>
      <span class="project-mark">${project.mark}</span>
      <div>
        <p class="project-kicker">${project.tag}</p>
        <h3>${project.title}</h3>
        <p class="project-period">${project.period}</p>
        <p>${project.desc}</p>
        <ul class="project-points">${points}</ul>
      </div>
    </article>
  `;
}

function createSkillGroup([title, skills]) {
  return `
    <article class="skill-card fade-up">
      <h3>${title}</h3>
      <div class="skill-tags">
        ${skills.map((skill) => `<span>${skill}</span>`).join('')}
      </div>
    </article>
  `;
}

function createCollection([title, desc, code, href]) {
  const tag = href ? 'a' : 'article';
  const attrs = href ? `href="${href}" target="_blank" rel="noopener"` : '';

  return `
    <${tag} class="collection-card fade-up" ${attrs}>
      <span>${code}</span>
      <h3>${title}</h3>
      <p>${desc}</p>
    </${tag}>
  `;
}

function createContactItem([label, value, href]) {
  const content = `<span>${label}</span><strong>${value}</strong>`;

  if (!href) {
    return `<div>${content}</div>`;
  }

  return `<a href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${content}</a>`;
}

document.querySelector('#app').innerHTML = `
  <div class="cursor-glow" aria-hidden="true"></div>
  <header class="site-header">
    <a href="#top" class="brand">${profile.handle}</a>
    <nav aria-label="页面导航">
      <a href="#journey">经历</a>
      <a href="#skills">技能</a>
      <a href="#projects">项目</a>
      <a href="#contact">联系</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="terminal-window" aria-label="个人简介终端动画">
        <div class="terminal-header">
          <div class="terminal-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <p>${profile.handle} ~ %</p>
        </div>
        <div class="terminal-body" id="terminalBody"></div>
      </div>
      <div class="hero-copy">
        <p>${profile.location} · ${profile.status}</p>
        <h1 id="hero-title">${profile.name}</h1>
        <h2>${profile.title}</h2>
        <p>${profile.summary}</p>
      </div>
      <button class="scroll-hint" type="button" aria-label="进入后滚动到经历区"></button>
    </section>

    <section class="journey-section" id="journey" aria-labelledby="journey-title">
      <div class="section-inner">
        <p class="section-label">My Journey</p>
        <h2 id="journey-title">教育与工作经历</h2>
        <div class="journey-grid">
          ${journeyGroups.map(createChat).join('')}
        </div>
      </div>
    </section>

    <section class="belief-section" aria-label="我相信的事">
      ${beliefs.map((item, index) => `<p class="belief fade-up"><span>0${index + 1}</span>${item}</p>`).join('')}
    </section>

    <section class="skills-section" id="skills" aria-labelledby="skills-title">
      <div class="section-inner">
        <p class="section-label">Tech Stack</p>
        <h2 id="skills-title">后端与 AI 工程能力</h2>
        <div class="skill-grid">
          ${skillGroups.map(createSkillGroup).join('')}
        </div>
      </div>
    </section>

    <section class="projects-section" id="projects" aria-labelledby="projects-title">
      <div class="section-inner">
        <p class="section-label">Selected Work</p>
        <h2 id="projects-title">代表项目</h2>
        <div class="project-grid">
          ${projects.map(createProject).join('')}
        </div>
      </div>
    </section>

    <section class="collections-section" aria-labelledby="collections-title">
      <div class="section-inner">
        <p class="section-label">Collections</p>
        <h2 id="collections-title">公开材料整理区</h2>
        <div class="collection-track">
          ${collections.map(createCollection).join('')}
        </div>
      </div>
    </section>

    <section class="contact-section" id="contact" aria-labelledby="contact-title">
      <div class="contact-inner fade-up">
        <p class="section-label">Say Hi</p>
        <h2 id="contact-title">联系我</h2>
        <p>欢迎通过电话、邮箱或 GitHub 联系。页面仅保留求职沟通所需的公开信息。</p>
        <div class="contact-list">
          ${contactItems.map(createContactItem).join('')}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 ${profile.name} · Built with Vite</p>
  </footer>
`;

document.body.classList.add('is-locked');

function runTerminal() {
  const body = document.querySelector('#terminalBody');
  const lineEls = profile.terminal.map((line) => {
    const el = document.createElement('div');
    el.className = 'terminal-line';
    if (line.type === 'blank') {
      el.innerHTML = '&nbsp;';
    }
    body.appendChild(el);
    return { el, line };
  });

  const cursor = document.createElement('div');
  cursor.className = 'terminal-line visible';
  cursor.innerHTML = '<span class="terminal-cursor"></span>';
  cursor.style.opacity = '0';
  body.appendChild(cursor);

  let index = 0;
  const next = () => {
    if (index >= lineEls.length) {
      cursor.style.opacity = '1';
      return;
    }

    const { el, line } = lineEls[index];
    index += 1;
    el.classList.add('visible');

    if (line.type === 'blank') {
      window.setTimeout(next, 120);
      return;
    }

    if (line.type === 'cmd') {
      typeCommand(el, line.text, next);
      return;
    }

    if (line.type === 'entry') {
      el.innerHTML = '<span class="cmd">&gt; </span>';
      window.setTimeout(() => {
        renderReadyEntry(el);
        cursor.style.opacity = '1';
      }, 120);
      return;
    }

    el.innerHTML = '<span class="cmd">&gt; </span>';
    window.setTimeout(() => {
      el.innerHTML = `<span class="cmd">&gt; </span>${line.html}`;
      window.setTimeout(next, 180);
    }, 120);
  };

  window.setTimeout(next, 450);
}

function renderReadyEntry(el) {
  el.innerHTML = `
    <span class="cmd">&gt; </span>
    <button class="ready-entry" type="button" aria-label="进入完整个人主页">
      <span class="highlight">ready</span>
      <span class="ready-hint">click ready or press Enter</span>
    </button>
  `;

  readyEnabled = true;
  const readyButton = el.querySelector('.ready-entry');
  readyButton.addEventListener('click', enterSite);
  readyButton.focus({ preventScroll: true });
}

function enterSite() {
  if (!readyEnabled || hasEntered) return;

  hasEntered = true;
  document.body.classList.remove('is-locked');
  document.body.classList.add('is-entered');
  document.querySelector('.ready-entry')?.setAttribute('aria-disabled', 'true');

  const targetSelector = initialHash && document.querySelector(initialHash) ? initialHash : '#journey';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const target = document.querySelector(targetSelector);
      if (!target) return;

      const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

function setupEntryGate() {
  window.history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      enterSite();
    }
  });

  document.querySelector('.scroll-hint')?.addEventListener('click', enterSite);
}

function typeCommand(el, text, callback) {
  const command = text.replace('$ ', '');
  let i = 0;
  el.innerHTML = '<span class="cmd">$ </span><span class="cmd-text"></span>';
  const target = el.querySelector('.cmd-text');

  const step = () => {
    target.textContent = command.slice(0, i + 1);
    i += 1;
    if (i < command.length) {
      window.setTimeout(step, 28);
    } else {
      window.setTimeout(callback, 260);
    }
  };

  step();
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -48px 0px' }
  );

  document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
}

function setupCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  let mouseX = 0;
  let mouseY = 0;
  let glowX = 0;
  let glowY = 0;

  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  const animate = () => {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.transform = `translate(${glowX - 48}px, ${glowY - 48}px)`;
    requestAnimationFrame(animate);
  };

  animate();
}

function setupTilt() {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)';
    });
  });
}

setupEntryGate();
runTerminal();
setupReveal();
setupCursorGlow();
setupTilt();
