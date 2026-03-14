//   auth.js — MamaStock Authentication & Logout


(function () {
  if (!sessionStorage.getItem('ms_user')) {
    window.location.replace('index.html');
  } else {
    try {
      const u = JSON.parse(sessionStorage.getItem('ms_user'));
      const el = document.querySelector('.user-name');
      const el2 = document.querySelector('.user-role');
      if (el) el.textContent = u.name || 'ผู้ใช้งาน';
      if (el2) el2.textContent = u.username || '';
    } catch (e) {}
  }
})();

function doLogout() {
  if (confirm('ต้องการออกจากระบบหรือไม่?')) {
    sessionStorage.removeItem('ms_user');
    window.location.href = 'index.html';
  }
}