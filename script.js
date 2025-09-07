// Nepelive — full-bleed autoplay video with best-effort smoothness
(function(){
  const video = document.getElementById('heroVideo');
  if(!video) return;

  // Prefer hardware decoding and higher frame pacing
  try { video.disablePictureInPicture = true; } catch(_){}
  try { video.playsInline = true; } catch(_){}

  const tryPlay = async () => {
    try {
      await video.play();
    } catch (e) {
      // Some browsers block autoplay; tap anywhere to start
      const kick = () => { video.play().catch(()=>{}); window.removeEventListener('pointerdown', kick); };
      window.addEventListener('pointerdown', kick, { once:true });
    }
  };

  // When ready, set playbackRate slightly > 1 if needed to feel snappier
  video.addEventListener('canplay', () => {
    // Slightly higher rate can compensate for source fps if desired.
    // video.playbackRate = 1.08;
  });

  // Ensure metadata is loaded and attempt play
  if(video.readyState >= 2){ tryPlay(); }
  else {
    video.addEventListener('loadeddata', tryPlay, { once:true });
  }
})();

