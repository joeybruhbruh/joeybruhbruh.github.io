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
        vec3 back = mix(vec3(.22,.39,.47),vec3(.86,.97,1.),height);
        back += .18*exp(-10.*abs(height-.28));
        vec3 color = mix(side,face<0. ? back : silver,smoothstep(.83,.98,abs(face)));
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
  // One rigid body: only this group moves, so spacing and posture never change.
  const row = new T.Group();
  scene.add(row);
  let cursor = 0;
  for (const char of 'LẬP TRÌNH MẠNG') {
    if (char === ' ') { cursor += 370; continue; }
    const width = window.orbitGlyphs[char][0];
    const changes = char === 'T' || char === 'R';
    const mesh = new T.Mesh(glyph(char), changes ? rest : material);
    row.add(mesh);
    const ghost = changes ? new T.Mesh(mesh.geometry,sliced) : null;
    if (ghost) row.add(ghost);
    letters.push({mesh, ghost, char, x:cursor+width/2, width});
    cursor += width+56;
  }
  const total = cursor-56;
  for (const letter of letters) letter.x -= total/2;
  const viewAxis = new T.Vector3(0,0,1);
  const LAND = 6.94;
  const REST = 2.94; // Distance from the lens once the title has landed.
  const draw = (time,width,height,distance,focal,ease,{text,glitch,phase,sweep},earth) => {
    row.visible = time>2.6; // Still wholly behind Earth here.
    if (!row.visible) return;
    // Swing the straight row about Earth's vertical axis, from behind the right
    // limb, past the lens and round to the front. The orbit starts tilted, so
    // the row enters diagonally at the upper right. Tilt depends only on angle:
    // the same turn that brings the row to the front also levels it.
    const left = 1-Math.min(1,(time-2.84)/(LAND-2.84));
    const angle = 3.05*left**4;
    const tilt = .5*angle*angle/(angle*angle+.5);
    const orbit = 1.177;
    const size = Math.min(width*.90,height*1.85)*REST/focal/total;
    row.position.set(Math.sin(angle)*orbit,0,Math.cos(angle)*orbit).applyAxisAngle(viewAxis,tilt).add(earth);
    row.rotation.set(0,angle,tilt,'ZYX');
    row.scale.setScalar(size);
    const offset = glitch ? (phase%2 ? -1 : 1) * (phase%3 ? 124 : 238) : 0;
    rest.uniforms.slice.value = glitch ? 2 : 0;
    rest.uniforms.sweep.value = uniforms.sweep.value = -1.25 + sweep*2.5;
    letters.forEach(({mesh, ghost, char, x, width:w},i) => {
      const exit = ease(7.43+i*.005,7.84+i*.005,time);
      mesh.position.set(x,exit*height*REST*.36/focal/size,0);
      if (!ghost) return;
      const displayed = text[char==='T' ? 0 : 1];
      mesh.geometry = ghost.geometry = geometries.get(displayed);
      mesh.scale.x = w / window.orbitGlyphs[displayed][0];
      const shift = char==='T' ? offset : -offset;
      mesh.position.x += shift*.24;
      mesh.position.y += shift*.44;
      mesh.rotation.y = shift*.0014;
      ghost.visible = glitch;
      if (glitch) {
        ghost.position.copy(mesh.position);
        ghost.position.x -= shift*1.15;
        ghost.rotation.copy(mesh.rotation);
        ghost.scale.copy(mesh.scale);
      }
    });
  };
  // Upload all possible substitutions before the music starts. Compiling
  // shaders alone would still leave vertex uploads on the first glitch frame.
  draw.prepare = (renderer,camera) => {
    const warm = new T.Scene();
    for (const char of Object.keys(window.orbitGlyphs)) {
      const mesh = new T.Mesh(glyph(char),material);
      mesh.scale.setScalar(.0001);
      mesh.position.z = -2;
      warm.add(mesh);
    }
    renderer.render(warm,camera);
  };
  draw.dispose = () => geometries.forEach(geometry=>geometry.dispose());
  return draw;
};
