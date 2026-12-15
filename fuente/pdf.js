function hazPDF(q,nombre){
 const r=calc(q),d=new jspdf.jsPDF({unit:'mm',format:'letter'}),T=TIPOS[q.tipo],W=215.9,X=14,A=W-28;
 d.addFileToVFS('a.ttf',F500);d.addFont('a.ttf','U','normal');d.addFileToVFS('b.ttf',F700);d.addFont('b.ttf','U','bold');
 const C={ink:[16,16,24],lila:[185,165,255],sol:[255,190,94],cielo:[169,204,255],rosa:[255,166,243],lima:[216,242,90],gris:[98,97,111],bg:[246,245,249],w:[255,255,255]};
 const fi=c=>d.setFillColor(...C[c]||c),box=(x,y,w,h,c,k=6)=>{fi(c);d.roundedRect(x,y,w,h,k,k,'F')};
 const t=(s,x,y,z=10,b=0,c='ink',o={})=>{d.setFont('U',b?'bold':'normal');d.setFontSize(z);d.setTextColor(...C[c]);d.text(s,x,y,o)};
 const fit=(s,x,y,z,w,b=1)=>{d.setFont('U','bold');d.setFontSize(z);while(d.getTextWidth(s)>w&&z>8)d.setFontSize(z-=.5);t(s,x,y,z,b)};
 const pie=n=>{t('Simulación personal. No es una oferta del banco ni asesoría financiera. Datos publicados por los bancos, revisados el '+REV+'.',X,271,8,0,'gris');t(n+' de 2',W-X,271,8,0,'gris',{align:'right'})};
 // portada
 box(X,12,A,62,T.c,9);
 const hx=138,hy=19;fi([62,74,80]);d.roundedRect(hx+33,hy+2,7,16,2,2,'F');fi([255,246,236]);d.roundedRect(hx+10,hy+20,34,28,3,3,'F');fi([240,125,0]);d.setDrawColor(240,125,0);d.setLineWidth(3);d.setLineJoin('round');d.triangle(hx+27,hy+3,hx+6,hy+21,hx+48,hy+21,'FD');fi([62,74,80]);d.roundedRect(hx+22,hy+32,10,16,4,4,'F');d.rect(hx+22,hy+42,10,6,'F');fi([130,175,240]);d.roundedRect(hx+13,hy+28,6,8,2,2,'F');d.roundedRect(hx+35,hy+28,6,8,2,2,'F');fi([62,74,80]);d.rect(hx+49.6,hy+38,2,10,'F');fi([169,203,30]);d.circle(hx+50.6,hy+35,7,'F');fi('lima');d.circle(hx+48.5,hy+32.5,2.2,'F');
 fi('w');d.roundedRect(X+8,19,d.setFont('U','bold').setFontSize(10)&&d.getTextWidth(T.l)+8,7.5,3.7,3.7,'F');t(T.l,X+12,24.2,10,1);
 d.setFont('U','bold');d.setFontSize(25);const ln=d.splitTextToSize(nombre||'Mi cotización',118).slice(0,2);t(ln,X+8,38,25,1,'ink',{lineHeightFactor:1.08});
 t(r.b.n+' · '+r.p.n,X+8,60,11,0,'ink',{maxWidth:122});t(new Date().toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}),X+8,67,10);
 // cifras
 let y=79;box(X,y,A*.56,39,'ink',9);t(r.hayObra?'Mensualidad al terminar la obra':'Mensualidad',X+8,y+10,11,0,'w');t($$(r.pMes),X+8,y+24,32,1,'lima');t('Crédito '+$$(r.cuota)+'   ·   Seguros'+(r.adm?' y admón. ':' ')+$$(r.seg+r.adm),X+8,y+33,9.5,0,'w');
 const x2=X+A*.56+4,w2=A*.44-4;box(x2,y,w2,39,'lima',9);t('Necesitas tener al inicio',x2+7,y+10,11);fit($$(r.caja),x2+7,y+23,23,w2-14);t(r.arq.antes?'enganche, gastos, planos y permisos':'enganche y gastos',x2+7,y+33,9.5);
 y+=43;const w3=(A-8)/3;[['El banco te presta',$$(r.credito),'sol'],['Tasa anual',pc(r.tasa),'cielo'],['Plazo',r.plazo+' años','rosa']].forEach(([a,b,c],i)=>{const x=X+i*(w3+4);box(x,y,w3,22,c,7);t(a,x+6,y+8,10);fit(b,x+6,y+17,17,w3-12)});
 y+=27;if(r.hayObra){box(X,y,A,11,'bg',5);t('Durante la obra ('+r.M+' meses, '+r.mins+' entregas): solo intereses y seguros, de '+$$(r.obIni)+' a '+$$(r.obFin)+' al mes.',X+6,y+7,10,0);y+=16}else y+=1;
 const col=(x,w,tt,fs)=>{let z=y+5;t(tt,x,z,14,1);z+=4;d.setDrawColor(222,220,230);d.setLineWidth(.2);for(const[a,b,s]of fs){z+=r.arq.total?5.9:6.6;t(a,x,z,s?10.5:9.5,s,s?'ink':'gris');t(b,x+w,z,s?10.5:9.5,1,'ink',{align:'right'});d.line(x,z+2,x+w,z+2)}return z};
 const cw=(A-10)/2,L1=[];if(q.tipo=='casa')L1.push(['Precio de la casa',$$(q.precio)]);else L1.push([q.tipo=='obra'?'Terreno propio':'Terreno',$$(q.terreno)]);
 if(q.tipo=='terreno'||q.tipo=='to')L1.push(['Tamaño del terreno',num(q.m2T)+' m²']);
 if(r.hayObra)L1.push(['Construcción',num(q.m2)+' m² a '+$$(q.cm2)],[q.arq?'Imprevistos':'Proyecto e imprevistos',q.extras+'%'],['Total de la obra',$$(r.obra)],...(r.arq.total?[['Arquitecto y permisos',$$(r.arq.total)]]:[]),[q.tipo=='obra'?'Valor final de la casa':'Costo final de la casa',$$(r.costoFinal),1]);
 L1.push(['CAT publicado, sin IVA',r.p.cat],['Financiamiento',Math.round(r.credito/(r.porPagar||1)*100)+'% de lo que pagas']);
 const L2=[['Enganche o aportación',$$(r.eng)]];if(r.arq.antes)L2.push(['Planos, estudios y permisos',$$(r.arq.antes)]);L2.push(['Notario, impuestos, registro',$$(r.not)],['Comisión, avalúo y verificador',$$(r.com+r.aval+r.sup)],['Total para empezar',$$(r.caja),1]);if(r.arq.sup)L2.push(['Supervisión del arquitecto',$$(r.arq.sup)]);L2.push(['Intereses de todo el plazo',$$(r.tInt)],['Seguros y administración',$$(r.tSeg)],['Total que sale de tu bolsa',$$(r.todo),1]);
 const z1=col(X,cw,q.tipo=='casa'?'La casa':q.tipo=='terreno'?'El terreno':'Tu proyecto',L1),z2=col(X+cw+10,cw,'Lo que cuesta de verdad',L2);
 y=Math.max(z1,z2)+9;const H=Math.max(11,260-y-9);t('Año por año',X,y+3,14,1);let lx=X+A;[['Seguros','sol'],['Intereses','lila'],['Capital','ink']].forEach(([a,c])=>{d.setFontSize(9);d.setFont('U','normal');lx-=d.getTextWidth(a);t(a,lx,y+3,9,0,'gris');lx-=3;fi(c);d.circle(lx,y+2,1.2,'F');lx-=5});
 const mx=Math.max(1,...r.anual.map(a=>a.cap+a.int+a.seg)),bw=A/r.anual.length,b0=y+9+H;r.anual.forEach((a,i)=>{let yy=b0;for(const[k,c]of[['cap','ink'],['int','lila'],['seg','sol']]){const h=a[k]/mx*H;if(h>.1){fi(c);d.rect(X+i*bw+.6,yy-h,bw-1.2,h,'F');yy-=h}}t(''+a.a,X+i*bw+bw/2,b0+4,8,0,'gris',{align:'center'})});pie(1);
 // página 2
 d.addPage();box(X,12,A,18,'lila',8);t('Tabla anual',X+8,23.5,17,1);t(r.b.n+' · '+$$(r.credito)+' · '+pc(r.tasa),W-X-8,23,10.5,0,'ink',{align:'right'});
 y=37;const cx=[X+3,X+52,X+90,X+128,X+A-3],al=i=>i?{align:'right'}:{};['Año','Capital','Intereses','Seguros','Saldo'].forEach((s,i)=>t(s,cx[i],y,9.5,1,'gris',al(i)));
 const rh=Math.min(6.2,(r.arq.total?112:132)/r.anual.length);r.anual.forEach((a,k)=>{y+=rh;if(k%2==0)box(X,y-rh*.7,A,rh,'bg',1.5);[a.a,$$(a.cap),$$(a.int),$$(a.seg),$$(a.saldo)].forEach((s,i)=>t(''+s,cx[i],y,9,0,'ink',al(i)))});
 if(r.arq.total){y+=7;box(X,y,A,23,'rosa',7);t('Arquitecto y permisos',X+6,y+8,12.5,1);t($$(r.arq.total),W-X-6,y+8,12.5,1,'ink',{align:'right'});[['Planos',r.arq.proy],['Estudios',r.arq.est],['DRO',r.arq.dro],['Licencia',r.arq.lic],['Supervisión',r.arq.sup]].forEach(([a,b],i)=>{const x=X+6+i*36;t(a,x,y+14,8.5);t(b?$$(b):'No incluido',x,y+19,10.5,1)});y+=18}
 y+=10;const lista=(x,w,tt,a,c)=>{d.setFont('U','normal');d.setFontSize(9.5);const g=a.map(s=>d.splitTextToSize(s,w-17)),h=14+g.reduce((s,l)=>s+l.length*4.3+1.7,0);box(x,y,w,h,c,7);t(tt,x+6,y+8.5,12.5,1);let z=y+15;for(const l of g){fi('ink');d.circle(x+7.5,z-1.1,.8,'F');t(l,x+11,z,9.5);z+=l.length*4.3+1.7}return h};
 const h1=lista(X,cw+2,'Lleva al banco',r.b.req,'cielo'),h2=lista(X+cw+8,cw+2,r.p.dudas.length?'Pregunta esto':'Toma en cuenta',r.p.dudas.length?r.p.dudas:r.p.notas,'sol');
 y+=Math.max(h1,h2)+7;t(d.splitTextToSize('Vigencia publicada por el banco: '+r.p.vig+'. Fuente: '+r.p.url.replace('https://www.',''),A).slice(0,2),X,Math.min(y,259),8.5,0,'gris');pie(2);
 d.setProperties({title:nombre||'Cotización'});return d}
