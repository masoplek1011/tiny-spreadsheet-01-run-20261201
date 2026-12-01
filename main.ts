import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[e0,e1,e2,e3,e4,e5,e6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const E=v=>v&&v[0]=='#';function th(e){throw e}
const NT=/^\s*(\d+)\s*(%?)\s*$/;
function N(v){if(typeof v=='number'||v===null)return v||0;E(v)&&th(v);if(typeof v=='boolean')return+v;let m=NT.exec(v)||th(e1);return+m[1]/(m[2]?100:1)}
function T(v){return E(v)?th(v):typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15))}
function Bo(v){E(v)&&th(v);if(typeof v=='string')return{TRUE:true,FALSE:false}[v]??th(e1);return!!v}
function rk(v){return typeof v=='number'?0:typeof v=='string'?1:3}
const z=(v,t)=>v==null?[0,'',,false][t]:v;
function ord(a,b){a=z(a,rk(b));b=z(b,rk(a));let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
const TR=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){let o=[],m;TR.lastIndex=0;while(s[TR.lastIndex]){m=TR.exec(s)||th(0);o.push((m[1]&&['l',+m[1]])||(m[2]&&['l',m[2].slice(1,-1)])||(m[3]&&['r',m[3].replaceAll('$','')])||(m[4]&&['w',m[4]])||['o',m[5]])}return o}
let K,J,RL,cells;
const isO=v=>K[J]&&K[J][0]=='o'&&K[J][1]==v;
function P(l){let g=()=>l>4?pct():P(l+1),a=g();while(l<5&&K[J]&&K[J][0]=='o'&&'<=><>=|&|+-|*/|^'.split('|')[l].includes(K[J][1]))a=[K[J++][1],a,g()];return a}
function pct(){let a=un();for(;isO('%');a=['/',a,['l',100]])J++;return a}
function un(){return isO('-')?['-',['l',0],(J++,un())]:isO('+')?(J++,un()):prim()}
function prim(){let t=K[J++]||th(0);
if(t[0]=='l')return t;
if(t[0]=='r'){let p=t[1].split(':'),a=p[0],b=p[1]||p[0],A=a.charCodeAt(0)-64,B=b.charCodeAt(0)-64,u=+a.slice(1),v=+b.slice(1);if(A>B)[A,B]=[B,A];if(u>v)[u,v]=[v,u];let n=['g',A,u,B,v,p[1]?0:1];RL.push(n);return n}
if(t[0]=='w'){if(isO('(')){J++;let A=[];if(!isO(')'))do{A.push(P(0))}while(isO(',')&&J++);isO(')')||th(0);J++;return['f',t[1],A]}return{TRUE:['l',true],FALSE:['l',false]}[t[1]]||['#',t[1]]}
if(t[1]=='('){let e=P(0);isO(')')||th(0);J++;return e}
throw 0}
function cv(c,r){let x=cells[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.o)return e6;if(x.v!==undefined)return x.v;try{x.v=ev(x.a)??0}catch(e){E(e)||th(e);x.v=e}return x.v}
function ev(n){if(!n)th(e1);let k=n[0];if(k=='l')return n[1];if(k=='g')return n[5]?cv(n[1],n[2]):th(e1);k=='#'&&th(e3);if(k=='f')return(F[n[1]]||th(e3))(n[2],n[1]);return bn(k,ev(n[1]),ev(n[2]))}
const IA=(A,i)=>N(ev(A[i]))|0;
function cellsOf(q,c){let o=[];for(let r=q[2];r<=q[4];r++)for(let x=q[1];x<=(c||q[3]);x++)o.push(cv(x,r));return o}
function nums(A){let o=[];for(let a of A){if(a[0]=='g'){for(let v of cellsOf(a)){E(v)&&th(v);typeof v=='number'&&o.push(v)}}else o.push(N(ev(a)))}return o}
function lk(v,L,t){let r=rk(v),j=-1,k=-1;for(let x of L){k++;if(rk(x)-r||E(x))continue;let o=ord(x,v);if(t==0){if(o==0)return k}else if(o<=0)j=k;else break}return j}
function agg(A,n){let x=nums(A),s=0;for(let v of x)s+=v;if(n=='SUM')return s;if(n=='AVERAGE')return x.length?s/x.length:e0;return x.length?Math[n=='MIN'?'min':'max'](...x):0}
function side(A,l){let t=T(ev(A[0]));let n=A.length>1?IA(A,1):1;return l?t.slice(0,n):t.slice(-n)}
function part(A,k){let n=N(ev(A[0]))|0;(n<61||n>2958465)&&th(e5);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={SUM:agg,AVERAGE:agg,MIN:agg,MAX:agg,
COUNT:A=>{let c=0;for(let a of A){if(a[0]=='g'){for(let v of cellsOf(a))typeof v=='number'&&c++}else{let v=ev(a);c+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v)}}return c},
IF:A=>Bo(ev(A[0]))?ev(A[1]):A.length>2?ev(A[2]):false,
VLOOKUP:A=>{let v=ev(A[0]);E(v)&&th(v);v===null&&th(e4);let q=A[1];let col=IA(A,2);let ap=A.length>3?Bo(ev(A[3])):true;col<1&&th(e1);col>q[3]-q[1]+1&&th(e2);let k=lk(v,cellsOf(q,q[1]),ap?1:0);k<0&&th(e4);return cv(q[1]+col-1,q[2]+k)},
INDEX:A=>{let q=A[0];let row=IA(A,1),col=1;if(A.length>2)col=IA(A,2);(row<1||col<1)&&th(e1);(row>q[4]-q[2]+1||col>q[3]-q[1]+1)&&th(e2);return cv(q[1]+col-1,q[2]+row-1)},
MATCH:A=>{let v=ev(A[0]);E(v)&&th(v);v===null&&th(e4);let q=A[1];let t=A.length>2?IA(A,2):1;let k=lk(v,cellsOf(q),t);k<0&&th(e4);return k+1},
CONCAT:A=>{let s='';for(let a of A){for(let v of a[0]=='g'?cellsOf(a):[ev(a)])s+=T(v)}return s},
LEFT:A=>side(A,1),
RIGHT:A=>side(A,0),
LEN:A=>T(ev(A[0])).length,
DATE:A=>{let y=IA(A,0),m=IA(A,1),d=IA(A,2);(y<1900||y>9999)&&th(e5);return Date.UTC(y,m-1,d)/864e5+25569},
YEAR:A=>part(A,0),
MONTH:A=>part(A,1),
DAY:A=>part(A,2)};
function bn(op,a,b){if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0])){E(a)&&th(a);E(b)&&th(b);let o=ord(a,b);return{'=':!o,'<>':!!o,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}let x=N(a),y=N(b);if(op=='/')return y==0?th(e0):x/y;if(op=='^'){x==0&&y==0&&th(e5);let p=x**y;p!=p&&th(e5);return p}return op=='+'?x+y:op=='-'?x-y:x*y}
for(let id of fs.readdirSync(I)){
let a=I+'/'+id,b=O+'/'+id,txt=fs.readFileSync(a+'/workbook.txt','utf8');
cells=[];let F=[];
for(let line of txt.split('\n'))if(line){let[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),g=ct[0]=='=';
let x={f:g,c,r,ref};if(g){K=tok(ct.slice(1));J=0;RL=[];x.a=P(0);J<K.length&&th(0);x.q=RL;F.push(x)}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^\d+(\.\d+)?$/.test(ct)?+ct:ct;cells[r*32+c]=x}
for(let x of F){x.d=new Set();for(let n of x.q)for(let g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])x.d.add(g)}
for(let x of F){let q=[...x.d],s=new Set(q);while(q.length){let y=q.pop();if(y==x){x.o=1;break}for(let z of y.d)s.has(z)||(s.add(z),q.push(z))}}
let out='';for(let x of F){let v=cv(x.c,x.r);out+=x.ref+'\t'+(E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n'}
fs.mkdirSync(b,{recursive:true});fs.writeFileSync(b+'/values.txt',out)}
