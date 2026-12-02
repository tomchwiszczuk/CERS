// This deterministic series is illustrative. It is not historical CERS performance.
const DAY = 86400000;
const anchors = [
  ['2012-01-13', 60], ['2014-06-30', 76], ['2016-06-30', 88],
  ['2018-06-30', 96], ['2020-02-29', 109], ['2020-03-31', 94],
  ['2021-06-30', 108], ['2022-01-31', 116], ['2022-10-31', 110],
  ['2023-06-30', 118], ['2024-02-29', 126], ['2024-10-31', 139],
  ['2025-06-30', 151], ['2026-02-28', 162], ['2026-06-30', 171],
].map(([date, value]) => ({ date: Date.parse(date+'T00:00:00Z'), value }));
export function createDemoSeries() {
  const series = [];
  let segment = 0;
  for (let date = anchors[0].date, n = 0; date <= anchors.at(-1).date; date += DAY, n++) {
    while (segment < anchors.length-2 && date > anchors[segment+1].date) segment++;
    const a=anchors[segment], b=anchors[segment+1], t=(date-a.date)/(b.date-a.date);
    const wiggle = Math.sin(t*Math.PI) * (Math.sin(n*.11)*.14 + Math.sin(n*.031)*.27);
    series.push({date, value: a.value+(b.value-a.value)*t+wiggle});
  }
  return series;
}
export const periods = ['1M','3M','6M','YTD','1Y','3Y','5Y','Max'];
export function startOfPeriod(end, period) {
  const d=new Date(end);
  const months={ '1M':1, '3M':3, '6M':6, '1Y':12, '3Y':36, '5Y':60 };
  if (period==='Max') return -Infinity;
  if (period==='YTD') return Date.UTC(d.getUTCFullYear()-1,11,31);
  if (!(period in months)) throw new Error('Unsupported chart period');
  const day=d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth()-months[period]);
  d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));
  return +d;
}
export function selectPeriod(series, period) {
  if (!series.length) return { points:[], change:0 };
  const selected=series.filter(p=>p.date>=startOfPeriod(series.at(-1).date,period));
  const base=selected[0].value;
  return { points:selected.map(p=>({ date:p.date,value:p.value/base*100 })), change:(selected.at(-1).value/base-1)*100 };
}
export function plotGeometry(points, width=1000, height=285) {
  if (points.length<2) throw new Error('A chart requires at least two points');
  const padding={left:55,right:12,top:15,bottom:40};
  const rawMin=Math.min(...points.map(p=>p.value)), rawMax=Math.max(...points.map(p=>p.value));
  const step=Math.max(1,Math.ceil((rawMax-rawMin)/5/5)*5);
  const min=Math.floor((rawMin-.5)/step)*step, max=Math.ceil((rawMax+.5)/step)*step;
  const x=(date)=>padding.left+(date-points[0].date)/(points.at(-1).date-points[0].date)*(width-padding.left-padding.right);
  const y=(value)=>height-padding.bottom-(value-min)/(max-min)*(height-padding.top-padding.bottom);
  const ticks=[];for(let value=min;value<=max;value+=step)ticks.push({value,y:y(value)});
  const stride=Math.max(1,Math.floor(points.length/450));
  const sampled=points.filter((_,i)=>i%stride===0||i===points.length-1);
  const line=sampled.map((p,i)=>`${i?'L':'M'}${x(p.date).toFixed(2)},${y(p.value).toFixed(2)}`).join(' ');
  const floor=height-padding.bottom;
  const area=`${line} L${x(points.at(-1).date)},${floor} L${x(points[0].date)},${floor} Z`;
  return {width,height,padding,min,max,ticks,x,y,line,area};
}
