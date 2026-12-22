    const form = document.querySelector('.thanh-nhap');
    const input = form.querySelector('input');
    const ul = document.querySelector('ul');
    const chanTrang = document.querySelector('.chan-trang');

    let danhSach = [
      { ten: 'Đọc chương HTML5 cơ bản', done: true },
      { ten: 'Làm bài tập CSS Grid', done: false },
      { ten: 'Quay video OBS nộp bài', done: false }
    ];

    function capNhatDem() {
      const conLai = danhSach.filter((item) => !item.done).length;
      chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
    }

    function veLai() {
      ul.innerHTML = '';

      danhSach.forEach((item, index) => {
        const li = document.createElement('li');
        if (item.done) li.classList.add('done');

        const oKiem = document.createElement('span');
        oKiem.className = 'o-kiem';

        const tenViec = document.createElement('span');
        tenViec.className = 'ten-viec';
        tenViec.textContent = item.ten;

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';

        li.addEventListener('click', (e) => {
          if (e.target === nutXoa) return;
          danhSach[index].done = !danhSach[index].done;
          veLai();
        });

        nutXoa.addEventListener('click', (e) => {
          e.stopPropagation();
          danhSach.splice(index, 1);
          veLai();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        ul.appendChild(li);
      });

      capNhatDem();
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ten = input.value.trim();
      if (!ten) return;

      danhSach.push({ ten, done: false });
      input.value = '';
      veLai();
    });

    veLai();