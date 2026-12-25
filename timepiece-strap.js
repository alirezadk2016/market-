/* Original A.z articulated white-metal bracelet. All dimensions are authored. */
export function createStrap(THREE, resources) {
  const { ownGeometry: geo, ownMaterial: mat, textures, document } = resources;
  const strap = new THREE.Group(); strap.name = 'white-metal-articulated-bracelet';
  strap.userData.watchRole = 'strap';
  const role = (o, name) => { o.userData.watchRole = name; o.name = name; return o; };
  const mesh = (parent, geometry, material, name, x=0, y=0, z=0) => {
    const o = role(new THREE.Mesh(geometry, material), name); o.position.set(x,y,z); parent.add(o); return o;
  };
  const batch = (parent, geometry, material, poses, name) => {
    const o = role(new THREE.InstancedMesh(geometry,material,poses.length),name), t = new THREE.Object3D();
    poses.forEach((p,i) => { t.position.set(p.x,p.y,p.z); t.rotation.set(p.rx||0,p.ry||0,p.rz||0); t.scale.set(p.sx||1,p.sy||1,p.sz||1); t.updateMatrix(); o.setMatrixAt(i,t.matrix); });
    parent.add(o); return o;
  };
  const canvas = document.createElement('canvas'); canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  let brushing;
  if (ctx) {
    const pixels=ctx.createImageData(512,512);
    for(let y=0;y<512;y++)for(let x=0;x<512;x++) {
      const seed=Math.sin(x*127.1+y*311.7)*43758.5453;
      const n=seed-Math.floor(seed), v=184+Math.sin(x*1.81)*10+(n-.5)*8, at=(y*512+x)*4;
      pixels.data[at]=pixels.data[at+1]=pixels.data[at+2]=v; pixels.data[at+3]=255;
    }
    ctx.putImageData(pixels,0,0); brushing=new THREE.CanvasTexture(canvas); textures.add(brushing);
  }
  const polished=mat(new THREE.MeshPhysicalMaterial({color:'#c6cbcd',metalness:1,roughness:.11,clearcoat:.12,clearcoatRoughness:.10,envMapIntensity:.72}));
  const brushed=mat(new THREE.MeshPhysicalMaterial({color:'#7f8a90',metalness:1,roughness:.40,anisotropy:.70,bumpMap:brushing,bumpScale:.0013,envMapIntensity:.54}));
  const gold=mat(new THREE.MeshPhysicalMaterial({color:'#d8bd8b',metalness:1,roughness:.155,clearcoat:.14,clearcoatRoughness:.12,envMapIntensity:.84}));
  const goldSatin=mat(new THREE.MeshPhysicalMaterial({color:'#cdb080',metalness:1,roughness:.30,anisotropy:.55,bumpMap:brushing,bumpScale:.0010,envMapIntensity:.66}));
  const recessed=mat(new THREE.MeshStandardMaterial({color:'#343d40',metalness:.9,roughness:.28}));
  // Each link has a genuinely rounded top and a shallow flat underside, extruded
  // across the bracelet. Fine gaps remain between both rows and link sections.
  function linkGeometry() {
    const s=new THREE.Shape(); s.moveTo(-.098,-.072); s.lineTo(.098,-.072); s.lineTo(.098,0);
    s.absellipse(0,0,.098,.034,0,Math.PI,false); s.lineTo(-.098,-.072);
    const g=new THREE.ExtrudeGeometry(s,{depth:1,steps:1,bevelEnabled:true,bevelSize:.007,bevelThickness:.007,bevelSegments:2,curveSegments:14});
    g.applyMatrix4(new THREE.Matrix4().set(0,0,1,-.5, 1,0,0,0, 0,1,0,0, 0,0,0,1));
    return geo(g);
  }
  const links=linkGeometry();
  function section(t) {
    const theta=t*Math.PI/2, sin=Math.sin(theta), cos=Math.cos(theta);
    const y=2.15*cos+1.45*Math.sin(t*Math.PI), z=-.15-3.10*Math.pow(sin,1.5);
    const dy=-2.15*Math.PI/2*sin+1.45*Math.PI*Math.cos(t*Math.PI);
    const dz=-3.10*1.5*Math.sqrt(Math.max(0,sin))*cos*Math.PI/2;
    return {y,z,rx:Math.atan2(dz,dy),width:1.52-.21*t};
  }
  // Equal arc-length spacing keeps each small articulation gap consistent even
  // where the bracelet bends under the wrist, unlike uniform parameter steps.
  const samples=[{t:0,d:0}], resolution=360; let previous=section(0), total=0;
  for(let i=1;i<=resolution;i++) { const t=i/resolution,p=section(t); total+=Math.hypot(p.y-previous.y,p.z-previous.z); samples.push({t,d:total}); previous=p; }
  function atDistance(d) {
    let i=1; while(i<samples.length-1&&samples[i].d<d)i++;
    const a=samples[i-1],b=samples[i],t=a.t+(b.t-a.t)*(d-a.d)/(b.d-a.d); return section(t);
  }
  const rows=Math.floor((total-.50)/.214), pitch=(total-.50)/rows;
  const centres=[],mids=[],edges=[],pins=[],heads=[];
  const AIR=.020;
  for(let i=0;i<=rows;i++) {
    const p=atDistance(i*pitch), usable=p.width-4*AIR;
    const c=usable*.340, mid=usable*.190, edge=usable*.140;
    const xMid=c/2+AIR+mid/2, xEdge=c/2+AIR+mid+AIR+edge/2;
    centres.push({x:0,y:p.y,z:p.z,rx:p.rx,sx:c});
    for(const sign of [-1,1]) {
      mids.push({x:sign*xMid,y:p.y,z:p.z,rx:p.rx,sx:mid});
      edges.push({x:sign*xEdge,y:p.y,z:p.z,rx:p.rx,sx:edge});
      heads.push({x:sign*(p.width/2+.008),y:p.y,z:p.z-.008,ry:Math.PI/2});
    }
    pins.push({x:0,y:p.y,z:p.z-.008,sx:p.width/1.52});
  }
  const pinG=new THREE.CylinderGeometry(.024,.024,1.52,12); pinG.rotateZ(Math.PI/2);
  const headShape=new THREE.Shape(); headShape.absarc(0,0,.030,0,Math.PI*2);
  const slot=new THREE.Path();slot.moveTo(-.016,-.003);slot.lineTo(.016,-.003);slot.lineTo(.016,.003);slot.lineTo(-.016,.003);slot.closePath();headShape.holes.push(slot);
  const headG=new THREE.ExtrudeGeometry(headShape,{depth:.014,bevelEnabled:false,curveSegments:8});
  for(const lower of [false,true]) {
    const half=role(new THREE.Group(),'bracelet-half'); half.rotation.z=lower?Math.PI:0; strap.add(half);
    batch(half,links,gold,centres,'bracelet-link').userData.finish='gold-centre';
    batch(half,links,polished,mids,'bracelet-link').userData.finish='steel-inner';
    batch(half,links,brushed,edges,'bracelet-link').userData.finish='steel-edge';
    batch(half,geo(pinG.clone()),brushed,pins,'bracelet-pin');
    batch(half,geo(headG.clone()),polished,heads,'bracelet-pin-head');
  }
  pinG.dispose(); headG.dispose();
  function roundedRect(w,h,r) {
    const s=new THREE.Shape(),x=-w/2,y=-h/2;
    s.moveTo(x+r,y); s.lineTo(x+w-r,y); s.quadraticCurveTo(x+w,y,x+w,y+r); s.lineTo(x+w,y+h-r); s.quadraticCurveTo(x+w,y+h,x+w-r,y+h); s.lineTo(x+r,y+h); s.quadraticCurveTo(x,y+h,x,y+h-r); s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y); return s;
  }
  function plate(w,h,r,depth) {return geo(new THREE.ExtrudeGeometry(roundedRect(w,h,r),{depth,steps:1,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:8}));}
  const clasp=role(new THREE.Group(),'clasp'); clasp.position.set(0,0,-3.28); clasp.rotation.x=Math.PI; strap.add(clasp);
  const frame=roundedRect(1.30,1.16,.09); frame.holes.push(roundedRect(1.12,.90,.058));
  mesh(clasp,geo(new THREE.ExtrudeGeometry(frame,{depth:.065,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:2,curveSegments:8})),brushed,'clasp-frame',0,0,-.08);
  mesh(clasp,plate(1.25,1.06,.09,.060),brushed,'clasp-cover',0,0,0);
  // Narrow polished shoulder and recessed two-piece folding blades.
  mesh(clasp,plate(1.20,.22,.06,.020),gold,'clasp-shoulder',0,.43,.065);
  const blades=[{x:-.20,y:0,z:-.11},{x:.20,y:0,z:-.14}];
  batch(clasp,plate(.31,.88,.06,.026),gold,blades,'clasp-folding-blade');
  const hingeG=new THREE.CylinderGeometry(.049,.049,1.21,24); hingeG.rotateZ(Math.PI/2);
  batch(clasp,geo(hingeG),polished,[{x:0,y:-.54,z:-.015},{x:0,y:.54,z:-.015}],'clasp-hinge');
  const lineG=geo(new THREE.BoxGeometry(1.03,.011,.006));
  batch(clasp,lineG,recessed,[{x:0,y:-.37,z:.069},{x:0,y:.29,z:.069}],'clasp-recess');
  strap.userData.design={material:'white-metal',rows:5,links:(rows+1)*10,spacing:'arc-length',concealedFoldingClasp:true};
  return {strap,leatherMaterial:null};
}
