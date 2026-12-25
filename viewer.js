function createViewer(canvas) {
  const T = window.THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true});
  } catch {
    canvas.replaceWith('3D rendering requires WebGL. The data table remains available.');
    document.querySelector('.actions').hidden = true;
    return () => {};
  }
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 150);
  const group = new T.Group();
  const light = new T.DirectionalLight(0xffffff, 2.6);
  light.position.set(3,5,6);
  scene.add(group, light, new T.HemisphereLight(0xffffff,0x899abc,1.8));
  const sphere = new T.SphereGeometry(1,32,20);
  const cylinder = new T.CylinderGeometry(.085,.085,1,16);
  const colors = {C:0x70849e,H:0xf9fcff,O:0xff443b,N:0x397dff,S:0xffcc30,F:0x4adb81,I:0xaf62fa,bond:0xb5c4d6};
  const materials = {};
  for (const [k,color] of Object.entries(colors)) {
    materials[k] = new T.MeshStandardMaterial({color,roughness:.36});
  }
  const draw = () => renderer.render(scene,camera);
  function resize() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    draw();
  }
  let hydrogens=true, spinning=false, drag=null, last=0;
  function reset() {
    group.rotation.set(0,0,0);
    draw();
  }
  function rotate(dx,dy) {
    group.rotateOnWorldAxis(new T.Vector3(0,1,0),dx);
    group.rotateOnWorldAxis(new T.Vector3(1,0,0),dy);
    draw();
  }
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY];
  };
  canvas.onlostpointercapture = () => {drag=null};
  canvas.onpointermove = e => {
    if (!drag) return;
    rotate((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.012);
    drag=[e.clientX,e.clientY];
  };
  canvas.onkeydown = e => {
    const delta = {ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];
    if (delta) {e.preventDefault(); rotate(...delta)}
  };
  const button = id => document.getElementById(id);
  button('reset').onclick = reset;
  button('spin').onclick = () => {
    spinning=!spinning;
    button('spin').setAttribute('aria-pressed',spinning);
    last=performance.now();
    renderer.setAnimationLoop(spinning ? t => {
      rotate(Math.min(50,t-last)*.00065,0);
      last=t;
    } : null);
  };
  button('hydrogen').onclick = () => {
    hydrogens=!hydrogens;
    button('hydrogen').setAttribute('aria-pressed',hydrogens);
    group.children.forEach(m => {m.visible=hydrogens || !m.userData.h});
    draw();
  };
  new ResizeObserver(resize).observe(canvas);
  return model => {
    group.clear();
    const points=model.atoms.map(([,x,y,z])=>new T.Vector3(x,y,z));
    const bounds=new T.Sphere().setFromPoints(points);
    camera.position.z=(bounds.radius+.6)*3.6;
    points.forEach((v,i)=>{
      v.sub(bounds.center);
      const atom=model.atoms[i][0];
      const ball=new T.Mesh(sphere,materials[atom]);
      ball.position.copy(v);
      ball.scale.setScalar(atom==='H'?.18:.34);
      ball.userData.h=atom==='H';
      group.add(ball);
    });
    for (const [i,j] of model.bonds) {
      const rod=new T.Mesh(cylinder,materials.bond);
      const delta=points[j].clone().sub(points[i]);
      rod.scale.y=delta.length();
      rod.position.lerpVectors(points[i],points[j],.5);
      rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
      rod.userData.h=[i,j].some(n=>model.atoms[n][0]==='H');
      group.add(rod);
    }
    group.children.forEach(m=>{m.visible=hydrogens || !m.userData.h});
    resize();
    reset();
  };
}
