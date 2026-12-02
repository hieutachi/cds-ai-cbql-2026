/* Shared state boundary for Learner Hub. Storage and imported JSON are untrusted. */
window.Hub = (() => {
  'use strict';
  const key = 'hn2026.learner.v2';
  const sessions = window.COURSE?.sessions || [];
  const portfolio = window.COURSE?.portfolio || [];
  const ids = new Set(sessions.map(s => s.id));
  const pids = new Set(portfolio.map(p => p.id).concat(['B7']));

  const LEVELS = Object.freeze({ mn: 'Mầm non', th: 'Tiểu học', thcs: 'THCS', thpt: 'THPT' });
  const ROLES = Object.freeze({
    ht: 'Hiệu trưởng',
    pht: 'Phó Hiệu trưởng',
    tt: 'Tổ trưởng/Tổ phó chuyên môn',
    it: 'Phụ trách CĐS / CNTT',
    cv: 'Chuyên viên quản lý giáo dục',
    gv: 'Giáo viên nòng cốt',
    other: 'Vai trò quản lý khác'
  });
  const READINESS = Object.freeze({
    starter: 'Mới bắt đầu (Non-tech)',
    basic: 'Có kỹ năng số cơ bản',
    regular: 'Đã dùng công cụ số & AI thường xuyên',
    advanced: 'Có năng lực triển khai nâng cao'
  });
  const PRIORITIES = Object.freeze({
    admin: 'Giảm tải hành chính',
    hr: 'Quản trị nhân sự & văn hóa số',
    academic: 'Quản trị chuyên môn',
    data: 'Quản trị dữ liệu',
    quality: 'Quản lý chất lượng giáo dục',
    ai: 'Ứng dụng AI thực tế',
    security: 'An toàn thông tin & bảo vệ dữ liệu',
    smart: 'Xây dựng trường học thông minh'
  });

  const fresh = () => ({
    version: 1,
    profile: null,
    bookmarks: [],
    done: [],
    notes: {},
    portfolioDone: []
  });

  const plain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  function requireValid(cond) {
    if (!cond) throw new Error('Tệp sao lưu không đúng định dạng Sổ tay học tập.');
  }

  function validate(input) {
    requireValid(plain(input) && input.version === 1);
    const out = fresh();
    for (const field of ['bookmarks', 'done']) {
      const vals = input[field];
      requireValid(Array.isArray(vals) && vals.length <= ids.size && vals.every(v => ids.has(v)));
      out[field] = [...new Set(vals)];
    }
    if (input.portfolioDone !== undefined) {
      requireValid(Array.isArray(input.portfolioDone) && input.portfolioDone.every(v => pids.has(v)));
      out.portfolioDone = [...new Set(input.portfolioDone)];
    }
    requireValid(plain(input.notes));
    for (const [id, text] of Object.entries(input.notes)) {
      requireValid(ids.has(id) && typeof text === 'string' && text.length <= 100000);
      out.notes[id] = text;
    }
    if (input.profile !== null) {
      const p = input.profile;
      requireValid(plain(p));
      requireValid(Object.hasOwn(LEVELS, p.level) && Object.hasOwn(ROLES, p.role));
      const readiness = Object.hasOwn(READINESS, p.readiness) ? p.readiness : 'starter';
      const priority = Object.hasOwn(PRIORITIES, p.priority) ? p.priority : 'admin';
      const name = typeof p.name === 'string' ? p.name.slice(0, 200) : '';
      const goal = typeof p.goal === 'string' ? p.goal.slice(0, 1000) : '';
      out.profile = { level: p.level, role: p.role, readiness, priority, name, goal };
    }
    return out;
  }

  const warn = msg => {
    const el = document.querySelector('#storage-warning');
    if (el) el.textContent = msg;
  };

  const api = {
    sessions,
    portfolio,
    levels: LEVELS,
    roles: ROLES,
    readiness: READINESS,
    priorities: PRIORITIES,
    state: fresh(),
    validate,
    warn
  };

  api.load = () => {
    try {
      const raw = localStorage.getItem(key);
      if (raw && sessions.length) api.state = validate(JSON.parse(raw));
    } catch {
      warn('Không đọc được dữ liệu lưu trước đó trên trình duyệt. Bạn có thể nhập lại từ bản sao JSON.');
    }
  };

  api.save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(api.state));
      warn('');
      return true;
    } catch {
      warn('Trình duyệt không cho phép lưu tự động. Hãy vào mục Hồ sơ minh chứng để xuất bản sao JSON.');
      return false;
    }
  };

  api.restore = value => {
    api.state = validate(value);
    return api.save();
  };

  const symbols = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  api.esc = value => String(value ?? '').replace(/[&<>"']/g, c => symbols[c]);
  return api;
})();
