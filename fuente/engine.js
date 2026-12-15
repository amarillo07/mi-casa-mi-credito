const pmt=(P,r,n)=>n<=0?P:r?P*r/(1-Math.pow(1+r,-n)):P/n;
const INICIO={tipo:'to',banco:'hsbc',precio:3000000,terreno:2000000,m2T:300,m2:200,cm2:14000,extras:10,arq:true,aProy:600,aEst:30000,aDro:120,aLic:150,aSup:4,meta:5500000,pct:100,plazo:20,mas:0,tasaM:null,meses:12,mins:6,notar:6,ingreso:0,abono:0,puntual:false,vidaM:null,danosM:null};
const bancosDe=t=>Object.keys(BANCOS).filter(b=>BANCOS[b].p[t]);
function calc(q){
 const b=BANCOS[q.banco],p=b.p[q.tipo],hayObra=q.tipo=='to'||q.tipo=='obra';
 const obraBase=hayObra?q.m2*q.cm2:0,obra=obraBase*(1+q.extras/100),on=hayObra&&q.arq?1:0;
 // Arquitecto y permisos: salen de la bolsa, el banco no los financia en este cálculo
 const arq={proy:on*q.m2*q.aProy,est:on*q.aEst,dro:on*q.m2*q.aDro,lic:on*q.m2*q.aLic,sup:on*obraBase*q.aSup/100};arq.antes=arq.proy+arq.est+arq.dro+arq.lic;arq.total=arq.antes+arq.sup;
 const c={precio:q.precio,terreno:q.terreno,obra,plazo:p.pl.includes(q.plazo)?q.plazo:p.pl.reduce((a,x)=>Math.abs(x-q.plazo)<Math.abs(a-q.plazo)?x:a)};
 c.valor=q.tipo=='casa'?q.precio:q.tipo=='terreno'?q.terreno:q.terreno+obra;
 const porPagar=q.tipo=='casa'?q.precio:q.tipo=='terreno'?q.terreno:q.tipo=='to'?q.terreno+obra:obra;
 let[cap,razon]=p.cap(c);cap=Math.max(0,Math.min(cap,porPagar));
 const credito=cap*clamp(q.pct,1,100)/100;
 c.af=c.valor?credito/c.valor:0;
 const base=p.tasa(c),tasa=q.tasaM!=null?q.tasaM:base+(p.fija?0:q.mas);
 const n=c.plazo*12,M=hayObra?Math.min(q.meses,p.mesMax||36,n-12):0,mins=hayObra?clamp(q.mins,1,Math.min(p.minsMax||12,Math.max(1,M))):0;
 // parte que se entrega para el terreno al firmar
 let lt=0;if(q.tipo=='to'){lt=p.tp?p.tp*q.terreno:p.tr?Math.min(q.terreno,p.tr*credito):q.terreno*credito/(c.valor||1);lt=Math.min(credito,Math.max(lt,credito-obra),q.terreno)}
 const vidaF=(q.vidaM??b.vida)/1000,danF=(q.danosM??b.danos)/1000,destr=q.tipo=='casa'?q.precio*.7:obra,dan=destr*danF,adm=b.admin||0;
 let saldo=hayObra?lt:credito,r=tasa,tInt=0,tSeg=0,tCap=0,tAdm=0,mes=0,cuota=0,pMes=0,primero=0,ob=[],anual=[],a=null;
 const ent={};for(let j=0;j<mins;j++){const k=Math.floor(j*M/mins)+1;ent[k]=(ent[k]||0)+(credito-lt)/mins}
 while(mes<n&&(mes<M||saldo>.5)){mes++;
  if((mes-1)%12==0){a={a:anual.length+1,cap:0,int:0,seg:0,saldo:0,tasa:0};anual.push(a);
   if(mes>1&&q.puntual&&p.baja&&q.tasaM==null)r=Math.max(Math.min(tasa,p.baja.piso(c)+(p.fija?0:q.mas)),r-p.baja.paso)}
  if(ent[mes])saldo+=ent[mes];
  const i=saldo*r/1200,s=saldo*vidaF+dan;let k=0;
  if(mes<=M)ob.push(i+s+adm);
  else{if(!cuota){cuota=pmt(saldo,r/1200,n-M);pMes=cuota+s+adm}
   k=Math.min(saldo,cuota-i+(q.abono||0))}
  saldo-=k;a.cap+=k;a.int+=i;a.seg+=s+adm;a.saldo=Math.max(0,saldo);a.tasa=r;tInt+=i;tSeg+=s;tAdm+=adm;tCap+=k}
 const com=credito*(b.com||0)/100*(b.comIva?IVA:1),aval=b.aval(c.valor),sup=p.sup?p.sup(c,mins):0,
  nb=q.tipo=='casa'?q.precio:q.tipo=='terreno'?q.terreno:credito,not=nb*q.notar/100;
 const eng=porPagar-credito,ini=com+aval+sup+not,tot=tCap+tInt+tSeg+tAdm;
 const av=[];
 if(p.min&&credito<p.min)av.push('El crédito mínimo es de '+$$(p.min)+'.');
 if(p.lT&&(q.terreno<p.lT[0]||q.terreno>p.lT[1]))av.push(b.n+' solo acepta terrenos de '+$$(p.lT[0])+(p.lT[1]<1e11?' a '+$$(p.lT[1]):' en adelante')+'.');
 if(p.lO&&(obra<p.lO[0]||obra>p.lO[1]))av.push(b.n+' solo acepta obras de '+$$(p.lO[0])+' a '+$$(p.lO[1])+' y la tuya es de '+$$(obra)+'.');
 if(p.m2T&&q.m2T>p.m2T)av.push('El terreno no puede pasar de '+num(p.m2T)+' m².');
 if(p.mesMax&&hayObra&&q.meses>p.mesMax)av.push(b.n+' da máximo '+p.mesMax+' meses de obra: calculamos con ese tope.');
 const ingSug=pMes/.35;
 return{b,p,hayObra,obra,valor:c.valor,porPagar,cap,razon,credito,af:c.af,base,tasa,plazo:c.plazo,n,M,mins,lt,cuota,seg:pMes-cuota-adm,adm,pMes,obIni:ob[0]||0,obFin:ob[ob.length-1]||0,obTot:ob.reduce((x,y)=>x+y,0),tInt,tSeg:tSeg+tAdm,tot,com,aval,sup,not,ini,eng,obraBase,arq,caja:eng+ini+arq.antes,costoFinal:(q.tipo=='obra'?q.terreno+obra:porPagar)+arq.total,todo:eng+ini+tot+arq.total,mesesReal:mes,anual,av,noAplica:av.some(x=>/solo acepta|mínimo es|no puede pasar/.test(x)),ingSug,vidaF:vidaF*1000,danF:danF*1000}}
const $$=x=>'$'+Math.round(x).toLocaleString('es-MX'),num=x=>Math.round(x).toLocaleString('es-MX'),pc=x=>(+x).toFixed(2)+'%';
const corto=x=>x>=1e6?'$'+(x/1e6).toFixed(x>=1e7?1:2).replace(/\.?0+$/,'')+' M':x>=1e3?'$'+Math.round(x/1e3)+' mil':$$(x);
