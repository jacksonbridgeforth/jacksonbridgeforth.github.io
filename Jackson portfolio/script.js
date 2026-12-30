document.querySelectorAll('figure').forEach(f=>{const t=f.querySelector('figcaption').textContent.trim();f.querySelector('img').alt=t;f.querySelector('button').setAttribute('aria-label','Enlarge: '+t)});
const d=document.getElementById('lb'),i=d.querySelector('img');
document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{const s=b.querySelector('img');i.src=s.src;i.alt=s.alt;d.showModal()});d.onclick=()=>d.close();
