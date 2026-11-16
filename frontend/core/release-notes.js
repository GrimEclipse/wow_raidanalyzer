/* Both entry pages read the same editable release-notes fragment. */
(() => {
  const hosts = [...document.querySelectorAll('[data-release-notes]')];
  if (!hosts.length) return;
  fetch('/frontend/content/release-notes.html', {cache: 'no-store'})
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then(content => hosts.forEach(host => { host.innerHTML = content; }))
    .catch(() => hosts.forEach(host => {
      host.textContent = '更新公告暂时无法读取，请刷新页面。';
    }));
})();
