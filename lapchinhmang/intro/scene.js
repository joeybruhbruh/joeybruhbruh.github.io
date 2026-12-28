window.createOrbitScene = function (canvas, textures) {
  const T = window.Orbit3D;
  const renderer = new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(40,1,.006,40);
  scene.add(camera);
  const [land,lights,clouds] = textures;
  const values = {land,lights,clouds,viewport:new T.Vector2(),sun:new T.Vector3(),
    sunPosition:new T.Vector2(),time:0,sunrise:0,dim:0};
  const uniforms = Object.fromEntries(Object.entries(values).map(([k,value])=>[k,{value}]));
  const globe = window.buildEarth(T,scene,uniforms);
  window.buildSpace(T,scene,uniforms);
  const network = window.makeOrbitNetwork(T,scene);
  const lettering = new T.Scene();
  const rig = new T.Group();
  lettering.add(rig);
  renderer.autoClear = false;
  const title = window.makeOrbitTitle(T,rig);
  const ease = (a,b,t) => {
    const x = Math.min(1,Math.max(0,(t-a)/(b-a)));
    return x*x*(3-2*x);
  };
  const mix = (a,b,t) => a+(b-a)*t;
  const origin = new T.Vector3();
  const up = new T.Vector3();
  const tangent = new T.Vector3();
  const radial = new T.Vector3();
  let width, height;
  function resize() {
    const scale = Math.min(devicePixelRatio,2,Math.sqrt(1650000/(innerWidth*innerHeight)));
    width = Math.round(innerWidth*scale);
    height = Math.round(innerHeight*scale);
    renderer.setSize(width,height,false);
    values.viewport.set(width,height);
    camera.aspect = width/height;
  }
  resize();
  // Prime the title, line and point programs and buffers behind the still.
  // The first full frame clears this one-pixel pass before it is displayed.
  renderer.setScissor(0,0,1,1);
  renderer.setScissorTest(true);
  title.prepare(renderer,camera);
  camera.position.z = 4;
  network(5,height,0);
  renderer.render(scene,camera);
  renderer.setScissorTest(false);
  window.addEventListener('resize',resize);
  return {
    draw(t,state) {
      // Start just above the cloud deck, looking almost tangent to the globe.
      // Climb along the meridian, bank towards Asia and level the horizon.
      const climb = ease(2.32,5.28,t);
      const orbit = ease(.12,4.85,t);
      const settle = ease(3.65,6.6,t);
      const dim = ease(3.4,5.05,t);
      const distance = 1.047+.43*ease(.06,2.85,t)+2.32*climb+.32*settle;
      const lon = (163-57*orbit-1.2*t)*Math.PI/180;
      const lat = (-34+53*ease(.15,3.95,t))*Math.PI/180;
      radial.set(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon));
      camera.position.copy(radial).multiplyScalar(distance);
      const focal = mix(height*.96,Math.min(width*1.61,height*1.48),ease(1.36,4.8,t));
      camera.fov = 360/Math.PI*Math.atan(height/(2*focal));
      camera.updateProjectionMatrix();
      camera.lookAt(origin);
      const horizon = Math.asin(1/distance);
      const pitch = (horizon-.065-.19*ease(.1,2.6,t))*(1-ease(2.14,4.15,t));
      camera.rotateX(pitch);
      const bank = -.36*(1-ease(1.02,4.54,t));
      camera.rotateZ(bank);
      camera.updateMatrixWorld();
      // A tangent ray locates sunrise on the moving silhouette, in screen space.
      up.set(-Math.sin(lat)*Math.sin(lon),Math.cos(lat),-Math.sin(lat)*Math.cos(lon));
      const azimuth = -.32*ease(.82,3.74,t);
      up.applyAxisAngle(radial,-azimuth);
      tangent.copy(radial).multiplyScalar(1/distance).addScaledVector(up,Math.cos(horizon));
      values.sun.copy(up).multiplyScalar(.9).addScaledVector(radial,mix(-.26,.17,ease(.36,4.2,t))).normalize();
      tangent.project(camera);
      values.sunPosition.set(tangent.x,tangent.y);
      uniforms.time.value = t;
      uniforms.sunrise.value = ease(.25,1.31,t)*(1-.91*ease(1.36,2.83,t))+.22*ease(4.58,5.6,t);
      uniforms.dim.value = dim;
      globe(t);
      network(t,focal,dim);
      rig.quaternion.copy(camera.quaternion);
      rig.rotateZ(-.25*(1-ease(3.05,5.16,t)));
      const scale = title(t,width,height,distance,focal,ease,state);
      rig.scale.setScalar(scale);
      rig.position.copy(camera.position).addScaledVector(camera.getWorldDirection(tangent),distance*scale);
      renderer.clear();
      renderer.render(scene,camera);
      // Keep the depth buffer so the right limb hides the far letters.
      if (t>2.64) renderer.render(lettering,camera);
    },
    dispose() {
      window.removeEventListener('resize',resize);
      const resources = new Set(textures);
      for (const layer of [scene,lettering]) layer.traverse(obj=>{
        if (obj.geometry) resources.add(obj.geometry);
        if (obj.material) resources.add(obj.material);
      });
      for (const resource of resources) resource.dispose();
      title.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
};
