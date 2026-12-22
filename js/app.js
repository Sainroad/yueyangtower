(function () {
  'use strict';

  const qs = (selector, root = document) => root.querySelector(selector);
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------ 数据 ------------------------------ */
  const historyData = [
    {
      year: '215',
      era: '东汉 · 建安二十年',
      title: '肇始 · 阅军楼',
      desc: '东吴大将鲁肃在洞庭湖与长江交汇处筑巴丘城，于西门城楼操练水军，是为阅军楼，岳阳楼之前身。'
    },
    {
      year: '716',
      era: '唐 · 开元四年',
      title: '定名 · 岳阳楼',
      desc: '中书令张说谪守岳州，扩建城楼。此后“岳阳楼”之名渐显，文人登临题咏渐盛。'
    },
    {
      year: '1045—1046',
      era: '北宋 · 庆历五年至六年',
      title: '名篇 · 岳阳楼记',
      desc: '滕子京重修岳阳楼，范仲淹应约作《岳阳楼记》。“先天下之忧而忧，后天下之乐而乐”自此成为楼的精神底色。'
    },
    {
      year: '1880',
      era: '清 · 光绪六年',
      title: '重修 · 留存形制',
      desc: '岳州知府张德容主持重修。现存主楼基本沿袭此次重修的三层盔顶形制，古楼风貌得以延续。'
    },
    {
      year: '1984',
      era: '当代 · 落架大修',
      title: '大修 · 整旧如旧',
      desc: '按“整旧如旧”原则落架大修，保留纯木榫卯结构与清代建筑风貌，让古楼真正“活”在当下。'
    },
    {
      year: '1988 · 2011',
      era: '当代 · 国保与 5A',
      title: '国保 · 五 A',
      desc: '1988 年列为全国重点文物保护单位；2011 年，岳阳楼—君山岛景区晋升国家 5A 级旅游景区。'
    }
  ];

  const archData = [
    {
      key: 'roof',
      num: '01',
      label: '盔顶',
      title: '盔顶',
      en: 'HELMET ROOF',
      desc: '主楼顶层采用大型盔顶，曲线流畅，形如将军头盔。它是岳阳楼最具辨识度的轮廓，也是国内罕见的大型盔顶式建筑。',
      facts: ['三层飞檐逐层收分，顶层以盔顶收束', '曲线柔和，兼具南方楼阁的轻盈与庄重', '江南三大名楼中独树一帜的屋顶形制']
    },
    {
      key: 'eave',
      num: '02',
      label: '飞檐',
      title: '飞檐',
      en: 'UPTURNED EAVES',
      desc: '三层飞檐层层出挑，檐角高翘，如鸟斯革，如翚斯飞。檐下光影随日色移动，让厚重的木构显得轻盈而有呼吸。',
      facts: ['三层三檐，檐角起翘舒展', '出檐深远，既遮阳避雨，也形成层叠轮廓', '檐角与脊饰相互呼应，远望如楼阁欲飞']
    },
    {
      key: 'dougong',
      num: '03',
      label: '如意斗拱',
      title: '如意斗拱',
      en: 'DOUGONG BRACKETS',
      desc: '檐下斗拱层层叠合，承托出檐，把屋顶的重量逐级传递到柱梁。它既是结构构件，也是楼阁最精美的装饰之一。',
      facts: ['斗拱叠合精美，承托深远出檐', '结构受力与装饰造型合而为一', '抬头细看，可见木构层层咬合的秩序']
    },
    {
      key: 'column',
      num: '04',
      label: '楠木金柱',
      title: '楠木金柱',
      en: 'NANMU COLUMNS',
      desc: '全楼由四根直径约 46 厘米的楠木金柱、十二根廊柱与二十四根檐柱支撑。柱上架梁，梁上立柱，形成稳固的木构骨架。',
      facts: ['四根楠木金柱贯通全楼', '柱上架梁、梁上立柱，层层传力', '二楼设明廊环绕，可凭栏远眺洞庭']
    },
    {
      key: 'joint',
      num: '05',
      label: '纯木榫卯',
      title: '纯木榫卯',
      en: 'MORTISE & TENON',
      desc: '楼身采用纯木结构，以插榫法连接各构件。木与木相互咬合，不依赖铁钉，却能在地震与风雨中保有韧性。',
      facts: ['全部采用插榫法构造', '抬梁式与穿斗式构架相结合', '木构可拆可修，为落架大修留下可能']
    }
  ];

  const poems = [
    {
      dynasty: '唐',
      author: '杜甫',
      title: '登岳阳楼',
      foot: '唐 · 杜甫《登岳阳楼》',
      lines: ['昔闻洞庭水', '今上岳阳楼', '吴楚东南坼', '乾坤日夜浮', '亲朋无一字', '老病有孤舟', '戎马关山北', '凭轩涕泗流'],
      key: [2, 3],
      caption: '楼中墨迹 · 千年文脉',
      note: '大历三年（768 年），杜甫漂泊至岳阳，登楼远望。<strong>“吴楚东南坼，乾坤日夜浮”</strong>写尽洞庭湖的浩瀚，也映照出诗人老病孤舟、心系家国的复杂心境。'
    },
    {
      dynasty: '唐',
      author: '孟浩然',
      title: '望洞庭湖赠张丞相',
      foot: '唐 · 孟浩然《望洞庭湖赠张丞相》',
      lines: ['八月湖水平', '涵虚混太清', '气蒸云梦泽', '波撼岳阳城', '欲济无舟楫', '端居耻圣明', '坐观垂钓者', '徒有羡鱼情'],
      key: [2, 3],
      caption: '楼中墨迹 · 千年文脉',
      note: '这是一首写给张丞相的干谒诗。前四句写洞庭湖的浩渺与气势，<strong>“气蒸云梦泽，波撼岳阳城”</strong>成为千古名句；后四句委婉表达希望得到引荐的心意。'
    },
    {
      dynasty: '宋',
      author: '范仲淹',
      title: '岳阳楼记',
      foot: '北宋 · 范仲淹《岳阳楼记》节选',
      lines: ['予观夫巴陵胜状', '在洞庭一湖', '衔远山吞长江', '浩浩汤汤横无际涯', '朝晖夕阴气象万千', '此则岳阳楼之大观也', '先天下之忧而忧', '后天下之乐而乐'],
      key: [6, 7],
      caption: '二楼《岳阳楼记》雕屏 · 清 · 张照书',
      note: '庆历六年（1046 年），范仲淹应滕子京之请作《岳阳楼记》。文章从洞庭气象写到迁客骚人，最终落在<strong>“先天下之忧而忧，后天下之乐而乐”</strong>，把一座楼写成了中国人的精神坐标。'
    },
    {
      dynasty: '唐',
      author: '李白',
      title: '与夏十二登岳阳楼',
      foot: '唐 · 李白《与夏十二登岳阳楼》',
      lines: ['楼观岳阳尽', '川迥洞庭开', '雁引愁心去', '山衔好月来', '云间连下榻', '天上接行杯', '醉后凉风起', '吹人舞袖回'],
      key: [2, 3],
      caption: '楼中墨迹 · 千年文脉',
      note: '乾元二年（759 年），李白流放夜郎途中遇赦，与友人夏十二登岳阳楼。全诗想象奇崛，<strong>“雁引愁心去，山衔好月来”</strong>把愁绪与月色都写成了可以托付给天空的友人。'
    }
  ];

  const stops = {
    entrance: {
      name: '巴陵胜状入口', x: 12, y: 82, align: 'top', time: '10 分钟',
      img: 'assets/images/entrance.jpg', alt: '岳阳楼景区“巴陵胜状”入口',
      desc: '从“巴陵胜状”牌坊入园，回望汴河街，古城气息扑面而来。',
      tip: '清晨入园人少，光线也柔和。'
    },
    zhanyue: {
      name: '瞻岳门', x: 26, y: 66, align: 'top', time: '15 分钟',
      img: 'assets/images/zhanyue-gate.jpg', alt: '岳阳楼景区瞻岳门城楼',
      desc: '古城西门，门额“瞻岳”点明登楼望岳之意，是进入景区的第一道历史门槛。',
      tip: '城门前广场适合拍全景。'
    },
    wuchao: {
      name: '五朝楼观', x: 40, y: 54, align: 'right', time: '20 分钟',
      img: 'assets/images/tower-side.jpg', alt: '岳阳楼景区楼阁一角',
      desc: '以青铜微缩模型再现唐、宋、元、明、清五代岳阳楼形制，一眼看尽千年变迁。',
      tip: '先看历史沿革，再来对照五代模型。'
    },
    shuanggong: {
      name: '双公祠', x: 54, y: 64, align: 'right', time: '20 分钟',
      img: 'assets/images/tower-side.jpg', alt: '岳阳楼景区一角',
      desc: '纪念滕子京与范仲淹的祠堂，讲述“重修一楼、文传千古”的佳话。',
      tip: '留意祠内与《岳阳楼记》相关的展陈。'
    },
    tower: {
      name: '岳阳楼主楼', x: 62, y: 40, align: 'right', time: '40 分钟',
      img: 'assets/images/hero-tower.jpg', alt: '岳阳楼主楼正面',
      desc: '三层四柱、飞檐盔顶，全楼纯木榫卯。登二楼看《岳阳楼记》雕屏，登三楼凭栏望洞庭。',
      tip: '主楼人流较多，建议先登楼再慢看。'
    },
    sanzui: {
      name: '三醉亭', x: 74, y: 44, align: 'right', time: '10 分钟',
      img: 'assets/images/tower-side.jpg', alt: '岳阳楼主楼旁的绿瓦辅亭',
      desc: '主楼北侧，因吕洞宾三醉岳阳楼的传说得名，二层二檐，碧瓦红柱。',
      tip: '与主楼同框，是经典机位。'
    },
    xianmei: {
      name: '仙梅亭', x: 82, y: 56, align: 'left', time: '10 分钟',
      img: 'assets/images/tower-side.jpg', alt: '岳阳楼景区亭台',
      desc: '主楼南侧，六角二层三檐，碧瓦如荷，因仙梅传说得名。',
      tip: '亭小景精，适合歇脚。'
    },
    huaifu: {
      name: '怀甫亭', x: 88, y: 68, align: 'left', time: '15 分钟',
      img: 'assets/images/tower-side.jpg', alt: '岳阳楼景区一角',
      desc: '为纪念杜甫而建，亭名取“怀甫”，临湖而立，可遥想“凭轩涕泗流”。',
      tip: '在亭中看湖，体会杜诗意境。'
    },
    lake: {
      name: '洞庭湖岸', x: 66, y: 84, align: 'top', time: '20 分钟',
      img: 'assets/images/ancient-1804.jpg', alt: '古图中的岳阳楼与洞庭湖',
      desc: '沿湖岸慢行，看“浩浩汤汤，横无际涯”的洞庭气象；傍晚可等一场湖上落日。',
      tip: '湖风较大，注意保暖与防晒。'
    }
  };

  const routeModes = [
    { id: 'essence', name: '精华速览', short: '90 分钟', time: '约 90 分钟', distance: '约 1.2 公里', stops: ['entrance', 'wuchao', 'tower', 'lake'] },
    { id: 'culture', name: '文化深度', short: '150 分钟', time: '约 150 分钟', distance: '约 1.8 公里', stops: ['entrance', 'zhanyue', 'wuchao', 'shuanggong', 'tower', 'sanzui', 'xianmei', 'huaifu'] },
    { id: 'family', name: '亲子慢游', short: '120 分钟', time: '约 120 分钟', distance: '约 1.4 公里', stops: ['entrance', 'zhanyue', 'wuchao', 'tower', 'xianmei', 'lake'] }
  ];

  const quizData = [
    {
      cat: '历史',
      q: '岳阳楼的前身是什么？',
      options: ['张说的南楼', '鲁肃的阅军楼', '滕子京的岳阳书院', '范仲淹的岳阳楼'],
      answer: 1,
      explain: '东汉建安二十年（215 年），东吴大将鲁肃在巴丘城西门建阅军楼，操练水军，这便是岳阳楼的前身。'
    },
    {
      cat: '诗文',
      q: '“先天下之忧而忧，后天下之乐而乐”出自哪篇文章？',
      options: ['《登岳阳楼》', '《望洞庭湖赠张丞相》', '《岳阳楼记》', '《与夏十二登岳阳楼》'],
      answer: 2,
      explain: '北宋庆历六年（1046 年），范仲淹应滕子京之请作《岳阳楼记》，这两句成为全篇的精神落点。'
    },
    {
      cat: '建筑',
      q: '岳阳楼主楼最独特的屋顶形制是？',
      options: ['歇山顶', '庑殿顶', '攒尖顶', '盔顶'],
      answer: 3,
      explain: '岳阳楼为三层、四柱、飞檐、盔顶式纯木结构，大型盔顶是国内罕见、江南三大名楼中独树一帜的形制。'
    },
    {
      cat: '建筑',
      q: '岳阳楼全楼的木构主要采用什么方式连接？',
      options: ['插榫法（榫卯）', '铁钉铆接', '石砌承重', '砖木混合'],
      answer: 0,
      explain: '全楼以插榫法构造，四根楠木金柱与廊柱、檐柱相互咬合，柱上架梁、梁上立柱，是纯木榫卯的智慧。'
    },
    {
      cat: '诗文',
      q: '杜甫《登岳阳楼》中“吴楚东南坼”的下一句是？',
      options: ['波撼岳阳城', '乾坤日夜浮', '山衔好月来', '凭轩涕泗流'],
      answer: 1,
      explain: '“吴楚东南坼，乾坤日夜浮”写洞庭湖分裂吴楚、浮载天地的浩瀚气势，是杜甫登楼诗中最雄阔的一联。'
    }
  ];

  /* ------------------------------ 工具函数 ------------------------------ */
  function formatNumber(value, decimals) {
    return Number(value).toFixed(decimals);
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.dec || '0', 10);
    if (reduceMotion || !Number.isFinite(target)) {
      el.textContent = formatNumber(target, decimals);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(target * eased, decimals);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatNumber(target, decimals);
      }
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------ 加载动画 ------------------------------ */
  function runLoader(callback) {
    const loader = qs('#loader');
    const bar = qs('#loaderBar');
    const pct = qs('#loaderPct');
    const text = qs('#loaderText');
    const duration = reduceMotion ? 160 : 900;
    const steps = [
      { at: 0, text: '展卷 · 登楼' },
      { at: 38, text: '翻阅千年沿革…' },
      { at: 74, text: '点亮楼阁灯火…' },
      { at: 94, text: '即将入楼…' }
    ];
    let finished = false;
    let lastStep = -1;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      loader.classList.add('is-hidden');
      window.setTimeout(() => loader.setAttribute('aria-hidden', 'true'), 750);
      callback();
    };
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 2);
      const value = Math.round(eased * 100);
      bar.style.width = value + '%';
      pct.textContent = value + '%';
      let stepIndex = 0;
      steps.forEach((step, index) => {
        if (value >= step.at) stepIndex = index;
      });
      if (stepIndex !== lastStep) {
        lastStep = stepIndex;
        text.textContent = steps[stepIndex].text;
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    requestAnimationFrame(tick);
    window.setTimeout(finish, duration + 1400);
  }

  /* ------------------------------ 导航 ------------------------------ */
  function setupNav() {
    const nav = qs('#nav');
    const navLinks = qs('.nav-links');
    const indicator = qs('.nav-indicator');
    const progress = qs('#navProgress');
    const desktopLinks = qsa('.nav-links a');
    const allLinks = qsa('.nav-links a, .mobile-menu a');
    const menuToggle = qs('#menuToggle');
    const mobileMenu = qs('#mobileMenu');
    let isHovering = false;
    let hoveredLink = null;

    const activeLink = () => desktopLinks.filter((link) => link.classList.contains('active'))[0] || null;

    const moveIndicator = (link) => {
      if (!indicator) return;
      if (!link) {
        indicator.style.opacity = '0';
        return;
      }
      indicator.style.opacity = '1';
      indicator.style.width = link.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
    };

    const setActive = (id) => {
      allLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
      if (!isHovering) moveIndicator(activeLink());
    };

    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    };

    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        progress.style.transform = 'scaleX(' + ratio + ')';
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => moveIndicator(hoveredLink || activeLink()));
    onScroll();

    if (navLinks && indicator) {
      navLinks.addEventListener('mouseenter', () => { isHovering = true; });
      desktopLinks.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          isHovering = true;
          hoveredLink = link;
          moveIndicator(link);
        });
      });
      navLinks.addEventListener('mouseleave', () => {
        isHovering = false;
        hoveredLink = null;
        moveIndicator(activeLink());
      });
    }

    allLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
        const href = link.getAttribute('href');
        allLinks.forEach((item) => {
          item.classList.toggle('active', item.getAttribute('href') === href);
        });
        if (!isHovering) moveIndicator(activeLink());
      });
    });

    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!mobileMenu.classList.contains('is-open')) return;
      if (mobileMenu.contains(event.target) || menuToggle.contains(event.target)) return;
      closeMenu();
    });

    const sections = desktopLinks
      .map((link) => qs(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length && window.IntersectionObserver) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }

    moveIndicator(activeLink());
    window.setTimeout(() => moveIndicator(activeLink()), 420);
  }

  /* ------------------------------ 入场与计数 ------------------------------ */
  function setupObservers() {
    if (!window.IntersectionObserver) {
      qsa('.reveal').forEach((el) => el.classList.add('in'));
      qsa('.num[data-count]').forEach((el) => animateCount(el));
      return;
    }

    if (!document.body.dataset.scrollDir) {
      document.body.dataset.scrollDir = 'down';
      let lastY = window.scrollY;
      window.addEventListener(
        'scroll',
        () => {
          const y = window.scrollY;
          if (y > lastY + 4) {
            document.body.dataset.scrollDir = 'down';
          } else if (y < lastY - 4) {
            document.body.dataset.scrollDir = 'up';
          }
          lastY = y;
        },
        { passive: true }
      );
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('in', entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    qsa('.reveal').forEach((el) => revealObserver.observe(el));

    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    qsa('.num[data-count]').forEach((el) => countObserver.observe(el));
  }

  /* ------------------------------ 历史沿革 ------------------------------ */
  function setupHistory() {
    const items = qsa('.history-item');
    const progress = qs('#historyProgress');
    if (!items.length) return;

    const els = {
      era: qs('#historyEra'),
      year: qs('#historyYear'),
      title: qs('#historyTitle'),
      desc: qs('#historyDesc')
    };

    const updateProgress = (index) => {
      const active = items[index];
      if (active && progress) {
        progress.style.height = active.offsetTop + 28 + 'px';
      }
    };

    const select = (index) => {
      items.forEach((item, i) => {
        const active = i === index;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      const data = historyData[index];
      els.era.textContent = data.era;
      els.year.textContent = data.year;
      els.title.textContent = data.title;
      els.desc.textContent = data.desc;
      updateProgress(index);
    };

    items.forEach((item, index) => {
      item.addEventListener('click', () => select(index));
    });

    select(0);
    window.addEventListener('resize', () => {
      const index = items.findIndex((item) => item.classList.contains('is-active'));
      if (index >= 0) updateProgress(index);
    });
  }

  /* ------------------------------ 建筑特色 ------------------------------ */
  function setupArch() {
    const tabs = qs('#archTabs');
    const detail = qs('#archDetail');
    const pins = qsa('.arch-pin');
    let current = 0;
    let timer = null;

    if (!tabs || !detail) return;

    tabs.innerHTML = archData
      .map(
        (item, index) =>
          `<button class="arch-tab${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" data-index="${index}"><b>${item.num}</b>${item.label}</button>`
      )
      .join('');

    const renderDetail = (index) => {
      const data = archData[index];
      detail.innerHTML =
        `<span class="arch-detail-num">${data.num} / 0${archData.length}</span>` +
        `<h3>${data.title}</h3>` +
        `<span class="en">${data.en}</span>` +
        `<p>${data.desc}</p>` +
        `<ul class="arch-facts">${data.facts.map((fact) => `<li>${fact}</li>`).join('')}</ul>`;
    };

    const select = (index, animate) => {
      current = index;
      qsa('.arch-tab', tabs).forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      pins.forEach((pin) => {
        pin.classList.toggle('is-active', pin.dataset.key === archData[index].key);
      });

      if (timer) window.clearTimeout(timer);
      if (animate && !reduceMotion) {
        detail.classList.add('is-swapping');
        timer = window.setTimeout(() => {
          renderDetail(index);
          detail.classList.remove('is-swapping');
        }, 180);
      } else {
        renderDetail(index);
        detail.classList.remove('is-swapping');
      }
    };

    tabs.addEventListener('click', (event) => {
      const tab = event.target.closest('.arch-tab');
      if (!tab) return;
      select(Number(tab.dataset.index), true);
    });

    pins.forEach((pin) => {
      pin.addEventListener('click', () => {
        const index = archData.findIndex((item) => item.key === pin.dataset.key);
        if (index >= 0) select(index, true);
      });
    });

    select(current, false);
  }

  /* ------------------------------ 诗文文化 ------------------------------ */
  function setupPoem() {
    const tabs = qs('#poemTabs');
    const text = qs('#poemText');
    if (!tabs || !text) return;

    const els = {
      dynasty: qs('#poemDynasty'),
      title: qs('#poemTitle'),
      author: qs('#poemAuthor'),
      note: qs('#poemNote'),
      caption: qs('#poemPhotoCaption'),
      foot: qs('#poemFoot')
    };
    let current = 0;

    tabs.innerHTML = poems
      .map(
        (poem, index) =>
          `<button class="poem-tab${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" data-index="${index}"><span class="pt-dynasty">${poem.dynasty}</span><span class="pt-title">${poem.title}</span><span class="pt-author">${poem.author}</span></button>`
      )
      .join('');

    const render = (index) => {
      current = index;
      const poem = poems[index];
      qsa('.poem-tab', tabs).forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      text.innerHTML = poem.lines
        .map(
          (line, i) =>
            `<span class="poem-line${poem.key.includes(i) ? ' is-key' : ''}" style="--i:${i}">${line}</span>`
        )
        .join('');
      els.dynasty.textContent = poem.dynasty;
      els.title.textContent = poem.title;
      els.author.textContent = poem.author;
      els.note.innerHTML = poem.note;
      els.caption.textContent = poem.caption;
      els.foot.textContent = poem.foot;
    };

    tabs.addEventListener('click', (event) => {
      const tab = event.target.closest('.poem-tab');
      if (!tab) return;
      render(Number(tab.dataset.index));
    });

    tabs.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const next = event.key === 'ArrowRight'
        ? (current + 1) % poems.length
        : (current - 1 + poems.length) % poems.length;
      render(next);
      const nextTab = qs(`.poem-tab[data-index="${next}"]`, tabs);
      if (nextTab) nextTab.focus();
    });

    render(0);
  }

  /* ------------------------------ 游览路线 ------------------------------ */
  function buildPath(points) {
    if (points.length < 2) return '';
    let d = 'M ' + points[0].x.toFixed(1) + ' ' + points[0].y.toFixed(1);
    for (let i = 1; i < points.length - 1; i++) {
      const xc = (points[i].x + points[i + 1].x) / 2;
      const yc = (points[i].y + points[i + 1].y) / 2;
      d += ' Q ' + points[i].x.toFixed(1) + ' ' + points[i].y.toFixed(1) + ' ' + xc.toFixed(1) + ' ' + yc.toFixed(1);
    }
    const last = points[points.length - 1];
    d += ' Q ' + last.x.toFixed(1) + ' ' + last.y.toFixed(1) + ' ' + last.x.toFixed(1) + ' ' + last.y.toFixed(1);
    return d;
  }

  function setupRoute() {
    const markersEl = qs('#routeMarkers');
    const modeTabs = qs('#modeTabs');
    const stopsEl = qs('#routeStops');
    const detailEl = qs('#routeDetail');
    const path = qs('#routePath');
    const pathBase = qs('#routePathBase');
    const pathDash = qs('#routePathDash');
    if (!markersEl || !modeTabs || !stopsEl || !detailEl || !path) return;

    let currentMode = routeModes[0];

    markersEl.innerHTML = Object.keys(stops)
      .map((id) => {
        const stop = stops[id];
        return `<button class="route-marker" type="button" data-stop="${id}" data-align="${stop.align || 'right'}" style="--x:${stop.x}%;--y:${stop.y}%" aria-label="${stop.name}"><span class="m-num"></span><span class="m-label">${stop.name}</span></button>`;
      })
      .join('');

    modeTabs.innerHTML = routeModes
      .map(
        (mode, index) =>
          `<button class="mode-tab${index === 0 ? ' is-active' : ''}" type="button" role="tab" aria-selected="${index === 0}" data-mode="${mode.id}"><b>${mode.name}</b><span>${mode.short}</span></button>`
      )
      .join('');

    const drawPath = () => {
      const points = currentMode.stops.map((id) => ({
        x: stops[id].x * 8,
        y: stops[id].y * 5.6
      }));
      const d = buildPath(points);
      pathBase.setAttribute('d', d);
      pathDash.setAttribute('d', d);
      path.setAttribute('d', d);

      if (reduceMotion) {
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
        return;
      }
      const length = path.getTotalLength();
      path.style.transition = 'none';
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      path.getBoundingClientRect();
      requestAnimationFrame(() => {
        path.style.transition = 'stroke-dashoffset 1.15s cubic-bezier(0.2, 0.7, 0.2, 1)';
        path.style.strokeDashoffset = '0';
      });
    };

    const renderStops = () => {
      stopsEl.innerHTML = currentMode.stops
        .map((id, index) => {
          const stop = stops[id];
          return `<button class="route-stop" type="button" data-stop="${id}"><span class="stop-idx">${index + 1}</span><span class="stop-name">${stop.name}</span><span class="stop-time">${stop.time}</span></button>`;
        })
        .join('');
    };

    const selectStop = (id) => {
      if (!currentMode.stops.includes(id)) return;
      qsa('.route-marker', markersEl).forEach((marker) => {
        marker.classList.toggle('is-active', marker.dataset.stop === id);
      });
      qsa('.route-stop', stopsEl).forEach((item) => {
        item.classList.toggle('is-active', item.dataset.stop === id);
      });
      const stop = stops[id];
      detailEl.innerHTML =
        `<img src="${stop.img}" alt="${stop.alt}" loading="lazy" decoding="async" />` +
        `<div><h4>${stop.name}</h4><p>${stop.desc}</p><span class="route-tip">贴士 · ${stop.tip}</span></div>`;
    };

    const updateMode = (modeId) => {
      const mode = routeModes.find((item) => item.id === modeId) || routeModes[0];
      currentMode = mode;
      qsa('.mode-tab', modeTabs).forEach((tab) => {
        const active = tab.dataset.mode === mode.id;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      qs('#routeTime').textContent = mode.time;
      qs('#routeDistance').textContent = mode.distance;
      qs('#routeCount').textContent = mode.stops.length + ' 站';

      qsa('.route-marker', markersEl).forEach((marker) => {
        const index = mode.stops.indexOf(marker.dataset.stop);
        const inRoute = index >= 0;
        marker.classList.toggle('is-in', inRoute);
        marker.classList.remove('is-active');
        const num = qs('.m-num', marker);
        if (num) num.textContent = inRoute ? String(index + 1) : '';
      });

      renderStops();
      drawPath();
      selectStop(mode.stops[0]);
    };

    modeTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('.mode-tab');
      if (!tab) return;
      updateMode(tab.dataset.mode);
    });

    markersEl.addEventListener('click', (event) => {
      const marker = event.target.closest('.route-marker');
      if (!marker || !marker.classList.contains('is-in')) return;
      selectStop(marker.dataset.stop);
    });

    stopsEl.addEventListener('click', (event) => {
      const item = event.target.closest('.route-stop');
      if (!item) return;
      selectStop(item.dataset.stop);
    });

    updateMode(currentMode.id);
  }

  /* ------------------------------ 互动问答 ------------------------------ */
  function setupQuiz() {
    const main = qs('#quizMain');
    const ring = qs('#quizRingProgress');
    const ringNum = qs('#quizRingNum');
    const asideLabel = qs('#quizAsideLabel');
    const asideScore = qs('#quizAsideScore');
    if (!main || !ring) return;

    const total = quizData.length;
    const circumference = 2 * Math.PI * 62;
    const state = { index: 0, score: 0, answered: false, finished: false };

    ring.style.strokeDasharray = String(circumference);
    ring.style.strokeDashoffset = String(circumference);

    const setRing = (ratio, centerText, label) => {
      const clamped = Math.max(0, Math.min(1, ratio));
      ring.style.strokeDashoffset = String(circumference * (1 - clamped));
      if (centerText !== undefined) ringNum.textContent = centerText;
      if (label !== undefined) asideLabel.textContent = label;
    };

    const updateAsideScore = () => {
      asideScore.textContent = '已答对 ' + state.score + ' 题';
    };

    const startQuiz = () => {
      state.index = 0;
      state.score = 0;
      state.answered = false;
      state.finished = false;
      renderQuestion();
    };

    const finishQuiz = () => {
      state.finished = true;
      const score = state.score;
      setRing(score / total, score + '/' + total, '答对题数');
      asideScore.textContent = '答对 ' + score + ' 题 · 共 ' + total + ' 题';

      let title = '再读一楼，再来一答';
      let desc = '不妨回到历史沿革与诗文文化，慢慢看一遍，再来挑战。';
      if (score === total) {
        title = '登楼有成 · 一楼尽在胸中';
        desc = '五题全对。你已从鲁肃的阅军楼读到范仲淹的忧乐，下次登楼，不妨把这份答案讲给同行的人听。';
      } else if (score === 4) {
        title = '已得楼中三昧';
        desc = '只差一问，便能把岳阳楼的千年故事完整串起。回看历史沿革与建筑细部，再来一次。';
      } else if (score === 3) {
        title = '略识岳阳风骨';
        desc = '历史、建筑与诗文，你已经抓住了主线。再读一遍《岳阳楼记》，会有新的体会。';
      }

      main.innerHTML =
        `<div class="quiz-result">` +
        `<span class="result-kicker">RESULT · 登楼成绩</span>` +
        `<p class="result-score">${score}<small> / ${total}</small></p>` +
        `<h3>${title}</h3>` +
        `<p>${desc}</p>` +
        `<div class="result-actions">` +
        `<button class="btn btn-primary" id="quizRestartBtn" type="button">再答一次</button>` +
        `<a class="btn btn-ghost" href="#route">去规划路线</a>` +
        `</div></div>`;

      qs('#quizRestartBtn', main).addEventListener('click', startQuiz);
    };

    const answer = (choice) => {
      if (state.answered) return;
      state.answered = true;
      const question = quizData[state.index];
      const correct = choice === question.answer;
      if (correct) state.score += 1;

      qsa('.quiz-option', main).forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.answer) {
          btn.classList.add('is-correct');
        } else if (index === choice) {
          btn.classList.add('is-wrong');
        } else {
          btn.classList.add('is-dim');
        }
      });

      const feedback = qs('#quizFeedback', main);
      if (feedback) {
        feedback.className = 'quiz-feedback is-show ' + (correct ? 'is-correct' : 'is-wrong');
        feedback.innerHTML = `<h4>${correct ? '答对了' : '再想想'}</h4><p>${question.explain}</p>`;
      }

      updateAsideScore();
      const next = qs('#quizNext', main);
      if (next) {
        next.hidden = false;
        next.focus({ preventScroll: true });
      }
    };

    function renderQuestion() {
      const question = quizData[state.index];
      state.answered = false;
      setRing((state.index + 1) / total, (state.index + 1) + '/' + total, '答题进度');
      updateAsideScore();

      main.innerHTML =
        `<div class="quiz-qhead"><span class="quiz-qcount">第 ${state.index + 1} / ${total} 题</span><span class="quiz-chip">${question.cat}</span></div>` +
        `<h3 class="quiz-question">${question.q}</h3>` +
        `<div class="quiz-options" role="group" aria-label="选项">` +
        question.options
          .map(
            (option, index) =>
              `<button class="quiz-option" type="button" data-index="${index}"><span class="opt-key">${'ABCD'[index]}</span><span class="opt-text">${option}</span></button>`
          )
          .join('') +
        `</div>` +
        `<div class="quiz-feedback" id="quizFeedback" role="status" aria-live="polite"></div>` +
        `<div class="quiz-actions"><button class="btn btn-primary quiz-next" id="quizNext" type="button" hidden>${state.index === total - 1 ? '查看结果' : '下一题'}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>`;

      qsa('.quiz-option', main).forEach((btn) => {
        btn.addEventListener('click', () => answer(Number(btn.dataset.index)));
      });

      const next = qs('#quizNext', main);
      if (next) {
        next.addEventListener('click', () => {
          if (state.index === total - 1) {
            finishQuiz();
          } else {
            state.index += 1;
            renderQuestion();
          }
        });
      }
    }

    const renderStart = () => {
      state.index = 0;
      state.score = 0;
      state.answered = false;
      state.finished = false;
      setRing(0, '0/' + total, '答题进度');
      updateAsideScore();
      main.innerHTML =
        `<div class="quiz-start">` +
        `<span class="mini-kicker">互动问答 / QUIZ</span>` +
        `<h3>你有多懂岳阳楼？</h3>` +
        `<p>五道选择题，覆盖历史、建筑与诗文。每题作答后会给出解析，答完即可看到你的登楼成绩。</p>` +
        `<button class="btn btn-primary" id="quizStartBtn" type="button">开始答题<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>` +
        `</div>`;
      qs('#quizStartBtn', main).addEventListener('click', startQuiz);
    };

    renderStart();
  }

  /* ------------------------------ 启动 ------------------------------ */
  function boot() {
    const yearEl = qs('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    setupNav();
    setupHistory();
    setupArch();
    setupPoem();
    setupRoute();
    setupQuiz();
    setupObservers();
  }

  function init() {
    runLoader(boot);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
