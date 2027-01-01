import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js';

const canvas=document.querySelector('#unbox-canvas');
const wrap=document.querySelector('#unbox-canvas-wrap');
const loading=document.querySelector('#unbox-loading');
const choices=[...document.querySelectorAll('.unbox-choice')];
const detail=document.querySelector('#unbox-detail');
const openButton=document.querySelector('#unbox-open');
const resetButton=document.querySelector('#unbox-reset');
if(canvas&&wrap){
const descriptions=[
['گوشی AXT ELITE','دستگاه اصلی خانواده AXT ELITE XZ1'],
['کابل شارژ USB','کابل USB برای اتصال و شارژ گوشی'],
['آداپتور ۳۳ وات','آداپتور شارژ دیواری با توان ۳۳ وات'],
['قاب شفاف جامد','قاب محافظ شفاف با ظاهر ساده'],
['قاب شفاف طلایی','قاب شفاف با فریم پلاستیکی طلایی'],
['فلش USB، ۳۲ گیگابایت','حافظه فلش USB با ظرفیت ۳۲ گیگابایت'],
['۳ دفترچه راهنما','سه دفترچه راهنمای همراه محصول'],
['۲ سوزن سیم‌کارت','دو ابزار خارج‌کردن خشاب سیم‌کارت'],
['۱ عدد گلس','محافظ شیشه‌ای صفحه‌نمایش'],
['۱ جایزه مخصوص','هدیه ویژه قرارگرفته در بسته‌بندی'],
['کارت محصول به ارزش ۱۰۰ دلار','یک کارت محصول با ارزش اعلام‌شده ۱۰۰ دلار']
];
const scene=new THREE.Scene();scene.background=new THREE.Color('#eee8dc');scene.fog=new THREE.Fog('#eee8dc',13,25);
const camera=new THREE.PerspectiveCamera(34,1,.1,80);camera.position.set(7.2,6,8.5);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.matchMedia('(max-width: 700px)').matches?1.35:1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=6;controls.maxDistance=15;controls.maxPolarAngle=Math.PI*.48;controls.target.set(0,.78,0);
scene.add(new THREE.HemisphereLight(0xfff8e9,0x8c806b,2.1));
const key=new THREE.DirectionalLight(0xffedcf,3.5);key.position.set(-5,9,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=8;key.shadow.camera.bottom=-8;scene.add(key);
const fill=new THREE.DirectionalLight(0xffffff,2.1);fill.position.set(6,5,-5);scene.add(fill);
const rim=new THREE.PointLight(0xd7b779,38,18);rim.position.set(-4,3,-4);scene.add(rim);
const gold=new THREE.MeshPhysicalMaterial({color:0xc9ad78,metalness:.78,roughness:.24,clearcoat:.65});
const champagne=new THREE.MeshPhysicalMaterial({color:0xe5d5b5,metalness:.48,roughness:.3,clearcoat:.7});
const ivory=new THREE.MeshPhysicalMaterial({color:0xf7f1e5,metalness:.08,roughness:.42});
const dark=new THREE.MeshPhysicalMaterial({color:0x282b29,metalness:.52,roughness:.24,clearcoat:1});
const glass=new THREE.MeshPhysicalMaterial({color:0xc9d9d5,metalness:.08,roughness:.12,transparent:true,opacity:.38,transmission:.35,thickness:.15});
const silver=new THREE.MeshStandardMaterial({color:0xbfc0bc,metalness:.85,roughness:.22});
const floor=new THREE.Mesh(new THREE.CircleGeometry(11,96),new THREE.MeshStandardMaterial({color:0xe9e2d5,roughness:.82}));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
const platform=new THREE.Mesh(new THREE.CylinderGeometry(4.35,4.5,.16,96),new THREE.MeshStandardMaterial({color:0xf8f3e9,metalness:.18,roughness:.42}));platform.position.y=.02;scene.add(platform);
const rimMesh=new THREE.Mesh(new THREE.TorusGeometry(4.05,.018,8,128),gold);rimMesh.rotation.x=Math.PI/2;rimMesh.position.y=.11;scene.add(rimMesh);
const groundShadow=new THREE.Mesh(new THREE.CircleGeometry(3.8,64),new THREE.MeshBasicMaterial({color:0x9d8a69,transparent:true,opacity:.12}));groundShadow.rotation.x=-Math.PI/2;groundShadow.position.y=.115;scene.add(groundShadow);
const box=new THREE.Group();scene.add(box);
const base=new THREE.Mesh(new THREE.BoxGeometry(5.8,.18,3.85),gold);base.position.y=.11;box.add(base);
const wallHeight=1.3,wallY=.84,wall= .16;
const walls=[
 new THREE.Mesh(new THREE.BoxGeometry(5.8,wallHeight,wall),gold),
 new THREE.Mesh(new THREE.BoxGeometry(5.8,wallHeight,wall),gold),
 new THREE.Mesh(new THREE.BoxGeometry(wall,wallHeight,3.53),gold),
 new THREE.Mesh(new THREE.BoxGeometry(wall,wallHeight,3.53),gold)
];
walls[0].position.set(0,wallY,-1.845);walls[1].position.set(0,wallY,1.845);walls[2].position.set(-2.82,wallY,0);walls[3].position.set(2.82,wallY,0);walls.forEach(w=>{w.castShadow=true;w.receiveShadow=true;box.add(w);});
const inner=new THREE.Mesh(new THREE.BoxGeometry(5.48,.08,3.53),ivory);inner.position.set(0,.25,0);box.add(inner);
const insert=new THREE.Mesh(new THREE.BoxGeometry(5.34,.035,3.39),champagne);insert.position.set(0,.307,0);box.add(insert);
const cavity=new THREE.Mesh(new THREE.BoxGeometry(5.22,.018,3.27),new THREE.MeshStandardMaterial({color:0x75654b,roughness:.72}));cavity.position.set(0,.334,0);box.add(cavity);
const sideLine=new THREE.EdgesGeometry(new THREE.BoxGeometry(5.8,1.48,3.85));const edge=new THREE.LineSegments(sideLine,new THREE.LineBasicMaterial({color:0x8f7549,transparent:true,opacity:.65}));edge.position.set(0,.76,0);box.add(edge);
const dividerMaterial=new THREE.MeshPhysicalMaterial({color:0xe9dfca,metalness:.12,roughness:.48});
for(const z of [-1.05,.05]){for(const x of [-1.3,0,1.3]){const divider=new THREE.Mesh(new THREE.BoxGeometry(.045,.14,1.02),dividerMaterial);divider.position.set(x,.405,z);box.add(divider);}}
for(const x of [-.85,.85]){const divider=new THREE.Mesh(new THREE.BoxGeometry(.045,.14,1.02),dividerMaterial);divider.position.set(x,.405,1.12);box.add(divider);}
for(const z of [-.5,.58]){const divider=new THREE.Mesh(new THREE.BoxGeometry(5.25,.14,.045),dividerMaterial);divider.position.set(0,.405,z);box.add(divider);}
const lidPivot=new THREE.Group();lidPivot.position.set(0,1.5,-1.925);box.add(lidPivot);
const lid=new THREE.Mesh(new THREE.BoxGeometry(5.9,.26,3.92),champagne);lid.position.set(0,.13,1.96);lidPivot.add(lid);
const lidInset=new THREE.Mesh(new THREE.BoxGeometry(5.62,.035,3.65),gold);lidInset.position.set(0,-.02,1.96);lidPivot.add(lidInset);
const lidMark=new THREE.Mesh(new THREE.BoxGeometry(1.2,.018,.1),gold);lidMark.position.set(0,.265,1.96);lidPivot.add(lidMark);
const lidMark2=new THREE.Mesh(new THREE.BoxGeometry(.1,.018,.62),gold);lidMark2.position.set(0,.265,1.96);lidPivot.add(lidMark2);
const brandCanvas=document.createElement('canvas');brandCanvas.width=1024;brandCanvas.height=384;
const brandCtx=brandCanvas.getContext('2d');brandCtx.clearRect(0,0,1024,384);
brandCtx.textAlign='center';brandCtx.textBaseline='middle';
brandCtx.fillStyle='#8c7043';brandCtx.font='600 118px Arial';brandCtx.fillText('AXT',512,158);
brandCtx.fillStyle='#9b8258';brandCtx.font='500 38px Arial';brandCtx.letterSpacing='15px';brandCtx.fillText('ELITE  /  SIGNATURE COLLECTION',512,268);
const brandTexture=new THREE.CanvasTexture(brandCanvas);brandTexture.colorSpace=THREE.SRGBColorSpace;
const brandPlate=new THREE.Mesh(new THREE.PlaneGeometry(2.35,.88),new THREE.MeshBasicMaterial({map:brandTexture,transparent:true,depthWrite:false}));
brandPlate.rotation.x=-Math.PI/2;brandPlate.position.set(0,.274,1.96);lidPivot.add(brandPlate);

const objectGroups=[];
const mat=(color,metalness=.2,roughness=.35,transparent=false,opacity=1)=>new THREE.MeshPhysicalMaterial({color,metalness,roughness,transparent,opacity,clearcoat:.5});
function addGroup(index,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(.68);g.userData.index=index;g.userData.targetScale=1;box.add(g);objectGroups.push(g);return g;}
function mesh(g,geometry,material,x=0,y=0,z=0){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);g.add(m);return m;}
const itemPositions=[[-1.95,.62,-1.05],[-.65,.62,-1.05],[.65,.62,-1.05],[1.95,.62,-1.05],[-1.95,.62,.05],[-.65,.62,.05],[.65,.62,.05],[1.95,.62,.05],[-1.7,.62,1.12],[0,.62,1.12],[1.7,.62,1.12]];
// 01 phone
{const g=addGroup(0,...itemPositions[0]);const body=mesh(g,new THREE.BoxGeometry(.78,.13,1.45),dark);body.rotation.y=-.2;const back=mesh(g,new THREE.BoxGeometry(.73,.025,1.4),champagne,0,.078,0);back.rotation.y=-.2;const cam=mesh(g,new THREE.BoxGeometry(.3,.04,.32),gold,-.16,.1,-.48);cam.rotation.y=-.2;for(const [x,z] of [[-.25,-.57],[-.08,-.57],[-.25,-.4]])mesh(g,new THREE.CylinderGeometry(.045,.045,.025,20),silver,x,.13,z);}
 // 02 cable
{const g=addGroup(1,...itemPositions[1]);const coil=mesh(g,new THREE.TorusGeometry(.36,.055,12,64),mat(0xe5e2dc,.18,.3),0,0,0);coil.rotation.x=Math.PI/2;for(const x of [-.38,.38]){const end=mesh(g,new THREE.BoxGeometry(.16,.09,.12),silver,x,.01,.02);end.rotation.y=x>0?.25:-.25;}}
 // 03 charger
{const g=addGroup(2,...itemPositions[2]);mesh(g,new THREE.BoxGeometry(.62,.72,.48),ivory,0,.1,0);for(const x of [-.16,.16])mesh(g,new THREE.CylinderGeometry(.045,.045,.28,16),silver,x,.58,0);mesh(g,new THREE.BoxGeometry(.28,.02,.2),gold,0,-.28,.25);}
 // 04 transparent case
{const g=addGroup(3,...itemPositions[3]);const shell=mesh(g,new THREE.BoxGeometry(.75,.12,1.42),glass);const frame=mesh(g,new THREE.BoxGeometry(.8,.14,1.47),mat(0xd7d5cb,.25,.24,true,.65));frame.position.y=-.015;frame.scale.set(1,1,1);const hole=mesh(g,new THREE.BoxGeometry(.29,.035,.32),mat(0x9b9b91,.2,.3,true,.7),-.17,.085,-.5);}
 // 05 gold case
{const g=addGroup(4,...itemPositions[4]);mesh(g,new THREE.BoxGeometry(.8,.13,1.47),gold);mesh(g,new THREE.BoxGeometry(.73,.035,1.4),glass,0,.08,0);mesh(g,new THREE.BoxGeometry(.3,.04,.32),champagne,-.17,.105,-.5);}
 // 06 USB
{const g=addGroup(5,...itemPositions[5]);mesh(g,new THREE.BoxGeometry(.7,.22,.28),gold);mesh(g,new THREE.BoxGeometry(.23,.18,.25),silver,-.45,0,0);mesh(g,new THREE.BoxGeometry(.08,.12,.1),dark,-.57,0,0);}
 // 07 three booklets
{const g=addGroup(6,...itemPositions[6]);for(let i=0;i<3;i++){const b=mesh(g,new THREE.BoxGeometry(.62,.09,.82),i===1?champagne:ivory,(i-1)*.12,i*.1,(i-1)*-.08);b.rotation.y=(i-1)*-.12;const stripe=mesh(g,new THREE.BoxGeometry(.38,.012,.035),gold,(i-1)*.12,i*.1+.05,(i-1)*-.08+.23);stripe.rotation.y=(i-1)*-.12;}}
 // 08 SIM tools
{const g=addGroup(7,...itemPositions[7]);for(let i=0;i<2;i++){const pin=mesh(g,new THREE.CylinderGeometry(.018,.018,.68,12),silver,(i-.5)*.24,0,0);pin.rotation.z=.12;const ring=mesh(g,new THREE.TorusGeometry(.09,.018,8,24),silver,(i-.5)*.24,.34,0);}}
 // 09 screen protector
{const g=addGroup(8,...itemPositions[8]);const plate=mesh(g,new THREE.BoxGeometry(.76,.035,1.4),glass);const edge=mesh(g,new THREE.BoxGeometry(.8,.012,1.44),silver,0,-.025,0);edge.material=mat(0xb9c9c7,.35,.18,true,.7);}
 // 10 gift
{const g=addGroup(9,...itemPositions[9]);mesh(g,new THREE.BoxGeometry(.66,.5,.66),gold,0,0,0);mesh(g,new THREE.BoxGeometry(.12,.53,.68),champagne,0,.02,0);mesh(g,new THREE.BoxGeometry(.68,.53,.12),champagne,0,.02,0);const bow1=mesh(g,new THREE.TorusGeometry(.17,.035,10,28,Math.PI),champagne,-.13,.3,0);bow1.rotation.z=Math.PI;const bow2=mesh(g,new THREE.TorusGeometry(.17,.035,10,28,Math.PI),champagne,.13,.3,0);}
 // 11 value card
{const g=addGroup(10,...itemPositions[10]);const card=mesh(g,new THREE.BoxGeometry(1.05,.07,.68),champagne);const border=mesh(g,new THREE.BoxGeometry(.98,.015,.61),gold,0,.045,0);border.material=mat(0xb18f58,.65,.25);const mark=mesh(g,new THREE.BoxGeometry(.5,.015,.06),gold,0,.06,.12);}
const hitTargets=[];objectGroups.forEach(g=>g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.userData.itemIndex=g.userData.index;hitTargets.push(o);}}));box.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
let selected=-1,closed=true;
function selectItem(index){if(index<0||index>=descriptions.length)return;selected=index;choices.forEach((b,i)=>b.classList.toggle('active',i===index));const d=descriptions[index];detail.querySelector('.unbox-detail-index').textContent=String(index+1).padStart(2,'0')+' / 11';detail.querySelector('strong').textContent=d[0];detail.querySelector('p').textContent=d[1];objectGroups.forEach((g,i)=>{g.userData.targetScale=i===index?1.05:1;});}
choices.forEach((b,i)=>b.addEventListener('click',()=>selectItem(i)));
let isOpen=false,revealProgress=0,revealTarget=0;
function setLid(open){isOpen=!!open;closed=!isOpen;revealTarget=isOpen?1:0;openButton.innerHTML=isOpen?'بستن جعبه <span>↙</span>':'باز کردن جعبه <span>↗</span>';openButton.setAttribute('aria-expanded',String(isOpen));}
openButton?.addEventListener('click',()=>setLid(closed));
setLid(false); // Contents remain concealed until the lid begins opening.
resetButton?.addEventListener('click',()=>{controls.reset();camera.position.set(7.2,6,8.5);controls.target.set(0,.78,0);controls.update();});
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
let pointerStart=null;
canvas.addEventListener('pointerdown',event=>{pointerStart={x:event.clientX,y:event.clientY};});
canvas.addEventListener('pointerup',event=>{if(!isOpen||!pointerStart)return;const moved=Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y);pointerStart=null;if(moved>7)return;const rect=canvas.getBoundingClientRect();pointer.x=((event.clientX-rect.left)/rect.width)*2-1;pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(hitTargets,false)[0];if(hit&&hit.object.userData.itemIndex!==undefined)selectItem(hit.object.userData.itemIndex);});
function resize(){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
const observer=new ResizeObserver(resize);observer.observe(wrap);resize();
let renderFrame=0;let canvasInView=true;function animate(){if(!canvasInView)return;renderFrame=requestAnimationFrame(animate);const lidTarget=revealTarget?-.98:0;lidPivot.rotation.x+=(lidTarget-lidPivot.rotation.x)*.085;const lidProgress=Math.min(1,Math.abs(lidPivot.rotation.x)/.98);const contentTarget=revealTarget?Math.max(0,Math.min(1,(lidProgress-.2)/.8)):0;revealProgress+=(contentTarget-revealProgress)*.085;objectGroups.forEach((g,i)=>{const stagger=Math.max(0,Math.min(1,(revealProgress-i*.025)/.975));g.visible=stagger>.012;const target=.68*g.userData.targetScale*stagger;const current=g.scale.x;const next=current+(target-current)*.18;g.scale.setScalar(next);});controls.update();renderer.render(scene,camera);}
const visibilityObserver=new IntersectionObserver(entries=>{const visible=entries.some(entry=>entry.isIntersecting);canvasInView=visible;if(visible&&!renderFrame){animate();}else if(!visible&&renderFrame){cancelAnimationFrame(renderFrame);renderFrame=0;}},{rootMargin:'120px 0px'});visibilityObserver.observe(wrap);
animate();loading?.classList.add('is-ready');selectItem(0);
}
