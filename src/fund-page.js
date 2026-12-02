import {createDemoSeries,selectPeriod,plotGeometry} from './chart-model.js';

const svg=document.querySelector('#performance-chart'), shell=document.querySelector('#chart-shell'), tooltip=document.querySelector('#chart-tooltip');
const buttons=[...document.querySelectorAll('[data-period]')], series=createDemoSeries();
const number=new Intl.NumberFormat('en-IE',{minimumFractionDigits:2,maximumFractionDigits:2});
const shortDate=new Intl.DateTimeFormat('en-IE',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
let currentPeriod='5Y',selected,geometry,keyboardIndex=0;
function renderChart(period){
  currentPeriod=period; selected=selectPeriod(series,period);keyboardIndex=selected.points.length-1;
  const width=Math.max(300,Math.round(shell.clientWidth));
  const height=window.matchMedia('(max-width:600px)').matches?240:285;
  geometry=plotGeometry(selected.points,width,height);
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  svg.setAttribute('tabindex','0');
  svg.setAttribute('aria-label',`Illustrative performance for ${period}. Change ${number.format(selected.change)} percent. Use left and right arrow keys to explore dates.`);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.period===period)));
  document.querySelector('#period-return').textContent=`${selected.change>=0?'+':''}${number.format(selected.change)}%`;
  document.querySelector('#chart-range').textContent=`${shortDate.format(selected.points[0].date)} – ${shortDate.format(selected.points.at(-1).date)}`;
  const {x,y,padding,ticks,line,area}=geometry;
  const count=width<500?3:7, dateFormat=new Intl.DateTimeFormat('en-IE',{month:'short',...(period==='1M'?{day:'numeric'}:{year:'numeric'}),timeZone:'UTC'});
  svg.innerHTML=`<title id="chart-title">Illustrative cumulative performance — ${period}</title><desc id="chart-desc">Illustrative data, not historical CERS returns. Index rebased to 100. Use left and right arrow keys to explore dates.</desc><defs><linearGradient id="area-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0076c0" stop-opacity=".18"/><stop offset="100%" stop-color="#0076c0" stop-opacity=".12"/></linearGradient></defs>${ticks.map(t=>`<line x1="${padding.left}" y1="${t.y}" x2="${width-padding.right}" y2="${t.y}" stroke="#dde5f1"/><text x="${padding.left-9}" y="${t.y+4}" text-anchor="end">${t.value}</text>`).join('')}<path data-chart-area d="${area}" fill="url(#area-fill)"/><path data-chart-line d="${line}" fill="none" stroke="#247dcc" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>${Array.from({length:count},(_,i)=>{const p=selected.points[Math.round(i/(count-1)*(selected.points.length-1))];return `<text x="${x(p.date)}" y="${height-11}" text-anchor="${i===0?'start':i===count-1?'end':'middle'}">${dateFormat.format(p.date)}</text>`;}).join('')}<g id="chart-crosshair" style="display:none" aria-hidden="true"><line y1="${padding.top}" y2="${height-padding.bottom}" stroke="#7894b5" stroke-dasharray="3 4"/><circle r="4" fill="#247dcc" stroke="white" stroke-width="2"/></g>`;
  hideTooltip();
}
function showPoint(index){
  keyboardIndex=Math.max(0,Math.min(index,selected.points.length-1));
  const point=selected.points[keyboardIndex],x=geometry.x(point.date),y=geometry.y(point.value);
  const crosshair=svg.querySelector('#chart-crosshair');crosshair.style.display='';
  const line=crosshair.querySelector('line');line.setAttribute('x1',x);line.setAttribute('x2',x);
  const circle=crosshair.querySelector('circle');circle.setAttribute('cx',x);circle.setAttribute('cy',y);
  tooltip.hidden=false;tooltip.innerHTML=`${shortDate.format(point.date)}<strong>Index ${number.format(point.value)}</strong><span>Illustrative data</span>`;
  tooltip.style.left=`${Math.max(4,Math.min(x-70,shell.clientWidth-tooltip.offsetWidth-4))}px`;
  tooltip.style.top=`${Math.max(0,y-tooltip.offsetHeight-12)}px`;
  svg.setAttribute('aria-label',`Illustrative data. ${shortDate.format(point.date)}, index ${number.format(point.value)}. Use left and right arrow keys to explore.`);
}
function hideTooltip(){tooltip.hidden=true;const c=svg.querySelector('#chart-crosshair');if(c)c.style.display='none';}
svg.addEventListener('pointermove',event=>{const rect=svg.getBoundingClientRect();const ratio=(event.clientX-rect.left-geometry.padding.left)/(geometry.width-geometry.padding.left-geometry.padding.right);showPoint(Math.round(ratio*(selected.points.length-1)));});
svg.addEventListener('pointerleave',hideTooltip);svg.addEventListener('blur',hideTooltip);
svg.addEventListener('keydown',event=>{const shift=event.shiftKey?30:1;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();showPoint(keyboardIndex+(event.key==='ArrowRight'?shift:-shift));}else if(event.key==='Home'||event.key==='End'){event.preventDefault();showPoint(event.key==='Home'?0:selected.points.length-1);}else if(event.key==='Escape')hideTooltip();});
buttons.forEach(b=>b.addEventListener('click',()=>renderChart(b.dataset.period)));
new ResizeObserver(()=>renderChart(currentPeriod)).observe(shell);
renderChart(currentPeriod);

