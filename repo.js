const note=document.querySelector('.revision')
const endpoint='https://api.github.com/repos/felipeyx/'+note.dataset.repo
fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer'})
  .then(r=>r.ok?r.json():null)
  .then(data=>{
    if(!data?.pushed_at||data.private) return
    note.textContent='Último envio ao GitHub em '+new Date(data.pushed_at).toLocaleDateString('pt-BR')
  }).catch(()=>{})

const demo = document.querySelector('[data-demo]')
const out = demo.querySelector('output')
const input = demo.querySelector('input')
out.setAttribute('aria-live','polite')
function choose(show) {
  const buttons = [...demo.querySelectorAll('button')]
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      show(index)
    }
  })
  buttons[0].click()
}
switch (demo.dataset.demo) {
  case 'suporte':
    choose(index=>{
      out.textContent=[
        '> ipconfig\nIPv4: 192.0.2.12\nGateway: 192.0.2.1\n\nA máquina recebeu um IP. O próximo passo é testar o gateway.',
        '> ping 192.0.2.1\n4 respostas em 4 tentativas\n\nO gateway responde. Agora verifique se o DNS resolve o nome do site.',
        '> nslookup example.org\nTempo de consulta esgotado\n\nA consulta falhou. Confira o servidor DNS configurado e se ele está acessível.'
      ][index]
    })
    break
  case 'monitoramento':
    choose(index=>{
      const values=[
        [15,28,23,34,17,50,35,41,25,37],
        [51,53,55,51,56,63,64,65,64,68],
        [2,8,3,1,4,8,2,4,6,3]
      ][index]
      const unit=['%','%',' Mbps'][index]
      out.textContent='Últimos 10 minutos · Atual '+values.at(-1)+unit+' · Pico '+Math.max(...values)+unit
      const max=[60,100,10][index]
      demo.querySelector('polyline').setAttribute('points',values.map((v,i)=>(i*290/9)+','+(62-v*60/max)).join(' '))
    })
    break
  case 'inventario': {
    const assets=['Notebook','Monitor','Teclado','Mouse','Monitor','Impressora'].map((n,i)=>'EQ-00'+(i+1)+' · '+n)
    input.oninput=()=>{
      const found=assets.filter(n=>n.toLowerCase().includes(input.value.trim().toLowerCase()))
      out.textContent=found.length===1?'1 equipamento':found.length+' equipamentos'
      demo.querySelector('ul').replaceChildren(...found.map(n=>{
        const li=document.createElement('li')
        li.textContent=n
        return li
      }))
    }
    input.oninput()
    break
  }
  case 'java':
    demo.querySelector('form').onsubmit=e=>{
      e.preventDefault()
      const raw=input.value.trim().replace(',','.')
      out.textContent=!/^\d+(\.\d{1,2})?$/.test(raw)||Number(raw)<=0
        ?'Preço inválido. Digite um valor positivo com até duas casas decimais.'
        :'Preço válido: '+Number(raw).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+'.'
    }
}
demo.hidden=false
