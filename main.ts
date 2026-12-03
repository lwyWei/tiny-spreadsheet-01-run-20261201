import{mkdirSync as M,readdirSync as Q,readFileSync as R,writeFileSync as S}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D0,V0,R0,N0,A0,U0,C0]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e!==undefined,L=Math.floor,CL=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const N=v=>typeof v=='number',H=v=>typeof v=='string',Z=v=>typeof v=='boolean';
const X=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*((\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function PS(s){
const t=[],R=[];let a=0;T.lastIndex=0;s=s.trim();
while(a<s.length){T.lastIndex=a;const m=T.exec(s);if(!m)throw 0;a=T.lastIndex;
t.push(m[2]!==undefined?['n',+m[2]]:m[4]!==undefined?['s',m[4].slice(1,-1).replaceAll('""','"')]:m[6]!==undefined?['r',m[6].replaceAll('$','')]:m[8]!==undefined?['w',m[8].toUpperCase()]:['o',m[9]]);}
let i=0;const op=v=>t[i]?.[1]==v&&t[i][0]=='o';
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='n'||x[0]=='s'){R.push(x[1]);return;}
if(x[0]=='r'){const p=x[1].split(':'),A=CL(p[0]),B=p[1]?CL(p[1]):A;R.push(p[1]?['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]]);return;}
if(x[0]=='w'){if(op('(')){i++;let n=0;if(!op(')'))do{ex();n++;}while(op(',')&&i++);if(!op(')'))throw 0;i++;R.push(['f',x[1],n]);return;}if(x[1]=='TRUE'||x[1]=='FALSE'){R.push(x[1]=='TRUE');return;}R.push(N0);return;}
if(x[1]=='('){ex();if(!op(')'))throw 0;i++;return;}throw 0;};
const un=()=>{if(op('-')||op('+')){const o=t[i++][1];un();R.push(['u',o]);}else pr();};
const pc=()=>{un();while(op('%')){i++;R.push(['p']);}};
const ex=(p=0)=>{pc();while(P[t[i]?.[1]]>p){const o=t[i++][1];ex(P[o]);R.push(['b',o]);}};
ex();if(i<t.length)throw 0;return R;}
function WB(s){
const C=new Map(),O=[];
for(const l of s.split('\n')){if(!l)continue;const[f,v]=l.split('\t'),A=CL(f),x=A;if(v[0]=='='){x.a=PS(v.slice(1));O.push(f);}else x.v=v[0]=="'"?v.slice(1):{'TRUE':true,'FALSE':false}[v]??(/^-?\d+\.?\d*$/.test(v)?+v:v);C.set(A[1]*32+A[0],x);}
const F=[...C.values()].filter(x=>x.a);
const DP=new Map();
for(const f of F){const o=new Set();for(const n of f.a){if(n[0]=='r'){const y=C.get(n[2]*32+n[1]);y&&y.a&&o.add(y);}else if(n[0]=='g')for(const y of F)y[0]>=n[1]&&y[0]<=n[3]&&y[1]>=n[2]&&y[1]<=n[4]&&o.add(y);}DP.set(f,[...o]);}
const CI=new Set();
for(const f of F){const seen=new Set([f]),st=[...DP.get(f)];while(st.length){const x=st.pop();if(x===f){CI.add(f);break;}seen.has(x)||(seen.add(x),st.push(...DP.get(x)));}}
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(CI.has(x))return C0;if(x.v===undefined&&(x.v=EV(x.a))===null)x.v=0;return x.v;};
const VL=v=>Array.isArray(v)?v[0]=='r'?G(v[1],v[2]):V0:v;
const TN=v=>{if(N(v))return v;if(v===null)return 0;if(e(v))return v;if(Z(v))return+v;const m=X.exec(v);return m?+m[1]/(m[4]?100:1):V0;};
const TT=v=>{if(H(v))return v;if(v===null)return'';if(e(v))return v;if(Z(v))return v?'TRUE':'FALSE';return''+(v===0?0:+v.toPrecision(15));};
const TB=v=>{if(Z(v))return v;if(e(v))return v;if(v===null)return false;if(N(v))return v!==0;return{'TRUE':true,'FALSE':false}[v.toUpperCase()]??V0;};
const RK=v=>N(v)?0:H(v)?1:2;
const OR=(a,b)=>{a??=N(b)?0:H(b)?'':false;b??=N(a)?0:H(a)?'':false;const x=RK(a),y=RK(b);if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return x!=y?x-y:a<b?-1:a>b?1:0;};
const RC=n=>Array.isArray(n)?n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null:null;
const CO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const NS=a=>{const o=[];for(const x of a){const q=RC(x);if(q){for(const v of CO(q)){if(e(v))return v;N(v)&&o.push(v);}}else{const v=TN(x);if(e(v))return v;o.push(v);}}return o;};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||RK(x)!=RK(v))continue;const o=OR(x,v);if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const WH=v=>e(v)?v:Math.trunc(v);
const CT=(a,l,h)=>a.length>=l&&a.length<=h;
const FN=x=>Number.isFinite(x)?x:U0;
const AD=x=>x.reduce((s,y)=>s+y,0);
const AG=f=>a=>{const x=NS(a);return e(x)?x:f(x);};
const EX=h=>a=>{const x=NS(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const IA=(a,i)=>WH(TN(VL(a[i])));
const CV=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];};
const SD=l=>a=>{if(!CT(a,1,2))return V0;const t=TT(VL(a[0]));if(e(t))return t;const n=a.length==2?IA(a,1):1;if(e(n))return n;return n<0?V0:l?t.slice(0,n):n?t.slice(-n):'';};
const PT=k=>a=>{if(!CT(a,1,1))return V0;let n=TN(VL(a[0]));if(e(n))return n;n=L(n);return n<61||n>2958465?U0:CV(n-25569)[k];};
const U={SUM:AG(x=>FN(AD(x))),AVERAGE:AG(x=>x.length?FN(AD(x)/x.length):D0),MIN:EX(0),MAX:EX(1),COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CO(q))if(N(v))n++;continue;}if(N(x)||Z(x)||(H(x)&&X.test(x)))n++;}return n;},IF:a=>{if(!CT(a,2,3))return V0;let c;return e(c=TB(VL(a[0])))?c:c?VL(a[1]):a.length==3?VL(a[2]):false;},VLOOKUP:a=>{if(!CT(a,3,4))return V0;const v=VL(a[0]);if(e(v))return v;if(v===null)return A0;const q=RC(a[1]);if(!q)return V0;const c=IA(a,2);if(e(c))return c;const p=TB(VL(a[3]??true));if(e(p))return p;if(c<1)return V0;if(c>q[3]-q[1]+1)return R0;const k=LK(v,CO(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A0:G(q[1]+c-1,q[2]+k);},INDEX:a=>{if(!CT(a,2,3))return V0;const q=RC(a[0]);if(!q)return V0;let r=IA(a,1);if(e(r))return r;let c=1;if(a.length==3){c=IA(a,2);if(e(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R0;return G(q[1]+c-1,q[2]+r-1);},MATCH:a=>{if(!CT(a,2,3))return V0;const v=VL(a[0]);if(e(v))return v;if(v===null)return A0;const q=RC(a[1]);if(!q)return V0;let t=a.length==3?IA(a,2):1;if(e(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return A0;const k=LK(v,CO(q),t);return k<0?A0:k+1;},CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[x]){const t=TT(v);if(e(t))return t;s+=t;}}return s;},LEFT:SD(1),RIGHT:SD(0),LEN:a=>{if(!CT(a,1,1))return V0;const t=TT(VL(a[0]));return t.length??t;},DATE:a=>{if(!CT(a,3,3))return V0;const p=[0,1,2].map(i=>IA(a,i));for(const v of p)if(e(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U0;const s=Date.UTC(y+400,m-1,d)/864e5-120528;return s>=61&&s<=2958465?s:U0;},YEAR:PT(0),MONTH:PT(1),DAY:PT(2)};
function EV(r){const s=[];let x;for(const n of r){if(!Array.isArray(n))s.push(n);else if(n[0]=='r'||n[0]=='g')s.push(n);else if(n[0]=='u'){const v=VL(s.pop());s.push(n[1]=='+'?v:(x=TN(v),e(x)?x:-x||0));}else if(n[0]=='p')s.push((x=TN(VL(s.pop())),e(x)?x:x/100));else if(n[0]=='f'){const a=n[2]?s.splice(-n[2]):[],f=U[n[1]];s.push(f?f(a):N0);}else{const b=VL(s.pop()),a=VL(s.pop());s.push(BN(n[1],a,b));}}return VL(s[0]);}
function BN(op,a,b){if(op=='&'){const s=TT(a),t=TT(b);return e(s)?s:e(t)?t:s+t;}if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(e(a))return a;if(e(b))return b;const o=OR(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=TN(a),y=TN(b);if(e(x))return x;if(e(y))return y;if(op!='^')return op=='/'&&y===0?D0:FN(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:x/y);if(x===0)return y===0?U0:y<0?D0:0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:FN(p);}
const FM=v=>e(v)?v.e:Z(v)?v?'TRUE':'FALSE':H(v)?JSON.stringify(v):v===null?'0':v+'';
return O.map(f=>f+'\t'+FM(G(CL(f)[0],+f.slice(1)))+'\n').join('');}
for(const id of Q(I)){M(O+'/'+id,{recursive:true});S(O+'/'+id+'/values.txt',WB(R(I+'/'+id+'/workbook.txt','utf8')));}
