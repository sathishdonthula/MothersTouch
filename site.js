{
const $=(s,r=document)=>r.querySelector(s),WA='https://wa.me/918500471234?text=';
const nav=$('nav'),menu=$('.menu');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)});
// Day scroller
const day=$('.day');
if(day)for(const b of document.querySelectorAll('.arrows button'))b.addEventListener('click',()=>day.scrollBy({left:(b.dataset.d*1)*(day.children[0].offsetWidth+22),behavior:'smooth'}));
// Age finder. Ages are in months.
const age=$('#age');
if(age){const show=()=>{const m=+age.value,y=m/12,out=$('#ageout');
 out.textContent='';const n=m<12?m:(Number.isInteger(y)?y:y.toFixed(1));out.append(String(n));
 const s=document.createElement('small');s.textContent=m<12?'months':m===12?'year':'years';out.append(s);
 age.setAttribute('aria-valuetext',n+' '+s.textContent);
 for(const li of document.querySelectorAll('.prog li'))li.classList.toggle('on',m>=+li.dataset.a&&(m<+li.dataset.b||(+li.dataset.b===120&&m===120)));};
 age.addEventListener('input',show);
 // Jiru grows with the age
 const grow=()=>{const m=+age.value;for(const g of document.querySelectorAll('[data-stage]')){const[a,b]=g.dataset.stage.split(',');g.style.display=m>=a&&m<b?'':'none'}
  $('.size').style.transform='scale('+(.74+.26*Math.sqrt((m-6)/114)).toFixed(3)+')'};
 age.addEventListener('input',grow);show();grow();}
// Feelings
for(const b of document.querySelectorAll('.faces button'))b.addEventListener('click',()=>{
 for(const o of b.parentNode.children)o.setAttribute('aria-pressed',o===b);$('.moods .say').textContent=b.dataset.say});
// Tour form writes a WhatsApp message; nothing is stored or sent by the site.
const go=$('#go');
const msg=()=>{const n=$('#name').value.trim(),a=$('#child').value.trim(),p=$('#prog').value;
 go.href=WA+encodeURIComponent('Hello Mothers Touch, I would like to book a free school tour.'+(n?'\nMy name: '+n:'')+(a?'\nChild\'s age: '+a:'')+(p?'\nInterested in: '+p:''));};
for(const i of document.querySelectorAll('form input,form select'))i.addEventListener('input',msg);
$('form').addEventListener('submit',e=>{e.preventDefault();go.click()});msg();
}
