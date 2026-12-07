// Original procedural pixel sprites; facing right in local coordinates.
function oldSprite(ctx, x,y,angle,kind,step=0,dead=false,flash=false){
 const palettes={max:['#26372f','#527763','#91a08a','#101014'],guard:['#272a30','#505963','#87909a','#211e20'],target:['#332c29','#745744','#d1b68a','#594238'],maria:['#40303d','#805b72','#b58c9f','#d4b77a'],maxHome:['#26372f','#42494a','#777e79','#101014'],civilian:['#343040','#795875','#ad91a8','#3d2927']};
 const [dark,cloth,light,hair]=palettes[kind==='maxUnarmed'?'max':kind];if(dead)step=0;
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(angle);ctx.scale(1.35,1.35);
 if(dead){r(-10,-8,19,15,'#49272b');r(-12,-4,23,9,'#632d32');ctx.rotate(.7)}
 r(-9,-7,19,15,'#111a17');
 r(-10+step,-5,7,4,dark);r(-10-step,2,7,4,dark);r(-11+step,-5,3,4,'#15191a');r(-11-step,2,3,4,'#15191a');
 r(-5,-7,10,14,dark);r(-4,-6,8,12,cloth);r(-4,-6,2,12,light);r(-5,-1,8,2,dark);
 r(0,-5,8,10,'#332c28');r(1,-4,6,8,'#bd967d');r(0,-4,3,8,hair);r(3,-4,3,1,'#e1b89a');r(7,-2,2,4,'#d4ab8d');
 r(-1,-8,5,3,cloth);r(0,5,6,3,cloth);
 if(kind.startsWith('max')){r(-5,-9,9,3,cloth);r(-5,6,9,3,cloth);r(6,-3,3,6,'#17171a')}
 if(kind==='max'||kind==='guard'){r(4,5,4,3,'#c29d83');r(7,4,8,3,'#20272a');r(8,4,6,1,'#929d9b');if(flash){r(15,3,5,5,'#e7a74f');r(16,4,5,2,'#fff0ae')}}
 if(kind==='target'){r(-3,-3,3,6,'#e0d6bf');r(-2,-1,4,2,'#8e3f42')}
 ctx.restore();
}

const atlas={};for(const n of ['max','maria','target','guard','civil0','civil1','civil2','civil3','police'])for(let d=0;d<4;d++)for(let i=0;i<3;i++){const im=new Image();im.src=`assets/${n}-${d}-${i}.png?v=012`;atlas[`${n}-${d}-${i}`]=im;}
export function sprite(ctx,x,y,angle,kind,step=0,dead=false,flash=false){const n=kind.startsWith('max')?'max':kind;const d=[1,0,3,2][((Math.round(angle/(Math.PI/2))%4)+4)%4];const im=atlas[`${n}-${d}-${step<0?0:step>0?2:1}`];if(!im?.complete||!im.naturalWidth){oldSprite(ctx,x,y,angle,kind.startsWith('civil')?'civilian':kind==='police'?'maria':kind,step,dead,flash);return;}ctx.save();ctx.translate(x,y);if(dead){ctx.fillStyle='#622e32';ctx.fillRect(-12,-7,24,14);ctx.rotate(Math.PI/2);}ctx.imageSmoothingEnabled=false;ctx.drawImage(im,-14,-19,28,38);if(!dead&&(kind==='max'||kind==='guard')){ctx.rotate(angle);ctx.fillStyle='#171b20';ctx.fillRect(7,2,12,5);ctx.fillRect(8,6,4,5);ctx.fillStyle='#59636b';ctx.fillRect(8,3,10,2);ctx.fillStyle='#b2b9ba';ctx.fillRect(17,3,2,2);if(flash){ctx.fillStyle='#ffcb70';ctx.fillRect(18,1,5,6);}}ctx.restore();}
