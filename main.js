document.getElementById('phone').addEventListener('click', function (e) {
  e.preventDefault();
  var p = ['+7', '917', '540', '9003'];
  this.textContent = p.join(' ');
  this.href = 'tel:' + p.join('');
}, { once: true });

document.querySelectorAll('[data-lang]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    try {
      localStorage.setItem('lang', this.getAttribute('data-lang'));
    } catch (err) {}
    if (location.protocol === 'file:') {
      e.preventDefault();
      location.href = this.getAttribute('href') + 'index.html';
    }
  });
});
