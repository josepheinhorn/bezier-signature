class JoeSignature extends HTMLElement {
  connectedCallback() {
    const w = +this.getAttribute('width') || 139;
    const h = Math.round(w * 280 / 300);
    const color = this.getAttribute('color') || '#1a1a1a';
    const duration = +this.getAttribute('duration') || 2200;
    const delay = +this.getAttribute('delay') || 300;

    const stroke = `fill:none;stroke:${color};stroke-linecap:round;stroke-linejoin:round;`;
    this.innerHTML = `<svg viewBox="60 5 300 280" width="${w}" height="${h}" style="display:block;overflow:visible;">
      <path style="${stroke}stroke-width:7" d="M 199,82.9"/>
      <path style="${stroke}stroke-width:6" d="M 199,82.9 C 169.5,128.1 102.4,60.9 213.2,16.4"/>
      <path style="${stroke}stroke-width:6.5" d="M 213.2,16.4 C 168.8,261.5 78.6,266.5 74.2,238.9"/>
      <path style="${stroke}stroke-width:7" d="M 74.2,238.9 C 68.7,187 173,118 246.1,99 C 220.4,157.5 261.3,171 274.5,146.8 C 292.5,119.4 283.8,69.5 246.1,99.3"/>
      <path style="${stroke}stroke-width:6" d="M 246.1,99.3 C 281.1,141.3 307,111.5 309.5,108.2"/>
      <path style="${stroke}stroke-width:7" d="M 309.5,108.2 C 313.6,126.4 342.4,120.5 341.7,95.5 C 331.6,77.9 308.1,99 305,120.8 C 296.6,149.9 305.3,167.9 336.8,151"/>
    </svg>`;

    const paths = [...this.querySelectorAll('path')].filter(p => { try { return p.getTotalLength() > 0; } catch(e) { return false; } });
    const lens = paths.map(p => p.getTotalLength());
    const total = lens.reduce((a, b) => a + b, 0);
    paths.forEach((p, i) => { p.style.strokeDasharray = lens[i] + ' ' + lens[i]; p.style.strokeDashoffset = lens[i]; });

    const x1=0.22,y1=0.03,x2=0.35,y2=0.9;
    const sx = u => ((1-3*x2+3*x1)*u+(3*x2-6*x1))*u*u+3*x1*u;
    const solve = x => { let u=x; for(let i=0;i<8;i++){const f=sx(u)-x,d=((1-3*x2+3*x1)*3*u+(3*x2-6*x1)*2)*u+3*x1;if(Math.abs(d)<1e-6)break;u-=f/d;} return u; };
    const sy = u => ((1-3*y2+3*y1)*u+(3*y2-6*y1))*u*u+3*y1*u;
    const ease = t => sy(solve(t));

    let start = null;
    const frame = now => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      let rem = ease(t) * total;
      paths.forEach((p, i) => { p.style.strokeDashoffset = Math.max(0, lens[i] - rem); rem = Math.max(0, rem - lens[i]); });
      if (t < 1) requestAnimationFrame(frame);
    };
    setTimeout(() => requestAnimationFrame(frame), delay);
  }
}

customElements.define('joe-sig', JoeSignature);
