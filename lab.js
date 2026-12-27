(() => {
  const lang = document.getElementById('language');
  const filters = document.getElementById('filters');
  const apps = Array.from(document.querySelectorAll('#list li'));
  const buttons = Array.from(document.querySelectorAll('#filters button'));
  const count = document.getElementById('count');
  const title = document.title;
  const syncCount = () => {
    const n = apps.filter(a => !a.hidden).length;
    count.textContent = document.documentElement.lang === 'en' ? n + ' apps' : n + ' 款应用';
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
    const type = button.dataset.type;
    apps.forEach(a => { a.hidden = type !== 'all' && type !== a.dataset.type; });
    syncCount();
  }));
  const setChinese = zh => {
    document.documentElement.lang = zh ? 'zh-Hans' : 'en';
    document.title = zh ? document.body.dataset.zhTitle : title;
    lang.textContent = zh ? 'EN' : '中文';
    lang.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    if (filters) {
      filters.setAttribute('aria-label', zh ? '按类别筛选应用' : 'Filter apps');
      document.querySelectorAll('[data-product]').forEach(a => {
        a.href = (zh ? '/zh/' : '/') + a.dataset.product + '/';
      });
      syncCount();
      filters.hidden = false;
    }
    document.querySelectorAll('[data-home]').forEach(a => {
      a.href = (/^https?:$/.test(location.protocol) ? '/' : 'index.html') + (zh ? '?lang=zh' : '') + a.dataset.home;
    });
  };
  lang.addEventListener('click', () => {
    const zh = document.documentElement.lang === 'en';
    setChinese(zh);
    if (filters && /^https?:$/.test(location.protocol)) {
      const url = new URL(location.href);
      if (zh) url.searchParams.set('lang', 'zh');
      else url.searchParams.delete('lang');
      history.replaceState(history.state, '', url);
    }
  });
  setChinese(new URLSearchParams(location.search).get('lang') === 'zh');
  lang.hidden = false;
})();
