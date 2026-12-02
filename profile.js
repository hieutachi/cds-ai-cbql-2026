/* 4-step optional learner onboarding: Level -> Role -> Digital Readiness -> Priority Need */
(() => {
  'use strict';
  const H = window.Hub;

  H.onboard = function (root) {
    const draft = {
      level: 'th',
      role: 'ht',
      readiness: 'starter',
      priority: 'admin',
      name: '',
      goal: '',
      ...(H.state.profile || {})
    };

    const steps = [
      {
        key: 'level',
        title: 'Bước 1/4: Chọn cấp học công tác',
        hint: 'Toàn bộ tình huống và bài thực hành 8 buổi sẽ tự động hiển thị theo cấp học bạn chọn.',
        label: 'Cấp học',
        choices: H.levels
      },
      {
        key: 'role',
        title: 'Bước 2/4: Chọn vai trò quản lý',
        hint: 'Mỗi buổi học có gợi ý nhiệm vụ riêng cho đúng vai trò của bạn trong nhà trường.',
        label: 'Vai trò',
        choices: H.roles
      },
      {
        key: 'readiness',
        title: 'Bước 3/4: Tự đánh giá mức độ sẵn sàng số',
        hint: 'Khóa học ưu tiên Mức 1 (Hiểu) và Mức 2 (Sử dụng & quản trị) cho người không chuyên công nghệ.',
        label: 'Mức độ hiện tại',
        choices: H.readiness
      },
      {
        key: 'priority',
        title: 'Bước 4/4: Chọn nhu cầu ưu tiên & ghi chú (tùy chọn)',
        hint: 'Giúp gợi ý các buổi học trọng tâm nhất. Không nhập thông tin cá nhân của học sinh.',
        label: 'Nhu cầu ưu tiên hàng đầu',
        choices: H.priorities,
        extra: true
      }
    ];

    function renderStep(index, moveFocus) {
      const step = steps[index];
      const options = Object.entries(step.choices)
        .map(([k, v]) => `<option value="${k}"${draft[step.key] === k ? ' selected' : ''}>${H.esc(v)}</option>`)
        .join('');

      const extraFields = step.extra
        ? `<label class="stack"><span>Tên hiển thị hoặc biệt danh (không bắt buộc)</span><input name="name" maxlength="200" value="${H.esc(draft.name)}" placeholder="Ví dụ: Cô Minh — THCS"></label>
           <label class="stack"><span>Mục tiêu cụ thể sau khóa học (không bắt buộc)</span><textarea name="goal" rows="2" maxlength="1000" placeholder="Ví dụ: Tinh gọn báo cáo tuần và lập Dashboard giả lập cho tổ...">${H.esc(draft.goal)}</textarea></label>`
        : '';

      root.innerHTML = `
        <form class="panel stack">
          <p class="eyebrow">${H.state.profile ? 'Cập nhật hồ sơ học tập' : 'Thiết lập hồ sơ cá nhân hóa'} · Bước ${index + 1}/4</p>
          <h1 tabindex="-1">${H.esc(step.title)}</h1>
          <p class="muted" id="onboard-hint">${H.esc(step.hint)}</p>
          <label class="stack">
            <span>${H.esc(step.label)}</span>
            <select name="${step.key}" aria-describedby="onboard-hint">${options}</select>
          </label>
          ${extraFields}
          <div class="actions">
            ${index > 0 ? '<button type="button" id="prev-step" class="ghost">← Quay lại</button>' : ''}
            <button type="submit" class="primary">${index === steps.length - 1 ? 'Lưu hồ sơ & vào Bàn học' : 'Tiếp tục →'}</button>
            <button type="button" id="skip-onboard" class="ghost">Bỏ qua, dùng hồ sơ mặc định</button>
          </div>
          <p class="muted">Dữ liệu chỉ lưu cục bộ trên trình duyệt này, không gửi lên máy chủ.</p>
        </form>
      `;

      const form = root.querySelector('form');
      const saveCurrent = () => {
        draft[step.key] = form.querySelector(`select[name="${step.key}"]`).value;
        if (step.extra) {
          draft.name = form.querySelector('input[name="name"]').value.trim();
          draft.goal = form.querySelector('textarea[name="goal"]').value.trim();
        }
      };

      const prevBtn = root.querySelector('#prev-step');
      if (prevBtn) prevBtn.onclick = () => { saveCurrent(); renderStep(index - 1, true); };

      root.querySelector('#skip-onboard').onclick = () => {
        if (!H.state.profile) {
          H.state.profile = { level: 'th', role: 'ht', readiness: 'starter', priority: 'admin', name: '', goal: '' };
          H.save();
        }
        location.hash = '#home';
      };

      form.onsubmit = event => {
        event.preventDefault();
        saveCurrent();
        if (index < steps.length - 1) return renderStep(index + 1, true);
        H.state.profile = { ...draft };
        H.save();
        location.hash = '#home';
      };

      if (moveFocus) root.querySelector('h1').focus();
    }

    renderStep(0, false);
  };
})();
