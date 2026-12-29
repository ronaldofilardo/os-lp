export const THEME_STORAGE_KEY = 'omni-theme'

/**
 * Executado sincronamente no <head> antes do primeiro paint para evitar FOUC.
 * Aceita 'dark' ou 'light' salvos; na primeira visita (ou valor legado 'system')
 * consulta prefers-color-scheme do sistema operacional.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`
