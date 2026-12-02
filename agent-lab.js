/* AI AGENT LAB – Phòng thực hành điều hành nhà trường bằng AI (Module 2 · Buổi 1 & Buổi 2)
 * Tích hợp trực tiếp vào Learner Hub tại #agent-lab và #agent-lab/<case-id>
 */
(() => {
  'use strict';
  const H = window.Hub;
  const STORE_KEY = 'hn2026.agentlab.v1';

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { doneCases: [], checks: {} };
  }

  let prog = loadProgress();
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(prog)); } catch {}
  }

  function copyText(text, btn) {
    const prev = btn.textContent;
    const ok = () => {
      btn.textContent = 'Đã sao chép ✓';
      setTimeout(() => { btn.textContent = prev; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, () => { btn.textContent = 'Chọn văn bản để chép'; });
    } else {
      btn.textContent = 'Chọn văn bản để chép';
    }
  }

  H.agentLab = function (root, subId) {
    const data = window.AGENT_LAB_DATA;
    if (!data || !Array.isArray(data.cases)) {
      root.innerHTML = '<section class="panel"><h1>Chưa nạp được dữ liệu AI Agent Lab</h1></section>';
      return;
    }

    let filterSession = 'all';
    let activeTab = 'input';

    function renderOverview() {
      const total = data.cases.length;
      const doneCount = prog.doneCases.filter(id => data.cases.some(c => c.id === id)).length;
      const pct = Math.round((doneCount / total) * 100);

      const shown = data.cases.filter(c => filterSession === 'all' || c.session === filterSession);

      const stepPills = data.workflowSteps.map((st, idx) => `
        <div class="card" style="padding:.7rem .8rem;background:var(--surface-2)">
          <div style="font-size:.74rem;font-weight:700;color:var(--cobalt);text-transform:uppercase">Bước ${idx + 1}</div>
          <div style="font-weight:600;font-size:.88rem;margin-top:.15rem">${H.esc(st)}</div>
        </div>
      `).join('');

      const cards = shown.map(c => {
        const isDone = prog.doneCases.includes(c.id);
        const clsBadge = c.session === 'demo' ? 'warn' : (isDone ? 'done' : '');
        return `
          <article class="card stack" style="justify-content:space-between">
            <div class="stack" style="gap:.45rem">
              <div class="bar-between">
                <span class="pill ${clsBadge}">${H.esc(c.code)}</span>
                <span class="muted" style="font-size:.8rem">${H.esc(c.level)} · ${H.esc(c.duration)}</span>
              </div>
              <h3 style="margin:.1rem 0">${H.esc(c.title)}</h3>
              <p class="muted" style="font-size:.9rem;margin:0">${H.esc(c.summary)}</p>
              <div class="muted" style="font-size:.8rem">${H.esc(c.sessionLabel)} · ${c.prompts.length} Prompt mẫu</div>
            </div>
            <div class="actions" style="margin-top:.5rem">
              <a class="btn primary" href="#agent-lab/${c.id}">${isDone ? 'Xem lại bài ✓' : 'Mở phòng thực hành →'}</a>
              <a class="btn" href="${c.zip}" download>Tải ZIP</a>
            </div>
          </article>
        `;
      }).join('');

      root.innerHTML = `
        <section class="stack">
          <section class="hero-panel stack">
            <p class="eyebrow">Module 2 (Buổi 1 &amp; Buổi 2) · Tài liệu tham khảo thực hành</p>
            <h1>AI Agent Lab – Phòng thực hành điều hành nhà trường bằng AI</h1>
            <p class="muted">Thực hành <strong>giao việc, giám sát, kiểm tra và nghiệm thu AI Agent</strong> như trợ lý điều hành nhà trường — <strong>không cần biết lập trình</strong>. Toàn bộ 08 Case Study và bài Demo tổng hợp dùng chung một trường giả lập thống nhất: <strong>${H.esc(data.school.name)}</strong> (${H.esc(data.school.scale)}).</p>
            <div class="bar-between" style="flex-wrap:wrap;gap:.8rem;margin-top:.25rem">
              <div style="flex:1;min-width:240px">
                <div class="bar-between" style="font-size:.86rem;margin-bottom:.3rem">
                  <span><strong>Tiến độ phòng thực hành:</strong> ${doneCount}/${total} bài hoàn thành</span>
                  <strong>${pct}%</strong>
                </div>
                <div style="height:8px;background:rgba(255,255,255,.18);border-radius:999px;overflow:hidden">
                  <div style="height:100%;width:${pct}%;background:#C59B27;border-radius:999px"></div>
                </div>
              </div>
              <div class="actions">
                <a class="btn primary" href="${data.school.fullZip}" download>Tải trọn bộ DEMO (ZIP tổng) ↓</a>
                <a class="btn" href="./resources/tai-lieu-hieu-truong-ngay-2.html" target="_blank" rel="noopener">Tài liệu đọc Hiệu trưởng (Ngày 2) ↗</a>
                <a class="btn" href="${data.school.dashboardUrl}" target="_blank" rel="noopener">Xem Dashboard mẫu Case 07 ↗</a>
              </div>
            </div>
          </section>

          <div class="grid">
            <section class="panel stack">
              <p class="eyebrow">Trải nghiệm thực hành chuẩn hóa</p>
              <h2>Quy trình 10 bước làm việc với AI Agent</h2>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:.55rem">
                ${stepPills}
              </div>
            </section>
            <section class="panel stack">
              <p class="eyebrow">Bộ dữ liệu giả lập thống nhất (100% phi định danh)</p>
              <h2>Cấu trúc 11 thư mục thực hành</h2>
              <pre style="margin:0;padding:.85rem;border-radius:10px;background:#0B192C;color:#E2E8F0;font-size:.78rem;overflow-x:auto;line-height:1.45">${H.esc(data.folderTree)}</pre>
              <p class="muted" style="font-size:.82rem;margin:0">Nguyên tắc đỏ: <strong>Không sửa tệp gốc (01_..09_)</strong> · <strong>Chỉ ghi sản phẩm vào 10_OUTPUT/</strong> · Mọi văn bản AI tạo ra chỉ là bản dự thảo chờ Hiệu trưởng kiểm duyệt.</p>
            </section>
          </div>

          <section class="panel stack">
            <div class="bar-between" style="flex-wrap:wrap;gap:.65rem">
              <div>
                <p class="eyebrow">Chọn tình huống thực hành</p>
                <h2>08 Case Study &amp; 01 Bài Demo tổng hợp (54 Prompt chuẩn)</h2>
              </div>
              <div class="role-tabs">
                <button type="button" class="role-tab" data-f="all" aria-pressed="${filterSession === 'all'}">Tất cả (9)</button>
                <button type="button" class="role-tab" data-f="b1" aria-pressed="${filterSession === 'b1'}">Buổi 1 · Văn bản &amp; Điều hành (4)</button>
                <button type="button" class="role-tab" data-f="b2" aria-pressed="${filterSession === 'b2'}">Buổi 2 · Tiến độ &amp; Dashboard (4)</button>
                <button type="button" class="role-tab" data-f="demo" aria-pressed="${filterSession === 'demo'}">Demo tổng hợp (1)</button>
              </div>
            </div>
            <div class="grid">${cards}</div>
          </section>

          <section class="panel stack" id="agent-validation-box">
            <p class="eyebrow">Phần 2 · Validation (Kiểm chứng 4 lớp) &amp; Đánh giá nghiệm thu (Module 2 · Mục 5, 6, 7)</p>
            <h2>Kiểm chứng sản phẩm AI Agent &amp; Tự chấm điểm Rubric 100 điểm</h2>
            <p class="muted" style="margin:0">Sau khi AI Agent xuất sản phẩm vào thư mục <code>10_OUTPUT/</code>, Hiệu trưởng chạy <strong>04 Prompt Kiểm chứng (Validation)</strong> dưới đây để bắt lỗi ảo giác, lệch số liệu, sai căn cứ pháp lý (Luật 91/2025/QH15) rồi tự chấm hoặc chấm chéo theo <strong>Rubric 100 điểm</strong>.</p>
            <div class="grid">
              <article class="card stack" style="gap:.45rem">
                <div class="bar-between"><span class="pill">Lớp 1 · Mục 6</span><button type="button" class="btn primary btn-cp-val" data-vi="0">Copy Prompt</button></div>
                <h3 style="margin:0">Kiểm toán nguồn &amp; Chống ảo giác</h3>
                <p class="muted" style="font-size:.86rem;margin:0">Truy ngược từng con số, ngày hạn, tên tổ trong <code>10_OUTPUT/</code> về đúng tệp gốc <code>01_..08_</code>.</p>
              </article>
              <article class="card stack" style="gap:.45rem">
                <div class="bar-between"><span class="pill">Lớp 2 · Mục 6</span><button type="button" class="btn primary btn-cp-val" data-vi="1">Copy Prompt</button></div>
                <h3 style="margin:0">Đối soát chéo Word vs CSV/Excel</h3>
                <p class="muted" style="font-size:.86rem;margin:0">Kiểm đếm đủ 18/18 nhiệm vụ, 6/6 KPI và bắt độ lệch 90% vs 62% của Tổ Sử-Địa.</p>
              </article>
              <article class="card stack" style="gap:.45rem">
                <div class="bar-between"><span class="pill warn">Lớp 3 · Mục 7</span><button type="button" class="btn primary btn-cp-val" data-vi="2">Copy Prompt</button></div>
                <h3 style="margin:0">Rà soát Luật 91/2025/QH15 &amp; ATTT</h3>
                <p class="muted" style="font-size:.86rem;margin:0">Bắt căn cứ cũ (NĐ 13/2023), nhầm TT 02/2025 vs TT 18/2026, căn cứ bịa QĐ 999 và nhãn Dự thảo.</p>
              </article>
              <article class="card stack" style="gap:.45rem">
                <div class="bar-between"><span class="pill done">Lớp 4 · Mục 5</span><button type="button" class="btn primary btn-cp-val" data-vi="3">Copy Prompt</button></div>
                <h3 style="margin:0">Phản biện tính khả thi THPT</h3>
                <p class="muted" style="font-size:.86rem;margin:0">Kiểm tra RACI (chỉ 1 chữ A), định mức 01 GV Mỹ thuật/Âm nhạc và 06 GV chưa kích hoạt chữ ký số.</p>
              </article>
            </div>
            <div class="card stack" style="background:var(--surface-2);gap:.55rem">
              <div class="bar-between" style="flex-wrap:wrap;gap:.5rem">
                <strong>Bảng Tự chấm điểm / Chấm chéo nghiệm thu (5 tiêu chí × 20đ = 100đ)</strong>
                <span id="al-rubric-total" class="pill done">Tổng: 85/100 · Đạt chuẩn trình ký</span>
              </div>
              <div id="al-rubric-list" class="stack" style="gap:.4rem"></div>
              <div class="actions"><button type="button" id="al-copy-rubric" class="btn">Sao chép kết quả nghiệm thu</button></div>
            </div>
          </section>
        </section>
      `;

      const VAL_P = [
        'Đóng vai Kiểm toán viên độc lập của Hiệu trưởng. Hãy kiểm tra toàn bộ các tệp tôi vừa tạo trong 10_OUTPUT/ và đối chiếu ngược lại với thư mục gốc 01_..08_. Lập bảng 3 cột: (1) Mọi con số, ngày hạn, tên người/tổ trong 10_OUTPUT/ | (2) Tệp gốc chứa thông tin đó | (3) Trạng thái: KHỚP 100% / LỆCH SỐ LIỆU / KHÔNG TÌM THẤY NGUỒN (nghi AI tự bịa). Không sửa tệp gốc.',
        'Kiểm tra tính nhất quán dữ liệu giữa các tệp trong 10_OUTPUT/ (Báo cáo, Kanban, Dashboard): (1) Tổng số nhiệm vụ có khớp chính xác 18/18 và 6/6 KPI không? (2) Đã chỉ rõ độ lệch 90% (Word Tổ Sử-Địa) vs 62% (hệ thống CSV) và quá hạn 6 ngày của Tổ Lý-CN chưa? (3) Liệt kê mọi điểm chưa khớp.',
        'Đóng vai Chuyên viên pháp chế & ATTT. Rà soát toàn bộ 10_OUTPUT/: (1) Có sót NĐ 13/2023 chưa cập nhật Luật 91/2025/QH15, nhầm TT 02/2025 thay vì TT 18/2026 hay căn cứ chưa xác minh QĐ 999 không? (2) Có vi phạm bảo vệ dữ liệu cá nhân không? (3) Toàn bộ văn bản hành chính đã gắn nhãn [BẢN DỰ THẢO – CHỜ PHÊ DUYỆT] chưa?',
        'Đóng vai Phó Hiệu trưởng có 15 năm kinh nghiệm THPT Hà Nội. Đọc các kế hoạch, quy trình và RACI trong 10_OUTPUT/ rồi chỉ ra 03 điểm "đẹp trên giấy nhưng khó chạy ngoài đời" (quên 06 GV chưa kích hoạt chữ ký số, quên trường chỉ có 01 GV Mỹ thuật/Âm nhạc, hoặc 2 chữ A trong 1 hàng RACI). Đề xuất cách sửa thực tế.'
      ];
      const RUB = [
        ['1. Chính xác dữ liệu & Trích dẫn nguồn (Mục 6 – Đúng & Đủ)', 17],
        ['2. Phát hiện mâu thuẫn & Dữ liệu sạch (Mục 6 – Sạch & Sống)', 18],
        ['3. Tuân thủ pháp lý Luật 91/2025/QH15 & ATTT (Mục 7)', 17],
        ['4. Tính khả thi điều hành THPT & RACI chuẩn (Mục 5)', 16],
        ['5. Trình bày trực quan & Sẵn sàng giao ban (Mục 5)', 17]
      ];

      root.querySelectorAll('.btn-cp-val').forEach(btn => {
        btn.onclick = () => copyText(VAL_P[Number(btn.dataset.vi)], btn);
      });

      const rubWrap = root.querySelector('#al-rubric-list');
      const rubTotal = root.querySelector('#al-rubric-total');
      if (rubWrap && rubTotal) {
        const updateRub = () => {
          const t = RUB.reduce((s, x) => s + x[1], 0);
          const msg = t >= 85 ? 'Đạt chuẩn trình ký' : (t >= 70 ? 'Cần sửa nhẹ trong 24h' : 'Chưa đạt – làm lại');
          rubTotal.textContent = `Tổng: ${t}/100 · ${msg}`;
          rubTotal.className = 'pill ' + (t >= 85 ? 'done' : 'warn');
        };
        rubWrap.innerHTML = RUB.map((r, i) => `
          <div class="bar-between" style="flex-wrap:wrap;gap:.5rem;font-size:.88rem">
            <span>${H.esc(r[0])}</span>
            <span style="display:flex;align-items:center;gap:.45rem">
              <input type="range" min="0" max="20" value="${r[1]}" class="al-r-in" data-ri="${i}" style="width:110px;accent-color:var(--navy)">
              <strong style="min-width:44px;text-align:right">${r[1]}/20</strong>
            </span>
          </div>
        `).join('');
        rubWrap.querySelectorAll('.al-r-in').forEach(inp => {
          inp.oninput = () => { RUB[Number(inp.dataset.ri)][1] = Number(inp.value); inp.nextElementSibling.textContent = inp.value + '/20'; updateRub(); };
        });
        const cpRub = root.querySelector('#al-copy-rubric');
        if (cpRub) {
          cpRub.onclick = e => {
            const t = RUB.reduce((s, x) => s + x[1], 0);
            const lines = ['KẾT QUẢ TỰ ĐÁNH GIÁ / CHẤM CHÉO AI AGENT LAB (MODULE 2):', ...RUB.map(r => `- ${r[0]}: ${r[1]}/20`), `=> TỔNG: ${t}/100`];
            copyText(lines.join('\n'), e.target);
          };
        }
      }

      root.querySelectorAll('[data-f]').forEach(btn => {
        btn.onclick = () => { filterSession = btn.dataset.f; renderOverview(); };
      });
    }

    function renderCase(c) {
      const isDone = prog.doneCases.includes(c.id);
      const checkedMap = prog.checks[c.id] || [];
      const tabItems = [
        ['input', '1. Bối cảnh & Đầu vào (Input)'],
        ['prompts', `2. Chuỗi ${c.prompts.length} Prompt (Copy 1 chạm)`],
        ['output', '3. Sản phẩm mẫu & Trước/Sau'],
        ['qa', '4. Nghiệm thu & Xử lý lỗi (QA)']
      ];

      let tabBody = '';
      if (activeTab === 'input') {
        tabBody = `
          <div class="grid">
            <section class="panel stack">
              <p class="eyebrow">Bối cảnh nghiệp vụ · ${H.esc(data.school.name)}</p>
              <h2>Tình huống &amp; Vấn đề Hiệu trưởng cần giải quyết</h2>
              <p>${H.esc(c.context)}</p>
              <div class="callout info"><strong>Bài toán đặt ra cho Hiệu trưởng:</strong> ${H.esc(c.problem)}</div>
              <h3>Mục tiêu học tập</h3>
              <ul class="list-clean">${c.objectives.map(o => `<li>${H.esc(o)}</li>`).join('')}</ul>
            </section>
            <section class="panel stack">
              <p class="eyebrow">Dữ liệu đầu vào DEMO</p>
              <h2>Các tệp sử dụng trong ${H.esc(c.code)}</h2>
              <ul class="list-clean">${c.inputs.map(f => `<li><code>${H.esc(f)}</code></li>`).join('')}</ul>
              <div class="actions" style="margin-top:.5rem">
                <a class="btn primary" href="${c.zip}" download>Tải dữ liệu riêng ${H.esc(c.code)} (ZIP) ↓</a>
                <a class="btn" href="${data.school.fullZip}" download>Tải ZIP tổng 11 thư mục</a>
              </div>
              <div class="callout" style="font-size:.85rem">
                <strong>Hướng dẫn mở nhanh:</strong> Giải nén tệp ZIP vào 1 thư mục riêng → Mở AI Agent (Antigravity / Codex / Claude Code...) và trỏ Workspace vào đúng thư mục vừa giải nén → Chuyển sang Tab <strong>2. Chuỗi Prompt</strong> để copy từng lệnh.
              </div>
            </section>
          </div>
        `;
      } else if (activeTab === 'prompts') {
        const promptCards = c.prompts.map((p, idx) => `
          <article class="panel stack" style="gap:.55rem">
            <div class="bar-between">
              <div>
                <span class="pill ${p.step === 'Nâng cao' ? 'warn' : 'done'}">${H.esc(p.step)}</span>
                <strong style="margin-left:.45rem">${H.esc(p.name)}</strong>
              </div>
              <button type="button" class="primary btn-copy-p" data-pidx="${idx}">Sao chép ${H.esc(p.step)}</button>
            </div>
            <pre class="prompt-box" style="margin:0;white-space:pre-wrap;font-family:inherit;line-height:1.55">${H.esc(p.text)}</pre>
          </article>
        `).join('');
        tabBody = `
          <section class="stack">
            <div class="callout info"><strong>Mẹo điều hành AI Agent hiệu quả:</strong> Chạy tuần tự <strong>Prompt 01 → 02 → 03 → 04 → 05</strong>. Tại <strong>Prompt 02</strong>, luôn đọc kỹ phương án Agent đề xuất rồi mới gõ đồng ý cho chạy Prompt 03 — đó là quyền kiểm soát của Hiệu trưởng.</div>
            ${promptCards}
          </section>
        `;
      } else if (activeTab === 'output') {
        tabBody = `
          <section class="stack">
            <div class="grid">
              <section class="panel stack">
                <p class="eyebrow">Trước khi dùng AI Agent</p>
                <h3>Cách làm thủ công truyền thống</h3>
                <p class="muted">${H.esc(c.beforeAfter.before)}</p>
              </section>
              <section class="panel stack" style="border-left:4px solid var(--teal)">
                <p class="eyebrow">Sau khi dùng AI Agent (có kiểm soát)</p>
                <h3>Giá trị điều hành đạt được</h3>
                <p>${H.esc(c.beforeAfter.after)}</p>
              </section>
            </div>
            <section class="panel stack">
              <div class="bar-between" style="flex-wrap:wrap;gap:.5rem">
                <div>
                  <p class="eyebrow">Kết quả kỳ vọng trong thư mục 10_OUTPUT/</p>
                  <h2>Đầu ra &amp; Ví dụ sản phẩm mẫu đã chạy thử</h2>
                </div>
                ${c.dashboardPreview ? `<a class="btn primary" href="${c.dashboardPreview}" target="_blank" rel="noopener">Mở Dashboard HTML mẫu trực tiếp ↗</a>` : ''}
              </div>
              <ul class="list-clean">${c.expectedOutputs.map(o => `<li>${H.esc(o)}</li>`).join('')}</ul>
              <pre style="margin:0;padding:1rem;border-radius:10px;background:var(--surface-2);border:1px solid var(--line);white-space:pre-wrap;font-size:.88rem;line-height:1.55">${H.esc(c.sampleOutput)}</pre>
            </section>
          </section>
        `;
      } else {
        const chkHtml = c.checklist.map((item, idx) => {
          const isChk = checkedMap.includes(idx);
          return `
            <label class="check-line">
              <input type="checkbox" class="qa-chk" data-qidx="${idx}"${isChk ? ' checked' : ''}>
              <span>${H.esc(item)}</span>
            </label>
          `;
        }).join('');
        tabBody = `
          <div class="grid">
            <section class="panel stack">
              <p class="eyebrow">Nghiệm thu sản phẩm của Hiệu trưởng</p>
              <h2>Checklist nghiệm thu (${checkedMap.length}/${c.checklist.length} đạt)</h2>
              <div class="stack" style="gap:.5rem">${chkHtml}</div>
              <div class="actions" style="margin-top:.6rem">
                <button type="button" id="btn-toggle-done" class="${isDone ? '' : 'primary'}">${isDone ? '✓ Đã đánh dấu hoàn thành Case (Bấm để bỏ)' : 'Đánh dấu hoàn thành ' + H.esc(c.code)}</button>
              </div>
            </section>
            <section class="panel stack">
              <p class="eyebrow">Xử lý sự cố &amp; Nâng cấp kết quả</p>
              <h2>Lỗi AI hay gặp trong ${H.esc(c.code)}</h2>
              <ul class="list-clean">${c.commonErrors.map(e => `<li>${H.esc(e)}</li>`).join('')}</ul>
              <h3>Prompt tiếp nối để sửa lỗi nhanh</h3>
              <pre class="prompt-box" style="margin:0;white-space:pre-wrap;font-family:inherit;line-height:1.5">${H.esc(c.fixPrompt)}</pre>
              <div><button type="button" id="btn-copy-fix">Sao chép Prompt sửa lỗi</button></div>
            </section>
          </div>
        `;
      }

      const idxNow = data.cases.findIndex(x => x.id === c.id);
      const prevCase = idxNow > 0 ? data.cases[idxNow - 1] : null;
      const nextCase = idxNow < data.cases.length - 1 ? data.cases[idxNow + 1] : null;

      root.innerHTML = `
        <section class="stack">
          <div class="bar-between" style="flex-wrap:wrap;gap:.5rem">
            <a class="btn" href="#agent-lab">← Danh sách 8 Case &amp; Demo</a>
            <div class="actions">
              ${prevCase ? `<a class="btn" href="#agent-lab/${prevCase.id}">← ${H.esc(prevCase.code)}</a>` : ''}
              ${nextCase ? `<a class="btn" href="#agent-lab/${nextCase.id}">${H.esc(nextCase.code)} →</a>` : ''}
            </div>
          </div>

          <section class="hero-panel stack">
            <div class="bar-between" style="flex-wrap:wrap;gap:.5rem">
              <p class="eyebrow" style="margin:0">${H.esc(c.code)} · ${H.esc(c.sessionLabel)} · ${H.esc(c.level)} · ${H.esc(c.duration)}</p>
              <span class="pill ${isDone ? 'done' : 'warn'}">${isDone ? 'Đã hoàn thành ✓' : 'Đang thực hành'}</span>
            </div>
            <h1>${H.esc(c.title)}</h1>
            <p class="muted">${H.esc(c.summary)}</p>
            <div class="hero-tabs">
              ${tabItems.map(([k, lbl]) => `<button type="button" class="hero-tab" data-ctab="${k}" aria-pressed="${k === activeTab}">${H.esc(lbl)}</button>`).join('')}
            </div>
          </section>

          ${tabBody}
        </section>
      `;

      root.querySelectorAll('[data-ctab]').forEach(btn => {
        btn.onclick = () => { activeTab = btn.dataset.ctab; renderCase(c); };
      });
      root.querySelectorAll('.btn-copy-p').forEach(btn => {
        btn.onclick = () => copyText(c.prompts[Number(btn.dataset.pidx)].text, btn);
      });
      const fixBtn = root.querySelector('#btn-copy-fix');
      if (fixBtn) fixBtn.onclick = () => copyText(c.fixPrompt, fixBtn);

      root.querySelectorAll('.qa-chk').forEach(cb => {
        cb.onchange = () => {
          const idx = Number(cb.dataset.qidx);
          const cur = new Set(prog.checks[c.id] || []);
          if (cb.checked) cur.add(idx); else cur.delete(idx);
          prog.checks[c.id] = Array.from(cur);
          saveProgress();
          renderCase(c);
        };
      });
      const doneBtn = root.querySelector('#btn-toggle-done');
      if (doneBtn) {
        doneBtn.onclick = () => {
          if (prog.doneCases.includes(c.id)) prog.doneCases = prog.doneCases.filter(x => x !== c.id);
          else prog.doneCases = [...prog.doneCases, c.id];
          saveProgress();
          renderCase(c);
        };
      }
    }

    const found = subId ? data.cases.find(x => x.id === subId) : null;
    if (found) renderCase(found);
    else renderOverview();
  };
})();
