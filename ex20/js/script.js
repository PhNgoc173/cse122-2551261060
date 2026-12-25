const anh = document.getElementById('anh');
const thanhNut = document.getElementById('thanhNut');
const buttons = thanhNut.querySelectorAll('button');

thanhNut.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  buttons.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  anh.className = btn.dataset.fx;
});
