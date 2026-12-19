// const standard=[
// ['Amul Full cream',74.50],['MD cow ltr',63.50],['MD cow H',64.50],['MD CHM',19],['Amul CH',29],['HW CH',18],['HW dahi',45],['Amul 400gm',35],['Amul 200gm',95],['Amul 1kg',80],['Amul dahi lite',47],['JP',45],['HW COW',35],['Buffalo',84],['Amul TM',60.50],['MD full cream',74.50],['Amul cow ltr',63],['Amul cow H',64],['HW full cream',73],['CUP tray',81]];
// const catalogue=[
// ['Mother','Cow ltr',868,'crate'],['Mother','Cow H',882,'crate'],['Mother','CH',17.75,'unit'],['Mother','MDFC 19+16',74.30,'unit'],['Mother','JP 13',43,'unit'],
// ['Amul','FC 36 ltr',874.5,'crate'],['Amul','FC 38 H',874.5,'crate'],['Amul','CH 3 crate',400,'crate'],['Amul','TM 11 ltr / 11 H',58.66,'unit'],['Amul','400gm × 30',33,'unit'],['Amul','200gm × 12',88.33,'unit'],['Amul','Buffalo × 55',82,'unit'],['Amul','Cow 30 H',62.5,'unit'],['Amul','Cow 6 ltr / kg',61.5,'unit'],['Amul','Bacha 8kg',43.66,'unit'],['Amul','CUP tray',81,'tray'],
// ['Sonu','FCM 17–18',878,'crate'],['Sonu','CH 1 crate',427.5,'crate'],['Sonu','400gm × 15',34,'unit'],['Sonu','200gm × 5',92,'unit'],['Sonu','Buffalo × 20',83,'unit'],['Sonu','TM 6-6',59.66,'unit']];
// const key='dairy-bill-v3', $=id=>document.getElementById(id);
// let products=[...standard.map(([name,rate],i)=>({id:1001+i,group:'Standard',name,rate,unit:'unit'})),...catalogue.map(([group,name,rate,unit],i)=>({id:i+1,group,name,rate,unit}))], quantities={},editing=false,paid=null;
// const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// let ledger={date:today(),saved:0,previous:0,received:0,history:[]};
// try{
//  const current=JSON.parse(localStorage.getItem(key));
//  if(current&&Array.isArray(current.products)){products=current.products;quantities=current.quantities||{};paid=current.paid??null;ledger=current.ledger||ledger}
//  else {
//   const old=JSON.parse(localStorage.getItem('dairy-bill-v2'));
//   if(old&&Array.isArray(old.products)){
//    ledger=old.ledger||ledger;paid=old.paid??null;
//    for(const p of old.products){
//     const q=Number(old.quantities?.[p.id])||0;
//     let id=p.group==='Previous catalogue'?1000+(p.id-100):p.id;
//     let target=products.find(x=>x.id===id);
//     if(!target){id=Math.max(...products.map(x=>x.id))+1;target={id,group:p.group==='Previous catalogue'?'Standard':p.group||'Standard'};products.push(target)}
//     const mode=p.mode||p.unit||'unit';
//     const rate=mode==='litre'?p.litreRate:mode==='crate'&&p.unit!=='crate'?p.crateRate:mode==='unit'&&p.unit==='crate'?p.unitRate:p.rate;
//     if(Number.isFinite(rate)){target.rate=rate;target.unit=mode}
//     if(q)quantities[id]=q;
//    }
//   } else {
//    const v1=JSON.parse(localStorage.getItem('dairy-bill-v1'));
//    if(v1&&Array.isArray(v1.products)){paid=v1.paid??null;for(const p of v1.products){const target=products.find(x=>x.id===1000+p.id);if(target){target.rate=p.rate;quantities[target.id]=v1.quantities?.[p.id]||0}}}
//   }
//  }
// }catch(e){}
// if(ledger.date!==today()){ledger={date:today(),saved:0,previous:ledger.previous+ledger.saved-ledger.received,received:0,history:[]}}
// const money=n=>'₹'+(n/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
// const cents=n=>Math.round(Number(n)*100);
// const qty=p=>Math.max(0,Math.min(9999,(billingUnit(p)==='litre'?Math.round((Number(quantities[p.id])||0)*100)/100:Math.floor(Number(quantities[p.id])||0))));
// function save(){try{localStorage.setItem(key,JSON.stringify({products,quantities,paid,ledger}))}catch(e){}}
// function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
// function button(txt,cls,fn,label){const b=el('button',cls,txt);b.type='button';b.onclick=fn;if(label)b.setAttribute('aria-label',label);return b}
// let view='standard',brand='All';
// function billingUnit(p){return p.unit||'unit'}
// function billingRate(p){return p.rate}
// function labelGroup(g){return g==='Mother'?'Mother Dairy':g||'Other'}
// function renderTabs(){
//  $('litreTab').classList.toggle('active',view==='standard');$('brandTab').classList.toggle('active',view==='brand');
//  $('litreTab').setAttribute('aria-pressed',view==='standard');$('brandTab').setAttribute('aria-pressed',view==='brand');
//  $('brands').hidden=view==='standard';const bar=$('brands');bar.replaceChildren();
//  ['All','Mother','Amul','Sonu'].forEach(g=>{const b=button(g==='All'?'All brands':labelGroup(g),'btn'+(brand===g?' active':''),()=>{brand=g;renderProducts()});b.setAttribute('aria-pressed',brand===g);bar.append(b)});
// }
// $('litreTab').onclick=()=>{view='standard';$('search').value='';renderProducts()};
// $('brandTab').onclick=()=>{view='brand';$('search').value='';renderProducts()};
// function renderProducts(){
//  const list=$('products');list.replaceChildren();const q=$('search').value.trim().toLowerCase();renderTabs();let lastGroup='';
//  products.filter(p=>(view==='standard'?p.group==='Standard':p.group!=='Standard'&&(brand==='All'||p.group===brand))&&((p.group||'')+' '+p.name).toLowerCase().includes(q)).forEach(p=>{
//   if(view==='brand'&&p.group!==lastGroup){lastGroup=p.group;list.append(el('div','grouphead',labelGroup(lastGroup)))}
//   const row=el('div','row'+(qty(p)?' selected':''));const info=el('div');info.style.minWidth='0';
//   if(editing){
//    const fields=el('div','editfields');const n=el('input');n.value=p.name;n.maxLength=80;n.setAttribute('aria-label','Item name');
//    n.onchange=()=>{if(n.value.trim())p.name=n.value.trim();else n.value=p.name;save();renderBill()};
//    const r=el('input','price');r.type='number';r.min='0';r.max='999999';r.step='0.01';r.value=p.rate;r.setAttribute('aria-label','Rate for '+p.name);
//    r.onchange=()=>{if(r.value!==''&&r.checkValidity()){p.rate=cents(r.value)/100;save();renderBill()}else r.value=p.rate};
//    fields.append(n,r);info.append(fields,el('small','rate','Rate / '+billingUnit(p)));
//    row.append(info,button('Remove','remove',()=>{if(qty(p)){toast('Clear quantity first');return}if(confirm('Remove '+p.name+'?')){products=products.filter(x=>x.id!==p.id);save();renderProducts();renderBill()}}));
//   }else{
//    info.append(el('div','name',p.name),el('div','rate',money(cents(p.rate))+' / '+billingUnit(p)));
//    const step=el('div','step');step.append(button('−','',()=>change(p,-1),'Decrease '+p.name),el('span','qty',qty(p)),button('+','plus',()=>change(p,1),'Increase '+p.name));row.append(info,step);
//   }
//   list.append(row);
//  });
//  if(!list.children.length)list.append(el('div','empty','No matching items'));
// }
// function change(p,d){quantities[p.id]=Math.max(0,Math.min(9999,qty(p)+d));save();renderProducts();renderBill()}
// function selected(){return products.filter(p=>qty(p)>0)}
// function total(){return selected().reduce((s,p)=>s+Math.round(cents(billingRate(p))*qty(p)),0)}
// function itemBrand(p){
//  if(p.group&&p.group!=='Standard')return labelGroup(p.group);
//  const n=p.name.trim();
//  if(/^amul\b/i.test(n))return 'Amul';
//  if(/^(md|mother(?: dairy)?)\b/i.test(n))return 'Mother Dairy';
//  if(/^hw\b/i.test(n))return 'HW';
//  if(/^sonu\b/i.test(n))return 'Sonu';
//  return 'Other';
// }
// function brandBreakdown(){
//  const sums=new Map();
//  selected().forEach(p=>{const brand=itemBrand(p);sums.set(brand,(sums.get(brand)||0)+Math.round(cents(billingRate(p))*qty(p)))});
//  return [...sums.entries()];
// }
// function renderBrandTotals(){
//  const box=$('brandTotals'), sums=brandBreakdown();box.replaceChildren();box.hidden=!sums.length;box.className='brandtotals';
//  if(!sums.length)return;
//  box.append(el('h3','','Brand-wise total'));
//  sums.forEach(([brand,amount])=>{const row=el('div','lineitem');row.append(el('span','',brand),el('strong','',money(amount)));box.append(row)});
// }
// function renderBill(){const items=selected(), t=total(), count=items.reduce((s,p)=>s+qty(p),0);const b=$('bill');b.replaceChildren();
// if(!items.length)b.append(el('div','empty','Select products to start a bill.'));
// items.forEach(p=>{const line=el('div','lineitem');const desc=el('div','',p.name);desc.append(el('small','',qty(p)+' '+billingUnit(p)+' × '+money(cents(billingRate(p)))));line.append(desc,el('strong','',money(Math.round(cents(billingRate(p))*qty(p)))));b.append(line)});
// $('count').textContent=count+' units · '+items.length+' products';$('total').textContent=money(t);$('jumpTotal').textContent=money(t);$('jump').hidden=!count;document.body.classList.toggle('has-items',!!count);
// ['share','copy','reset','saveBill'].forEach(id=>$(id).disabled=!count&&!(id==='reset'&&paid!==null));renderBalance();renderDaily();renderBrandTotals();}
// function renderBalance(){const t=total(), diff=t-(paid===null?0:cents(paid));$('balanceLabel').textContent=paid===null?'Balance':diff<0?'Change to return':diff===0?' Paid in full':'Balance due';$('balanceValue').textContent=money(Math.abs(diff));$('balance').classList.toggle('due',paid!==null&&diff>0)}
// function message(){const lines=['*Dairy Bill*',''];selected().forEach(p=>lines.push((p.group?p.group+' ':'')+p.name+' ('+billingUnit(p)+') × '+qty(p)+' = '+money(Math.round(cents(billingRate(p))*qty(p)))));lines.push('','*Brand-wise total*');brandBreakdown().forEach(([brand,amount])=>lines.push(brand+': '+money(amount)));lines.push('','*Total: '+money(total())+'*');if(paid!==null){const diff=total()-cents(paid);lines.push('Received: '+money(cents(paid)),(diff<0?'Change: ':diff===0?'Balance: ':'Due: ')+money(Math.abs(diff)))}return lines.join('\n')}
// let toastTimer;function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2500)}
// $('search').oninput=renderProducts;
// $('edit').onclick=()=>{editing=!editing;$('edit').textContent=editing?'Done':'Edit rates';$('edit').classList.toggle('active',editing);$('showAdd').hidden=!editing;if(!editing)$('addForm').hidden=true;renderProducts()};
// $('showAdd').onclick=()=>{$('addForm').hidden=!$('addForm').hidden;if(!$('addForm').hidden)$('newName').focus()};
// $('addForm').onsubmit=e=>{e.preventDefault();const name=$('newName').value.trim();if(!name)return;products.push({id:Math.max(0,...products.map(p=>p.id))+1,group:view==='standard'?'Standard':brand==='All'?'Other':brand,unit:'unit',name,rate:cents($('newPrice').value)/100});save();$('addForm').reset();$('addForm').hidden=true;$('search').value='';renderProducts();toast('Item added')};
// $('paid').value=paid===null?'':paid;
// $('paid').oninput=()=>{const v=$('paid').value;paid=v===''||!$('paid').checkValidity()?null:Number(v);save();renderBill()};
// $('share').onclick=()=>{if(selected().length)window.open('https://wa.me/?text='+encodeURIComponent(message()),'_blank','noopener,noreferrer')};
// $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(message());toast('Bill copied')}catch(e){const box=el('textarea');box.value=message();document.body.append(box);box.select();const ok=document.execCommand('copy');box.remove();toast(ok?'Bill copied':'Copy unavailable in this browser')}};
// function renderDaily(){
//  const totalToday=ledger.saved+total(), balance=ledger.previous+totalToday-ledger.received;
//  $('dayLabel').textContent=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
//  $('dayTotal').textContent=money(totalToday);
//  $('dayBalance').textContent=money(Math.abs(balance));
//  $('dayFormula').textContent=balance<0?'Extra received / credit':'Previous + bills − received';
//  const history=ledger.history||[];const list=$('historyList');list.replaceChildren();$('history').hidden=!history.length;
//  history.forEach((entry,i)=>{const row=el('div','lineitem');row.append(el('span','',entry.label+' · '+money(entry.total)),button('Undo','btn',()=>{
//   if(!confirm('Remove this saved bill from today’s total?'))return;
//   ledger.saved-=entry.total;ledger.history.splice(i,1);save();renderDaily();toast('Saved bill removed');
//  }));list.append(row)});

// }
// function bindLedger(id,prop){
//  $(id).value=ledger[prop]?ledger[prop]/100:'';
//  $(id).oninput=()=>{const v=$(id).value;if(v!==''&&!$(id).checkValidity())return;ledger[prop]=v===''?0:cents(v);save();renderDaily()};
// }
// bindLedger('previous','previous');bindLedger('received','received');
// function clearDraft(){quantities={};paid=null;$('paid').value='';save();renderProducts();renderBill()}
// $('saveBill').onclick=()=>{
//  if(!selected().length)return;
//  ledger.saved+=total();
//  (ledger.history||=[]).push({total:total(),label:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})});
//  clearDraft();
//  toast('Bill saved to today’s total');
// };
// $('reset').onclick=()=>{if(!confirm('Clear current draft? Saved daily totals will stay.'))return;clearDraft();window.scrollTo({top:0,behavior:'smooth'});toast('Draft cleared')};
// $('jump').onclick=()=>$('billPanel').scrollIntoView({behavior:'smooth',block:'start'});
// renderProducts();renderBill();

const standard=[
['Amul Full cream',74.50],['MD cow ltr',63.50],['MD cow H',64.50],['MD CHM',19],['Amul CH',29],['HW CH',18],['HW dahi',45],['Amul 400gm',35],['Amul 200gm',95],['Amul 1kg',80],['Amul dahi lite',47],['JP',45],['HW COW',35],['Buffalo',84],['Amul TM',60.50],['MD full cream',74.50],['Amul cow ltr',63],['Amul cow H',64],['HW full cream',73],['CUP tray',81]];
const catalogue=[
['Mother','Cow ltr',868,'crate'],['Mother','Cow H',882,'crate'],['Mother','CH',17.75,'unit'],['Mother','MDFC 19+16',74.30,'unit'],['Mother','JP 13',43,'unit'],
['Amul','FC 36 ltr',874.5,'crate'],['Amul','FC 38 H',874.5,'crate'],['Amul','CH 3 crate',400,'crate'],['Amul','TM 11 ltr / 11 H',58.66,'unit'],['Amul','400gm × 30',33,'unit'],['Amul','200gm × 12',88.33,'unit'],['Amul','Buffalo × 55',82,'unit'],['Amul','Cow 30 H',62.5,'unit'],['Amul','Cow 6 ltr / kg',61.5,'unit'],['Amul','Bacha 8kg',43.66,'unit'],['Amul','CUP tray',81,'tray'],
['Sonu','FCM 17–18',878,'crate'],['Sonu','CH 1 crate',427.5,'crate'],['Sonu','400gm × 15',34,'unit'],['Sonu','200gm × 5',92,'unit'],['Sonu','Buffalo × 20',83,'unit'],['Sonu','TM 6-6',59.66,'unit']];
const key='dairy-bill-v3', $=id=>document.getElementById(id);
let products=[...standard.map(([name,rate],i)=>({id:1001+i,group:'Standard',name,rate,unit:'unit'})),...catalogue.map(([group,name,rate,unit],i)=>({id:i+1,group,name,rate,unit}))], quantities={},editing=false,paid=null,opening=0;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let ledger={date:today(),saved:0,previous:0,received:0,history:[]};
try{
 const current=JSON.parse(localStorage.getItem(key));
 if(current&&Array.isArray(current.products)){products=current.products;quantities=current.quantities||{};paid=current.paid??null;opening=Number.isFinite(current.opening)?current.opening:0;ledger=current.ledger||ledger}
 else {
  const old=JSON.parse(localStorage.getItem('dairy-bill-v2'));
  if(old&&Array.isArray(old.products)){
   ledger=old.ledger||ledger;paid=old.paid??null;
   for(const p of old.products){
    const q=Number(old.quantities?.[p.id])||0;
    let id=p.group==='Previous catalogue'?1000+(p.id-100):p.id;
    let target=products.find(x=>x.id===id);
    if(!target){id=Math.max(...products.map(x=>x.id))+1;target={id,group:p.group==='Previous catalogue'?'Standard':p.group||'Standard'};products.push(target)}
    const mode=p.mode||p.unit||'unit';
    const rate=mode==='litre'?p.litreRate:mode==='crate'&&p.unit!=='crate'?p.crateRate:mode==='unit'&&p.unit==='crate'?p.unitRate:p.rate;
    if(Number.isFinite(rate)){target.rate=rate;target.unit=mode}
    if(q)quantities[id]=q;
   }
  } else {
   const v1=JSON.parse(localStorage.getItem('dairy-bill-v1'));
   if(v1&&Array.isArray(v1.products)){paid=v1.paid??null;for(const p of v1.products){const target=products.find(x=>x.id===1000+p.id);if(target){target.rate=p.rate;quantities[target.id]=v1.quantities?.[p.id]||0}}}
  }
 }
}catch(e){}
if(ledger.date!==today()){ledger={date:today(),saved:0,previous:ledger.previous+ledger.saved-ledger.received,received:0,history:[]}}
const money=n=>'₹'+(n/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const cents=n=>Math.round(Number(n)*100);
const qty=p=>Math.max(0,Math.min(9999,(billingUnit(p)==='litre'?Math.round((Number(quantities[p.id])||0)*100)/100:Math.floor(Number(quantities[p.id])||0))));
function save(){try{localStorage.setItem(key,JSON.stringify({products,quantities,paid,opening,ledger}))}catch(e){}}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(txt,cls,fn,label){const b=el('button',cls,txt);b.type='button';b.onclick=fn;if(label)b.setAttribute('aria-label',label);return b}
let view='standard',brand='All';
function billingUnit(p){return p.unit||'unit'}
function billingRate(p){return p.rate}
function labelGroup(g){return g==='Mother'?'Mother Dairy':g||'Other'}
function renderTabs(){
 $('litreTab').classList.toggle('active',view==='standard');$('brandTab').classList.toggle('active',view==='brand');
 $('litreTab').setAttribute('aria-pressed',view==='standard');$('brandTab').setAttribute('aria-pressed',view==='brand');
 $('brands').hidden=view==='standard';const bar=$('brands');bar.replaceChildren();
 ['All','Mother','Amul','Sonu'].forEach(g=>{const b=button(g==='All'?'All brands':labelGroup(g),'btn'+(brand===g?' active':''),()=>{brand=g;renderProducts()});b.setAttribute('aria-pressed',brand===g);bar.append(b)});
}
$('litreTab').onclick=()=>{view='standard';$('search').value='';renderProducts()};
$('brandTab').onclick=()=>{view='brand';$('search').value='';renderProducts()};
function renderProducts(){
 const list=$('products');list.replaceChildren();const q=$('search').value.trim().toLowerCase();renderTabs();let lastGroup='';
 products.filter(p=>(view==='standard'?p.group==='Standard':p.group!=='Standard'&&(brand==='All'||p.group===brand))&&((p.group||'')+' '+p.name).toLowerCase().includes(q)).forEach(p=>{
  if(view==='brand'&&p.group!==lastGroup){lastGroup=p.group;list.append(el('div','grouphead',labelGroup(lastGroup)))}
  const row=el('div','row'+(qty(p)?' selected':''));const info=el('div');info.style.minWidth='0';
  if(editing){
   const fields=el('div','editfields');const n=el('input');n.value=p.name;n.maxLength=80;n.setAttribute('aria-label','Item name');
   n.onchange=()=>{if(n.value.trim())p.name=n.value.trim();else n.value=p.name;save();renderBill()};
   const r=el('input','price');r.type='number';r.min='0';r.max='999999';r.step='0.01';r.value=p.rate;r.setAttribute('aria-label','Rate for '+p.name);
   r.onchange=()=>{if(r.value!==''&&r.checkValidity()){p.rate=cents(r.value)/100;save();renderBill()}else r.value=p.rate};
   fields.append(n,r);info.append(fields,el('small','rate','Rate / '+billingUnit(p)));
   row.append(info,button('Remove','remove',()=>{if(qty(p)){toast('Clear quantity first');return}if(confirm('Remove '+p.name+'?')){products=products.filter(x=>x.id!==p.id);save();renderProducts();renderBill()}}));
  }else{
   info.append(el('div','name',p.name),el('div','rate',money(cents(p.rate))+' / '+billingUnit(p)));
   const step=el('div','step');step.append(button('−','',()=>change(p,-1),'Decrease '+p.name),el('span','qty',qty(p)),button('+','plus',()=>change(p,1),'Increase '+p.name));row.append(info,step);
  }
  list.append(row);
 });
 if(!list.children.length)list.append(el('div','empty','No matching items'));
}
function change(p,d){quantities[p.id]=Math.max(0,Math.min(9999,qty(p)+d));save();renderProducts();renderBill()}
function selected(){return products.filter(p=>qty(p)>0)}
function total(){return selected().reduce((s,p)=>s+Math.round(cents(billingRate(p))*qty(p)),0)}
function itemBrand(p){
 if(p.group&&p.group!=='Standard')return labelGroup(p.group);
 const n=p.name.trim();
 if(/^amul\b/i.test(n))return 'Amul';
 if(/^(md|mother(?: dairy)?)\b/i.test(n))return 'Mother Dairy';
 if(/^hw\b/i.test(n))return 'HW';
 if(/^sonu\b/i.test(n))return 'Sonu';
 return 'Other';
}
function brandBreakdown(){
 const sums=new Map();
 selected().forEach(p=>{const brand=itemBrand(p);sums.set(brand,(sums.get(brand)||0)+Math.round(cents(billingRate(p))*qty(p)))});
 return [...sums.entries()];
}
function renderBrandTotals(){
 const box=$('brandTotals'), sums=brandBreakdown();box.replaceChildren();box.hidden=!sums.length;box.className='brandtotals';
 if(!sums.length)return;
 box.append(el('h3','','Brand-wise total'));
 sums.forEach(([brand,amount])=>{const row=el('div','lineitem');row.append(el('span','',brand),el('strong','',money(amount)));box.append(row)});
}
function renderBill(){const items=selected(), t=total(), count=items.reduce((s,p)=>s+qty(p),0);const b=$('bill');b.replaceChildren();
if(!items.length)b.append(el('div','empty','Select products to start a bill.'));
items.forEach(p=>{const line=el('div','lineitem');const desc=el('div','',p.name);desc.append(el('small','',qty(p)+' '+billingUnit(p)+' × '+money(cents(billingRate(p)))));line.append(desc,el('strong','',money(Math.round(cents(billingRate(p))*qty(p)))));b.append(line)});
$('count').textContent=count+' units · '+items.length+' products';$('total').textContent=money(t);$('jumpTotal').textContent=money(t);$('jump').hidden=!count;document.body.classList.toggle('has-items',!!count);
['share','copy','reset','saveBill','viewBill'].forEach(id=>$(id).disabled=!count&&!(id==='reset'&&paid!==null));renderBalance();renderDaily();renderBrandTotals();}
function balanceDiff(){return total()+opening-(paid===null?0:cents(paid))}
function renderBalance(){
 const diff=balanceDiff();
 $('balanceLabel').textContent=diff<0?'Change to return':'Final balance';
 $('balanceValue').textContent=money(Math.abs(diff));
 $('balance').classList.toggle('due',diff>0);
}
$('opening').value=opening?opening/100:'';
$('opening').oninput=()=>{
 const v=$('opening').value;if(v!==''&&!$('opening').checkValidity())return;
 opening=v===''?0:cents(v);save();renderBalance();
};
function message(){const lines=['*Dairy Bill*',''];selected().forEach(p=>lines.push((p.group?p.group+' ':'')+p.name+' ('+billingUnit(p)+') × '+qty(p)+' = '+money(Math.round(cents(billingRate(p))*qty(p)))));lines.push('','*Brand-wise total*');brandBreakdown().forEach(([brand,amount])=>lines.push(brand+': '+money(amount)));lines.push('','*Total: '+money(total())+'*');lines.push('Previous balance: '+money(opening),'Received: '+money(paid===null?0:cents(paid)));
const diff=balanceDiff();lines.push((diff<0?'Change to return: ':'Final balance: ')+money(Math.abs(diff)));
return lines.join('\n')}
let toastTimer;function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2500)}
$('search').oninput=renderProducts;
$('edit').onclick=()=>{editing=!editing;$('edit').textContent=editing?'Done':'Edit rates';$('edit').classList.toggle('active',editing);$('showAdd').hidden=!editing;if(!editing)$('addForm').hidden=true;renderProducts()};
$('showAdd').onclick=()=>{$('addForm').hidden=!$('addForm').hidden;if(!$('addForm').hidden)$('newName').focus()};
$('addForm').onsubmit=e=>{e.preventDefault();const name=$('newName').value.trim();if(!name)return;products.push({id:Math.max(0,...products.map(p=>p.id))+1,group:view==='standard'?'Standard':brand==='All'?'Other':brand,unit:'unit',name,rate:cents($('newPrice').value)/100});save();$('addForm').reset();$('addForm').hidden=true;$('search').value='';renderProducts();toast('Item added')};
$('paid').value=paid===null?'':paid;
$('paid').oninput=()=>{const v=$('paid').value;paid=v===''||!$('paid').checkValidity()?null:Number(v);save();renderBill()};
$('share').onclick=()=>{if(selected().length)window.open('https://wa.me/?text='+encodeURIComponent(message()),'_blank','noopener,noreferrer')};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(message());toast('Bill copied')}catch(e){const box=el('textarea');box.value=message();document.body.append(box);box.select();const ok=document.execCommand('copy');box.remove();toast(ok?'Bill copied':'Copy unavailable in this browser')}};
function renderDaily(){
 const totalToday=ledger.saved+total(), balance=ledger.previous+totalToday-ledger.received;
 $('dayLabel').textContent=new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
 $('dayTotal').textContent=money(totalToday);
 $('dayBalance').textContent=money(Math.abs(balance));
 $('dayFormula').textContent=balance<0?'Extra received / credit':'Previous + bills − received';
 const history=ledger.history||[];const list=$('historyList');list.replaceChildren();$('history').hidden=!history.length;
 history.forEach((entry,i)=>{const row=el('div','lineitem');row.append(el('span','',entry.label+' · '+money(entry.total)),button('Undo','btn',()=>{
  if(!confirm('Remove this saved bill from today’s total?'))return;
  ledger.saved-=entry.total;ledger.history.splice(i,1);save();renderDaily();toast('Saved bill removed');
 }));list.append(row)});

}
function bindLedger(id,prop){
 $(id).value=ledger[prop]?ledger[prop]/100:'';
 $(id).oninput=()=>{const v=$(id).value;if(v!==''&&!$(id).checkValidity())return;ledger[prop]=v===''?0:cents(v);save();renderDaily()};
}
bindLedger('previous','previous');bindLedger('received','received');
function clearDraft(){quantities={};paid=null;opening=0;$('opening').value='';$('paid').value='';save();renderProducts();renderBill()}
$('saveBill').onclick=()=>{
 if(!selected().length)return;
 ledger.saved+=total();
 (ledger.history||=[]).push({total:total(),label:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})});
 clearDraft();
 toast('Bill saved to today’s total');
};
$('reset').onclick=()=>{if(!confirm('Clear current draft? Saved daily totals will stay.'))return;clearDraft();window.scrollTo({top:0,behavior:'smooth'});toast('Draft cleared')};
$('viewBill').onclick=()=>{
 const box=$('previewBody');box.replaceChildren();
 function line(name,value,cls=''){const r=el('div','lineitem '+cls);r.append(el('span','',name),el('strong','',value));box.append(r)}
 selected().forEach(p=>line(p.name+' × '+qty(p),money(Math.round(cents(p.rate)*qty(p)))));
 box.append(el('h3','','Brand-wise total'));
 brandBreakdown().forEach(([brand,amount])=>line(brand,money(amount)));
 line('Items total',money(total()));line('Previous balance',money(opening));line('Amount received',money(paid===null?0:cents(paid)));
 line(balanceDiff()<0?'Change to return':'Final balance',money(Math.abs(balanceDiff())),'previewfinal');
 $('preview').showModal();
};
$('closePreview').onclick=()=>$('preview').close();
$('previewShare').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(message()),'_blank','noopener,noreferrer');
$('jump').onclick=()=>$('billPanel').scrollIntoView({behavior:'smooth',block:'start'});
renderProducts();renderBill();