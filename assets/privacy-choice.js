(() => {
  const key = 'rentflow_ads_v2';
  let state = null;
  try { state = localStorage.getItem(key); } catch {}
  function loadAds() {
    if (document.getElementById('rf-ads')) return;
    const tag = document.createElement('script');
    tag.id = 'rf-ads';
    tag.async = true;
    tag.crossOrigin = 'anonymous';
    tag.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7579691213276550';
    document.head.appendChild(tag);
  }
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;
  banner.style.display = state === 'yes' || state === 'no' ? 'none' : 'block';
  const edit = document.createElement('button');
  edit.type = 'button';
  edit.textContent = 'Ad preferences / Reklam tercihleri';
  edit.style.cssText = 'display:block;margin:16px auto 96px;padding:10px;cursor:pointer';
  edit.onclick = () => {
    banner.style.zIndex = '1000';
    banner.style.display = 'block';
    banner.querySelector('button')?.focus();
  };
  document.body.appendChild(edit);
  window.cookieOK = allow => {
    const wasEnabled = state === 'yes';
    state = allow ? 'yes' : 'no';
    try {
      localStorage.setItem(key, state);
      localStorage.setItem('cookie_consent', allow ? 'accepted' : 'rejected');
    } catch {}
    banner.style.display = 'none';
    edit.focus({preventScroll:true});
    if (allow) loadAds();
    else if (wasEnabled) location.reload();
  };
  if (state === 'yes') loadAds();
})();
