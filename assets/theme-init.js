try { const t = localStorage.getItem('np-it.theme'); if (t !== 'system') document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark'; } catch {}
