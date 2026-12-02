import{readdirSync as A,readFileSync as B,mkdirSync as C,writeFileSync as D}from'node:fs';import{join as E}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E1='#VALUE!',E2='#NUM!',E3='#N/A',E4='#REF!',E5='#DIV/0!',E6='#NAME?',E7='#CIRC!',X=v=>ss(v)&&v[0]==='#',nn=v=>typeof v=='number',ss=v=>typeof v=='string',bb=v=>typeof v=='boolean';
const N=v=>{if(nn(v))return v;if(v===null)return 0;if(X(v))return v;if(bb(v))return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:E1};
const T=v=>ss(v)?v:v===null?'':bb(v)?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const L=v=>bb(v)?v:X(v)?v:v===null?false:nn(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E1)(v.toUpperCase());
const K=v=>nn(v)?0:ss(v)?1:2;
const Q=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false}const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return +a<+b?-1:+a>+b?1:0};
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,P=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function G(s){const t=[],rf=[];let a=0;R.lastIndex=0;while(a<s.length){if(/^\s*$/.test(s.slice(a)))break;R.lastIndex=a;const m=R.exec(s);if(!m)break;a=R.lastIndex;if(m[1]!==undefined)t.push({t:'v',v:+m[1]});else if(m[2]!==undefined)t.push({t:'v',v:m[2].slice(1,-1).replaceAll('""','"')});else if(m[3]!==undefined)t.push({t:'r',v:m[3].replaceAll('$','')});else if(m[4]!==undefined)t.push({t:'w',v:m[4].toUpperCase()});else t.push({t:'o',v:m[5]})}
let i=0;const p=v=>t[i]?.t==='o'&&t[i].v===v,b=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i].v))a={k:'b',op:t[i++].v,a,b:n()};return a};
function c(){const x=t[i++];if(x.t==='v')return{k:'v',v:x.v};if(x.t==='r'){const[a,z]=x.v.split(':').map(P),q=z||a,c1=Math.min(a.c,q.c),r1=Math.min(a.r,q.r),c2=Math.max(a.c,q.c),r2=Math.max(a.r,q.r);rf.push({c1,r1,c2,r2});return z?{k:'q',c1,r1,c2,r2}:{k:'r',c:a.c,r:a.r}}if(x.t==='w'){if(p('(')){i++;const y=[];if(!p(')')){y.push(c2());while(p(',')){i++;y.push(c2())}}i++;return{k:'f',n:x.v,a:y}}return x.v==='TRUE'||x.v==='FALSE'?{k:'v',v:x.v==='TRUE'}:{k:'n',v:x.v}}if(x.v==='('){const y=c2();i++;return y}throw 0}
const u=()=>p('-')?(i++,{k:'u',op:'-',a:u()}):c(),o=()=>{let a=u();while(p('%')){i++;a={k:'p',a}}return a},w=b(o,['^']),m2=b(w,['*','/']),d=b(m2,['+','-']),h=b(d,['&']),c2=b(h,['=','<>','<','>','<=','>=']),out=c2();return[out,rf]}
const V=Date.UTC(1899,11,30);
function J(t){const a=new Map(),g=[];for(const l of t.split('\n')){if(!l)continue;const k=l.indexOf('\t'),s=l.slice(0,k),m=/^([A-Z])([1-9]\d{0,2})$/.exec(s),c=m[1].charCodeAt(0)-64,r=+m[2],u=l.slice(k+1),f=u[0]==='=',x={c,r,ref:s,f,val:null};if(f){const[ast,rf]=G(u.slice(1));x.ast=ast;x.rf=rf}else x.val=u[0]==="'"?u.slice(1):u==='TRUE'?true:u==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;a.set(r*32+c,x);if(f)g.push(x)}
const dp=new Map();for(const f of g){const o=new Set();for(const q of f.rf)for(const x of g)if(x.c>=q.c1&&x.c<=q.c2&&x.r>=q.r1&&x.r<=q.r2)o.add(x);dp.set(f,[...o])}
const cy=new Set();for(const f of g){const v=new Set(),st=[...dp.get(f)];while(st.length){const x=st.pop();if(x===f){cy.add(f);break}if(!v.has(x)){v.add(x);for(const y of dp.get(x))st.push(y)}}}
const cl=(c,r)=>{const x=a.get(r*32+c);if(!x)return null;if(!x.f)return x.val;if(cy.has(x))return E7;if(x.val===null)x.val=vv(x.ast)??0;return x.val};
const cs=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cl(c,r));return o};
const rt=x=>x.k==='q'?x:x.k==='r'?{c1:x.c,r1:x.r,c2:x.c,r2:x.r}:null;
const ns=s=>{const o=[];for(const x of s){const q=rt(x);if(q){for(const v of cs(q)){if(X(v))return v;if(nn(v))o.push(v)}}else{const v=N(vv(x));if(X(v))return v;o.push(v)}}return o};
const lk=(v,s,t)=>{let f=-1;for(let k=0;k<s.length;k++){const x=s[k];if(x===null||X(x)||K(x)!==K(v))continue;const o=Q(x,v);if(t===0){if(o===0)return k}else if(o<=0)f=k;else break}return f};
const wh=v=>{const x=N(v);return X(x)?x:Math.trunc(x)};
const fn=(n,s)=>{const z=s.length;switch(n){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{const x=ns(s);if(X(x))return x;if(n==='AVERAGE'&&!x.length)return E5;let v=n==='MIN'||n==='MAX'?x.length?x[0]:0:0;for(const y of x)n==='MIN'?y<v&&(v=y):n==='MAX'?y>v&&(v=y):v+=y;return n==='AVERAGE'?v/x.length:n==='SUM'?v:v}
case'COUNT':{let n=0;for(const x of s){const q=rt(x);if(q){for(const v of cs(q))if(nn(v))n++}else{const v=vv(x);if(nn(v)||bb(v)||(ss(v)&&!X(N(v))))n++}}return n}
case'IF':{const c=L(vv(s[0]));return X(c)?c:c?vv(s[1]):vv(s[2])}
case'VLOOKUP':{const v=vv(s[0]);if(X(v))return v;if(v===null)return E3;const q=rt(s[1]);if(!q)return E1;const c=wh(vv(s[2]));if(X(c))return c;const p=z===4?L(vv(s[3])):true;if(X(p))return p;if(c>q.c2-q.c1+1)return E4;const k=lk(v,cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?E3:cl(q.c1+c-1,q.r1+k)}
case'INDEX':{const q=rt(s[0]);if(!q)return E1;let r=wh(vv(s[1]));if(X(r))return r;let c=1;if(z===3){c=wh(vv(s[2]));if(X(c))return c}if(r<1||c<1)return E1;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E4;return cl(q.c1+c-1,q.r1+r-1)}
case'MATCH':{const v=vv(s[0]);if(X(v))return v;const q=rt(s[1]);if(!q)return E1;let t=1;if(z===3){t=wh(vv(s[2]));if(X(t))return t;t=t?1:0}const k=lk(v,cs(q),t);return k<0?E3:k+1}
case'CONCAT':{let o='';for(const x of s){const q=rt(x);for(const v of q?cs(q):[vv(x)]){const r=T(v);if(X(r))return r;o+=r}}return o}
case'LEFT':case'RIGHT':{const v=T(vv(s[0]));if(X(v))return v;let k=1;if(z===2){k=wh(vv(s[1]));if(X(k))return k}return n==='LEFT'?v.slice(0,k):k===0?'':v.slice(-k)}
case'LEN':{const v=T(vv(s[0]));return X(v)?v:v.length}
case'DATE':{const p=[];for(const x of s){const y=wh(vv(x));if(X(y))return y;p.push(y)}const[u,m,d]=p;if(u<1900)return E2;const y=u*12+m-1,q=Math.floor(y/12);return Math.round((Date.UTC(q,y-q*12,d)-V)/864e5)}
case'YEAR':case'MONTH':case'DAY':{const x=wh(vv(s[0]));if(X(x))return x;const o=Math.floor(x),d=new Date(V+o*864e5);return n==='YEAR'?d.getUTCFullYear():n==='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
}return E6};
const vv=n=>{switch(n.k){case'v':return n.v;case'r':return cl(n.c,n.r);case'q':return E1;case'n':return E6;case'u':{const x=N(vv(n.a));return X(x)?x:x===0?0:-x}case'p':{const x=N(vv(n.a));return X(x)?x:x/100}case'f':return fn(n.n,n.a);case'b':return bo(n.op,vv(n.a),vv(n.b))}};
function bo(op,a,b){if(op==='&'){const x=T(a);if(X(x))return x;const y=T(b);return X(y)?y:x+y}if('<=>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=Q(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;if(op==='+')return x+y;if(op==='-')return x-y;if(op==='*')return x*y;if(op==='/')return y===0?E5:x/y;if(x===0&&y===0)return E2;if(x===0&&y<0)return E5;const p=Math.pow(x,y);return isNaN(p)?E2:p}
return g.map(f=>[f.ref,cl(f.c,f.r)])}
const fm=v=>X(v)?v:bb(v)?(v?'TRUE':'FALSE'):ss(v)?JSON.stringify(v):v===null?'0':String(v||0);
for(const id of A(I).sort()){const s=J(B(E(I,id,'workbook.txt'),'utf8'));C(E(O,id),{recursive:true});D(E(O,id,'values.txt'),s.map(([r,v])=>r+'\t'+fm(v)+'\n').join(''))}
