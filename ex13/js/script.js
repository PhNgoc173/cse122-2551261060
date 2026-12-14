
// Cac thanh LED cua tung chu so
const bangChuSo = {
    0: ["a", "b", "c", "d", "e", "f"],
    1: ["b", "c"],
    2: ["a", "b", "g", "e", "d"],
    3: ["a", "b", "c", "d", "g"],
    4: ["f", "g", "b", "c"],
    5: ["a", "f", "g", "c", "d"],
    6: ["a", "f", "g", "e", "c", "d"],
    7: ["a", "b", "c"],
    8: ["a", "b", "c", "d", "e", "f", "g"],
    9: ["a", "b", "c", "d", "f", "g"]
};

// Tao cac thanh LED cho moi chu so
function taoChuSo() {
    const cacChuSo = document.querySelectorAll(".chu-so");

    cacChuSo.forEach(chuSo => {
        const cacThanh = ["a", "b", "c", "d", "e", "f", "g"];

        cacThanh.forEach(tenThanh => {
            const thanh = document.createElement("div");

            thanh.className = "thanh " + tenThanh;

            chuSo.appendChild(thanh);
        });
    });
}

// Hien thi mot chu so
function hienThiChuSo(element, giaTri) {
    const cacThanh = element.querySelectorAll(".thanh");

    cacThanh.forEach(thanh => {
        thanh.classList.remove("bat");
    });

    const cacThanhBat = bangChuSo[giaTri];

    cacThanh.forEach(thanh => {
        if (cacThanhBat.includes(thanh.classList[1])) {
            thanh.classList.add("bat");
        }
    });
}

// Hien thi dong ho
function capNhatDongHo() {
    const now = new Date();

    const gio = String(now.getHours()).padStart(2, "0");
    const phut = String(now.getMinutes()).padStart(2, "0");
    const giay = String(now.getSeconds()).padStart(2, "0");

    const thoiGian = gio + phut + giay;

    const cacChuSo = document.querySelectorAll(".chu-so");

    cacChuSo.forEach((chuSo, index) => {
        hienThiChuSo(chuSo, thoiGian[index]);
    });

    // Cap nhat loi chao
    const loiChao = document.getElementById("loi-chao");
    const gioHienTai = now.getHours();

    if (gioHienTai >= 5 && gioHienTai < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gioHienTai >= 12 && gioHienTai < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

// Khoi tao dong ho
taoChuSo();
capNhatDongHo();

// Cap nhat moi giay
setInterval(capNhatDongHo, 1000);
