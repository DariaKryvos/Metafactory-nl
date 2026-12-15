// Inline script for <head> (app/layout.tsx): sets class="dark" on <html>
// before the page paints, so there is no flash of the wrong theme.
// Saved choice ('theme' in localStorage) wins; otherwise the OS setting.
// Kept out of theme-toggle.tsx because that is a client module, and a plain
// string exported from it can't be used in a server component.

export const THEME_STORAGE_KEY = 'theme'

export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`
