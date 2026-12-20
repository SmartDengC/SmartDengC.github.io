// Both views must use the same SuperMew origin to share a partitioned session.
(() => {
  const url = new URL('https://qa.vdcc.cn:8443/public/qa');
  const frame = document.querySelector('#qa-frame');
  const toggle = document.querySelector('#qa-toggle');
  const panel = document.querySelector('#qa-panel');
  const error = document.querySelector('#qa-error');
  let timeout;

  function openChat() {
    error.hidden = true;
    frame.hidden = false;
    frame.src = url.href;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      error.hidden = false;
      frame.hidden = true;
    }, 15000);
  }

  function setExpanded(expanded) {
    panel.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', expanded ? '收起问答' : '打开知识库问答');
    if (expanded) {
      if (!frame.hasAttribute('src')) openChat();
      else frame.contentWindow.postMessage('qa:refresh', url.origin);
      panel.querySelector('button').focus();
    } else toggle.focus();
  }

  window.addEventListener('message', event => {
    if (event.origin !== url.origin || event.source !== frame.contentWindow) return;
    if (event.data === 'qa:ready') {
      clearTimeout(timeout);
      frame.hidden = false;
      error.hidden = true;
    }
    if (toggle && event.data === 'qa:close') setExpanded(false);
  });
  error.querySelector('button').addEventListener('click', openChat);
  if (toggle) {
    toggle.addEventListener('click', () => setExpanded(panel.hidden));
    panel.querySelector('button').addEventListener('click', () => setExpanded(false));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) setExpanded(false);
    });
  } else openChat();
})();
