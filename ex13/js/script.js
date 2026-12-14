
function hienThiSo(id, so) {
    let anh = document.getElementById(id);
    anh.src = "images/" + so + ".gif";
}

function capNhatDongHo() {
    let thoiGian = new Date();

    let gio = thoiGian.getHours();
    let phut = thoiGian.getMinutes();
    let giay = thoiGian.getSeconds();

    // Tach chu so hang chuc va hang don vi
    let gio1 = Math.floor(gio / 10);
    let gio2 = gio % 10;

    let phut1 = Math.floor(phut / 10);
    let phut2 = phut % 10;

    let giay1 = Math.floor(giay / 10);
    let giay2 = giay % 10;

    // Hien thi cac chu so
    hienThiSo("hour1", String(gio1).padStart(2, "0"));
    hienThiSo("hour2", String(gio2).padStart(2, "0"));

    hienThiSo("minute1", String(phut1).padStart(2, "0"));
    hienThiSo("minute2", String(phut2).padStart(2, "0"));

    hienThiSo("second1", String(giay1).padStart(2, "0"));
    hienThiSo("second2", String(giay2).padStart(2, "0"));

    // Loi chao theo gio
    let loiChao = document.getElementById("greeting");

    if (gio >= 5 && gio < 12) {
        loiChao.innerHTML = "Chào buổi sáng";
    } else if (gio >= 12 && gio < 18) {
        loiChao.innerHTML = "Chào buổi chiều";
    } else {
        loiChao.innerHTML = "Chào buổi tối";
    }
}

// Cap nhat dong ho moi giay
capNhatDongHo();
setInterval(capNhatDongHo, 1000);
