/** Applies a saved theme before first paint so the page never flashes. */
export const themeInit = `try{var d=document.documentElement,t=localStorage.getItem('theme');if(t==='dark'||t==='light')d.dataset.theme=t;d.dataset.js=''}catch(e){document.documentElement.dataset.js=''}`;

/** Wires the theme button. The only script the page runs. */
export const themeToggle = `(function(){var b=document.getElementById('theme-toggle');if(!b)return;var d=document.documentElement,q=window.matchMedia('(prefers-color-scheme: dark)');function cur(){return d.dataset.theme||(q.matches?'dark':'light')}b.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}})})();`;
