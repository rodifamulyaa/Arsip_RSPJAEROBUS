const $=id=>document.getElementById(id);
const rp=n=>'Rp '+Math.round(n||0).toLocaleString('id-ID');
const ev=s=>{s=String(s==null?'':s).replace(/\s/g,'');if(!s)return 0;if(!/^[0-9.+\-*\/()]+$/.test(s))return 0;try{const v=Function('"use strict";return ('+s+')')();return isFinite(v)?v:0}catch(e){return 0}};
const saku=(ps,a,b,c)=>ps<=26?a:ps<=29?b:ps<=40?c:0;
const ROWS=['BBM','Tembak BBM','Parkir','E-Tol','Cuci Mobil','Saku Pramugara'];
const REK_MAIN='MARIO SAPUTRA 1080029529832 MANDIRI';
let docs=[],cur=null;
function blank(){return{id:'d'+Date.now(),tgl:new Date().toISOString().slice(0,10),unit:'',spj:'',ps:'',d1:'',d2:'',pramu:'',
 rek:'',harga:'',uj:['','','','','','175000'],re:['','','','','',''],
 r1:'',r2:'',makan:[{k:'',q:'',h:''}],ket:'',mgr:'Yuli Apriyanti'}}
function sample(){const d=blank();return Object.assign(d,{id:'contoh',tgl:'2026-11-26',unit:'7075 AU (PKU-MDN)',spj:'354',ps:'33',
 d1:'Chairaldi',d2:'Syef Peter',pramu:'Mario Saputra',rek:REK_MAIN,harga:'6800',
 uj:['300*6800','50000','20000','300000','0','175000'],re:['680000+680000+680000','50000','20000','','0',''],
 r1:'SYEF PETER 1080026788415 MANDIRI',r2:'CHAIRALDI 1080013009627 MANDIRI',
 makan:[{k:'YOSHINOYA',q:'',h:'36000'},{k:"CFC/D'KRIUK",q:'',h:'15000'}]})}
function load(){try{docs=JSON.parse(localStorage.getItem('rspj')||'[]')}catch(e){docs=[]}
 docs.forEach(d=>{d.unit=String(d.unit||'').replace(/^\s*BM\s+/i,'').toUpperCase()});
 if(!docs.length)docs=[sample()];cur=docs[0]}
function persist(){try{localStorage.setItem('rspj',JSON.stringify(docs))}catch(e){}}
function inp(v,attr,cls){return `<input ${attr||''} value="${String(v==null?'':v).replace(/"/g,'&quot;')}" ${cls||''}>`}
function calc(d){const ps=+d.ps||0,h=+d.harga||0;
 const uj=d.uj.map((x,i)=>i==5?(+x||0):ev(x));
 const re=d.re.map((x,i)=>i==5?saku(ps,175000,225000,275000):ev(x));
 const sd=saku(ps,325000,425000,525000);
 const mk=d.makan.map(m=>(+m.q||0)*(+m.h||0));
 const F=uj.reduce((a,b)=>a+b,0),G=re.reduce((a,b)=>a+b,0);
 return{uj,re,sd,mk,F,G,S:F-G,M:mk.reduce((a,b)=>a+b,0),qty:h?re[0]/h:0}}
function render(){
 ['tgl','unit','spj','ps','d1','d2','pramu','ket','mgr'].forEach(k=>$(k).value=cur[k]);
 const tb=$('tb').tBodies[0];tb.innerHTML='';
 ROWS.forEach((n,i)=>{const tr=document.createElement('tr');
  tr.innerHTML=`<td>${i+1}</td><td>${n}</td><td>${i==0?inp(cur.rek,'data-k="rek"'):'<input class="rk" readonly>'}</td>
  <td class="n">${i==0?'<span id="q0"></span>':''}</td><td class="n">${i==0?inp(cur.harga,'data-k="harga" type="number"','style="width:90px;text-align:right"'):''}</td>
  <td class="n">${inp(cur.uj[i],`data-a="uj" data-i="${i}"`,'style="text-align:right;min-width:130px"')}</td>
  <td class="n">${i==5?'<span id="r5"></span>':inp(cur.re[i],`data-a="re" data-i="${i}"`,'style="text-align:right;min-width:130px"')}</td>`;tb.appendChild(tr)});
 const td=$('td').tBodies[0];td.innerHTML='';
 [['r1','Saku Driver'],['r2','Saku Driver']].forEach((x,i)=>{const tr=document.createElement('tr');
  tr.innerHTML=`<td>${i+1}</td><td>${x[1]}</td><td>${inp(cur[x[0]],`data-k="${x[0]}"`)}</td><td class="n sd"></td><td class="n sd"></td>`;td.appendChild(tr)});
 const tm=$('tm').tBodies[0];tm.innerHTML='';
 cur.makan.forEach((m,i)=>{const tr=document.createElement('tr');
  tr.innerHTML=`<td>${i+1}</td><td>${inp(m.k,`data-m="k" data-i="${i}"`)}</td><td>${inp(m.q,`data-m="q" data-i="${i}" type="number"`,'style="width:80px;text-align:right"')}</td>
  <td>${inp(m.h,`data-m="h" data-i="${i}" type="number"`,'style="width:110px;text-align:right"')}</td><td class="n mk"></td><td><button class="x" data-del="${i}">Hapus</button></td>`;tm.appendChild(tr)});
 totals();list()}
function totals(){const c=calc(cur);
 document.querySelectorAll('input.rk').forEach(e=>e.value=cur.rek);
 $('q0').textContent=c.qty?c.qty.toFixed(1)+' L':'';
 $('r5').textContent=rp(c.re[5]);
 $('tF').textContent=rp(c.F);$('tG').textContent=rp(c.G);
 const s=$('sel');s.textContent=(c.S>=0?'Lebih ':'Kurang ')+rp(Math.abs(c.S));s.className='n sel '+(c.S>=0?'lebih':'kurang');
 document.querySelectorAll('.sd').forEach(e=>e.textContent=rp(c.sd));
 document.querySelectorAll('.mk').forEach((e,i)=>e.textContent=rp(c.mk[i]));
 $('tM').textContent=rp(c.M)}
function list(){const l=$('list');l.innerHTML='';
 docs.forEach(d=>{const c=calc(d),e=document.createElement('div');e.className='item'+(d===cur?' on':'');
  e.innerHTML=`<b>SPJ ${d.spj||'-'} · ${d.tgl}</b><small>${d.unit?'BM '+d.unit:'Tanpa rute'}<br>Selisih: ${c.S>=0?'Lebih':'Kurang'} ${rp(Math.abs(c.S))}</small>`;
  e.onclick=()=>{cur=d;render()};l.appendChild(e)})}
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='unit'){t.value=t.value.toUpperCase();cur.unit=t.value}
 else if(t.id&&t.id in cur){cur[t.id]=t.value}
 else if(t.dataset.k)cur[t.dataset.k]=t.value;
 else if(t.dataset.a)cur[t.dataset.a][+t.dataset.i]=t.value;
 else if(t.dataset.m)cur.makan[+t.dataset.i][t.dataset.m]=t.value;
 totals();list()});
document.addEventListener('click',e=>{const t=e.target;
 if(t.dataset.del!==undefined){cur.makan.splice(+t.dataset.del,1);if(!cur.makan.length)cur.makan.push({k:'',q:'',h:''});render()}});
$('bMakan').onclick=()=>{cur.makan.push({k:'',q:'',h:''});render()};
$('bNew').onclick=()=>{cur=blank();docs.unshift(cur);persist();render()};
$('bSave').onclick=()=>{persist();alert('RSPJ tersimpan di browser ini.')};
$('bPrint').onclick=()=>window.print();
$('bDel').onclick=()=>{if(!confirm('Hapus RSPJ ini?'))return;docs=docs.filter(d=>d!==cur);if(!docs.length)docs=[blank()];cur=docs[0];persist();render()};
$('bExport').onclick=()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const h=['Tanggal','No SPJ','Unit dan rute','Jumlah PS','Driver','Pramugara',...ROWS.map(r=>r+' (uang jalan)'),...ROWS.map(r=>r+' (realisasi)'),'Total uang jalan','Total realisasi','Selisih','Saku driver (per orang)','Total makan','Ket'];
 const r=docs.map(d=>{const c=calc(d);return[d.tgl,d.spj,d.unit?'BM '+d.unit:'',d.ps,d.d1+' dan '+d.d2,d.pramu,...c.uj,...c.re,c.F,c.G,c.S,c.sd,c.M,d.ket].map(q).join(',')});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[h.map(q).join(','),...r].join('\n')],{type:'text/csv'}));a.download='arsip-rspj.csv';a.click()};
load();render();
