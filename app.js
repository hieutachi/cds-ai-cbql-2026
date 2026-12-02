/* Hash router for Learner Hub — works reliably under file:// and GitHub Pages. */
((H) => {
  'use strict';
  const root = document.querySelector('main');
  H.load();

  H.render = () => {
    const route = location.hash.slice(1) || (H.state.profile ? 'home' : 'profile');
    const session = H.sessions.find(s => s.id === route);
    const view = document.createElement('div');
    root.replaceChildren(view);

    for (const link of document.querySelectorAll('.navline nav a')) {
      const target = '#' + (session ? 'catalog' : (route.startsWith('agent-lab') ? 'agent-lab' : route));
      if (link.getAttribute('href') === target) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    if (!H.sessions.length) {
      view.innerHTML = '<section class="panel"><h1>Chưa nạp được dữ liệu khóa học</h1><p>Hãy mở tệp <code>index.html</code> từ thư mục đã giải nén đầy đủ, có tệp <code>course.js</code> nằm cùng thư mục.</p></section>';
    } else if (session) {
      H.reader(view, session);
    } else if (route === 'agent-lab' || route.startsWith('agent-lab/')) {
      const subId = route.includes('/') ? route.split('/')[1] : '';
      H.agentLab(view, subId);
    } else if (route === 'assistant') {
      H.assistant(view);
    } else if (route === 'profile') {
      H.onboard(view);
    } else if (route === 'portfolio') {
      H.portfolio(view);
    } else if (route === 'catalog') {
      H.catalog(view);
    } else {
      H.home(view);
    }

    const heading = view.querySelector('h1')?.textContent || 'Bàn học';
    document.title = heading + ' · Sổ tay học tập';
  };

  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    root.focus();
  };

  window.addEventListener('hashchange', () => {
    H.render();
    root.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });

  H.render();
})(window.Hub);
