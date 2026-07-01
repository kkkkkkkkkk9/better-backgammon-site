/* Better Backgammon — interactive drill component (vanilla JS, offline).
   window.BBDrill.mount(elOrId, { theme, startIndex }) renders a playable
   "what's the right move?" drill: board + dice + multiple choice + verdict + why.
   Positions/answers are canonical opening plays (unimpeachably correct). */
(function () {
  // ---------- board geometry (ported from gen_board.py) ----------
  const W = 900, H = 620, M = 26, FR = 14, BAR = 46;
  const IX = M + FR, IY = M + FR, IW = W - 2 * (M + FR), IH = H - 2 * (M + FR);
  const halfW = (IW - BAR) / 2, pW = halfW / 6, triH = IH * 0.40, cR = pW * 0.40;
  const barx = IX + halfW;
  function colX(c){ const base = c < 6 ? IX + c*pW : IX + halfW + BAR + (c-6)*pW; return base + pW/2; }
  const loc = {}; for (let c=0;c<12;c++){ loc[13+c]=["top",c]; loc[12-c]=["bottom",c]; }

  const DICE = { 1:[3],2:[0,6],3:[0,3,6],4:[0,1,5,6],5:[0,1,3,5,6],6:[0,1,2,4,5,6] };
  const PIP = [[.3,.3],[.7,.3],[.3,.5],[.5,.5],[.7,.5],[.3,.7],[.7,.7]];

  function board(theme, pos, opts){
    opts = opts || {};
    const hi = opts.highlight || {};      // {point:'good'|'bad'}
    const dice = opts.dice;
    const t = theme, out = [];
    out.push(`<svg viewBox="0 0 ${W} ${H}" class="bbd-svg" xmlns="http://www.w3.org/2000/svg" aria-label="Backgammon drill position">`);
    out.push(`<defs><filter id="bbdsh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.28"/></filter>`);
    out.push(`<linearGradient id="bbdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.5"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`);
    out.push(`<rect x="${M}" y="${M}" width="${W-2*M}" height="${H-2*M}" rx="26" fill="${t.frame}" stroke="${t.edge}" stroke-width="2"/>`);
    out.push(`<rect x="${IX-2}" y="${IY-2}" width="${IW+4}" height="${IH+4}" rx="10" fill="${t.bg}"/>`);
    out.push(`<rect x="${barx}" y="${IY-2}" width="${BAR}" height="${IH+4}" rx="6" fill="${t.frame}" stroke="${t.edge}" stroke-width="1.5"/>`);
    const outline = !!t.outline;
    for (const row of ["top","bottom"]) for (let c=0;c<12;c++){
      const cx=colX(c); let a=(c%2===0); if(row==="bottom") a=!a;
      const col = a? t.ptA : t.ptB;
      let pts;
      if(row==="top"){ const y0=IY; pts=`${cx-pW/2},${y0} ${cx+pW/2},${y0} ${cx},${y0+triH}`; }
      else { const y0=IY+IH; pts=`${cx-pW/2},${y0} ${cx+pW/2},${y0} ${cx},${y0-triH}`; }
      if(outline){ out.push(a?`<polygon points="${pts}" fill="${col}" fill-opacity="0.9"/>`:`<polygon points="${pts}" fill="none" stroke="${t.edge}" stroke-width="1.3" stroke-opacity="0.5"/>`); }
      else out.push(`<polygon points="${pts}" fill="${col}"/>`);
      const n=(row==="top")?(13+c):(12-c);
      const ny=(row==="top")?(IY-9):(IY+IH+13);
      out.push(`<text x="${cx}" y="${ny}" font-family="ui-monospace,Menlo,monospace" font-size="12" fill="${t.num}" text-anchor="middle">${n}</text>`);
    }
    function checker(cx,cy,color,ring){
      const base = color==='w'? t.cw : t.cb, rim = color==='w'? t.cwr : t.cbr;
      if(ring){ const rc = ring==='good'? (t.good||'#6DBE45') : (t.bad||'#D8441C');
        out.push(`<circle cx="${cx}" cy="${cy}" r="${cR+4}" fill="none" stroke="${rc}" stroke-width="4.5"/>`); }
      out.push(`<circle cx="${cx}" cy="${cy}" r="${cR}" fill="${base}" stroke="${rim}" stroke-width="1.5" filter="url(#bbdsh)"/>`);
      out.push(`<circle cx="${cx}" cy="${cy}" r="${cR*0.6}" fill="none" stroke="${rim}" stroke-width="1" opacity="0.5"/>`);
      out.push(`<ellipse cx="${cx}" cy="${cy-cR*0.28}" rx="${cR*0.66}" ry="${cR*0.4}" fill="url(#bbdg)"/>`);
    }
    for(const p in pos){ const [cnt,color]=pos[p]; const [row,c]=loc[p]; const cx=colX(c);
      const shown=Math.min(cnt,5); const ring=hi[p];
      for(let i=0;i<shown;i++){ const cy=(row==="top")? IY+cR+3+i*(2*cR+2) : IY+IH-cR-3-i*(2*cR+2);
        checker(cx,cy,color, ring? ring : null); }
      if(cnt>5){ const cy=(row==="top")? IY+cR+3+2*(2*cR+2) : IY+IH-cR-3-2*(2*cR+2);
        out.push(`<text x="${cx}" y="${cy+4}" font-family="ui-monospace,monospace" font-size="${cR*0.9}" font-weight="700" fill="${color==='b'?'#fff':t.cb}" text-anchor="middle">${cnt}</text>`); }
    }
    if(dice){ const dsz=42,gap=14, dx=barx+BAR+halfW*0.30, dy=IY+IH*0.5-dsz/2;
      dice.forEach((v,k)=>{ const x=dx+k*(dsz+gap);
        out.push(`<rect x="${x}" y="${dy}" width="${dsz}" height="${dsz}" rx="9" fill="${t.cw}" stroke="${t.cwr}" stroke-width="1.5" filter="url(#bbdsh)"/>`);
        DICE[v].forEach(idx=>{ const [px,py]=PIP[idx]; out.push(`<circle cx="${x+px*dsz}" cy="${dy+py*dsz}" r="3.4" fill="${t.cb}"/>`); }); }); }
    out.push(`</svg>`);
    return out.join("");
  }

  // ---------- canonical opening drills ----------
  const START = {24:[2,'w'],13:[5,'w'],8:[3,'w'],6:[5,'w'],1:[2,'b'],12:[5,'b'],17:[3,'b'],19:[5,'b']};
  const clone = o => JSON.parse(JSON.stringify(o));
  function after(muts){ const p=clone(START); muts(p); return p; }

  const DRILLS = [
    {
      roll:"3-1", dice:[3,1],
      q:"You open the game with 3-1. What's the play?",
      options:[
        { label:"8/5, 6/5", tag:"Make the 5-point", correct:true, equity:"0.000 · best",
          result: after(p=>{ p[8]=[2,'w']; p[6]=[4,'w']; p[5]=[2,'w']; }), highlight:{5:'good'},
          why:"The 5-point is the most valuable point on the board — the “golden point.” Making it builds your home board, blocks your opponent's back checkers, and starts a prime. 3-1 makes it outright. Nothing else is close." },
        { label:"13/10, 24/23", tag:"Split and build", correct:false, equity:"−0.13 equity",
          result: after(p=>{ p[13]=[4,'w']; p[10]=[1,'w']; p[24]=[1,'w']; p[23]=[1,'w']; }), highlight:{10:'bad',23:'bad'},
          why:"Splitting the back checkers and bringing down a builder is fine with many rolls — but not when you can MAKE the 5-point. A concrete made point beats loose development, and this leaves two blots for nothing." },
        { label:"13/10, 6/5", tag:"Builder + slot the 5", correct:false, equity:"−0.11 equity",
          result: after(p=>{ p[13]=[4,'w']; p[10]=[1,'w']; p[6]=[4,'w']; p[5]=[1,'w']; }), highlight:{5:'bad',10:'bad'},
          why:"Slotting the 5-point hopes to cover it next turn — but you can simply make it now with 8/5 6/5. Never slot a point you can make outright: you take on hitting risk for a point you already had." }
      ]
    },
    {
      roll:"6-1", dice:[6,1],
      q:"You open with 6-1. What's the play?",
      options:[
        { label:"13/7, 8/7", tag:"Make the bar-point", correct:true, equity:"0.000 · best",
          result: after(p=>{ p[13]=[4,'w']; p[8]=[2,'w']; p[7]=[2,'w']; }), highlight:{7:'good'},
          why:"The bar-point (7-point) plus your 6 and 8 gives three points in a row — the start of a prime that traps your opponent's back men. 6-1 makes it directly; it's the strongest opening play in the game." },
        { label:"13/7, 24/23", tag:"Slot the bar + split", correct:false, equity:"−0.10 equity",
          result: after(p=>{ p[13]=[4,'w']; p[7]=[1,'w']; p[24]=[1,'w']; p[23]=[1,'w']; }), highlight:{7:'bad',23:'bad'},
          why:"Bringing one checker to the bar-point and splitting slots a point you could MAKE for free. Take the made bar-point with 13/7 8/7 — don't leave it as a blot and hand your opponent shots." },
        { label:"13/7, 13/12", tag:"Two down from the mid", correct:false, equity:"−0.12 equity",
          result: after(p=>{ p[13]=[3,'w']; p[7]=[1,'w']; p[12]=[1,'w']; }), highlight:{7:'bad',12:'bad'},
          why:"Two loose builders scatter blots and make nothing. When a roll makes a key point outright, that almost always beats spreading builders that only threaten to make points later." }
      ]
    },
    {
      roll:"6-5", dice:[6,5],
      q:"You open with 6-5. What's the play?",
      options:[
        { label:"24/13", tag:"Lover's leap — run to safety", correct:true, equity:"0.000 · best",
          result: after(p=>{ p[24]=[1,'w']; p[13]=[6,'w']; }), highlight:{13:'good'},
          why:"The “lover's leap” runs one back checker all the way to your midpoint in a single move — completely safe, no blot left behind. 6-5 is the one roll that escapes a back checker cleanly; take it." },
        { label:"24/18, 13/8", tag:"Run to the edge + stack", correct:false, equity:"−0.06 equity",
          result: after(p=>{ p[24]=[1,'w']; p[18]=[1,'w']; p[13]=[4,'w']; p[8]=[4,'w']; }), highlight:{18:'bad'},
          why:"Stopping on the 18-point leaves a blot right in front of your opponent's blocking points, within easy shot range. The full leap 24/13 reaches total safety — why stop halfway?" },
        { label:"13/8, 13/7", tag:"Build the outfield", correct:false, equity:"−0.11 equity",
          result: after(p=>{ p[13]=[3,'w']; p[8]=[4,'w']; p[7]=[1,'w']; }), highlight:{7:'bad'},
          why:"Building your outfield ignores your trapped back checkers. 6-5 is precisely the roll that frees one to safety in a single move — escaping is worth far more than a speculative builder." }
      ]
    }
  ];

  // ---------- interaction ----------
  const THEME_WARM = { bg:"#EFE7D6",frame:"#D8C7A0",edge:"#C4AF83",ptA:"#E0883A",ptB:"#D2BE94",bar:"#E4D8B9",cw:"#F4EFE3",cwr:"#D9CDB4",cb:"#23201C",cbr:"#3a352c",num:"#9C8A66",good:"#6DA544",bad:"#D8441C",accent:"#E0883A" };

  function mount(target, cfg){
    cfg = cfg || {};
    const el = typeof target === "string" ? document.getElementById(target) : target;
    if(!el) return;
    const theme = Object.assign({}, THEME_WARM, cfg.theme || {});
    let idx = cfg.startIndex || 0;
    el.classList.add("bbd");
    function render(){
      const d = DRILLS[idx % DRILLS.length];
      el.innerHTML = `
        <div class="bbd-board" data-board></div>
        <div class="bbd-panel">
          <div class="bbd-roll"><span class="bbd-chip">ROLL ${d.roll}</span><span class="bbd-count">Drill ${((idx%DRILLS.length)+1)} / ${DRILLS.length}</span></div>
          <h3 class="bbd-q">${d.q}</h3>
          <div class="bbd-options" data-opts>
            ${d.options.map((o,i)=>`<button class="bbd-opt" data-i="${i}"><span class="bbd-opt-move">${o.label}</span><span class="bbd-opt-tag">${o.tag}</span></button>`).join("")}
          </div>
          <div class="bbd-feedback" data-fb hidden></div>
        </div>`;
      const boardEl = el.querySelector("[data-board]");
      boardEl.innerHTML = board(theme, d.start || START, { dice:d.dice });
      const fb = el.querySelector("[data-fb]");
      el.querySelectorAll(".bbd-opt").forEach(btn=>{
        btn.addEventListener("click", ()=> answer(d, parseInt(btn.dataset.i,10), boardEl, fb, el));
      });
      if(cfg.demo){ const pick = cfg.demo==="wrong" ? d.options.findIndex(o=>!o.correct) : d.options.findIndex(o=>o.correct);
        answer(d, pick, boardEl, fb, el); }
    }
    function answer(d, i, boardEl, fb, root){
      const o = d.options[i];
      boardEl.innerHTML = board(theme, o.result, { dice:d.dice, highlight:o.highlight });
      root.querySelectorAll(".bbd-opt").forEach((b,bi)=>{
        b.disabled = true; b.classList.add("done");
        if(d.options[bi].correct) b.classList.add("is-correct");
        if(bi===i && !o.correct) b.classList.add("is-wrong");
      });
      fb.hidden = false;
      fb.className = "bbd-feedback " + (o.correct? "ok":"no");
      fb.innerHTML = `
        <div class="bbd-verdict"><span class="bbd-mark">${o.correct? "✓":"✗"}</span>
          <span class="bbd-vt">${o.correct? "Correct" : "Not quite"}</span>
          <span class="bbd-eq">${o.equity}</span></div>
        <p class="bbd-why">${o.why}</p>
        ${!o.correct? `<p class="bbd-best">Best play: <b>${d.options.find(x=>x.correct).label}</b> — ${d.options.find(x=>x.correct).tag}.</p>`:""}
        <button class="bbd-next" data-next>Next drill →</button>`;
      fb.querySelector("[data-next]").addEventListener("click", ()=>{ idx++; render(); });
    }
    render();
  }

  window.BBDrill = { mount, DRILLS, board, THEME_WARM };
})();
