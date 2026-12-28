// The surface, weather and atmosphere share a centre but have different radii.
// All illumination is calculated in world space, including the day/night boundary.
window.buildEarth = (T, scene, uniforms) => {
  const vertexShader = `
    varying vec2 tex;
    varying vec3 world, n;
    void main() {
      tex = uv;
      n = normalize(mat3(modelMatrix)*normal);
      world = (modelMatrix*vec4(position,1.)).xyz;
      gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
    }`;
  const common = `
    uniform vec3 sun;
    uniform sampler2D land, lights, clouds;
    uniform float time, dim;
    varying vec3 world, n;
    varying vec2 tex;
    const vec3 ice = vec3(.18,.64,1.);
    const vec3 amber = vec3(1.,.7,.38);
  `;
  function shell(radius,fragment,options = {}) {
    const surface = new T.Mesh(
      new T.SphereGeometry(radius,192,128),
      new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:common+fragment,...options})
    );
    surface.rotation.y = -Math.PI/2;
    scene.add(surface);
    return surface;
  }
  const world = shell(1,`
    void main() {
      vec3 V = normalize(cameraPosition-world);
      vec3 N = normalize(n);
      float light = dot(N,sun);
      float direct = smoothstep(-.14,.88,light);
      float twilight = smoothstep(-.31,.14,light);
      float horizon = 1.-max(0.,dot(V,N));
      vec3 base = texture2D(land,tex).rgb;
      vec3 city = texture2D(lights,tex).rgb;
      float water = smoothstep(.017,.13,base.b-base.g);
      vec3 terrain = base*vec3(.86,.97,.88)+vec3(.014,.06,.035);
      vec3 sea = vec3(.009,.04,.106)+base.b*vec3(.025,.19,.49);
      vec3 albedo = mix(terrain,sea,water);
      float cloudShadow = texture2D(clouds,tex+vec2(.002-.001*time,.002)).r;
      vec3 color = albedo*(.16+.24*twilight+.83*direct)*(1.-.46*cloudShadow);
      float spec = pow(max(0.,dot(N,normalize(sun+V))),56.);
      color += mix(amber,vec3(.94,.97,1.),direct)*spec*water*.84*twilight;
      color += city.r*vec3(1.61,1.14,.61)*(1.-smoothstep(-.14,.36,light));
      color += vec3(.004,.016,.035)+ice*pow(horizon,3.)*(.17+.55*twilight);
      color += vec3(.53,.89,1.)*pow(horizon,13.)*(.16+.6*twilight);
      gl_FragColor = vec4(color*(1.-dim*.29),1.);
    }`);
  const weather = shell(1.004,`
    void main() {
      float light = dot(normalize(n),sun);
      float amount = texture2D(clouds,tex).r;
      vec3 color = vec3(.053,.091,.142)+smoothstep(-.23,.75,light)*vec3(.98,.97,.95);
      float rim = 1.-max(0.,dot(normalize(cameraPosition-world),normalize(n)));
      color += ice*pow(rim,4.)*.32;
      gl_FragColor = vec4(color*(1.-.3*dim),amount*.87);
    }`,{transparent:true,depthWrite:false});
  weather.renderOrder = 1;

  // Back faces only. The planet occludes the centre, leaving a scattering rim.
  const atmosphere = shell(1.10,`
    void main() {
      vec3 N = normalize(n);
      vec3 V = normalize(cameraPosition-world);
      float grazing = dot(N,V);
      float height = 1.10*sqrt(max(0.,1.-grazing*grazing))-1.;
      float strength = .26 + .74*smoothstep(-.64,.78,dot(N,sun));
      vec3 color = mix(vec3(.036,.37,1.),vec3(.36,.98,.94),exp(-max(0.,height)*90.));
      gl_FragColor = vec4(color,strength*exp(-max(0.,height)*44.));
    }`,{transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending});
  atmosphere.renderOrder = 2;
  return time=>{
    world.rotation.y = -Math.PI/2+time*.048;
    weather.rotation.y = world.rotation.y+time*.0063;
  };
};

window.buildSpace = (T, scene, uniforms) => {
  function layer(fragmentShader,foreground) {
    const mesh = new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      uniforms, depthWrite:false, depthTest:false, transparent:foreground,
      ...(foreground ? {blending:T.AdditiveBlending} : {}),
      vertexShader: `varying vec2 screen;
        void main(){screen=position.xy;gl_Position=vec4(position.xy,.999,1.);}`,
      fragmentShader: `
        varying vec2 screen;
        uniform vec2 viewport, sunPosition;
        uniform float time, sunrise, dim;
        `+fragmentShader
    }));
    mesh.frustumCulled=false;
    mesh.renderOrder = foreground ? 5 : -1;
    scene.add(mesh);
  }
  layer(`
    float hash(vec2 p) {
      vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }
    float stars(vec2 p, float size) {
      vec2 grid = floor(p / size);
      float a = hash(grid);
      vec2 delta = mod(p,size)-size*(.15+.7*vec2(hash(grid+2.),hash(grid-9.)));
      return smoothstep(.74,1.,a)*(.8+.2*sin(time*1.2+a*215.))
        * exp(-dot(delta,delta)*(2.7-2.*a));
    }
    void main() {
      vec2 p = screen*viewport*.5;
      vec2 sky = p+vec2(-14.,6.)*(time+4.*smoothstep(.5,4.8,time));
      vec3 color = vec3(.003,.009,.025) + vec3(.004,.042,.059)*exp(-dot(screen,screen));
      color += vec3(.72,.84,1.)*(stars(sky,17.)*.68+stars(sky*1.5,18.)*.39);
      gl_FragColor = vec4(color,1.);
    }`,false);
  layer(`
    void main() {
      vec2 p = (screen-sunPosition)*viewport/(2.*min(viewport.y,viewport.x));
      float d = length(p);
      float angle = atan(p.y,p.x);
      float rays = .72+.12*sin(angle*13.)+.09*cos(angle*27.)+.07*cos(angle*43.);
      vec3 warm = vec3(1.,.72,.4);
      vec3 halo = vec3(.1,.47,.77)*exp(-d*4.5)*.57;
      halo += warm*(rays*exp(-d*7.)+.86*exp(-d*23.)+1.8*exp(-d*95.));
      halo += vec3(.83,.91,1.)*exp(-abs(p.y)*440.-abs(p.x)*4.)*.57;
      gl_FragColor = vec4(halo,sunrise);
    }`,true);
};
