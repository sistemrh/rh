const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const hojeISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const hoje = hojeISO;
const mesAtual = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
const mesAno = mesAtual;
const fmtISO = iso => { if (!iso) return '—'; const parts = iso.split('-'); return `${parts[2]}/${parts[1]}/${parts[0]}`; };
const fmtDataHora = iso => { if (!iso) return '—'; const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const iniciais = n => (n || '?').split(' ').filter(Boolean).map(p => p[0]).slice(0, 2).join('').toUpperCase();

function aplicarMascaraCPF(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.addEventListener('input', function(e) {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    else if (v.length > 3) v = v.replace(/(\d{3})(\d+)/, '$1.$2');
    e.target.value = v;
  });
}

function toast(titulo, msg, tipo = 'info') {
  let root = document.getElementById('toastRoot');
  if (!root) {
    root = document.createElement('div');
    root.id = 'toastRoot';
    root.className = 'fixed bottom-5 right-5 z-[70] flex flex-col gap-2.5 w-[min(380px,calc(100vw-40px))]';
    document.body.appendChild(root);
  }
  const colors = { success: 'border-emerald-400 bg-emerald-400', error: 'border-rose-400 bg-rose-400', info: 'border-sky-400 bg-sky-400', warn: 'border-amber-400 bg-amber-400' };
  const cls = colors[tipo] || colors.info;
  const el = document.createElement('div');
  el.className = 'animate-toast-in panel !rounded-xl border-l-4 ' + cls.split(' ')[0] + ' overflow-hidden';
  el.innerHTML = `<div class="flex items-start gap-3 px-4 py-3"><div class="flex-1 min-w-0"><p class="text-sm font-bold text-slate-100">${titulo}</p><p class="text-xs text-slate-400 mt-0.5">${msg}</p></div><button onclick="this.closest('div').parentElement.remove()" class="text-slate-600 hover:text-slate-300">×</button></div><div class="h-0.5 ${cls.split(' ')[1]} toast-bar"></div>`;
  root.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}
