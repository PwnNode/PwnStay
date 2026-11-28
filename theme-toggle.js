(function() {
  const themes = ['theme-mint', 'theme-dark', 'theme-classic'];
  const themeLabels = {
    'theme-mint': 'Mint Theme (Click for Dark Mode)',
    'theme-dark': 'Dark Mode (Click for Classic App Theme)',
    'theme-classic': 'Classic App Theme (Click for Mint Theme)'
  };
  const themeIcons = {
    'theme-mint': '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>',
    'theme-dark': '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/></svg>',
    'theme-classic': '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/></svg>'
  };

  function applyTheme(theme) {
    document.body.classList.remove('theme-mint', 'theme-dark', 'theme-classic');
    document.body.classList.add(theme);
    try { localStorage.setItem('pwnstay_theme', theme); } catch(e) {}
    const btn = document.querySelector('.theme-toggle-btn');
    if (btn) {
      btn.setAttribute('aria-label', themeLabels[theme] || 'Toggle Theme');
      btn.setAttribute('title', themeLabels[theme] || 'Toggle Theme');
      btn.innerHTML = themeIcons[theme] || themeIcons['theme-mint'];
    }
  }

  // Pre-load saved theme or default to theme-mint
  let saved = 'theme-mint';
  try {
    saved = localStorage.getItem('pwnstay_theme') || 'theme-mint';
  } catch(e) {}
  applyTheme(saved);

  document.addEventListener('DOMContentLoaded', function() {
    applyTheme(saved);
    const btn = document.querySelector('.theme-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function() {
        let current = 'theme-mint';
        try {
          current = localStorage.getItem('pwnstay_theme') || 'theme-mint';
        } catch(e) {}
        const next = themes[(themes.indexOf(current) + 1) % themes.length];
        applyTheme(next);
      });
    }
  });
})();
