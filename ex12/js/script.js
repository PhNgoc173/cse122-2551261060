
const formLich = document.getElementById("form-lich");

const namHienThi = document.getElementById("nam");
const thangHienThi = document.getElementById("thang");
const ngayHienThi = document.getElementById("ngay");
const thuHienThi = document.getElementById("thu");
const loiChao = document.getElementById("loi-chao");
const thongBao = document.getElementById("thong-bao");

// Lay loi chao theo gio hien tai
function hienThiLoiChao() {
    const gio = new Date().getHours();

    if (gio >= 5 && gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio >= 12 && gio < 17) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

// Hien thi ngay thang nam
function hienThiLich(date) {
    namHienThi.textContent = date.getFullYear();

    thangHienThi.textContent = "Tháng " + (date.getMonth() + 1);

    ngayHienThi.textContent = date.getDate();

    const thu = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(date);

    thuHienThi.textContent =
        thu.charAt(0).toUpperCase() + thu.slice(1);
}

// Xu ly su kien form
formLich.addEventListener("submit", function(event) {
    event.preventDefault();

    const ngay = Number(document.getElementById("nhap-ngay").value);
    const thang = Number(document.getElementById("nhap-thang").value);
    const nam = Number(document.getElementById("nhap-nam").value);

    // Kiem tra du lieu
    const date = new Date(nam, thang - 1, ngay);

    if (
        date.getFullYear() !== nam ||
        date.getMonth() !== thang - 1 ||
        date.getDate() !== ngay
    ) {
        thongBao.textContent = "Ngày, tháng, năm không hợp lệ!";
        return;
    }

    thongBao.textContent = "";

    hienThiLich(date);
});

// Hien thi ngay hien tai khi mo trang
const homNay = new Date();

document.getElementById("nhap-ngay").value = homNay.getDate();
document.getElementById("nhap-thang").value = homNay.getMonth() + 1;
document.getElementById("nhap-nam").value = homNay.getFullYear();

hienThiLich(homNay);
hienThiLoiChao();
