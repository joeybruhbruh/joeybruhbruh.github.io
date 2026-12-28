// Generate solid glyphs from the font outlines. Reuse geometry across slots.
window.makeOrbitTitle = (T, scene) => {
  const geometries = new Map();
  function glyph(char) {
    const [width, commands] = window.orbitGlyphs[char];
    if (!geometries.has(char)) {
      const path = new T.ShapePath();
      const ops = {M:'moveTo', L:'lineTo', Q:'quadraticCurveTo', C:'bezierCurveTo'};
      for (const [op, ...args] of commands) path[ops[op]](...args);
      const geometry = new T.ExtrudeGeometry(path.toShapes(false), {
        depth: 174, bevelThickness: 20, bevelSize: 18, bevelSegments: 3, curveSegments: 10,
      });
      geometry.translate(-width/2, -350, -87);
      geometries.set(char,geometry);
    }
    return geometries.get(char);
  }

  const uniforms = {sweep:{value:0}, slice:{value:0}, tint:{value:0}};
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec3 n;
      varying float height, screenX, face;
      void main() {
        n = normalMatrix * normal;
        face = normal.z;
        height = position.y / 700. + .5;
        vec4 projected = projectionMatrix * modelViewMatrix * vec4(position,1.);
        screenX = projected.x/projected.w;
        gl_Position = projected;
      }`,
    fragmentShader: `
      varying vec3 n;
      varying float height, screenX, face;
      uniform float sweep, slice, tint;
      void main() {
        float band = mod(floor(gl_FragCoord.y/4.), 9.);
        if (slice == 1. && band > 2. || slice == 2. && band <= 2.) discard;
        vec3 normal = normalize(n);
        float edge = dot(normal,normalize(vec3(-.5,.82,.43)));
        vec3 side = mix(vec3(.002,.032,.029),vec3(.34,.59,.54),edge*.47+.24);
        side += pow(max(0.,edge),6.)*1.24;
        vec3 silver = mix(vec3(.52,.64,.63),vec3(1.,.99,.90),smoothstep(.36,1.,height));
        silver += .35*(1.-smoothstep(0.,.46,height));
        silver *= .63+.37*max(0.,normal.z);
        side += vec3(.22,.24,.29)*exp(-8.*abs(height-.7));
        vec3 color = mix(side,silver,smoothstep(.83,.98,face));
        float gleam = exp(-abs(screenX-sweep-.08*height)*11.);
        color += vec3(1.,.94,.75)*gleam*.65;
        gl_FragColor = vec4(mix(color,vec3(.24,1.,.8),tint),1.);
      }`
  });
  const sliced = material.clone();
  sliced.uniforms.slice.value = 1;
  sliced.uniforms.tint.value = .84;
  const rest = material.clone();
  const letters = [];
  let cursor = 0;
  for (const char of 'LẬP TRÌNH MẠNG') {
    if (char === ' ') { cursor += 370; continue; }
    const width = window.orbitGlyphs[char][0];
    const changes = char === 'T' || char === 'R';
    const mesh = new T.Mesh(glyph(char), changes ? rest : material);
    scene.add(mesh);
    const ghost = changes ? new T.Mesh(mesh.geometry,sliced) : null;
    if (ghost) scene.add(ghost);
    letters.push({mesh, ghost, char, x:cursor+width/2, width});
    cursor += width+56;
  }
  const total = cursor-56;
  const draw = (time,width,height,distance,focal,ease,{text,glitch}) => {
    const unfold = ease(3.08,5.39,time);
    const approach = ease(2.65,4.84,time);
    const size = Math.min(width*.90,height*1.85)*2.94/focal/total;
    const bank = (.36+.76*ease(2.96,3.55,time))*(1-unfold);
    const near = .32+2.62*ease(3.27,5.47,time);
    const start = (.76-1.77*approach)*(1-unfold)-unfold*size*total/2;
    const phase = Math.floor((time-6.03)*25);
    const offset = glitch ? (phase%2 ? -1 : 1) * size * (phase%3 ? 124 : 238) : 0;
    rest.uniforms.slice.value = glitch ? 2 : 0;
    rest.uniforms.sweep.value = uniforms.sweep.value = -1.35 + ease(4.85,5.91,time)*2.7;
    letters.forEach(({mesh, ghost, char, x, width:w},i) => {
      // Fly past the nearest bevels, looking down the length of the title.
      // As the dolly retreats, the far letters turn toward the lens.
      const along = x*size;
      const depth = near + Math.sin(bank)*along;
      mesh.visible = time>2.64;
      if (ghost) ghost.visible = glitch;
      if (!mesh.visible) return;
      mesh.rotation.set(.035-.085*(1-unfold),bank,0,'YXZ');
      mesh.scale.setScalar(size);
      const exit = ease(7.43+i*.005,7.84+i*.005,time);
      mesh.position.set(
        start + Math.cos(bank)*along,
        -.02*(1-unfold)+exit*height*depth*.36/focal,
        distance-depth
      );
      if (ghost) {
        const displayed = text[char==='T' ? 0 : 1];
        mesh.geometry = ghost.geometry = glyph(displayed);
        mesh.scale.x *= w / window.orbitGlyphs[displayed][0];
        const shift = char==='T' ? offset : -offset;
        mesh.position.x += shift*.24;
        mesh.position.y += shift*.44;
        mesh.rotation.y += shift/size*.0014;
        if (glitch) {
          ghost.position.copy(mesh.position);
          ghost.position.x -= shift*1.15;
          ghost.rotation.copy(mesh.rotation);
          ghost.scale.copy(mesh.scale);
        }
      }
    });
  };
  draw.dispose = () => geometries.forEach(geometry=>geometry.dispose());
  return draw;
};
