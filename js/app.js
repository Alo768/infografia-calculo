// ---------- Riemann sum visualizer ----------
const a = 0, b = 12;
function f(x){ return 5 - 0.1*(x-6)*(x-6); }

const svg = document.getElementById('riemannSvg');
const nSlider = document.getElementById('nSlider');
const nVal = document.getElementById('nVal');
const sumVal = document.getElementById('sumVal');
const modeToggle = document.getElementById('modeToggle');
let mode = 'mid';

// pixel mapping
const W = 760, H = 300, padL = 40, padR = 20, padT = 20, padB = 40;
const plotW = W - padL - padR, plotH = H - padT - padB;
const yMax = 6; // fits f range [1.4, 5]

function xToPx(x){ return padL + (x - a) / (b - a) * plotW; }
function yToPx(y){ return padT + plotH - (y / yMax) * plotH; }

function buildCurvePath(){
  let d = '';
  const steps = 120;
  for(let i=0;i<=steps;i++){
    const x = a + (b-a)*i/steps;
    const px = xToPx(x), py = yToPx(f(x));
    d += (i===0 ? `M${px},${py}` : ` L${px},${py}`);
  }
  return d;
}

function render(){
  const n = parseInt(nSlider.value, 10);
  nVal.textContent = n;
  const dx = (b-a)/n;

  let rects = '';
  let sum = 0;
  for(let i=0;i<n;i++){
    const x0 = a + i*dx;
    const x1 = x0 + dx;
    let xs;
    if(mode==='left') xs = x0;
    else if(mode==='right') xs = x1;
    else xs = (x0+x1)/2;
    const h = f(xs);
    sum += h*dx;
    const px0 = xToPx(x0), px1 = xToPx(x1);
    const py0 = yToPx(0), py1 = yToPx(h);
    rects += `<rect class="rect-approx" x="${px0.toFixed(2)}" y="${py1.toFixed(2)}" width="${(px1-px0).toFixed(2)}" height="${(py0-py1).toFixed(2)}"></rect>`;
  }

  const axisY = yToPx(0);
  const axisX = padL;

  svg.innerHTML = `
    <line class="axis" x1="${padL}" y1="${axisY}" x2="${W-padR}" y2="${axisY}"></line>
    <line class="axis" x1="${axisX}" y1="${padT}" x2="${axisX}" y2="${H-padB}"></line>
    ${rects}
    <path class="curve" d="${buildCurvePath()}"></path>
    <text x="${padL}" y="${H-14}" font-family="JetBrains Mono, monospace" font-size="11" fill="#5B6A63">a = 0</text>
    <text x="${W-padR-30}" y="${H-14}" font-family="JetBrains Mono, monospace" font-size="11" fill="#5B6A63">b = 12</text>
  `;

  sumVal.textContent = sum.toFixed(3);
}

nSlider.addEventListener('input', render);
modeToggle.addEventListener('click', (e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;
  mode = btn.dataset.mode;
  [...modeToggle.children].forEach(b=>b.classList.toggle('active', b===btn));
  render();
});
render();

// ---------- Accordion cards ----------
document.querySelectorAll('.card-head').forEach(head=>{
  head.addEventListener('click', ()=>{
    const card = head.closest('.card');
    const isOpen = card.classList.contains('open');
    card.classList.toggle('open', !isOpen);
    head.setAttribute('aria-expanded', String(!isOpen));
  });
});
