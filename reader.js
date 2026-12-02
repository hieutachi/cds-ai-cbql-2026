/* Reader-First, Role-Adaptive Session Experience for School Leaders */
(() => {
  'use strict';
  const H = window.Hub;

  const SHORT_ROLES = {
    ht: 'Hiệu trưởng',
    pht: 'Phó Hiệu trưởng',
    tt: 'Tổ trưởng CM',
    it: 'Phụ trách CNTT',
    cv: 'Chuyên viên',
    gv: 'GV nòng cốt',
    other: 'Quản lý khác'
  };

  H.reader = function (root, session) {
    const lesson = window.LESSONS?.[session.id];
    const p = H.state.profile || { level: 'th', role: 'ht', readiness: 'starter' };
    let activeLevel = p.level || 'th';
    let activeRole = p.role || 'ht';
    const idx = H.sessions.findIndex(s => s.id === session.id);
    const prev = H.sessions[idx - 1];
    const next = H.sessions[idx + 1];

    if (!lesson) {
      root.innerHTML = `<section class="panel"><h1>Thiếu nội dung chi tiết cho ${H.esc(session.id)}</h1><p>Hãy kiểm tra tệp lessons.js nằm cùng thư mục.</p></section>`;
      return;
    }

    const done = H.state.done.includes(session.id);
    const saved = H.state.bookmarks.includes(session.id);

    const levelOptions = Object.entries(H.levels)
      .map(([k, v]) => `<option value="${k}"${k === activeLevel ? ' selected' : ''}>${H.esc(v)}</option>`)
      .join('');

    const roleTabs = Object.entries(SHORT_ROLES)
      .map(([k, label]) => `<button type="button" class="role-tab" data-role="${k}" aria-pressed="${k === activeRole}">${H.esc(label)}</button>`)
      .join('');

    const takeaways = Array.isArray(lesson.takeaways) && lesson.takeaways.length ? lesson.takeaways : session.outcomes;

    root.innerHTML = `
      <article class="stack">
        <section class="panel stack">
          <div class="bar-between">
            <p class="eyebrow" style="margin:0">Ngày ${session.day} · Buổi ${session.session} · ${H.esc(session.module)}</p>
            <span class="pill">${H.esc(H.levels[activeLevel])} · ${H.esc(SHORT_ROLES[activeRole])}</span>
          </div>
          <h1>${H.esc(session.title)}</h1>
          <p class="muted">${H.esc(lesson.time)} · Chuẩn bị trước: ${H.esc(lesson.prerequisite)}</p>
          <p>${H.esc(lesson.why)}</p>
          <div class="actions">
            <button type="button" id="btn-done" class="${done ? 'primary' : ''}" aria-pressed="${done}">${done ? '✓ Đã hoàn thành buổi này' : 'Đánh dấu hoàn thành'}</button>
            <button type="button" id="btn-save" aria-pressed="${saved}">${saved ? '★ Đã đánh dấu xem lại' : '☆ Đánh dấu xem lại'}</button>
            <a class="btn ghost" href="#portfolio">Hồ sơ minh chứng</a>
            <a class="btn ghost" href="./resources/index.html">Tải biểu mẫu</a>
          </div>
        </section>

        <section class="panel stack">
          <p class="eyebrow">Phần 1 · Bức tranh chung của nhà trường</p>
          <h2>Tình huống thực tế mở đầu</h2>
          <div class="scenario-box">${H.esc(lesson.sharedScenario || session.intro)}</div>
          <h3>Nguyên tắc cốt lõi cần nắm vững</h3>
          <p>${H.esc(lesson.core)}</p>
          <h3>Ba điểm nhớ nhanh</h3>
          <ul class="takeaway-list">${takeaways.map(t => `<li>${H.esc(t)}</li>`).join('')}</ul>
        </section>

        <section class="panel stack">
          <p class="eyebrow">Phần 2 · Cùng một tình huống — Khác cách xử lý theo vai trò</p>
          <h2>Góc nhìn &amp; Phương pháp cho vai trò của bạn</h2>
          <p class="muted">Đang hiển thị theo vai trò trong hồ sơ của bạn. Bạn có thể bấm sang các vai trò khác để hiểu áp lực và cách phối hợp của đồng nghiệp trong cùng tình huống trên.</p>
          <div class="role-tabs" role="group" aria-label="Chọn vai trò để xem góc nhìn xử lý">${roleTabs}</div>
          <div id="role-lens-mount" class="role-grid"></div>
        </section>

        <section class="panel stack">
          <p class="eyebrow">Phần 3 · Thực hành theo bối cảnh cấp học</p>
          <div class="bar-between">
            <h2 style="margin:0">Phòng thực hành tương tác</h2>
            <label class="inline-select">
              <span>Cấp học:</span>
              <select id="lab-level">${levelOptions}</select>
            </label>
          </div>
          <div class="callout info" id="level-case"></div>
          <h3>Gợi ý các bước thực hiện</h3>
          <ul class="list-clean">${lesson.practice.map(pr => `<li>${H.esc(pr)}</li>`).join('')}</ul>
          <p class="muted"><strong>Ví dụ thực tế:</strong> ${H.esc(lesson.example)}</p>
          <p><strong>Sản phẩm đầu ra của buổi học:</strong> ${H.esc(lesson.product)}</p>
          <div id="lab-mount"></div>
        </section>

        <section class="panel stack">
          <p class="eyebrow">Phần 4 · An toàn triển khai &amp; Tự kiểm tra</p>
          <div class="callout">
            <strong>Lưu ý pháp lý &amp; bảo vệ dữ liệu:</strong> ${H.esc(lesson.risk)}
          </div>
          <h3>Tiêu chí rà soát nhanh trước khi hoàn tất sản phẩm</h3>
          <ul class="list-clean">${lesson.check.map(c => `<li>${H.esc(c)}</li>`).join('')}</ul>
          <details>
            <summary>Tình huống tự kiểm: ${H.esc(lesson.question)}</summary>
            <p><strong>Gợi ý phân tích:</strong> ${H.esc(lesson.answer)}</p>
          </details>
          <details>
            <summary>Dành cho đội ngũ nòng cốt muốn mở rộng sâu hơn</summary>
            <p>${H.esc(lesson.extension)}</p>
          </details>
          <details>
            <summary>Tài liệu tham chiếu của buổi học (${session.sources.length} nguồn)</summary>
            <ul class="list-clean">${session.sources.map(s => `<li><strong>${H.esc(s.file)}</strong> — ${H.esc(s.locator)}</li>`).join('')}</ul>
          </details>
        </section>

        <section class="panel stack">
          <h2><label for="session-note">Ghi chú &amp; Kế hoạch áp dụng tại đơn vị (Buổi ${session.session})</label></h2>
          <textarea id="session-note" rows="4" maxlength="100000" placeholder="Ghi lại việc cụ thể bạn sẽ làm ngay trong tuần đầu khi trở lại trường...">${H.esc(H.state.notes[session.id] || '')}</textarea>
          <small id="note-status" class="muted" role="status">Tự động lưu trên trình duyệt của bạn.</small>
        </section>

        <nav class="actions" style="justify-content:space-between" aria-label="Chuyển buổi học">
          ${prev ? `<a class="btn" href="#${prev.id}">← Buổi ${prev.session}: ${H.esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="btn primary" href="#${next.id}">Buổi ${next.session}: ${H.esc(next.title)} →</a>` : '<a class="btn primary" href="#portfolio">Hoàn tất &amp; Mở Hồ sơ minh chứng →</a>'}
        </nav>
      </article>
    `;

    const roleMount = root.querySelector('#role-lens-mount');
    const tabButtons = root.querySelectorAll('.role-tab');

    function mountRole(roleKey) {
      activeRole = roleKey;
      tabButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.role === roleKey)));
      const lens = lesson.roleLens?.[roleKey];
      const roleTitle = H.roles[roleKey] || SHORT_ROLES[roleKey] || '';
      if (!lens) {
        roleMount.innerHTML = `<div class="role-card"><strong>Vai trò ${H.esc(roleTitle)}</strong><p>${H.esc(lesson.roleTasks?.[roleKey] || '')}</p></div>`;
        return;
      }
      roleMount.innerHTML = `
        <div class="role-card">
          <span class="role-step">01 · Tình huống trực tiếp đối mặt</span>
          <h3>Góc nhìn của ${H.esc(roleTitle)}</h3>
          <p>${H.esc(lens.pressure)}</p>
        </div>
        <div class="role-card role-card-accent">
          <span class="role-step">02 · Phương pháp xử lý phù hợp</span>
          <h3>Cách tiếp cận khuyến nghị</h3>
          <p>${H.esc(lens.approach)}</p>
        </div>
        <div class="role-card">
          <span class="role-step">03 · Việc làm ngay tại đơn vị</span>
          <h3>Bước đầu tiên trong tuần</h3>
          <p>${H.esc(lens.action)}</p>
        </div>
      `;
    }

    tabButtons.forEach(btn => {
      btn.onclick = () => mountRole(btn.dataset.role);
    });
    mountRole(activeRole);

    const levelSelect = root.querySelector('#lab-level');
    const caseBox = root.querySelector('#level-case');
    const labMount = root.querySelector('#lab-mount');

    function mountLevel(lvl) {
      activeLevel = lvl;
      caseBox.innerHTML = `<strong>Bối cảnh cấp ${H.esc(H.levels[lvl])}:</strong> ${H.esc(lesson.cases?.[lvl] || '')}`;
      if (typeof window.openLab === 'function') {
        window.openLab(labMount, session.id, lvl);
      } else {
        labMount.textContent = 'Không nạp được mô-đun phòng thực hành (labs.js).';
      }
    }

    levelSelect.onchange = () => mountLevel(levelSelect.value);
    mountLevel(activeLevel);

    const btnDone = root.querySelector('#btn-done');
    btnDone.onclick = () => {
      if (H.state.done.includes(session.id)) H.state.done = H.state.done.filter(id => id !== session.id);
      else H.state.done = [...H.state.done, session.id];
      H.save();
      H.render();
    };

    const btnSave = root.querySelector('#btn-save');
    btnSave.onclick = () => {
      if (H.state.bookmarks.includes(session.id)) H.state.bookmarks = H.state.bookmarks.filter(id => id !== session.id);
      else H.state.bookmarks = [...H.state.bookmarks, session.id];
      H.save();
      H.render();
    };

    const noteEl = root.querySelector('#session-note');
    const noteStatus = root.querySelector('#note-status');
    noteEl.oninput = () => {
      H.state.notes[session.id] = noteEl.value;
      noteStatus.textContent = H.save() ? 'Đã lưu ghi chú trên máy.' : 'Chưa lưu được trên máy — hãy xuất JSON ở Hồ sơ minh chứng.';
    };
  };
})();
