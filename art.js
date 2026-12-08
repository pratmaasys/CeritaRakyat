/* Hanya ilustrasi lanskap untuk bagian Lokasi. Gambar lain memakai foto/gambarmu sendiri. */
const art = {
  lanskap:
    '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<rect width="1600" height="900" fill="url(#skyDawn)"/>' +
    '<circle class="s" cx="1280" cy="330" r="95" opacity=".95"/>' +
    '<g class="p" opacity=".85"><ellipse cx="300" cy="190" rx="90" ry="22"/><ellipse cx="370" cy="175" rx="60" ry="20"/><ellipse cx="1000" cy="150" rx="100" ry="22"/></g>' +
    '<path class="f" d="M120 640L352 400L580 640Z"/>' +
    '<path class="d" d="M440 640L700 330Q800 290 900 330L1160 640Z"/>' +
    '<path d="M706 334Q800 372 894 334" stroke="#f2a93b" stroke-width="8" fill="none"/>' +
    '<path class="f" d="M0 640Q400 580 800 640T1600 620V900H0Z"/>' +
    '<ellipse class="s" cx="1152" cy="690" rx="330" ry="66" opacity=".55"/>' +
    '<path class="d" d="M0 770Q300 700 600 770T1200 760T1600 740V900H0Z"/>' +
    '</svg>'
};

document.querySelectorAll('[data-art]').forEach(el => {
  el.insertAdjacentHTML('afterbegin', art[el.dataset.art]);
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', el.dataset.label || '');
});