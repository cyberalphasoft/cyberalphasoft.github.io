export function weightedMean(rows){
  if(!rows.length)throw new Error('empty');
  let sum=0,weight=0;
  for(const {mark,coef} of rows){
    if(mark===''||coef===''||!Number.isFinite(Number(mark))||!Number.isFinite(Number(coef))||Number(mark)<0||Number(mark)>20||Number(coef)<=0)throw new Error('invalid');
    sum+=Number(mark)*Number(coef);weight+=Number(coef);
  }
  return sum/weight;
}
export function parseDate(s){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error('date');
  const [year,month,day]=s.split('-').map(Number);
  const date=new Date(Date.UTC(2000,0,1));date.setUTCFullYear(year,month-1,day);
  if(year<1||date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)throw new Error('date');
  return date;
}
const daysBetween=(a,b)=>Math.round((b-a)/86400000);
function addMonths(d,n){
  const out=new Date(d);const day=d.getUTCDate();out.setUTCDate(1);out.setUTCMonth(out.getUTCMonth()+n);const end=new Date(out);end.setUTCMonth(end.getUTCMonth()+1,0);out.setUTCDate(Math.min(day,end.getUTCDate()));return out;
}
export function dateDifference(first,last){
  const start=parseDate(first),end=parseDate(last);
  if(start>end)throw new Error('order');
  let months=(end.getUTCFullYear()-start.getUTCFullYear())*12+end.getUTCMonth()-start.getUTCMonth();
  if(addMonths(start,months)>end)months--;
  return {years:Math.floor(months/12),months:months%12,days:daysBetween(addMonths(start,months),end),totalDays:daysBetween(start,end)};
}
export function nextBirthday(birth,reference){
 const start=parseDate(birth),end=parseDate(reference);
 if(start>end)throw new Error('order');
 let months=(end.getUTCFullYear()-start.getUTCFullYear())*12;
 let next=addMonths(start,months);if(next<end)next=addMonths(start,months+12);
 return daysBetween(end,next);
}
export function todayISO(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
