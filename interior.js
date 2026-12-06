// Pixel furniture, drawn at world scale; collision footprints stay unchanged.
export function paintFurniture(ctx,[x,y,w,h,k],club){
 ctx.save();ctx.translate(x,y);ctx.scale(w/100,h/50);ctx.imageSmoothingEnabled=false;
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 const wood=club?'#56303d':'#765039'; const edge='#211b1b';
 r(3,5,97,45,'#00000055');r(0,0,100,47,edge);
 if(k==='sofa'){const c=club?'#74384d':'#53604c';r(2,2,96,43,c);r(5,4,90,13,'#302b2b');for(let i=0;i<3;i++){let a=9+i*28;r(a,6,26,12,c);r(a,7,24,2,'#ffffff25');r(a,20,26,21,c);r(a,21,24,2,'#ffffff20');r(a,39,26,3,'#00000044');}for(const a of [2,91]){r(a,15,7,29,'#302b2b');r(a+1,16,5,25,c);}}
 else if(k==='bed'){r(3,2,94,44,wood);r(7,5,86,38,'#b4a998');for(const a of [10,52]){r(a,7,37,11,'#e1d8c4');r(a+2,16,33,2,'#a99d8b');}r(7,21,86,22,'#47636a');for(let a=10;a<90;a+=8)r(a,23,2,18,'#ffffff12');r(7,21,86,3,'#8a9c99');}
 else if(k==='table'||k==='desk'){r(3,3,94,41,wood);r(5,5,90,2,'#b38b62');for(let a=10;a<95;a+=13)r(a,8,1,33,'#00000020');r(13,13,22,22,'#382b29');r(15,15,18,18,'#c7b99b');r(58,13,9,15,'#354e40');r(60,10,5,5,'#8eaa78');r(74,25,10,10,'#b9a58b');r(76,27,6,6,'#594335');}
 else if(k==='bar'||k==='kitchen'){r(3,3,94,42,wood);r(4,4,92,4,'#a98c77');r(6,33,88,10,'#30292a');for(let a=10;a<90;a+=12){r(a,35,9,5,'#59423b');}if(k==='bar'){for(let a=10;a<90;a+=10){r(a,12,6,17,['#527963','#a67b48','#823e50'][a%3]);r(a+2,8,2,5,'#c7b78b');r(a+1,19,4,4,'#e2d3b1');}}else{r(10,11,30,18,'#a4aaa2');r(13,14,24,12,'#586b6c');r(25,9,3,9,'#d1d1c4');r(56,10,34,21,'#303638');for(let a of [60,76])for(let b of [13,23])r(a,b,10,6,'#68706e');}}
 else if(k==='shelf'){r(3,3,94,43,wood);r(6,6,88,34,'#382c27');for(let a=8;a<90;a+=7){r(a,10+(a%3),5,27-(a%3),['#78674e','#54685c','#8d5146'][a%3]);r(a,15,5,2,'#c2a982');}r(5,39,90,4,'#9b7955');}
 else if(k==='bath'){r(3,3,94,43,'#a8b5ae');r(9,8,82,33,'#d5d9cd');r(14,12,72,25,'#829a99');r(17,14,66,21,'#a9bdb8');r(48,5,4,10,'#52676a');}
 else {r(4,4,92,38,'#323d40');r(9,8,82,28,'#506a72');r(12,10,76,2,'#a0b5b4');}
 ctx.restore();
}
export function decorate(ctx,phase){const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};ctx.save();if(phase==='club'){for(let y=120;y<270;y+=25)for(let x=220;x<445;x+=25){r(x+1,y+1,22,22,'#a04c9b18');r(x+2,y+2,20,1,'#da8ecb35');}for(let x=80;x<650;x+=90){r(x,52,18,3,'#df72b5');let g=ctx.createRadialGradient(x+9,55,1,x+9,55,48);g.addColorStop(0,'#e847a65a');g.addColorStop(1,'#e847a600');ctx.fillStyle=g;ctx.fillRect(x-40,50,100,65);}}else{let x=phase==='home'?145:145,y=phase==='home'?115:105;r(x,y,105,72,'#302722');r(x+2,y+2,101,68,'#785548');r(x+5,y+5,95,62,'#493e35');for(let i=0;i<90;i+=9){r(x+8+i,y+8,4,3,'#a18060');r(x+8+i,y+61,4,3,'#a18060');}for(let i=0;i<5;i++){r(x+45-i*5,y+20+i*4,15+i*10,3,'#8e7056');r(x+25+i*5,y+40+i*4,55-i*10,3,'#8e7056');}}ctx.restore();}
