import {allocate,report} from './core.mjs';
import {$,el,readInteger,table,download} from './share.mjs';
let current;
function update() {
  const count=Number($('host-count').value);
  for(let i=1;i<=4;i++){ $('host-field-'+i).hidden=i>count; $('host-'+i).disabled=i>count; }
  try {
    current=allocate(Array.from({length:count},(_,i)=>readInteger('host-'+(i+1))),readInteger('other'));
    $('error').textContent=''; $('export').disabled=false;
    $('allocated').textContent=current.allocated; $('waiting').textContent=current.waiting; $('unused').textContent=current.available;
    $('status').textContent=current.fits ? `All ${current.requested} requests fit in the ${current.budget} application slots.` : `${current.waiting} of ${current.requested} requests wait: only ${current.budget} application slots remain.`;
    table($('allocation'),['Host','Requested','Allocated','Waiting'],current.hosts.map(h=>[h.host,h.demand,h.granted,h.waiting]),'Allocation by local host');
    const classes=[...Array(current.other).fill('other'),...current.hosts.flatMap(h=>Array(h.granted).fill('host'+h.host)),...Array(current.available).fill('empty')];
    $('slots').replaceChildren(...classes.map(c=>el('span','','slot '+c)));
  } catch(error) {
    current=null; $('error').textContent=error.message; $('status').textContent='Correct the input to calculate an allocation.';
    $('export').disabled=true; for(const id of ['allocated','waiting','unused']) $(id).textContent='—';
    $('allocation').replaceChildren(); $('slots').replaceChildren();
  }
}
for(const id of ['host-count','host-1','host-2','host-3','host-4','other']) $(id).addEventListener('input',update);
$('example').addEventListener('click',()=>{ $('host-count').value='4';$('other').value='4';for(let i=1;i<=4;i++)$('host-'+i).value='24';update(); });
$('full').addEventListener('click',()=>{ $('host-count').value='1';$('other').value='0';$('host-1').value='255';update(); });
$('export').addEventListener('click',()=>{if(current)download(report(current),'rfc-0009-capacity.txt');});
update();
