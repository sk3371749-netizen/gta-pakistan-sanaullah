import * as T from 'three';
import './style.css';
import {PLACES,CARS,ASSETS,MISSIONS,CITIES} from './data.js';
const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),KEY='sanaullah-save';
const fresh=()=>({money:500,hp:100,rep:0,m:0,own:[],assets:[],cur:-1,colors:{},x:-140,z:-120,clock:8,wanted:0,sound:true,shadows:false});
let S=fresh(),paused=true,drive=null,speed=0,yaw=0,pitch=.3,first=false,vy=0,timer=0,job=null,shift=0,income=0,lost=0,weather='Clear',wt=40,audio,osc,gain,msgT=0,step=0,saveT=0;
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.setSize(innerWidth,innerHeight);document.body.prepend(ren.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,innerWidth/innerHeight,.1,900);scene.fog=new T.Fog(0x9cc9ee,100,450);scene.background=new T.Color();
const hemi=new T.HemisphereLight(0xffffff,0x445533,1),sun=new T.DirectionalLight(0xfff0d0,2);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:300});scene.add(hemi,sun,sun.target);
const mats={},mat=c=>mats[c]||=new T.MeshLambertMaterial({color:c});
const boxG=new T.BoxGeometry(1,1,1),cylG=new T.CylinderGeometry(1,1,1,10),coneG=new T.ConeGeometry(1,1,7);
function mesh(g,c,x,y,z,sx,sy,sz,p=scene){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const box=(...a)=>mesh(boxG,...a);
function label(t,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#0b3d2e';g.fillRect(0,0,512,64);g.fillStyle='#ffd45c';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(t,256,44);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.position.set(x,y,z);s.scale.set(16,2,1);scene.add(s)}
// world
const solids=[],lamp=new T.MeshBasicMaterial({color:0x333333});
box(0x5f8f45,0,-.6,0,900,1,900);
for(let v=-160;v<=160;v+=40){box(0x3a3a3e,v,-.08,0,10,.1,330);box(0x3a3a3e,0,-.07,v,330,.1,10);for(let u=-156;u<160;u+=8){box(0xf2e9c0,v,0,u,.3,.02,3);box(0xf2e9c0,u,0,v,3,.02,.3)}
 for(let u=-140;u<160;u+=40){box(0x222222,v+6,3,u,.2,6,.2);box(0,v+6,6,u,.8,.4,.8).material=lamp}}
function tree(x,z){mesh(cylG,0x6b4a2b,x,1,z,.3,2,.3);mesh(coneG,0x2e6b33,x,4,z,2,5,2)}
function solid(x,z,w,d){solids.push([x-w/2-.6,x+w/2+.6,z-d/2-.6,z+d/2+.6])}
const spots=Object.values(PLACES);
for(let x=-140;x<=140;x+=40)for(let z=-140;z<=140;z+=40){const p=spots.find(s=>s[1]==x&&s[2]==z);
 if(p){const[n,,,c]=p;if(n=='Jinnah Park'){for(let i=0;i<8;i++)tree(x+R(-12,12),z+R(-12,12))}else{box(c,x,4,z,18,8,14);solid(x,z,18,14);box(0x3b2a1a,x,1.5,z+7.1,3,3,.2);
  if(n=='Mosque'){mesh(new T.SphereGeometry(1,16,8),0x1a8a4a,x,8,z,5,5,5);for(const d of[-11,11]){mesh(cylG,0xf4f4e8,x+d,9,z,1,18,1);mesh(coneG,0x1a8a4a,x+d,19.5,z,1.3,3,1.3)}}
  if(n=='Hospital'){box(0xc8332b,x,6,z+7.2,4,1,.2);box(0xc8332b,x,6,z+7.2,1,4,.2)}}label(n,x,n=='Mosque'?16:11,z+8)}
 else{for(const dx of[-7,7])for(const dz of[-7,7]){if(Math.random()<.15){tree(x+dx,z+dz);continue}const h=R(4,9),c=[0xd8c3a0,0xc97f5a,0xe8e0d0,0x9fb8a8,0xd9a441][R(0,5)|0];
  box(c,x+dx,h/2,z+dz,10,h,10);box(0x7a3b2a,x+dx,h+.2,z+dz,11,.4,11);box(0x2b4a63,x+dx,h*.6,z+dz,10.1,1.2,6);box([0x1a8a4a,0xc8332b,0x2f6db5][R(0,3)|0],x+dx,3,z+dz,11,.3,7);solid(x+dx,z+dz,10,10)}}}
for(let i=0;i<50;i++){const a=i/50*6.283,r=R(280,380),h=R(50,130);mesh(coneG,i%3?0x426b45:0x66756a,Math.cos(a)*r,h/2-2,Math.sin(a)*r,R(50,90),h,R(50,90));if(h>100)mesh(coneG,0xffffff,Math.cos(a)*r,h-12,Math.sin(a)*r,10,20,10)}
for(let i=0;i<90;i++){const a=R(0,6.283),r=R(235,280);tree(Math.cos(a)*r,Math.sin(a)*r)}
const signal=box(0,6,5,6,1,1,1);signal.material=new T.MeshBasicMaterial();box(0x222222,6,2.5,6,.2,5,.2);label('Speed limit 80',-6,4,-166);
// actors
function vehicle(i,color){const[,k,,,c]=CARS[i],g=new T.Group(),col=color??c,two=k=='bike',big=k=='bus'||k=='truck',w=two?.4:2,l=two?2:big?7:4;
 box(col,0,two?.9:.9,0,w,two?.4:.8,l,g);if(!two)box(big?col:0x87b5d0,0,big?2.2:k=='suv'?1.8:1.65,big?0:-.3,w-.1,big?1.8:k=='suv'?1:.7,big?l-.4:l*.5,g);
 if(k=='truck'){box(0xf2a900,0,3.3,2,2.2,.6,3,g);box(0x1a8a4a,0,2,0,2.1,.4,5,g)}
 for(const x of two?[0]:[-w/2,w/2])for(const z of[-l*.33,l*.33])mesh(cylG,0x111111,x,.45,z,.45,.3,.45,g).rotation.z=Math.PI/2;scene.add(g);return g}
function person(c){const g=new T.Group();box(c,0,1.2,0,.7,.9,.4,g);mesh(new T.SphereGeometry(.28,10,8),0xc68c62,0,1.95,0,1,1,1,g);box(0x1a120c,0,2.15,-.03,.55,.2,.55,g);
 g.limbs=[-.2,.2,-.48,.48].map((x,i)=>{const p=new T.Group();p.position.set(x,i<2?.8:1.6,0);box(i<2?0xe8e0d0:c,0,-.4,0,.22,.8,.22,p);g.add(p);return p});scene.add(g);return g}
const hero=person(0x1f6f54),peds=[...Array(14)].map((_,i)=>{const m=person([0x8a1c1c,0x2f6db5,0x666666][i%3]);m.position.set((i%8)*40-154,0,R(-150,150));return m});
const traffic=[...Array(10)].map((_,i)=>{const m=vehicle([4,7,3,11,12,0,5,13,8,6][i]);return{m,v:(i%9-4)*40,u:R(-160,160),x:i%2}});
const cop=vehicle(14);cop.visible=false;
const beam=mesh(cylG,0xffd45c,0,15,0,1.5,30,1.5);beam.material=new T.MeshBasicMaterial({color:0xffd45c,transparent:true,opacity:.35});
const rain=new T.Points(new T.BufferGeometry().setFromPoints([...Array(1500)].map(()=>new T.Vector3(R(-40,40),R(0,30),R(-40,40)))),new T.PointsMaterial({color:0xaaccff,size:.15}));scene.add(rain);
const clouds=[...Array(12)].map(()=>mesh(new T.SphereGeometry(1,8,6),0xffffff,R(-250,250),R(90,120),R(-250,250),R(12,25),4,10));clouds.forEach(c=>c.castShadow=false);
// sound
function beep(f,d=.1,v=.08){if(!audio||!S.sound)return;const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}
function startAudio(){if(audio)return;audio=new AudioContext();osc=audio.createOscillator();osc.type='sawtooth';gain=audio.createGain();gain.gain.value=0;osc.connect(gain).connect(audio.destination);osc.start()}
const toast=t=>{$('toast').textContent=t;msgT=4};
const save=()=>{const p=drive?drive.position:hero.position;S.x=p.x;S.z=p.z;try{localStorage[KEY]=JSON.stringify(S)}catch{toast('Saving is blocked in this browser')}};
const pay=n=>{if(S.money<n){toast('Not enough money');return false}S.money-=n;beep(880);return true};
// menus
function panel(title,items,text=''){paused=true;const m=$('menu');m.style.display='block';m.innerHTML=`<h1>${title}</h1><p>${text}</p>`;for(const[l,f]of items){const b=document.createElement('button');b.textContent=l;b.onclick=()=>{startAudio();beep(600);f()};m.append(b)}}
const close=()=>{$('menu').style.display='none';paused=false;keys={}};
function load(d){if(drive)leave();cur&&scene.remove(cur);cur=null;S=d;hero.position.set(S.x,0,S.z);job=null;timer=0;ren.shadowMap.enabled=S.shadows;if(S.cur>=0)spawn(S.cur,S.x+4,S.z);close()}
function main(){let d;try{d=JSON.parse(localStorage[KEY])}catch{}
 panel('The Life of Sanaullah',[['New game',()=>d?panel('Start over?',[['Erase save and start',()=>load(fresh())],['Back',main]]):load(fresh())],...(d?[['Continue',()=>load({...fresh(),...d})]]:[]),['Settings',()=>settings(main)],['Garage',()=>{if(d)load({...fresh(),...d});garage()}],['Map',()=>map(main)],['About',()=>panel('About',[['Back',main]],'A fictional story. All characters and events are invented.\nWASD move, Shift run, Space jump, E vehicle, C camera, F interact. Drag to look.')]],'Pakistan story, Abbottabad')}
function pauseMenu(){save();panel('Paused',[['Resume',close],['Map',()=>map(pauseMenu)],['Settings',()=>settings(pauseMenu)],['Main menu',main]],'Game saved')}
function settings(back){panel('Settings',[['Sound: '+(S.sound?'on':'off'),()=>{S.sound=!S.sound;settings(back)}],['Shadows: '+(S.shadows?'on':'off'),()=>{S.shadows=!S.shadows;ren.shadowMap.enabled=S.shadows;Object.values(mats).forEach(m=>m.needsUpdate=true);settings(back)}],['Back',back]])}
function map(back){let n=0;const open=Math.floor(S.m/2);panel('Pakistan map',[['Back',back]],Object.entries(CITIES).map(([p,c])=>p+'\n'+c.map(x=>x=='Abbottabad'?x+': playable':x+(n++<open?': story unlocked, city coming later':': locked')).join('\n')).join('\n\n'))}
let cur=null;
function spawn(i,x,z){if(drive)leave();cur&&scene.remove(cur);cur=vehicle(i,S.colors[i]);cur.position.set(x,0,z);cur.i=i;S.cur=i}
function garage(){panel('Garage',[...S.own.map(i=>['Take out '+CARS[i][0],()=>{const p=hero.position;spawn(i,p.x+4,p.z);close()}]),...(cur?[['Repaint current vehicle (Rs 1,000)',()=>{if(pay(1000)){S.colors[cur.i]=R(0,0xffffff)|0;const p=cur.position;spawn(cur.i,p.x,p.z)}close()}]]:[]),['Close',close]],S.own.length?'':'You own no vehicles yet. Visit the showroom.')}
function interact(id){const out=['Close',close];
 if(id=='showroom')panel('Showroom',[...CARS.map((c,i)=>[`${c[0]}  Rs ${c[2].toLocaleString()}${S.own.includes(i)?' (owned)':''}`,()=>{if(!S.own.includes(i)&&pay(c[2])){S.own.push(i);spawn(i,66,-40);save();toast('Your vehicle is outside');close()}}]),out],'Rs '+S.money.toLocaleString());
 else if(id=='property')panel('Property and business',[...ASSETS.map(a=>{const lv=S.assets.filter(x=>x==a[0]).length;return[`${a[1]}${lv?' level '+lv:''}  Rs ${(a[2]*(lv+1)).toLocaleString()}`,()=>{if(lv<(a[4]=='biz'?3:1)&&pay(a[2]*(lv+1))){S.assets.push(a[0]);S.rep+=5;save()}interact(id)}]}),out],'Businesses pay every minute and upgrade to level 3. Rs '+S.money.toLocaleString());
 else if(id=='garage')garage();
 else if(id=='market'||id=='bakery'){if(shift>0)return toast('Next shift in '+Math.ceil(shift)+'s');shift=30;S.money+=600;toast('Shop shift done: +Rs 600')}
 else if(id=='hospital'){if(pay(500)){S.hp=100;toast('Health restored')}}
 else if(id=='home'){S.hp=100;S.clock=8;save();toast('Rested and saved')}
 else if(id=='hotel'||id=='petrol'){if(!drive)return toast('Bring a vehicle for delivery or taxi work');const l=Object.keys(PLACES).filter(k=>k!=id),to=l[R(0,l.length)|0],p=PLACES[to];job={to,pay:500+Math.round(Math.hypot(p[1]-drive.position.x,p[2]-drive.position.z)*10),name:id=='hotel'?'Delivery':'Taxi fare'};toast(job.name+' to '+p[0])}
 else toast('Welcome to '+PLACES[id][0])}
// actions
const near=()=>Object.keys(PLACES).find(k=>{const p=(drive||hero).position;return Math.hypot(p.x-PLACES[k][1],p.z-PLACES[k][2]-20)<8});
function leave(){const p=drive.position;hero.position.set(p.x+Math.cos(drive.rotation.y)*2.5,0,p.z-Math.sin(drive.rotation.y)*2.5);if(hit(hero.position.x,hero.position.z))hero.position.copy(p);hero.visible=true;drive=null;speed=0}
function act(c){if(c=='KeyC')first=!first;
 if(c=='KeyE'){if(drive){if(Math.abs(speed)<6)leave();else toast('Slow down to get out')}else if(cur&&cur.position.distanceTo(hero.position)<6){drive=cur;hero.visible=false;yaw=cur.rotation.y}}
 if(c=='KeyF'){const n=near();n&&interact(n)}
 if(c=='Space'&&!drive&&hero.position.y==0)vy=7;if(c=='Escape')pauseMenu()}
let keys={},joy={x:0,y:0},look=null;
onkeydown=e=>{if(paused)return;if(!e.repeat)act(e.code);keys[e.code]=1};onkeyup=e=>keys[e.code]=0;
ren.domElement.onpointerdown=e=>{look=e.pointerId;ren.domElement.setPointerCapture(look)};ren.domElement.onpointerup=ren.domElement.onpointercancel=()=>look=null;
ren.domElement.onpointermove=e=>{if(e.pointerId===look){yaw-=e.movementX*.006;pitch=Math.max(-.2,Math.min(1,pitch+e.movementY*.004))}};
for(const b of document.querySelectorAll('[data-k]')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.k]=1;act(b.dataset.k)};b.onpointerup=b.onpointercancel=()=>keys[b.dataset.k]=0}
const st=$('stick'),knob=st.firstChild;const stick=e=>{if(!st.hasPointerCapture(e.pointerId))return;const r=st.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v/50));joy={x:c(e.clientX-r.x-60),y:c(e.clientY-r.y-60)};knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);stick(e)};st.onpointermove=stick;st.onpointerup=st.onpointercancel=()=>{joy={x:0,y:0};knob.style.transform=''};
$('pause').onclick=pauseMenu;onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)pauseMenu()});
const hit=(x,z,r=0)=>Math.abs(x)>200||Math.abs(z)>200||solids.some(s=>x>s[0]-r&&x<s[1]+r&&z>s[2]-r&&z<s[3]+r);
function move(o,dx,dz,r){let ok=true;if(!hit(o.position.x+dx,o.position.z,r))o.position.x+=dx;else ok=false;if(!hit(o.position.x,o.position.z+dz,r))o.position.z+=dz;else ok=false;return ok}
function wanted(n){if(n>S.wanted){S.wanted=Math.min(5,n);toast('Wanted level '+S.wanted);lost=0}}
function caught(){const fine=1000*S.wanted;if(S.money>=fine){S.money-=fine;toast('Police fine: Rs '+fine)}else{if(drive)leave();hero.position.set(100,0,120);S.clock=(S.clock+12)%24;S.rep-=5;toast('Jailed for 12 hours')}S.wanted=0;cop.on=0;speed=0;timer=0}
// missions
function missions(dt,n){const M=MISSIONS[S.m];if(!M)return beam.visible=false;const[,,to,need,reward]=M,p=PLACES[to];beam.visible=true;beam.position.set(p[1],15,p[2]+20);
 if(need=='time'&&drive&&timer<=0&&n=='petrol'){timer=40;toast('Timer started')}
 if(timer>0&&(timer-=dt)<=0)toast('Too slow. Restart from the petrol station');
 if(S.m==8&&drive&&!S.wanted)wanted(2);
 const has=k=>S.own.some(i=>CARS[i][1]==k);
 const ok={any:1,drive:drive,time:drive&&timer>0,'own:bike':has('bike'),'own:car':has('car'),'own:biz':S.assets.some(a=>['stall','shop','firm'].includes(a)),'own:home':S.assets.some(a=>a=='house'||a=='villa'),'own:lux':S.own.some(i=>['Honda Civic','Toyota Vigo','Toyota Fortuner'].includes(CARS[i][0])),'own:firm':S.assets.includes('firm')}[need];
 if(n==to&&ok){S.m++;S.money+=reward;S.rep+=10;timer=0;beep(1200,.5);toast(`Mission complete: +Rs ${reward.toLocaleString()}`);save()}}
const mm=$('mini').getContext('2d');
function update(dt){const ax=(keys.KeyD?1:0)-(keys.KeyA?1:0)+joy.x,fw=(keys.KeyW?1:0)-(keys.KeyS?1:0)-(drive?0:joy.y);
 if(drive){const top=CARS[drive.i][3],gas=keys.KeyW?1:keys.KeyS?-1:-joy.y;
  speed+=gas*(gas*speed<0?30:12)*dt;speed*=1-(gas?.1:.8)*dt;speed=Math.max(-8,Math.min(top,speed));
  drive.rotation.y-=ax*dt*1.8*Math.max(-1,Math.min(1,speed/8));
  if(!move(drive,Math.sin(drive.rotation.y)*speed*dt,Math.cos(drive.rotation.y)*speed*dt,1)){if(Math.abs(speed)>12)S.hp-=Math.abs(speed)/3;speed*=-.2}
  hero.position.copy(drive.position);if(look==null)yaw+=Math.atan2(Math.sin(drive.rotation.y-yaw),Math.cos(drive.rotation.y-yaw))*dt*3;
  const p=drive.position;if(Math.abs(p.x)<6&&Math.abs(p.z)<6&&S.clock*60%20<8&&speed>8&&!drive.ran){drive.ran=1;S.money=Math.max(0,S.money-500);toast('Traffic police: red light fine Rs 500')}if(Math.hypot(p.x,p.z)>15)drive.ran=0;
  if(peds.some(q=>q.position.distanceTo(p)<2)&&Math.abs(speed)>6)wanted(S.wanted+1);
 }else{const run=keys.ShiftLeft||keys.ShiftRight,v=(run?11:5)*dt,l=Math.max(1,Math.hypot(ax,fw)),s=Math.sin(yaw),c=Math.cos(yaw),dx=(s*fw-c*ax)/l*v,dz=(c*fw+s*ax)/l*v,moving=Math.abs(ax)+Math.abs(fw)>.1;
  if(moving){move(hero,dx,dz,0);hero.rotation.y=Math.atan2(dx,dz);const o=step;step+=v*2;if((step/3|0)>(o/3|0))beep(90,.05,.05)}
  hero.limbs.forEach((q,i)=>q.rotation.x=moving?Math.sin(step)*(i%3?-.7:.7):0);vy-=20*dt;hero.position.y=Math.max(0,hero.position.y+vy*dt);if(!hero.position.y)vy=0}
 traffic.forEach(t=>{const nx=t.x?t.u:t.v-2.5,nz=t.x?t.v+2.5:t.u,p=hero.position;if(Math.hypot(nx-p.x,nz-p.z)>5)t.u=t.u>165?-165:t.u+10*dt;t.m.position.set(t.x?t.u:t.v-2.5,0,t.x?t.v+2.5:t.u);t.m.rotation.y=t.x?Math.PI/2:0});
 peds.forEach((q,i)=>{q.position.z+=(i%2?1.5:-1.5)*dt;if(Math.abs(q.position.z)>160)q.position.z*=-.99;q.rotation.y=i%2?0:Math.PI;q.limbs.forEach((l,j)=>l.rotation.x=Math.sin(performance.now()/180+i)*(j%3?-.5:.5))});
 cop.visible=!!S.wanted;if(S.wanted){const p=hero.position,d=cop.position.distanceTo(p);if(!cop.on||d>120){cop.position.set(p.x+50,0,p.z+50);cop.on=1}cop.lookAt(p.x,0,p.z);cop.translateZ((9+S.wanted*4)*dt);if((performance.now()/300|0)%2)beep(700,.03,.02);
  if(d<3.5)caught();lost=d>50?lost+dt:0;if(lost>8){S.wanted--;lost=0;toast(S.wanted?'Police are losing you':'You escaped')}}else cop.on=0;
 if(S.hp<=0){if(drive)leave();hero.position.set(100,0,40);S.hp=100;S.wanted=0;S.money=Math.floor(S.money*.9);toast('You woke up in hospital')}
 const n=near();missions(dt,n);shift-=dt;
 if(job&&n==job.to&&drive){S.money+=job.pay;S.rep++;toast(`${job.name} paid Rs ${job.pay}`);job=null}
 if((income+=dt)>=60){income=0;const g=S.assets.reduce((t,id)=>t+ASSETS.find(a=>a[0]==id)[3],0);if(g){S.money+=g;toast('Business income: Rs '+g)}}
 if((saveT+=dt)>15){saveT=0;save()}
 S.clock=(S.clock+dt/30)%24;if((wt-=dt)<0){wt=R(40,90);weather=['Clear','Clear','Rain','Fog'][R(0,4)|0]}
 const day=Math.max(0,Math.sin((S.clock-6)/12*Math.PI)),dusk=Math.max(0,1-Math.abs(S.clock-6),1-Math.abs(S.clock-18));
 scene.background.set(0x081022).lerp(new T.Color(weather=='Clear'?0x8fc6f0:0x8a9299),day).lerp(new T.Color(0xf08a4b),dusk*.6);scene.fog.color.copy(scene.background);scene.fog.far=weather=='Fog'?90:450;
 hemi.intensity=.35+day;sun.intensity=day*2;const h=hero.position;sun.position.set(h.x+40,60,h.z+20);sun.target.position.copy(h);lamp.color.set(day<.3?0xffe9a0:0x444444);
 rain.visible=weather=='Rain';if(rain.visible){rain.position.set(h.x,30-(performance.now()/40)%30,h.z);if(Math.random()<.3)beep(R(2000,5000),.03,.008)}
 clouds.forEach(c=>{c.position.x+=dt*2;if(c.position.x>260)c.position.x=-260});signal.material.color.set(S.clock*60%20<8?0xff2222:0x22dd55);
 if(Math.random()<dt*.15)beep(R(1800,2600),.15,.015);
 if(gain){gain.gain.value=drive&&S.sound?.025:0;osc.frequency.value=40+Math.abs(speed)*5}
 $('stats').textContent=`Health ${Math.ceil(S.hp)}\nRs ${S.money.toLocaleString()}\nReputation ${S.rep}\n${String(S.clock|0).padStart(2,'0')}:${String(S.clock%1*60|0).padStart(2,'0')} ${weather}\nWanted ${'★'.repeat(S.wanted)||'none'}${drive?`\n${CARS[drive.i][0]}\n${Math.abs(speed*3.6)|0} km/h ${speed<-.5?'R':'D'}`:''}`;
 const M=MISSIONS[S.m];$('mission').textContent=(M?`${S.m+1}/15 ${M[0]}: ${M[1]}${timer>0?' '+Math.ceil(timer)+'s':''}`:'Story complete. Sanaullah made it.')+(job?` | ${job.name}: ${PLACES[job.to][0]}`:'');
 $('prompt').textContent=n?`F / Interact: ${PLACES[n][0]}`:!drive&&cur&&cur.position.distanceTo(h)<6?'E / Enter vehicle':'';
 if((msgT-=dt)<0)$('toast').textContent='';
 mm.fillStyle='#163d2c';mm.fillRect(0,0,130,130);const dot=(x,z,c,r=3)=>{mm.fillStyle=c;mm.fillRect(65-(x-h.x)*.6-r/2,65-(z-h.z)*.6-r/2,r,r)};
 for(let v=-160;v<=160;v+=40)for(let u=-160;u<=160;u+=5){dot(v,u,'#777');dot(u,v,'#777')}spots.forEach(p=>dot(p[1],p[2],'#fff',4));
 if(M)dot(PLACES[M[2]][1],PLACES[M[2]][2]+20,'#ffd45c',8);if(job)dot(PLACES[job.to][1],PLACES[job.to][2]+20,'#4cf',8);if(cur)dot(cur.position.x,cur.position.z,'#f55',5);dot(h.x,h.z,'#0f8',7)}
function view(){const h=hero.position,s=Math.sin(yaw),c=Math.cos(yaw);hero.visible=!drive&&!first;
 if(first){cam.position.set(h.x+s*(drive?.5:.3),h.y+(drive?2.3:2),h.z+c*(drive?.5:.3));cam.lookAt(cam.position.x+s,cam.position.y-pitch+.3,cam.position.z+c)}
 else{const d=drive?11:7;cam.position.lerp(new T.Vector3(h.x-s*d,h.y+2+pitch*d,h.z-c*d),.2);cam.lookAt(h.x,h.y+1.8,h.z)}}
let last=performance.now();ren.setAnimationLoop(t=>{const dt=Math.min(.05,(t-last)/1000)||0;last=t;if(!paused)update(dt);else if(gain)gain.gain.value=0;view();ren.render(scene,cam)});
main();
