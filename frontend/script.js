// Real-time clock that updates every second
function updateClock() {
  const el = document.getElementById('clock');
  if(!el) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2,'0');
  const mm = String(now.getMinutes()).padStart(2,'0');
  const ss = String(now.getSeconds()).padStart(2,'0');
  el.textContent = `${hh}:${mm}:${ss}`;
}
// initialize and update every second
updateClock();
setInterval(updateClock, 1000);
