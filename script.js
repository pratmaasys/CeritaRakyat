const $ = id => document.getElementById(id);

/* ===== Placeholder gambar: tampilkan nama file jika gambar belum ada ===== */
function markMissing(img){
  img.classList.add('missing');
  const f = img.closest('.ph');
  if(f){ f.classList.add('is-missing'); f.dataset.label = img.getAttribute('src'); }
}
function markOk(img){
  img.classList.remove('missing');
  const f = img.closest('.ph');
  if(f) f.classList.remove('is-missing');
}
document.querySelectorAll('img[data-ph]').forEach(img => {
  img.addEventListener('error', () => markMissing(img));
  img.addEventListener('load', () => markOk(img));
  if(img.complete && img.naturalWidth === 0) markMissing(img);
});

/* ===== Menu mobile & menu aktif ===== */
const btn = document.querySelector('.menu-btn');
const menu = $('menu');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', () => { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); });
const links = [...menu.querySelectorAll('a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section, footer').forEach(s => io.observe(s));

/* ===== 1. Slider otomatis ke samping ===== */
const DURATION = 6000;
const track = $('track');
const total = track.children.length;
const dotsBox = $('dots');
let si = 0;
for(let i = 0; i < total; i++) dotsBox.appendChild(document.createElement('span'));
dotsBox.style.setProperty('--dur', DURATION + 'ms');
function go(i){
  si = i % total;
  track.style.transform = 'translateX(-' + (si * 100) + '%)';
  [...dotsBox.children].forEach((d, k) => {
    d.classList.remove('on'); void d.offsetWidth;
    if(k === si) d.classList.add('on');
  });
}
go(0);
setInterval(() => go(si + 1), DURATION);

/* ===== 2. Alur cerita ===== */
const chapters = [
  {
    t:"Dayang Sumbi dan Si Tumang", img:"bab1.webp",
    p:["Dayang Sumbi adalah putri seorang raja yang pandai menenun. Suatu hari, saat menenun, toropong (alat tenun) miliknya jatuh ke tanah. Karena sedang malas turun, ia berucap bahwa siapa pun yang mengambilkannya akan ia jadikan suami.","Yang datang membawa toropong itu adalah Si Tumang, seekor anjing. Dayang Sumbi tidak bisa menarik ucapannya. Dari ikatan itu lahirlah seorang anak laki-laki yang diberi nama Sangkuriang."],
    meta:[["Tempat","Istana dan pondok di hutan"],["Tokoh","Dayang Sumbi, Si Tumang"],["Kejadian","Sumpah yang terucap tanpa dipikir"]],
    fact:"Toropong adalah alat tenun tradisional. Ucapan Dayang Sumbi menjadi pemicu seluruh rangkaian kejadian dalam cerita."
  },
  {
    t:"Perburuan yang berakhir duka", img:"bab-2.webp",
    p:["Sangkuriang tumbuh menjadi anak yang gagah dan gemar berburu bersama Si Tumang. Suatu hari Dayang Sumbi menginginkan hati rusa. Sangkuriang tidak menemukan buruan, lalu dalam keputusasaan ia membunuh Si Tumang dan membawa hatinya pulang.","Dayang Sumbi tahu hati itu bukan hati rusa. Ia sangat marah dan memukul kepala Sangkuriang dengan sendok nasi hingga terluka. Sangkuriang yang kecewa dan terluka pergi mengembara."],
    meta:[["Tempat","Hutan"],["Tokoh","Sangkuriang, Si Tumang, Dayang Sumbi"],["Kejadian","Si Tumang dibunuh, Sangkuriang terusir"]],
    fact:"Bekas luka di kepala Sangkuriang kelak menjadi petunjuk yang membuka rahasia siapa dirinya sebenarnya."
  },
  {
    t:"Pertemuan yang tak disadari", img:"bab3.webp",
    p:["Bertahun-tahun kemudian Sangkuriang kembali ke tanah kelahirannya sebagai pemuda sakti. Ia bertemu seorang perempuan yang sangat cantik, lalu jatuh cinta dan melamarnya. Perempuan itu pun membalas, tidak menyadari siapa lawan bicaranya.","Saat Sangkuriang merapikan ikat kepalanya, Dayang Sumbi melihat bekas luka itu. Ia sadar bahwa pemuda ini adalah anaknya sendiri. Dayang Sumbi berusaha menolak, tetapi Sangkuriang tidak percaya."],
    meta:[["Tempat","Kampung halaman"],["Tokoh","Sangkuriang, Dayang Sumbi"],["Kejadian","Rahasia terbongkar lewat bekas luka"]],
    fact:"Dalam beberapa versi, Dayang Sumbi tetap tampak muda karena pertapaannya, sehingga Sangkuriang tidak mengenalinya."
  },
  {
    t:"Dua syarat dalam semalam", img:"bab4.webp",
    p:["Karena Sangkuriang terus mendesak, Dayang Sumbi mengajukan dua syarat yang ia kira mustahil: membendung sungai Citarum menjadi sebuah danau, dan membuat perahu besar untuk berlayar di danau itu. Semuanya harus selesai sebelum fajar.","Sangkuriang menyanggupi. Dengan kesaktiannya dan bantuan makhluk halus, ia menebang pohon besar untuk membuat perahu dan membendung sungai. Pekerjaan itu maju sangat cepat."],
    meta:[["Tempat","Sungai Citarum"],["Tokoh","Sangkuriang, makhluk halus"],["Kejadian","Bendungan dan perahu dibangun malam itu"]],
    fact:"Bendungan Sangkuriang dalam legenda dipercaya menjadi asal-usul danau yang dulu menggenangi daerah Bandung."
  },
  {
    t:"Fajar sebelum waktunya", img:"bab5.webp",
    p:["Menjelang fajar, pekerjaan Sangkuriang hampir selesai. Dayang Sumbi cemas, lalu menebarkan kain sutra merah di sebelah timur sehingga langit tampak memerah seperti fajar. Ayam-ayam pun berkokok.","Sangkuriang mengira ia gagal. Ia murka, menjebol bendungan sehingga danau surut, lalu menendang perahunya hingga terbalik. Perahu itu menjadi Gunung Tangkuban Parahu, dan Sangkuriang pun menghilang."],
    meta:[["Tempat","Timur Bandung"],["Tokoh","Sangkuriang, Dayang Sumbi"],["Kejadian","Fajar palsu dan perahu terbalik"]],
    fact:"Ranting dan daun sisa tebangan menjadi Gunung Burangrang, dan tunggul pohonnya menjadi Bukit Tunggul."
  }
];
let ci = 0;
const tabs = $('tabs');
chapters.forEach((_, i) => {
  const b = document.createElement('button');
  b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = 'Bab ' + (i + 1);
  b.addEventListener('click', () => show(i));
  tabs.appendChild(b);
});
function show(i){
  ci = i;
  const c = chapters[i];
  $('ch-no').textContent = 'Bab ' + (i + 1) + ' dari ' + chapters.length;
  $('ch-title').textContent = c.t;
  $('ch-text').innerHTML = '';
  c.p.forEach(t => { const p = document.createElement('p'); p.textContent = t; $('ch-text').appendChild(p); });
  $('ch-fact').innerHTML = '<b>Tahukah kamu?</b><span></span>';
  $('ch-fact').querySelector('span').textContent = c.fact;
  $('ch-meta').innerHTML = '';
  c.meta.forEach(([k, v]) => {
    const d = document.createElement('div');
    d.innerHTML = '<dt></dt><dd></dd>';
    d.querySelector('dt').textContent = k;
    d.querySelector('dd').textContent = v;
    $('ch-meta').appendChild(d);
  });
  $('count').textContent = (i + 1) + ' dari ' + chapters.length;
  $('prev').disabled = i === 0;
  $('next').disabled = i === chapters.length - 1;
  [...tabs.children].forEach((b, k) => b.setAttribute('aria-selected', k === i));
  const img = $('ch-img');
  const f = $('ch-frame');
  f.classList.remove('is-missing'); img.classList.remove('missing');
  img.alt = 'Ilustrasi bab ' + (i + 1) + ': ' + c.t;
  img.src = 'images/' + c.img;
  f.dataset.label = 'images/' + c.img;
  if(img.complete && img.naturalWidth === 0) markMissing(img);
}
$('prev').addEventListener('click', () => show(ci - 1));
$('next').addEventListener('click', () => show(ci + 1));
show(0);

/* ===== 3. Kartu tokoh ===== */
document.querySelectorAll('.flip').forEach(c => c.addEventListener('click', () => c.classList.toggle('on')));

/* ===== 4. Lokasi ===== */
const spots = [
  {t:"Gunung Tangkuban Parahu", p:"Perahu yang ditendang Sangkuriang jatuh tertelungkup dan menjadi Gunung Tangkuban Parahu di Lembang. Gunung api ini memiliki beberapa kawah, di antaranya Kawah Ratu dan Kawah Domas, yang kini menjadi tempat wisata."},
  {t:"Burangrang dan Bukit Tunggul", p:"Ranting dan dedaunan sisa tebangan pohon untuk membuat perahu dipercaya menjadi Gunung Burangrang. Tunggul pohonnya menjadi Bukit Tunggul. Keduanya berada di dekat Tangkuban Parahu."},
  {t:"Danau Bandung purba", p:"Bendungan Sangkuriang di Citarum konon membuat daerah Bandung tergenang. Menurut para ahli geologi, wilayah ini memang pernah menjadi danau purba sebelum surut dan menjadi Cekungan Bandung."}
];
function spot(i){
  document.querySelectorAll('.spot').forEach((s, k) => s.classList.toggle('on', k === i));
  $('info').innerHTML = '<h3></h3><p></p>';
  $('info').querySelector('h3').textContent = spots[i].t;
  $('info').querySelector('p').textContent = spots[i].p;
}
document.querySelectorAll('.spot').forEach(s => s.addEventListener('click', () => spot(+s.dataset.i)));
spot(0);

/* ===== 5. Kuis ===== */
const quiz = [
  {q:"Apa arti nama Tangkuban Parahu dalam bahasa Sunda?", o:["Perahu terbalik","Perahu emas","Perahu layar"], a:0, f:"Tangkuban berarti terbalik."},
  {q:"Siapakah ayah Sangkuriang dalam cerita?", o:["Raja Sunda","Si Tumang","Pemburu desa"], a:1, f:"Si Tumang, anjing yang dibunuh Sangkuriang tanpa ia tahu."},
  {q:"Apa yang ditebarkan Dayang Sumbi agar langit tampak seperti fajar?", o:["Kain merah","Bunga melati","Abu kawah"], a:0, f:"Kain sutra merah di sebelah timur membuat langit tampak memerah."},
  {q:"Sungai apa yang dibendung Sangkuriang dalam legenda?", o:["Brantas","Citarum","Musi"], a:1, f:"Citarum, yang menurut legenda membentuk danau di Bandung."},
  {q:"Pesan moral apa yang paling dekat dengan cerita ini?", o:["Kendalikan amarah dan jaga ucapan","Selalu bepergian jauh","Kekayaan menentukan segalanya"], a:0, f:"Amarah dan ucapan tergesa membawa penyesalan."}
];
let score = 0, answered = 0;
const qbox = $('quiz');
quiz.forEach((it, qi) => {
  const d = document.createElement('div'); d.className = 'q';
  d.innerHTML = '<h3></h3>';
  d.querySelector('h3').textContent = (qi + 1) + '. ' + it.q;
  const fb = document.createElement('p'); fb.className = 'fb';
  it.o.forEach((t, oi) => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = t;
    b.addEventListener('click', () => {
      d.querySelectorAll('.opt').forEach((x, k) => { x.disabled = true; if(k === it.a) x.classList.add('ok'); });
      if(oi === it.a){ score++; fb.textContent = 'Benar. ' + it.f; }
      else { b.classList.add('no'); fb.textContent = 'Belum tepat. ' + it.f; }
      answered++;
      if(answered === quiz.length) $('score').textContent = 'Skormu: ' + score + ' dari ' + quiz.length;
    });
    d.appendChild(b);
  });
  d.appendChild(fb);
  qbox.appendChild(d);
});
const sc = document.createElement('p'); sc.className = 'score'; sc.id = 'score'; qbox.appendChild(sc);