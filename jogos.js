let timer=null;
window.parar=()=>{clearInterval(timer);timer=null};
const area=$('area'),pts=$('pts');
const el=(t,txt,pai)=>{const e=document.createElement(t);if(txt)e.textContent=txt;(pai||area).append(e);return e};
const grade=n=>{const g=el('div');g.className='grade';g.style.gridTemplateColumns='repeat('+n+',1fr)';return g};
const sorte=n=>Math.random()*n|0;
function deslizar(alvo,fn){
  let i;alvo.style.touchAction='none';
  alvo.ontouchstart=e=>{i=e.touches[0]};
  alvo.ontouchend=e=>{
    const x=e.changedTouches[0].clientX-i.clientX,y=e.changedTouches[0].clientY-i.clientY;
    if(Math.max(Math.abs(x),Math.abs(y))>20)fn(Math.abs(x)>Math.abs(y)?[Math.sign(x),0]:[0,Math.sign(y)]);
  };
}
function cobrinha(){
  pts.textContent='Deslize o dedo para começar';
  const c=el('canvas');c.width=c.height=340;const g=c.getContext('2d');
  let cobra,dir,prox,com;
  const tem=(a,b)=>cobra.some(p=>p[0]===a&&p[1]===b);
  const comida=()=>{do{com=[sorte(17),sorte(17)]}while(tem(...com))};
  const desenhar=()=>{g.clearRect(0,0,340,340);g.fillStyle='#f03';g.fillRect(com[0]*20,com[1]*20,19,19);g.fillStyle='#3d6';cobra.forEach(p=>g.fillRect(p[0]*20,p[1]*20,19,19))};
  const novo=()=>{parar();cobra=[[8,8]];dir=prox=null;comida();desenhar()};
  const passo=()=>{
    dir=prox;const x=cobra[0][0]+dir[0],y=cobra[0][1]+dir[1];
    if(x<0||y<0||x>16||y>16||tem(x,y)){pts.textContent='Fim: '+(cobra.length-1)+' pontos. Deslize de novo';return novo()}
    cobra.unshift([x,y]);if(x===com[0]&&y===com[1])comida();else cobra.pop();
    pts.textContent='Pontos: '+(cobra.length-1);desenhar();
  };
  deslizar(c,d=>{if(dir&&d[0]===-dir[0]&&d[1]===-dir[1])return;prox=d;if(!timer)timer=setInterval(passo,140)});
  novo();
}
function j2048(){
  pts.textContent='Deslize para juntar números iguais';
  const g=grade(4),cel=[...Array(16)].map(()=>el('button','',g));
  let v=Array(16).fill(0);
  const nasce=()=>{const l=v.map((x,i)=>x?-1:i).filter(i=>i>=0);v[l[sorte(l.length)]]=Math.random()<.9?2:4};
  const ver=()=>cel.forEach((c,i)=>c.textContent=v[i]||'');
  const linhas=([dx,dy])=>[0,1,2,3].map(a=>[0,1,2,3].map(b=>{const k=(dx||dy)>0?3-b:b;return dx?a*4+k:k*4+a}));
  const juntar=l=>{const n=l.filter(x=>x),o=[];for(let i=0;i<n.length;i++){if(n[i]===n[i+1]){o.push(n[i]*2);i++}else o.push(n[i])}while(o.length<4)o.push(0);return o};
  const move=d=>{let m=false;linhas(d).forEach(ix=>juntar(ix.map(i=>v[i])).forEach((x,j)=>{if(v[ix[j]]!==x){v[ix[j]]=x;m=true}}));return m};
  const acabou=()=>[[1,0],[-1,0],[0,1],[0,-1]].every(d=>linhas(d).every(ix=>juntar(ix.map(i=>v[i])).every((x,j)=>x===v[ix[j]])));
  deslizar(g,d=>{if(move(d)){nasce();ver();pts.textContent=acabou()?'Fim de jogo!':'Maior: '+Math.max(...v)}});
  nasce();nasce();ver();
}
function memoria(){
  const f=['🍎','🍌','🍇','🍓','⚽','🚗','🐶','⭐'],cartas=[...f,...f];
  for(let i=15;i>0;i--){const j=sorte(i+1);[cartas[i],cartas[j]]=[cartas[j],cartas[i]]}
  const g=grade(4);let ab=[],n=0,pares=0;pts.textContent='Ache os pares';
  cartas.forEach(x=>{const b=el('button','?',g);b.onclick=()=>{
    if(ab.length===2||b.textContent!=='?')return;
    b.textContent=x;ab.push(b);if(ab.length<2)return;
    pts.textContent='Tentativas: '+(++n);
    if(ab[0].textContent===ab[1].textContent){ab=[];if(++pares===8)pts.textContent='Você venceu em '+n+' tentativas!'}
    else setTimeout(()=>{ab.forEach(a=>a.textContent='?');ab=[]},700);
  }});
}
function velha(){
  const g=grade(3),t=Array(9).fill('');let fim=false;pts.textContent='Você é o X';
  const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const venceu=p=>L.some(l=>l.every(i=>t[i]===p));
  const marca=(i,p)=>{t[i]=p;b[i].textContent=p;if(venceu(p)){fim=true;pts.textContent=p==='X'?'Você venceu!':'O celular venceu'}else if(t.every(x=>x)){fim=true;pts.textContent='Empate'}};
  const falta=p=>{for(const l of L){const v=l.filter(i=>!t[i]);if(v.length===1&&l.filter(i=>t[i]===p).length===2)return v[0]}};
  const b=t.map((_,i)=>{const e=el('button','',g);e.onclick=()=>{
    if(fim||t[i])return;marca(i,'X');if(fim)return;
    const livres=t.map((x,k)=>x?-1:k).filter(k=>k>=0);
    marca(falta('O')??falta('X')??(t[4]?livres[sorte(livres.length)]:4),'O');
  };return e});
}
function toque(){
  const g=grade(3);let alvo=-1,n=0,tempo=30;
  const b=[...Array(9)].map((_,i)=>{const e=el('button','',g);e.onclick=()=>{if(i===alvo&&timer){n++;e.textContent='';alvo=-1}};return e});
  const ini=el('button','Começar');pts.textContent='Toque no alvo por 30 segundos';
  ini.onclick=()=>{parar();n=0;tempo=30;let q=0;timer=setInterval(()=>{
    b.forEach(e=>e.textContent='');
    if(++q%2===0)tempo--;
    if(tempo<=0){parar();pts.textContent='Fim! '+n+' acertos';return}
    alvo=sorte(9);b[alvo].textContent='🎯';pts.textContent='Tempo: '+tempo+' | Acertos: '+n;
  },500)};
}
const jogos={'Cobrinha':cobrinha,'2048':j2048,'Memória':memoria,'Velha':velha,'Alvo':toque};
Object.entries(jogos).forEach(([nome,fn])=>{
  const b=el('button',nome,$('menu'));
  b.onclick=()=>{parar();area.innerHTML='';[...$('menu').children].forEach(x=>x.classList.toggle('on',x===b));$('nomeJogo').textContent=nome;fn()};
});
$('menu').firstChild.click();
