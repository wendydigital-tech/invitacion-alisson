// Música de fondo: empieza al tocar el libro, se repite y no muestra ningún reproductor.
{
  const btn = document.getElementById('music-btn');
  const au = new Audio('cancion-completa.mp3');
  au.loop = true; au.preload = 'auto';
  const brillo = new Audio('brillo.mp3'); brillo.preload = 'auto';
  let volver = false;
  const pinta = () => { const p = !au.paused; btn.classList.toggle('is-playing', p); btn.setAttribute('aria-pressed', p); btn.setAttribute('aria-label', p ? 'Pausar música' : 'Reproducir música'); };
  au.addEventListener('play', pinta); au.addEventListener('pause', pinta);
  const play = () => au.play().catch(pinta);
  btn.addEventListener('click', () => { au.paused ? play() : au.pause(); });
  document.addEventListener('story:opening', () => { brillo.play().catch(() => {}); play(); }, { once: true });
  document.addEventListener('story:open', () => { btn.hidden = false; }, { once: true });
  // Se calla si la persona cambia de app o bloquea el celular, y sigue al volver
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { brillo.pause(); volver = !au.paused; au.pause(); } else if (volver) play();
  });
}
// Confirmación: el enlace de WhatsApp lleva el nombre escrito
{
  const a = document.getElementById('rsvp-link'), n = document.getElementById('rsvp-name');
  const set = () => { const r = n.value.trim(); a.href = 'https://wa.me/51971859485?text=' + encodeURIComponent(`¡Hola! 🍎✨ ${r ? `Soy ${r} y con` : 'Con'} mucha alegría confirmo mi asistencia al primer añito de Alisson el domingo 3 de enero a las 3:00 p.m. en Mundo Mágico Apatar, Cerro de Pasco. 👑`); };
  n.addEventListener('input', set); set();
  document.getElementById('rsvp-form').addEventListener('submit', e => { e.preventDefault(); a.click(); });
}
