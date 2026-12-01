{
  const GH = 'https://github.com/Omar136796/';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- data ---------- */
  const CATS = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'web', label: 'Web apps' },
    { id: 'graphics', label: 'Graphics' },
    { id: 'networks', label: 'Networks' },
    { id: 'systems', label: 'Systems' },
    { id: 'hardware', label: 'Hardware & robotics' }
  ];

  // Stack layers in the hero, top to bottom.
  const LAYERS = [
    { cat: 'ai', name: 'Intelligence', sub: 'NLP · ML · LLM security', fill: '#67e8f9' },
    { cat: 'web', name: 'Applications', sub: 'Spring Boot · FastAPI · PHP', fill: '#22d3ee' },
    { cat: 'graphics', name: 'Graphics', sub: '3D games in OpenGL', fill: '#06b6d4' },
    { cat: 'networks', name: 'Networks', sub: 'Routing · DHCP · DNS', fill: '#0891b2' },
    { cat: 'systems', name: 'Systems', sub: 'C shell · file systems · 8086', fill: '#0e7490' },
    { cat: 'hardware', name: 'Hardware', sub: 'Arduino · logic · ADCs', fill: '#155e75' }
  ];

  const PROJECTS = [
    {
      slug: 'chhaya', title: 'Chhaya', star: true, cats: ['web', 'ai'], imgs: 6,
      when: 'Summer 2026 · CSE471 System Analysis & Design', team: 'Team of 4',
      short: 'An AI learning platform that captures a teacher\'s teaching style from YouTube lectures and uses it to teach new topics.',
      tech: ['FastAPI', 'React', 'PostgreSQL', 'Gemini API', 'OCR.Space', 'JWT', 'Vercel', 'Render'],
      points: [
        'Pulls a lecturer\'s pacing, vocabulary, analogies and examples into a reusable "style profile", then writes study guides, narration and quizzes in that voice.',
        'Also includes courses and notes, spaced-repetition reviews, learning analytics and a Code Studio with code translation and practice problems.',
        'Layered FastAPI backend (routers → services → repositories) on raw SQL with psycopg, plus a React + Vite frontend, deployed to Vercel and Render.'
      ],
      role: 'I built <b>past exam papers</b> (upload, OCR.Space text extraction and a side-by-side viewer), <b>likely exam questions</b> (Gemini analyses the paper pattern and predicts 3–20 practice questions), <b>study groups</b> (invites, join requests, accept or reject) and a <b>members-only group discussion</b> with pinned messages.',
      repo: 'https://github.com/Mahidad/chhaya', live: 'https://chhaya-blond.vercel.app/'
    },
    {
      slug: 'thesisconnect', title: 'ThesisConnect', star: true, cats: ['web'], imgs: 5,
      when: 'Spring 2026 · CSE470 Software Engineering', team: 'Team of 4',
      short: 'A platform for finding thesis partners, forming groups, sharing versioned documents and chatting, all in one place.',
      tech: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'React'],
      points: [
        'Discover students by research interest, skills, department and university, and filter to those still looking for a group.',
        'Thesis groups with join requests, invitations and admin roles. Document upload with public or private visibility, version history and comments.',
        'Direct and group messaging with pinning, plus notifications. Built with a feature-branch and pull-request workflow on GitHub.'
      ],
      role: 'I built <b>profile management</b> (view and update API, picture upload, interests, skills, bio, delete), <b>thesis group creation</b> (schema, domain, service, controller and UI), <b>group and member views</b> and the <b>pinned-message and notification</b> updates. I also reviewed and merged most of the team\'s pull requests.',
      repo: 'https://github.com/amiyo-bhowmik/ThesisConnect'
    },
    {
      slug: 'text-classification', title: 'Q&A Text Classification', star: true, cats: ['ai'], imgs: 2,
      when: 'Fall 2025 · CSE440 Natural Language Processing II', team: 'Team of 2',
      short: 'Classifying 150k Q&A posts into 10 topics. TF-IDF vs Skip-gram Word2Vec across 9 models. BiGRU wins.',
      tech: ['TensorFlow / Keras', 'scikit-learn', 'Gensim', 'NLTK', 'pandas'],
      points: [
        'Cleaned HTML-wrapped posts and built two pipelines: stemming + TF-IDF (5,000 uni/bigram features) and lemmatisation + an in-domain Skip-gram Word2Vec.',
        'Compared Random Forest, DNNs and seven recurrent networks (SimpleRNN, GRU, LSTM and their bidirectional versions).',
        '<b>BiGRU reached 69.3% accuracy and 0.688 macro F1</b> on 59,999 test posts. The plain SimpleRNN collapsed to 12.7%, a textbook case of vanishing gradients.'
      ],
      repo: GH + 'CSE440-QA-Text-Classification'
    },
    {
      slug: 'focuspal', title: 'FocusPal', star: true, cats: ['hardware'], imgs: 5,
      when: 'Summer 2026 · CSE461 Introduction to Robotics', team: 'Team of 5',
      short: 'An Arduino study-companion robot that locks your phone away during focus time and nudges you to sit well, hydrate and take breaks.',
      tech: ['Arduino C++', 'I2C', 'UART', 'SG90 servos', 'SH1106 OLED', 'DFPlayer Mini'],
      points: [
        'Pomodoro modes with a servo-locked phone compartment that opens only on breaks, plus servo "ears" that show the robot\'s mood.',
        'An animated OLED face drawn by a custom SH1106 driver that keeps just one 128-byte page in RAM. The Uno only has 2 KB.',
        'Monitors posture (HC-SR04), presence (PIR), noise, temperature and humidity, with spoken alerts and touch gestures, all in a non-blocking millis() loop.'
      ],
      role: 'I wrote the <b>core program</b>: Pomodoro modes, session counting, switching between focus and break, and control of the phone-compartment lock.',
      repo: GH + 'CSE461-FocusPal'
    },
    {
      slug: 'boardnet', title: 'BoardNet', star: true, cats: ['networks'], imgs: 4,
      when: 'Summer 2026 · CSE421 Computer Networks', team: 'Team of 2',
      short: 'A six-site enterprise network for education boards, with automatic failover when a link goes down.',
      tech: ['Cisco Packet Tracer', 'VLSM', 'RIPv2', 'Floating static routes', 'DHCP', 'DNS'],
      points: [
        'VLSM plan for 6 LANs and 5 links, carved out of 12.55.0.0/16.',
        'RIPv2 on the central switch, a default route for the isolated site, and floating static routes (AD 5) so traffic fails over to the backup path on its own.',
        'Central DHCP with relays plus local DHCP servers, a central DNS server, two web servers and six mail servers that exchange email across sites.'
      ],
      role: 'I set up <b>all the servers and services</b> (DNS, web, email, PC mail clients and testing) and built the <b>CTG, SYL and RAJ</b> sites: routers, LANs, DHCP relay, RIP and default routing.',
      repo: GH + 'CSE421-BoardNet-Network-Design'
    },
    {
      slug: 'vehicle-combat', title: 'Vehicle Combat', star: true, cats: ['graphics'], imgs: 5,
      when: 'Fall 2025 · CSE423 Computer Graphics', team: '',
      short: 'A 3D battle game built from scratch in OpenGL: three vehicles, three levels, AI enemies and weather.',
      tech: ['Python', 'PyOpenGL', 'GLUT', '3D graphics'],
      points: [
        'Drive a tank, a jeep or a sports car through three levels with different environments, including arctic and desert terrain.',
        'AI-controlled enemy vehicles, minefields and supply pickups, with day/night cycles, rain and snow.',
        'Three camera views, including first-person, and a HUD with health, score and waves.'
      ],
      repo: GH + 'CSE423-Vehicle-Combat'
    },
    {
      slug: 'pomodoro-bot', title: 'Pomodoro Bot', cats: ['hardware'], imgs: 4,
      when: 'Spring 2026 · CSE360 Computer Interfacing', team: 'Team of 4',
      short: 'An Arduino desk robot with Pomodoro modes, posture warnings, noise and climate monitoring and voice alerts.',
      tech: ['Arduino C++', 'I2C', 'UART', 'DS3231 RTC', 'DFPlayer Mini'],
      points: [
        'Five-gesture touch interface (tap, double, triple, quad, long press) for modes, lighting and readings.',
        'Posture, noise, humidity, presence and hydration alerts on a 16x2 LCD, with spoken clips.',
        'A servo "head" that shows focus, break and sleep states.'
      ],
      role: 'I wired the <b>PIR sensor, I2C LCD and LDR</b>, and drew the <b>circuit schematic in Fritzing</b>.',
      repo: GH + 'CSE360-Pomodoro-Bot'
    },
    {
      slug: 't20-predictor', title: 'T20 Score Predictor', cats: ['ai'], imgs: 4,
      when: 'Summer 2025 · CSE422 Artificial Intelligence', team: '',
      short: 'Predicting a T20 team\'s score from overs, wickets, run rate, venue, pitch and weather.',
      tech: ['Python', 'scikit-learn', 'pandas', 'Matplotlib'],
      points: [
        'Compared Linear Regression, a Decision Tree and a Neural Network for regression.',
        'Explored the data with correlation analysis and K-Means clustering.'
      ],
      repo: GH + 'CSE422-T20-Score-Predictor'
    },
    {
      slug: 'football-tms', title: 'Football Tournament Manager', cats: ['web'], imgs: 4,
      when: 'Spring 2025 · CSE370 Database Systems', team: 'Team of 2',
      short: 'A web app for running football tournaments: teams, players, fixtures, match events and live standings.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      points: [
        'Admins manage teams, players, tournaments, matches, match events and standings.',
        'Fans follow teams, check fixtures and statistics, and discuss matches in threaded reviews.',
        'Relational MySQL schema, documented with ER and schema diagrams.'
      ],
      role: 'I built the <b>entire admin side</b>.',
      repo: GH + 'CSE370-Football-Tournament-Management-System'
    },
    {
      slug: 'unix-shell', title: 'Unix Shell in C', cats: ['systems'], imgs: 4,
      when: 'CSE321 Operating Systems', team: '',
      short: 'A working Unix shell with pipelines, redirection, command chaining, history and signal handling.',
      tech: ['C', 'POSIX', 'fork / execvp', 'pipe / dup2', 'sigaction'],
      points: [
        'Pipelines of any length and input/output/append redirection.',
        'Command chaining with ; and &&, command history, and Ctrl+C handling that doesn\'t kill the shell.'
      ],
      repo: GH + 'CSE321-Unix-Shell'
    },
    {
      slug: 'vsfs-checker', title: 'VSFS Consistency Checker', cats: ['systems'], imgs: 1,
      when: 'CSE321 Operating Systems', team: '',
      short: 'An fsck-style checker that finds and reports corruption in a Very Simple File System image.',
      tech: ['C', 'File systems', 'Bitmaps', 'Inodes'],
      points: [
        'Validates the superblock, the inode and data bitmaps, the inode table and block pointers.',
        'Reports every inconsistency it finds, in the spirit of the Unix fsck tool, on a 256 KB, 64-block image.'
      ],
      repo: GH + 'CSE321-VSFS-Consistency-Checker'
    },
    {
      slug: 'movie-watchlist', title: 'Movie Watchlist in 8086 Assembly', cats: ['systems'], imgs: 3,
      when: 'Fall 2025 · CSE341 Microprocessors', team: '',
      short: 'A console app written entirely in 8086 assembly, with admin and user accounts.',
      tech: ['8086 Assembly', 'EMU8086', 'DOS interrupts'],
      points: [
        'Registration and login for admins and users.',
        'Admins manage the movie catalogue. Users build watchlists and track each movie\'s status.'
      ],
      repo: GH + 'CSE341-Movie-Watchlist-8086-Assembly'
    },
    {
      slug: 'voltmeter', title: 'Digital Voltmeter', cats: ['hardware'], imgs: 1,
      when: 'Summer 2025 · CSE350 Digital Electronics', team: 'Group project',
      short: 'A breadboard voltmeter built around the ICL7107 dual-slope ADC, with no microcontroller.',
      tech: ['ICL7107 ADC', 'Seven-segment displays', 'Breadboard'],
      points: [
        'Measures DC voltage and drives four seven-segment displays directly from the ADC.'
      ],
      repo: GH + 'CSE350-Digital-Voltmeter-ICL7107'
    },
    {
      slug: 'adder', title: 'Four 3-Bit Number Adder', cats: ['hardware'], imgs: 3,
      when: 'Spring 2025 · CSE260 Digital Logic Design', team: 'Team of 2',
      short: 'A combinational circuit that adds four 3-bit numbers into a 5-bit sum, built from logic-gate ICs.',
      tech: ['Logic-gate ICs', 'Binary addition', 'Trainer board'],
      points: [
        'Designed from a block diagram and circuit schematic, then wired and tested on the trainer board.'
      ],
      repo: GH + 'CSE260-Four-3-Bit-Number-Adder'
    }
  ];

  const TIMELINE = [
    { when: '2010 – 2019', title: 'National Ideal School', text: 'GPA 5.00 in PSC, JSC and SSC.' },
    { when: '2019 – 2021', title: 'National Ideal College', text: 'HSC in Science, GPA 5.00.' },
    { when: 'January 2023', title: 'Started B.Sc. in CSE at BRAC University', text: 'Awarded the Children of Freedom Fighter Scholarship, a 100% tuition waiver for the whole degree, alongside the merit scholarships my results earned each semester.', tags: ['Python', 'OOP', 'Calculus'] },
    { when: '2024', title: 'Foundations', text: 'Data structures, algorithms and numerical methods, all implemented by hand in Python.', tags: ['Data structures', 'Algorithms', 'Numerical methods'] },
    { when: 'Spring – Summer 2025', title: 'Down to the hardware, up to the data', text: 'Built a four-number adder from logic ICs and an ADC voltmeter, a football tournament manager in PHP/MySQL, and my first ML project predicting T20 scores.', tags: ['Digital logic', 'Databases', 'Machine learning'] },
    { when: 'Fall 2025', title: 'Graphics, NLP and assembly', text: 'A 3D vehicle-combat game in OpenGL, nine-model text classification, and a full app in 8086 assembly.', tags: ['OpenGL', 'Deep learning', '8086'] },
    { when: 'Spring 2026', title: 'Research & software engineering', text: 'Deep into thesis research on LLM security, while building ThesisConnect with Spring Boot, the Pomodoro Bot on Arduino, and VLSI labs in Verilog.', tags: ['Spring Boot', 'Arduino', 'Verilog'] },
    { when: 'Summer 2026', title: 'Shipping bigger things', text: 'Chhaya, an AI learning platform deployed to the web; FocusPal, a study-companion robot; and BoardNet, a six-site enterprise network.', tags: ['FastAPI', 'Robotics', 'Networking'] },
    { when: 'Fall 2026', title: 'Teaching & recognition', text: 'Appointed Student Tutor for CSE230 Discrete Mathematics. Our thesis poster won 5th place at the CSE Thesis Poster Exhibition (28 October 2026). Completed Grameenphone Academy courses.', tags: ['Student Tutor', '5th place'] },
    { when: 'January 2027', title: 'Graduation', text: 'B.Sc. in Computer Science and Engineering, and on to what\'s next.', future: true }
  ];

  const AWARDS = [
    { hl: true, icon: 'medal', title: '5th place, Thesis Poster Exhibition', text: 'CSE Thesis Poster Exhibition, Fall 2026, BRAC University: a curated final round of the best posters from the last two semesters.', note: 'For "ATTACK ON LLMS"' },
    { icon: 'cap', title: 'CGPA 3.97 / 4.00', text: 'B.Sc. in Computer Science and Engineering, BRAC University.', note: 'Graduating January 2027' },
    { icon: 'gift', title: 'Children of Freedom Fighter Scholarship', text: '100% tuition waiver for the entire undergraduate program.', note: 'BRAC University' },
    { icon: 'star', title: 'BRACU Merit Scholarship', text: 'Earned on academic results: a 75% waiver in 8 semesters and 50% in 2 semesters.', note: 'BRAC University' },
    { icon: 'cert', title: 'Grameenphone Academy', text: 'Certificates of Excellence: "Ace the Aptitude Test" and "Build an ATS-Winning CV".', note: 'November 2026' },
    { icon: 'book', title: 'GPA 5.00 in SSC & HSC', text: 'Perfect results in both national exams (2019 and 2021), and in PSC and JSC before them.', note: 'National Ideal School & College' }
  ];

  const ICONS = {
    medal: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',
    star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z"/>',
    cert: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 8h10M7 12h6"/><circle cx="17" cy="17" r="3"/><path d="m15.5 19.5-1 3 2.5-1 2.5 1-1-3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'
  };

  const SKILLS = [
    { title: 'Languages', items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'PHP', 'SQL', 'Verilog', '8086 Assembly', 'HTML', 'CSS', 'Bash'] },
    { title: 'AI & data', items: ['TensorFlow / Keras', 'scikit-learn', 'pandas', 'NumPy', 'NLTK', 'Gensim', 'Matplotlib', 'Gemini API', 'Hugging Face / QLoRA'] },
    { title: 'Web & backend', items: ['Spring Boot', 'Spring Security', 'FastAPI', 'React', 'Vite', 'REST APIs', 'JWT auth', 'MySQL', 'PostgreSQL'] },
    { title: 'Systems & networks', items: ['POSIX / Linux', 'File systems', 'Socket programming', 'Cisco Packet Tracer', 'Wireshark', 'ns-3', 'VLSM & routing'] },
    { title: 'Hardware & embedded', items: ['Arduino', 'I2C / UART', 'Sensors & servos', 'Digital logic', 'Proteus', 'Fritzing', 'EMU8086', 'Intel Quartus', 'DSCH'] },
    { title: 'Tools & workflow', items: ['Git & GitHub', 'GitHub Actions', 'Postman', 'Figma', 'Jupyter / Colab', 'VS Code', 'IntelliJ IDEA', 'Vercel', 'Render'] }
  ];

  const LABS = [
    ['CSE110-Programming-Language-I', 'Programming I', 'Python basics'],
    ['CSE111-Programming-Language-II', 'Programming II', 'Object-oriented Python'],
    ['MAT120-Integral-Calculus-and-Differential-Equations', 'Calculus & ODEs', 'SymPy, SciPy'],
    ['CSE220-Data-Structures', 'Data Structures', 'Lists, stacks, hashing, trees'],
    ['CSE221-Algorithms', 'Algorithms', 'Sorting, greedy, graphs'],
    ['CSE330-Numerical-Methods', 'Numerical Methods', 'Interpolation, roots'],
    ['CSE370-Database-Systems', 'Database Systems', 'SQL queries & joins'],
    ['CSE422-Artificial-Intelligence', 'Artificial Intelligence', 'Search, GA, ML'],
    ['CSE421-Computer-Networks', 'Computer Networks', 'Sockets, Wireshark, ns-3'],
    ['CSE341-Microprocessors', 'Microprocessors', '8086 assembly'],
    ['CSE423-Computer-Graphics', 'Computer Graphics', '2D/3D PyOpenGL'],
    ['CSE440-Natural-Language-Processing-II', 'NLP II', 'Embeddings, RNNs'],
    ['CSE460-VLSI-Design', 'VLSI Design', 'CMOS, Verilog, FSMs']
  ];

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-btn');
  const syncThemeLabel = () => themeBtn.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  syncThemeLabel();
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    syncThemeLabel();
  });

  /* ---------- nav ---------- */
  const nav = document.getElementById('nav');
  const links = document.getElementById('nav-links');
  const menuBtn = document.getElementById('menu-btn');
  const closeMenu = () => { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); };
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const progress = document.getElementById('progress');
  const toTop = document.getElementById('to-top');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    nav.classList.toggle('scrolled', scrollY > 8);
    toTop.classList.toggle('show', scrollY > 800);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const goTop = e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); };
  toTop.addEventListener('click', goTop);
  document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener('click', goTop));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navMap = new Map([...links.querySelectorAll('a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting && navMap.has(en.target.id)) {
        navMap.forEach(a => a.classList.remove('active'));
        navMap.get(en.target.id).classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---------- typing line ---------- */
  const typed = document.getElementById('typed');
  const LINES = ['Researching LLM security & machine unlearning', 'Building full-stack apps with Spring Boot & FastAPI', 'Training neural networks for NLP', 'Programming robots on Arduino', 'Teaching Discrete Mathematics', 'Learning data analysis with Power BI'];
  if (!reduce) {
    let li = 0, ci = LINES[0].length, del = true;
    const tick = () => {
      const line = LINES[li];
      ci += del ? -1 : 1;
      typed.textContent = line.slice(0, ci);
      let wait = del ? 28 : 55;
      if (!del && ci === line.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; li = (li + 1) % LINES.length; wait = 350; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- hero stack ---------- */
  const plates = document.getElementById('plates');
  const cx = 200, top0 = 92, gap = 78, hw = 150, hd = 75, th = 18;
  plates.innerHTML = LAYERS.map((L, i) => ({ L, i })).reverse().map(({ L, i }) => {
    const cy = top0 + i * gap;
    const pts = a => a.map(p => p.join(',')).join(' ');
    const topF = pts([[cx, cy - hd], [cx + hw, cy], [cx, cy + hd], [cx - hw, cy]]);
    const left = pts([[cx - hw, cy], [cx, cy + hd], [cx, cy + hd + th], [cx - hw, cy + th]]);
    const right = pts([[cx, cy + hd], [cx + hw, cy], [cx + hw, cy + th], [cx, cy + hd + th]]);
    const ly = cy + 8;
    return `<g class="plate" tabindex="0" role="button" data-cat="${L.cat}" aria-label="Show ${esc(L.name)} projects">
      <polygon points="${left}" fill="#0b4f60"/>
      <polygon points="${right}" fill="#0a3f4d"/>
      <polygon class="top" points="${topF}" fill="${L.fill}" opacity=".96"/>
      <polygon points="${topF}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>
      <line class="lbl-line" x1="${cx + hw + 6}" y1="${cy + 4}" x2="${cx + hw + 30}" y2="${ly - 4}"/>
      <text x="${cx + hw + 36}" y="${ly - 4}">${esc(L.name)}</text>
      <text class="sub" x="${cx + hw + 36}" y="${ly + 14}">${esc(L.sub)}</text>
    </g>`;
  }).join('');
  const pickLayer = cat => { setFilter(cat); document.getElementById('projects').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  plates.querySelectorAll('.plate').forEach(p => {
    p.addEventListener('click', () => pickLayer(p.dataset.cat));
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickLayer(p.dataset.cat); } });
  });

  /* ---------- projects ---------- */
  const grid = document.getElementById('project-grid');
  const filters = document.getElementById('filters');
  const count = id => id === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.cats.includes(id)).length;
  filters.innerHTML = CATS.map(c => `<button class="filter" type="button" data-f="${c.id}" aria-pressed="${c.id === 'all'}">${esc(c.label)}<span>${count(c.id)}</span></button>`).join('');
  const catLabel = id => (CATS.find(c => c.id === id) || {}).label || id;
  grid.innerHTML = PROJECTS.map((p, i) => `
    <button class="card reveal" type="button" data-i="${i}" data-cats="${p.cats.join(' ')}" aria-label="Open details for ${esc(p.title)}">
      <div class="thumb">
        <img src="assets/projects/${p.slug}/cover.webp" alt="" loading="lazy" width="960" height="600">
        <div class="tagrow">${p.star ? '<em class="star">Featured</em>' : ''}${p.cats.map(c => `<em>${esc(catLabel(c))}</em>`).join('')}</div>
      </div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <div class="meta">${esc(p.when)}${p.team ? ' · ' + esc(p.team) : ''}</div>
        <p>${esc(p.short)}</p>
        <ul class="chips">${p.tech.slice(0, 4).map(t => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
        <span class="more">Details <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
    </button>`).join('');

  function setFilter(id) {
    filters.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === id)));
    grid.querySelectorAll('.card').forEach(c => {
      const show = id === 'all' || c.dataset.cats.split(' ').includes(id);
      c.hidden = !show;
      if (show) { c.classList.add('in'); c.classList.remove('enter'); void c.offsetWidth; c.classList.add('enter'); }
    });
  }
  filters.addEventListener('click', e => { const b = e.target.closest('.filter'); if (b) setFilter(b.dataset.f); });

  /* project dialog */
  const dlg = document.getElementById('project-dlg');
  const inner = document.getElementById('dlg-inner');
  const ext = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
  let lastFocus = null;
  function openProject(i) {
    const p = PROJECTS[i];
    const slides = Array.from({ length: p.imgs }, (_, k) => `<figure><img src="assets/projects/${p.slug}/${k + 1}.webp" alt="${esc(p.title)} screenshot ${k + 1} of ${p.imgs}" loading="lazy"></figure>`).join('');
    inner.innerHTML = `
      <button class="icon-btn dlg-close" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="gallery">
        <div class="slides" id="slides" tabindex="0" aria-label="Screenshots">${slides}</div>
        ${p.imgs > 1 ? `<button class="icon-btn g-nav prev" type="button" aria-label="Previous screenshot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
        <button class="icon-btn g-nav next" type="button" aria-label="Next screenshot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
        <div class="g-dots" aria-hidden="true">${Array.from({ length: p.imgs }, (_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>` : ''}
      </div>
      <div class="dlg-body">
        <h3 id="dlg-title">${esc(p.title)}</h3>
        <div class="meta">${esc(p.when)}${p.team ? ' · ' + esc(p.team) : ''}</div>
        <div class="dlg-cols">
          <div>
            <p style="color:var(--ink-2);font-size:17px">${esc(p.short)}</p>
            <h4>Highlights</h4>
            <ul class="pts">${p.points.map(t => `<li>${t}</li>`).join('')}</ul>
          </div>
          <div>
            ${p.role ? `<h4>My part</h4><div class="role">${p.role}</div>` : ''}
            <h4>Built with</h4>
            <ul class="chips">${p.tech.map(t => `<li class="chip">${esc(t)}</li>`).join('')}</ul>
            <div class="dlg-links">
              <a class="btn primary" href="${p.repo}">View code ${ext}</a>
              ${p.live ? `<a class="btn ghost" href="${p.live}">Live demo ${ext}</a>` : ''}
            </div>
          </div>
        </div>
      </div>`;
    lastFocus = document.activeElement;
    dlg.showModal();
    inner.scrollTop = 0;
    const sl = inner.querySelector('#slides');
    const dots = [...inner.querySelectorAll('.g-dots i')];
    const go = d => sl.scrollBy({ left: d * sl.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    inner.querySelector('.prev')?.addEventListener('click', () => go(-1));
    inner.querySelector('.next')?.addEventListener('click', () => go(1));
    sl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    sl.addEventListener('scroll', () => { const k = Math.round(sl.scrollLeft / sl.clientWidth); dots.forEach((d, j) => d.classList.toggle('on', j === k)); }, { passive: true });
  }
  grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openProject(+c.dataset.i); });
  [dlg, document.getElementById('poster-dlg')].forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    d.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });
  });
  document.getElementById('poster-btn').addEventListener('click', () => { lastFocus = document.activeElement; document.getElementById('poster-dlg').showModal(); });

  /* ---------- timeline, awards, skills, labs ---------- */
  document.getElementById('timeline').innerHTML = TIMELINE.map(t => `
    <li class="reveal${t.future ? ' future' : ''}"><span class="t-dot" aria-hidden="true"></span>
      <span class="t-when">${esc(t.when)}</span>
      <div class="t-card"><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>
      ${t.tags ? `<ul class="chips">${t.tags.map(x => `<li class="chip">${esc(x)}</li>`).join('')}</ul>` : ''}</div>
    </li>`).join('');
  document.getElementById('awards').innerHTML = AWARDS.map(a => `
    <article class="award reveal${a.hl ? ' hl' : ''}">
      <span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[a.icon]}</svg></span>
      <h3>${esc(a.title)}</h3><p>${esc(a.text)}</p><small>${esc(a.note)}</small>
    </article>`).join('');
  document.getElementById('skill-grid').innerHTML = SKILLS.map(s => `
    <div class="skill reveal"><h3><i aria-hidden="true"></i>${esc(s.title)}</h3>
    <ul class="chips">${s.items.map(x => `<li class="chip">${esc(x)}</li>`).join('')}</ul></div>`).join('');
  document.getElementById('labs').innerHTML = LABS.map(([repo, name, sub]) => `
    <a class="lab reveal" href="${GH + repo}"><code>${esc(repo.split('-')[0])}</code><strong>${esc(name)}</strong><span>${esc(sub)}</span></a>`).join('');

  /* ---------- reveal on scroll, counters, meters ---------- */
  const animateCount = el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const revealer = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(c => { if (!reduce) animateCount(c); });
      el.querySelectorAll('.bar i').forEach(b => { b.style.width = b.dataset.w; });
      revealer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealer.observe(el));

  /* ---------- copy buttons ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  const say = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); };
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); say('Copied ' + v); }
    catch (e) { say('Copy unavailable, select the text instead'); }
  }));

  document.getElementById('year').textContent = new Date().getFullYear();
}
