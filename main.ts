import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as f}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,G,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v&&v.e;
const n=x=>Number.isFinite(x)?x:U;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(src){const ts=[...src.matchAll(TOK)];let i=0;RF=[];
const o=v=>ts[i]?.[5]===v;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const r=l=>{let a=l<4?r(l+1):u();while(LV[l].includes(ts[i]?.[5])){const p=ts[i++][5];a=['b',p,a,l<4?r(l+1):u()]}return a};
const m=()=>{const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);const n=q===undefined?['r',p[0],p[1]]:['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RF.push(n);return n}
if(t[4]){const w=t[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(r(0));while(o(',')){i++;a.push(r(0))}}i++;return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['w',w]}
const z=r(0);i++;return z};
const u=()=>{let a=o('-')||o('+')?['n',ts[i++][5],u()]:m();while(o('%')){i++;a=['p',a]}return a};
return r(0)}
const Q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=Q.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(e(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)};
const B=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const s=v.toUpperCase();return s=='TRUE'?true:s=='FALSE'?false:V};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a=a??(typeof b=='number'?0:typeof b=='string'?'':false);b=b??(typeof a=='number'?0:typeof a=='string'?'':false);const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return(a>b)-(a<b)}return(a>b)-(a<b)};
const h=v=>e(v)?v:Math.trunc(v);
let S,RF;
const g=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(x.b)return C;if(x.val!==undefined)return x.val;x.b=1;x.val??=E(x.ast)??0;x.b=0;return x.val};
const rect=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const nums=a=>{const o=[];for(const x of a){const q=rect(x);for(const v of q?all(q):[N(E(x))]){if(e(v))return v;if(typeof v=='number')o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||k(x)!==k(v))continue;const p=ord(x,v);if(t===0?p===0:t===1?p<=0:p>=0){if(t===0)return j;f=j}else if(t!==0)break}return f};
const w=x=>h(N(E(x)));
const d=(a,l)=>{const t=T(E(a[0]));if(e(t))return t;const n=a.length===2?w(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const t=(a,k)=>{const n=w(a[0]);if(e(n))return n;if(n<61||n>2958465)return U;const s=new Date((n-25569)*864e5);return[s.getUTCFullYear(),s.getUTCMonth()+1,s.getUTCDate()][k]};
const X=(a,h)=>{const x=nums(a);if(e(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const F={
SUM:a=>{const x=nums(a);if(e(x))return x;let s=0;for(const v of x)s+=v;return n(s)},
AVERAGE:a=>{const x=nums(a);if(e(x))return x;if(!x.length)return D;let s=0;for(const v of x)s+=v;return n(s/x.length)},
MIN:a=>X(a,0),MAX:a=>X(a,1),
COUNT:a=>{let n=0;const c=v=>{if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++};for(const x of a){const q=rect(x);if(q){for(const v of all(q))if(typeof v=='number')n++}else c(E(x))}return n},
IF:a=>{const c=B(E(a[0]));if(e(c))return c;return c?E(a[1]):a.length===3?E(a[2]):false},
VLOOKUP:a=>{const v=E(a[0]);if(e(v))return v;if(v===null)return A;const q=rect(a[1])||V;if(e(q))return q;const c=w(a[2]);if(e(c))return c;const p=a.length===4?B(E(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=L(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rect(a[0])||V;if(e(q))return q;let r=w(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=w(a[2]);if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=E(a[0]);if(e(v))return v;if(v===null)return A;const q=rect(a[1])||V;if(e(q))return q;let t=1;if(a.length===3){t=w(a[2]);if(e(t))return t;t=Math.sign(t)}const k=L(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[E(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>d(a,1),RIGHT:a=>d(a,0),
LEN:a=>{const t=T(E(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=a.map(w);for(const v of p)if(e(v))return v;if(p[0]<1900||p[0]>9999)return U;const s=p[0]*12+(p[1]-1),y=Math.floor(s/12),t=new Date(0);t.setUTCFullYear(y,s-y*12,1);const n=t.getTime()/864e5+25569+(p[2]-1);return n!==n||n<61||n>2958465?U:n},
YEAR:a=>t(a,0),MONTH:a=>t(a,1),DAY:a=>t(a,2)};
const bin=(o,a,b)=>{if(o=='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}if("=<><><=>=".includes(o)){if(e(a))return a;if(e(b))return b;const r=ord(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(o==='+')return n(x+y);if(o==='-')return n(x-y);if(o==='*')return n(x*y);if(o==='/')return y===0?D:n(x/y);if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return p!==p?U:n(p)};
function E(n){if(!n)return V;const[k,a,b,c]=n;if(k=='l')return a;if(k=='r')return g(a,b);if(k=='g')return V;if(k=='w')return G;if(k=='n'){const v=E(b);if(a==='+')return v;const x=N(v);return e(x)?x:-x||0}if(k=='p'){const x=N(E(a));return e(x)?x:x/100}if(k=='f'){const f=F[a];return typeof f=='function'?f(b):G}return bin(a,E(b),E(c))}
function W(text){S=new Map();const L=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t');const c=ref.charCodeAt(0)-64,r=+ref.slice(1);const x={c,r,ref};if(s[0]=='='){x.ast=P(s.slice(1));if(RF.some(n=>n[0]=='g'&&x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4]))x.val=C;L.push(x)}else x.v=s[0]==="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;S.set(r*32+c,x)}
const fmt=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return L.map(x=>`${x.ref}\t${fmt(g(x.c,x.r))}\n`).join('')}
for(const id of b(I)){a(O+'/'+id,{recursive:true});f(O+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')))}
