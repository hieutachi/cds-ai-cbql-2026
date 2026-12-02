/* Executive Home Dashboard (KPI Strip + 4-Tile Bento + Numbered Sessions) & Catalog */
(() => {
  'use strict';
  const H = window.Hub;

  const PRIORITY_MAP = {
    admin: ['b03', 'b05', 'b08'],
    hr: ['b02', 'b01', 'b08'],
    academic: ['b06', 'b07', 'b05'],
    data: ['b04', 'b06', 'b01'],
    quality: ['b06', 'b07', 'b08'],
    ai: ['b05', 'b06', 'b07'],
    security: ['b04', 'b05', 'b02'],
    smart: ['b07', 'b08', 'b06']
  };

  function cardHTML(session, profile) {
    const done = H.state.done.includes(session.id);
    const saved = H.state.bookmarks.includes(session.id);
    const num = String(session.session).padStart(2, '0');
    return `
      <article class="card${done ? ' is-done' : ''}">
        <div class="card-head">
          <span class="num-badge">${done ? '✓' : num}</span>
          <span class="card-meta">Ngày ${session.day} · Buổi ${session.session} · ${session.minutes}′</span>
        </div>
        <h3><a href="#${session.id}">${H.esc(session.title)}</a></h3>
        <p class="muted">${H.esc(session.intro)}</p>
        <div class="pill-row">
          ${done ? '<span class="pill done">Hoàn thành</span>' : ''}
          ${saved ? '<span class="pill warn">Xem lại sau</span>' : ''}
          ${profile ? `<span class="pill">${H.esc(H.levels[profile.level])}</span>` : ''}
        </div>
        <div class="actions">
          <a class="btn primary" href="#${session.id}">Vào học &amp; thực hành →</a>
        </div>
      </article>
    `;
  }

  H.home = function (root) {
    const p = H.state.profile || { level: 'thpt', role: 'ht', readiness: 'starter', priority: 'admin', name: '', goal: '' };
    const doneCount = H.state.done.length;
    const pct = H.sessions.length ? Math.round((doneCount / H.sessions.length) * 100) : 0;
    const pfTotal = (H.portfolio?.length || 7) + 1;
    const pfDone = H.state.portfolioDone?.length || 0;
    const recIds = PRIORITY_MAP[p.priority] || ['b01', 'b05', 'b06'];
    const recommended = H.sessions.filter(s => recIds.includes(s.id));
    const nextSession = H.sessions.find(s => !H.state.done.includes(s.id)) || H.sessions[0];

    root.innerHTML = `
      <section class="hero-panel stack">
        <p class="eyebrow">Bàn học điều hành · ${H.esc(H.levels[p.level])} · ${H.esc(H.roles[p.role])}</p>
        <h1>${p.name ? `Xin chào, ${H.esc(p.name)}` : 'Sổ tay Chuyển đổi số & AI cho CBQL'}</h1>
        <p class="muted">Chương trình 04 ngày / 08 buổi / 32 tiết thiết kế riêng cho cán bộ quản lý giáo dục: đọc đúng góc nhìn theo vai trò, thực hành trên dữ liệu giả lập và tra cứu quanh năm với Trợ lý số THPT.</p>

        <div class="hero-kpis">
          <div class="hero-kpi">
            <small>Tiến độ 08 buổi học</small>
            <strong>${doneCount} / ${H.sessions.length} buổi (${pct}%)</strong>
            <div class="progress-bar" aria-label="Tiến độ học tập ${pct}%"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="hero-kpi">
            <small>Hồ sơ minh chứng</small>
            <strong>${pfDone} / ${pfTotal} sản phẩm</strong>
          </div>
          <div class="hero-kpi">
            <small>Trọng tâm ưu tiên</small>
            <strong>${H.esc(H.priorities[p.priority])}</strong>
          </div>
        </div>

        ${p.goal ? `<div class="callout info"><strong>Mục tiêu của bạn:</strong> ${H.esc(p.goal)}</div>` : ''}

        <div class="actions">
          <a class="btn primary" href="#${nextSession.id}">Tiếp tục: Buổi ${nextSession.session} — ${H.esc(nextSession.title)} →</a>
          <a class="btn" href="#agent-lab">Mở AI Agent Lab (8 Case)</a>
          <a class="btn" href="#assistant">Mở Trợ lý số THPT</a>
          <a class="btn" href="#profile">Đổi cấp học / vai trò</a>
        </div>
      </section>

      <section class="bento-strip" aria-label="Truy cập nhanh công cụ điều hành">
        <a class="bento-tile" href="#agent-lab">
          <span class="bento-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg></span>
          <strong>AI Agent Lab (Module 2)</strong>
          <span>8 Case Study, 54 Prompt chuẩn &amp; Bộ dữ liệu THPT Minh Khai Xanh</span>
        </a>
        <a class="bento-tile" href="#assistant">
          <span class="bento-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg></span>
          <strong>Trợ lý số THPT (7 ngăn)</strong>
          <span>Ẩn danh AI, Sổ eOffice, Tổ hợp lớp 10, 6 SOP &amp; Lịch việc 12 tháng</span>
        </a>
        <a class="bento-tile" href="#assistant">
          <span class="bento-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
          <strong>10 Prompt &amp; An toàn AI</strong>
          <span>Sao chép 1 chạm R-C-T-I-F, Đèn Xanh–Vàng–Đỏ &amp; Luật 91/2025</span>
        </a>
        <a class="bento-tile" href="./resources/index.html">
          <span class="bento-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
          <strong>Kho biểu mẫu &amp; CSV</strong>
          <span>Tải nhanh dữ liệu giả lập, Kanban, Rubric 40/60 &amp; Đề án 6 phần</span>
        </a>
      </section>

      <section class="stack">
        <div class="section-head">
          <div>
            <p class="eyebrow" style="margin:0 0 .2rem">Đề xuất theo hồ sơ của bạn</p>
            <h2>Buổi học trọng tâm cho "${H.esc(H.priorities[p.priority])}"</h2>
          </div>
          <a class="btn ghost" href="#catalog">Xem tất cả 8 buổi →</a>
        </div>
        <div class="grid">${recommended.map(s => cardHTML(s, p)).join('')}</div>
      </section>

      <section class="stack">
        <div class="section-head">
          <div>
            <p class="eyebrow" style="margin:0 0 .2rem">Chương trình bồi dưỡng 04 ngày</p>
            <h2>Toàn bộ lộ trình 08 buổi học &amp; thực hành</h2>
          </div>
        </div>
        <div class="grid">${H.sessions.map(s => cardHTML(s, p)).join('')}</div>
      </section>
    `;
  };

  H.catalog = function (root) {
    const p = H.state.profile || { level: 'thpt', role: 'ht' };
    root.innerHTML = `
      <section class="stack">
        <p class="eyebrow">Danh mục chương trình</p>
        <h1>Lộ trình 08 buổi học &amp; thực hành</h1>
        <p class="muted">Tìm theo từ khóa (ví dụ: RACI, Kanban, NotebookLM, Dashboard, AI Skill, đề án) hoặc lọc theo ngày học.</p>
        <div class="toolbar">
          <input id="cat-q" type="search" placeholder="Tìm chủ đề, sản phẩm, từ khóa..." aria-label="Tìm kiếm buổi học">
          <select id="cat-day" aria-label="Lọc theo ngày">
            <option value="">Tất cả 4 ngày</option>
            <option value="1">Ngày 1 (Buổi 1–2)</option>
            <option value="2">Ngày 2 (Buổi 3–4)</option>
            <option value="3">Ngày 3 (Buổi 5–6)</option>
            <option value="4">Ngày 4 (Buổi 7–8)</option>
          </select>
          <select id="cat-filter" aria-label="Lọc theo trạng thái">
            <option value="all">Tất cả trạng thái</option>
            <option value="todo">Chưa hoàn thành</option>
            <option value="done">Đã hoàn thành</option>
            <option value="bookmarked">Đã đánh dấu ★</option>
          </select>
        </div>
        <div id="cat-grid" class="grid"></div>
      </section>
    `;

    const qEl = root.querySelector('#cat-q');
    const dayEl = root.querySelector('#cat-day');
    const filterEl = root.querySelector('#cat-filter');
    const grid = root.querySelector('#cat-grid');

    function draw() {
      const q = qEl.value.trim().toLowerCase();
      const day = dayEl.value;
      const mode = filterEl.value;
      const filtered = H.sessions.filter(s => {
        if (day && String(s.day) !== day) return false;
        if (mode === 'done' && !H.state.done.includes(s.id)) return false;
        if (mode === 'todo' && H.state.done.includes(s.id)) return false;
        if (mode === 'bookmarked' && !H.state.bookmarks.includes(s.id)) return false;
        if (!q) return true;
        const lesson = window.LESSONS?.[s.id] || {};
        const hay = [s.title, s.intro, s.module, ...s.topics, ...s.portfolio, lesson.core || '', lesson.product || ''].join(' ').toLowerCase();
        return hay.includes(q);
      });
      grid.innerHTML = filtered.length
        ? filtered.map(s => cardHTML(s, p)).join('')
        : '<p class="muted">Không tìm thấy buổi học khớp bộ lọc hiện tại.</p>';
    }

    qEl.oninput = draw;
    dayEl.onchange = draw;
    filterEl.onchange = draw;
    draw();
  };
})();
