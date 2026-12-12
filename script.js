/* ============================================================
   EDIT DI SINI UNTUK MENGGANTI PROFIL
   ============================================================ */
const PROFILE = {
  tema: 'dark',
  nama: 'Ifal Muhamad',
  username: '@ifalmuhamad',
  role: 'Frontend Developer',

  // ===== BACKGROUND HALAMAN (LUAR CARD) =====
  // Diubah jadi hitam pekat agar balance
  background: '#000000', 

  // ===== BANNER ATAS =====
  // Tetap pakai gambar yang sekarang
  banner: 'banner.jpg',   

  // ===== BACKGROUND DI DALAM CARD =====
  // Ganti 'card-bg.jpg' dengan nama file gambar kamu.
  // (Simpan gambarnya di folder yang sama dengan index.html)
  cardBackground: 'card-bg.jpg', 

  avatar: {
    foto: 'persona.jpg', // Sesuaikan dengan nama file fotomu
    emoji: '',
  },

  status: 'online',
  pesan: 'Sedang membangun antarmuka yang rapi, cepat, dan aksesibel.',
  mood: '💻',

  keahlian: [
    { nama: 'HTML5',             level: 25 },
    { nama: 'CSS3 / Tailwind',   level: 22 },
    { nama: 'JavaScript (ES6+)', level: 10 },
    { nama: 'React.js',          level: 18 },
    { nama: 'TypeScript',        level: 10 },
    { nama: 'Git & GitHub',      level: 17 },
  ],

  tools: ['Figma', 'Vite', 'Next.js', 'Node.js', 'REST API', 'Responsive', 'A11y', 'Web Perf'],

  info: {
    proyek: 'Membangun design system internal',
    lokasi: 'Jakarta, Indonesia',
    link: 'https://github.com/ifalmuhamad',
    linkLabel: 'github.com/ifalmuhamad',
  },
};
/* ================== SELESAI BAGIAN EDIT ==================== */

const STATUS_LABEL = {
  online:  'Online',
  away:    'Away',
  busy:    'Sibuk',
  offline: 'Offline',
};

function toBackgroundCSS(val) {
  if (!val || typeof val !== 'string') return null;
  const v = val.trim();
  if (!v) return null;
  if (/^(url\(|linear-gradient|radial-gradient|conic-gradient|repeating-|#|rgb|rgba|hsl|hsla|color\()/i.test(v)) {
    return v;
  }
  return `url("${v}") center/cover no-repeat`;
}

(function render() {
  // ===== Tema =====
  document.documentElement.setAttribute(
    'data-tema',
    PROFILE.tema === 'light' ? 'light' : 'dark'
  );

  const card = document.getElementById('card');

  // ===== Background halaman (hitam total) =====
  const bodyBg = toBackgroundCSS(PROFILE.background);
  if (bodyBg) {
    document.body.style.background = bodyBg;
    document.body.style.backgroundAttachment = 'fixed';
  }

  // ===== Background DALAM Card (pakai gambar + overlay gelap) =====
  const cardBg = toBackgroundCSS(PROFILE.cardBackground);
  if (cardBg) {
    // Overlay rgba(11,11,11, 0.85) = 85% hitam agar teks tetap terbaca
    card.style.background = `linear-gradient(rgba(11,11,11,0.85), rgba(11,11,11,0.85)), ${cardBg}`;
  }

  // ===== Banner / cover =====
  const bannerBg = toBackgroundCSS(PROFILE.banner);
  if (bannerBg) {
    const coverEl = document.querySelector('.cover');
    coverEl.style.background = bannerBg;
    coverEl.classList.add('has-image');
  }

  // ===== Kartu & status =====
  const statusKey = PROFILE.status in STATUS_LABEL ? PROFILE.status : 'online';
  card.setAttribute('data-status', statusKey);

  // ===== Nama & role =====
  document.getElementById('nama').textContent = PROFILE.nama;
  document.getElementById('username').textContent =
    `${PROFILE.username} · ${PROFILE.role}`;

  // ===== Avatar =====
  const avatar = document.getElementById('avatar');
  if (PROFILE.avatar.foto) {
    const img = document.createElement('img');
    img.alt = PROFILE.nama;
    img.src = PROFILE.avatar.foto;
    img.addEventListener('error', () => {
      avatar.textContent = PROFILE.avatar.emoji;
    });
    avatar.appendChild(img);
  } else {
    avatar.textContent = PROFILE.avatar.emoji;
  }

  // ===== Label status =====
  document.getElementById('statusLabel').textContent = STATUS_LABEL[statusKey];

  // ===== Pesan & mood =====
  document.getElementById('pesan').textContent = PROFILE.pesan;
  document.getElementById('mood').textContent = PROFILE.mood;

  // ===== Keahlian =====
  const skillsEl = document.getElementById('skills');
  PROFILE.keahlian.forEach(s => {
    const wrap = document.createElement('div');
    wrap.className = 'skill';

    const head = document.createElement('div');
    head.className = 'skill-head';

    const name = document.createElement('span');
    name.textContent = s.nama;

    const pct = document.createElement('span');
    pct.className = 'skill-pct';
    pct.textContent = s.level + '%';

    head.append(name, pct);

    const bar = document.createElement('div');
    bar.className = 'bar';

    const fill = document.createElement('div');
    fill.className = 'fill';
    fill.style.width = Math.max(0, Math.min(100, s.level)) + '%';

    bar.appendChild(fill);
    wrap.append(head, bar);
    skillsEl.appendChild(wrap);
  });

  // ===== Tools =====
  const chipsEl = document.getElementById('chips');
  PROFILE.tools.forEach(t => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = t;
    chipsEl.appendChild(chip);
  });

  // ===== Info =====
  const infoEl = document.getElementById('info');
  const rows = [
    { ico: '💼', val: PROFILE.info.proyek },
    { ico: '📍', val: PROFILE.info.lokasi },
    {
      ico: '🔗',
      val: PROFILE.info.link,
      label: PROFILE.info.linkLabel,
      link: true,
      brand: 'github',
    },
  ];

  rows.forEach(r => {
    if (!r.val) return;

    const row = document.createElement('div');
    row.className = 'info-row';

    const ico = document.createElement('span');
    ico.className = 'ico';
    ico.textContent = r.ico;

    let valEl;
    if (r.link && /^https?:\/\//i.test(r.val)) {
      valEl = document.createElement('a');
      valEl.className = 'val link';
      if (r.brand) valEl.classList.add('link-' + r.brand);
      valEl.href = r.val;
      valEl.target = '_blank';
      valEl.rel = 'noopener noreferrer';
      valEl.textContent = r.label || r.val.replace(/^https?:\/\//i, '');
    } else {
      valEl = document.createElement('span');
      valEl.className = 'val';
      valEl.textContent = r.val;
    }

    row.append(ico, valEl);
    infoEl.appendChild(row);
  });
})();