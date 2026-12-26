// 이 페이지에서 내리는 만큼 진행되는 구역: 분개 예시 · 배점(1급 → 2급) · 시험 절차
{const $=s=>document.querySelector(s),{ease,part,narrow}=Hold,row=$('.subs'),subs=[...row.children],tabs=[...document.querySelectorAll('.tabs button')];
Hold.init([Hold.scene('ex','#scene',[1000,520],[700,740],Flow.example,.72),
 {n:'score',span:()=>[$('.qh'),row],len:vh=>vh*(narrow()?.8:.5),lead:.22,draw:p=>{const x=ease(p,.36,.62);
  row.style.transform=narrow()&&!Hold.still?`translate3d(calc(${-x}*(100% + var(--x) + 4px)),0,0)`:'';subs[0].style.setProperty('--k',part(p,0,narrow()?.34:.5));subs[1].style.setProperty('--k',part(p,narrow()?.48:.45,.95));tabs.forEach((t,i)=>t.ariaSelected=i===Math.round(x))}},
 Hold.exam()]);
tabs.forEach((t,i)=>t.addEventListener('click',()=>Hold.to('score',[.33,.97][i])));
Promise.all(['600 20px Pretendard','700 20px Pretendard','800 20px Pretendard'].map(f=>document.fonts.load(f,'택시'))).then(Hold.redraw)}
