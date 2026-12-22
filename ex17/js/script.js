const form = document.querySelector('.the-dk');
const hoTen = document.getElementById('hoTen');
const email = document.getElementById('email');
const matKhau = document.getElementById('matKhau');
const xacNhan = document.getElementById('xacNhan');

const tbHoTen = document.getElementById('tbHoTen');
const tbEmail = document.getElementById('tbEmail');
const tbMatKhau = document.getElementById('tbMatKhau');
const tbXacNhan = document.getElementById('tbXacNhan');

function hienTrangThai(input, tb, hopLe, thongBao) {
  input.classList.remove('loi', 'ok');
  tb.classList.remove('loi', 'ok');

  if (hopLe) {
    input.classList.add('ok');
    tb.classList.add('ok');
    tb.textContent = '✓ Hợp lệ';
  } else {
    input.classList.add('loi');
    tb.classList.add('loi');
    tb.textContent = '✗ ' + thongBao;
  }
  return hopLe;
}

function kiemTraHoTen() {
  const v = hoTen.value.trim();
  if (!v) return hienTrangThai(hoTen, tbHoTen, false, 'Họ và tên không được để trống');
  if (v.length < 2) return hienTrangThai(hoTen, tbHoTen, false, 'Họ và tên phải có ít nhất 2 ký tự');
  return hienTrangThai(hoTen, tbHoTen, true);
}

function kiemTraEmail() {
  const v = email.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!v) return hienTrangThai(email, tbEmail, false, 'Email không được để trống');
  if (!v.includes('@')) return hienTrangThai(email, tbEmail, false, 'Email không hợp lệ (thiếu @)');
  if (!regex.test(v)) return hienTrangThai(email, tbEmail, false, 'Email không hợp lệ (thiếu tên miền)');
  return hienTrangThai(email, tbEmail, true);
}

function kiemTraMatKhau() {
  const v = matKhau.value;
  if (!v) return hienTrangThai(matKhau, tbMatKhau, false, 'Mật khẩu không được để trống');
  if (v.length < 6) return hienTrangThai(matKhau, tbMatKhau, false, 'Mật khẩu phải có ít nhất 6 ký tự');
  return hienTrangThai(matKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
  const v = xacNhan.value;
  if (!v) return hienTrangThai(xacNhan, tbXacNhan, false, 'Xác nhận mật khẩu không được để trống');
  if (v !== matKhau.value) return hienTrangThai(xacNhan, tbXacNhan, false, 'Mật khẩu xác nhận không khớp');
  return hienTrangThai(xacNhan, tbXacNhan, true);
}

hoTen.addEventListener('input', kiemTraHoTen);
email.addEventListener('input', kiemTraEmail);
matKhau.addEventListener('input', () => {
  kiemTraMatKhau();
  if (xacNhan.value) kiemTraXacNhan();
});
xacNhan.addEventListener('input', kiemTraXacNhan);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const k1 = kiemTraHoTen();
  const k2 = kiemTraEmail();
  const k3 = kiemTraMatKhau();
  const k4 = kiemTraXacNhan();
  if (k1 && k2 && k3 && k4) {
    alert('Đăng ký thành công');
  }
});