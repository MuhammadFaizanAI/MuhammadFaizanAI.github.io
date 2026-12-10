const T={C:'c','C++':'cplusplus',JavaScript:'javascript',HTML5:'html5',CSS3:'css3',React:'react','Node.js':'nodejs',Express:'express',MongoDB:'mongodb',Tailwind:'tailwindcss',Figma:'figma',Git:'git',Postman:'postman',Linux:'linux','Arch Linux':'archlinux'};
document.getElementById('list').innerHTML=Object.entries(T).map(([n,i])=>`<li><img src="assets/icons/${i}.svg" alt="">${n}</li>`).join('');
const root=document.documentElement;
let saved;try{saved=localStorage.getItem('theme')}catch{}
root.dataset.theme=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
document.getElementById('theme').onclick=()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('theme',root.dataset.theme)}catch{}
};
