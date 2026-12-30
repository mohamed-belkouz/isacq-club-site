'use client';import {useEffect} from 'react';
export default function Fx(){useEffect(()=>{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('main section,main .card').forEach(el=>{el.classList.add('reveal');io.observe(el)});
// animated counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target as HTMLElement;const end=parseFloat(el.dataset.count||'0');const suf=el.dataset.suffix||'';const t0=performance.now();
const tick=(t:number)=>{const p=Math.min(1,(t-t0)/1600);const v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.4});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// 3D tilt + glow tracking on cards
const move=(e:MouseEvent)=>{const c=(e.target as HTMLElement).closest('.card') as HTMLElement|null;if(!c)return;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
c.style.transform=`perspective(900px) rotateX(${(0.5-y)*6}deg) rotateY(${(x-0.5)*6}deg) translateY(-4px)`};
const out=(e:MouseEvent)=>{const c=(e.target as HTMLElement).closest('.card') as HTMLElement|null;if(c)c.style.transform=''};
document.addEventListener('mousemove',move);document.addEventListener('mouseout',out);
return ()=>{io.disconnect();cio.disconnect();document.removeEventListener('mousemove',move);document.removeEventListener('mouseout',out)}},[]);return null}
