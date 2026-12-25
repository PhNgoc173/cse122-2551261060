const congGat = document.getElementById('congGat');
const ghiChu = document.getElementById('ghiChu');

function capNhatGhiChu() {
  const dangToi = document.body.classList.contains('toi');
  ghiChu.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

congGat.addEventListener('click', () => {
  document.body.classList.toggle('toi');
  capNhatGhiChu();
});

capNhatGhiChu();
