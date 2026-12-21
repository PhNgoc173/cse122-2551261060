
    const phepTinhEl = document.getElementById('phepTinh');
    const ketQuaEl = document.getElementById('ketQua');
    const banPhimEl = document.getElementById('banPhim');

    let bieuThuc = '';
    let vuaTinhXong = false;

    function capNhatManHinh(ketQua = null) {
      phepTinhEl.textContent = bieuThuc
        .replace(/([+\-−×÷])/g, ' $1 ')
        .replace(/\s+/g, ' ')
        .trim();

      if (ketQua !== null) {
        ketQuaEl.textContent = ketQua;
      }
    }

    function tinhAnToan(expr) {
      const chuanHoa = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/%/g, '/100');

      if (!/^[0-9+\-*/().\s]+$/.test(chuanHoa)) {
        throw new Error('Biểu thức không hợp lệ');
      }

      const ketQua = Function('"use strict"; return (' + chuanHoa + ')')();

      if (typeof ketQua !== 'number' || !Number.isFinite(ketQua)) {
        throw new Error('Không thể chia cho 0');
      }

      return Number(ketQua.toFixed(10)).toString();
    }

    banPhimEl.addEventListener('click', (e) => {
      const nut = e.target.closest('button');
      if (!nut) return;

      const action = nut.dataset.action;
      const value = nut.dataset.value;

      if (action === 'clear') {
        bieuThuc = '';
        vuaTinhXong = false;
        capNhatManHinh('0');
        return;
      }

      if (action === 'equal') {
        if (!bieuThuc.trim()) return;
        try {
          const kq = tinhAnToan(bieuThuc);
          capNhatManHinh(kq);
          bieuThuc = kq;
          vuaTinhXong = true;
        } catch {
          ketQuaEl.textContent = 'Lỗi';
          vuaTinhXong = true;
        }
        return;
      }

      if (vuaTinhXong && /[0-9.]/.test(value)) {
        bieuThuc = value;
      } else {
        bieuThuc += value;
      }
      vuaTinhXong = false;
      capNhatManHinh(bieuThuc);
    });