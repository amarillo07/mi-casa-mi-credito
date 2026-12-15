const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const I={casa:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM10 20v-5h4v5',bancos:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',calc:'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.500 7h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',guard:'M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const CASA=`<svg viewBox="0 0 220 200" aria-hidden="true"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset="1" stop-color="#f07d00"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6ec"/><stop offset="1" stop-color="#e3c7b4"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7076"/><stop offset="1" stop-color="#2b373c"/></linearGradient><linearGradient id="d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaff7c"/><stop offset="1" stop-color="#a9cb1e"/></linearGradient><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs><ellipse cx="116" cy="178" rx="86" ry="12" fill="#6d52cf" opacity=".5" filter="url(#s)"/><rect x="128" y="34" width="22" height="46" rx="8" fill="url(#c)"/><path d="M60 92h104v72a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14z" fill="url(#b)"/><path d="M103 35q9-8 18 0l58 50q8 13-8 15H53q-16-2-8-15z" fill="url(#a)"/><path d="M107 41q5-4 10 0l20 17q-26-8-50 1z" fill="#fff" opacity=".35"/><path d="M96 178v-35a16 16 0 0 1 32 0v35z" fill="url(#c)"/><circle cx="121" cy="154" r="2.500" fill="#eaff7c"/><rect x="138" y="118" width="17" height="22" rx="7" fill="#a9ccff"/><rect x="69" y="118" width="17" height="22" rx="7" fill="#a9ccff"/><circle cx="183" cy="142" r="24" fill="url(#d)"/><rect x="179" y="158" width="8" height="22" rx="4" fill="url(#c)"/><circle cx="175" cy="133" r="6" fill="#fff" opacity=".4"/><circle cx="40" cy="165" r="14" fill="url(#a)"/><circle cx="36" cy="160" r="4" fill="#fff" opacity=".45"/></svg>`;
let Q={...INICIO},L=[],db=null,nube=false,puede=true,vista='inicio',editId=null;
const ls={g(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const limpia=q=>{const o={...INICIO};if(q&&typeof q=='object')for(const k in INICIO){const v=q[k],d=INICIO[k];if(v==null){if(d===null)o[k]=null}else if(d===null?typeof v=='number'&&isFinite(v):typeof v==typeof d&&(typeof v!='number'||isFinite(v)))o[k]=v}if(q&&typeof q=='object'&&!('arq'in q))o.arq=false;if(!TIPOS[o.tipo])o.tipo='to';if(!BANCOS[o.banco]||!BANCOS[o.banco].p[o.tipo])o.banco=bancosDe(o.tipo)[0];return o};
const limpiaL=a=>(Array.isArray(a)?a:[]).filter(x=>x&&x.q).map(x=>({id:String(x.id||nid()).replace(/[^\w-]/g,'')||nid(),nombre:String(x.nombre||'Cotización').slice(0,60),f:+x.f||Date.now(),q:limpia(x.q)}));
const nid=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
Q=limpia(ls.g('micasacredito.q'));L=limpiaL(ls.g('micasacredito.l'));puede=ls.s('micasacredito.t',1);
const orden=()=>L.sort((a,b)=>b.f-a.f);
const aviso=t=>{const a=$('#av');a.textContent=t;a.className='v';clearTimeout(aviso.t);aviso.t=setTimeout(()=>a.className='',2600)};
const fecha=f=>new Date(f).toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
const sello=b=>`<div class="sello" style="background:${b.c}" aria-hidden="true">${b.n.slice(0,b.n=='BBVA'||b.n=='HSBC'?1:2)}</div>`;
function nav(){$('#nav').innerHTML=[['inicio','casa','Inicio'],['bancos','bancos','Créditos por banco'],['calculadora','calc','Calculadora'],['guardadas','guard','Guardadas']].map(([v,i,n])=>`<button data-v="${v}" class="${vista==v?'on':''}" aria-label="${n}" ${vista==v?'aria-current="page"':''}>${ic(i)}${v=='guardadas'&&L.length?`<em>${L.length}</em>`:''}</button>`).join('')}
function ir(v){if(vista!=v){vista=v;try{location.hash=v}catch(e){}}pinta();scrollTo(0,0)}
let instala=null,nueva=false,paso='proy';const abiertos=new Set(),standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,esIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
// Renglón que se abre: título y cifra a la vista, detalle al tocar
const ac=(k,t,v,h,id='')=>`<details class="ac" data-k="${k}" ${abiertos.has(k)?'open':''}><summary><span>${t}</span><b ${id?`id="${id}"`:''}>${v}</b></summary><div class="in2">${h}</div></details>`;
const lis=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const fl=(a,b,c='')=>`<div class="fila ${c}"><span>${a}</span><b>${b}</b></div>`;
const tarjetaInstalar=()=>nueva?'<section class="card lima avis"><b>Hay una versión nueva</b><button class="btn" data-a="recargar">Actualizar</button></section>':standalone()?'':instala?'<section class="card lima avis"><b>Tenla en tu celular</b><button class="btn" data-a="instalar">Instalar app</button></section>':`<section class="card lista">${ac('inst','Instalar en mi celular','',esIOS?'<ol><li>Abre esta página en <b>Safari</b>.</li><li>Toca <b>Compartir</b>, el cuadro con flecha hacia arriba.</li><li>Elige <b>Agregar a inicio</b>.</li></ol><p class="s">Hazlo antes de guardar cotizaciones: la app y Safari guardan por separado.</p>':'<p>En Chrome abre el menú de tres puntos y elige <b>Agregar a pantalla principal</b>.</p>')}</section>`;
const conObra=()=>Q.tipo=='to'||Q.tipo=='obra';
const pasos=()=>[['proy',Q.tipo=='casa'?'Casa':Q.tipo=='terreno'?'Terreno':'Proyecto'],...(conObra()?[['arq','Arquitecto']]:[]),['cred','Crédito'],['res','Resumen']];
const V={
inicio(){const u=L[0];return`<section class="hero lila"><h1>Tu casa, en números</h1><button class="btn" data-v="calculadora">Abrir calculadora</button>${CASA}</section>
<h2>¿Qué quieres hacer?</h2><div class="tipos">${Object.entries(TIPOS).map(([k,t])=>`<button class="${t.c}" data-tipo="${k}" data-ir="bancos"><b>${t.l}</b><span>${bancosDe(k).length} bancos</span></button>`).join('')}</div>
${u?`<h2>Tu última cotización</h2>${tarjeta(u)}`:''}
<h2>Antes de ir al banco</h2><section class="card lista">${ac('req','Papeles que te piden','',lis(['<b>2 años</b> comprobables en tu actividad','<b>Constancia de Situación Fiscal</b> reciente','<b>Declaración anual</b> con acuse','<b>6 meses</b> de estados de cuenta','Si cobras como socia: <b>acta constitutiva</b>']))}${ac('req2','Cómo calculan cuánto prestarte','','<p>Suelen usar el ingreso que declaras, no lo que vende tu empresa. Por eso conviene revisar tu declaración con tu contador antes de pedir el crédito.</p>')}</section>
${tarjetaInstalar()}<p class="s">Tasas revisadas el ${REV}. Confírmalas con el banco.</p>`},
bancos(){const a=bancosDe(Q.tipo).map(k=>[k,calc({...Q,banco:k,tasaM:null,mas:0})]).sort((x,y)=>x[1].noAplica-y[1].noAplica||x[1].base-y[1].base);
return`<h1 class="tit">Elige un banco</h1>${selTipo()}<p class="s nota">De menor a mayor tasa. Toca uno para ver sus condiciones.</p>
<section class="card lista">${a.map(([k,r])=>`<details class="ac bco" data-k="b-${Q.tipo}-${k}" ${abiertos.has('b-'+Q.tipo+'-'+k)?'open':''}><summary>${sello(r.b)}<span class="x">${r.b.n}<small>${r.noAplica?'Tu proyecto no entra':'Te presta '+corto(r.cap)}</small></span><b class="${r.noAplica?'no':''}">${pc(r.base)}</b></summary><div class="in2">
${r.noAplica?`<div class="duda mal">${r.av[0]}</div>`:''}${fl('Crédito',r.p.n)}${fl('CAT sin IVA',r.p.cat)}${fl('Financia',r.p.af)}${fl('Plazo',r.p.pl[0]+' a '+r.p.pl[r.p.pl.length-1]+' años')}${fl('Vigencia',r.p.vig)}
<button class="btn w" data-usar="${k}">Usar en la calculadora</button>
${ac('n-'+k,'Lo bueno y lo malo','',lis(r.p.notas))}${r.p.dudas.length?ac('d-'+k,'Pregúntale al banco','',lis(r.p.dudas)):''}${ac('r-'+k,'Requisitos','',lis(r.b.req))}<p class="s"><a href="${r.p.url}" target="_blank" rel="noopener">Ver en el sitio del banco</a></p></div></details>`).join('')}</section>
<p class="s">${Q.tipo=='terreno'?'HSBC, Scotiabank y Banregio solo prestan para terreno si también financias la obra.':Q.tipo!='casa'?'Banamex solo presta para casa terminada.':'Inbursa y Banregio también prestan, pero no encontramos su tasa vigente.'}</p>`},
calculadora(){const pp=pasos();if(!pp.some(x=>x[0]==paso))paso='proy';const i=pp.findIndex(x=>x[0]==paso),sig=pp[i+1];
return`<div class="top"><h1>Calculadora</h1><div class="ics"><button class="ico" data-a="reset" aria-label="Empezar de nuevo"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 1 2 5M5 12V7M5 12h5"/></svg></button><button class="ico" data-a="guardar" aria-label="Guardar cotización">${ic('guard')}</button></div></div>
<div class="dosel">${selTipo()}<label class="sel"><span class="vh">Banco</span><select data-s="banco">${bancosDe(Q.tipo).map(k=>`<option value="${k}" ${k==Q.banco?'selected':''}>${BANCOS[k].n}</option>`).join('')}</select></label></div>
<div class="pin"><div id="res"></div><div class="tabs" role="group" aria-label="Pasos">${pp.map(([k,n])=>`<button data-paso="${k}" class="${k==paso?'on':''}" ${k==paso?'aria-current="step"':''}>${n}</button>`).join('')}</div></div>
<div id="av_b"></div>${P[paso]()}
${sig?`<button class="btn w sigue" data-paso="${sig[0]}">Seguir con ${{arq:'el arquitecto',cred:'el crédito',res:'el resumen'}[sig[0]]}</button>`:`<div class="acc"><button class="btn" data-a="guardar">${editId?'Guardar cambios':'Guardar'}</button><button class="btn b" data-a="pdf">Exportar PDF</button></div>`}`},
guardadas(){return`<h1 class="tit">Mis cotizaciones</h1>${!puede?'<div class="duda mal"><b>Este navegador no deja guardar.</b> Abre la app en Chrome o Safari, fuera del modo incógnito.</div>':''}
${L.length?L.map(x=>tarjeta(x,1)).join(''):`<section class="card lima"><h3>Aún no guardas ninguna</h3><p style="margin:6px 0 14px">Arma tus números y toca Guardar.</p><button class="btn" data-v="calculadora">Abrir calculadora</button></section>`}
<section class="card lista" style="margin-top:24px">${ac('resp','Respaldo','',`<p>Tus cotizaciones viven solo en este celular. Copia un respaldo para pasarlas a otro.</p><div class="acc"><button class="btn b" data-a="copiar">Copiar</button><button class="btn b" data-a="restaurar">Restaurar</button></div>`)}</section>`}};
const selTipo=()=>`<label class="sel"><span class="vh">Tipo de crédito</span><select data-s="tipo">${Object.entries(TIPOS).map(([k,t])=>`<option value="${k}" ${k==Q.tipo?'selected':''}>${t.n}</option>`).join('')}</select></label>`;
const m=(k,l,s='$')=>`<div class="f"><label for="${k}">${l}<span id="h_${k}"></span></label><div class="in"><i>${s}</i><input id="${k}" data-n="${k}" inputmode="numeric" autocomplete="off" value="${Q[k]?num(Q[k]):''}" placeholder="0"></div></div>`,
 rg=(k,l,a,z,st)=>`<div class="f"><label for="${k}">${l}<span id="h_${k}"></span></label><input type="range" id="${k}" data-r="${k}" min="${a}" max="${z}" step="${st}" value="${Q[k]}"></div>`,
 sw=(a,on,t,d='')=>`<button class="sw" role="switch" aria-checked="${on}" data-a="${a}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span></button>`;
// Un paso a la vez
const P={
proy(){const o=conObra();return`<section class="card">${o?m('meta',Q.tipo=='to'?'¿Cuánto quieres gastar en total?':'¿Cuánto quieres que valga al final?')+'<div id="meta_r"></div>':''}
${Q.tipo=='casa'?m('precio','Precio de la casa'):m('terreno',Q.tipo=='obra'?'Lo que vale tu terreno':'Precio del terreno')}${Q.tipo=='terreno'||Q.tipo=='to'?m('m2T','Tamaño del terreno','m²'):''}</section>
${o?`<h2>Construcción</h2><section class="card">${m('m2','Metros a construir','m²')}<div class="lb">Acabados</div><div class="seg">${NIVELES.map(([n,v])=>`<button data-cm="${v}" class="${Q.cm2==v?'on':''}" aria-pressed="${Q.cm2==v}">${n.replace('Residencial plus','Plus')}</button>`).join('')}</div>${m('cm2','Costo por m²')}${rg('extras',Q.arq?'Imprevistos':'Proyecto, permisos e imprevistos',0,30,1)}</section>`:''}`},
arq(){const r=(k,t,d,campo)=>ac('a-'+k,t,'',`<p>${d}</p>${campo}`,'v_'+k);
return`<section class="card">${sw('arq',Q.arq,'Incluir en mi costo',Q.arq?'':'Hoy no se suma a tu proyecto')}</section>
<div id="arqs" ${Q.arq?'':'hidden'}><h2>Antes de construir <span id="v_antes"></span></h2><section class="card lista">
${r('proy','Planos','Proyecto ejecutivo: planos arquitectónicos, estructurales y de instalaciones.',m('aProy','Costo por m²')+'<p class="s">Lo común: $300 a $900 por m².</p>')}
${r('est','Estudios del terreno','Topografía y mecánica de suelos. Con esto se calcula la cimentación.',m('aEst','Costo total')+'<p class="s">Lo común: $25,000 a $35,000 por los dos.</p>')}
${r('dro','Director Responsable de Obra','El perito que firma y responde por la obra ante el municipio.',m('aDro','Costo por m²')+'<p class="s">Lo común: $80 a $150 por m².</p>')}
${r('lic','Licencia de construcción','La cobra el municipio y cambia mucho de uno a otro.',m('aLic','Costo por m²')+'<p class="s">En el municipio de Querétaro, la cuota por superficie ronda $74 por m² en 2026, más revisión y otros derechos.</p>')}</section>
<h2>Durante la obra <span id="v_dur"></span></h2><section class="card">${rg('aSup','Supervisión del arquitecto',0,12,.5)}<p class="s" id="h_sup2"></p></section>
<section class="card lista">${ac('chk','Qué exigirle al supervisor','',lis(['Contrato con alcance, visitas por semana y forma de pago','Bitácora de obra con fotos en cada visita','Revisar el avance <b>antes</b> de que pagues cada estimación','Revisar acero y cimentación antes de colar','Lista de detalles y garantías al entregar']))}${ac('quien','¿No es lo mismo que el DRO?','','<p>No. El <b>DRO</b> responde ante el municipio, el <b>supervisor</b> cuida tu dinero y el <b>banco</b> manda a su propio verificador.</p>')}${ac('iva','¿Estos precios traen IVA?','','<p>Las guías de precios no lo aclaran. Pide la cotización con IVA desglosado: si factura, suma 16%.</p>')}</section>
<p class="s">Rangos de guías de 2026, no de un colegio de arquitectos. Pide al menos tres cotizaciones.</p></div>`},
cred(){const b=BANCOS[Q.banco],p=b.p[Q.tipo],r=calc(Q);return`<section class="card"><div class="f"><label for="pct">Crédito que pides<span id="h_pct"></span></label><input type="range" id="pct" data-r="pct" min="10" max="100" step="1" value="${Q.pct}"><p class="s" id="h_cap"></p></div>
<div class="f"><div class="lb">Años para pagar</div><div class="caps">${p.pl.map(y=>`<button data-pl="${y}" class="${y==r.plazo?'on':''}" aria-pressed="${y==r.plazo}" aria-label="${y} años"><b>${y}</b></button>`).join('')}</div></div>
<div class="f"><div class="lb">Tasa anual<span>${p.fija?'fija para todos':p.max?pc(r.base)+' a '+pc(p.max):'desde '+pc(r.base)}</span></div><div class="st"><button data-t="-.1" aria-label="Bajar tasa"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button><output id="o_t"></output><button data-t=".1" aria-label="Subir tasa"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M12 6v12"/></svg></button></div>
${p.fija?'':`<div class="seg" style="margin:12px 0 8px">${[['Mejor',0],['+0.5',.5],['+1',1],['+2',2]].map(([n,v])=>`<button data-mas="${v}" class="${Q.tasaM==null&&Q.mas==v?'on':''}" aria-pressed="${Q.tasaM==null&&Q.mas==v}">${n}</button>`).join('')}</div><p class="s">La mejor es para perfiles excelentes. Prueba con +1.</p>`}</div></section>
<section class="card lista">${ac('alc','¿Me alcanza?','',m('ingreso','Ingreso mensual que compruebas')+'<div id="h_in"></div>','v_alc')}
${ac('antes','Pagar antes','',(p.baja?sw('puntual',Q.puntual,'Pagar siempre puntual',`La tasa baja ${p.baja.paso.toFixed(2)} puntos al año`):'')+m('abono','Extra a capital cada mes')+'<p class="s" id="h_ab"></p>','v_ab')}
${conObra()?ac('tie','Tiempos de obra','',rg('meses','Meses de obra',4,p.mesMax||24,1)+rg('mins','Entregas de dinero del banco',1,p.minsMax||12,1),'v_tie'):''}
${ac('fin','Notario y seguros','',rg('notar','Notario, impuestos y registro',3,10,.5)+`<div class="f"><label for="vidaM">Seguro de vida<span>al millar, al mes</span></label><div class="in"><input id="vidaM" data-d="vidaM" inputmode="decimal" value="${Q.vidaM??b.vida}"></div></div><div class="f"><label for="danosM">Seguro de daños<span>al millar, al mes</span></label><div class="in"><input id="danosM" data-d="danosM" inputmode="decimal" value="${Q.danosM??b.danos}"></div></div>${b.segEst?'<p class="s">Son estimados: cámbialos cuando tengas tu cotización.</p>':''}`,'v_fin')}</section>`},
res:()=>'<div id="det"></div>'};
function tarjeta(x,full){const r=calc(x.q),t=TIPOS[x.q.tipo];return`<article class="card ${t.c}"><h3 style="font-size:21px">${esc(x.nombre)}</h3><p style="font-size:14px;margin-top:3px">${t.n} con ${r.b.n}, ${r.plazo} años. ${fecha(x.f)}</p><div class="par"><div><span>Al mes</span><b>${$$(r.pMes)}</b></div><div><span>Cuesta</span><b>${corto(r.costoFinal)}</b></div></div><div class="acc"><button class="btn" data-abrir="${x.id}">Abrir</button>${full?`<button class="btn b" data-pdf="${x.id}">PDF</button><button class="btn b" data-borrar="${x.id}">Borrar</button>`:''}</div></article>`}
function resultados(){
 const r=calc(Q),set=(i,t)=>{const e=$('#'+i);if(e)e.innerHTML=t},o=r.hayObra;
 set('res',`<div class="sum ${TIPOS[Q.tipo].c}"><div><span>${o?'Al mes, ya con casa':'Pagas al mes'}</span><b>${$$(r.pMes)}</b></div><div><span>Para empezar</span><b>${corto(r.caja)}</b></div></div>`);
 set('av_b',r.av.map(x=>`<div class="duda ${r.noAplica?'mal':''}">${x}</div>`).join(''));
 set('h_pct',$$(r.credito));set('h_cap',`Máximo ${corto(r.cap)}. Tú pones ${$$(r.eng)}.`);
 set('o_t',pc(r.tasa));set('h_extras',Q.extras+'%, '+$$(r.obra-r.obraBase));set('h_meses',r.M+' meses');set('h_mins',r.mins);set('h_notar',Q.notar+'%, '+$$(r.not));
 if(Q.tipo!='obra')set('h_m2T',Q.m2T?$$(Q.terreno/Q.m2T)+' por m²':'');
 const nv=NIVELES.find(x=>x[1]==Q.cm2);set('h_cm2',nv?nv[2]:'');
 if(o){const d=Q.meta-r.costoFinal,s=Q.arq?1:0,pm=s*(Q.aProy+Q.aDro+Q.aLic),f=1+Q.extras/100+s*Q.aSup/100,disp=Q.meta-Q.terreno-s*Q.aEst,mm=Math.floor(disp/(Q.cm2*f+pm)),cc=Math.floor((disp/Q.m2-pm)/f/100)*100,just=Math.abs(d)<=Q.meta*.003;
  set('meta_r',`<div class="meta ${just||d>0?'':'pasa'}"><b>${just?'Vas justo en tu meta':d<0?'Te pasas por '+$$(-d):'Te sobran '+$$(d)}</b>${!just&&Q.cm2&&Q.m2&&mm>0&&cc>0?`<p>Para quedar en tu meta:</p><div class="acc"><button class="btn b" data-m2="${mm}">${num(mm)} m²</button><button class="btn b" data-c2="${cc}">${$$(cc)} el m²</button></div>`:disp<=0?'<p>Tu meta no alcanza ni para el terreno.</p>':''}</div>`)}
 const A=r.arq;for(const k of['proy','est','dro','lic'])set('v_'+k,A[k]?$$(A[k]):'No incluido');
 set('v_antes',$$(A.antes));set('v_dur',$$(A.sup));set('h_aSup',Q.aSup?Q.aSup+'% de la obra':'sin supervisión');set('h_sup2',Q.aSup?`Unos <b>${$$(A.sup/r.M)}</b> al mes durante ${r.M} meses. Lo común es de 3% a 5%.`:'Sin supervisor, tú revisas la calidad y los pagos al contratista.');
 const pr=Q.ingreso?r.pMes/Q.ingreso:0;set('v_alc',Q.ingreso?Math.round(pr*100)+'% de tu ingreso':corto(r.ingSug)+' al mes');
 set('h_in',`<div class="duda" style="background:${!Q.ingreso?'var(--bg)':pr<=.35?'#eefac0':pr<=.5?'#fff3d6':'#ffd9d4'}">${!Q.ingreso?`Conviene comprobar unos <b>${$$(r.ingSug)}</b> al mes.`:pr<=.35?'<b>Sí.</b> La mensualidad se ve cómoda.':pr<=.5?'<b>Justo.</b> Algunos bancos lo aceptan.':'<b>No.</b> Baja el crédito o alarga el plazo.'}</div>`);
 const s0=Q.abono>0||Q.puntual&&r.p.baja?calc({...Q,abono:0,puntual:false}):null,an=s0?(s0.mesesReal-r.mesesReal)/12:0;set('v_ab',an>0?an.toFixed(1)+' años menos':'');set('h_ab',s0?`Ahorras <b>${$$(s0.tot-r.tot)}</b> en intereses y seguros.`:'');
 set('v_tie',r.M+' meses');set('v_fin',Q.notar+'%');
 document.querySelectorAll('input[type=range]').forEach(e=>e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%'));
 if(paso!='res')return;
 const mx=Math.max(1,...r.anual.map(a=>a.cap+a.int+a.seg)),h=x=>(x/mx*100).toFixed(1)+'%';
 const partes=(Q.tipo=='casa'?[['Casa',Q.precio,'#ffbe5e']]:[[Q.tipo=='obra'?'Terreno, ya tuyo':'Terreno',Q.terreno,'#a9ccff'],...(o?[['Construcción',r.obra,'#101018']]:[]),...(A.total?[['Arquitecto y permisos',A.total,'#ffa6f3']]:[])]).filter(x=>x[1]>0);
 const lim={tasaM:null,vidaM:null,danosM:null},otros=bancosDe(Q.tipo).map(k=>[k,calc({...Q,...lim,banco:k,pct:100})]).map(([k,x])=>[k,k==Q.banco?r:x.cap>r.credito?calc({...Q,...lim,banco:k,pct:r.credito/x.cap*100}):x]).sort((a,b)=>a[1].noAplica-b[1].noAplica||Math.round((b[1].credito-a[1].credito)/1000)||a[1].pMes-b[1].pMes);
 set('det',`<section class="card"><p class="s">${Q.tipo=='obra'?'Tu casa terminada, con terreno':Q.tipo=='terreno'?'Tu terreno':'Tu casa cuesta'}</p><p class="g">${$$(r.costoFinal)}</p>${partes.length>1?`<div class="bar">${partes.map(x=>`<i style="flex:${x[1]};background:${x[2]}"></i>`).join('')}</div>${partes.map(x=>`<div class="fila"><span><i class="k" style="background:${x[2]}"></i>${x[0]}</span><b>${$$(x[1])}</b></div>`).join('')}`:''}</section>
 <section class="card lista">
 ${ac('ini','Para empezar',$$(r.caja),fl('Enganche',$$(r.eng))+(A.antes?fl('Planos, estudios y permisos',$$(A.antes)):'')+fl('Notario e impuestos',$$(r.not))+fl('Comisión del banco',$$(r.com))+fl('Avalúo'+(r.b.avEst?' estimado':''),$$(r.aval))+(r.sup?fl('Verificador del banco',$$(r.sup)):''))}
 ${o?ac('obr','Al mes durante la obra','hasta '+$$(r.obFin+(A.sup?A.sup/r.M:0)),fl('Intereses y seguros',`${corto(r.obIni)} a ${corto(r.obFin)}`)+(A.sup?fl('Supervisión del arquitecto',$$(A.sup/r.M)):'')+`<p class="s">Son ${r.M} meses. El banco cobra más conforme te entrega dinero.</p>`):''}
 ${ac('mes',o?'Al mes, ya con casa':'Mensualidad',$$(r.pMes),fl('Crédito',$$(r.cuota))+fl('Seguros',$$(r.seg))+(r.adm?fl('Administración',$$(r.adm)):''))}
 ${ac('tot','Total en '+r.plazo+' años',$$(r.todo),fl('Pagos al banco',$$(r.tot))+fl('de eso, intereses',$$(r.tInt))+fl('de eso, seguros'+(r.adm?' y administración':''),$$(r.tSeg))+fl('Para empezar',$$(r.caja))+(A.sup?fl('Supervisión del arquitecto',$$(A.sup)):'')+(Q.tipo=='obra'?'<p class="s">No incluye el terreno, que ya es tuyo.</p>':''))}</section>
 <section class="card lista">
 ${ac('otr','Comparar bancos',otros[0][0]==Q.banco?'el tuyo va primero':otros[0][1].b.n+' '+$$(otros[0][1].pMes),`<div class="cmp">${otros.map(([k,x])=>`<button data-usar="${k}" data-q="1" ${k==Q.banco?'aria-current="true"':''}>${sello(x.b)}<span class="x"><b>${x.b.n}${k==Q.banco?', el tuyo':''}</b><small>${x.noAplica?'Tu proyecto no entra':pc(x.tasa)+', presta '+corto(x.credito)}</small></span><b class="m">${x.noAplica?'':$$(x.pMes)}</b></button>`).join('')}</div>`)}
 ${ac('ano','Año por año','',`<div class="ley"><span><i style="background:#101018"></i>Capital</span><span><i style="background:#b9a5ff"></i>Intereses</span><span><i style="background:#ffbe5e"></i>Seguros</span></div><div class="graf" role="img" aria-label="Pago anual dividido en capital, intereses y seguros">${r.anual.map(a=>`<div><i style="height:${h(a.seg)};background:#ffbe5e"></i><i style="height:${h(a.int)};background:#b9a5ff"></i><i style="height:${h(a.cap)};background:#101018"></i></div>`).join('')}</div><table><thead><tr><th>Año</th><th>Capital</th><th>Intereses</th><th>Saldo</th></tr></thead><tbody>${r.anual.map(a=>`<tr><td>${a.a}</td><td>${$$(a.cap)}</td><td>${$$(a.int)}</td><td>${$$(a.saldo)}</td></tr>`).join('')}</tbody></table>`)}
 ${ac('sup','Cómo se calcula','',lis(['Es una simulación, no una oferta del banco ni asesoría financiera.',...(o?['El tiempo de obra cuenta dentro del plazo y el banco entrega el dinero en partes iguales.']:[]),...(A.total?['Arquitecto y permisos salen de tu bolsa. Pregunta si el banco los acepta en el presupuesto de obra.']:[]),...(Q.tipo=='terreno'?['Pregunta si cobran IVA sobre los intereses al ser solo terreno.']:[])]))}</section>`)}
function pinta(){$('#m').innerHTML=V[vista]();nav();if(vista=='calculadora')resultados()}
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k)e.target.open?abiertos.add(k):abiertos.delete(k)},true);
const cambia=()=>{ls.s('micasacredito.q',Q);resultados()};
const todo=()=>{ls.s('micasacredito.q',Q);const y=scrollY;pinta();scrollTo(0,y)};
const ponTipo=t=>{Q.tipo=t;if(!BANCOS[Q.banco].p[t]){Q.banco=calcMejor(t)}Q.tasaM=Q.vidaM=Q.danosM=null},calcMejor=t=>bancosDe(t)[0];
function modal(h){const d=$('#dg');d.innerHTML=h;d.showModal?d.showModal():d.setAttribute('open','')}const cierra=()=>{const d=$('#dg');d.close?d.close():d.removeAttribute('open')};
async function persiste(x,borra){const ok=ls.s('micasacredito.l',L);if(db)try{const d=db.doc('cotizaciones/'+x.id);borra?await d.delete():await d.set({nombre:x.nombre,f:x.f,q:JSON.stringify(x.q)});return true}catch(e){if(!ok)return false;aviso('Guardada en este celular; falta subirla a tu cuenta');return null}return ok}
async function guarda(n){const x=L.find(y=>y.id==editId)||{id:nid()};x.nombre=n;x.f=Date.now();x.q={...Q};if(!L.includes(x))L.push(x);orden();editId=null;const k=await persiste(x);ir('guardadas');if(k!==null)aviso(k?'Cotización guardada':'No se pudo guardar: copia un respaldo')}
async function descarga(q,nombre){try{aviso('Preparando tu PDF…');await new Promise(r=>setTimeout(r,60));const d=hazPDF(q,nombre),blob=d.output('blob'),fn=(nombre||'Cotizacion').normalize('NFD').replace(/[^\w -]/g,'').trim().slice(0,50).replace(/ +/g,'-')+'.pdf';
 if(esIOS&&navigator.canShare){const f=new File([blob],fn,{type:'application/pdf'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!='AbortError')throw e}return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);aviso('PDF en tus descargas')}catch(e){console.error(e);aviso('No se descargó el PDF. Intenta otra vez.')}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tipo){ponTipo(d.tipo);if(d.ir){ls.s('micasacredito.q',Q);ir(d.ir)}else todo()}
 else if(d.v)ir(d.v);
 else if(d.paso){paso=d.paso;pinta();scrollTo(0,0)}
 else if(d.usar){Q.banco=d.usar;Q.tasaM=Q.vidaM=Q.danosM=null;ls.s('micasacredito.q',Q);if(d.q)todo();else{paso='proy';ir('calculadora')}}
 else if(d.pl){Q.plazo=+d.pl;todo()}
 else if(d.cm){Q.cm2=+d.cm;todo()}
 else if(d.m2){Q.m2=+d.m2;todo()}
 else if(d.c2){Q.cm2=+d.c2;todo()}
 else if(d.mas){Q.mas=+d.mas;Q.tasaM=null;todo()}
 else if(d.t){Q.tasaM=clamp(Math.round((calc(Q).tasa+ +d.t)*100)/100,4,25);const y=scrollY;todo()}
 else if(d.abrir){const x=L.find(y=>y.id==d.abrir);Q=limpia(x.q);editId=x.id;paso='res';ls.s('micasacredito.q',Q);ir('calculadora')}
 else if(d.pdf){const x=L.find(y=>y.id==d.pdf);descarga(x.q,x.nombre)}
 else if(d.borrar){const x=L.find(y=>y.id==d.borrar);modal(`<h2>¿Borrar “${esc(x.nombre)}”?</h2><p>No se puede recuperar.</p><div class="acc"><button class="btn b" data-a="no">Conservar</button><button class="btn" data-si="${x.id}">Borrar</button></div>`)}
 else if(d.si){const x=L.find(y=>y.id==d.si);L=L.filter(y=>y!=x);if(editId==x.id)editId=null;cierra();persiste(x,1);pinta();aviso('Cotización borrada')}
 else if(d.a=='no')cierra();
 else if(d.a=='instalar'&&instala){const p=instala;instala=null;p.prompt();p.userChoice.finally(()=>{if(vista=='inicio')todo()})}
 else if(d.a=='arq'){Q.arq=!Q.arq;todo()}
 else if(d.a=='recargar')location.reload();
 else if(d.a=='puntual'){Q.puntual=!Q.puntual;todo()}
 else if(d.a=='reset'){Q={...INICIO,tipo:Q.tipo,banco:Q.banco};editId=null;todo();aviso('Volviste a los valores iniciales')}
 else if(d.a=='pdf'){const x=L.find(y=>y.id==editId);descarga(Q,x?x.nombre:TIPOS[Q.tipo].n+' con '+BANCOS[Q.banco].n)}
 else if(d.a=='guardar'){const x=L.find(y=>y.id==editId);modal(`<h2>Guardar cotización</h2><form id="fg"><div class="f"><label for="nom">Nombre</label><div class="in"><input id="nom" maxlength="60" value="${esc(x?x.nombre:TIPOS[Q.tipo].n+' con '+BANCOS[Q.banco].n)}"></div></div><div class="acc"><button type="button" class="btn b" data-a="no">Cancelar</button><button class="btn">Guardar</button></div>${x?'<button type="button" class="btn b w" style="margin-top:8px" data-a="nueva">Guardar como nueva</button>':''}</form>`);$('#nom').select()}
 else if(d.a=='nueva'){editId=null;const n=$('#nom').value.trim()||'Cotización';cierra();guarda(n)}
 else if(d.a=='copiar'){const t=JSON.stringify(L);modal(`<h2>Copia tu respaldo</h2><p class="s" style="margin-bottom:8px">Pégalo en una nota o mándatelo por WhatsApp.</p><textarea id="rt" readonly></textarea><div class="acc"><button class="btn b" data-a="no">Cerrar</button><button class="btn" data-a="cp">Copiar</button></div>`);$('#rt').value=t}
 else if(d.a=='cp'){const r=$('#rt');r.select();const ok=()=>{cierra();aviso('Respaldo copiado')},no=()=>aviso('Mantén presionado el texto para copiarlo');(navigator.clipboard?navigator.clipboard.writeText(r.value):Promise.reject()).then(ok,()=>{try{document.execCommand('copy')?ok():no()}catch(e){no()}})}
 else if(d.a=='restaurar'){modal(`<h2>Restaurar respaldo</h2><p class="s" style="margin-bottom:8px">Pega aquí el texto que copiaste. Se suman a las que ya tienes.</p><textarea id="rt" aria-label="Respaldo"></textarea><div class="acc"><button class="btn b" data-a="no">Cancelar</button><button class="btn" data-a="rs">Restaurar</button></div>`)}
 else if(d.a=='rs'){let a;try{a=limpiaL(JSON.parse($('#rt').value))}catch(e){a=[]}if(!a.length){aviso('Ese texto no es un respaldo válido');return}L=[...L.filter(x=>!a.some(y=>y.id==x.id)),...a];orden();cierra();(async()=>{for(const x of a)await persiste(x)})();pinta();aviso(a.length+' restauradas')}
});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id=='fg'){const n=$('#nom').value.trim()||'Cotización';cierra();guarda(n)}});
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d.s)return;if(d.s=='tipo')ponTipo(e.target.value);else{Q.banco=e.target.value;Q.tasaM=Q.vidaM=Q.danosM=null}const s=d.s;todo();const n=$(`[data-s=${s}]`);if(n)n.focus()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.n){const dig=t.value.slice(0,t.selectionStart).replace(/\D/g,'').length,v=Math.min(1e10,+t.value.replace(/\D/g,'')||0);Q[d.n]=v;t.value=v?num(v):'';let p=0,c=0;while(c<dig&&p<t.value.length){if(/\d/.test(t.value[p]))c++;p++}t.setSelectionRange(p,p);if(d.n=='cm2')document.querySelectorAll('[data-cm]').forEach(b=>b.className=+b.dataset.cm==v?'on':'');cambia()}
 else if(d.r){Q[d.r]=+t.value;cambia()}
 else if(d.d){const v=parseFloat(t.value.replace(',','.'));Q[d.d]=isFinite(v)?clamp(v,0,20):null;cambia()}});
const deHash=()=>{const h=location.hash.slice(1);return V[h]?h:'inicio'};
addEventListener('hashchange',()=>{const v=deHash();if(v!=vista){vista=v;pinta();scrollTo(0,0)}});
vista=deHash();orden();pinta();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instala=e;if(vista=='inicio')todo()});
addEventListener('appinstalled',()=>{instala=null;aviso('App instalada: búscala en tu pantalla de inicio')});
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const habia=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(habia){nueva=true;if(vista=='inicio')todo();else aviso('Hay una versión nueva: actualízala en Inicio')}});navigator.serviceWorker.register('sw.js').then(g=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)g.update().catch(()=>{})})).catch(e=>console.warn(e))}
