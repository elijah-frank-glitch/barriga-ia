// Se ejecuta antes de pintar: decide si la portada muestra la intro (una vez por sesión).
try {
  const d = document.documentElement
  if (location.pathname === '/' && !location.hash && !sessionStorage.getItem('ab:intro') && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.classList.add('intro-on')
  else d.classList.add('sin-intro')
} catch (e) { document.documentElement.classList.add('sin-intro') }
