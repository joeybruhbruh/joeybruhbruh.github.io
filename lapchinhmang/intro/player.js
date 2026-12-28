(() => {
  // Quarter beats from the two-sixteenth pickup. Map score positions onto
  // the camera's existing keyframes so lighting, routes and type stay together.
  const BPM = 84;
  const LAND_BEAT = 24.5; // Final fff, 17.5 seconds into the recording.
  const EXIT_BEAT = LAND_BEAT + BPM/60; // Hold the pose for one second.
  const cues = [
    [0,0], [.5,.38], [2,1.31],          // sunrise
    [4.5,2.16], [6.5,2.65], [7,2.84],  // Hanoi, then the two bass attacks
    [8.5,3.25], [12.5,3.92],           // back of the title, then the flyby
    [LAND_BEAT,6.94], [EXIT_BEAT,7.43], [EXIT_BEAT+1,8.15],
  ];
  function sceneTime(beat) {
    for (let i=1; i<cues.length; i++) {
      const [end,to] = cues[i];
      if (beat > end) continue;
      const [start,from] = cues[i-1];
      return from+(to-from)*(beat-start)/(end-start);
    }
    return cues.at(-1)[1];
  }

  // Draw without replacement once per play. Absolute times keep the scramble
  // independent of the display refresh rate, including on slower phones.
  function scrambleTrack(start, end, from, to, count) {
    const pool = [...'DBKEFVSXZYUOQGNPL'];
    const picks = Array.from({length:count}, () =>
      pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return beat => beat<start ? from : beat>=end ? to :
      picks[Math.floor((beat-start)/(end-start)*count)];
  }
  function makeTitleTrack() {
    const left = scrambleTrack(22,LAND_BEAT-.125,'T','C',9);
    const right = scrambleTrack(22.125,LAND_BEAT,'R','H',11);
    return beat => ({
      text:left(beat)+right(beat),
      glitch:beat>=22 && beat<LAND_BEAT,
      phase:Math.floor((beat-22)*10),
      sweep:Math.max(0,Math.min(1,(beat-LAND_BEAT)/(EXIT_BEAT-LAND_BEAT))),
    });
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
    const titleAt = makeTitleTrack();
    const sound = root.querySelector('.intro-sound');
    const track = new Audio('intro/ident.mp3?v=84');
    track.preload = 'auto';
    track.volume = .72;
    let start, scene, frame, fallback = false, active = false;
    let position = 0, advancedAt = 0;
    // While audible, the media playhead is authoritative, even after frame
    // drops. On mute or playback failure continue from the last painted beat.
    function elapsed() {
      const now = performance.now();
      if (active) {
        if (track.currentTime > position) advancedAt = now;
        position = Math.max(position,track.currentTime);
        if (track.ended || now-advancedAt>1500) mute();
      } else {
        position = (now-start)/1000;
      }
      return position;
    }
    function mute() {
      start = performance.now()-position*1000;
      active = false;
      track.pause();
      sound.setAttribute('aria-pressed','false');
      sound.setAttribute('aria-label','Bật âm thanh');
    }
    function unmute() {
      sound.classList.remove('needs-gesture');
      advancedAt = performance.now();
      active = true;
      sound.setAttribute('aria-pressed','true');
      sound.setAttribute('aria-label','Tắt âm thanh');
      track.currentTime = position;
      track.play().catch(error=>{
        if (signal.aborted || !active || error.name==='AbortError') return;
        mute();
        // Some browsers require a click before audible playback is allowed.
        if (error.name==='NotAllowedError') sound.classList.add('needs-gesture');
      });
    }
    sound.addEventListener('click',()=>active ? mute() : unmute(),{signal});
    track.addEventListener('error',()=>{
      if (active) mute();
      sound.hidden = true;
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
      scene.draw(0,titleAt(0));
    } catch {
      fallback = true;
    }
    if (signal.aborted || root.inert) return;
    start = performance.now();
    root.classList.add('is-playing');
    if (!sound.hidden) unmute();
    let animations;
    function bindAnimations() {
      animations = root.querySelector('.intro-stage').getAnimations({subtree:true});
      for (const animation of animations) animation.pause();
    }
    bindAnimations();
    function draw() {
      const beat = elapsed()*BPM/60;
      const t = sceneTime(beat);
      const state = titleAt(beat);
      if (signal.aborted) return;
      if (!fallback) {
        try { scene.draw(t,state); }
        catch { fallback = true; }
      }
      if (fallback) {
        if (!root.classList.contains('is-flat')) {
          root.classList.add('is-flat');
          bindAnimations();
        }
        change.textContent = state.text;
        root.classList.toggle('is-glitch',state.glitch);
      }
      for (const animation of animations) animation.currentTime = t*1000;
      if (beat >= EXIT_BEAT && !root.inert) onExit();
      if (t<7.8) frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  };
})();
