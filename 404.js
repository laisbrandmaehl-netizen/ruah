/* Seitenlogik: Sprache, Offline-Text, "Zurück". Die Illustration liegt in 404-elihu.js. */
(function () {
  'use strict'
  const $ = (id) => document.getElementById(id)
  const de = (navigator.language || 'de').toLowerCase().startsWith('de')
  const offline = document.body.hasAttribute('data-offline') || !navigator.onLine
  function write(title, h1, p, home, back, label) {
    document.title = title
    $('title').textContent = h1
    $('text').textContent = p
    $('home').textContent = home
    $('back').textContent = back
    $('elihu-404').setAttribute('aria-label', label)
  }
  if (!de) {
    document.documentElement.lang = 'en'
    write('404 – Page not found', 'This page isn’t here', 'It may have moved, or the link isn’t quite right.', 'Go to home page', 'Back', 'The number 404. Elihu, a small bird, sits inside the zero.')
  }
  if (offline) {
    write('Offline – Ruah', de ? 'Keine Verbindung' : 'No connection', de ? 'Sobald du wieder online bist, geht es weiter.' : 'Once you’re back online, you can carry on.',
      de ? 'Neu laden' : 'Try again', de ? 'Zurück' : 'Back', de ? 'Die Zahl 404. Elihu sitzt genervt mit dem Handy auf der rechten Vier.' : 'The number 404. Elihu sits on the right four with a phone, unimpressed.')
    $('home').addEventListener('click', (e) => { e.preventDefault(); location.reload() })
  }
  $('back').addEventListener('click', () => { if (history.length > 1) history.back(); else location.href = '/' })
})()
