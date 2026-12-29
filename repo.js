const note=document.querySelector('.revision')
const endpoint='https://api.github.com/repos/felipeyx/'+note.dataset.repo
fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer'})
  .then(r=>r.ok?r.json():null)
  .then(data=>{
    if(!data?.pushed_at||data.private) return
    note.textContent='Último envio ao GitHub em '+new Date(data.pushed_at).toLocaleDateString('pt-BR')
  }).catch(()=>{})
