// Great circle routes from Hanoi to East Asia and onward. Lat/lon in degrees.
window.makeOrbitNetwork = (T,scene) => {
  const cities = [
    [21,106],[35.7,139.7],[37.6,-122.4],[51.5,-.1],[1.3,103.8],
    [28.6,77.2],[-33.9,151.2],[37.6,127],[55.8,37.6],[25.2,55.3],
    [-6.2,106.8],[22.3,114.2],[31.2,121.5],[41,29],[14.6,121],
    [13.8,100.5],[24.9,67],[43.1,131.9],[18.9,72.8],[-31.95,115.86],
  ];
  const routes = [
    [0,1,2.28],[1,2,2.73],[0,3,2.96],[0,4,2.65],[0,5,2.72],
    [1,7,2.84],[5,9,3.14],[4,6,3.02],[7,8,3.16],[9,13,3.57],
    [4,10,3.13],[5,8,3.18],[0,11,2.93],[11,12,3.24],[11,14,3.28],
    [7,12,3.04],[14,6,3.52],[0,15,3.14],[15,18,3.36],[18,16,3.64],
    [10,19,3.43],[1,17,3.42],[17,8,3.71],[14,10,3.96],[18,4,3.76],
  ];
  const routesGroup = new T.Group();
  scene.add(routesGroup);
  const points = cities.map(([a,b])=>{
    const lat = a*Math.PI/180, lon = b*Math.PI/180;
    return new T.Vector3(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon));
  });
  const first = cities.map((_,i)=>i ? Infinity : 2.16);
  const lineMaterial = new T.LineBasicMaterial({
    color:0x66fddd,transparent:true,blending:T.AdditiveBlending,depthWrite:false
  });
  const lines = routes.map(([a,b,start])=>{
    const from = points[a], to = points[b];
    const angle = from.angleTo(to);
    const duration = .24+.31*angle;
    first[b] = Math.min(first[b],start+duration);
    const path = Array.from({length:81},(_,i)=>{
      const t = i/80;
      const point = from.clone().multiplyScalar(Math.sin((1-t)*angle))
        .addScaledVector(to,Math.sin(t*angle));
      return point.setLength(1.008+Math.sin(t*Math.PI)*Math.min(.28,.24*angle));
    });
    const line = new T.Line(new T.BufferGeometry().setFromPoints(path),lineMaterial);
    line.renderOrder = 3;
    routesGroup.add(line);
    return {line,start,duration,path};
  });
  const markers = new T.BufferGeometry();
  const positions = new T.Float32BufferAttribute(new Float32Array((points.length+lines.length)*3),3);
  markers.setAttribute('position',positions);
  const material = new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{size:{value:1},opacity:{value:1}},
    vertexShader:`
      uniform float size;
      void main(){
        vec4 point = modelViewMatrix*vec4(position,1.);
        gl_PointSize = clamp(size/-point.z,4.,42.);
        gl_Position = projectionMatrix * point;
      }`,
    fragmentShader:`
      uniform float opacity;
      void main(){
        float d = length(gl_PointCoord-.5);
        vec3 c = vec3(.16,1.,.79)*exp(-d*8.)+vec3(.94,1.,1.)*exp(-d*24.)*2.;
        gl_FragColor = vec4(c,opacity);
      }`
  });
  const beacons = new T.Points(markers,material);
  beacons.renderOrder = 4;
  beacons.frustumCulled = false;
  routesGroup.add(beacons);
  return (time,focal,dim)=>{
    routesGroup.rotation.y = time*.048;
    routesGroup.visible = time>=2.16;
    if (!routesGroup.visible) return;
    let index=0;
    points.forEach((point,i)=>{
      if (time>=first[i]) positions.setXYZ(index++,point.x*1.009,point.y*1.009,point.z*1.009);
    });
    for (const {line,start,duration,path} of lines) {
      const age=(time-start)/duration;
      line.visible = age>=0;
      if (!line.visible) continue;
      line.geometry.setDrawRange(0,Math.floor(80*Math.min(1,age))+1);
      const p = path[Math.floor(80*(age<1 ? age : (age-1)*.45%1))];
      positions.setXYZ(index++,p.x,p.y,p.z);
    }
    markers.setDrawRange(0,index);
    positions.needsUpdate = true;
    material.uniforms.size.value = .061*focal;
    material.uniforms.opacity.value = 1.-dim*.57;
    lineMaterial.opacity = .77-dim*.49;
  };
};
