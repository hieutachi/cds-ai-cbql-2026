/* Portfolio Tracker (P1–P7 + B7 distinct evidence) + JSON Export/Import + Print */
(() => {
  'use strict';
  const H = window.Hub;

  H.portfolio = function (root) {
    const p = H.state.profile || { level: 'th', role: 'ht', name: '' };
    const totalCount = H.portfolio.length + 1; // P1..P7 + B7 separate evidence
    const checkedCount = H.state.portfolioDone.length;
    const pct = Math.round((checkedCount / totalCount) * 100);

    const cards = H.portfolio.map((item, idx) => {
      const checked = H.state.portfolioDone.includes(item.id);
      const sessionId = item.id === 'P7' ? 'b08' : `b0${idx + 1}`;
      return `
        <article class="card${checked ? ' is-done' : ''}">
          <div class="card-meta">${H.esc(item.id)} · Gắn với Buổi ${sessionId.slice(1)}</div>
          <h3>${H.esc(item.title)}</h3>
          <ul class="list-clean">${item.items.map(x => `<li>${H.esc(x)}</li>`).join('')}</ul>
          <label class="check-line">
            <input type="checkbox" data-pid="${H.esc(item.id)}"${checked ? ' checked' : ''}>
            <span>Đã hoàn thiện và lưu sản phẩm</span>
          </label>
          <div class="actions">
            <a class="btn ghost" href="#${sessionId}">Mở phòng thực hành Buổi ${sessionId.slice(1)}</a>
          </div>
        </article>
      `;
    }).join('');

    const b7Checked = H.state.portfolioDone.includes('B7');
    const b7Card = `
      <article class="card${b7Checked ? ' is-done' : ''}">
        <div class="card-meta">Sản phẩm thực hành Buổi 07</div>
        <h3>Phiếu đánh giá giờ dạy (20 điểm) &amp; Lộ trình 3 giai đoạn</h3>
        <ul class="list-clean">
          <li>Phiếu dự giờ tập trung vào hiệu quả học tập của học sinh khi ứng dụng CNTT/AI.</li>
          <li>Khung lộ trình Nền tảng – Thí điểm – Nhân rộng làm chất liệu cho Đề án cuối khóa.</li>
        </ul>
        <label class="check-line">
          <input type="checkbox" data-pid="B7"${b7Checked ? ' checked' : ''}>
          <span>Đã hoàn thành sản phẩm Buổi 7</span>
        </label>
        <div class="actions">
          <a class="btn ghost" href="#b07">Mở phòng thực hành Buổi 07</a>
        </div>
      </article>
    `;

    root.innerHTML = `
      <section class="panel stack">
        <p class="eyebrow">Hồ sơ học tập cá nhân</p>
        <h1>Theo dõi minh chứng &amp; Sao lưu tiến độ</h1>
        <p class="muted">Tổng hợp 07 nhóm sản phẩm đầu ra (P1–P7) cùng phiếu dự giờ và lộ trình của Buổi 7 để bạn đối chiếu đầy đủ trước khi nộp hoàn tất khóa bồi dưỡng.</p>
        <div class="callout info">
          <strong>Cơ cấu đánh giá kết quả khóa học:</strong>
          40% Đánh giá quá trình (trong nhóm: tiến độ &amp; đầy đủ 30%, chính xác pháp lý &amp; an toàn dữ liệu 30%, phù hợp cấp học 40%) và
          60% Đề án cuối khóa 2026–2030 (trong nhóm: căn cứ pháp lý 20%, mục tiêu SMART &amp; giảm tải 35%, khả thi &amp; bảo vệ dữ liệu 30%, trình bày 15%).
        </div>
        <div><strong>Tiến độ minh chứng: ${checkedCount}/${totalCount} (${pct}%)</strong></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="actions">
          <button type="button" id="pf-export" class="primary">Xuất bản sao tiến độ (.json)</button>
          <label class="file-label">Nhập bản sao (.json)<input id="pf-import" type="file" accept="application/json,.json"></label>
          <button type="button" id="pf-print" class="ghost">In tổng hợp hồ sơ</button>
        </div>
        <small id="pf-status" class="muted" role="status"></small>
      </section>

      <section class="grid">${cards}${b7Card}</section>
    `;

    const status = root.querySelector('#pf-status');
    root.querySelectorAll('input[data-pid]').forEach(cb => {
      cb.onchange = () => {
        const id = cb.dataset.pid;
        if (cb.checked) H.state.portfolioDone = [...new Set([...H.state.portfolioDone, id])];
        else H.state.portfolioDone = H.state.portfolioDone.filter(x => x !== id);
        H.save();
        H.render();
      };
    });

    root.querySelector('#pf-export').onclick = () => {
      const blob = new Blob([JSON.stringify(H.state, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ho-so-hoc-tap-${p.level || 'cbql'}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      status.textContent = 'Đã xuất bản sao JSON. Hãy lưu tệp này nếu bạn chuyển sang máy tính khác.';
    };

    root.querySelector('#pf-import').onchange = async event => {
      const file = event.target.files[0];
      event.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        H.restore(parsed);
        H.render();
        status.textContent = 'Đã khôi phục tiến độ và ghi chú từ bản sao JSON.';
      } catch {
        status.textContent = 'Không nhập được: tệp không đúng định dạng bản sao của Sổ tay học tập. Dữ liệu hiện tại được giữ nguyên.';
      }
    };

    root.querySelector('#pf-print').onclick = () => window.print();
  };
})();
