// 학원 안내의 이어지는 장면. u 하나로 전부 그린다(되돌리면 되감긴다). 모든 그림을 WebGL 한 장에 바로 그린다.
// 0 닫힌 문에 불이 켜짐 → 유리 속으로 → 2 빛이 네 계단으로 오름 → 4.3 아침 책상 → 6.2 해가 지고 화면 불빛이 3층 창이 됨 → 8.9 창 속으로 → 10.3 같은 문이 열림
window.Trip=(()=>{
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lin=(u,a,b)=>cl((u-a)/(b-a)),ez=(u,a,b)=>{const t=lin(u,a,b);return t*t*(3-2*t)},io=(u,a,b)=>{const t=lin(u,a,b);return t*t*t*(t*(t*6-15)+10)},out=(u,a,b)=>1-(1-lin(u,a,b))**3,inn=(u,a,b)=>lin(u,a,b)**2.4,mix=(a,b,t)=>a+(b-a)*t;
const END=11.9,WARM=[250/255,238/255,222/255],DIM={w:[1920,1032],p:[900,1948]},POS=/*POS*/{"w":{"pill1":[[0.79657,0.23648],[0.79577,0.21762],[0.79334,0.19933],[0.78934,0.18208],[0.78389,0.16632],[0.77713,0.15243],[0.76923,0.14076],[0.7604,0.13161],[0.75087,0.12517],[0.74088,0.12161],[0.73068,0.12097],[0.73063,0.12098],[0.72047,0.12328],[0.71061,0.12843],[0.70128,0.13629],[0.6927,0.14666],[0.68508,0.15926],[0.67859,0.17379],[0.67337,0.18989],[0.66956,0.20718],[0.66723,0.22523],[0.66644,0.24363],[0.66607,0.77027],[0.66683,0.78859],[0.66913,0.80659],[0.6729,0.82383],[0.67808,0.8399],[0.68453,0.85443],[0.69211,0.86705],[0.70064,0.87746],[0.70993,0.88539],[0.71975,0.89063],[0.72986,0.89304],[0.72992,0.89305],[0.74009,0.89254],[0.75005,0.88912],[0.75957,0.88285],[0.76839,0.87386],[0.77629,0.86237],[0.78307,0.84865],[0.78854,0.83304],[0.79256,0.81594],[0.79503,0.79777],[0.79588,0.77901]],"pill2":[[0.7422,0.25677],[0.74178,0.24414],[0.74029,0.23183],[0.73777,0.22014],[0.73427,0.20935],[0.72989,0.19976],[0.72474,0.19158],[0.71894,0.18503],[0.71264,0.18027],[0.706,0.17741],[0.69917,0.17653],[0.69914,0.17653],[0.69231,0.17764],[0.68564,0.18072],[0.67929,0.18567],[0.67343,0.19238],[0.6682,0.20068],[0.66372,0.21036],[0.6601,0.22117],[0.65743,0.23285],[0.65577,0.24512],[0.65516,0.25767],[0.65299,0.61321],[0.65344,0.62541],[0.65492,0.63731],[0.65741,0.64864],[0.66083,0.65912],[0.66511,0.66848],[0.67014,0.67652],[0.67579,0.68302],[0.68194,0.68783],[0.68843,0.69084],[0.69511,0.69196],[0.69514,0.69196],[0.70184,0.69117],[0.7084,0.68849],[0.71465,0.68397],[0.72045,0.67771],[0.72565,0.66989],[0.73012,0.66067],[0.73375,0.65029],[0.73644,0.639],[0.73813,0.62708],[0.73878,0.61482]],"open":[[0.60609,0.07109],[0.79939,0.06612],[0.79025,0.84758],[0.6029,0.84057]],"leaf":[[[0.6073,0.0823],[0.79347,0.07769],[0.78478,0.83449],[0.60417,0.82792]],[[0.60695,0.08437],[0.79326,0.0777],[0.78458,0.83448],[0.60385,0.82497]],[[0.60683,0.08641],[0.79305,0.0777],[0.78438,0.83447],[0.60376,0.82205]],[[0.60693,0.08842],[0.79284,0.07771],[0.78417,0.83446],[0.60387,0.81919]],[[0.60725,0.09039],[0.79263,0.07773],[0.78397,0.83444],[0.6042,0.81638]],[[0.60778,0.09232],[0.79242,0.07774],[0.78376,0.83442],[0.60474,0.81363]],[[0.60851,0.09421],[0.7922,0.07776],[0.78356,0.83439],[0.60547,0.81093]],[[0.60945,0.09606],[0.79199,0.07778],[0.78335,0.83436],[0.6064,0.80829]],[[0.61058,0.09786],[0.79178,0.0778],[0.78315,0.83433],[0.60752,0.8057]],[[0.61191,0.09962],[0.79157,0.07783],[0.78294,0.83429],[0.60883,0.80318]],[[0.61343,0.10134],[0.79136,0.07786],[0.78274,0.83426],[0.61032,0.80072]],[[0.61512,0.10302],[0.79114,0.07788],[0.78253,0.83421],[0.61199,0.79833]],[[0.617,0.10465],[0.79094,0.07792],[0.78233,0.83417],[0.61383,0.796]]],"tab":[[0.40026,0.34244],[0.77945,0.34244],[0.7924,0.73365],[0.39564,0.73365]],"tel":[[0.84336,0.34913],[0.94867,0.34913],[0.96867,0.72557],[0.85867,0.72557]],"win":[[0.52076,0.6136],[0.59032,0.66038],[0.58983,0.67916],[0.52065,0.63196]]},"p":{"pill1":[[0.65665,0.29876],[0.65509,0.2889],[0.65024,0.27929],[0.64221,0.27018],[0.63121,0.2618],[0.6175,0.25435],[0.60145,0.24803],[0.58344,0.24299],[0.56395,0.23936],[0.54346,0.23723],[0.52249,0.23664],[0.52237,0.23664],[0.50144,0.2376],[0.48106,0.24009],[0.46175,0.24405],[0.44398,0.24935],[0.42818,0.25588],[0.41472,0.26347],[0.40393,0.27192],[0.39607,0.28103],[0.39131,0.29058],[0.38976,0.30034],[0.39182,0.57508],[0.39348,0.58446],[0.39828,0.59363],[0.40609,0.60237],[0.41673,0.61045],[0.42994,0.6177],[0.44541,0.62394],[0.46275,0.62901],[0.48157,0.63279],[0.5014,0.63519],[0.52176,0.63614],[0.52188,0.63614],[0.54229,0.63562],[0.56224,0.63363],[0.58125,0.63023],[0.59885,0.62548],[0.61459,0.61951],[0.62808,0.61244],[0.63898,0.60447],[0.647,0.59577],[0.65195,0.58657],[0.65368,0.57709]],"pill2":[[0.62897,0.31828],[0.62785,0.31093],[0.62431,0.30375],[0.61841,0.29691],[0.61031,0.29057],[0.6002,0.2849],[0.58831,0.28004],[0.57495,0.27611],[0.56043,0.27321],[0.54512,0.27141],[0.5294,0.27076],[0.52931,0.27076],[0.51357,0.27129],[0.4982,0.27297],[0.4836,0.27577],[0.47011,0.27962],[0.4581,0.28442],[0.44784,0.29005],[0.43961,0.29637],[0.4336,0.30322],[0.42996,0.31043],[0.42878,0.31781],[0.43039,0.52532],[0.43166,0.53237],[0.43531,0.53921],[0.44125,0.54569],[0.44933,0.55164],[0.45934,0.55693],[0.47103,0.56142],[0.48411,0.565],[0.49826,0.56759],[0.51313,0.56914],[0.52836,0.56959],[0.52844,0.56959],[0.54366,0.56895],[0.5585,0.56724],[0.57259,0.56448],[0.58561,0.56076],[0.59723,0.55616],[0.60718,0.55079],[0.61521,0.54479],[0.62112,0.53828],[0.62477,0.53145],[0.62607,0.52444]],"open":[[0.30723,0.20601],[0.75364,0.20868],[0.74142,0.65447],[0.31665,0.65824]],"leaf":[[[0.31265,0.2127],[0.74271,0.21517],[0.73136,0.64727],[0.32152,0.65081]],[[0.31265,0.21391],[0.74224,0.21517],[0.73092,0.64728],[0.32146,0.64908]],[[0.31317,0.2151],[0.74177,0.21517],[0.73047,0.64728],[0.3219,0.64738]],[[0.31421,0.21628],[0.7413,0.21517],[0.73002,0.64728],[0.32284,0.64569]],[[0.31574,0.21745],[0.74083,0.21517],[0.72957,0.64727],[0.32425,0.64403]],[[0.31777,0.21859],[0.74036,0.21518],[0.72912,0.64727],[0.32613,0.64239]],[[0.32028,0.21972],[0.73989,0.21518],[0.72867,0.64726],[0.32846,0.64077]],[[0.32325,0.22083],[0.73941,0.21519],[0.72823,0.64725],[0.33125,0.63918]],[[0.32667,0.22192],[0.73894,0.21519],[0.72778,0.64724],[0.33447,0.63762]],[[0.33053,0.22299],[0.73847,0.2152],[0.72733,0.64723],[0.33811,0.63609]],[[0.33482,0.22404],[0.73801,0.21521],[0.72689,0.64722],[0.34216,0.63459]],[[0.33952,0.22506],[0.73754,0.21522],[0.72645,0.6472],[0.34661,0.63311]],[[0.34463,0.22607],[0.73708,0.21523],[0.72601,0.64719],[0.35145,0.63168]]],"tab":[[0.18454,0.3765],[0.81546,0.3765],[0.83,0.53336],[0.17,0.53336]],"tel":[[0.22639,0.5803],[0.51263,0.5803],[0.51356,0.8457],[0.20626,0.8457]],"win":[[0.40135,0.49231],[0.54962,0.51341],[0.54933,0.52251],[0.40192,0.50131]]}}/*END*/;
let cv,g,vid,vw=0,vh=0,dpr=1,q=1,k='',nar=false,ST,TX={},WAIT={},P={},buf,vidT=-1,gen=0;
// ---------- 셰이더
const HD='precision highp float;uniform vec2 v;uniform float pr;',GR='float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',DI='(hh(gl_FragCoord.xy+.5)-.5)*.0062';
const VS=HD+'attribute vec2 a;uniform vec2 Q[4];varying vec2 p;void main(){p=mix(mix(Q[0],Q[1],a.x),mix(Q[3],Q[2],a.x),a.y);gl_Position=vec4(p.x/v.x*2.-1.,1.-p.y/v.y*2.,0.,1.);}';
const FS={
 // 그림: R=화면에서의 자리, m=왼쪽부터 드러나는 띠
 img:HD+GR+`varying vec2 p;uniform sampler2D t;uniform vec4 R;uniform float al;uniform vec2 m;void main(){vec3 c=texture2D(t,(p-R.xy)/R.zw).rgb+${DI};float a=al*(m.y>m.x?clamp((p.x-m.x)/(m.y-m.x),0.,1.):1.);gl_FragColor=vec4(c*a,a);}`,
 fill:HD+GR+`varying vec2 p;uniform vec4 c;void main(){gl_FragColor=vec4((c.rgb+${DI})*c.a,c.a);}`,
 // 네모 그림을 네 점에 맞춰 원근으로 세운다. 가장자리는 부드럽게
 warp:'#extension GL_OES_standard_derivatives:enable\n'+HD+`varying vec2 p;uniform sampler2D t,t2;uniform mat3 H;uniform float k,al,soft;vec3 s(sampler2D x,vec2 u,vec2 d){return (texture2D(x,u+d).rgb+texture2D(x,u-d).rgb+texture2D(x,u+vec2(d.x,-d.y)).rgb+texture2D(x,u-vec2(d.x,-d.y)).rgb)*.25;}
void main(){vec3 h=H*vec3(p,1.);vec2 u=h.xy/h.z,w=max(fwidth(u),vec2(1e-5));vec2 e=clamp(min(u,1.-u)/w+.5,0.,1.);float a=al*e.x*e.y;if(a<=0.)discard;u=clamp(u,0.,1.);vec3 c=s(t,u,w*soft);if(k>0.)c=mix(c,s(t2,u,w*soft),k);gl_FragColor=vec4(c*a,a);}`,
 // 빛나는 네모: 안쪽은 꽉 찬 빛, 바깥은 번짐
 glow:HD+GR+`varying vec2 p;uniform vec2 q[4];uniform float al,r;uniform vec3 c;float cr(vec2 a,vec2 b){return a.x*b.y-a.y*b.x;}void main(){float d=1e9,s=1.;vec2 e,w;
#define E(i,j) e=q[j]-q[i];w=p-q[i];{vec2 b=w-e*clamp(dot(w,e)/max(dot(e,e),1e-4),0.,1.);d=min(d,dot(b,b));if(cr(e,w)<0.)s=-1.;}
E(0,1) E(1,2) E(2,3) E(3,0)
d=sqrt(d)*-s;float i=clamp(.5-d*pr,0.,1.),o=r>0.?.75/(1.+exp(max(d,0.)/(r*.3)))*(1.-i):0.;float a=(i+o)*al;gl_FragColor=vec4((c*i+vec3(1.,.769,.51)*o)*al,a);}`,
 // 빛 계단: 렌더에서 잰 빛의 세기(L)와 벽의 결(N)
 steps:HD+GR+`varying vec2 p;uniform float sc,warm,day;uniform vec4 X;uniform vec4 T;uniform sampler2D L,N;
float sg(vec2 a,vec2 b){vec2 w=p-a,d=b-a;return length(w-d*clamp(dot(w,d)/max(dot(d,d),1e-4),0.,1.));}vec3 lt(float d){return texture2D(L,vec2(sqrt(min(d/sc,430.)/430.)*.996+.002,.5)).rgb;}
void main(){vec2 s=p/v;float top=p.x<X.y?T.x:p.x<X.z?T.y:p.x<X.w?T.z:T.w;float inp=clamp((p.y-top)*pr+.5,0.,1.);float tex=texture2D(N,p/v.y*.8).r-.5;vec3 wall=vec3(0.);
if(inp<1.){float dt=min(min(sg(vec2(-400.,T.x),vec2(X.y,T.x)),sg(vec2(X.y,T.y),vec2(X.z,T.y))),min(sg(vec2(X.z,T.z),vec2(X.w,T.z)),sg(vec2(X.w,T.w),vec2(v.x+400.,T.w)))),dr=min(sg(vec2(X.y,T.x),vec2(X.y,T.y)),min(sg(vec2(X.z,T.y),vec2(X.z,T.z)),sg(vec2(X.w,T.z),vec2(X.w,T.w))));
vec3 a=lt(dt),b=lt(dr);wall=vec3(.1412,.1549,.1725)*(1.-.52*smoothstep(.45,1.,s.x))*(1.+tex*.16)+(max(a,b)+min(a,b)*.12)*(1.+tex*.05);wall=mix(wall,vec3(.9804,.9333,.8706),warm);}
float fx=s.x<.3?mix(.76,1.,s.x/.3):s.x<.8?mix(1.,.44,(s.x-.3)/.5):mix(.44,.24,(s.x-.8)/.2);vec3 pan=vec3(.0667,.0784,.0961)*fx*mix(1.12,.62,smoothstep(.4,1.,s.y))*(1.+tex*.1);
float al=mix(1.-day,1.,inp);gl_FragColor=vec4((mix(wall,pan,inp)+${DI})*al,al);}`};
const LD=[0,3,6,10,15,22,30,40,52,66,82,100,120,145,175,210,250,300,360,430],LC=[[196,183,168],[188,176,161],[186,174,159],[184,171,156],[173,160,144],[156,142,124],[133,119,101],[107,95,81],[85,76,65],[72,65,57],[60,55,50],[51,48,45],[45,43,42],[40,39.5,40],[37,37.5,39],[36,37.5,39.5],[35.5,37.3,39.7],[35.2,37.2,39.9],[35,37,40],[35,37,40]];
function prog(n){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS[n]]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(n,g.getShaderInfoLog(o));g.attachShader(p,o)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);const U={};for(let i=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i--;){const a=g.getActiveUniform(p,i).name;U[a.replace('[0]','')]=g.getUniformLocation(p,a)}return{p,U}}
function tex(src,w,h,rep){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);const c=rep?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,c);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,c);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
 if(src)w?g.texImage2D(g.TEXTURE_2D,0,g.RGB,w,h,0,g.RGB,g.UNSIGNED_BYTE,src):g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,src);return t}
function setup(){g.getExtension('OES_standard_derivatives');g.pixelStorei(g.UNPACK_ALIGNMENT,1);TX={};WAIT={};vidT=-1;for(const n in FS)P[n]=prog(n);buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);
 // 빛의 세기 표
 const A=new Uint8Array(512*3);for(let i=0;i<512;i++){const d=(i/511)**2*430;let j=0;while(j<18&&d>LD[j+1])j++;const f=cl((d-LD[j])/(LD[j+1]-LD[j]));for(let c=0;c<3;c++)A[i*3+c]=Math.max(0,Math.round(mix(LC[j][c],LC[j+1][c],f)-LC[19][c]))}TX.L=tex(A,512,1);
 // 이어 붙여도 티 나지 않는 벽의 결
 const S=128,B=new Uint8Array(S*S*3),r=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},ns=(x,y,c)=>{const X=x*c/S,Y=y*c/S,i=Math.floor(X),j=Math.floor(Y),f=X-i,e=Y-j,u=f*f*(3-2*f),w=e*e*(3-2*e),h=(a,b)=>r((a%c)+(b%c)*57+c*131);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),w)};for(let y=0;y<S;y++)for(let x=0;x<S;x++){const n=ns(x,y,5)*.6+ns(x,y,16)*.4;B.fill(Math.round(n*255),(y*S+x)*3,(y*S+x)*3+3)}TX.N=tex(B,S,S,true)}
let use='';const go=n=>{const o=P[n];if(use!==n){use=n;g.useProgram(o.p);g.uniform2f(o.U.v,vw,vh);o.U.pr&&g.uniform1f(o.U.pr,dpr*q)}return o.U},quad=(U,p)=>{g.uniform2fv(U.Q,p.flat());g.drawArrays(g.TRIANGLE_STRIP,0,4)},bind=(i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)},FULL=()=>[[0,0],[vw,0],[vw,vh],[0,vh]];
// ---------- 그림 올리기: 풀어 두는 일은 뒤에서 하고, 한 화면에 하나씩만 올린다
const frame=()=>new Promise(r=>requestAnimationFrame(r));
function load(n){const id=k+n,G=gen;return WAIT[id]||(WAIT[id]=(async()=>{const url=n+'_'+k+'.webp';let b;try{const f=await fetch(url);if(!f.ok)throw 0;b=await createImageBitmap(await f.blob())}catch(e){b=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=url})}if(!g){TX[id]=b;return}await frame();if(G!==gen)return;TX[id]=tex(b);b.close&&b.close()})())}
const im=n=>TX[k+n];
// ---------- 화면에 그림 채우기. (fx,fy)=그림 안의 초점, z=확대, m=초점을 화면 가운데로 옮기는 정도
function view(fit,z=1,fx=.5,fy=.5,m=0){const[W,H]=DIM[k],s=Math.max(vw/W,vh/H),ox=(vw-W*s)*fit[0],oy=(vh-H*s)*fit[1],px=ox+fx*W*s,py=oy+fy*H*s,cx=mix(px,vw/2,m),cy=mix(py,vh/2,m),S=s*z;return{x:cx-fx*W*S,y:cy-fy*H*S,w:W*S,h:H*S}}
const at=(V,p)=>[V.x+p[0]*V.w,V.y+p[1]*V.h];
const put=(n,V,a=1,o={})=>{const t=im(n);if(!t||a<=.002)return;const U=go('img');bind(0,t);g.uniform1i(U.t,0);g.uniform4f(U.R,V.x,V.y,V.w,V.h);g.uniform1f(U.al,Math.min(1,a));o.m?g.uniform2f(U.m,...o.m):g.uniform2f(U.m,0,0);
 const x0=Math.max(0,V.x),y0=Math.max(0,V.y),x1=Math.min(vw,V.x+V.w),y1=Math.min(vh,V.y+V.h);quad(U,o.q||[[x0,y0],[x1,y0],[x1,y1],[x0,y1]])};
const fill=(c,a)=>{if(a<=.002)return;const U=go('fill');g.uniform4f(U.c,...c,a);quad(U,FULL())};
function glow(q4,a,r=0,c=WARM){if(a<=.002)return;const U=go('glow'),R=r*2.2+2,X=q4.map(p=>p[0]),Y=q4.map(p=>p[1]),x0=Math.min(...X)-R,x1=Math.max(...X)+R,y0=Math.min(...Y)-R,y1=Math.max(...Y)+R;g.uniform2fv(U.q,q4.flat());g.uniform1f(U.al,a);g.uniform1f(U.r,r);g.uniform3f(U.c,...c);quad(U,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]])}
function homo(q){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1,a=(dx3*dy2-dx2*dy3)/d,b=(dx1*dy3-dx3*dy1)/d;return[x1-x0+a*x1,x3-x0+b*x3,x0,y1-y0+a*y1,y3-y0+b*y3,y0,a,b,1]}
const inv=m=>{const[a,b,c,d,e,f,G,h,i]=m,A=e*i-f*h,B=f*G-d*i,C=d*h-e*G,D=1/(a*A+b*B+c*C);return[A*D,(c*h-b*i)*D,(b*f-c*e)*D,B*D,(a*i-c*G)*D,(c*d-a*f)*D,C*D,(b*G-a*h)*D,(a*e-b*d)*D]};
function warp(t,t2,k2,q4,soft=.0,a=1){const U=go('warp'),h=inv(homo(q4)),X=q4.map(p=>p[0]),Y=q4.map(p=>p[1]),x0=Math.min(...X)-1,x1=Math.max(...X)+1,y0=Math.min(...Y)-1,y1=Math.max(...Y)+1;bind(0,t);bind(1,t2||t);g.uniform1i(U.t,0);g.uniform1i(U.t2,1);g.uniformMatrix3fv(U.H,false,[h[0],h[3],h[6],h[1],h[4],h[7],h[2],h[5],h[8]]);g.uniform1f(U.k,k2);g.uniform1f(U.al,a);g.uniform1f(U.soft,soft);quad(U,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]])}
const FIT=()=>nar?{door:[.5,.42],desk:[.5,.5],city:[.5,.3],gate:[.5,.42]}:{door:[.78,.45],desk:[.92,.55],city:[.42,.5],gate:[.72,.5]};
const pill=(n,f)=>{const Q=POS[k][n],X=Q.map(p=>p[0]),Y=Q.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),V=view(f),pw=(x1-x0)*V.w,ph=(y1-y0)*V.h;return{c:[(x0+x1)/2,(y0+y1)/2],Z:Math.log(1.3*Math.max(vw/pw,vh/Math.max(1,ph-pw*.6)))}};
// ---------- 1 닫힌 문
function door(u,li){const f=FIT().door,o=pill('pill1',f),V=view(f,Math.exp(io(u,.75,1.75)*o.Z),...o.c,ez(u,.8,1.6)),w=ez(u,1.25,1.66)*li;if(w<1){if(li<1)put('off',V);put('on',V,li)}fill(WARM,w)}
// ---------- 5 열리는 문
function gate(u){const f=FIT().gate,p=pill('pill2',f),V=view(f,Math.exp((1-io(u,9.62,10.5))*p.Z),...p.c,1-ez(u,9.75,10.45)),w=1-ez(u,9.72,10.08);if(w>=1)return fill(WARM,1);
 const o=io(u,10.4,11.35),A=o*12;if(o<1)put('shut',V);
 if(o>.0005){put('open',V,o);
  if(o<.9995){const a=Math.floor(A),e=A-a,L=POS[k].leaf,Q=L[a].map((p,i)=>at(V,L[Math.min(12,a+1)][i].map((v,j)=>mix(p[j],v,e))));
   // 닫힌 문짝이 있던 자리에서만 안쪽 빛이 보인다. 문짝은 닫힌 때와 열린 때의 겉면을 섞어 원근에 맞춰 세운다
   put('void',V,Math.min(1,o*30),{q:L[0].map(p=>at(V,p))});if(im('la')&&im('lb'))warp(im('la'),im('lb'),o,Q);
   put('open',V,ez(o,.8,.985))}}
 fill(WARM,w)}
// ---------- 2 빛 계단
function stairs(u){const T=ST.y.map((y,i)=>y+(1-out(u,1.74+i*(nar?.23:.3),(nar?2.2:2.3)+i*(nar?.23:.3)))*(vh*1.12-y)+inn(u,4.12+i*.13,4.66+i*.13)*(vh*1.35-y)),U=go('steps');bind(0,TX.L);bind(1,TX.N);g.uniform1i(U.L,0);g.uniform1i(U.N,1);g.uniform1f(U.sc,nar?Math.min(vw/390,vh/844)*.56:vh/1032);g.uniform1f(U.warm,1-ez(u,1.8,2.7));g.uniform1f(U.day,ez(u,3.85,4.3));g.uniform4f(U.X,...ST.x.slice(0,4));g.uniform4f(U.T,...T);quad(U,FULL())}
// ---------- 3 책상
const deskV=u=>{const q=POS[k].tab,c=[(q[0][0]+q[1][0])/2,(q[0][1]+q[3][1])/2],e=1-out(u,4.05,5.5);return view(FIT().desk,1+.2*e,nar?.5:c[0],nar?c[1]+.05:c[1],0)};
const cityV=u=>{const w=POS[k].win,c=[(w[0][0]+w[1][0])/2,(w[0][1]+w[2][1])/2],V0=view(FIT().city),ww=(w[1][0]-w[0][0])*V0.w,hh=(w[3][1]-w[0][1])*V0.h,Z=1.35*Math.max(vw/ww,vh/hh*.22),e=io(u,8.82,9.66);return view(FIT().city,Math.exp(e*Math.log(Z))*(1+.10*(1-out(u,6.9,8.3))),c[0],c[1],ez(u,8.85,9.5))};
const live=()=>vid&&vid.readyState>1&&!vid.seeking,fresh=()=>live()&&vid.currentTime!==vidT;
function desk(u){const V=deskV(u),n=ez(u,6.12,6.7);put('day',V);
 // 태블릿에는 실제 강의 영상이 돌아간다. 새 장이 나왔을 때만 올린다
 if(n<1&&live()){if(fresh()){vidT=vid.currentTime;if(!TX.vid)TX.vid=tex();bind(0,TX.vid);try{g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,vid);TX.vidOk=1}catch(e){}}if(TX.vidOk)warp(TX.vid,null,0,POS[k].tab.map(p=>at(V,p)),.3)}
 if(n>0){fill([5/255,7/255,10/255],n*.96);glow(POS[k].tel.map(p=>at(V,p)),n*(1-ez(u,6.55,6.8)))}}
// ---------- 4 밤거리
function city(u){const V=cityV(u),w=ez(u,9.2,9.42);if(w>=1)return fill(WARM,1);const r=ez(u,7.6,8.25),l=ez(u,7.25,7.65);if(r<1){if(l<1)put('win',V);put('lamp',V,l);if(r>0){const x=mix(vw*1.12,at(V,POS[k].win[0])[0],r);put('road',V,1,{m:[x-vw*.07,x+vw*.05]})}}else put('road',V);
 const z=ez(u,9.0,9.32);if(z>0)lamp(POS[k].win.map(p=>at(V,p)),z);fill(WARM,w)}
const lamp=(Q,a)=>glow(Q,a,Math.min(56,Math.hypot(Q[1][0]-Q[0][0],Q[1][1]-Q[0][1])*.3));
function carry(u){const a=ez(u,6.2,6.6),b=1-ez(u,7.12,7.3);if(a<=0||b<=0)return;const e=io(u,6.62,7.16),A=POS[k].tab.map(p=>at(deskV(u),p)),B=POS[k].win.map(p=>at(cityV(u),p));lamp(A.map((p,i)=>[mix(p[0],B[i][0],e),mix(p[1],B[i][1],e)]),a*b)}
// ---------- 한 번에
function draw(u,li=1){if(!k)return;if(!g)return flat(u,li);use='';g.clearColor(.008,.008,.008,1);g.clear(g.COLOR_BUFFER_BIT);
 if(u<1.82)door(u,li);
 if(u>=3.85&&u<7.08)desk(u);
 if(u>=1.72&&u<5.1)stairs(u);
 if(u>=6.6&&u<9.66){const c=ez(u,6.66,7.08);if(c<1){put('win',cityV(u),c);glow(POS[k].win.map(p=>at(cityV(u),p)),c*(1-ez(u,7.08,7.16)),0,[.043,.051,.067])}else city(u)}
 carry(u);
 if(u>=9.62)gate(u);
}
// WebGL이 없는 기기: 장면마다 그림 한 장씩만 보여 준다
let c2;function flat(u,li){c2||=cv.getContext('2d');const n=u<1.7?'on':u<4?'':u<6.6?'day':u<9.4?'road':'open',i=n&&im(n);c2.setTransform(dpr,0,0,dpr,0,0);c2.fillStyle='#0c0f13';c2.fillRect(0,0,vw,vh);if(i){const f=FIT(),V=view(f[{on:'door',day:'desk',road:'city',open:'gate'}[n]]);c2.drawImage(i,V.x,V.y,V.w,V.h)}else if(n==''){c2.fillStyle='#ddcfba';ST.y.forEach((y,j)=>c2.fillRect(ST.x[j],y,ST.x[j+1]-ST.x[j],2))}}
const fitCv=()=>{cv.width=Math.round(vw*dpr*q);cv.height=Math.round(vh*dpr*q);g&&g.viewport(0,0,cv.width,cv.height)};
function size(st){const w=st.clientWidth,h=st.clientHeight;vw=w;vh=h;nar=w<900||w/h<1.08;dpr=Math.min(devicePixelRatio||1,nar?2:1.5);const nk=w/h<.95?'p':'w',ch=nk!==k;k=nk;fitCv();
 ST=nar?{x:[0,.25,.5,.75,1].map(v=>v*w),y:[.49,.427,.364,.301].map(v=>v*h)}:{x:[0,.266,.518,.7705,1].map(v=>v*w),y:[.685,.557,.429,.301].map(v=>v*h)};
 if(nar&&h<620)ST.y=[.44,.39,.34,.29].map(v=>v*h);return ch}
// 느린 기기에서는 선명도를 한 단계씩 낮춰 움직임을 지킨다
function ease(){if(!g||dpr*q<=1.05)return false;q=Math.max(1/dpr,q*.78);fitCv();return true}
const sharp=()=>{q=Math.min(1,q/.78);if(q>.97)q=1;fitCv()};
function init(c,v,again){cv=c;vid=v;const o={alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'};g=c.getContext('webgl',o);if(!g)return;setup();c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',()=>{gen++;setup();again&&again()})}
const REST=['day','win','lamp','road','shut','open','void','la','lb'];
return{END,init,size,draw,ease,sharp,fresh,first:()=>Promise.all([load('off'),load('on')]),rest:()=>REST.reduce((p,n)=>p.then(()=>load(n)),Promise.resolve()),homo,ez,lin,
 get nar(){return nar},get ST(){return ST},get gl(){return g},get q(){return q},tab:u=>POS[k].tab.map(p=>at(deskV(u),p)),spot:(n,u)=>n=='win'?POS[k].win.map(p=>at(cityV(u),p)):null,desk:(u,p)=>at(deskV(u),p)};
})();
