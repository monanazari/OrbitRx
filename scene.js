function makeScene(canvas) {
  const T = THREE;
  const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3,3,2,-2,.1,50);
  camera.position.set(0,1.8,10);
  camera.lookAt(0,0,0);
  scene.add(new T.HemisphereLight(0xffffff,0x7584bd,1.8));
  const key = new T.DirectionalLight(0xffffff,3);
  key.position.set(-4,6,5);
  scene.add(key);
  function vial(x,color) {
    function cylinder(radius,height,y,paint,opacity=1) {
      const mesh = new T.Mesh(new T.CylinderGeometry(radius,radius,height,64),
        new T.MeshStandardMaterial({color:paint,roughness:.27,transparent:opacity<1,opacity,depthWrite:opacity===1}));
      mesh.position.set(x,y,0);
      scene.add(mesh);
      return mesh;
    }
    cylinder(.81,.13,-1.47,0x344c6b);
    cylinder(.68,.045,-1.38,color);
    cylinder(.57,2.52,-.08,0xaedaff,.17);
    cylinder(.42,.22,1.25,0x9caec6);
    cylinder(.5,.23,1.45,color);
    for(let i=0;i<=10;i++) cylinder(.577,.014,-1.25+i*.23,0xe5f4ff,.48);
    const fill = cylinder(.54,2.3,0,color);
    return value=>{
      fill.visible=value>0;
      fill.scale.y=value/100;
      fill.position.y=-1.25+1.15*value/100;
    };
  }
  const flight=vial(1.35,0x34dbc1), ground=vial(-1.35,0xffac54);
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h) return;
    renderer.setSize(w,h,false);
    camera.top=Math.max(2,2.7*h/w);
    camera.bottom=-camera.top;
    camera.right=camera.top*w/h;
    camera.left=-camera.right;
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  new ResizeObserver(draw).observe(canvas);
  canvas.onpointermove=e=>{
    camera.position.y=1.8+3*(.5-e.offsetY/canvas.clientHeight);
    camera.lookAt(0,0,0);
    draw();
  };
  return (f,g)=>{flight(f);ground(g);draw()};
}
