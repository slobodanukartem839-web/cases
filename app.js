/*
-fetchJson / apiGet / apiPost
-saveToken / getToken / clearToken
-login / logout / fetchUserData
-checkAuth
-initNav()
-formatMoney()
-showToast(message, type)
-*/
function getToken() {
    return localStorage.getItem('token');
}

function saveToken(token) {
    if (token) {
        localStorage.setItem('token', token);
    }
}
function clearToken() {
    localStorage.removeItem('token');
}

async function fetchJson(url, options = {}) {
    const header = Object.assign({}, options.headers || {});
    const token = getToken();
    if (token) hesdrs['Authorization'] = ' Bearer ' + token;
    headers['Content-Type'] = header['Content-Type'] || 'application/json';
    const opts = Object.assign({}, options, { headers });
    try {
        const res = await fetch(url, opts);
        const text = await res.text();
        try {
            const json = text ? JSON.parse(text) : null;
            if (!res.or) return {ok: false, status: res.status, ...json};
            return json;
        } catch {
            if (!res.ok) return {ok: false, status: res.status, error: text || 'Unknown error'};
            return { ok: true, data: text };
        }
            } catch (err) {
                return { ok: false, error: 'network' };
                }
            }
            
            async function apiGet (path) {
                return fetchJson(path, { method: 'GET' });
            }
            async function apiPost(path, body) {
  return fetchJson(path, { method: 'POST', body: JSON.stringify(body) });
}

function formatMoney(v) {
  const n = Number(v) || 0;
  return n.toFixed(2);
}

function showToast(msg, type = 'info') {
  const id = 'app-toast';
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    el.style.position = 'fixed';
    el.style.right = '12px';
    el.style.bottom = '12px';
    el.style.zIndex = 10000;
    document.body.appendChild(el);
  }
  const item = document.createElement('div');
  item.textContent = msg;
  item.style.marginTop = '8px';
  item.style.padding = '10px 14px';
  item.style.borderRadius = '6px';
  item.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
  item.style.background = type === 'error' ? '#ffefef' : type === 'success' ? '#eef7ef' : '#fff';
  item.style.color = '#222';
  el.appendChild(item);
  setTimeout(() => item.remove(), 4000);
}

function initNav() {
  document.querySelectorAll('.nav__link').forEach(a => {
  });

  // показать/скрыть логин-профиль
  const token = getToken();
  const loginLinks = document.querySelectorAll('a[href="login.html"], a[href="/login.html"]');
  const profileLinks = document.querySelectorAll('a[href="profile.html"], a[href="/profile.html"]');

  loginLinks.forEach(a => a.style.display = token ? 'none' : '');
  profileLinks.forEach(a => a.style.display = token ? '' : 'none');
}

async function showBalanceIfNeeded() {
  const el = document.getElementById('balance');
  if (!el) return;
  const res = await apiGet('/api/users/me').catch(() => ({ ok: false }));
  if (res && res.balance !== undefined) {
    el.textContent = 'Баланс: ' + formatMoney(res.balance);
    return;
  }
  const demo = Number(localStorage.getItem('demo-balance')) || 0;
  el.textContent = 'Баланс: ' + formatMoney(demo);
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  showBalanceIfNeeded();

  const logoutBtn = document.getElementById('btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      clearToken();
      showToast('Вы вышли', 'success');
      setTimeout(() => location.href = '/login.html', 300);
    });
  }
});

