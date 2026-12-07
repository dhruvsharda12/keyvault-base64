'use strict';
const $=id=>document.getElementById(id);
const input=$('source'),out=$('result'),status=$('status');
const normalize=s=>s.trim().replace(/\\n/g,'\n').replace(/\r\n?/g,'\n');
const encode=s=>{const bytes=new TextEncoder().encode(s);let binary='';for(const b of bytes)binary+=String.fromCharCode(b);return btoa(binary)};
const decode=s=>new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s.trim().replace(/\s+/g,'')),c=>c.charCodeAt(0)));
const pem=s=>/^-----BEGIN ((?:[A-Z0-9]+ )*PRIVATE KEY)-----\n[A-Za-z0-9+/=\n]+\n-----END \1-----$/.test(s);
function counts(){$('inputCount').textContent=input.value.length+' characters';$('outputCount').textContent=out.value.length+' characters';$('copy').disabled=!out.value}
function run(fn){try{if(!input.value.trim())throw new Error('Paste a value first.');out.value=fn(input.value);counts()}catch(e){out.value='';counts();status.textContent='Error: '+e.message}}
$('encode').onclick=()=>run(s=>{const n=normalize(s);status.textContent=pem(n)?'Converted. PEM formatting looks consistent (not cryptographically validated).':'Converted as text. Warning: PEM structure not recognized.';return encode(n)});
$('decode').onclick=()=>run(s=>{const n=decode(s);status.textContent='Decoded successfully. '+(pem(n)?'PEM formatting looks consistent.':'PEM structure not recognized.');return n});
$('sample').onclick=()=>{input.value='-----BEGIN PRIVATE KEY-----\\nREVNTyBPTkxZ\\n-----END PRIVATE KEY-----';out.value='';counts();status.textContent='Dummy example loaded; not a real key.'};
$('clear').onclick=()=>{input.value='';out.value='';counts();status.textContent='Fields cleared. Clipboard is unchanged.';input.focus()};
input.addEventListener('input',()=>{out.value='';counts();status.textContent='Input changed. Ready to convert.'});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value);status.textContent='Copied. Clear your clipboard after using the value.'}catch{out.focus();out.select();status.textContent='Clipboard permission unavailable. Press Ctrl+C or Command+C.'}};
window.addEventListener('pagehide',()=>{input.value='';out.value=''});
counts();