(() => {
  // Draw without replacement once per play. Absolute times keep the scramble
  // independent of the display refresh rate, including on slower phones.
  function scrambleTrack(start, end, from, to, count) {
    const pool = [...'DBKEFVSXZYUOQGNPL'];
    const picks = Array.from({length:count}, () =>
      pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return t => t<start ? from : t>=end ? to :
      picks[Math.floor((t-start)/(end-start)*count)];
  }
  function makeScramble() {
    const left = scrambleTrack(6.03,6.82,'T','C',9);
    const right = scrambleTrack(6.09,6.94,'R','H',11);
    return t => ({text:left(t)+right(t),glitch:t>=6.03 && t<6.94});
  }

  let library;
  function loadScript(file) {
    return new Promise((resolve,reject)=>{
      const script = document.createElement('script');
      script.src = 'intro/'+file+'.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  function loadImage(file) {
    const image = new Image();
    image.src = window.orbitMaps[file];
    return image.decode().then(()=>image);
  }
  function loadAssets() {
    library ??= Promise.all(['three.min','maps','glyphs','earth','network','title','scene'].map(loadScript))
      .catch(error=>{ library=null; throw error; });
    return library.then(()=>Promise.all(['daymap','nightmap','clouds'].map(loadImage)));
  }

  window.playOrbit = async function(root, signal, onExit) {
    const canvas = root.querySelector('canvas');
    const change = root.querySelector('.intro-change');
    const scramble = makeScramble();
    const sound = root.querySelector('.intro-sound');
    const track = new Audio('intro/ident.mp3');
    track.preload = 'auto';
    track.volume = .72;
    let start, scene, frame, fallback = false, active = false;
    const elapsed = () => start == null ? 0 : (performance.now()-start)/1000;
    function mute() {
      active = false;
      track.pause();
      sound.setAttribute('aria-pressed','false');
      sound.setAttribute('aria-label','Bật âm thanh');
    }
    sound.addEventListener('click',()=>{
      if (active) return mute();
      active = true;
      sound.setAttribute('aria-pressed','true');
      sound.setAttribute('aria-label','Tắt âm thanh');
      track.currentTime = elapsed();
      track.play().catch(mute);
    },{signal});
    // Keep the rendered frame until the curtain has cleared the viewport.
    root.addEventListener('intro-skip',()=>{
      cancelAnimationFrame(frame);
      mute();
    },{signal});
    signal.addEventListener('abort',()=>{
      cancelAnimationFrame(frame);
      mute();
      scene?.dispose();
    },{once:true});
    canvas.addEventListener('webglcontextlost',()=>{
      fallback=true;
    },{signal});
    try {
      if (!window.WebGL2RenderingContext) throw new Error('Use 2D');
      const images = await Promise.race([
        loadAssets(),new Promise((_,reject)=>setTimeout(reject,2300)),
      ]);
      if (signal.aborted || root.inert) return;
      const T = window.Orbit3D;
      const textures = images.map(image=>{
        const texture = new T.Texture(image);
        texture.wrapS = T.RepeatWrapping;
        texture.needsUpdate = true;
        return texture;
      });
      scene = window.createOrbitScene(canvas,textures);
      scene.draw(0,scramble(0));
    } catch {
      fallback = true;
    }
    if (signal.aborted || root.inert) return;
    start = performance.now();
    root.classList.add('is-playing');
    function draw() {
      const t = elapsed();
      const state = scramble(t);
      if (t >= 7.43) onExit();
      if (signal.aborted) return;
      if (!fallback) {
        try { scene.draw(t,state); }
        catch { fallback = true; }
      }
      if (fallback) {
        root.classList.add('is-flat');
        change.textContent = state.text;
        root.classList.toggle('is-glitch',state.glitch);
      }
      if (t<7.8) frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  };
})();
