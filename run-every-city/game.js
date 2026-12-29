/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Eu=0,ac=1,Au=2;var ks=1,Cu=2,An=3,pi=0,Ut=1,mt=2,fi=0,Vs=1,Hs=2,oc=3,lc=4,Ru=5,zr=100,Iu=101,Pu=102,Lu=103,Du=104,Uu=200,Nu=201,Fu=202,Ou=203,Bu=204,zu=205,Gu=206,ku=207,Vu=208,Hu=209,Wu=210,Xu=211,ju=212,qu=213,Yu=214,wo=0,Eo=1,Ao=2,Ws=3,Co=4,Ro=5,Io=6,Po=7,Zu=0,Ju=1,Ku=2,Hn=0,$u=1,Qu=2,ed=3,td=4,nd=5,id=6,rd=7,Yl="attached",sd="detached",cc=300,Gr=301,Xi=302,Lo=303,Do=304,Xs=306,wn=1e3,ai=1001,wr=1002,En=1003,ad=1004;var js=1005;var Ot=1006,Uo=1007;var Wn=1008;var Gt=1009,hc=1010,uc=1011,kr=1012,No=1013,ji=1014,rn=1015,Cn=1016,Fo=1017,Oo=1018,Vr=1020,dc=35902,pc=35899,od=1021,ld=1022,kt=1023,qs=1026,Ys=1027,Bo=1028,zo=1029,cd=1030,fc=1031;var mc=1033,Go=33776,ko=33777,Vo=33778,Ho=33779,gc=35840,vc=35841,xc=35842,_c=35843,yc=36196,Mc=37492,bc=37496,Sc=37808,Tc=37809,wc=37810,Ec=37811,Ac=37812,Cc=37813,Rc=37814,Ic=37815,Pc=37816,Lc=37817,Dc=37818,Uc=37819,Nc=37820,Fc=37821,Oc=36492,Bc=36494,zc=36495,Gc=36283,kc=36284,Vc=36285,Hc=36286;var gs=2300,ka=2301,za=2302,Zl=2400,Jl=2401,Kl=2402;var hd=3201;var ud=0,dd=1,qi="",Je="srgb",Fi="srgb-linear",vs="linear",Ye="srgb";var Ni=7680;var pd=512,fd=513,md=514,Wc=515,gd=516,vd=517,xd=518,_d=519,$l=35044,Zs=35048;var Xc="300 es",zn=2e3,xs=2001;var Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,Sr=Math.PI/180,Er=180/Math.PI;function mi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Et[255&r]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[255&e]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[63&t|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[255&n]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Ne(r,e,t){return Math.max(e,Math.min(t,r))}function Ql(r,e){return(r%e+e)%e}function ps(r,e,t){return(1-t)*r+t*e}function br(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Rt={DEG2RAD:Sr,RAD2DEG:Er,generateUUID:mi,clamp:Ne,euclideanModulo:Ql,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ps,damp:function(r,e,t,n){return ps(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(Ql(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(jh=r);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Sr},radToDeg:function(r){return r*Er},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*m,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*m,o*l);break;case"ZYZ":r.set(c*m,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Pt,denormalize:br},oe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||c!==d||l!==p||h!==m){let f=1-o,x=c*d+l*p+h*m+u*_,g=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let M=Math.sqrt(v),b=Math.atan2(M,x*g);f=Math.sin(f*b)/M,o=Math.sin(o*b)/M}let y=o*g;if(c=c*f+d*y,l=l*f+p*y,h=h*f+m*y,u=u*f+_*y,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this.z=Ne(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this.z=Ne(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new P,qh=new Lt,Ie=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=i[0],f=i[3],x=i[6],g=i[1],v=i[4],y=i[7],M=i[2],b=i[5],E=i[8];return s[0]=a*_+o*g+c*M,s[3]=a*f+o*v+c*b,s[6]=a*x+o*y+c*E,s[1]=l*_+h*g+u*M,s[4]=l*f+h*v+u*b,s[7]=l*x+h*y+u*E,s[2]=d*_+p*g+m*M,s[5]=d*f+p*v+m*b,s[8]=d*x+p*y+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Ie;function jc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ar(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function yd(){let r=Ar("canvas");return r.style.display="block",r}var Yh={};function Cr(r){r in Yh||(Yh[r]=!0,console.warn(r))}function Md(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var Zh=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let r={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===Ye&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?vs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Fi]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:e,whitePoint:n,transfer:Ye,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),r}var We=Zp();function Bn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Tr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var cr,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Ar("canvas")),cr.width=e.width,cr.height=e.height;let i=cr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Bn(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Bn(t[n]/255)):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,Rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ml(i[a].image)):s.push(Ml(i[a]))}else s=Ml(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ml(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Va.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kp=0,bl=new P,Ct=class r extends Gn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=mi(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null,Ct.DEFAULT_MAPPING=cc,Ct.DEFAULT_ANISOTROPY=1;var Ze=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],f=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,M=(x+1)/2,b=(h+d)/4,E=(u+_)/4,C=(m+f)/4;return v>y&&v>M?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=E/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=C/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=E/s,i=C/s),this.set(n,i,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(u-_)/g,this.z=(d-h)/g,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this.z=Ne(this.z,e.z,t.z),this.w=Ne(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this.z=Ne(this.z,e,t),this.w=Ne(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ct(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_s=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),fa.subVectors(this.max,as),hr.subVectors(e.a,as),ur.subVectors(e.b,as),dr.subVectors(e.c,as),$n.subVectors(ur,hr),Qn.subVectors(dr,ur),Pi.subVectors(hr,dr);let t=[0,-$n.z,$n.y,0,-Qn.z,Qn.y,0,-Pi.z,Pi.y,$n.z,0,-$n.x,Qn.z,0,-Qn.x,Pi.z,0,-Pi.x,-$n.y,$n.x,0,-Qn.y,Qn.x,0,-Pi.y,Pi.x,0];return!!Sl(t,hr,ur,dr,fa)&&(t=[1,0,0,0,1,0,0,0,1],!!Sl(t,hr,ur,dr,fa)&&(ma.crossVectors($n,Qn),t=[ma.x,ma.y,ma.z],Sl(t,hr,ur,dr,fa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,pa=new Jt,hr=new P,ur=new P,dr=new P,$n=new P,Qn=new P,Pi=new P,as=new P,fa=new P,ma=new P,Li=new P;function Sl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Li.fromArray(r,s);let o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $p=new Jt,os=new P,Tl=new P,Kt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Tl)),this.expandByPoint(os.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dn=new P,wl=new P,ga=new P,ei=new P,El=new P,va=new P,Al=new P,Oi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(wl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ga),o=ei.dot(this.direction),c=-ei.dot(ga),l=ei.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wl).addScaledVector(ga,d),p}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,i,s){El.subVectors(t,e),va.subVectors(n,e),Al.crossVectors(El,va);let a,o=this.direction.dot(Al);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ei.subVectors(this.origin,e);let c=a*this.direction.dot(va.crossVectors(ei,va));if(c<0)return null;let l=a*this.direction.dot(El.cross(ei));if(l<0||c+l>o)return null;let h=-a*ei.dot(Al);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,m,_,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,ef)}lookAt(e,t,n){let i=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),ti.crossVectors(n,qt),ti.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),ti.crossVectors(n,qt)),ti.normalize(),xa.crossVectors(qt,ti),i[0]=ti.x,i[4]=xa.x,i[8]=qt.x,i[1]=ti.y,i[5]=xa.y,i[9]=qt.y,i[2]=ti.z,i[6]=xa.z,i[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],x=n[14],g=n[3],v=n[7],y=n[11],M=n[15],b=i[0],E=i[4],C=i[8],D=i[12],W=i[1],k=i[5],N=i[9],B=i[13],O=i[2],F=i[6],V=i[10],I=i[14],A=i[3],j=i[7],J=i[11],q=i[15];return s[0]=a*b+o*W+c*O+l*A,s[4]=a*E+o*k+c*F+l*j,s[8]=a*C+o*N+c*V+l*J,s[12]=a*D+o*B+c*I+l*q,s[1]=h*b+u*W+d*O+p*A,s[5]=h*E+u*k+d*F+p*j,s[9]=h*C+u*N+d*V+p*J,s[13]=h*D+u*B+d*I+p*q,s[2]=m*b+_*W+f*O+x*A,s[6]=m*E+_*k+f*F+x*j,s[10]=m*C+_*N+f*V+x*J,s[14]=m*D+_*B+f*I+x*q,s[3]=g*b+v*W+y*O+M*A,s[7]=g*E+v*k+y*F+M*j,s[11]=g*C+v*N+y*V+M*J,s[15]=g*D+v*B+y*I+M*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],x=e[15],g=u*f*l-_*d*l+_*c*p-o*f*p-u*c*x+o*d*x,v=m*d*l-h*f*l-m*c*p+a*f*p+h*c*x-a*d*x,y=h*_*l-m*u*l+m*o*p-a*_*p-h*o*x+a*u*x,M=m*u*c-h*_*c-m*o*d+a*_*d+h*o*f-a*u*f,b=t*g+n*v+i*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=g*E,e[1]=(_*d*s-u*f*s-_*i*p+n*f*p+u*i*x-n*d*x)*E,e[2]=(o*f*s-_*c*s+_*i*l-n*f*l-o*i*x+n*c*x)*E,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*E,e[4]=v*E,e[5]=(h*f*s-m*d*s+m*i*p-t*f*p-h*i*x+t*d*x)*E,e[6]=(m*c*s-a*f*s-m*i*l+t*f*l+a*i*x-t*c*x)*E,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*E,e[8]=y*E,e[9]=(m*u*s-h*_*s-m*n*p+t*_*p+h*n*x-t*u*x)*E,e[10]=(a*_*s-m*o*s+m*n*l-t*_*l-a*n*x+t*o*x)*E,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*E,e[12]=M*E,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*f+t*u*f)*E,e[14]=(m*o*i-a*_*i-m*n*c+t*_*c+a*n*f-t*o*f)*E,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,_=a*h,f=a*u,x=o*u,g=c*l,v=c*h,y=c*u,M=n.x,b=n.y,E=n.z;return i[0]=(1-(_+x))*M,i[1]=(p+y)*M,i[2]=(m-v)*M,i[3]=0,i[4]=(p-y)*b,i[5]=(1-(d+x))*b,i[6]=(f+g)*b,i[7]=0,i[8]=(m+v)*E,i[9]=(f-g)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=pr.set(i[0],i[1],i[2]).length(),a=pr.set(i[4],i[5],i[6]).length(),o=pr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);let c=1/s,l=1/a,h=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),m,_;if(c)m=s/(a-s),_=a*s/(a-s);else if(o===zn)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==xs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),_=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),m,_;if(c)m=1/(a-s),_=a/(a-s);else if(o===zn)m=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==xs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),_=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new P,mn=new be,Qp=new P(0,0,0),ef=new P(1,1,1),ti=new P,xa=new P,qt=new P,Kh=new be,$h=new Lt,zt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tf=0,Qh=new P,fr=new Lt,Un=new be,_a=new P,ls=new P,nf=new P,rf=new Lt,eu=new P(1,0,0),tu=new P(0,1,0),nu=new P(0,0,1),iu={type:"added"},sf={type:"removed"},mr={type:"childadded",child:null},Cl={type:"childremoved",child:null},ft=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new zt,n=new Lt,i=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new be},normalMatrix:{value:new Ie}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ls,_a,this.up):Un.lookAt(_a,ls,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(Un),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new P(0,1,0),ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,Nn=new P,Rl=new P,Fn=new P,gr=new P,vr=new P,ru=new P,Il=new P,Pl=new P,Ll=new P,Dl=new Ze,Ul=new Ze,Nl=new Ze,On=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gn.subVectors(i,t),Nn.subVectors(n,t),Rl.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Nn),c=gn.dot(Rl),l=Nn.dot(Nn),h=Nn.dot(Rl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fn)!==null&&Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Dl,s.x),a.addScaledVector(Ul,s.y),a.addScaledVector(Nl,s.z),a}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Nn.subVectors(e,t),gn.cross(Nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),.5*gn.cross(Nn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;gr.subVectors(i,n),vr.subVectors(s,n),Il.subVectors(e,n);let c=gr.dot(Il),l=vr.dot(Il);if(c<=0&&l<=0)return t.copy(n);Pl.subVectors(e,i);let h=gr.dot(Pl),u=vr.dot(Pl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(gr,a);Ll.subVectors(e,s);let p=gr.dot(Ll),m=vr.dot(Ll);if(m>=0&&p<=m)return t.copy(s);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(vr,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return ru.subVectors(s,i),o=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(ru,o);let x=1/(f+_+d);return a=_*x,o=d*x,t.copy(n).addScaledVector(gr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Fl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=We.workingColorSpace){if(e=Ql(e,1),t=Ne(t,0,1),n=Ne(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fl(a,s,e+1/3),this.g=Fl(a,s,e),this.b=Fl(a,s,e-1/3)}return We.colorSpaceToWorking(this,i),this}setStyle(e,t=Je){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return We.workingToColorSpace(At.copy(this),e),65536*Math.round(Ne(255*At.r,0,255))+256*Math.round(Ne(255*At.g,0,255))+Math.round(Ne(255*At.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(At.copy(this),t);let n=At.r,i=At.g,s=At.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Je){We.workingToColorSpace(At.copy(this),e);let t=At.r,n=At.g,i=At.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(ya);let n=ps(ni.h,ya.h,t),i=ps(ni.s,ya.s,t),s=ps(ni.l,ya.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new ye;ye.NAMES=bd;var af=0,kn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ng=of();function of(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var ut=new P,Ma=new oe,lf=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=br(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=br(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=br(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=br(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$l&&(e.usage=this.usage),e}};var Bi=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ve=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cf=0,tn=new be,Ol=new ft,xr=new P,Yt=new Jt,cs=new Jt,_t=new P,He=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?Ms:Bi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ie().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(_t.addVectors(Yt.min,cs.min),Yt.expandByPoint(_t),_t.addVectors(Yt.max,cs.max),Yt.expandByPoint(_t)):(Yt.expandByPoint(cs.min),Yt.expandByPoint(cs.max))}Yt.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)_t.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(_t));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)_t.fromBufferAttribute(o,l),c&&(xr.fromBufferAttribute(e,l),_t.add(xr)),i=Math.max(i,n.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,h=new P,u=new P,d=new oe,p=new oe,m=new oe,_=new P,f=new P;function x(C,D,W){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,W),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,W),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let k=1/(p.x*m.y-m.x*p.y);isFinite(k)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(k),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(k),o[C].add(_),o[D].add(_),o[W].add(_),c[C].add(f),c[D].add(f),c[W].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let C=0,D=g.length;C<D;++C){let W=g[C],k=W.start;for(let N=k,B=k+W.count;N<B;N+=3)x(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new P,y=new P,M=new P,b=new P;function E(C){M.fromBufferAttribute(i,C),b.copy(M);let D=o[C];v.copy(D),v.sub(M.multiplyScalar(M.dot(D))).normalize(),y.crossVectors(b,D);let W=y.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,W)}for(let C=0,D=g.length;C<D;++C){let W=g[C],k=W.start;for(let N=k,B=k+W.count;N<B;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,f=c.length;_<f;_++){p=o.isInterleavedBufferAttribute?c[_]*o.data.stride+o.offset:c[_]*h;for(let x=0;x<h;x++)d[m++]=l[p++]}return new Mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},su=new be,Di=new Oi,ba=new Kt,au=new P,Sa=new P,Ta=new P,wa=new P,Bl=new P,Ea=new P,ou=new P,Aa=new P,Be=class extends ft{constructor(e=new He,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ea.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Bl.fromBufferAttribute(u,e),a?Ea.addScaledVector(Bl,h):Ea.addScaledVector(Bl.sub(t),h))}t.add(Ea)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),Di.copy(e.ray).recast(e.near),ba.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ba,au)===null||Di.origin.distanceToSquared(au)>(e.far-e.near)**2))return;su.copy(s).invert(),Di.copy(e.ray).applyMatrix4(su),n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Di)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Ca(this,x,e,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=Ca(this,a,e,n,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],x=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Ca(this,x,e,n,l,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);m<_;m+=3)i=Ca(this,a,e,n,l,h,u,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Ca(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Sa),r.getVertexPosition(c,Ta),r.getVertexPosition(l,wa);let h=(function(u,d,p,m,_,f,x,g){let v;if(v=d.side===1?m.intersectTriangle(x,f,_,!0,g):m.intersectTriangle(_,f,x,d.side===0,g),v===null)return null;Aa.copy(g),Aa.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Aa);return y<p.near||y>p.far?null:{distance:y,point:Aa.clone(),object:u}})(r,e,t,n,Sa,Ta,wa,ou);if(h){let u=new P;On.getBarycoord(ou,Sa,Ta,wa,u),i&&(h.uv=On.getInterpolatedAttribute(i,o,c,l,u,new oe)),s&&(h.uv1=On.getInterpolatedAttribute(s,o,c,l,u,new oe)),a&&(h.normal=On.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};On.getNormal(Sa,Ta,wa,d.normal),h.face=d,h.barycoord=u}return h}var Dt=class r extends He{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(_,f,x,g,v,y,M,b,E,C,D){let W=y/E,k=M/C,N=y/2,B=M/2,O=b/2,F=E+1,V=C+1,I=0,A=0,j=new P;for(let J=0;J<V;J++){let q=J*k-B;for(let ne=0;ne<F;ne++){let Y=ne*W-N;j[_]=Y*g,j[f]=q*v,j[x]=O,l.push(j.x,j.y,j.z),j[_]=0,j[f]=0,j[x]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(ne/E),u.push(1-J/C),I+=1}}for(let J=0;J<C;J++)for(let q=0;q<E;q++){let ne=d+q+F*J,Y=d+q+F*(J+1),$=d+(q+1)+F*(J+1),te=d+(q+1)+F*J;c.push(ne,Y,te),c.push(Y,$,te),A+=6}o.addGroup(p,A,D),p+=A,d+=I}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(r){let e={};for(let t=0;t<r.length;t++){let n=Yi(r[t]);for(let i in n)e[i]=n[i]}return e}function qc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Sd={clone:Yi,merge:It},St=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ir=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new P,lu=new oe,cu=new oe,yt=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Er*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Sr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Er*Math.atan(Math.tan(.5*Sr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Sr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,Xa=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(_r,1,e,t);i.layers=this.layers,this.add(i);let s=new yt(_r,1,e,t);s.layers=this.layers,this.add(s);let a=new yt(_r,1,e,t);a.layers=this.layers,this.add(a);let o=new yt(_r,1,e,t);o.layers=this.layers,this.add(o);let c=new yt(_r,1,e,t);c.layers=this.layers,this.add(c);let l=new yt(_r,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==xs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},bs=class extends Ct{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Dt(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Be(i,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=Ot),new Xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},$e=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),x=this._getHandJoint(l,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ss=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oi=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ig=new P;var rg=new P,sg=new P,ag=new P,og=new oe,lg=new oe,cg=new be,hg=new P,ug=new P,dg=new P,pg=new oe,fg=new oe,mg=new oe;var gg=new P,vg=new P;var hu=new P,uu=new Ze,du=new Ze,uf=new P,pu=new be,Ra=new P,zl=new Kt,fu=new be,Gl=new Oi,Ts=class extends Be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yl,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(i),e.ray.intersectsSphere(zl)!==!1&&(fu.copy(i).invert(),Gl.copy(e.ray).applyMatrix4(fu),this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;uu.fromBufferAttribute(i.attributes.skinIndex,e),du.fromBufferAttribute(i.attributes.skinWeight,e),hu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=du.getComponent(s);if(a!==0){let o=uu.getComponent(s);pu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(uf.copy(hu).applyMatrix4(pu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends Ct{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=new be,df=new be,ws=class r{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:df;mu.multiplyMatrices(o,t[s]),mu.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vn(t,e,e,kt,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Lr),this.bones.push(a),this.boneInverses.push(new be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Dr=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new be,gu=new be,Ia=[],vu=new Jt,pf=new be,hs=new Be,us=new Kt,zi=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),vu.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),us.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),e.ray.intersectsSphere(us)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,yr),gu.multiplyMatrices(n,yr),hs.matrixWorld=gu,hs.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){let c=Ia[a];c.instanceId=s,c.object=this,t.push(c)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(i*this.count),i,this.count,Bo,rn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new P,ff=new P,mf=new Ie,nn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=kl.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),i=this.coplanarPoint(kl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Kt,gf=new oe(.5,.5),Pa=new P,li=class{constructor(e=new nn,t=new nn,n=new nn,i=new nn,s=new nn,a=new nn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],_=s[9],f=s[10],x=s[11],g=s[12],v=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-a,p-h,x-m,M-g).normalize(),i[1].setComponents(l+a,p+h,x+m,M+g).normalize(),i[2].setComponents(l+o,p+u,x+_,M+v).normalize(),i[3].setComponents(l-o,p-u,x-_,M-v).normalize(),n)i[4].setComponents(c,d,f,y).normalize(),i[5].setComponents(l-c,p-d,x-f,M-y).normalize();else if(i[4].setComponents(l-c,p-d,x-f,M-y).normalize(),t===zn)i[5].setComponents(l+c,p+d,x+f,M+y).normalize();else{if(t!==xs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=gf.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pa.x=i.normal.x>0?e.max.x:e.min.x,Pa.y=i.normal.y>0?e.max.y:e.min.y,Pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bn=new be,Sn=new li,qa=class r{constructor(){this.coordinateSystem=zn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Sn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Sn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Sn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Sn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Sn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Sn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Sn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Sn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(bn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Sn.setFromProjectionMatrix(bn,i.coordinateSystem,i.reversedDepth),Sn.containsPoint(e))return!0}return!1}clone(){return new r}};var ec=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},xg=new be,_g=new ye(1,1,1),yg=new li,Mg=new qa,bg=new Jt,Sg=new Kt,Tg=new P,wg=new P,Eg=new P,Ag=new ec,Cg=new Be;var Rg=new P,Ig=new P,Pg=new be,Lg=new Oi,Dg=new Kt,Ug=new P,Ng=new P;var Fg=new P,Og=new P;var Bg=new be,zg=new Oi,Gg=new Kt,kg=new P;var vn=class extends Ct{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends Ct{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==qs&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},As=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ya=class r extends He{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+s,_=i+1,f=new P,x=new P;for(let g=0;g<=m;g++){let v=0,y=0,M=0,b=0;if(g<=n){let D=g/n,W=D*Math.PI/2;y=-h-e*Math.cos(W),M=e*Math.sin(W),b=-e*Math.cos(W),v=D*u}else if(g<=n+s){let D=(g-n)/s;y=D*t-h,M=e,b=0,v=u+D*d}else{let D=(g-n-s)/n,W=D*Math.PI/2;y=h+e*Math.sin(W),M=e*Math.cos(W),b=e*Math.sin(W),v=u+d+D*u}let E=Math.max(0,Math.min(1,v/p)),C=0;g===0?C=.5/i:g===m&&(C=-.5/i);for(let D=0;D<=i;D++){let W=D/i,k=W*Math.PI*2,N=Math.sin(k),B=Math.cos(k);x.x=-M*B,x.y=y,x.z=M*N,o.push(x.x,x.y,x.z),f.set(-M*B,b,M*N),f.normalize(),c.push(f.x,f.y,f.z),l.push(W+C,E)}if(g>0){let D=(g-1)*_;for(let W=0;W<i;W++){let k=D+W,N=D+W+1,B=g*_+W,O=g*_+W+1;a.push(k,N,B),a.push(N,O,B)}}}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ur=class r extends He{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new P,h=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class r extends He{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,_=[],f=n/2,x=0;function g(v){let y=m,M=new oe,b=new P,E=0,C=v===!0?e:t,D=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,f*D,0),d.push(0,D,0),p.push(.5,.5),m++;let W=m;for(let k=0;k<=i;k++){let N=k/i*c+o,B=Math.cos(N),O=Math.sin(N);b.x=C*O,b.y=f*D,b.z=C*B,u.push(b.x,b.y,b.z),d.push(0,D,0),M.x=.5*B+.5,M.y=.5*O*D+.5,p.push(M.x,M.y),m++}for(let k=0;k<i;k++){let N=y+k,B=W+k;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),E+=3}l.addGroup(x,E,v===!0?1:2),x+=E}(function(){let v=new P,y=new P,M=0,b=(t-e)/n;for(let E=0;E<=s;E++){let C=[],D=E/s,W=D*(t-e)+e;for(let k=0;k<=i;k++){let N=k/i,B=N*c+o,O=Math.sin(B),F=Math.cos(B);y.x=W*O,y.y=-D*n+f,y.z=W*F,u.push(y.x,y.y,y.z),v.set(O,b,F).normalize(),d.push(v.x,v.y,v.z),p.push(N,1-D),C.push(m++)}_.push(C)}for(let E=0;E<i;E++)for(let C=0;C<s;C++){let D=_[C][E],W=_[C+1][E],k=_[C+1][E+1],N=_[C][E+1];(e>0||C!==0)&&(h.push(D,W,N),M+=3),(t>0||C!==s-1)&&(h.push(W,k,N),M+=3)}l.addGroup(x,M,0),x+=M})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class r extends $t{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ci=class r extends He{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,m,_,f){let x=f+1,g=[];for(let v=0;v<=x;v++){g[v]=[];let y=p.clone().lerp(_,v/x),M=m.clone().lerp(_,v/x),b=x-v;for(let E=0;E<=b;E++)g[v][E]=E===0&&v===x?y:y.clone().lerp(M,E/b)}for(let v=0;v<x;v++)for(let y=0;y<2*(x-v)-1;y++){let M=Math.floor(y/2);y%2==0?(c(g[v][M+1]),c(g[v+1][M]),c(g[v][M])):(c(g[v][M+1]),c(g[v+1][M+1]),c(g[v+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,f){f<0&&p.x===1&&(a[m]=p.x-1),_.x===0&&_.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new P,_=new P,f=new P;for(let x=0;x<t.length;x+=3)l(t[x+0],m),l(t[x+1],_),l(t[x+2],f),o(m,_,f,p)})(i),(function(p){let m=new P;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(p),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z})(n),(function(){let p=new P;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(_,1-f)}(function(){let m=new P,_=new P,f=new P,x=new P,g=new oe,v=new oe,y=new oe;for(let M=0,b=0;M<s.length;M+=9,b+=6){m.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),g.set(a[b+0],a[b+1]),v.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),x.copy(m).add(_).add(f).divideScalar(3);let E=u(x);h(g,b+0,m,E),h(v,b+2,_,E),h(y,b+4,f,E)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],x=a[m+4],g=Math.max(_,f,x),v=Math.min(_,f,x);g>.9&&v<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),x<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ja=class r extends ci{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},La=new P,Da=new P,Vl=new P,Ua=new On,Ka=class extends He{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Sr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:f,c:x}=Ua;if(_.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),x.fromBufferAttribute(o,l[2]),Ua.getNormal(Vl),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let v=(g+1)%3,y=u[g],M=u[v],b=Ua[h[g]],E=Ua[h[v]],C=`${y}_${M}`,D=`${M}_${y}`;D in d&&d[D]?(Vl.dot(d[D].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(E.x,E.y,E.z)),d[D]=null):C in d||(d[C]={index0:l[g],index1:l[v],normal:Vl.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:f}=d[m];La.fromBufferAttribute(o,_),Da.fromBufferAttribute(o,f),p.push(La.x,La.y,La.z),p.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new oe:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],a=[],o=new P,c=new be;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new P)}s[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ne(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Ne(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Nr=class extends Qt{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new oe){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends Nr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Na=new P,Hl=new Yc,Wl=new Yc,Xl=new Yc,Qa=class extends Qt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(Na.subVectors(i[0],i[1]).add(i[0]),o=Na);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(Na.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Hl.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,_,f),Wl.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,_,f),Xl.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,_,f)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Wl.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Xl.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Hl.calc(h),Wl.calc(h),Xl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function fs(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ms(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Cs=class extends Qt{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ms(e,i.x,s.x,a.x,o.x),ms(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Qt{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ms(e,i.x,s.x,a.x,o.x),ms(e,i.y,s.y,a.y,o.y),ms(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rs=class extends Qt{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Qt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Is=class extends Qt{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(fs(e,i.x,s.x,a.x),fs(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ps=class extends Qt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(fs(e,i.x,s.x,a.x),fs(e,i.y,s.y,a.y),fs(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends Qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(xu(o,c.x,l.x,h.x,u.x),xu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new oe().fromArray(i))}return this}},no=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Qa,CubicBezierCurve:Cs,CubicBezierCurve3:eo,EllipseCurve:Nr,LineCurve:Rs,LineCurve3:to,QuadraticBezierCurve:Is,QuadraticBezierCurve3:Ps,SplineCurve:Ls}),io=class extends Qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new no[i.type]().fromJSON(i))}return this}},Ds=class extends io{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rs(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Is(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Cs(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ls(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Nr(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Ds{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ds().fromJSON(i))}return this}};function vf(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=_u(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let m=[];for(let _=0,f=u.length;_<f;_++){let x=_u(h,u[_]*p,_<f-1?u[_+1]*p:h.length,p,!1);x===x.next&&(x.steiner=!0),m.push(wf(x))}m.sort(bf);for(let _=0;_<m.length;_++)d=Sf(m[_],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],m=r[d+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Us(s,a,t,o,c,l,0),a}function _u(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=yu(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=yu(a/n|0,r[a],r[a+1],s);return s&&Fr(s,s.next)&&(Fs(s),s=s.next),s}function Gi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Fr(n,n.next)&&at(n.prev,n,n.next)!==0)n=n.next;else{if(Fs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Us(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=tc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let m,_=1;do{let f,x=p;p=null;let g=null;for(m=0;x;){m++;let v=x,y=0;for(let b=0;b<_&&(y++,v=v.nextZ,v);b++);let M=_;for(;y>0||M>0&&v;)y!==0&&(M===0||!v||x.z<=v.z)?(f=x,x=x.nextZ,y--):(f=v,v=v.nextZ,M--),g?g.nextZ=f:p=f,f.prevZ=g,g=f;x=v}g.nextZ=null,_*=2}while(m>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?_f(r,n,i,s):xf(r))e.push(c.i,r.i,l.i),Fs(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?Us(r=yf(Gi(r),e),e,t,n,i,s,2):a===2&&Mf(r,e,t,n,i,s):Us(Gi(r),e,t,n,i,s,1);break}}}function xf(r){let e=r.prev,t=r,n=r.next;if(at(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&ds(i,o,s,c,a,l,m.x,m.y)&&at(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _f(r,e,t,n){let i=r.prev,s=r,a=r.next;if(at(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),m=Math.min(h,u,d),_=Math.max(o,c,l),f=Math.max(h,u,d),x=tc(p,m,e,t,n),g=tc(_,f,e,t,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=x&&y&&y.z<=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&ds(o,h,c,u,l,d,v.x,v.y)&&at(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ds(o,h,c,u,l,d,y.x,y.y)&&at(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=x;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&ds(o,h,c,u,l,d,v.x,v.y)&&at(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ds(o,h,c,u,l,d,y.x,y.y)&&at(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function yf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&wd(n,t,t.next,i)&&Ns(n,i)&&Ns(i,n)&&(e.push(n.i,t.i,i.i),Fs(t),Fs(t.next),t=r=i),t=t.next}while(t!==r);return Gi(t)}function Mf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ef(a,o)){let c=Ed(a,o);return a=Gi(a,a.next),c=Gi(c,c.next),Us(a,e,t,n,i,s,0),void Us(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function bf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Sf(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Fr(i,a))return a;do{if(Fr(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let _=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,l=a.x<a.next.x?a:a.next,_===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,m=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Td(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let _=Math.abs(c-a.y)/(o-a.x);Ns(a,i)&&(_<m||_===m&&(a.x>l.x||a.x===l.x&&Tf(l,a)))&&(l=a,m=_)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=Ed(t,r);return Gi(n,n.next),Gi(t,t.next)}function Tf(r,e){return at(r.prev,r,e.prev)<0&&at(e.next,r,r.next)<0}function tc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function wf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Td(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function ds(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&Td(r,e,t,n,i,s,a,o)}function Ef(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&wd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Ns(r,e)&&Ns(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(at(r.prev,r,e.prev)||at(r,e.prev,e))||Fr(r,e)&&at(r.prev,r,r.next)>0&&at(e.prev,e,e.next)>0)}function at(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fr(r,e){return r.x===e.x&&r.y===e.y}function wd(r,e,t,n){let i=Oa(at(r,e,t)),s=Oa(at(r,e,n)),a=Oa(at(t,n,r)),o=Oa(at(t,n,e));return i!==s&&a!==o||!(i!==0||!Fa(r,t,e))||!(s!==0||!Fa(r,n,e))||!(a!==0||!Fa(t,r,n))||!(o!==0||!Fa(t,e,n))}function Fa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Oa(r){return r>0?1:r<0?-1:0}function Ns(r,e){return at(r.prev,r,r.next)<0?at(r,e,r.next)>=0&&at(r,r.prev,e)>=0:at(r,e,r.prev)<0||at(r,r.next,e)<0}function Ed(r,e){let t=nc(r.i,r.x,r.y),n=nc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function yu(r,e,t,n){let i=nc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function nc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ic=class{static triangulate(e,t,n=2){return vf(e,t,n)}},Tn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Mu(e),bu(n,e);let a=e.length;t.forEach(Mu);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,bu(n,t[c]);let o=ic.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Mu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function bu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ki=class r extends He{constructor(e=new hi([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Af,v,y,M,b,E,C=!1;x&&(v=x.getSpacedPoints(h),C=!0,d=!1,y=x.computeFrenetFrames(h,!1),M=new P,b=new P,E=new P),d||(f=0,p=0,m=0,_=0);let D=o.extractPoints(l),W=D.shape,k=D.holes;if(!Tn.isClockWise(W)){W=W.reverse();for(let U=0,S=k.length;U<S;U++){let R=k[U];Tn.isClockWise(R)&&(k[U]=R.reverse())}}function N(U){let S=10000000000000001e-36,R=U[0];for(let H=1;H<=U.length;H++){let z=H%U.length,ie=U[z],Z=ie.x-R.x,K=ie.y-R.y,ce=Z*Z+K*K,pe=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(R.x),Math.abs(R.y));ce<=S*pe*pe?(U.splice(z,1),H--):R=ie}}N(W),k.forEach(N);let B=k.length,O=W;for(let U=0;U<B;U++){let S=k[U];W=W.concat(S)}function F(U,S,R){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(S,R)}let V=W.length;function I(U,S,R){let H,z,ie,Z=U.x-S.x,K=U.y-S.y,ce=R.x-U.x,pe=R.y-U.y,he=Z*Z+K*K,xe=Z*pe-K*ce;if(Math.abs(xe)>Number.EPSILON){let Se=Math.sqrt(he),we=Math.sqrt(ce*ce+pe*pe),ze=S.x-K/Se,Xe=S.y+Z/Se,je=((R.x-pe/we-ze)*pe-(R.y+ce/we-Xe)*ce)/(Z*pe-K*ce);H=ze+Z*je-U.x,z=Xe+K*je-U.y;let me=H*H+z*z;if(me<=2)return new oe(H,z);ie=Math.sqrt(me/2)}else{let Se=!1;Z>Number.EPSILON?ce>Number.EPSILON&&(Se=!0):Z<-Number.EPSILON?ce<-Number.EPSILON&&(Se=!0):Math.sign(K)===Math.sign(pe)&&(Se=!0),Se?(H=-K,z=Z,ie=Math.sqrt(he)):(H=Z,z=K,ie=Math.sqrt(he/2))}return new oe(H/ie,z/ie)}let A=[];for(let U=0,S=O.length,R=S-1,H=U+1;U<S;U++,R++,H++)R===S&&(R=0),H===S&&(H=0),A[U]=I(O[U],O[R],O[H]);let j=[],J,q,ne=A.concat();for(let U=0,S=B;U<S;U++){let R=k[U];J=[];for(let H=0,z=R.length,ie=z-1,Z=H+1;H<z;H++,ie++,Z++)ie===z&&(ie=0),Z===z&&(Z=0),J[H]=I(R[H],R[ie],R[Z]);j.push(J),ne=ne.concat(J)}if(f===0)q=Tn.triangulateShape(O,k);else{let U=[],S=[];for(let R=0;R<f;R++){let H=R/f,z=p*Math.cos(H*Math.PI/2),ie=m*Math.sin(H*Math.PI/2)+_;for(let Z=0,K=O.length;Z<K;Z++){let ce=F(O[Z],A[Z],ie);ue(ce.x,ce.y,-z),H===0&&U.push(ce)}for(let Z=0,K=B;Z<K;Z++){let ce=k[Z];J=j[Z];let pe=[];for(let he=0,xe=ce.length;he<xe;he++){let Se=F(ce[he],J[he],ie);ue(Se.x,Se.y,-z),H===0&&pe.push(Se)}H===0&&S.push(pe)}}q=Tn.triangulateShape(U,S)}let Y=q.length,$=m+_;for(let U=0;U<V;U++){let S=d?F(W[U],ne[U],$):W[U];C?(b.copy(y.normals[0]).multiplyScalar(S.x),M.copy(y.binormals[0]).multiplyScalar(S.y),E.copy(v[0]).add(b).add(M),ue(E.x,E.y,E.z)):ue(S.x,S.y,0)}for(let U=1;U<=h;U++)for(let S=0;S<V;S++){let R=d?F(W[S],ne[S],$):W[S];C?(b.copy(y.normals[U]).multiplyScalar(R.x),M.copy(y.binormals[U]).multiplyScalar(R.y),E.copy(v[U]).add(b).add(M),ue(E.x,E.y,E.z)):ue(R.x,R.y,u/h*U)}for(let U=f-1;U>=0;U--){let S=U/f,R=p*Math.cos(S*Math.PI/2),H=m*Math.sin(S*Math.PI/2)+_;for(let z=0,ie=O.length;z<ie;z++){let Z=F(O[z],A[z],H);ue(Z.x,Z.y,u+R)}for(let z=0,ie=k.length;z<ie;z++){let Z=k[z];J=j[z];for(let K=0,ce=Z.length;K<ce;K++){let pe=F(Z[K],J[K],H);C?ue(pe.x,pe.y+v[h-1].y,v[h-1].x+R):ue(pe.x,pe.y,u+R)}}}function te(U,S){let R=U.length;for(;--R>=0;){let H=R,z=R-1;z<0&&(z=U.length-1);for(let ie=0,Z=h+2*f;ie<Z;ie++){let K=V*ie,ce=V*(ie+1);T(S+H+K,S+z+K,S+z+ce,S+H+ce)}}}function ue(U,S,R){c.push(U),c.push(S),c.push(R)}function Q(U,S,R){w(U),w(S),w(R);let H=i.length/3,z=g.generateTopUV(n,i,H-3,H-2,H-1);G(z[0]),G(z[1]),G(z[2])}function T(U,S,R,H){w(U),w(S),w(H),w(S),w(R),w(H);let z=i.length/3,ie=g.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);G(ie[0]),G(ie[1]),G(ie[3]),G(ie[1]),G(ie[2]),G(ie[3])}function w(U){i.push(c[3*U+0]),i.push(c[3*U+1]),i.push(c[3*U+2])}function G(U){s.push(U.x),s.push(U.y)}(function(){let U=i.length/3;if(d){let S=0,R=V*S;for(let H=0;H<Y;H++){let z=q[H];Q(z[2]+R,z[1]+R,z[0]+R)}S=h+2*f,R=V*S;for(let H=0;H<Y;H++){let z=q[H];Q(z[0]+R,z[1]+R,z[2]+R)}}else{for(let S=0;S<Y;S++){let R=q[S];Q(R[2],R[1],R[0])}for(let S=0;S<Y;S++){let R=q[S];Q(R[0]+V*h,R[1]+V*h,R[2]+V*h)}}n.addGroup(U,i.length/3-U,0)})(),(function(){let U=i.length/3,S=0;te(O,S),S+=O.length;for(let R=0,H=k.length;R<H;R++){let z=k[R];te(z,S),S+=z.length}n.addGroup(U,i.length/3-U,1)})()}this.setAttribute("position",new ve(i,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new no[i.type]().fromJSON(i)),new r(n,e.options)}},Af={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new oe(s,a),new oe(o,c),new oe(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-u),new oe(d,1-m),new oe(_,1-x)]:[new oe(o,1-c),new oe(h,1-u),new oe(p,1-m),new oe(f,1-x)]}},Or=class r extends ci{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ro=class r extends He{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ne(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new P,d=new oe,p=new P,m=new P,_=new P,f=0,x=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[g+1].x-e[g].x,x=e[g+1].y-e[g].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let g=0;g<=t;g++){let v=n+g*h*i,y=Math.sin(v),M=Math.cos(v);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=g/t,d.y=b/(e.length-1),o.push(d.x,d.y);let E=c[3*b+0]*y,C=c[3*b+1],D=c[3*b+0]*M;l.push(E,C,D)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let y=v+g*e.length,M=y,b=y+e.length,E=y+e.length+1,C=y+1;s.push(M,b,C),s.push(E,C,b)}this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},so=class r extends ci{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},nt=class r extends He{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],_=[],f=[];for(let x=0;x<h;x++){let g=x*d-a;for(let v=0;v<l;v++){let y=v*u-s;m.push(y,-g,0),_.push(0,0,1),f.push(v/o),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let g=0;g<o;g++){let v=g+l*x,y=g+l*(x+1),M=g+1+l*(x+1),b=g+1+l*x;p.push(v,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},ao=class r extends He{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new P,m=new oe;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let x=s+f/n*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){let f=_*(n+1);for(let x=0;x<n;x++){let g=x+f,v=g,y=g+n+1,M=g+n+2,b=g+1;o.push(v,y,b),o.push(y,M,b)}}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oo=class r extends He{constructor(e=new hi([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Tn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let g=m[f];Tn.isClockWise(g)===!0&&(m[f]=g.reverse())}let _=Tn.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let g=m[f];p=p.concat(g)}for(let f=0,x=p.length;f<x;f++){let g=p[f];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,x=_.length;f<x;f++){let g=_[f],v=g[0]+u,y=g[1]+u,M=g[2]+u;n.push(v,y,M),c+=3}}this.setIndex(n),this.setAttribute("position",new ve(i,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute("uv",new ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},ui=class r extends He{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,p=[],m=[],_=[],f=[];for(let x=0;x<=n;x++){let g=[],v=x/n,y=0;x===0&&a===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(b+y,1-v),g.push(l++)}h.push(g)}for(let x=0;x<n;x++)for(let g=0;g<t;g++){let v=h[x][g+1],y=h[x][g],M=h[x+1][g],b=h[x+1][g+1];(x!==0||a>0)&&p.push(v,y,b),(x!==n-1||c<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new ve(m,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lo=class r extends ci{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Vi=class r extends He{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,x=(i+1)*(p-1)+m,g=(i+1)*p+m;a.push(_,f,g),a.push(f,x,g)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},co=class r extends He{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new P,d=new P,p=new P,m=new P,_=new P,f=new P,x=new P;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;g(y,s,a,e,p),g(y+.01,s,a,e,m),f.subVectors(m,p),x.addVectors(m,p),_.crossVectors(f,x),x.crossVectors(_,f),_.normalize(),x.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,E=-t*Math.cos(b),C=t*Math.sin(b);u.x=p.x+(E*x.x+C*_.x),u.y=p.y+(E*x.y+C*_.y),u.z=p.z+(E*x.z+C*_.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(v/n),h.push(M/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let M=(i+1)*(v-1)+(y-1),b=(i+1)*v+(y-1),E=(i+1)*v+y,C=(i+1)*(v-1)+y;o.push(M,b,C),o.push(b,E,C)}function g(v,y,M,b,E){let C=Math.cos(v),D=Math.sin(v),W=M/y*v,k=Math.cos(W);E.x=b*(2+k)*.5*C,E.y=b*(2+k)*D*.5,E.z=b*Math.sin(W)*.5}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ho=class r extends He{constructor(e=new Ps(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new oe,h=new P,u=[],d=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let x=a.normals[f],g=a.binormals[f];for(let v=0;v<=i;v++){let y=v/i*Math.PI*2,M=Math.sin(y),b=-Math.cos(y);c.x=b*x.x+M*g.x,c.y=b*x.y+M*g.y,c.z=b*x.z+M*g.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=i;x++)l.x=f/t,l.y=x/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=i;x++){let g=(i+1)*(f-1)+(x-1),v=(i+1)*f+(x-1),y=(i+1)*f+x,M=(i+1)*(f-1)+x;m.push(g,v,M),m.push(v,y,M)}})()})(),this.setIndex(m),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new no[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},uo=class extends He{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,s=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),x=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),Su(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Su(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Su(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Vg=Object.freeze({__proto__:null,BoxGeometry:Dt,CapsuleGeometry:Ya,CircleGeometry:Ur,ConeGeometry:Za,CylinderGeometry:$t,DodecahedronGeometry:Ja,EdgesGeometry:Ka,ExtrudeGeometry:ki,IcosahedronGeometry:Or,LatheGeometry:ro,OctahedronGeometry:so,PlaneGeometry:nt,PolyhedronGeometry:ci,RingGeometry:ao,ShapeGeometry:oo,SphereGeometry:ui,TetrahedronGeometry:lo,TorusGeometry:Vi,TorusKnotGeometry:co,TubeGeometry:ho,WireframeGeometry:uo});var it=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var di=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},po=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Cf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Hi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends Hi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:s=e,o=2*t-n;break;case Kl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,c=2*n-t;break;case Kl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,x=-d*f+2*d*_-d*m,g=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-p)*f+(1.5+p)*_+.5*m,y=p*f-p*_;for(let M=0;M!==o;++M)s[M]=x*a[h+M]+g*a[l+M]+v*a[c+M]+y*a[u+M];return s}},go=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},vo=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Cf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Zt.prototype.ValueTypeName="",Zt.prototype.TimeBufferType=Float32Array,Zt.prototype.ValueBufferType=Float32Array,Zt.prototype.DefaultInterpolation=ka;var ri=class extends Zt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool",ri.prototype.ValueBufferType=Array,ri.prototype.DefaultInterpolation=gs,ri.prototype.InterpolantFactoryMethodLinear=void 0,ri.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Zt{constructor(e,t,n,i){super(e,t,n,i)}};xo.prototype.ValueTypeName="color";var _o=class extends Zt{constructor(e,t,n,i){super(e,t,n,i)}};_o.prototype.ValueTypeName="number";var yo=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Lt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Os=class extends Zt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion",Os.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Zt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string",si.prototype.ValueBufferType=Array,si.prototype.DefaultInterpolation=gs,si.prototype.InterpolantFactoryMethodLinear=void 0,si.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Zt{constructor(e,t,n,i){super(e,t,n,i)}};Mo.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},bo=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ad=new bo,Br=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Br.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=new WeakMap,So=class extends Br{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ga.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Mr.get(a);u===void 0&&(u=[],Mr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ar("img");function c(){h(),t&&t(this);let u=Mr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Mr.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Ga.remove(`image:${e}`);let d=Mr.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}Mr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var xn=class extends Br{constructor(e){super(e)}load(e,t,n,i){let s=new Ct,a=new So(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Bs=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jl=new be,Tu=new P,wu=new P,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),wu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wu),t.updateMatrixWorld(),jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hg=new be,Wg=new P,Xg=new P;var Wi=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends rc{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jg=new be,qg=new be,Yg=new be;var To=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zg=new P,Jg=new Lt,Kg=new P,$g=new P,Qg=new P;var e1=new P,t1=new Lt,n1=new P,i1=new P;var Zc="\\[\\]\\.:\\/",Rf=new RegExp("["+Zc+"]","g"),ql="[^"+Zc+"]",If="[^"+Zc.replace("\\.","")+"]",Pf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ql)+/(WCOD+)?/.source.replace("WCOD",If)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql)+"$"),Lf=["material","materials","bones","map"],Ke=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Lf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=class{constructor(r,e,t){let n=t||Ke.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray],Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var s1=new be;var a1=new oe;var o1=new P,l1=new P,c1=new P,h1=new P,u1=new P,d1=new P,p1=new P;var f1=new P;var m1=new P,g1=new be,v1=new be;var x1=new P,_1=new ye,y1=new ye;var M1=new P,b1=new P,S1=new P;var T1=new P,w1=new Ir;var E1=new Jt;var A1=new P;function Jc(r,e,t,n){let i=(function(s){switch(s){case Gt:case hc:return{byteLength:1,components:1};case kr:case uc:case Cn:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case ji:case No:case rn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case Bo:case zo:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case kt:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kd(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function zf(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Le={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},de={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Rn={basic:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ye(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:It([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:It([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ye(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:It([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:It([de.points,de.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:It([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:It([de.common,de.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:It([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:It([de.sprite,de.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:It([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:It([de.lights,de.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Rn.physical={uniforms:It([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Wo={r:0,b:0,g:0},Zi=new zt,Gf=new be;function kf(r,e,t,n,i,s,a){let o=new ye(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(f){let x=f.isScene===!0?f.background:null;return x&&x.isTexture&&(x=(f.backgroundBlurriness>0?t:e).get(x)),x}function _(f,x){f.getRGB(Wo,qc(r)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),h=x,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let x=!1,g=m(f);g===null?_(o,h):g&&g.isColor&&(_(g,1),x=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,x){let g=m(x);g&&(g.isCubeTexture||g.mapping===Xs)?(l===void 0&&(l=new Be(new Dt(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Yi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gf.makeRotationFromEuler(Zi)),l.material.toneMapped=We.getTransfer(g.colorSpace)!==Ye,u===g&&d===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Be(new nt(2,2),new St({name:"BackgroundMaterial",uniforms:Yi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=We.getTransfer(g.colorSpace)!==Ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Vf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(x){return r.bindVertexArray(x)}function c(x){return r.deleteVertexArray(x)}function l(x){let g=[],v=[],y=[];for(let M=0;M<t;M++)g[M]=0,v[M]=0,y[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:v,attributeDivisors:y,object:x,attributes:{},index:null}}function h(){let x=s.newAttributes;for(let g=0,v=x.length;g<v;g++)x[g]=0}function u(x){d(x,0)}function d(x,g){let v=s.newAttributes,y=s.enabledAttributes,M=s.attributeDivisors;v[x]=1,y[x]===0&&(r.enableVertexAttribArray(x),y[x]=1),M[x]!==g&&(r.vertexAttribDivisor(x,g),M[x]=g)}function p(){let x=s.newAttributes,g=s.enabledAttributes;for(let v=0,y=g.length;v<y;v++)g[v]!==x[v]&&(r.disableVertexAttribArray(v),g[v]=0)}function m(x,g,v,y,M,b,E){E===!0?r.vertexAttribIPointer(x,g,v,M,b):r.vertexAttribPointer(x,g,v,y,M,b)}function _(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(x,g,v,y,M){let b=!1,E=(function(C,D,W){let k=W.wireframe===!0,N=n[C.id];N===void 0&&(N={},n[C.id]=N);let B=N[D.id];B===void 0&&(B={},N[D.id]=B);let O=B[k];return O===void 0&&(O=l(r.createVertexArray()),B[k]=O),O})(y,v,g);s!==E&&(s=E,o(s.object)),b=(function(C,D,W,k){let N=s.attributes,B=D.attributes,O=0,F=W.getAttributes();for(let V in F)if(F[V].location>=0){let I=N[V],A=B[V];if(A===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(A=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(A=C.instanceColor)),I===void 0||I.attribute!==A||A&&I.data!==A.data)return!0;O++}return s.attributesNum!==O||s.index!==k})(x,y,v,M),b&&(function(C,D,W,k){let N={},B=D.attributes,O=0,F=W.getAttributes();for(let V in F)if(F[V].location>=0){let I=B[V];I===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(I=C.instanceColor));let A={};A.attribute=I,I&&I.data&&(A.data=I.data),N[V]=A,O++}s.attributes=N,s.attributesNum=O,s.index=k})(x,y,v,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(C,D,W,k){h();let N=k.attributes,B=W.getAttributes(),O=D.defaultAttributeValues;for(let F in B){let V=B[F];if(V.location>=0){let I=N[F];if(I===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(I=C.instanceColor)),I!==void 0){let A=I.normalized,j=I.itemSize,J=e.get(I);if(J===void 0)continue;let q=J.buffer,ne=J.type,Y=J.bytesPerElement,$=ne===r.INT||ne===r.UNSIGNED_INT||I.gpuType===No;if(I.isInterleavedBufferAttribute){let te=I.data,ue=te.stride,Q=I.offset;if(te.isInstancedInterleavedBuffer){for(let T=0;T<V.locationSize;T++)d(V.location+T,te.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let T=0;T<V.locationSize;T++)u(V.location+T);r.bindBuffer(r.ARRAY_BUFFER,q);for(let T=0;T<V.locationSize;T++)m(V.location+T,j/V.locationSize,ne,A,ue*Y,(Q+j/V.locationSize*T)*Y,$)}else{if(I.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)d(V.location+te,I.meshPerAttribute);C.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let te=0;te<V.locationSize;te++)u(V.location+te);r.bindBuffer(r.ARRAY_BUFFER,q);for(let te=0;te<V.locationSize;te++)m(V.location+te,j/V.locationSize,ne,A,j*Y,j/V.locationSize*te*Y,$)}}else if(O!==void 0){let A=O[F];if(A!==void 0)switch(A.length){case 2:r.vertexAttrib2fv(V.location,A);break;case 3:r.vertexAttrib3fv(V.location,A);break;case 4:r.vertexAttrib4fv(V.location,A);break;default:r.vertexAttrib1fv(V.location,A)}}}}p()})(x,g,v,y),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let x in n){let g=n[x];for(let v in g){let y=g[v];for(let M in y)c(y[M].object),delete y[M];delete g[v]}delete n[x]}},releaseStatesOfGeometry:function(x){if(n[x.id]===void 0)return;let g=n[x.id];for(let v in g){let y=g[v];for(let M in y)c(y[M].object),delete y[M];delete g[v]}delete n[x.id]},releaseStatesOfProgram:function(x){for(let g in n){let v=n[g];if(v[x.id]===void 0)continue;let y=v[x.id];for(let M in y)c(y[M].object),delete y[M];delete v[x.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Hf(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function Wf(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===kt||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Gt&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==rn&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Xf(r){let e=this,t=null,n=0,i=!1,s=!1,a=new nn,o=new Ie,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=c.value,p!==!0||_===null){let f=d+4*m,x=u.matrixWorldInverse;o.getNormalMatrix(x),(_===null||_.length<f)&&(_=new Float32Array(f));for(let g=0,v=d;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(x,o),a.normal.toArray(_,v),_[v+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=s?0:n,g=4*x,v=f.clippingState||null;c.value=v,v=l(p,u,g,d);for(let y=0;y!==g;++y)v[y]=t[y];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function jf(r){let e=new WeakMap;function t(i,s){return s===Lo?i.mapping=Gr:s===Do&&(i.mapping=Xi),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Lo||s===Do){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new ja(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Cd=[.125,.215,.35,.446,.526,.582],Js=20,Kc=new Wi,Rd=new ye,$c=null,Qc=0,eh=0,th=!1,Ki=(1+Math.sqrt(5))/2,Hr=1/Ki,Id=[new P(-Ki,Hr,0),new P(Ki,Hr,0),new P(-Hr,0,Ki),new P(Hr,0,Ki),new P(0,Ki,-Hr),new P(0,Ki,Hr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],qf=new P,Xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=qf}=s;$c=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($c,Qc,eh),this._renderer.xr.enabled=th,e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gr||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Cn,format:kt,colorSpace:Fi,depthBuffer:!1},i=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+Cd.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=Cd[d-a+4-1]:d===0&&(m=0),l.push(m);let _=1/(p-2),f=-_,x=1+_,g=[f,f,x,f,x,x,f,f,x,x,f,x],v=6,y=6,M=3,b=2,E=1,C=new Float32Array(M*y*v),D=new Float32Array(b*y*v),W=new Float32Array(E*y*v);for(let N=0;N<v;N++){let B=N%3*2/3-1,O=N>2?0:-1,F=[B,O,0,B+2/3,O,0,B+2/3,O+1,0,B,O,0,B+2/3,O+1,0,B,O+1,0];C.set(F,M*y*N),D.set(g,b*y*N);let V=[N,N,N,N,N,N];W.set(V,E*y*N)}let k=new He;k.setAttribute("position",new Mt(C,M)),k.setAttribute("uv",new Mt(D,b)),k.setAttribute("faceIndex",new Mt(W,E)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(Js),h=new P(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Kc)}_sceneToCubeUV(e,t,n,i,s){let a=new yt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Rd),l.toneMapping=Hn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new lt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),p=new Be(new Dt,d),m=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,m=!0):(d.color.copy(Rd),m=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):x===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let g=this._cubeSize;Xo(i,x*g,f>2?g:0,g,g),l.setRenderTarget(i),m&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Gr||e.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Be(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Xo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Kc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Id[(i-s-1)%Id.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Be(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):Js;_>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],x=0;for(let y=0;y<Js;++y){let M=y/m,b=Math.exp(-M*M/2);f.push(b),y===0?x+=b:y<_&&(x+=2*b)}for(let y=0;y<f.length;y++)f[y]=f[y]/x;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let v=this._sizeLods[i];Xo(t,3*v*(i>g-4?i-g+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,Kc)}};function Pd(r,e,t){let n=new Bt(r,e,t);return n.texture.mapping=Xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Ld(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Dd(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Yf(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Lo||s===Do,o=s===Gr||s===Xi;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Xr(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Xr(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Zf(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jf(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,x=_.length;f<x;f+=3){let g=_[f+0],v=_[f+1],y=_[f+2];l.push(g,v,v,y,y,g)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,x=_.length/3-1;f<x;f+=3){let g=f+0,v=f+1,y=f+2;l.push(g,v,v,y,y,g)}}}let p=new(jc(l)?Ms:Bi)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function Kf(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function $f(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Qf(r,e,t){let n=new WeakMap,i=new Ze;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),m===!0&&(g=3);let v=a.attributes.position.count*g,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*y*4*h),b=new _s(M,v,y,h);b.type=rn,b.needsUpdate=!0;let E=4*g;for(let D=0;D<h;D++){let W=_[D],k=f[D],N=x[D],B=v*y*4*D;for(let O=0;O<W.count;O++){let F=O*E;d===!0&&(i.fromBufferAttribute(W,O),M[B+F+0]=i.x,M[B+F+1]=i.y,M[B+F+2]=i.z,M[B+F+3]=0),p===!0&&(i.fromBufferAttribute(k,O),M[B+F+4]=i.x,M[B+F+5]=i.y,M[B+F+6]=i.z,M[B+F+7]=0),m===!0&&(i.fromBufferAttribute(N,O),M[B+F+8]=i.x,M[B+F+9]=i.y,M[B+F+10]=i.z,M[B+F+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new oe(v,y)},n.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function em(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var $d=new Ct,Ud=new Es(1,1),Qd=new _s,ep=new Wa,tp=new bs,Nd=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function jr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Nd[i];if(s===void 0&&(s=new Float32Array(i),Nd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function gt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Yo(r,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function tm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2fv(this.addr,e),vt(t,e)}}function im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;r.uniform3fv(this.addr,e),vt(t,e)}}function rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4fv(this.addr,e),vt(t,e)}}function sm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,n))return;zd.set(n),r.uniformMatrix2fv(this.addr,!1,zd),vt(t,n)}}function am(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,n))return;Bd.set(n),r.uniformMatrix3fv(this.addr,!1,Bd),vt(t,n)}}function om(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,n))return;Od.set(n),r.uniformMatrix4fv(this.addr,!1,Od),vt(t,n)}}function lm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function cm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2iv(this.addr,e),vt(t,e)}}function hm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3iv(this.addr,e),vt(t,e)}}function um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4iv(this.addr,e),vt(t,e)}}function dm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function pm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2uiv(this.addr,e),vt(t,e)}}function fm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3uiv(this.addr,e),vt(t,e)}}function mm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4uiv(this.addr,e),vt(t,e)}}function gm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Ud.compareFunction=Wc,s=Ud):s=$d,t.setTexture2D(e||s,i)}function vm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ep,i)}function xm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tp,i)}function _m(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qd,i)}function ym(r,e){r.uniform1fv(this.addr,e)}function Mm(r,e){let t=jr(e,this.size,2);r.uniform2fv(this.addr,t)}function bm(r,e){let t=jr(e,this.size,3);r.uniform3fv(this.addr,t)}function Sm(r,e){let t=jr(e,this.size,4);r.uniform4fv(this.addr,t)}function Tm(r,e){let t=jr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function wm(r,e){let t=jr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Em(r,e){let t=jr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Am(r,e){r.uniform1iv(this.addr,e)}function Cm(r,e){r.uniform2iv(this.addr,e)}function Rm(r,e){r.uniform3iv(this.addr,e)}function Im(r,e){r.uniform4iv(this.addr,e)}function Pm(r,e){r.uniform1uiv(this.addr,e)}function Lm(r,e){r.uniform2uiv(this.addr,e)}function Dm(r,e){r.uniform3uiv(this.addr,e)}function Um(r,e){r.uniform4uiv(this.addr,e)}function Nm(r,e,t){let n=this.cache,i=e.length,s=Yo(t,i);gt(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||$d,s[a])}function Fm(r,e,t){let n=this.cache,i=e.length,s=Yo(t,i);gt(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ep,s[a])}function Om(r,e,t){let n=this.cache,i=e.length,s=Yo(t,i);gt(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||tp,s[a])}function Bm(r,e,t){let n=this.cache,i=e.length,s=Yo(t,i);gt(n,s)||(r.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Qd,s[a])}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return rm;case 35674:return sm;case 35675:return am;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return pm;case 36295:return fm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return _m}})(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return ym;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return Tm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}})(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Gd(r,e){r.seq.push(e),r.map[e.id]=e}function zm(r,e,t){let n=r.name,i=n.length;for(nh.lastIndex=0;;){let s=nh.exec(n),a=nh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Gd(t,l===void 0?new ih(o,r,e):new rh(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new sh(o),Gd(t,h)),t=h}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);zm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function kd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Gm=0,Vd=new Ie;function Hd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function km(r,e){let t=(function(n){We._getMatrix(Vd,We.workingColorSpace,n);let i=`mat3( ${Vd.elements.map(s=>s.toFixed(4))} )`;switch(We.getTransfer(n)){case vs:return[i,"LinearTransferOETF"];case Ye:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vm(r,e){let t;switch(e){case $u:t="Linear";break;case Qu:t="Reinhard";break;case ed:t="Cineon";break;case td:t="ACESFilmic";break;case id:t="AgX";break;case rd:t="Neutral";break;case nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new P;function Hm(){return We.getLuminanceCoefficients(jo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${jo.x.toFixed(4)}, ${jo.y.toFixed(4)}, ${jo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ks(r){return r!==""}function Wd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(r){return r.replace(Wm,jm)}var Xm=new Map;function jm(r,e){let t=Le[e];if(t===void 0){let n=Xm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ah(t)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(r){return r.replace(qm,Ym)}function Ym(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function qd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zm(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(k){let N="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===ks?N="SHADOWMAP_TYPE_PCF":k.shadowMapType===Cu?N="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===An&&(N="SHADOWMAP_TYPE_VSM"),N})(t),l=(function(k){let N="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Gr:case Xi:N="ENVMAP_TYPE_CUBE";break;case Xs:N="ENVMAP_TYPE_CUBE_UV"}return N})(t),h=(function(k){let N="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===Xi&&(N="ENVMAP_MODE_REFRACTION"),N})(t),u=(function(k){let N="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case Zu:N="ENVMAP_BLENDING_MULTIPLY";break;case Ju:N="ENVMAP_BLENDING_MIX";break;case Ku:N="ENVMAP_BLENDING_ADD"}return N})(t),d=(function(k){let N=k.envMapCubeUVHeight;if(N===null)return null;let B=Math.log2(N)-2,O=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:O,maxMip:B}})(t),p=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)})(t),m=(function(k){let N=[];for(let B in k){let O=k[B];O!==!1&&N.push("#define "+B+" "+O)}return N.join(`
`)})(s),_=i.createProgram(),f,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),f.length>0&&(f+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),x.length>0&&(x+=`
`)):(f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),x=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Le.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,km("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=ah(a),a=Wd(a,t),a=Xd(a,t),o=ah(o),o=Wd(o,t),o=Xd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["#define varying in",t.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+f+a,y=g+x+o,M=kd(i,i.VERTEX_SHADER,v),b=kd(i,i.FRAGMENT_SHADER,y);function E(k){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(b)||"",F=N.trim(),V=B.trim(),I=O.trim(),A=!0,j=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(A=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,M,b);else{let J=Hd(i,M,"vertex"),q=Hd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+F+`
`+J+`
`+q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):V!==""&&I!==""||(j=!1);j&&(k.diagnostics={runnable:A,programLog:F,vertexShader:{log:V,prefix:f},fragmentShader:{log:I,prefix:x}})}i.deleteShader(M),i.deleteShader(b),C=new Wr(i,_),D=(function(N,B){let O={},F=N.getProgramParameter(B,N.ACTIVE_ATTRIBUTES);for(let V=0;V<F;V++){let I=N.getActiveAttrib(B,V),A=I.name,j=1;I.type===N.FLOAT_MAT2&&(j=2),I.type===N.FLOAT_MAT3&&(j=3),I.type===N.FLOAT_MAT4&&(j=4),O[A]={type:I.type,location:N.getAttribLocation(B,A),locationSize:j}}return O})(i,_)}let C,D;i.attachShader(_,M),i.attachShader(_,b),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return C===void 0&&E(this),C},this.getAttributes=function(){return D===void 0&&E(this),D};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=i.getProgramParameter(_,37297)),W},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}var Jm=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=Jm++,this.code=e,this.usedTimes=0}};function Km(r,e,t,n,i,s,a){let o=new ys,c=new oh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,x,g,v,y){let M=v.fog,b=y.geometry,E=f.isMeshStandardMaterial?v.environment:null,C=(f.isMeshStandardMaterial?t:e).get(f.envMap||E),D=C&&C.mapping===Xs?C.image.height:null,W=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=k!==void 0?k.length:0,B,O,F,V,I=0;if(b.morphAttributes.position!==void 0&&(I=1),b.morphAttributes.normal!==void 0&&(I=2),b.morphAttributes.color!==void 0&&(I=3),W){let wt=Rn[W];B=wt.vertexShader,O=wt.fragmentShader}else B=f.vertexShader,O=f.fragmentShader,c.update(f),F=c.getVertexShaderID(f),V=c.getFragmentShaderID(f);let A=r.getRenderTarget(),j=r.state.buffers.depth.getReversed(),J=y.isInstancedMesh===!0,q=y.isBatchedMesh===!0,ne=!!f.map,Y=!!f.matcap,$=!!C,te=!!f.aoMap,ue=!!f.lightMap,Q=!!f.bumpMap,T=!!f.normalMap,w=!!f.displacementMap,G=!!f.emissiveMap,U=!!f.metalnessMap,S=!!f.roughnessMap,R=f.anisotropy>0,H=f.clearcoat>0,z=f.dispersion>0,ie=f.iridescence>0,Z=f.sheen>0,K=f.transmission>0,ce=R&&!!f.anisotropyMap,pe=H&&!!f.clearcoatMap,he=H&&!!f.clearcoatNormalMap,xe=H&&!!f.clearcoatRoughnessMap,Se=ie&&!!f.iridescenceMap,we=ie&&!!f.iridescenceThicknessMap,ze=Z&&!!f.sheenColorMap,Xe=Z&&!!f.sheenRoughnessMap,je=!!f.specularMap,me=!!f.specularColorMap,Ee=!!f.specularIntensityMap,Oe=K&&!!f.transmissionMap,Tt=K&&!!f.thicknessMap,Me=!!f.gradientMap,qe=!!f.alphaMap,Ge=f.alphaTest>0,hn=!!f.alphaHash,In=!!f.extensions,X=Hn;f.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(X=r.toneMapping));let xt={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:B,fragmentShader:O,defines:f.defines,customVertexShaderID:F,customFragmentShaderID:V,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:q,batchingColor:q&&y._colorsTexture!==null,instancing:J,instancingColor:J&&y.instanceColor!==null,instancingMorph:J&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:A===null?r.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fi,alphaToCoverage:!!f.alphaToCoverage,map:ne,matcap:Y,envMap:$,envMapMode:$&&C.mapping,envMapCubeUVHeight:D,aoMap:te,lightMap:ue,bumpMap:Q,normalMap:T,displacementMap:d&&w,emissiveMap:G,normalMapObjectSpace:T&&f.normalMapType===dd,normalMapTangentSpace:T&&f.normalMapType===ud,metalnessMap:U,roughnessMap:S,anisotropy:R,anisotropyMap:ce,clearcoat:H,clearcoatMap:pe,clearcoatNormalMap:he,clearcoatRoughnessMap:xe,dispersion:z,iridescence:ie,iridescenceMap:Se,iridescenceThicknessMap:we,sheen:Z,sheenColorMap:ze,sheenRoughnessMap:Xe,specularMap:je,specularColorMap:me,specularIntensityMap:Ee,transmission:K,transmissionMap:Oe,thicknessMap:Tt,gradientMap:Me,opaque:f.transparent===!1&&f.blending===Vs&&f.alphaToCoverage===!1,alphaMap:qe,alphaTest:Ge,alphaHash:hn,combine:f.combine,mapUv:ne&&_(f.map.channel),aoMapUv:te&&_(f.aoMap.channel),lightMapUv:ue&&_(f.lightMap.channel),bumpMapUv:Q&&_(f.bumpMap.channel),normalMapUv:T&&_(f.normalMap.channel),displacementMapUv:w&&_(f.displacementMap.channel),emissiveMapUv:G&&_(f.emissiveMap.channel),metalnessMapUv:U&&_(f.metalnessMap.channel),roughnessMapUv:S&&_(f.roughnessMap.channel),anisotropyMapUv:ce&&_(f.anisotropyMap.channel),clearcoatMapUv:pe&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(f.sheenRoughnessMap.channel),specularMapUv:je&&_(f.specularMap.channel),specularColorMapUv:me&&_(f.specularColorMap.channel),specularIntensityMapUv:Ee&&_(f.specularIntensityMap.channel),transmissionMapUv:Oe&&_(f.transmissionMap.channel),thicknessMapUv:Tt&&_(f.thicknessMap.channel),alphaMapUv:qe&&_(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(T||R),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!b.attributes.uv&&(ne||qe),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:y.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:I,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:X,decodeVideoTexture:ne&&f.map.isVideoTexture===!0&&We.getTransfer(f.map.colorSpace)===Ye,decodeVideoTextureEmissive:G&&f.emissiveMap.isVideoTexture===!0&&We.getTransfer(f.emissiveMap.colorSpace)===Ye,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===mt,flipSided:f.side===Ut,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:In&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(In&&f.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)x.push(g),x.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)})(x,f),(function(g,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),g.push(o.mask)})(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],g;if(x){let v=Rn[x];g=Sd.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,x){let g;for(let v=0,y=h.length;v<y;v++){let M=h[v];if(M.cacheKey===x){g=M,++g.usedTimes;break}}return g===void 0&&(g=new Zm(r,x,f,s),h.push(g)),g},releaseProgram:function(f){if(--f.usedTimes===0){let x=h.indexOf(f);h[x]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function $m(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function Qm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Yd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Zd(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Qm),n.length>1&&n.sort(o||Yd),i.length>1&&i.sort(o||Yd)}}}function e0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Zd,r.set(e,[i])):t>=n.length?(i=new Zd,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function t0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ye};break;case"SpotLight":t={position:new P,direction:new P,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new P,halfWidth:new P,halfHeight:new P}}return r[e.id]=t,t}}}var n0=0;function i0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function r0(r){let e=new t0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new P);let i=new P,s=new be,a=new be;return{setup:function(o){let c=0,l=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,d=0,p=0,m=0,_=0,f=0,x=0,g=0,v=0,y=0,M=0;o.sort(i0);for(let E=0,C=o.length;E<C;E++){let D=o[E],W=D.color,k=D.intensity,N=D.distance,B=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=W.r*k,l+=W.g*k,h+=W.b*k;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],k);M++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=D.shadow.matrix,f++}n.directional[u]=O,u++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(W).multiplyScalar(k),O.distance=N,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[p]=O;let F=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,F.updateMatrices(D),D.castShadow&&y++),n.spotLightMatrix[p]=F.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[p]=V,n.spotShadowMap[p]=B,g++}p++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(W).multiplyScalar(k),O.halfWidth.set(.5*D.width,0,0),O.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=O,m++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let F=D.shadow,V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=B,n.pointShadowMatrix[d]=D.shadow.matrix,x++}n.point[d]=O,d++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(k),O.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=O,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===_&&b.numDirectionalShadows===f&&b.numPointShadows===x&&b.numSpotShadows===g&&b.numSpotMaps===v&&b.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=_,b.numDirectionalShadows=f,b.numPointShadows=x,b.numSpotShadows=g,b.numSpotMaps=v,b.numLightProbes=M,n.version=n0++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,m=c.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let x=o[_];if(x.isDirectionalLight){let g=n.directional[l];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),l++}else if(x.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),u++}else if(x.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(x.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),p++}}},state:n}}function Jd(r){let e=new r0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function s0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Jd(r),e.set(t,[s])):n>=i.length?(s=new Jd(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function a0(r,e,t){let n=new li,i=new oe,s=new oe,a=new Ze,o=new po({depthPacking:hd}),c=new fo,l={},h=t.maxTextureSize,u={[pi]:Ut,[Ut]:pi,[mt]:mt},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let x=this.type;function g(b,E){let C=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bt(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(E,null,C,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(E,null,C,p,_,null)}function v(b,E,C,D){let W=null,k=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)W=k;else if(W=C.isPointLight===!0?c:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=W.uuid,B=E.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let F=O[B];F===void 0&&(F=W.clone(),O[B]=F,E.addEventListener("dispose",M)),W=F}return W.visible=E.visible,W.wireframe=E.wireframe,W.side=D===An?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],W.alphaMap=E.alphaMap,W.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,W.map=E.map,W.clipShadows=E.clipShadows,W.clippingPlanes=E.clippingPlanes,W.clipIntersection=E.clipIntersection,W.displacementMap=E.displacementMap,W.displacementScale=E.displacementScale,W.displacementBias=E.displacementBias,W.wireframeLinewidth=E.wireframeLinewidth,W.linewidth=E.linewidth,C.isPointLight===!0&&W.isMeshDistanceMaterial===!0&&(r.properties.get(W).light=C),W}function y(b,E,C,D,W){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&W===An)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let N=e.update(b),B=b.material;if(Array.isArray(B)){let O=N.groups;for(let F=0,V=O.length;F<V;F++){let I=O[F],A=B[I.materialIndex];if(A&&A.visible){let j=v(b,A,D,W);b.onBeforeShadow(r,b,E,C,N,j,I),r.renderBufferDirect(C,null,N,j,b,I),b.onAfterShadow(r,b,E,C,N,j,I)}}}else if(B.visible){let O=v(b,B,D,W);b.onBeforeShadow(r,b,E,C,N,O,null),r.renderBufferDirect(C,null,N,O,b,null),b.onAfterShadow(r,b,E,C,N,O,null)}}let k=b.children;for(let N=0,B=k.length;N<B;N++)y(k[N],E,C,D,W)}function M(b){b.target.removeEventListener("dispose",M);for(let E in l){let C=l[E],D=b.target.uuid;D in C&&(C[D].dispose(),delete C[D])}}this.render=function(b,E,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let D=r.getRenderTarget(),W=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),N=r.state;N.setBlending(fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=x!==An&&this.type===An,O=x===An&&this.type!==An;for(let F=0,V=b.length;F<V;F++){let I=b[F],A=I.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);let j=A.getFrameExtents();if(i.multiply(j),s.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,A.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,A.mapSize.y=s.y)),A.map===null||B===!0||O===!0){let q=this.type!==An?{minFilter:En,magFilter:En}:{};A.map!==null&&A.map.dispose(),A.map=new Bt(i.x,i.y,q),A.map.texture.name=I.name+".shadowMap",A.camera.updateProjectionMatrix()}r.setRenderTarget(A.map),r.clear();let J=A.getViewportCount();for(let q=0;q<J;q++){let ne=A.getViewport(q);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),N.viewport(a),A.updateMatrices(I,q),n=A.getFrustum(),y(E,C,A.camera,I,this.type)}A.isPointLightShadow!==!0&&this.type===An&&g(A,C),A.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(D,W,k)}}var o0={[wo]:Eo,[Ao]:Io,[Co]:Po,[Ws]:Ro,[Eo]:wo,[Io]:Ao,[Po]:Co,[Ro]:Ws};function l0(r,e){let t=new function(){let S=!1,R=new Ze,H=null,z=new Ze(0,0,0,0);return{setMask:function(ie){H===ie||S||(r.colorMask(ie,ie,ie,ie),H=ie)},setLocked:function(ie){S=ie},setClear:function(ie,Z,K,ce,pe){pe===!0&&(ie*=ce,Z*=ce,K*=ce),R.set(ie,Z,K,ce),z.equals(R)===!1&&(r.clearColor(ie,Z,K,ce),z.copy(R))},reset:function(){S=!1,H=null,z.set(-1,0,0,0)}}},n=new function(){let S=!1,R=!1,H=null,z=null,ie=null;return{setReversed:function(Z){if(R!==Z){let K=e.get("EXT_clip_control");Z?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),R=Z;let ce=ie;ie=null,this.setClear(ce)}},getReversed:function(){return R},setTest:function(Z){Z?$(r.DEPTH_TEST):te(r.DEPTH_TEST)},setMask:function(Z){H===Z||S||(r.depthMask(Z),H=Z)},setFunc:function(Z){if(R&&(Z=o0[Z]),z!==Z){switch(Z){case wo:r.depthFunc(r.NEVER);break;case Eo:r.depthFunc(r.ALWAYS);break;case Ao:r.depthFunc(r.LESS);break;case Ws:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Ro:r.depthFunc(r.GEQUAL);break;case Io:r.depthFunc(r.GREATER);break;case Po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}z=Z}},setLocked:function(Z){S=Z},setClear:function(Z){ie!==Z&&(R&&(Z=1-Z),r.clearDepth(Z),ie=Z)},reset:function(){S=!1,H=null,z=null,ie=null,R=!1}}},i=new function(){let S=!1,R=null,H=null,z=null,ie=null,Z=null,K=null,ce=null,pe=null;return{setTest:function(he){S||(he?$(r.STENCIL_TEST):te(r.STENCIL_TEST))},setMask:function(he){R===he||S||(r.stencilMask(he),R=he)},setFunc:function(he,xe,Se){H===he&&z===xe&&ie===Se||(r.stencilFunc(he,xe,Se),H=he,z=xe,ie=Se)},setOp:function(he,xe,Se){Z===he&&K===xe&&ce===Se||(r.stencilOp(he,xe,Se),Z=he,K=xe,ce=Se)},setLocked:function(he){S=he},setClear:function(he){pe!==he&&(r.clearStencil(he),pe=he)},reset:function(){S=!1,R=null,H=null,z=null,ie=null,Z=null,K=null,ce=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,x=null,g=null,v=null,y=new ye(0,0,0),M=0,b=!1,E=null,C=null,D=null,W=null,k=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,O=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=O>=2);let V=null,I={},A=r.getParameter(r.SCISSOR_BOX),j=r.getParameter(r.VIEWPORT),J=new Ze().fromArray(A),q=new Ze().fromArray(j);function ne(S,R,H,z){let ie=new Uint8Array(4),Z=r.createTexture();r.bindTexture(S,Z),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let K=0;K<H;K++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(R,0,r.RGBA,1,1,z,0,r.RGBA,r.UNSIGNED_BYTE,ie):r.texImage2D(R+K,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ie);return Z}let Y={};function $(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function te(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}Y[r.TEXTURE_2D]=ne(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=ne(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=ne(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=ne(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),$(r.DEPTH_TEST),n.setFunc(Ws),w(!1),G(ac),$(r.CULL_FACE),T(fi);let ue={[zr]:r.FUNC_ADD,[Iu]:r.FUNC_SUBTRACT,[Pu]:r.FUNC_REVERSE_SUBTRACT};ue[Lu]=r.MIN,ue[Du]=r.MAX;let Q={[Uu]:r.ZERO,[Nu]:r.ONE,[Fu]:r.SRC_COLOR,[Bu]:r.SRC_ALPHA,[Wu]:r.SRC_ALPHA_SATURATE,[Vu]:r.DST_COLOR,[Gu]:r.DST_ALPHA,[Ou]:r.ONE_MINUS_SRC_COLOR,[zu]:r.ONE_MINUS_SRC_ALPHA,[Hu]:r.ONE_MINUS_DST_COLOR,[ku]:r.ONE_MINUS_DST_ALPHA,[Xu]:r.CONSTANT_COLOR,[ju]:r.ONE_MINUS_CONSTANT_COLOR,[qu]:r.CONSTANT_ALPHA,[Yu]:r.ONE_MINUS_CONSTANT_ALPHA};function T(S,R,H,z,ie,Z,K,ce,pe,he){if(S!==fi){if(d===!1&&($(r.BLEND),d=!0),S===Ru)ie=ie||R,Z=Z||H,K=K||z,R===m&&ie===x||(r.blendEquationSeparate(ue[R],ue[ie]),m=R,x=ie),H===_&&z===f&&Z===g&&K===v||(r.blendFuncSeparate(Q[H],Q[z],Q[Z],Q[K]),_=H,f=z,g=Z,v=K),ce.equals(y)!==!1&&pe===M||(r.blendColor(ce.r,ce.g,ce.b,pe),y.copy(ce),M=pe),p=S,b=!1;else if(S!==p||he!==b){if(m===zr&&x===zr||(r.blendEquation(r.FUNC_ADD),m=zr,x=zr),he)switch(S){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hs:r.blendFunc(r.ONE,r.ONE);break;case oc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Hs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,f=null,g=null,v=null,y.set(0,0,0),M=0,p=S,b=he}}else d===!0&&(te(r.BLEND),d=!1)}function w(S){E!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),E=S)}function G(S){S!==Eu?($(r.CULL_FACE),S!==C&&(S===ac?r.cullFace(r.BACK):S===Au?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):te(r.CULL_FACE),C=S}function U(S,R,H){S?($(r.POLYGON_OFFSET_FILL),W===R&&k===H||(r.polygonOffset(R,H),W=R,k=H)):te(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:$,disable:te,bindFramebuffer:function(S,R){return c[S]!==R&&(r.bindFramebuffer(S,R),c[S]=R,S===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=R),S===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(S,R){let H=h,z=!1;if(S){H=l.get(R),H===void 0&&(H=[],l.set(R,H));let ie=S.textures;if(H.length!==ie.length||H[0]!==r.COLOR_ATTACHMENT0){for(let Z=0,K=ie.length;Z<K;Z++)H[Z]=r.COLOR_ATTACHMENT0+Z;H.length=ie.length,z=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,z=!0);z&&r.drawBuffers(H)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:T,setMaterial:function(S,R){S.side===mt?te(r.CULL_FACE):$(r.CULL_FACE);let H=S.side===Ut;R&&(H=!H),w(H),S.blending===Vs&&S.transparent===!1?T(fi):T(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let z=S.stencilWrite;i.setTest(z),z&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),U(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?$(r.SAMPLE_ALPHA_TO_COVERAGE):te(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:G,setLineWidth:function(S){S!==D&&(B&&r.lineWidth(S),D=S)},setPolygonOffset:U,setScissorTest:function(S){S?$(r.SCISSOR_TEST):te(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+N-1),V!==S&&(r.activeTexture(S),V=S)},bindTexture:function(S,R,H){H===void 0&&(H=V===null?r.TEXTURE0+N-1:V);let z=I[H];z===void 0&&(z={type:void 0,texture:void 0},I[H]=z),z.type===S&&z.texture===R||(V!==H&&(r.activeTexture(H),V=H),r.bindTexture(S,R||Y[S]),z.type=S,z.texture=R)},unbindTexture:function(){let S=I[V];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,R){let H=a.get(R);H===void 0&&(H=new WeakMap,a.set(R,H));let z=H.get(S);z===void 0&&(z=r.getUniformBlockIndex(R,S.name),H.set(S,z))},uniformBlockBinding:function(S,R){let H=a.get(R).get(S);s.get(R)!==H&&(r.uniformBlockBinding(R,H,S.__bindingPointIndex),s.set(R,H))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){J.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),J.copy(S))},viewport:function(S){q.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),q.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},V=null,I={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,x=null,g=null,v=null,y=new ye(0,0,0),M=0,b=!1,E=null,C=null,D=null,W=null,k=null,J.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function c0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new oe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):Ar("canvas")}function _(T,w,G){let U=1,S=Q(T);if((S.width>G||S.height>G)&&(U=G/Math.max(S.width,S.height)),U<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let R=Math.floor(U*S.width),H=Math.floor(U*S.height);u===void 0&&(u=m(R,H));let z=w?m(R,H):u;return z.width=R,z.height=H,z.getContext("2d").drawImage(T,0,0,R,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+R+"x"+H+")."),z}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),T}return T}function f(T){return T.generateMipmaps}function x(T){r.generateMipmap(T)}function g(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(T,w,G,U,S=!1){if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let R=w;if(w===r.RED&&(G===r.FLOAT&&(R=r.R32F),G===r.HALF_FLOAT&&(R=r.R16F),G===r.UNSIGNED_BYTE&&(R=r.R8)),w===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(R=r.R8UI),G===r.UNSIGNED_SHORT&&(R=r.R16UI),G===r.UNSIGNED_INT&&(R=r.R32UI),G===r.BYTE&&(R=r.R8I),G===r.SHORT&&(R=r.R16I),G===r.INT&&(R=r.R32I)),w===r.RG&&(G===r.FLOAT&&(R=r.RG32F),G===r.HALF_FLOAT&&(R=r.RG16F),G===r.UNSIGNED_BYTE&&(R=r.RG8)),w===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(R=r.RG8UI),G===r.UNSIGNED_SHORT&&(R=r.RG16UI),G===r.UNSIGNED_INT&&(R=r.RG32UI),G===r.BYTE&&(R=r.RG8I),G===r.SHORT&&(R=r.RG16I),G===r.INT&&(R=r.RG32I)),w===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(R=r.RGB8UI),G===r.UNSIGNED_SHORT&&(R=r.RGB16UI),G===r.UNSIGNED_INT&&(R=r.RGB32UI),G===r.BYTE&&(R=r.RGB8I),G===r.SHORT&&(R=r.RGB16I),G===r.INT&&(R=r.RGB32I)),w===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(R=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(R=r.RGBA16UI),G===r.UNSIGNED_INT&&(R=r.RGBA32UI),G===r.BYTE&&(R=r.RGBA8I),G===r.SHORT&&(R=r.RGBA16I),G===r.INT&&(R=r.RGBA32I)),w===r.RGB&&(G===r.UNSIGNED_INT_5_9_9_9_REV&&(R=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(R=r.R11F_G11F_B10F)),w===r.RGBA){let H=S?vs:We.getTransfer(U);G===r.FLOAT&&(R=r.RGBA32F),G===r.HALF_FLOAT&&(R=r.RGBA16F),G===r.UNSIGNED_BYTE&&(R=H===Ye?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(R=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(R=r.RGB5_A1)}return R!==r.R16F&&R!==r.R32F&&R!==r.RG16F&&R!==r.RG32F&&R!==r.RGBA16F&&R!==r.RGBA32F||e.get("EXT_color_buffer_float"),R}function y(T,w){let G;return T?w===null||w===ji||w===Vr?G=r.DEPTH24_STENCIL8:w===rn?G=r.DEPTH32F_STENCIL8:w===kr&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===Vr?G=r.DEPTH_COMPONENT24:w===rn?G=r.DEPTH_COMPONENT32F:w===kr&&(G=r.DEPTH_COMPONENT16),G}function M(T,w){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==En&&T.minFilter!==Ot?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function b(T){let w=T.target;w.removeEventListener("dispose",b),(function(G){let U=n.get(G);if(U.__webglInit===void 0)return;let S=G.source,R=d.get(S);if(R){let H=R[U.__cacheKey];H.usedTimes--,H.usedTimes===0&&C(G),Object.keys(R).length===0&&d.delete(S)}n.remove(G)})(w),w.isVideoTexture&&h.delete(w)}function E(T){let w=T.target;w.removeEventListener("dispose",E),(function(G){let U=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(U.__webglFramebuffer[R]))for(let H=0;H<U.__webglFramebuffer[R].length;H++)r.deleteFramebuffer(U.__webglFramebuffer[R][H]);else r.deleteFramebuffer(U.__webglFramebuffer[R]);U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer[R])}else{if(Array.isArray(U.__webglFramebuffer))for(let R=0;R<U.__webglFramebuffer.length;R++)r.deleteFramebuffer(U.__webglFramebuffer[R]);else r.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&r.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&r.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let R=0;R<U.__webglColorRenderbuffer.length;R++)U.__webglColorRenderbuffer[R]&&r.deleteRenderbuffer(U.__webglColorRenderbuffer[R]);U.__webglDepthRenderbuffer&&r.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let S=G.textures;for(let R=0,H=S.length;R<H;R++){let z=n.get(S[R]);z.__webglTexture&&(r.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(S[R])}n.remove(G)})(w)}function C(T){let w=n.get(T);r.deleteTexture(w.__webglTexture);let G=T.source;delete d.get(G)[w.__cacheKey],a.memory.textures--}let D=0;function W(T,w){let G=n.get(T);if(T.isVideoTexture&&(function(U){let S=a.render.frame;h.get(U)!==S&&(h.set(U,S),U.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let U=T.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(U.complete!==!1)return void I(G,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+w)}let k={[wn]:r.REPEAT,[ai]:r.CLAMP_TO_EDGE,[wr]:r.MIRRORED_REPEAT},N={[En]:r.NEAREST,[ad]:r.NEAREST_MIPMAP_NEAREST,[js]:r.NEAREST_MIPMAP_LINEAR,[Ot]:r.LINEAR,[Uo]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},B={[pd]:r.NEVER,[_d]:r.ALWAYS,[fd]:r.LESS,[Wc]:r.LEQUAL,[md]:r.EQUAL,[xd]:r.GEQUAL,[gd]:r.GREATER,[vd]:r.NOTEQUAL};function O(T,w){if(w.type!==rn||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Ot&&w.magFilter!==Uo&&w.magFilter!==js&&w.magFilter!==Wn&&w.minFilter!==Ot&&w.minFilter!==Uo&&w.minFilter!==js&&w.minFilter!==Wn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(T,r.TEXTURE_WRAP_S,k[w.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,k[w.wrapT]),T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY||r.texParameteri(T,r.TEXTURE_WRAP_R,k[w.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,N[w.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,N[w.minFilter]),w.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,B[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En||w.minFilter!==js&&w.minFilter!==Wn||w.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function F(T,w){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",b));let U=w.source,S=d.get(U);S===void 0&&(S={},d.set(U,S));let R=(function(H){let z=[];return z.push(H.wrapS),z.push(H.wrapT),z.push(H.wrapR||0),z.push(H.magFilter),z.push(H.minFilter),z.push(H.anisotropy),z.push(H.internalFormat),z.push(H.format),z.push(H.type),z.push(H.generateMipmaps),z.push(H.premultiplyAlpha),z.push(H.flipY),z.push(H.unpackAlignment),z.push(H.colorSpace),z.join()})(w);if(R!==T.__cacheKey){S[R]===void 0&&(S[R]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),S[R].usedTimes++;let H=S[T.__cacheKey];H!==void 0&&(S[T.__cacheKey].usedTimes--,H.usedTimes===0&&C(w)),T.__cacheKey=R,T.__webglTexture=S[R].texture}return G}function V(T,w,G){return Math.floor(Math.floor(T/G)/w)}function I(T,w,G){let U=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=r.TEXTURE_3D);let S=F(T,w),R=w.source;t.bindTexture(U,T.__webglTexture,r.TEXTURE0+G);let H=n.get(R);if(R.version!==H.__version||S===!0){t.activeTexture(r.TEXTURE0+G);let z=We.getPrimaries(We.workingColorSpace),ie=w.colorSpace===qi?null:We.getPrimaries(w.colorSpace),Z=w.colorSpace===qi||z===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let K=_(w.image,!1,i.maxTextureSize);K=ue(w,K);let ce=s.convert(w.format,w.colorSpace),pe=s.convert(w.type),he,xe=v(w.internalFormat,ce,pe,w.colorSpace,w.isVideoTexture);O(U,w);let Se=w.mipmaps,we=w.isVideoTexture!==!0,ze=H.__version===void 0||S===!0,Xe=R.dataReady,je=M(w,K);if(w.isDepthTexture)xe=y(w.format===Ys,w.type),ze&&(we?t.texStorage2D(r.TEXTURE_2D,1,xe,K.width,K.height):t.texImage2D(r.TEXTURE_2D,0,xe,K.width,K.height,0,ce,pe,null));else if(w.isDataTexture)if(Se.length>0){we&&ze&&t.texStorage2D(r.TEXTURE_2D,je,xe,Se[0].width,Se[0].height);for(let me=0,Ee=Se.length;me<Ee;me++)he=Se[me],we?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,he.width,he.height,ce,pe,he.data):t.texImage2D(r.TEXTURE_2D,me,xe,he.width,he.height,0,ce,pe,he.data);w.generateMipmaps=!1}else we?(ze&&t.texStorage2D(r.TEXTURE_2D,je,xe,K.width,K.height),Xe&&(function(me,Ee,Oe,Tt){let Me=me.updateRanges;if(Me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Oe,Tt,Ee.data);else{Me.sort((X,xt)=>X.start-xt.start);let qe=0;for(let X=1;X<Me.length;X++){let xt=Me[qe],wt=Me[X],rt=xt.start+xt.count,Ai=V(wt.start,Ee.width,4),Ci=V(xt.start,Ee.width,4);wt.start<=rt+1&&Ai===Ci&&V(wt.start+wt.count-1,Ee.width,4)===Ai?xt.count=Math.max(xt.count,wt.start+wt.count-xt.start):(++qe,Me[qe]=wt)}Me.length=qe+1;let Ge=r.getParameter(r.UNPACK_ROW_LENGTH),hn=r.getParameter(r.UNPACK_SKIP_PIXELS),In=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,Ee.width);for(let X=0,xt=Me.length;X<xt;X++){let wt=Me[X],rt=Math.floor(wt.start/4),Ai=Math.ceil(wt.count/4),Ci=rt%Ee.width,rs=Math.floor(rt/Ee.width),ca=Ai;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ci),r.pixelStorei(r.UNPACK_SKIP_ROWS,rs),t.texSubImage2D(r.TEXTURE_2D,0,Ci,rs,ca,1,Oe,Tt,Ee.data)}me.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Ge),r.pixelStorei(r.UNPACK_SKIP_PIXELS,hn),r.pixelStorei(r.UNPACK_SKIP_ROWS,In)}})(w,K,ce,pe)):t.texImage2D(r.TEXTURE_2D,0,xe,K.width,K.height,0,ce,pe,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&ze&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,xe,Se[0].width,Se[0].height,K.depth);for(let me=0,Ee=Se.length;me<Ee;me++)if(he=Se[me],w.format!==kt)if(ce!==null)if(we){if(Xe)if(w.layerUpdates.size>0){let Oe=Jc(he.width,he.height,w.format,w.type);for(let Tt of w.layerUpdates){let Me=he.data.subarray(Tt*Oe/he.data.BYTES_PER_ELEMENT,(Tt+1)*Oe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,Tt,he.width,he.height,1,ce,Me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,he.width,he.height,K.depth,ce,he.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,me,xe,he.width,he.height,K.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,me,0,0,0,he.width,he.height,K.depth,ce,pe,he.data):t.texImage3D(r.TEXTURE_2D_ARRAY,me,xe,he.width,he.height,K.depth,0,ce,pe,he.data)}else{we&&ze&&t.texStorage2D(r.TEXTURE_2D,je,xe,Se[0].width,Se[0].height);for(let me=0,Ee=Se.length;me<Ee;me++)he=Se[me],w.format!==kt?ce!==null?we?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,me,0,0,he.width,he.height,ce,he.data):t.compressedTexImage2D(r.TEXTURE_2D,me,xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,he.width,he.height,ce,pe,he.data):t.texImage2D(r.TEXTURE_2D,me,xe,he.width,he.height,0,ce,pe,he.data)}else if(w.isDataArrayTexture)if(we){if(ze&&t.texStorage3D(r.TEXTURE_2D_ARRAY,je,xe,K.width,K.height,K.depth),Xe)if(w.layerUpdates.size>0){let me=Jc(K.width,K.height,w.format,w.type);for(let Ee of w.layerUpdates){let Oe=K.data.subarray(Ee*me/K.data.BYTES_PER_ELEMENT,(Ee+1)*me/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ee,K.width,K.height,1,ce,pe,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,pe,K.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,xe,K.width,K.height,K.depth,0,ce,pe,K.data);else if(w.isData3DTexture)we?(ze&&t.texStorage3D(r.TEXTURE_3D,je,xe,K.width,K.height,K.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,pe,K.data)):t.texImage3D(r.TEXTURE_3D,0,xe,K.width,K.height,K.depth,0,ce,pe,K.data);else if(w.isFramebufferTexture){if(ze)if(we)t.texStorage2D(r.TEXTURE_2D,je,xe,K.width,K.height);else{let me=K.width,Ee=K.height;for(let Oe=0;Oe<je;Oe++)t.texImage2D(r.TEXTURE_2D,Oe,xe,me,Ee,0,ce,pe,null),me>>=1,Ee>>=1}}else if(Se.length>0){if(we&&ze){let me=Q(Se[0]);t.texStorage2D(r.TEXTURE_2D,je,xe,me.width,me.height)}for(let me=0,Ee=Se.length;me<Ee;me++)he=Se[me],we?Xe&&t.texSubImage2D(r.TEXTURE_2D,me,0,0,ce,pe,he):t.texImage2D(r.TEXTURE_2D,me,xe,ce,pe,he);w.generateMipmaps=!1}else if(we){if(ze){let me=Q(K);t.texStorage2D(r.TEXTURE_2D,je,xe,me.width,me.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ce,pe,K)}else t.texImage2D(r.TEXTURE_2D,0,xe,ce,pe,K);f(w)&&x(U),H.__version=R.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function A(T,w,G,U,S,R){let H=s.convert(G.format,G.colorSpace),z=s.convert(G.type),ie=v(G.internalFormat,H,z,G.colorSpace),Z=n.get(w),K=n.get(G);if(K.__renderTarget=w,!Z.__hasExternalTextures){let ce=Math.max(1,w.width>>R),pe=Math.max(1,w.height>>R);S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?t.texImage3D(S,R,ie,ce,pe,w.depth,0,H,z,null):t.texImage2D(S,R,ie,ce,pe,0,H,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,U,S,K.__webglTexture,0,$(w)):(S===r.TEXTURE_2D||S>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,U,S,K.__webglTexture,R),t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(T,w,G){if(r.bindRenderbuffer(r.RENDERBUFFER,T),w.depthBuffer){let U=w.depthTexture,S=U&&U.isDepthTexture?U.type:null,R=y(w.stencilBuffer,S),H=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=$(w);te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z,R,w.width,w.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,z,R,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,R,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,T)}else{let U=w.textures;for(let S=0;S<U.length;S++){let R=U[S],H=s.convert(R.format,R.colorSpace),z=s.convert(R.type),ie=v(R.internalFormat,H,z,R.colorSpace),Z=$(w);G&&te(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,ie,w.width,w.height):te(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Z,ie,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ie,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function J(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,T),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(w.depthTexture);G.__renderTarget=w,G.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let U=G.__webglTexture,S=$(w);if(w.depthTexture.format===qs)te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,U,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,U,0);else{if(w.depthTexture.format!==Ys)throw new Error("Unknown depthTexture format");te(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,U,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,U,0)}}function q(T){let w=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let U=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let S=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",S)};U.addEventListener("dispose",S),w.__depthDisposeCallback=S}w.__boundDepthTexture=U}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let U=T.texture.mipmaps;U&&U.length>0?J(w.__webglFramebuffer[0],T):J(w.__webglFramebuffer,T)}else if(G){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=r.createRenderbuffer(),j(w.__webglDepthbuffer[U],T,!1);else{let S=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer[U];r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,R)}}else{let U=T.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),j(w.__webglDepthbuffer,T,!1);else{let S=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,R)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ne=[],Y=[];function $(T){return Math.min(i.maxSamples,T.samples)}function te(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ue(T,w){let G=T.colorSpace,U=T.format,S=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Fi&&G!==qi&&(We.getTransfer(G)===Ye?U===kt&&S===Gt||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=function(){let T=D;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),D+=1,T},this.resetTextureUnits=function(){D=0},this.setTexture2D=W,this.setTexture2DArray=function(T,w){let G=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version?I(G,T,w):t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(T,w){let G=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version?I(G,T,w):t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(T,w){let G=n.get(T);T.version>0&&G.__version!==T.version?(function(U,S,R){if(S.image.length!==6)return;let H=F(U,S),z=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+R);let ie=n.get(z);if(z.version!==ie.__version||H===!0){t.activeTexture(r.TEXTURE0+R);let Z=We.getPrimaries(We.workingColorSpace),K=S.colorSpace===qi?null:We.getPrimaries(S.colorSpace),ce=S.colorSpace===qi||Z===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,xe=[];for(let Me=0;Me<6;Me++)xe[Me]=pe||he?he?S.image[Me].image:S.image[Me]:_(S.image[Me],!0,i.maxCubemapSize),xe[Me]=ue(S,xe[Me]);let Se=xe[0],we=s.convert(S.format,S.colorSpace),ze=s.convert(S.type),Xe=v(S.internalFormat,we,ze,S.colorSpace),je=S.isVideoTexture!==!0,me=ie.__version===void 0||H===!0,Ee=z.dataReady,Oe,Tt=M(S,Se);if(O(r.TEXTURE_CUBE_MAP,S),pe){je&&me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,Xe,Se.width,Se.height);for(let Me=0;Me<6;Me++){Oe=xe[Me].mipmaps;for(let qe=0;qe<Oe.length;qe++){let Ge=Oe[qe];S.format!==kt?we!==null?je?Ee&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Ge.width,Ge.height,we,Ge.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,Xe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Ge.width,Ge.height,we,ze,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,Xe,Ge.width,Ge.height,0,we,ze,Ge.data)}}}else{if(Oe=S.mipmaps,je&&me){Oe.length>0&&Tt++;let Me=Q(xe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,Xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(he){je?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,xe[Me].width,xe[Me].height,we,ze,xe[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Xe,xe[Me].width,xe[Me].height,0,we,ze,xe[Me].data);for(let qe=0;qe<Oe.length;qe++){let Ge=Oe[qe].image[Me].image;je?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,Ge.width,Ge.height,we,ze,Ge.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,Xe,Ge.width,Ge.height,0,we,ze,Ge.data)}}else{je?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,we,ze,xe[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Xe,we,ze,xe[Me]);for(let qe=0;qe<Oe.length;qe++){let Ge=Oe[qe];je?Ee&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,we,ze,Ge.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,Xe,we,ze,Ge.image[Me])}}}f(S)&&x(r.TEXTURE_CUBE_MAP),ie.__version=z.version,S.onUpdate&&S.onUpdate(S)}U.__version=S.version})(G,T,w):t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(T,w,G){let U=n.get(T);w!==void 0&&A(U.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&q(T)},this.setupRenderTarget=function(T){let w=T.texture,G=n.get(T),U=n.get(w);T.addEventListener("dispose",E);let S=T.textures,R=T.isWebGLCubeRenderTarget===!0,H=S.length>1;if(H||(U.__webglTexture===void 0&&(U.__webglTexture=r.createTexture()),U.__version=w.version,a.memory.textures++),R){G.__webglFramebuffer=[];for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[z]=[];for(let ie=0;ie<w.mipmaps.length;ie++)G.__webglFramebuffer[z][ie]=r.createFramebuffer()}else G.__webglFramebuffer[z]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let z=0;z<w.mipmaps.length;z++)G.__webglFramebuffer[z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(H)for(let z=0,ie=S.length;z<ie;z++){let Z=n.get(S[z]);Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture(),a.memory.textures++)}if(T.samples>0&&te(T)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let z=0;z<S.length;z++){let ie=S[z];G.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[z]);let Z=s.convert(ie.format,ie.colorSpace),K=s.convert(ie.type),ce=v(ie.internalFormat,Z,K,ie.colorSpace,T.isXRRenderTarget===!0),pe=$(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,ce,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,G.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),j(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(R){t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture),O(r.TEXTURE_CUBE_MAP,w);for(let z=0;z<6;z++)if(w.mipmaps&&w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)A(G.__webglFramebuffer[z][ie],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,ie);else A(G.__webglFramebuffer[z],T,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);f(w)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let z=0,ie=S.length;z<ie;z++){let Z=S[z],K=n.get(Z),ce=r.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),O(ce,Z),A(G.__webglFramebuffer,T,Z,r.COLOR_ATTACHMENT0+z,ce,0),f(Z)&&x(ce)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(z=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,U.__webglTexture),O(z,w),w.mipmaps&&w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)A(G.__webglFramebuffer[ie],T,w,r.COLOR_ATTACHMENT0,z,ie);else A(G.__webglFramebuffer,T,w,r.COLOR_ATTACHMENT0,z,0);f(w)&&x(z),t.unbindTexture()}T.depthBuffer&&q(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let G=0,U=w.length;G<U;G++){let S=w[G];if(f(S)){let R=g(T),H=n.get(S).__webglTexture;t.bindTexture(R,H),x(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(te(T)===!1){let w=T.textures,G=T.width,U=T.height,S=r.COLOR_BUFFER_BIT,R=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=n.get(T),z=w.length>1;if(z)for(let Z=0;Z<w.length;Z++)t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let ie=T.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let Z=0;Z<w.length;Z++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(S|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(S|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let K=n.get(w[Z]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,K,0)}r.blitFramebuffer(0,0,G,U,0,0,G,U,S,r.NEAREST),c===!0&&(ne.length=0,Y.length=0,ne.push(r.COLOR_ATTACHMENT0+Z),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ne.push(R),Y.push(R),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Y)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let Z=0;Z<w.length;Z++){t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let K=n.get(w[Z]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,K,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let w=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=A,this.useMultisampledRTT=te}function h0(r,e){return{convert:function(t,n=qi){let i,s=We.getTransfer(n);if(t===Gt)return r.UNSIGNED_BYTE;if(t===Fo)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Oo)return r.UNSIGNED_SHORT_5_5_5_1;if(t===dc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===pc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===hc)return r.BYTE;if(t===uc)return r.SHORT;if(t===kr)return r.UNSIGNED_SHORT;if(t===No)return r.INT;if(t===ji)return r.UNSIGNED_INT;if(t===rn)return r.FLOAT;if(t===Cn)return r.HALF_FLOAT;if(t===od)return r.ALPHA;if(t===ld)return r.RGB;if(t===kt)return r.RGBA;if(t===qs)return r.DEPTH_COMPONENT;if(t===Ys)return r.DEPTH_STENCIL;if(t===Bo)return r.RED;if(t===zo)return r.RED_INTEGER;if(t===cd)return r.RG;if(t===fc)return r.RG_INTEGER;if(t===mc)return r.RGBA_INTEGER;if(t===Go||t===ko||t===Vo||t===Ho)if(s===Ye){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Go)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ko)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Vo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ho)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Go)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ko)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Vo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ho)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===gc||t===vc||t===xc||t===_c){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===gc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===vc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===xc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===_c)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===yc||t===Mc||t===bc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===yc||t===Mc)return s===Ye?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===bc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Sc||t===Tc||t===wc||t===Ec||t===Ac||t===Cc||t===Rc||t===Ic||t===Pc||t===Lc||t===Dc||t===Uc||t===Nc||t===Fc){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Sc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Tc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ec)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ac)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Cc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Rc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ic)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Pc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Lc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Dc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Uc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Nc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Fc)return s===Ye?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Oc||t===Bc||t===zc){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Oc)return s===Ye?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Bc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===zc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Gc||t===kc||t===Vc||t===Hc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Gc)return i.COMPRESSED_RED_RGTC1_EXT;if(t===kc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Vc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Hc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Vr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new As(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends Gn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new ch,x={},g=t.getContextAttributes(),v=null,y=null,M=[],b=[],E=new oe,C=null,D=new yt;D.viewport=new Ze;let W=new yt;W.viewport=new Ze;let k=[D,W],N=new To,B=null,O=null;function F(Y){let $=b.indexOf(Y.inputSource);if($===-1)return;let te=M[$];te!==void 0&&(te.update(Y.inputSource,Y.frame,l||a),te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",I);for(let Y=0;Y<M.length;Y++){let $=b[Y];$!==null&&(b[Y]=null,M[Y].disconnect($))}B=null,O=null,f.reset();for(let Y in x)delete x[Y];e.setRenderTarget(v),p=null,d=null,u=null,i=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function I(Y){for(let $=0;$<Y.removed.length;$++){let te=Y.removed[$],ue=b.indexOf(te);ue>=0&&(b[ue]=null,M[ue].disconnect(te))}for(let $=0;$<Y.added.length;$++){let te=Y.added[$],ue=b.indexOf(te);if(ue===-1){for(let T=0;T<M.length;T++){if(T>=b.length){b.push(te),ue=T;break}if(b[T]===null){b[T]=te,ue=T;break}}if(ue===-1)break}let Q=M[ue];Q&&Q.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=M[Y];return $===void 0&&($=new Pr,M[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=M[Y];return $===void 0&&($=new Pr,M[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=M[Y];return $===void 0&&($=new Pr,M[Y]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,te=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=g.stencil?Ys:qs,te=g.stencil?Vr:ji);let Q={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Q),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Bt(d.textureWidth,d.textureHeight,{format:kt,type:Gt,depthTexture:new Es(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Bt(p.framebufferWidth,p.framebufferHeight,{format:kt,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let A=new P,j=new P;function J(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let $=Y.near,te=Y.far;f.texture!==null&&(f.depthNear>0&&($=f.depthNear),f.depthFar>0&&(te=f.depthFar)),N.near=W.near=D.near=$,N.far=W.far=D.far=te,B===N.near&&O===N.far||(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,O=N.far),N.layers.mask=6|Y.layers.mask,D.layers.mask=3&N.layers.mask,W.layers.mask=5&N.layers.mask;let ue=Y.parent,Q=N.cameras;J(N,ue);for(let T=0;T<Q.length;T++)J(Q[T],ue);Q.length===2?(function(T,w,G){A.setFromMatrixPosition(w.matrixWorld),j.setFromMatrixPosition(G.matrixWorld);let U=A.distanceTo(j),S=w.projectionMatrix.elements,R=G.projectionMatrix.elements,H=S[14]/(S[10]-1),z=S[14]/(S[10]+1),ie=(S[9]+1)/S[5],Z=(S[9]-1)/S[5],K=(S[8]-1)/S[0],ce=(R[8]+1)/R[0],pe=H*K,he=H*ce,xe=U/(-K+ce),Se=xe*-K;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Se),T.translateZ(xe),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),S[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let we=H+xe,ze=z+xe,Xe=pe-Se,je=he+(U-Se),me=ie*z/ze*we,Ee=Z*z/ze*we;T.projectionMatrix.makePerspective(Xe,je,me,Ee,we,ze),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(N,D,W):N.projectionMatrix.copy(D.projectionMatrix),(function(T,w,G){G===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(G.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*Er*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(Y,N,ue)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Y){return x[Y]};let q=null,ne=new Kd;ne.setAnimationLoop(function(Y,$){if(h=$.getViewerPose(l||a),m=$,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;te.length!==N.cameras.length&&(N.cameras.length=0,ue=!0);for(let T=0;T<te.length;T++){let w=te[T],G=null;if(p!==null)G=p.getViewport(w);else{let S=u.getViewSubImage(d,w);G=S.viewport,T===0&&(e.setRenderTargetTextures(y,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(y))}let U=k[T];U===void 0&&(U=new yt,U.layers.enable(T),U.viewport=new Ze,k[T]=U),U.matrix.fromArray(w.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(w.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(G.x,G.y,G.width,G.height),T===0&&(N.matrix.copy(U.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ue===!0&&N.cameras.push(U)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let T=u.getDepthInformation(te[0]);T&&T.isValid&&T.texture&&f.init(T,i.renderState)}if(Q&&Q.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<te.length;T++){let w=te[T].camera;if(w){let G=x[w];G||(G=new As,x[w]=G);let U=u.getCameraImage(w);G.sourceTexture=U}}}}for(let te=0;te<M.length;te++){let ue=b[te],Q=M[te];ue!==null&&Q!==void 0&&Q.update(ue,$,l||a)}q&&q(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},Ji=new zt,u0=new be;function d0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Ut&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Ut&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,Ji.copy(c),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),i.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(Ji)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,qc(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ut&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function p0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,m){let _=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let x=m[f];if(typeof _=="number"||typeof _=="boolean"){if(x!==_)return m[f]=_,!0}else if(x.equals(_)===!1)return x.copy(_),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let x=f.uniforms,g=0,v=16;for(let M=0,b=x.length;M<b;M++){let E=Array.isArray(x[M])?x[M]:[x[M]];for(let C=0,D=E.length;C<D;C++){let W=E[C],k=Array.isArray(W.value)?W.value:[W.value];for(let N=0,B=k.length;N<B;N++){let O=l(k[N]),F=g%v,V=F%O.boundary,I=F+V;g+=V,I!==0&&v-I<O.storage&&(g+=v-I),W.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=g,g+=O.storage}}}let y=g%v;y>0&&(g+=v-y),f.__size=g,f.__cache={}})(u),p=(function(f){let x=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let g=r.createBuffer(),v=f.__size,y=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,v,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,g),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;s[u.id]!==_&&((function(f){let x=i[f.id],g=f.uniforms,v=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let y=0,M=g.length;y<M;y++){let b=Array.isArray(g[y])?g[y]:[g[y]];for(let E=0,C=b.length;E<C;E++){let D=b[E];if(c(D,y,E,v)===!0){let W=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],N=0;for(let B=0;B<k.length;B++){let O=k[B],F=l(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,W+N,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,N),N+=F.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,W,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var qo=class{constructor(e={}){let{canvas:t=yd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,x=null,g=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Je;let b=0,E=0,C=null,D=-1,W=null,k=new Ze,N=new Ze,B=null,O=new ye(0),F=0,V=t.width,I=t.height,A=1,j=null,J=null,q=new Ze(0,0,V,I),ne=new Ze(0,0,V,I),Y=!1,$=new li,te=!1,ue=!1,Q=new be,T=new P,w=new Ze,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function S(){return C===null?A:1}let R,H,z,ie,Z,K,ce,pe,he,xe,Se,we,ze,Xe,je,me,Ee,Oe,Tt,Me,qe,Ge,hn,In,X=n;function xt(L,ee){return t.getContext(L,ee)}try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ai,!1),t.addEventListener("webglcontextrestored",Ci,!1),t.addEventListener("webglcontextcreationerror",rs,!1),X===null){let ee="webgl2";if(X=xt(ee,L),X===null)throw xt(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}function wt(){R=new Zf(X),R.init(),Ge=new h0(X,R),H=new Wf(X,R,e,Ge),z=new l0(X,R),H.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),ie=new $f(X),Z=new $m,K=new c0(X,R,z,Z,H,Ge,ie),ce=new jf(y),pe=new Yf(y),he=new zf(X),hn=new Vf(X,he),xe=new Jf(X,he,ie,hn),Se=new em(X,xe,he,ie),Tt=new Qf(X,H,K),me=new Xf(Z),we=new Km(y,ce,pe,R,H,hn,me),ze=new d0(y,Z),Xe=new e0,je=new s0(R),Oe=new kf(y,ce,pe,z,Se,p,c),Ee=new a0(y,Se,H),In=new p0(X,ie,H,z),Me=new Hf(X,R,ie),qe=new Kf(X,R,ie),ie.programs=we.programs,y.capabilities=H,y.extensions=R,y.properties=Z,y.renderLists=Xe,y.shadowMap=Ee,y.state=z,y.info=ie}wt();let rt=new hh(y,X);function Ai(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ci(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=ie.autoReset,ee=Ee.enabled,se=Ee.autoUpdate,ae=Ee.needsUpdate,re=Ee.type;wt(),ie.autoReset=L,Ee.enabled=ee,Ee.autoUpdate=se,Ee.needsUpdate=ae,Ee.type=re}function rs(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ca(L){let ee=L.target;ee.removeEventListener("dispose",ca),(function(se){(function(ae){let re=Z.get(ae).programs;re!==void 0&&(re.forEach(function(le){we.releaseProgram(le)}),ae.isShaderMaterial&&we.releaseShaderCache(ae))})(se),Z.remove(se)})(ee)}function ul(L,ee,se){L.transparent===!0&&L.side===mt&&L.forceSinglePass===!1?(L.side=Ut,L.needsUpdate=!0,ua(L,ee,se),L.side=pi,L.needsUpdate=!0,ua(L,ee,se),L.side=mt):ua(L,ee,se)}this.xr=rt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=R.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=R.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(L){L!==void 0&&(A=L,this.setSize(V,I,!1))},this.getSize=function(L){return L.set(V,I)},this.setSize=function(L,ee,se=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=L,I=ee,t.width=Math.floor(L*A),t.height=Math.floor(ee*A),se===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),this.setViewport(0,0,L,ee))},this.getDrawingBufferSize=function(L){return L.set(V*A,I*A).floor()},this.setDrawingBufferSize=function(L,ee,se){V=L,I=ee,A=se,t.width=Math.floor(L*se),t.height=Math.floor(ee*se),this.setViewport(0,0,L,ee)},this.getCurrentViewport=function(L){return L.copy(k)},this.getViewport=function(L){return L.copy(q)},this.setViewport=function(L,ee,se,ae){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,ee,se,ae),z.viewport(k.copy(q).multiplyScalar(A).round())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,ee,se,ae){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,ee,se,ae),z.scissor(N.copy(ne).multiplyScalar(A).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(L){z.setScissorTest(Y=L)},this.setOpaqueSort=function(L){j=L},this.setTransparentSort=function(L){J=L},this.getClearColor=function(L){return L.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(L=!0,ee=!0,se=!0){let ae=0;if(L){let re=!1;if(C!==null){let le=C.texture.format;re=le===mc||le===fc||le===zo}if(re){let le=C.texture.type,ge=le===Gt||le===ji||le===kr||le===Vr||le===Fo||le===Oo,_e=Oe.getClearColor(),Te=Oe.getClearAlpha(),Ae=_e.r,Re=_e.g,Ce=_e.b;ge?(m[0]=Ae,m[1]=Re,m[2]=Ce,m[3]=Te,X.clearBufferuiv(X.COLOR,0,m)):(_[0]=Ae,_[1]=Re,_[2]=Ce,_[3]=Te,X.clearBufferiv(X.COLOR,0,_))}else ae|=X.COLOR_BUFFER_BIT}ee&&(ae|=X.DEPTH_BUFFER_BIT),se&&(ae|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ai,!1),t.removeEventListener("webglcontextrestored",Ci,!1),t.removeEventListener("webglcontextcreationerror",rs,!1),Oe.dispose(),Xe.dispose(),je.dispose(),Z.dispose(),ce.dispose(),pe.dispose(),Se.dispose(),hn.dispose(),In.dispose(),we.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Nh),rt.removeEventListener("sessionend",Fh),Ri.stop()},this.renderBufferDirect=function(L,ee,se,ae,re,le){ee===null&&(ee=G);let ge=re.isMesh&&re.matrixWorld.determinant()<0,_e=(function(ke,st,bt,Ue,Pe){st.isScene!==!0&&(st=G),K.resetTextureUnits();let un=st.fog,fl=Ue.isMeshStandardMaterial?st.environment:null,da=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fi,Jn=(Ue.isMeshStandardMaterial?pe:ce).get(Ue.envMap||fl),yn=Ue.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,or=!!bt.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),Pn=!!bt.morphAttributes.position,ml=!!bt.morphAttributes.normal,lr=!!bt.morphAttributes.color,Vh=Hn;Ue.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(Vh=y.toneMapping));let Hh=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,jp=Hh!==void 0?Hh.length:0,Ve=Z.get(Ue),qp=x.state.lights;if(te===!0&&(ue===!0||ke!==W)){let en=ke===W&&Ue.id===D;me.setState(Ue,ke,en)}let dn=!1;Ue.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==qp.state.version||Ve.outputColorSpace!==da||Pe.isBatchedMesh&&Ve.batching===!1?dn=!0:Pe.isBatchedMesh||Ve.batching!==!0?Pe.isBatchedMesh&&Ve.batchingColor===!0&&Pe.colorTexture===null||Pe.isBatchedMesh&&Ve.batchingColor===!1&&Pe.colorTexture!==null||Pe.isInstancedMesh&&Ve.instancing===!1?dn=!0:Pe.isInstancedMesh||Ve.instancing!==!0?Pe.isSkinnedMesh&&Ve.skinning===!1?dn=!0:Pe.isSkinnedMesh||Ve.skinning!==!0?Pe.isInstancedMesh&&Ve.instancingColor===!0&&Pe.instanceColor===null||Pe.isInstancedMesh&&Ve.instancingColor===!1&&Pe.instanceColor!==null||Pe.isInstancedMesh&&Ve.instancingMorph===!0&&Pe.morphTexture===null||Pe.isInstancedMesh&&Ve.instancingMorph===!1&&Pe.morphTexture!==null||Ve.envMap!==Jn||Ue.fog===!0&&Ve.fog!==un?dn=!0:Ve.numClippingPlanes===void 0||Ve.numClippingPlanes===me.numPlanes&&Ve.numIntersection===me.numIntersection?(Ve.vertexAlphas!==yn||Ve.vertexTangents!==or||Ve.morphTargets!==Pn||Ve.morphNormals!==ml||Ve.morphColors!==lr||Ve.toneMapping!==Vh||Ve.morphTargetsCount!==jp)&&(dn=!0):dn=!0:dn=!0:dn=!0:dn=!0:(dn=!0,Ve.__version=Ue.version);let Ii=Ve.currentProgram;dn===!0&&(Ii=ua(Ue,st,Pe));let Wh=!1,ss=!1,gl=!1,ht=Ii.getUniforms(),Kn=Ve.uniforms;if(z.useProgram(Ii.program)&&(Wh=!0,ss=!0,gl=!0),Ue.id!==D&&(D=Ue.id,ss=!0),Wh||W!==ke){z.buffers.depth.getReversed()&&ke.reversedDepth!==!0&&(ke._reversedDepth=!0,ke.updateProjectionMatrix()),ht.setValue(X,"projectionMatrix",ke.projectionMatrix),ht.setValue(X,"viewMatrix",ke.matrixWorldInverse);let en=ht.map.cameraPosition;en!==void 0&&en.setValue(X,T.setFromMatrixPosition(ke.matrixWorld)),H.logarithmicDepthBuffer&&ht.setValue(X,"logDepthBufFC",2/(Math.log(ke.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&ht.setValue(X,"isOrthographic",ke.isOrthographicCamera===!0),W!==ke&&(W=ke,ss=!0,gl=!0)}if(Pe.isSkinnedMesh){ht.setOptional(X,Pe,"bindMatrix"),ht.setOptional(X,Pe,"bindMatrixInverse");let en=Pe.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ht.setValue(X,"boneTexture",en.boneTexture,K))}Pe.isBatchedMesh&&(ht.setOptional(X,Pe,"batchingTexture"),ht.setValue(X,"batchingTexture",Pe._matricesTexture,K),ht.setOptional(X,Pe,"batchingIdTexture"),ht.setValue(X,"batchingIdTexture",Pe._indirectTexture,K),ht.setOptional(X,Pe,"batchingColorTexture"),Pe._colorsTexture!==null&&ht.setValue(X,"batchingColorTexture",Pe._colorsTexture,K));let vl=bt.morphAttributes;vl.position===void 0&&vl.normal===void 0&&vl.color===void 0||Tt.update(Pe,bt,Ii),(ss||Ve.receiveShadow!==Pe.receiveShadow)&&(Ve.receiveShadow=Pe.receiveShadow,ht.setValue(X,"receiveShadow",Pe.receiveShadow)),Ue.isMeshGouraudMaterial&&Ue.envMap!==null&&(Kn.envMap.value=Jn,Kn.flipEnvMap.value=Jn.isCubeTexture&&Jn.isRenderTargetTexture===!1?-1:1),Ue.isMeshStandardMaterial&&Ue.envMap===null&&st.environment!==null&&(Kn.envMapIntensity.value=st.environmentIntensity),ss&&(ht.setValue(X,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&(pn=gl,(Mn=Kn).ambientLightColor.needsUpdate=pn,Mn.lightProbe.needsUpdate=pn,Mn.directionalLights.needsUpdate=pn,Mn.directionalLightShadows.needsUpdate=pn,Mn.pointLights.needsUpdate=pn,Mn.pointLightShadows.needsUpdate=pn,Mn.spotLights.needsUpdate=pn,Mn.spotLightShadows.needsUpdate=pn,Mn.rectAreaLights.needsUpdate=pn,Mn.hemisphereLights.needsUpdate=pn),un&&Ue.fog===!0&&ze.refreshFogUniforms(Kn,un),ze.refreshMaterialUniforms(Kn,Ue,A,I,x.state.transmissionRenderTarget[ke.id]),Wr.upload(X,Gh(Ve),Kn,K));var Mn,pn;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(Wr.upload(X,Gh(Ve),Kn,K),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&ht.setValue(X,"center",Pe.center),ht.setValue(X,"modelViewMatrix",Pe.modelViewMatrix),ht.setValue(X,"normalMatrix",Pe.normalMatrix),ht.setValue(X,"modelMatrix",Pe.matrixWorld),Ue.isShaderMaterial||Ue.isRawShaderMaterial){let en=Ue.uniformsGroups;for(let xl=0,Yp=en.length;xl<Yp;xl++){let Xh=en[xl];In.update(Xh,Ii),In.bind(Xh,Ii)}}return Ii})(L,ee,se,ae,re);z.setMaterial(ae,ge);let Te=se.index,Ae=1;if(ae.wireframe===!0){if(Te=xe.getWireframeAttribute(se),Te===void 0)return;Ae=2}let Re=se.drawRange,Ce=se.attributes.position,De=Re.start*Ae,et=(Re.start+Re.count)*Ae;le!==null&&(De=Math.max(De,le.start*Ae),et=Math.min(et,(le.start+le.count)*Ae)),Te!==null?(De=Math.max(De,0),et=Math.min(et,Te.count)):Ce!=null&&(De=Math.max(De,0),et=Math.min(et,Ce.count));let ot=et-De;if(ot<0||ot===1/0)return;let ct;hn.setup(re,ae,_e,se,Te);let tt=Me;if(Te!==null&&(ct=he.get(Te),tt=qe,tt.setIndex(ct)),re.isMesh)ae.wireframe===!0?(z.setLineWidth(ae.wireframeLinewidth*S()),tt.setMode(X.LINES)):tt.setMode(X.TRIANGLES);else if(re.isLine){let ke=ae.linewidth;ke===void 0&&(ke=1),z.setLineWidth(ke*S()),re.isLineSegments?tt.setMode(X.LINES):re.isLineLoop?tt.setMode(X.LINE_LOOP):tt.setMode(X.LINE_STRIP)}else re.isPoints?tt.setMode(X.POINTS):re.isSprite&&tt.setMode(X.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))tt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let ke=re._multiDrawStarts,st=re._multiDrawCounts,bt=re._multiDrawCount,Ue=Te?he.get(Te).bytesPerElement:1,Pe=Z.get(ae).currentProgram.getUniforms();for(let un=0;un<bt;un++)Pe.setValue(X,"_gl_DrawID",un),tt.render(ke[un]/Ue,st[un])}else if(re.isInstancedMesh)tt.renderInstances(De,ot,re.count);else if(se.isInstancedBufferGeometry){let ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,st=Math.min(se.instanceCount,ke);tt.renderInstances(De,ot,st)}else tt.render(De,ot)},this.compile=function(L,ee,se=null){se===null&&(se=L),x=je.get(se),x.init(ee),v.push(x),se.traverseVisible(function(re){re.isLight&&re.layers.test(ee.layers)&&(x.pushLight(re),re.castShadow&&x.pushShadow(re))}),L!==se&&L.traverseVisible(function(re){re.isLight&&re.layers.test(ee.layers)&&(x.pushLight(re),re.castShadow&&x.pushShadow(re))}),x.setupLights();let ae=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let le=re.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let _e=le[ge];ul(_e,se,re),ae.add(_e)}else ul(le,se,re),ae.add(le)}),x=v.pop(),ae},this.compileAsync=function(L,ee,se=null){let ae=this.compile(L,ee,se);return new Promise(re=>{function le(){ae.forEach(function(ge){Z.get(ge).currentProgram.isReady()&&ae.delete(ge)}),ae.size!==0?setTimeout(le,10):re(L)}R.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let dl=null;function Nh(){Ri.stop()}function Fh(){Ri.start()}let Ri=new Kd;function pl(L,ee,se,ae){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||$.intersectsSprite(L)){ae&&w.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Q);let le=Se.update(L),ge=L.material;ge.visible&&f.push(L,le,ge,se,w.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||$.intersectsObject(L))){let le=Se.update(L),ge=L.material;if(ae&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),w.copy(L.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),w.copy(le.boundingSphere.center)),w.applyMatrix4(L.matrixWorld).applyMatrix4(Q)),Array.isArray(ge)){let _e=le.groups;for(let Te=0,Ae=_e.length;Te<Ae;Te++){let Re=_e[Te],Ce=ge[Re.materialIndex];Ce&&Ce.visible&&f.push(L,le,Ce,se,w.z,Re)}}else ge.visible&&f.push(L,le,ge,se,w.z,null)}}let re=L.children;for(let le=0,ge=re.length;le<ge;le++)pl(re[le],ee,se,ae)}function Oh(L,ee,se,ae){let re=L.opaque,le=L.transmissive,ge=L.transparent;x.setupLightsView(se),te===!0&&me.setGlobalState(y.clippingPlanes,se),ae&&z.viewport(k.copy(ae)),re.length>0&&ha(re,ee,se),le.length>0&&ha(le,ee,se),ge.length>0&&ha(ge,ee,se),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Bh(L,ee,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ae.id]===void 0&&(x.state.transmissionRenderTarget[ae.id]=new Bt(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?Cn:Gt,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let re=x.state.transmissionRenderTarget[ae.id],le=ae.viewport||k;re.setSize(le.z*y.transmissionResolutionScale,le.w*y.transmissionResolutionScale);let ge=y.getRenderTarget(),_e=y.getActiveCubeFace(),Te=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(O),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),U&&Oe.render(se);let Ae=y.toneMapping;y.toneMapping=Hn;let Re=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),x.setupLightsView(ae),te===!0&&me.setGlobalState(y.clippingPlanes,ae),ha(L,se,ae),K.updateMultisampleRenderTarget(re),K.updateRenderTargetMipmap(re),R.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let De=0,et=ee.length;De<et;De++){let ot=ee[De],ct=ot.object,tt=ot.geometry,ke=ot.material,st=ot.group;if(ke.side===mt&&ct.layers.test(ae.layers)){let bt=ke.side;ke.side=Ut,ke.needsUpdate=!0,zh(ct,se,ae,tt,ke,st),ke.side=bt,ke.needsUpdate=!0,Ce=!0}}Ce===!0&&(K.updateMultisampleRenderTarget(re),K.updateRenderTargetMipmap(re))}y.setRenderTarget(ge,_e,Te),y.setClearColor(O,F),Re!==void 0&&(ae.viewport=Re),y.toneMapping=Ae}function ha(L,ee,se){let ae=ee.isScene===!0?ee.overrideMaterial:null;for(let re=0,le=L.length;re<le;re++){let ge=L[re],_e=ge.object,Te=ge.geometry,Ae=ge.group,Re=ge.material;Re.allowOverride===!0&&ae!==null&&(Re=ae),_e.layers.test(se.layers)&&zh(_e,ee,se,Te,Re,Ae)}}function zh(L,ee,se,ae,re,le){L.onBeforeRender(y,ee,se,ae,re,le),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(y,ee,se,ae,L,le),re.transparent===!0&&re.side===mt&&re.forceSinglePass===!1?(re.side=Ut,re.needsUpdate=!0,y.renderBufferDirect(se,ee,ae,re,L,le),re.side=pi,re.needsUpdate=!0,y.renderBufferDirect(se,ee,ae,re,L,le),re.side=mt):y.renderBufferDirect(se,ee,ae,re,L,le),L.onAfterRender(y,ee,se,ae,re,le)}function ua(L,ee,se){ee.isScene!==!0&&(ee=G);let ae=Z.get(L),re=x.state.lights,le=x.state.shadowsArray,ge=re.state.version,_e=we.getParameters(L,re.state,le,ee,se),Te=we.getProgramCacheKey(_e),Ae=ae.programs;ae.environment=L.isMeshStandardMaterial?ee.environment:null,ae.fog=ee.fog,ae.envMap=(L.isMeshStandardMaterial?pe:ce).get(L.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&L.envMap===null?ee.environmentRotation:L.envMapRotation,Ae===void 0&&(L.addEventListener("dispose",ca),Ae=new Map,ae.programs=Ae);let Re=Ae.get(Te);if(Re!==void 0){if(ae.currentProgram===Re&&ae.lightsStateVersion===ge)return kh(L,_e),Re}else _e.uniforms=we.getUniforms(L),L.onBeforeCompile(_e,y),Re=we.acquireProgram(_e,Te),Ae.set(Te,Re),ae.uniforms=_e.uniforms;let Ce=ae.uniforms;return(L.isShaderMaterial||L.isRawShaderMaterial)&&L.clipping!==!0||(Ce.clippingPlanes=me.uniform),kh(L,_e),ae.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(L),ae.lightsStateVersion=ge,ae.needsLights&&(Ce.ambientLightColor.value=re.state.ambient,Ce.lightProbe.value=re.state.probe,Ce.directionalLights.value=re.state.directional,Ce.directionalLightShadows.value=re.state.directionalShadow,Ce.spotLights.value=re.state.spot,Ce.spotLightShadows.value=re.state.spotShadow,Ce.rectAreaLights.value=re.state.rectArea,Ce.ltc_1.value=re.state.rectAreaLTC1,Ce.ltc_2.value=re.state.rectAreaLTC2,Ce.pointLights.value=re.state.point,Ce.pointLightShadows.value=re.state.pointShadow,Ce.hemisphereLights.value=re.state.hemi,Ce.directionalShadowMap.value=re.state.directionalShadowMap,Ce.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ce.spotShadowMap.value=re.state.spotShadowMap,Ce.spotLightMatrix.value=re.state.spotLightMatrix,Ce.spotLightMap.value=re.state.spotLightMap,Ce.pointShadowMap.value=re.state.pointShadowMap,Ce.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.currentProgram=Re,ae.uniformsList=null,Re}function Gh(L){if(L.uniformsList===null){let ee=L.currentProgram.getUniforms();L.uniformsList=Wr.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function kh(L,ee){let se=Z.get(L);se.outputColorSpace=ee.outputColorSpace,se.batching=ee.batching,se.batchingColor=ee.batchingColor,se.instancing=ee.instancing,se.instancingColor=ee.instancingColor,se.instancingMorph=ee.instancingMorph,se.skinning=ee.skinning,se.morphTargets=ee.morphTargets,se.morphNormals=ee.morphNormals,se.morphColors=ee.morphColors,se.morphTargetsCount=ee.morphTargetsCount,se.numClippingPlanes=ee.numClippingPlanes,se.numIntersection=ee.numClipIntersection,se.vertexAlphas=ee.vertexAlphas,se.vertexTangents=ee.vertexTangents,se.toneMapping=ee.toneMapping}Ri.setAnimationLoop(function(L){dl&&dl(L)}),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(L){dl=L,rt.setAnimationLoop(L),L===null?Ri.stop():Ri.start()},rt.addEventListener("sessionstart",Nh),rt.addEventListener("sessionend",Fh),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(ee),ee=rt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,ee,C),x=je.get(L,v.length),x.init(ee),v.push(x),Q.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),$.setFromProjectionMatrix(Q,zn,ee.reversedDepth),ue=this.localClippingEnabled,te=me.init(this.clippingPlanes,ue),f=Xe.get(L,g.length),f.init(),g.push(f),rt.enabled===!0&&rt.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&pl(le,ee,-1/0,y.sortObjects)}pl(L,ee,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(j,J),U=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,U&&Oe.addToRenderList(f,L),this.info.render.frame++,te===!0&&me.beginShadows();let se=x.state.shadowsArray;Ee.render(se,L,ee),te===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=f.opaque,re=f.transmissive;if(x.setupLights(),ee.isArrayCamera){let le=ee.cameras;if(re.length>0)for(let ge=0,_e=le.length;ge<_e;ge++)Bh(ae,re,L,le[ge]);U&&Oe.render(L);for(let ge=0,_e=le.length;ge<_e;ge++){let Te=le[ge];Oh(f,L,Te,Te.viewport)}}else re.length>0&&Bh(ae,re,L,ee),U&&Oe.render(L),Oh(f,L,ee);C!==null&&E===0&&(K.updateMultisampleRenderTarget(C),K.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(y,L,ee),hn.resetDefaultState(),D=-1,W=null,v.pop(),v.length>0?(x=v[v.length-1],te===!0&&me.setGlobalState(y.clippingPlanes,x.state.camera)):x=null,g.pop(),f=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,ee,se){let ae=Z.get(L);ae.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Z.get(L.texture).__webglTexture=ee,Z.get(L.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:se,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ee){let se=Z.get(L);se.__webglFramebuffer=ee,se.__useDefaultFramebuffer=ee===void 0};let Hp=X.createFramebuffer();this.setRenderTarget=function(L,ee=0,se=0){C=L,b=ee,E=se;let ae=!0,re=null,le=!1,ge=!1;if(L){let _e=Z.get(L);if(_e.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(X.FRAMEBUFFER,null),ae=!1;else if(_e.__webglFramebuffer===void 0)K.setupRenderTarget(L);else if(_e.__hasExternalTextures)K.rebindTextures(L,Z.get(L.texture).__webglTexture,Z.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Re=L.depthTexture;if(_e.__boundDepthTexture!==Re){if(Re!==null&&Z.has(Re)&&(L.width!==Re.image.width||L.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(L)}}let Te=L.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let Ae=Z.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(re=Array.isArray(Ae[ee])?Ae[ee][se]:Ae[ee],le=!0):re=L.samples>0&&K.useMultisampledRTT(L)===!1?Z.get(L).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[se]:Ae,k.copy(L.viewport),N.copy(L.scissor),B=L.scissorTest}else k.copy(q).multiplyScalar(A).floor(),N.copy(ne).multiplyScalar(A).floor(),B=Y;if(se!==0&&(re=Hp),z.bindFramebuffer(X.FRAMEBUFFER,re)&&ae&&z.drawBuffers(L,re),z.viewport(k),z.scissor(N),z.setScissorTest(B),le){let _e=Z.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e.__webglTexture,se)}else if(ge){let _e=ee;for(let Te=0;Te<L.textures.length;Te++){let Ae=Z.get(L.textures[Te]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Te,Ae.__webglTexture,se,_e)}}else if(L!==null&&se!==0){let _e=Z.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_e.__webglTexture,se)}D=-1},this.readRenderTargetPixels=function(L,ee,se,ae,re,le,ge,_e=0){if(!L||!L.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){z.bindFramebuffer(X.FRAMEBUFFER,Te);try{let Ae=L.textures[_e],Re=Ae.format,Ce=Ae.type;if(!H.textureFormatReadable(Re))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=L.width-ae&&se>=0&&se<=L.height-re&&(L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+_e),X.readPixels(ee,se,ae,re,Ge.convert(Re),Ge.convert(Ce),le))}finally{let Ae=C!==null?Z.get(C).__webglFramebuffer:null;z.bindFramebuffer(X.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(L,ee,se,ae,re,le,ge,_e=0){if(!L||!L.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){if(ee>=0&&ee<=L.width-ae&&se>=0&&se<=L.height-re){z.bindFramebuffer(X.FRAMEBUFFER,Te);let Ae=L.textures[_e],Re=Ae.format,Ce=Ae.type;if(!H.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,De),X.bufferData(X.PIXEL_PACK_BUFFER,le.byteLength,X.STREAM_READ),L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+_e),X.readPixels(ee,se,ae,re,Ge.convert(Re),Ge.convert(Ce),0);let et=C!==null?Z.get(C).__webglFramebuffer:null;z.bindFramebuffer(X.FRAMEBUFFER,et);let ot=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Md(X,ot,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,De),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,le),X.deleteBuffer(De),X.deleteSync(ot),le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,ee=null,se=0){let ae=Math.pow(2,-se),re=Math.floor(L.image.width*ae),le=Math.floor(L.image.height*ae),ge=ee!==null?ee.x:0,_e=ee!==null?ee.y:0;K.setTexture2D(L,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,ge,_e,re,le),z.unbindTexture()};let Wp=X.createFramebuffer(),Xp=X.createFramebuffer();this.copyTextureToTexture=function(L,ee,se=null,ae=null,re=0,le=null){let ge,_e,Te,Ae,Re,Ce,De,et,ot;le===null&&(re!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=re,re=0):le=0);let ct=L.isCompressedTexture?L.mipmaps[le]:L.image;if(se!==null)ge=se.max.x-se.min.x,_e=se.max.y-se.min.y,Te=se.isBox3?se.max.z-se.min.z:1,Ae=se.min.x,Re=se.min.y,Ce=se.isBox3?se.min.z:0;else{let yn=Math.pow(2,-re);ge=Math.floor(ct.width*yn),_e=Math.floor(ct.height*yn),Te=L.isDataArrayTexture?ct.depth:L.isData3DTexture?Math.floor(ct.depth*yn):1,Ae=0,Re=0,Ce=0}ae!==null?(De=ae.x,et=ae.y,ot=ae.z):(De=0,et=0,ot=0);let tt=Ge.convert(ee.format),ke=Ge.convert(ee.type),st;ee.isData3DTexture?(K.setTexture3D(ee,0),st=X.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(K.setTexture2DArray(ee,0),st=X.TEXTURE_2D_ARRAY):(K.setTexture2D(ee,0),st=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ee.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ee.unpackAlignment);let bt=X.getParameter(X.UNPACK_ROW_LENGTH),Ue=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Pe=X.getParameter(X.UNPACK_SKIP_PIXELS),un=X.getParameter(X.UNPACK_SKIP_ROWS),fl=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,ct.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ct.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ae),X.pixelStorei(X.UNPACK_SKIP_ROWS,Re),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ce);let da=L.isDataArrayTexture||L.isData3DTexture,Jn=ee.isDataArrayTexture||ee.isData3DTexture;if(L.isDepthTexture){let yn=Z.get(L),or=Z.get(ee),Pn=Z.get(yn.__renderTarget),ml=Z.get(or.__renderTarget);z.bindFramebuffer(X.READ_FRAMEBUFFER,Pn.__webglFramebuffer),z.bindFramebuffer(X.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let lr=0;lr<Te;lr++)da&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Z.get(L).__webglTexture,re,Ce+lr),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Z.get(ee).__webglTexture,le,ot+lr)),X.blitFramebuffer(Ae,Re,ge,_e,De,et,ge,_e,X.DEPTH_BUFFER_BIT,X.NEAREST);z.bindFramebuffer(X.READ_FRAMEBUFFER,null),z.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(re!==0||L.isRenderTargetTexture||Z.has(L)){let yn=Z.get(L),or=Z.get(ee);z.bindFramebuffer(X.READ_FRAMEBUFFER,Wp),z.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xp);for(let Pn=0;Pn<Te;Pn++)da?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,yn.__webglTexture,re,Ce+Pn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yn.__webglTexture,re),Jn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,or.__webglTexture,le,ot+Pn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,or.__webglTexture,le),re!==0?X.blitFramebuffer(Ae,Re,ge,_e,De,et,ge,_e,X.COLOR_BUFFER_BIT,X.NEAREST):Jn?X.copyTexSubImage3D(st,le,De,et,ot+Pn,Ae,Re,ge,_e):X.copyTexSubImage2D(st,le,De,et,Ae,Re,ge,_e);z.bindFramebuffer(X.READ_FRAMEBUFFER,null),z.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Jn?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(st,le,De,et,ot,ge,_e,Te,tt,ke,ct.data):ee.isCompressedArrayTexture?X.compressedTexSubImage3D(st,le,De,et,ot,ge,_e,Te,tt,ct.data):X.texSubImage3D(st,le,De,et,ot,ge,_e,Te,tt,ke,ct):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,le,De,et,ge,_e,tt,ke,ct.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,le,De,et,ct.width,ct.height,tt,ct.data):X.texSubImage2D(X.TEXTURE_2D,le,De,et,ge,_e,tt,ke,ct);X.pixelStorei(X.UNPACK_ROW_LENGTH,bt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ue),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Pe),X.pixelStorei(X.UNPACK_SKIP_ROWS,un),X.pixelStorei(X.UNPACK_SKIP_IMAGES,fl),le===0&&ee.generateMipmaps&&X.generateMipmap(st),z.unbindTexture()},this.initRenderTarget=function(L){Z.get(L).__webglFramebuffer===void 0&&K.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?K.setTextureCube(L,0):L.isData3DTexture?K.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?K.setTexture2DArray(L,0):K.setTexture2D(L,0),z.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,z.reset(),hn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var{PI:Nt,sin:Qe,cos:an,abs:vi,pow:$s,max:$i,min:Ko,sqrt:f0}=Math,{clamp:m0,smoothstep:sn,lerp:qr,degToRad:dh}=Rt,Qs=r=>r*r,Vt=r=>Math.exp(-Qs(r)),ph=[1,-1];function g0(){let r=[],e=[],t=[],n=[],i=[],s=[];function a(I,A,j,J,q){let ne=new Lr;return ne.name=I,ne.bind=new P(A,j,J),ne.position.copy(ne.bind),ne.idInRig=r.length,ne.absolute=new Lt,q&&(ne.position.sub(q.bind),q.add(ne)),r.push(ne),ne}let o=a("pelvis",0,1,0),c=a("spine",0,1.085,0,o),l=a("head",0,1.57,.022,c),h=a("hood",0,1.515,-.105,c),u=ph.map(I=>{let A=I===1?"L":"R",j=a("thigh"+A,I*.095,.934,0,o),J=a("shin"+A,I*.095,.499,.004,j),q=a("shoe"+A,I*.095,.091,0,J),ne=a("sleeve"+A,I*.208,1.483,0,c),Y=a("forearm"+A,I*.208,1.173,0,ne),$=a("hand"+A,I*.208,.91,0,Y);return{d:I,thigh:j,shin:J,foot:q,arm:ne,fore:Y,hand:$}}),d=14959381,p=10691085,m=13118222,_=16115658,f=2567224,x=1447964,g=13072976,v=2365717,y=3547933,M=14828311,b=new Map;function E(I,A,j,J,q,ne){b.has(J)||b.set(J,new ye(J));let{r:Y,g:$,b:te}=b.get(J),[ue,Q=ue,T=0]=ne;e.push(I,A,j),t.push(Y*q,$*q,te*q),n.push(ue.idInRig,Q.idInRig,0,0),i.push(1-T,T,0,0)}function C(I,A,j,J,q,ne=0){let Y=e.length/3;for(let $=0;$<I.length;$++){let[te,ue,Q,T=0,w=0]=I[$],G=typeof j=="function"?j(te):[j];for(let U=0;U<A;U++){let S=U*2*Nt/A,R=Qe(S),H=an(S),z={x:ne+w+ue*R,y:te,z:T+Q*H,paint:J,light:1};if(q&&q(z,te,R,H,S,$),E(z.x,z.y,z.z,z.paint,z.light,G),$){let ie=Y+($-1)*A,Z=ie+U,K=ie+(U+1)%A;s.push(Z,K,Z+A,K,K+A,Z+A)}}}}function D(I,A,j,J,q,ne,Y,$,te=12,ue=8,Q){let T=[];for(let w=0;w<=ue;w++){let G=Nt*(w/ue-.5);T.push([A+q*Qe(G),J*an(G),ne*an(G),j,I])}C(T,te,Y,$,Q)}function W(I,A){let j=[];return I.forEach((J,q)=>{if(q){let ne=I[q-1],Y=Math.ceil((J[0]-ne[0])/A);for(let $=1;$<Y;$++)j.push(J.map((te,ue)=>qr(ne[ue]||0,te,$/Y)))}j.push(J)}),j}function k(I,A,j,J,q,ne,Y){let $=(A+Y)*99+Qe(3*q+A*14)*1.9+Qe(2*q+A*10),te=.6*Qe($)+.35*Qe(1.47*$+2.1)+.3*Qe(7*q+A*9)+.19*Qe(13*q-A*11);I.x+=j*te*ne,I.z+=J*te*ne,I.light*=.95+te*Ko(.235,ne*22)}let N=I=>[o,c,sn(I,.96,1.22)];C([[.853,0,0],[.878,.133,.089],[.916,.175,.122,-.013],[.976,.184,.123,-.012],[1.024,.169,.111],[1.055,0,0]],28,o,f),C(W([[.95,0,0,0],[.954,.176,.136,0],[.972,.182,.143,-.003],[.985,.181,.142,-.004],[.993,.198,.159,-.012],[1.035,.201,.154,-.009],[1.09,.181,.146,-.006],[1.168,.17,.141,-.003],[1.3,.201,.152,.004],[1.415,.226,.152,.008],[1.48,.224,.138,.003],[1.505,.208,.121,.002],[1.549,.131,.104,.003],[1.555,.055,.067,0],[1.56,0,0,0]],.014),36,N,d,(I,A,j,J,q)=>{I.y+=.012*J+.007*Qe(q*3+A*8)+.013*j*an(A*44)+.005*Qe(5*q-A*19),I.light*=1-.42*$s(vi(j),6)-.19*Vt((A-.988)*50),I.light*=1-.4*Vt((A-1.389)*13)*$s($i(0,-J),3),k(I,A,j,J,q,.004+.008*Vt((A-1.05)*10)+.004*Vt((A-1.35)*15),0);let ne=Qe(61*A-5*j+Qe(25*A+4*j)+1.1*J);I.z+=.009*J*ne*Vt((A-1.15)*6),I.light*=1+.15*ne*Vt((A-1.15)*6),A<.988&&(I.paint=m),(vi(j)>.995||J>.987&&vi(j)<.04)&&(I.light*=.55)}),C([[1.34,0,0,-.144],[1.354,.051,.038,-.148],[1.362,.095,.054,-.157],[1.38,.123,.061,-.157],[1.408,.136,.064,-.151],[1.443,.142,.063,-.142],[1.462,.139,.064,-.134],[1.47,.138,.07,-.124],[1.5,.142,.065,-.109],[1.516,.134,.061,-.1],[1.523,.129,.054,-.1],[1.51,.125,.049,-.1],[1.456,.096,.029,-.118],[1.4,0,0,-.151]],36,I=>[h,c,sn(I,1.4,1.52)],d,(I,A,j,J,q,ne)=>{I.y+=(.047-.003*ne)*j*j+.006*Qe(4*q+1),I.z+=.008*an(q*5+A*17)+.006*Qe(q*3+A*21),ne>10&&(I.paint=m),(ne===5||ne===9)&&(I.light=.78),ne===7&&(I.light=1.08),ne<4&&(I.light=.75),J<-.988&&(I.light*=.67)}),C([[1.496,.109,.092,.015],[1.56,.116,.116,0],[1.581,.12,.118,0],[1.588,.106,.106,0],[1.587,.068,.068,0]],28,c,p),C([[1.53,.072,.069,.017],[1.6,.064,.066,.016],[1.667,.079,.077,.026]],24,I=>[c,l,sn(I,1.54,1.625)],g),C([[1.6,.035,.024,.077],[1.616,.067,.071,.046],[1.646,.082,.094,.026],[1.696,.091,.099,.024],[1.756,.09,.098,.024],[1.798,.075,.081,.018],[1.829,.015,.025,.01],[1.832,0,0,.01]],26,l,g,(I,A,j,J)=>{I.light*=.89+.22*J});for(let I of ph)D(I*.09,1.679,.019,.016,.034,.02,l,g);C([[1.641,.06,.053,-.018],[1.669,.084,.08,-.002],[1.684,.094,.094,.004],[1.718,.097,.11,.014],[1.757,.104,.115,.018],[1.789,.095,.106,.021],[1.819,.077,.088,.014],[1.847,.032,.041,.01],[1.849,0,0,.01]],30,l,v,(I,A,j,J,q,ne)=>{I.y+=$i(0,1-ne/4)*.048*(1+J)+.004*Qe(q*15),I.light=.89+.17*Qe(q*8+A*70)});let B=55;function O(){return B=B*16807%2147483647,B/2147483647}for(let I=0;I<129;I++){let A=I*2.39996,j=O()*.99,J=1.722+j*.118,q=f0(1-j*j),ne=.009+O()*.017;D(.105*q*Qe(A),J,.019+.112*q*an(A),ne,ne*(.7+O()*.7),ne,l,O()<.66?v:y,6,4,(Y,$,te,ue)=>{Y.x+=($-J)*.7,Y.z+=.005*Qe($*310+A*8)})}for(let{d:I,thigh:A,shin:j,foot:J,arm:q,fore:ne,hand:Y}of u){let $=I*.095,te=I*.208,ue=T=>T>.827?[A,o,sn(T,.83,1)]:[j,A,sn(T,.418,.585)];C(W([[.127,.028,.042,.001],[.129,.044,.049,.002],[.168,.046,.051,.001],[.176,.059,.061,-.003],[.195,.055,.056,-.004],[.233,.051,.058,-.005],[.345,.069,.078,-.012],[.409,.069,.077,-.007],[.477,.064,.071,.012],[.508,.066,.074,.012],[.555,.068,.077,.005],[.635,.08,.096,.005],[.745,.087,.102,.002],[.834,.097,.114,0],[.91,.098,.127,-.006],[.958,.088,.1,-.008],[.994,.005,.01,-.008]],.014),24,ue,f,(T,w,G,U,S)=>{let R=.002+.004*Vt((w-.2)*19)+.005*Vt((w-.49)*15)+.003*Vt((w-.81)*23);k(T,w,G,U,S,R,I*.9),(w<.172||G*I>.997)&&(T.paint=x),w>.824&&w<.842&&U<-.4&&G*I>-.3&&(T.paint=x),w>.212&&w<.327&&U<-.4&&vi(G*I-.48)<.08&&(T.paint=_),T.light*=.96+.29*G*I-.52*Vt((w-.965)*21)},$),C([[.07,.04,.042],[.11,.041,.044],[.177,.038,.04]],18,j,_,null,$),C([[.004,.002,.005,.057],[.006,.06,.151,.057],[.018,.062,.152,.057],[.026,.065,.154,.057],[.046,.064,.154,.057],[.057,.065,.152,.057],[.074,.062,.144,.054],[.086,.06,.137,.053],[.099,.055,.109,.034],[.12,.053,.081,.007],[.129,.048,.065,-.008],[.132,.035,.049,-.009],[.133,.012,.013,0]],24,J,_,(T,w,G,U,S,R)=>{let H=$i(0,U);T.x=$+(T.x-$)*(1+.12*U-.25*Vt((U+.27)*2.8)+.11*$s(vi(U),1.4))+.007*I*U,T.y+=.024*$s(H,4)-.017*H*Ko(1,w/.066),R<3&&(T.paint=x),(R===5||R===10)&&(T.paint=M),R>5&&U<-.51&&(T.paint=f),R===8&&G*I>.4&&(T.paint=M),R===4&&(T.light=.84)},$);for(let T=0;T<9;T++){let w=-.066+.03*T,G=.016+.006*an((T+1)*1.23);for(let U of ph)D($+U*G+.005*I*(T-4)/4,.004+.009*$s(T/8,4),w,G,.005,.012,J,T===3?7234385:4276281,6,4,(S,R,H,z)=>{S.z+=H*U*.005})}D($,.101,-.077,.013,.044,.009,J,M);for(let T=0;T<4;T++)D($,.113-T*.006,.066+T*.014,.037,.005,.004,J,x,8,4);let Q=T=>T>1.471?[q,c,sn(T,1.48,1.581)]:[ne,q,sn(T,1.1,1.248)];C(W([[.903,.034,.04,0],[.913,.042,.043,0],[.948,.046,.045,0],[.953,.055,.058,0],[.987,.06,.062,-.006],[1.074,.068,.072,0],[1.14,.064,.065,0],[1.18,.069,.069,-.006],[1.233,.072,.073,0],[1.34,.078,.079,0],[1.428,.082,.084,0],[1.486,.08,.086,0],[1.531,.064,.077,0],[1.553,.035,.044,0],[1.558,0,0,0]],.013),24,Q,d,(T,w,G,U,S)=>{T.x-=I*.034*sn(w,1.445,1.56),k(T,w,G,U,S,.003+.006*Vt((w-1.16)*14)+.002*Vt((w-.995)*13),I),T.light*=.86+.23*G*I-.13*Vt((w-1.172)*25),w<.951&&(T.paint=m),w>.957&&w<.964&&(T.light*=.68),w>1.43&&G*I<-.8&&(T.light*=.65)},te),I===1&&(C([[.878,.037,.042],[.881,.042,.047],[.905,.043,.047],[.907,.038,.042]],16,Y,x,null,te),D(te+.04,.894,0,.012,.025,.024,Y,6385790),D(te+.048,.894,0,.009,.022,.021,Y,x)),D(te,.87,.005,.032,.055,.045,Y,g);for(let T=0;T<4;T++){let w=.041-.022*T,G=.81+Math.abs(T-1)*.007;D(te+I*.005,G,w,.014,.043,.012,Y,g,8,5,(U,S)=>{U.x-=I*Qs((S-G)/.046)*.012,U.z+=(S-G)*.15}),D(te-I*.015,G-.033,w-.006,.026,.013,.011,Y,g,8,5,(U,S,R)=>{U.y-=R*I*.01,U.light*=.79})}D(te-I*.022,.839,.045,.017,.039,.018,Y,g)}let F=new He;F.setAttribute("position",new ve(e,3)),F.setAttribute("color",new ve(t,3)),F.setAttribute("skinIndex",new Bi(n,4)),F.setAttribute("skinWeight",new ve(i,4)),F.setIndex(s),F.computeVertexNormals();let V=new Ts(F,new it({vertexColors:!0,roughness:.82,metalness:0,side:pi}));return V.material.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <opaque_fragment>",`
      float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.65);
      float key=clamp(dot(normal,normalize(vec3(-.7,.54,.24))),0.,1.);
      vec3 edge=vec3(.94,.52,.215)*(.025+.43*grazing)*key;
      float shell=smoothstep(.22,.56,diffuseColor.r-diffuseColor.g);
      outgoingLight+=edge+shell*vec3(.071,.026,.009)*key*key;
      outgoingLight+=diffuseColor.rgb*vec3(.085,.076,.064)*smoothstep(.25,.91,normal.y);
      #include <opaque_fragment>
    `)},V.add(o),V.updateMatrixWorld(!0),V.bind(new ws(r)),V.frustumCulled=!1,V.castShadow=V.receiveShadow=!0,V.name="The courier",{avatar:V,pelvis:o,chest:c,head:l,hood:h,limbs:u}}var Zo={thigh:[-55,-65,-59,-43,-31,-35,-24,-2,7,8,-1,-22],shin:[83,52,19,-8,-12,14,34,38,49,75,106,109],shoe:[89,59,21,-5,0,0,7,23,54,82,109,117],elbow:[44,54,63,57,38,13,-9,-24,-28,-24,-7,20],wrist:[-17,-8,-17,-36,-57,-73,-88,-101,-111,-112,-86,-42],splay:[20,23,21,19,17,12,9,9,11,10,12,18],cross:[0,7,11,10,6,-5,-11,-17,-21,-18,-11,-4],pelvis:[-4,-7,-5,0,6,8,4,7,5,0,-6,-8],shoulders:[-4,8,18,20,18,11,4,-8,-18,-20,-18,-11],bounce:[.891,.93,.973,.991,.959,.91,.891,.93,.973,.991,.959,.91]};function Jo(r,e){let t=r.length,n=t*e,i=Math.floor(n),s=n-i,a=r[(i+t-1)%t],o=r[i%t],c=r[(i+1)%t],l=r[(i+2)%t];return o+.5*s*(c-a+s*(2*a-5*o+4*c-l+s*(3*(o-c)+l-a)))}var np=new zt;function Xn(r,e=0,t=0,n=0){np.set(dh(e),dh(t),dh(n),"YXZ"),r.absolute.setFromEuler(np),r.parent.isBone?r.quaternion.copy(r.parent.absolute).invert().multiply(r.absolute):r.quaternion.copy(r.absolute)}function v0(){let e=new Uint8Array(9216);for(let i=0;i<48;i++)for(let s=0;s<48;s++){let a=Qs(2*(s+.5)/48-1)+Qs(2*(i+.5)/48-1),o=(s+i*48)*4;e[o]=e[o+1]=e[o+2]=255,e[o+3]=255*Qs($i(0,1-a))}let t=new Vn(e,48,48);t.magFilter=t.minFilter=Ot,t.needsUpdate=!0;let n=new Be(new nt(.81,1.28),new lt({color:1838609,map:t,transparent:!0,depthWrite:!1}));return n.rotation.x=-Nt/2,n.position.y=.015,n}async function ip(){let r=new $e,{avatar:e,pelvis:t,chest:n,head:i,hood:s,limbs:a}=g0(),o=v0();r.add(e,o);let c=.29,l=!1,h=1,u=0,d=0,p=[[-.085,-.094],[-.093,-.074],[-.093,.07],[-.09,.12],[-.086,.16],[-.084,.181],[-.063,.209]],m=new be;function _(f,{speed:x=0,air:g=0,slide:v=0,steer:y=0,time:M=0}={}){let b=g>0&&g<1,E=Qe(Nt*g),C=Qe(2*Nt*g),D=sn(E,0,.51),W=sn(x,0,5),k=vi(y),N=sn(k,.03,.98)*W,B=N*(1-D)*(1-v),O=k<d;d>.001&&k<=.001&&!b&&!v&&(u=$i(u,.24)),d=k,b&&!l&&(h=c<.5?1:-1),!b&&l&&(u=1),l=b,u=$i(0,u-f*5);let F=Qe(u*Nt);c=(c+f*W*m0(1.28+.023*x,1.3,1.96)*(1-.82*D)*(1-v))%1;let V=Qe(c*2*Nt),I=Qe(M*2.9);function A(q,ne,Y,$,te=ne){return qr(qr(qr(q,qr(ne,te,N),W),Y,D),$,v)}e.rotation.set(0,Nt-y*.23,0);let j=y*(1-v),J=A(.996+I*.003,Jo(Zo.bounce,c),.962,.188)-.055*F;t.position.set(.012*V*W-.032*y*B,J,v*.14),Xn(t,0,A(-4,Jo(Zo.pelvis,c),-8*h,-10,8*y),A(-2,-4*an(c*2*Nt),4*h,-8,4*y)),Xn(n,A(3+I,17.5+1.6*Qe(4*Nt*c),16-7*E,-48)+8*F,A(5,Jo(Zo.shoulders,c),h*(12-25*g),-15,-9*y),A(1,3.2*V,-5*h,8)+j*16),Xn(i,A(2,7,4,-12),y*-8,j*7),s.rotation.set(W*(.05+.048*Qe(4*Nt*c-.7))+.07*E+.065*F,W*.049*an(c*2*Nt),.065*j-.047*V*W);for(let{d:q,thigh:ne,shin:Y,foot:$,arm:te,fore:ue,hand:Q}of a){let T=c+(q<0?.5:0),w=q===h,G=q===1,U=ie=>Jo(Zo[ie],T),S=q*y<0,R=O?1-k:0,H=(ie,Z,K)=>qr(U(ie),S?Z:K,.81);Xn(ne,A(-6*q,U("thigh")-F*10,w?-58-30*E:-9+19*E,G?-98:-124,H("thigh",-46+R*22,7)),0,q*A(5,-2.9+1.8*an(2*Nt*T),w?16:8,G?4:21,S?27:12)),Xn(Y,A(-6*q+2,U("shin")+12*F,w?8+9*E:67+27*E,G?-73:-41,H("shin",10-R*13,67)),0,q*A(4,-1+2*an(2*Nt*T),w?3:11,G?4:2,S?16:21)),Xn($,A(0,U("shoe"),w?4:75+17*E,G?-64:-51,H("shoe",1,65)),q*4,q*A(0,1,4,9,S?4:12));let z=34+34*E+(w?1:-1)*(10+10*C);Xn(te,A(5,U("elbow"),w?38+17*C:-28-16*C,G?46:-50,H("elbow",21,-6)),0,q*A(10,U("splay")+4*vi(j),z,G?29:48,S?41:60)),Xn(ue,A(-10,U("wrist"),w?6+23*C:-66-16*C,G?31:-90,H("wrist",-19,-46)),0,q*A(3,U("cross"),z-24,G?18:9,S?28:42)),Xn(Q,A(-15,U("wrist")+14,w?10+22*C:-59-15*C,G?28:-65,H("wrist",-12,-38)),0,q*A(0,U("cross")*.5,z-22,G?19:7,S?24:40))}if(D<1){let q=function($){m.identity();for(let Q of[t,$.parent.parent,$.parent,$])Q.updateMatrix(),m.multiply(Q.matrix);let te=m.elements,ue=1/0;for(let[Q,T]of p)ue=Ko(ue,te[5]*Q+te[9]*T);return ue+te[13]-.018*vi(te[1])},ne=Ko(q(a[0].foot),q(a[1].foot)),Y=W*(1-v)*sn(an(4*Nt*(c-.25)),0,.9);t.position.y+=(1-D)*(1-B)*($i(0,ne)*Y-ne)}o.visible=!b&&k<.045,o.material.opacity=.53,o.scale.y=1+.56*v}return _(0),{root:r,update:_}}var yi=510,Zr=710,$o=1240,Jr=1480,Qi=-3.76,dt=12733232,Yr=14969665,Ht=8728606,rp=new P(1,0,0),sp=new P(0,1,0),Fe=(r,e,t)=>new P(r,e,t),fh=new Map;function mh(r){return fh.has(r)||fh.set(r,new ye(r)),fh.get(r)}function vh(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}var Ft=class{constructor(){this.p=[],this.n=[],this.c=[],this.uv=[],this.i=[]}quad(e,t,n,i,s,a=1,o=null){let c=this.p.length/3,l=t.clone().sub(e).cross(i.clone().sub(e)).normalize(),h=mh(s),u=Math.abs(l.x)>Math.abs(l.z),d=Math.abs(l.y)>.78,p=0;for(let m of[e,t,n,i]){this.p.push(m.x,m.y,m.z),this.n.push(l.x,l.y,l.z);let _=typeof a=="number"?a:a[p];this.c.push(h.r*_,h.g*_,h.b*_),o?this.uv.push(o[2*p],o[2*p+1]):this.uv.push((u&&!d?m.z:m.x)*.243,(d?m.z:m.y)*.095),p++}this.i.push(c,c+1,c+2,c,c+2,c+3)}section(e,t,n,i=1,s=!0){let a=e.length;for(let o=0;o<a;o++){let c=(o+1)%a;this.quad(e[o],t[o],t[c],e[c],n,i)}s&&a===4&&(this.quad(...e,n,typeof i=="number"?i*.52:.52),this.quad(t[3],t[2],t[1],t[0],n,typeof i=="number"?i:1))}box(e,t,n,i,s,a,o,c=1){this.section(Qo(e,t-s*.5,n,i,a),Qo(e,t+s*.5,n,i,a),o,c)}girder(e,t,n,i,s,a=1){let o=t.clone().sub(e).normalize(),c=o.clone().cross(Math.abs(o.y)>.95?rp:sp).normalize().multiplyScalar(n*.5),l=c.clone().cross(o).normalize().multiplyScalar(i*.5);function h(u){return[u.clone().sub(c).sub(l),u.clone().add(c).sub(l),u.clone().add(c).add(l),u.clone().sub(c).add(l)]}this.section(h(e),h(t),s,a)}pipe(e,t,n,i,s=8,a=1){let o=t.clone().sub(e).normalize(),c=o.clone().cross(Math.abs(o.y)>.95?rp:sp).normalize(),l=c.clone().cross(o).normalize(),h=mh(i),u=this.p.length/3;for(let d=0;d<s;d++){let p=d*Math.PI*2/s,m=c.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p));for(let x of[e,t])this.p.push(x.x+m.x*n,x.y+m.y*n,x.z+m.z*n),this.n.push(m.x,m.y,m.z),this.c.push(h.r*a,h.g*a,h.b*a),this.uv.push((x.x+m.x*n)*.1,(x.y+x.z)*.04);let _=u+d*2,f=u+(d+1)%s*2;this.i.push(_,_+1,f+1,_,f+1,f)}}geometry(){let e=new He;return e.setAttribute("position",new ve(this.p,3)),e.setAttribute("normal",new ve(this.n,3)),e.setAttribute("color",new ve(this.c,3)),e.setAttribute("uv",new ve(this.uv,2)),e.setIndex(this.i),e.computeBoundingSphere(),e}};function Qo(r,e,t,n,i){return[Fe(r-n/2,e,t-i/2),Fe(r+n/2,e,t-i/2),Fe(r+n/2,e,t+i/2),Fe(r-n/2,e,t+i/2)]}function gh(r,e,t){let n=new Uint8Array(r*e*4),i=vh(918372);for(let a=0,o=0;a<e;a++)for(let c=0;c<r;c++,o+=4){let l=Math.max(0,Math.min(255,t(c,a,i)));n[o]=n[o+1]=n[o+2]=l,n[o+3]=255}let s=new Vn(n,r,e,kt);return s.wrapS=s.wrapT=wn,s.minFilter=Wn,s.magFilter=Ot,s.generateMipmaps=!0,s.needsUpdate=!0,s}function x0(){let r=vh(413),e=Array.from({length:256},()=>r()**3),t=gh(256,512,(a,o,c)=>{let l=o%128,h=a%128,u=(l===3||l===124)&&a%8<2;return 247-(e[a]*(8+13*Math.cos(o*Math.PI/128))+e[a>>2]*(11+10*Math.sin(o*Math.PI/256)))-c()*13-(l===0?42:0)-(h===0?32:0)-(u?64:0)}),n=gh(512,1024,(a,o,c)=>{let l=a%256,h=o/1024*Math.PI*2,u=5*Math.sin(h)+1.6*Math.cos(4*h),d=Math.max(0,1-Math.abs(Math.abs(l-128+u)-52)/25),p=Math.min(1,Math.max(0,4*Math.sin(.017*a+Math.cos(h))-.2));return 189+90*(c()-.5)-35*d-e[a%256]*p*37-(o<4?79:0)-68*Math.max(0,(Math.abs(a-256)-213)/43)+11*Math.sin(.052*a+Math.sin(3*h))});n.anisotropy=4;let i=new it({vertexColors:!0,roughness:.59,metalness:.18,map:t}),s=i.clone();return s.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <fog_vertex>",`
      #include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= mix(.65, .40, smoothstep(25., 475., vFogDepth));
      #endif
    `)},{steel:i,highSteel:s,road:new it({vertexColors:!0,roughness:.83,map:n}),glow:new lt({vertexColors:!0}),trim:new it({vertexColors:!0,roughness:.4,metalness:.31})}}function _i(r,e,t,n,i=!1){let s=new Be(e.geometry(),t);return s.name=n,s.castShadow=i,s.receiveShadow=!t.isMeshBasicMaterial,r.add(s),s}function _0(r,e){let t=new Ft,n=new Ft,i=12929065,s=19.16,a=3.34,o=[-7,22.6,44.7,64.3,81.3,96.15],c=[6.65,6.38,5.68,5.08,4.48,4.08,3.8];for(let u of[-1,1]){let d=u*s;for(let p=0;p<o.length;p++){let m=o[p],_=o[p+1]??98.7,f=c[p],x=a*2-.36*p,g=_-m,v=m+g*.5;t.box(d,v,0,f-.38,g,x-.65,i,[.78,1,1,.78]);for(let y of[-1,1]){let M=y*(x/2-.23);for(let b of[-1,1]){let E=b*(f*.5-.44);t.box(d+E,v,0,.88,g,x,i),t.box(d+E+b*.42,v,M,.095,g,.59,Yr,.85),t.box(d+b*(f*.5-.92),v,M,.16,g,.54,Ht,.86),t.box(d+b*(f*.5-1.02),v,M,.12,g,.56,dt,1.1)}for(let b=-1;b<=1;b++)t.box(d+b*(f-2.4)*.26,v,M,.19,g,.32,i,.93),t.box(d+b*(f-2.4)*.26-.083,v,M+.175*y,.03,g,.04,Yr);for(let b=1;b<Math.floor(g/3.5);b++)t.box(d,m+b*3.5,M-.055*y,f-1.85,.1,.19,i,.88);t.box(d+y*(f*.5-.22),v,0,.58,g,x-1.94,9776922);for(let b=-1;b<=1;b++)t.box(d+y*(f*.5+.08),v,b*(x-1.9)*.33,.31,g,.24,i)}t.box(d,m+.08,0,f+.22,.18,x+.18,10302498),p>0&&t.box(d,m+.18,0,f+.25,.045,x+.22,Yr,.85)}t.box(d,98.63,0,4.51,.46,6.42,12139301),t.box(d,98.98,0,3.76,.32,5.94,i),t.box(d,99.28,0,2.32,.35,4.15,dt),t.box(d,99.68,0,.86,.53,.99,Ht),n.box(d,100.13,0,.52,.57,.52,16724240,4.3),t.box(d,101.95,-1.6,.078,5.8,.078,Ht),t.box(d,-25,0,7.08,38,8.24,Ht),t.box(d,-43,0,8.9,4.7,9.22,9643798),t.box(d,-50.36,0,10,11,12,10392706),t.box(d,-45.3,0,10.55,.35,12.47,7497816);for(let p of[-1,1])t.box(d,-5.84,p*3.38,7.72,7,.58,dt,.72),t.box(d,-2.35,p*3.4,7.94,.27,.8,dt)}t.box(0,-44.7,0,35,3.2,6.33,Ht);for(let u of[-1,1])t.girder(Fe(u*16,-42,0),Fe(-u*16,-9,0),1.32,2.1,Ht);for(let u=1;u<o.length;u++){let d=o[u]-.93,p=3.18-.17*u,m=s*2-c[u]+.16,_=4.35-.37*u;t.box(0,d,0,m,p,_,dt,.84);for(let f of[-1,1]){let x=f*(_*.5+.1);t.box(0,d,x,m,p-.4,.26,13059883),t.box(0,d-p/2+.32,x+.11*f,m,.12,.15,Ht);for(let v of[-1,1])t.box(0,d+v*p*.48,x,m,.18,.71,i),t.box(0,d+v*p*.48+.1,x+.33*f,m,.043,.12,Yr,.99);let g=11+2*u;for(let v=0;v<g;v++){let y=m*((v+.5)/g-.5);t.box(y,d,x+.13*f,.087,p-.52,.148,i,.78)}for(let v of[-1,1]){let y=v*(m*.5-.45);t.box(y,d-.58,x,.99,p+1,.48,i),t.girder(Fe(y,d-p*.5-2.62,x),Fe(y-v*2.88,d-p*.5+.1,x),.3,.36,dt)}}for(let f of[-1,1]){let x=f*(m*.5-.35);for(let g=0;g<4;g++){let v=1.2+1.22*g;t.box(x-f*(v*.5-.44),d-p/2-2.24+.63*g,0,v,.69,_-.11,i,.88)}t.box(x,d-1.05,0,1.15,p+4.95,_+.8,dt,.92),t.box(x,d-3.35,0,1.26,.14,_+.95,Yr,.77)}for(let f=0;f<12;f++)t.box((f-5.5)*m/12,d-p/2-.044,0,.125,.19,_+.12,Ht,.8)}let l=_i(r,t,e.highSteel,"International Orange · south tower",!0),h=_i(r,n,e.glow,"Red aircraft warning lamps");l.position.z=h.position.z=-Zr;for(let u of[l,h]){let d=u.clone();d.name=d.name.replace("south","north"),d.position.z=-$o,r.add(d)}}function y0(r,e){let t=new Ft;for(let n of[-1,1])for(let[i,s,a]of[[yi,Zr,24],[Zr,$o,64],[$o,Jr,29]]){let o=l=>{let h=i===Zr?Math.abs(l*2-1):i===yi?l:1-l,u=i===Zr?2.1+94.5*h*h:-6+102.6*(.7*h+.3*h*h);return Fe(n*(15.88+3.28*h*h),u,-(i+(s-i)*l))},c=o(0);for(let l=1;l<=a*2;l++){let h=l/(a*2),u=o(h);if(t.pipe(c,u,.465,13323312,10),c=u,l%2!==0||l===a*2||u.y<Qi+1)continue;let d=o(h+.001).sub(o(h-.001)).normalize(),p=m=>u.clone().addScaledVector(d,m);t.pipe(p(-.21),p(.21),.567,Ht,10),t.pipe(p(-.17),p(.17),.58,11878438,10);for(let m of[-.162,.162]){let _=15.67*n,f=Fe(_,Qi+.26,u.z+m);t.pipe(f,Fe(u.x,u.y-.28,u.z+m),.066,11811876,5),t.box(_,Qi+.74,u.z+m,.28,1.71,.21,Ht)}t.box(15.67*n,Qi+1.62,u.z,.36,.19,.69,dt),t.box(15.67*n,Qi+.16,u.z,.58,.41,1.06,dt)}}_i(r,t,e.highSteel,"Suspension ropes, collars and paired vertical hangers",!0)}function M0(r,e,t,n){let i=new Ft,s=new Ft,a=new Ft,o=new Ft,c=n-t,l=-(t+n)/2,h=Qi;for(let u of[-1,1]){let d=u*10.17,p=4.17;i.quad(Fe(d-p,h,-t),Fe(d+p,h,-t),Fe(d+p,h,-n),Fe(d-p,h,-n),6842472,1,[0,0,1,0,1,c/18,0,c/18]),s.box(u*11.58,h-.39,l,12.02,.74,c,9734009),s.box(u*15.94,h+.08,l,3.38,.2,c,13615533),s.box(u*16.95,h-.72,l,1.45,2,c,Ht),s.box(u*17.45,h-1.8,l,.78,.26,c,dt),s.box(u*5.83,h+.38,l,.52,.77,c,11116692),s.box(u*5.83,h+.83,l,.29,.19,c,13288109),s.box(u*5.83,h+1.27,l,.137,.137,c,12802880),s.box(u*14.52,h+.26,l,.37,.54,c,10108453),s.box(u*14.52,h+.74,l,.19,.18,c,dt),s.box(u*14.52,h+1.15,l,.22,.19,c,dt);for(let m=0;m<6;m++)s.box(u*17.45,h+.41+m*.22,l,.115,.101,c,dt);s.box(u*17.45,h+1.65,l,.235,.145,c,dt);for(let m=t+1.5;m<n;m+=3.6)s.box(u*14.52,h+.72,-m,.139,1.22,.18,11155235),s.box(u*17.45,h+.91,-m,.167,1.57,.14,11222564),s.box(u*5.83,h+1.02,-m,.106,.49,.116,9711644);for(let[m,_]of[[6.42,15841353],[13.91,15657178]])s.box(u*m,h+.009,l,.132,.015,c,_);for(let m=t+4;m<n-2;m+=10.6)s.box(d,h+.01,-m,.134,.014,3.14,15986145),s.box(d,h+.025,-m-2.15,.128,.032,.164,15588543),s.box(u*5.82,h+.98,-m,.166,.096,.19,5786945),a.box(u*5.82,h+1.01,-m+.12,.154,.08,.058,16763219,1.62);for(let m=t+14;m<n;m+=34){if(Math.min(Math.abs(m-Zr),Math.abs(m-$o))<7)continue;let _=14.97*u,f=h+9.62;s.box(_,h+.69,-m,.68,1.48,.66,Ht),s.box(_,h+1.45,-m,.57,.24,.58,dt),s.section(Qo(_,h+1.55,-m,.378,.4),Qo(_,f+.46,-m,.222,.25),dt),s.box(_,f-.25,-m,.35,1.58,.39,dt),s.box(_,f+.49,-m,.44,.19,.49,Ht),s.box(_,f+.71,-m,.28,.39,.28,Yr,.8),s.girder(Fe(_,f-.25,-m),Fe(u*12.79,f+.72,-m),.19,.178,dt),s.girder(Fe(_,f-1.25,-m),Fe(u*13.1,f+.52,-m),.108,.096,Ht),s.box(u*12.31,f+.68,-m,1.11,.228,.35,10041119),o.box(u*11.53,f+.62,-m,1.28,.26,.57,8352620),a.box(u*11.53,f+.457,-m,1.1,.105,.465,16765844,2.44),m%3===0&&(s.box(u*14.95,h+3.41,-m,.72,1.05,.147,6438962),o.box(u*14.95,h+3.41,-m+.085,.65,.97,.08,14142652))}}_i(r,s,e.steel,"Highway · rolled railings and lanterns",!0),_i(r,i,e.road,"Highway · weathered bitumen"),_i(r,a,e.glow,"Highway · amber markers"),_i(r,o,e.trim,"Highway · satin metal")}function b0(r){if(typeof document>"u")return;let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#075749",t.fillRect(0,0,1024,512),t.strokeStyle="#f2f3db",t.lineWidth=8,t.strokeRect(13,13,998,486),t.fillStyle="#f5f2de",t.textAlign="center",t.font="600 56px Arial, sans-serif",t.fillText("N O R T H",620,98),t.beginPath(),t.moveTo(255,51),t.lineTo(298,61),t.lineTo(334,51),t.lineTo(350,75),t.quadraticCurveTo(334,90,342,126),t.quadraticCurveTo(338,151,298,159),t.quadraticCurveTo(255,152,253,127),t.quadraticCurveTo(262,90,242,75),t.closePath(),t.fill(),t.fillStyle="#111b27",t.font="bold 45px Arial",t.fillText("101",297,127),t.fillStyle="#f5f2de",t.font="bold 102px Arial",t.fillText("Sausalito",512,273),t.fillText("Marin County",512,390);for(let a of[225,799])t.fillRect(a-9,413,18,50),t.beginPath(),t.moveTo(a-33,445),t.lineTo(a,476),t.lineTo(a+33,445),t.fill();let n=new vn(e);n.colorSpace=Je,n.anisotropy=4;let i=new it({map:n,roughness:.66}),s=new nt(7.2,3.6);for(let a of[563,1351]){let o=new Be(s,i);o.position.set(10.29,4.52,-a+.265),o.name="US 101 North · Sausalito",o.receiveShadow=!0,r.add(o)}}function S0(r,e){let t=new Ft;for(let n of[563,1351]){t.box(10.29,4.52,-n,7.29,3.71,.48,7699062),t.box(14.95,.9,-n,.42,9.2,.43,dt);for(let i of[3.06,5.94])t.box(10.88,i,-n-.41,8.6,.25,.37,9078651),t.girder(Fe(14.95,i-1.72,-n-.4),Fe(12.72,i,-n-.4),.19,.18,dt)}_i(r,t,e.steel,"US 101 North · sign trusses",!0)}function xi(r,e,t,n,i){let s=e/2;return[[-s+i,t],[s-i,t],[s-.27*i,t+.27*i],[s,t+i],[s,n-i],[s-.27*i,n-.27*i],[s-i,n],[-s+i,n],[-s+.27*i,n-.27*i],[-s,n-i],[-s,t+i],[-s+.27*i,t+.27*i]].map(([a,o])=>Fe(a,r,o))}function ap(r,e,t,n){let i=[[0,1],[11,2],[10,3],[9,4],[8,5],[7,6]];for(let s=1;s<i.length;s++){let[a,o]=i[s-1],[c,l]=i[s];r.quad(e[a],e[c],e[l],e[o],t,n)}}function T0(r,e,t,n,i){let s=e*t,a=(o,c,l)=>Fe(s+e*l,i+c*Math.cos(o*Math.PI/8),n+e*c*Math.sin(o*Math.PI/8));r.pipe(Fe(s-e*.215,i,n),Fe(s,i,n),i,1447706,16);for(let o=0;o<16;o++){let c=(l,h,u,d,p)=>{r.quad(a(o,i*l,u),a(o+1,i*l,u),a(o+1,i*h,d),a(o,i*h,d),p)};c(1,.91,0,.026,2303015),c(.91,.69,.026,.026,1579033),c(.69,.53,.026,.016,11645874),c(.53,.13,.016,.021,o%2===0?3422009:9606290)}r.box(s+e*.019,i,n,.025,.111,.111,13093064)}function w0(r){let e=new Ft,t=new Ft,n=new Ft,i=new Ft,s=new Ft,a=16777215,o=3491412,c=1513756,l=12236976,h=r===2,u=r===1,d=r>0,p=h?2.81:u?2.38:2.31,m=h?2.03:u?1.95:1.84,_=h?2.38:u?1.72:1.43,f=h?1.08:u?.973:.875,x=xi(.176,m*.908,-p+.097,p-.106,.28),g=xi(.301,m*.982,-p+.012,p-.02,.321),v=xi(f*.64,m,-p,p,.302),y=xi(f-.09,m*.98,-p+.038,p-.106,.256),M=xi(f,m*.919,-p+.103,p-.268,.218);for(let F of[4,5,6,7,8,9])y[F].y-=d?.039:.078,M[F].y-=d?.06:.116;t.section(x,g,c,[.46,.98,.98,.46],!1),e.section(g,v,a,[.55,.98,.98,.55],!1),e.section(v,y,a,[.95,.83,.83,.95],!1),e.section(y,M,a,1.08,!1),ap(e,M,a,.95);let b=h?-p+.145:u?-p+.195:-p+.496,E=h?p-.9:u?p-1.18:p-1.14,C=b+(h?.1:u?.28:.802),D=E-(h?.655:u?.782:.854),W=xi(f-.018,m*.916,b,E,.174),k=xi(_-.063,m*(h?.813:u?.778:.759),C,D,.168),N=xi(_,m*(h?.761:u?.71:.679),C+.086,D-.144,.154);s.section(W,k,o,[.19,1.67,1.67,.19],!1),e.section(k,N,a,1.02,!1),ap(e,N,a,1.04);for(let F of[2,5,8,11])e.girder(W[F],k[F],.144,F===2||F===11?.162:.086,a);let B=h?-.2:(E+b)*.5;for(let F of[-1,1]){let V=F*m,I=F>0?3:10,A=F>0?4:9,j=(w,G,U=0)=>{let S=W[I].clone().lerp(W[A],w).lerp(k[I].clone().lerp(k[A],w),G);return S.x+=F*U,S};if(t.girder(j(0,.012,.013),j(1,.012,.013),.039,.029,l),t.girder(j(0,.966,.012),j(1,.966,.012),.028,.025,c),t.girder(j(h?.76:.51,0,.012),j(h?.76:.51,1,.012),.113,.053,c),u&&t.girder(j(.23,0,.012),j(.23,1,.012),.077,.041,c),h){let w=[j(-.012,.009,.014),j(-.012,.996,.014),j(.746,.996,.014),j(.746,.009,.014)];e.quad(...F===1?w:w.reverse(),a,.93)}let J=E-.265;t.box(V*.498,f+.055,J,.21,.047,.063,c),e.box(V*.545,f+.109,J,.174,.119,.166,a,.71),s.box(V*.545,f+.107,J-.085,.159,.09,.02,o);let q=h?.377:u?.356:.318;for(let w of[-1,1]){let G=w*(p-(h?.926:u?.888:.904));T0(t,F,m*.501,G,q);let U=(S,R)=>Fe(V*.502,q+R*Math.sin(S),G+R*Math.cos(S));for(let S=0;S<8;S++){let R=S*Math.PI/8,H=(S+1)*Math.PI/8;t.girder(U(R,q+.021),U(H,q+.021),.044,d?.049:.022,c)}}t.box(V*.485,f-.138,B+.17,.039,.034,.173,l),h||t.box(V*.485,f-.138,B-.834,.039,.034,.173,l),t.box(V*.504,.304,0,.024,.044,2.02,4868681);let ne=f-.231,Y=Fe(V*.201,ne,p-.024),$=Fe(V*.356,ne+.024,p-.079),te=Fe(V*.454,ne+.063,p-.179);t.girder(Y,$,.088,.145,c),t.girder($,te,.072,.133,c);for(let w of[Y,$,te])w.z+=.054;n.girder(Y,$,.051,.075,16772302,2.14),n.girder($,te,.044,.048,16768951,1.84);let ue=Fe(V*.172,f-.156,-p-.014),Q=Fe(V*.369,f-.156,-p+.025),T=Fe(V*.489,f-.146,-p+.268);t.girder(ue,Q,.06,.151,7475730),t.girder(Q,T,.06,.15,7475730);for(let w of[ue,Q,T])w.z-=.039;n.girder(ue,Q,.042,.073,16720402,1.31),n.girder(Q,T,.036,.067,15931402,1.12),u&&(t.box(V*.319,_+.032,(C+D)*.5,.067,.062,D-C-.15,c),t.box(V*.319,_+.068,(C+D)*.5,.059,.021,D-C-.18,l)),d||t.pipe(Fe(V*.312,.248,-p+.11),Fe(V*.312,.248,-p+.033),.066,l)}if(h)e.box(0,(_+f)*.5,b+.124,m*.824,_-f-.04,.219,a),t.box(0,(_+f)*.5,b,.025,_-f-.06,.053,c);else{let F=(C+D)*.5;s.box(0,_+.005,F,m*.538,.015,(D-C)*.544,1582643),e.box(0,_-.033,C+.01,m*.68,.061,.265,a),n.box(0,_-.059,C-.128,m*.246,.039,.026,12523277)}let O=f*.551;t.box(0,O,p-.025,m*.394,.247,.088,1447706);for(let F=0;F<3;F++)t.box(0,O-.084+F*.084,p+.023,m*.358,.018,.019,6711146);t.box(0,.313,p-.005,m*.584,.099,.06,1644827),t.box(0,.292,-p+.016,m*.663,.048,.05,3355700);for(let F of[-1,1]){let V=F>0?.428:f*.599,I=F*(p+.05);t.box(0,V,I-.019*F,.396,.185,.05,2500393),t.box(0,V,I+.014*F,.362,.16,.024,15657433),t.box(0,V+.049,I+.031*F,.197,.022,.012,11355193);for(let A=-3;A<=3;A++)t.box(A*.042,V-.017,I+.033*F,.021,.061,.013,3160131)}return i.quad(Fe(-m*.704,.037,p+.54),Fe(m*.704,.037,p+.54),Fe(m*.704,.037,-p-.54),Fe(-m*.704,.037,-p-.54),16777215,1,[0,0,1,0,1,1,0,1]),[e,t,n,i,s]}function E0(r,e){let t=vh(5871),n=[[],[],[]],i=[15198175,3949130,1844526,11348512,8092020,11382191,15131610,2374997,16118246,13211441],s=gh(64,128,(d,p)=>{let m=Math.abs((d+.5)/32-1),_=Math.abs((p+.5)/64-1),f=Math.sqrt(Math.max(0,m-.5)**2+(1.72*Math.max(0,_-.646))**2);return 255*Rt.smoothstep(.49-f,0,.39)});s.wrapS=s.wrapT=ai;let a=new lt({color:1117709,alphaMap:s,opacity:.69,transparent:!0,fog:!1,toneMapped:!1,depthWrite:!1}),o=new it({vertexColors:!0,roughness:.123,metalness:.51,envMapIntensity:1.47}),c=Jr-yi+36;for(let d of[-1,1])for(let p=0;p<2;p++){let m=p===0?18:23,_=d*(p===0?21.6:15.3);for(let f=0;f<m;f++){let x=t()>.85?2:t()<.47?1:0;n[x].push({x:d*((p===0?8.23:12.12)+.22*(t()-.5)),start:(f+t()*.57)*c/m,speed:_,color:x===2?14999248:i[Math.floor(t()*i.length)]})}}let l=new it({vertexColors:!0,roughness:.27,metalness:.38}),h=new be,u=n.map((d,p)=>w0(p).map((m,_)=>{let f=new zi(m.geometry(),[l,e.trim,e.glow,a,o][_],d.length);return f.name="Northbound & southbound traffic",f.instanceMatrix.setUsage(Zs),f.frustumCulled=!1,f.receiveShadow=_<2||_===4,f.castShadow=_<2,r.add(f),f}));return(d,p)=>{for(let m=0;m<u.length;m++){let _=0,f=u[m];for(let x of n[m]){let g=((x.start+x.speed*p)%c+c)%c+yi-18;if(!(g<Math.max(yi+15,d-14)||g>Math.min(Jr-15,d+350))){h.makeRotationY(x.speed>0?Math.PI:0).setPosition(x.x,Qi,-g);for(let v of f)v.setMatrixAt(_,h);f[0].setColorAt(_,mh(x.color)),_++}}for(let x of f)x.count=_,x.visible=_>0,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}}}function op(r){let e=new $e;e.name="Golden Gate · Northbound";let t=x0();_0(e,t),y0(e,t);let n=[];for(let a=0;a<4;a++){let o=new $e,c=yi+a*(Jr-yi)/4,l=c+(Jr-yi)/4;M0(o,t,c,l),n.push({part:o,start:c,end:l}),e.add(o)}b0(e),S0(e,t);let i=E0(e,t);r.add(e);let s=(a=0,o=0)=>{e.visible=a>=0&&a<=Jr+15;for(let{part:c,start:l,end:h}of n)c.visible=h>a-20&&l<a+400;i(a,o)};return s(0,0),s}function $r(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}var A0=["BAY  BOOKS","LUCCA","FOG LINE","GOLDEN GATE","PACIFIC","SALT & SAGE","FERRY  CO.","GRANT"],C0=["BOOKS","HOTEL","CAFE","MOTEL","PIZZA","HOTEL","COFFEE","PARK"],lp=["#233f3a","#8f2c23","#245865","#1a393f","#a33320","#6f211b","#263f43","#ab531f"];function R0(r=!1){let e=$r(745),t=384,n=document.createElement("canvas");n.width=n.height=t*(r?4:8);let i=n.getContext("2d");r&&i.scale(.5,.5);let s=(g,v,y,M,b)=>{i.fillStyle=b,i.fillRect(g,v,y,M)},a=(g,v)=>{i.fillStyle=v,i.beginPath(),i.moveTo(g[0],g[1]);for(let y=2;y<g.length;y+=2)i.lineTo(g[y],g[y+1]);i.closePath(),i.fill()},o=(g,v,y,M,b,E)=>{i.lineWidth=b,i.strokeStyle=E,i.beginPath(),i.moveTo(g,v),i.lineTo(y,M),i.stroke()},c=(g,v,y,M,b,E,C=!1)=>{let D=i.createLinearGradient(g,v,g+(C?y:0),v+(C?0:M));D.addColorStop(0,b),D.addColorStop(1,E),s(g,v,y,M,D)},l=(g,v,y,M,b,E,C="Georgia")=>{i.save(),i.textAlign="center",i.textBaseline="middle",i.font="bold 100px "+C,i.fillStyle=E,i.translate(v,y),i.scale(M/i.measureText(g).width,b/70),i.fillText(g,0,0),i.restore()},h=document.createElement("canvas");h.width=h.height=t;let u=h.getContext("2d"),d=u.createImageData(t,t);for(let g=0;g<d.data.length;g+=4){let v=e()>.5?255:0;d.data.set([v,v,v,e()*47],g)}u.putImageData(d,0,0);let p=(g,v,y,M,b)=>{i.save(),i.beginPath(),i.rect(g,v,y,M),i.clip();let E=e()<.13,C=E?"#eca556":b%2?"#78919b":"#9cabb2";c(g,v,y,M,C,E?"#89451e":"#212930");for(let D=g;D<g+y;D+=24){let W=v+M*(.15+e()*.32);s(D,W,24,M,E?"#85411f30":"#25272c65");for(let k=0;k<5;k++)s(D+7,W+6+16*k,9,9,k%2?"#ffffff1f":"#19182059")}if(e()>.52){let D=M*(.12+e()*.65);s(g,v,y,D,E?"#ffd9a0ae":"#d1c6b32b");for(let W=3;W<D;W+=5)s(g,v+W,y,1.8,"#eadbb859");s(g,v+D,y,3,"#e0ccaa8c")}else for(let D=0;D<7;D++){let W=3+D*y*.032;s(g+W,v,2,M,"#e4d2bd38"),s(g+y-W,v,2,M,"#e4d2bd38")}a([g,v+M*.35,g+y,v-M*.1,g+y,v+M*.17,g,v+M*.6],"#fff3d509"),c(g,v,y,M*.16,"#110e13b8","#00000000"),c(g,v,y*.13,M,"#140c1388","#00000000",!0),i.restore()};function m(g){if(s(0,0,384,384,g==="stucco"?"#e7e4df":"#c1bab1"),g==="brick")for(let v=0;v<32;v++)for(let y=-1;y<13;y++){let M=32*y+v%2*16,b=12*v,E=158+Math.round(e()*60);s(M,b,31,11,"rgb("+E+","+(E-8)+","+(E-18)+")"),s(M,b,31,1,"#f1dfd87c"),s(M,b+10,31,1,"#694a403d")}if(g==="siding")for(let v=0;v<384;v+=16)c(0,v,384,16,"#b6b2ab","#fffefa"),s(0,v,384,2,"#8f8f8f");if(g==="stone")for(let v=0;v<384;v+=48)for(let y=0;y<384;y+=96)c(y+1,v+1,94,46,"#d7d2cc","#f0efed"),s(y+3,v+1,91,2,"#fffdf7"),s(y,v+46,96,2,"#64524965");for(let v=0;v<30;v++)c(e()*384,e()*250,2+e()*14,30+e()*120,"#4828170d","#72432400")}function _(g,v){let y=v?28:86,M=v?39:52,b=384-2*y,E=v?290:260,C=v||g%4===0?"#f7eedb":g%3===0?"#c4b9a8":"#e5d5c0";s(y-9,M+7,b+24,E+21,"#2b1e2048"),s(y-5,M-6,b+10,E+12,C),s(y+3,M+4,b-6,E-1,"#746760"),s(y+8,M+8,b-16,E-16,"#2e3030");let D=v?2:g%2+1;for(let W=0;W<D;W++){let k=y+11+(b-20)*W/D,N=(b-20)/D;if(p(k,M+12,N-3,E-24,g),s(k-5,M+8,6,E-16,C),s(k,M+E*.47,N,6,C),s(k,M+E*.47+6,N,3,"#171413cb"),g%3===1&&(s(k+N*.48,M+12,3,E-24,C),s(k,M+E*.23,N,3,C)),g%3===2){s(k,M+E*.2,N,4,C);for(let B=1;B<4;B++)s(k+N*B/4,M+12,3,E*.17,C)}}c(y-15,M+E+15,b+38,46,"#271a20a4","#2c283000"),c(y-14,M+E+3,b+28,16,"#fff9e6","#b1a594"),s(y-21,M+E+3,b+42,5,C),v||(s(y-18,M-16,b+36,17,C),s(y-27,M-20,b+54,6,"#fff6e4"),s(y-17,M-4,b+37,4,"#43383e5e")),c(0,0,384,25,"#26161d54","#28142200")}function f(g){let v=[["#141910","#25301c","#455326","#707b30","#b7b542"],["#0c1e17","#1a3322","#34512e","#556c38","#a0a64e"],["#312b0c","#624319","#946825","#c28d24","#edbb43"]][g],y=[];function M(b,E,C,D,W){let k=C*(g===1?1.1:1),N=b+Math.sin(k)*D,B=E-Math.cos(k)*D;if(o(b,E,N,B,.7+W*.77,W>2?"#3c301e":"#473614"),!W){y.push([N,B]);return}M(N,B,C*.8-(.24+e()*.62),D*(.56+e()*.28),W-1),M(N,B,C*.8+(.2+e()*.6),D*(.52+e()*.32),W-1),W===3&&M(N,B,C*.68+(e()-.5)*.55,D*.84,W-1)}for(let b=-1;b<2;b++)M(192,348,b*.93+(e()-.5)*.21,b?54:81,5);for(let[b,E]of y){let C=11+e()*17,D=(190-E)/126+e()*.85;for(let W=0;W<93;W++){let k=e()*Math.PI*2,N=C*Math.sqrt(e()),B=Math.sin(k)*N,O=Math.cos(k)*N*.77,F=b+B,V=E+O;if(F<12||F>371||V<12||V>370)continue;let I=Math.min(4,Math.max(0,Math.floor(1.1+D-O/13+e()*2.1-1))),A=1.5+e()*4.5;a([F-A,V+1,F+A*.58,V-A*.8,F+A,V+A*.4,F,V+A*.82],v[I])}}}for(let g=0;g<64;g++){if(i.save(),i.translate(g%8*t,Math.floor(g/8)*t),i.beginPath(),i.rect(0,0,384,384),i.clip(),g===0&&s(0,0,384,384,"#fff"),g===1){s(0,0,384,384,"#57565b");for(let v=0;v<40;v++){let y=e()*384,M=e()*384;for(let b=0;b<10;b++){let E=y+e()*14-6,C=M+e()*13-4;o(y,M,E,C,e()*1.25,"#2d292988"),y=E,M=C}}for(let v of[52,63,124,135,246,257,315,326])c(v,0,15,384,"#1d1b2017","#1d1b2008",!0)}else if(g===2){s(0,0,384,384,"#726d68");for(let v=0;v<384;v+=96)for(let y=0;y<384;y+=48)s(v+1,y+1,94,46,e()>.45?"#bdb5ae":"#b3aea6"),s(v+2,y+2,91,1,"#dcd8d6");c(0,310,384,74,"#100d1200","#100d1259")}else if(g===3)m("brick");else if(g===4)m("siding");else if(g===5)m("stucco");else if(g===6)m("stone");else if(g===7){c(0,0,384,384,"#c4d0d3","#39434a");for(let v=0;v<384;v+=70)s(v,65+e()*125,70,260,"#1e252ec9");a([0,72,384,12,384,60,0,132],"#fff4de40")}else if(g>=8&&g<16)m(g<12?"brick":g<14?"stone":"stucco"),_(g,!1);else if(g>=16&&g<20){for(let y=0;y<280;y++){let M=24+e()*338,b=188+e()*116-47*Math.cos(M/32),E=9+e()*22;a([M-E,b,M+E*.7,b-E,M+E,b+E,M-E*.5,b+E*.6],e()>.5?"#324a1c":"#516031")}let v=[["#cc2920","#f2583c"],["#f08926","#f4a62e"],["#ecd6c3","#f2f3e2"],["#af2638","#e95465"]][g-16];for(let y=0;y<130;y++){let M=19+e()*341,b=112+e()*143-27*Math.cos(M/42),E=8+e()*13;a([M-E,b,M,b-E,M+E,b,M+E*.6,b+E,M-E*.35,b+E],v[y%2])}}else if(g>=20&&g<24)s(0,0,384,384,"#1e6854"),s(12,17,360,12,"#c2c9b4"),s(12,355,360,12,"#c2c9b4"),l(["POLK","UNION","HYDE","GRANT"][g-20],192,210,303,195,"#fffbe4","Arial");else if(g>=24&&g<32){let v=lp[g-24];s(0,0,384,384,v),c(0,120,384,230,"#452f2a","#192026");for(let y=0;y<4;y++){let M=9+y*93;p(M,123,86,y===1?246:188,g+y),s(M,160,86,6,"#271f1f"),s(M+1,123,2,188,"#c4a990");for(let b=0;b<4;b++)s(M+9+b*18,142,4,4,"#ffdb97")}s(5,21,374,3,"#d3af76"),s(5,99,374,2,"#d3af76"),l(A0[g-24],192,61,327,36,"#fff2d4"),c(0,0,384,28,"#1b141970","#100b0e00")}else if(g>=32&&g<40){let v=lp[g-32],y=C0[g-32],M=327/y.length;s(0,0,384,384,v);for(let b of[20,355]){s(b,10,9,364,"#efbb78"),s(b+2,10,3,364,"#fff4cd");for(let E=0;E<22;E++)s(b+21*(b===20?1:-1),15+E*17,8,4,"#fff2bc")}for(let b=0;b<y.length;b++){let E=32+M*(b+.5);l(y[b],201,E+2,194,M*.77,"#311413","Arial"),l(y[b],192,E,194,M*.77,"#fff6c7","Arial")}}else if(g>=40&&g<48){s(0,0,384,384,"#f0eee3"),c(0,0,384,86,"#dad4c7","#706862"),s(0,95,384,13,"#fff");for(let v=0;v<384;v+=48)s(v+3,115,39,162,"#796d68"),c(v+5,120,29,136,"#faf7e9","#b8afa7",!0),g%2&&s(v+9,131,20,70,"#d7cfc0");s(0,284,384,14,"#8e8983"),c(0,298,384,67,"#fffef7","#a09789"),s(0,337,384,9,"#ece6dd")}else if(g===48||g===49){for(let v=6;v<384;v+=18)s(v,1,3,382,"#242124");for(let v=0;v<384;v+=96)s(v,0,5,384,"#222326");for(let v of[3,65,325,370])s(0,v,384,8,"#232325");if(g===49)for(let v=0;v<384;v+=23)o(v,0,v+48,384,3,"#4b4542")}else if(g===50){for(let v=0;v<384;v+=28)s(0,v,384,10,"#27252a");s(0,0,17,384,"#27262a"),s(367,0,17,384,"#27262a")}else if(g===51){for(let v=0;v<384;v+=48)s(v,0,48,384,"#933425"),s(v,0,24,384,"#fbeddc");c(0,0,384,384,"#1b0d1762","#210e1800")}else if(g>=52&&g<56){let v="#e7bc72",y="#e7cf9a",M="#23434e",b="#a94632";if(s(0,0,384,384,g%2?M:b),g===52||g===53){i.fillStyle=v,i.beginPath(),i.arc(189,159,133,0,Math.PI*2),i.fill();for(let E=138;E<325;E+=17)s(45,E,300,5,g%2?M:b);a([0,200,93,99,126,134,206,60,320,211,384,173,384,270,0,270],g%2?b:M),a([155,106,206,60,251,119,211,99,201,112,189,97],y),l(g===52?"SIERRA":"WESTWARD",192,265,338,68,y),l(g===52?"CALIFORNIA":"SAN FRANCISCO",192,336,275,24,y,"Arial")}else l("PACIFIC",192,98,328,94,y,"Arial"),l(g===54?"SUPPLY":"UNION",192,199,320,86,v,"Arial"),s(28,264,328,5,y),l(g===54?"WAREHOUSE":"EST. 1908",192,310,285,29,y,"Arial");i.globalAlpha=.45,i.drawImage(h,0,0),i.globalAlpha=1}else if(g>=56&&g<59)f(g-56);else if(g===59){for(let v=0;v<384;v+=4){let y=Math.sin(Math.PI*v/387),M=(105+e()*78)*Math.sqrt(y),b=e()>.5?"#59652e":"#384721";for(let E of[-1,1]){let C=192+E*M,D=v+18+e()*38;a([192,v,C,D,192,v+6],b),o(192,v,C,D,1.3,"#95a553")}}s(188,0,8,384,"#63572b")}else if(g===60){for(let[v,y]of[[184,"#17171b"],[120,"#afaca6"],[100,"#313037"],[50,"#c8c3b9"]])i.fillStyle=y,i.beginPath(),i.arc(192,192,v,0,Math.PI*2),i.fill();for(let v=0;v<6.25;v+=Math.PI/4)o(192,192,192+Math.cos(v)*110,192+Math.sin(v)*110,12,"#aaa9a3")}else if(g===61){s(0,0,384,384,"#efeee9");for(let v=0;v<384;v+=16)s(v,0,3,384,"#89837e");for(let v=0;v<384;v+=44)s(0,v,384,3,"#858477")}else g===62?c(0,0,384,384,"#777578","#eeeef1"):g===63&&(s(0,0,384,384,"#185546"),l("CALIFORNIA",192,210,339,198,"#fffbe4","Arial"));g&&g<48&&(i.globalAlpha=g===1?1:.42,i.drawImage(h,0,0),i.globalAlpha=1),i.restore()}let x=new vn(n);return x.colorSpace=Je,x.anisotropy=4,x}var xh=new Map;function I0(r){return xh.has(r)||xh.set(r,new ye(r)),xh.get(r)}var Kr=16777215,Mi=3354936,er=15327177,cp=[14078149,15054726,11782351,9284526,13862767,14599572,8953496],hp=[11762016,12814441,12031616,15060908,10582633];function el(){return{p:[],n:[],uv:[],c:[],idx:[]}}var _h=new P,up=new P,dp=new P,nl=class{constructor(){this.out=[el(),el(),el(),el()],this.facing(1,0,0)}facing(e,t,n=0){this.side=e,this.z=t,this.setback=n}q(e,t,n,i,s=0,a=Kr,o=1,c=0,l=0,h=1,u=1){up.fromArray(n).sub(_h.fromArray(e)),dp.fromArray(i).sub(_h.fromArray(t));let d=_h.crossVectors(up,dp).normalize();if(d.lengthSq()<1e-8)return;let p=0,m,_,f,x;if(s>=100){p=s<104?1:s<108?2:3;let b=s%4;m=(b+c*.99+.005)/4,f=(b+h*.99+.005)/4,_=.004+l*.992,x=.004+u*.992}else m=(s%8+.014+c*.972)/8,f=(s%8+.014+h*.972)/8,_=1-((s>>3)+.986-l*.972)/8,x=1-((s>>3)+.986-u*.972)/8;let g=this.out[p],v=g.p.length/3,y=I0(a),M=this.side;for(let b of[e,t,n,i]){g.p.push((this.setback-b[2])*M,b[1]-8.2,this.z+M*b[0]),g.n.push(-M*d.z,d.y,M*d.x);let E=b[3]??o;g.c.push(y.r*E,y.g*E,y.b*E)}g.uv.push(m,_,f,_,f,x,m,x),g.idx.push(v,v+1,v+2,v,v+2,v+3)}face(e,t,n,i,s,a=0,o=Kr,c=1){this.q([e,n,s],[t,n,s],[t,i,s],[e,i,s],a,o,c)}slab(e,t,n,i,s,a=0,o=Kr,c=1){this.q([e,n,s],[t,n,s],[t,n,i],[e,n,i],a,o,c)}end(e,t,n,i,s,a=0,o=Kr,c=1){this.q([e,t,i],[e,t,s],[e,n,s],[e,n,i],a,o,c)}box(e,t,n,i,s,a,o,c=0){this.face(e,t,n,i,a,c,o),this.end(e,n,i,s,a,c,o,.86),this.end(t,n,i,a,s,c,o,.86),this.slab(e,t,i,s,a,0,o),this.slab(e,t,n,a,s,0,o,.58),this.face(t,e,n,i,s,c,o)}tube(e,t,n,i){let[s,a,o]=e,[c,l,h]=t,u=Math.hypot(c-s,l-a)||1,d=n*(l-a)/u,p=-n*(c-s)/u;this.q([s-d,a-p,o],[s+d,a+p,o],[c+d,l+p,h],[c-d,l-p,h],0,i),this.q([s,a,o-n],[s,a,o+n],[c,l,h+n],[c,l,h-n],0,i,.72)}meshes(e,t){this.out.forEach(({p:n,n:i,c:s,uv:a,idx:o},c)=>{if(!n.length)return;let l=new He;for(let[u,d,p]of[["position",n,3],["normal",i,3],["color",s,3],["uv",a,2]])l.setAttribute(u,new ve(d,p));l.setIndex(o),l.computeBoundingSphere();let h=new Be(l,e[c]);h.receiveShadow=!0,h.castShadow=!0,h.name=["Street • wood, masonry & landscaping","Street • painted houses","Street • hotels","Street • Pacific storefronts"][c],t.add(h)})}};function P0(r,e,t,n,i,s){let a=[[[0,0],[.08,0],[.2,.92],[.41,.92],[.52,0],[1,0]],[[0,0],[.066,0],[.19,.94],[.413,.94],[.543,0],[1,0]],[[0,0],[1,0]],[[0,0],[.048,0],[.145,.83],[.317,.83],[.397,0],[.606,0],[.69,.83],[.87,.83],[.967,0],[1,0]],[[0,0],[1,0]],[[0,0],[.052,0],[.17,.89],[.323,.89],[.462,0],[.55,0],[.68,.89],[.84,.89],[.95,0],[1,0]],[[0,0],[1,0]],[[0,0],[.072,0],[.165,.84],[.326,.84],[.43,0],[.57,0],[.667,.84],[.83,.84],[.93,0],[1,0]]][n>=108?n-104:n-100],o=l=>(l-.5)*e,c=n<110?1.35:.17;for(let[l,h,u,d]of[[0,.173,.08,.08],[.173,.232,c,.12],[.232,.916,0,0],[.916,1,.07,.07]])if(l===.232)for(let p=1;p<a.length;p++){let[m,_]=a[p-1],[f,x]=a[p];if(r.q([o(m),t*l,_,.78],[o(f),t*l,x,.78],[o(f),t*h,x,1],[o(m),t*h,_,1],n,i,1,m,l,f,h),(_||x)&&(r.q([o(m),t*h,_],[o(f),t*h,x],[o(f),t*h,0],[o(m),t*h,0],0,er),r.q([o(m),t*l,0],[o(f),t*l,0],[o(f),t*l,x],[o(m),t*l,_],0,12563621),s))for(let g of[.239,.454,.666,.897]){let v=t*g;r.q([o(m),v,_+.11],[o(f),v,x+.11],[o(f),v+.075,x+.11],[o(m),v+.075,_+.11],0,er),r.q([o(m),v+.075,_+.11],[o(f),v+.075,x+.11],[o(f),v+.075,x],[o(m),v+.075,_],0,er)}}else r.q([o(0),t*l,u,l?.83:.46],[o(1),t*l,u,l?.83:.46],[o(1),t*h,d],[o(0),t*h,d],n,i,1,0,l,1,h);for(let l of[o(0),o(1)])r.q([l,t*.173,0],[l,t*.173,c],[l,t*.232,.12],[l,t*.232,0],0,4801085);r.face(o(0),o(1),t*.167,t*.173,c,0,[4675962,7487556,2442308,12159825,7940898,2118467,4802368,4798254][n>=108?n-104:n-100]),r.box(o(0),o(1),t*.971,t*.992,0,.36,er)}function tl(r,e,t,n,i,s,a=t*.92){let o=e-n/2,c=e+n/2,l=2433576;for(let h=0;h<i;h++){let u=t+h*a;if(r.box(o,c,u-.15,u,0,1.14,l),r.face(o,c,u,u+1,1.14,48),r.end(o,u,u+1,0,1.14,48),r.end(c,u,u+1,1.14,0,48),s&&(r.tube([o+.06,u-.85,0],[o+.06,u,1.07],.046,l),r.tube([c-.06,u-.85,0],[c-.06,u,1.07],.046,l),r.tube([o,u+1,1.14],[c,u+1,1.14],.04,l)),h>0){let d=o+.46,p=c-.48;r.q([d,u-a,.32],[d,u-a,1.07],[p,u,1.07],[p,u,.32],50),r.tube([d,u-a,1.07],[p,u,1.07],.081,l),r.tube([d,u-a+.92,1.07],[p,u+.92,1.07],.038,l)}}r.face(c-.66,c,t+(i-1)*a,t+(i+.27)*a,.36,50)}function L0(r,e,t,n){let i=Math.min(t-6.2,6.6),s=i+5.32;r.box(e-.2,e+.2,i,s,.38,1.86,2565928);for(let a of[1,-1])r.end(e+.21*a,i+.1,s-.1,a>0?1.817:.42,a>0?.42:1.817,32+n,16777215,1.54);for(let a of[i+.43,s-.43])r.box(e-.1,e+.1,a,a+.12,-.07,.43,Mi)}function pp(r,e,t,n,i,s){r.box(e-n,e+n,t-.19,t,i,i+.27,6767155),r.box(e-n-.035,e+n+.035,t-.046,t+.03,i,i+.3,10511682),r.face(e-n-.12,e+n+.12,t-.17,t+.53,i+.29,16+s,16777215,1.6),r.face(e-n-.05,e+n+.05,t-.18,t+.61,i+.14,16+s,16777215,1.24)}function D0(r,e,t,n,i,s,a,o,c,l){let h=$r(a),u=-e/2,d=e/2,p=i>=8,m=p?hp[a%hp.length]:cp[a%cp.length],_=a%2?er:13747118;r.slab(u,d,t,-16,0,1,12499122);for(let f of[-1,1]){let x=f*d,g=p?104+i%4:i<4?100+i:104+i;for(let v=0;v<2;v++){let y=-v*8,M=y-8,b=[100,101,107,109,110,111][(a+3)%6];if(r.end(x,0,t,f>0?y:M,f>0?M:y,v===0?g:b,16183789,.88),c){r.box(x-.12,x+.12,.04,t,y-.18,y+.03,_);let E=t*(p?.246:.228);r.box(x-.32,x+.32,E-.12,E,M,y,_),r.box(x-.17,x+.17,t-.84,t-.77,M,y,_),r.tube([x+f*.13,0,y-.38],[x+f*.13,t-.3,y-.38],.071,4671559)}}f===r.side&&c&&l!==null&&(r.end(x+f*.054,t*.34,t*.84,f>0?-.64:-7.83,f>0?-7.83:-.64,l,15456441,.85),r.box(x-.08,x+.08,t*.84,t*.844,-7.83,-.64,4470568)),r.box(x-.11,x+.11,t-.28,t+.06,-16,.23,_)}if(p){let x=(t-3.9)/(n-1),g=Math.max(3,Math.round(e/3)),v=[16772054,14282224,15848894,15654095,15656155][a%5];if(i<12){if(r.q([u,0,.03,.62],[d,0,.03,.62],[d,t,.03],[u,t,.03],104+i%4,v),i===8||i===10)tl(r,e*.01,t*.325,e*.39,4,o,.153*t);else for(let y of[-e*.15,e*.15])r.box(y-.096,y+.096,t*.18,t,-.01,.16,14007959);r.box(u,d,t*.975,t+.02,-.01,.38,_),i===9&&(r.q([u,t*.17,1.64],[d,t*.17,1.64],[d,t*.24,.04],[u,t*.24,.04],105,Kr,1,0,.17,1,.24),r.face(u,d,t*.162,t*.17,1.64,0,3620147))}else{r.face(u,d,0,3.9,0,24+a%8);for(let y=0;y<g;y++)for(let M=0;M<n-1;M++){let b=u+e*y/g,E=b+e/g,C=3.9+x*M;r.face(b,E,C,C+x,0,8+(a+M+y)%4,v,1.14),o&&r.box(b+.42,E-.42,C+x*.143,C+x*.18,0,.22,_)}}if(i>=12){for(let y of[u,d-.21])r.box(y,y+.21,0,t-.58,-.03,.204,m);r.box(u,d,3.9-.01,3.9+.24,-.02,.38,_),r.q([u,2.4,1.65],[d,2.4,1.65],[d,3.05,0],[u,3.05,0],a%2?51:0,a%2?16777215:2639176),r.face(u,d,2.17,2.4,1.65,a%2?51:0,a%2?16777215:3163206),a%3||tl(r,0,3.9+.6,e*.47,n-1,o),r.box(u,d,t-.86,t-.14,-.05,.32,_,40+a%8),r.box(u-.14,d+.14,t-.15,t+.05,-.28,.74,_)}}else if(P0(r,e,t,(i<4?100:104)+i,[16775406,15988991,16777215,16775145][a%4],o),i===2&&tl(r,e*.12,t*.26,e*.56,3,o),i===4&&tl(r,-e*.18,t*.26,e*.55,3,o),o&&[0,1,3,5,7].includes(i)){let f=(i<2?-.194:-.27)*e;for(let x=0;x<3;x++){let g=t*(.287+x*.211);(a+x)%3!==1&&pp(r,f,g,e*.079,.88,(a+x)%4),i>=3&&(a+x)%2===0&&pp(r,-f,g,e*.078,.86,a%3)}}s>=0&&i!==3&&L0(r,e*-.4,t,s),o&&(r.tube([d-.15,0,.18],[d-.15,t,.18],.065,Mi),h()>.68&&(r.box(u+.24,u+.78,t,t+1.14,-6,-5.2,10187348,3),r.box(u+.17,u+.86,t+1.12,t+1.29,-6.05,-5.15,10983300),r.box(u+.21,u+.45,t+1.28,t+1.57,-5.85,-5.56,8603427)),h()>.32&&(r.tube([d-1,t,-2],[d-1,t+2.3,-2],.032,Mi),r.tube([d-1.63,t+2.15,-2],[d-.37,t+2.15,-2],.033,Mi)))}function U0(r,e,t,n,i,s,a){let o=$r(s);function c(l,h,u,d,p,m){let _=Math.cos(p)*d,f=Math.sin(p)*d,x=d*(.86+o()*.3),g=(o()-.5)*d,v=(o()-.5)*d;r.q([l-_,h-.43*x,u-f,.4],[l+_,h-.43*x,u+f,.4],[l+_+g,h+1.57*x,u+f+v,1.63],[l-_+g,h+1.57*x,u-f+v,1.63],m)}if(i<3){let l=(o()-.5)*1.26,h=.7+o()*.6;r.tube([e,.1,t],[e+l,n*.57,t+.21],.16,5326389);for(let u=0;u<(a?13:6);u++){let d=u*2.3999,p=(.045+o()*.22)*n*h,m=e+l+Math.cos(d)*p,_=t+Math.sin(d)*p*.81,f=n*(.45+o()*.32)-p*.21,x=[e+l*.73,n*.38,t+.16],g=[m*.54+x[0]*.46,f*.57+x[1]*.43-.26,t+(_-t)*.36];r.tube(x,g,.083,4338463),r.tube(g,[m,f,_],.052,4865066);let v=n*(.145+.075*o());c(m,f,_,v,d,56+i),a&&c(m,f+.2,_,v*1.1,d+1.38,i===2?58:56+u%2)}}else{r.tube([e,.12,t],[e-.58,n,t],.22,7823428);let l=e-.58;for(let h=0;h<(a?23:14);h++){let u=h*2.4,d=Math.cos(u),p=Math.sin(u),m=.34+o()*.32,_=2+o()*1.7,f=o()*2.7-.8,x=(g,v)=>[l+d*_*g-p*m*v,n+f*g+3.65*g*(.72-g),t+p*_*g+d*m*v];for(let g=0;g<3;g++){let v=g/3,y=(g+1)/3;r.q(x(v,-1),x(v,1),x(y,1),x(y,-1),59,Kr,1.32,0,1-v,1,1-y)}}}}function N0(r,e,t,n,i,s){r.box(e-.105,e+.105,.16,n+.45,t-.1,t+.1,5916470),r.box(e-.068,e+.068,n-.08,n+.08,t-1.48,t+1.48,5916470);for(let o of[-1.37,0,1.37]){if(r.box(e-.067,e+.067,n,n+.23,t+o-.068,t+o+.068,3618615),i&&r.tube([e,n-1,t],[e,n,t+o],.032,Mi),s)continue;let c=l=>[e+l*36,n+.2-l*(1-l)*(4+o),t+o];for(let l=0;l<6;l++)r.tube(c(l/6),c((l+1)/6),.023,3025190)}i&&(r.box(e-.27,e+.27,n-2.2,n-1.32,t+.1,t+.73,8751229),r.box(e-.32,e+.32,n-1.35,n-1.29,t+.09,t+.78,3487027))}function fp(r,e,t,n,i=63){if(r.tube([e,0,t],[e,7.16,t],.075,3426366),r.box(e-.15,e+.15,.16,.98,t-.15,t+.15,2704954),r.tube([e,6.9,t],[e,7.53,t+1.31],.056,Mi),r.tube([e,7.53,t+1.31],[e,7.62,t+2.19],.056,Mi),r.box(e-.18,e+.18,7.41,7.63,t+1.78,t+2.47,5726554),r.box(e-.14,e+.14,7.34,7.43,t+1.86,t+2.41,16772306),n){r.box(e-.2,e+.2,3.04,4.18,t+.17,t+.57,2697507);for(let s=0;s<3;s++)r.end(e+r.side*.217,3.17+.35*s,3.39+.35*s,t+.2,t+.53,0,s===0?2686836:4202532,s===0?2.7:.8);r.end(e+r.side*.15,4.47,4.83,t+1.4*r.side,t-1.4*r.side,i)}}function mp(r,e,t,n,i=!1){let s=i?1.77:1.48;r.slab(e-2.41,e+2.4,.013,t-1.01,t+1.01,0,2959403),r.box(e-2.22,e+2.23,.27,.88,t-.92,t+.92,n),r.box(e-2.24,e+2.24,.27,.42,t-.93,t+.93,3157549);for(let a of[-1,1]){let o=t+.932*a;for(let c of[-1,1])r.face(e+1.4*c-.347,e+1.4*c+.347,.01,.72,o,60);r.q([e-1.5,.88,o],[e+1.61,.88,o],[e+1.18,s,t+.74*a],[e-.86,s,t+.74*a],7),r.tube([e+.34,.88,o],[e+.34,s,t+.745*a],.052,n);for(let c of[-1,1]){let l=e+c*2.24;r.end(l,.57,.78,t+.39*a,t+.87*a,0,c===1?11674904:16773063)}}r.q([e-1.5,.88,t-.93],[e-1.5,.88,t+.93],[e-.86,s,t+.74],[e-.86,s,t-.74],7),r.q([e+1.61,.88,t+.93],[e+1.61,.88,t-.93],[e+1.18,s,t-.74],[e+1.18,s,t+.74],7),r.box(e-.86,e+1.18,s-.03,s+.05,t-.74,t+.74,n),n===15444532&&r.box(e-.43,e+.04,s+.04,s+.27,t-.27,t+.27,16777184)}var Mh=[11582913,15131348,2504518,15444532,10038305,3622468,3749691,13881799,15444532],yh=[[[5,6,0,1,7,2],[2,4,7,1,6,0]],[[0,4,7,1,3,6],[5,6,1,2,9,7]],[[3,7,1,4,9],[2,0,6,7,11,3]],[[10,1,8,11,9],[7,10,9,12,8,6]],[[9,6,12,8,10],[11,2,10,9,4]],[[8,11,4,9,10],[6,7,9,10,11,2]],[[7,0,1,6,3,4],[4,3,11,2,5]],[[6,5,7,1,2],[2,7,3,0,6,1]]],F0=[[{1:4},{4:1}],[{2:0},{1:2,4:5}],[{1:6,4:1},{2:4}],[{0:7,3:3},{2:5,4:2}],[{1:2,4:0},{0:7,3:1}],[{2:6},{1:0,3:4}],[{2:4,4:0},{0:5}],[{1:2},{3:6}]],O0=[[[-16,4,8],[-8,13,25]],[[-27,-3,17,25],[-14,9]],[[-19,-6,11],[-27,5,25]],[[-9,21],[-24,-2,13]],[[-22,4,22],[-15,13]],[[-18,17],[-26,-4,7,19]],[[-26,-14,5,15],[-6,16,25]],[[-16,6],[-25,-5,17]]];function B0(r,e){let t=$r(e),n=[2707813,10107432,2306361,10845005,13350042,5399154];for(let i=0;i<5;i++){let s=-26+i*11+t()*7,a=-2.09-t()*.46,o=n[Math.floor(t()*n.length)],c=1.55+t()*.28,l=d=>.15+c*d,h=t()>.5?1:-1,u=(t()-.5)*.62;for(let d of[-1,1]){let p=s+u*d,m=a+d*.076;r.tube([s,l(.47),m],[p,l(.04),m],.079,2241600),r.tube([p,l(.035),m],[p+h*.15,l(.035),m],.061,2697517),r.tube([s,l(.79),a+.163*d],[s-u*d*.76,l(.47),a+.2*d],.06,o)}r.tube([s,l(.43),a],[s+h*.024,l(.82),a],.18,o),r.tube([s,l(.795),a],[s+h*.035,l(.942),a],.095,10841424),r.tube([s,l(.91),a],[s,l(1),a],.11,3418401),r.slab(s-.27,s+.27,.152,a-.18,a+.18,0,6774355)}}function z0(r,e,t,n){r.tube([e,.1,t],[e,2.58,t],.041,Mi);let i=s=>[e+1.18*Math.cos(s*Math.PI*.25),2.17,t+1.18*Math.sin(s*Math.PI*.25)];for(let s=0;s<8;s++){let a=i(s),o=i(s+1);r.q(a,[e,2.62,t],[e,2.62,t],o,0,s%2?er:n),r.q([a[0],2.02,a[2]],[o[0],2.02,o[2]],o,a,0,s%2?er:n)}r.box(e-.39,e+.39,.87,.92,t-.37,t+.37,4863536);for(let s of[-.71,.71])r.box(e+s-.21,e+s+.21,.58,.63,t-.21,t+.21,5392444),r.box(e+s-.13,e+s+.13,.16,.58,t-.125,t+.125,2763307)}function G0(r,e,t){let n=new nl,i=28-r*72,s=$r(9047+r*23);n.facing(1,i,0);for(let o=-36;o<36;o+=12)n.slab(o,o+12,0,-11,11,1);n.slab(-36,-30,-.04,-63,63,1),n.slab(30,36,-.04,-63,63,1);for(let o of[-1,1]){let c=o===1?1:0,l=$r(r*765+c*5738+8951);n.facing(o,i,10.37),n.box(-30,30,-.03,.14,-6,0,10722964);for(let f=-30;f<30;f+=6)n.slab(f,f+6,.145,-5,0,2),n.slab(f,f+2.94,.018,2.58,2.69,0,15985370);for(let f of[-1,1]){let x=f*29.84;for(let y=0;y<8;y++)n.slab(x-1.41,x+1.41,.02,y*1.32,y*1.32+.54,0,14999500);n.box(x-3,x+3,.03,.15,-.13,.028,10766390);let g=r+(f===o?-1:0);fp(n,28.1*f,-.66,!0,g%5===0?63:20+(g+4)%4);let v=f===1&&r===(o<0?yh.length-1:0);N0(n,f*18+(o===1?5:1),-.92,o===1?10.85:12.4,e,v)}if(fp(n,.4,-.55,!1),e){for(let f=0;f<6;f++){let x=-24+f*9.22;n.box(x-.13,x+.13,.14,1.06,-.62,-.34,2507576),n.box(x-.25,x+.25,1.06,1.34,-.7,-.24,6842209)}if(n.box(-25,-24.4,.14,1.32,-1.2,-.64,3430026),n.box(-24.3,-23.72,.14,1.22,-1.2,-.64,13465896),B0(n,1593+r*35+o*17),(o+r)%3===0)for(let f of[8.5,11.2])z0(n,f,-2.75,r%2?10369316:2444101)}O0[r][c].forEach((f,x)=>{let g=r===2&&o<0&&x!==1||r===6&&o>0||r===7&&o<0,v=r===1&&o<0&&x===0,y=v?14.9:g?11+s()*3.8:7.1+s()*5.2,M=v?1:g?3:Math.min(2,Math.floor(s()*2.24));U0(n,-o*f,-1.3+l()*.45,y,M,487+r*39+x*177+o*1438,e)});for(let f=-24;f<26;f+=7)s()<.32||mp(n,f,.99,Mh[Math.floor(s()*Mh.length)],s()>.68);let h=yh[r][c],u=h.length,d=h.map(f=>(f>=8?1.15:.86)+l()*.36),p=d.reduce((f,x)=>f+x),m=-30+l()*2,_=29.76-m;for(let f=0;f<u;f++){let x=Math.floor(s()*18261),g=h[f],v=d[f]*_/p,y=g>=8?5:4,M=(y===4?13.8:19.85)+s()*(y===4?3.6:5.65),b=i-m-v*.5;m+=v;let E=F0[r][c][f]??-1,C=f===0?[null,null,52,54,null,53,55,null][r]:null;n.facing(o,b,13.76+s()*.61),D0(n,v-.01,M,y,g,E,x,e,f===0||f===u-1,C!==null&&r%2===c?C:null)}n.facing(o,i-36,40);for(let f=-2;f<=2;f++){if(r===yh.length-1&&f*o<=0)continue;let x=14+3*((f+r+4)%4);n.face(f*10-5,f*10+5,0,x,0,100+(f+r+3)%4,12896463),n.slab(f*10-5,f*10+5,x,-11,0,1)}}let a=new $e;return a.name="Pacific Avenue • "+r,n.meshes(t,a),a}function gp(r,e=!1){let t=new xn,n=R0(e),i=[];function s(u){let d;return i.push(new Promise((p,m)=>{d=t.load(u,p,void 0,m)})),d}let o=[n,s("./assets/facades.webp?v=a564e0f447"),s("./assets/hotels.webp?v=2cf1f3ae9a"),s("./assets/facades2.webp?v=2dd329a5b9")].map((u,d)=>(u.colorSpace=Je,u.anisotropy=e?2:d?8:4,new it({map:u,vertexColors:!0,roughness:.84,envMapIntensity:.34,side:mt,alphaTest:d?0:.42}))),c=[];for(let u=0;u<8;u++){let d=G0(u,!0,o);r.add(d),c.push({group:d,d:u*72-28})}let l=[];for(let u of[-1,1])for(let d=0;d<9;d++){let p=new nl;p.facing(u,0,6.73),mp(p,0,0,Mh[(d*7+3+u)%9],d%4===0);let m=new $e;p.meshes(o,m),r.add(m),l.push({group:m,s:u,offset:d*64+d*13%17+u*6})}let h=(u,d)=>{for(let{group:p,d:m}of c){p.visible=u<m+55&&u>m-314;for(let _ of p.children)_.castShadow=Math.abs(u-m)<115}for(let{group:p,s:m,offset:_}of l){let f=((_+576+m*d*(8.8+m*1.42))%576+576)%576-62;p.position.z=-f,p.visible=f<508&&f>u-16&&f<u+170,p.children[0].castShadow=Math.abs(u-f)<72}};return h.ready=Promise.all(i),h(0,0),h}var bi=r=>Math.max(0,510-r)*.088,bh=r=>r<510?.088:0,on=(r,e,t)=>Math.min(Math.max(r,e),t),k0=r=>r*r*(3-2*r);var ea=[20,160,220,520,700,860,1020,1140,1240];function Sh(r,e){let t=r/3.62,n=0;if(t>0)for(let i of ea){let s=Math.abs(e-i);if(s<10){n=1.36*on((10-s)/5,0,1);break}}return-.6*Math.abs(t)-Math.max(0,t)*n}var Th=[[42,0,"jump"],[83,1,"slide"],[124,0,"pass"],[161,-1,"jump"],[204,-1,"slide"],[238,0,"jump"],[271,1,"pass"],[306,1,"jump"],[348,0,"slide"],[392,-1,"pass"],[427,0,"jump"],[467,1,"slide"],[506,0,"leap"],[563,-1,"jump"],[603,0,"pass"],[646,1,"slide"],[677,0,"jump"],[713,0,"leap"],[772,1,"pass"],[806,1,"jump"],[846,0,"slide"],[883,-1,"pass"],[919,0,"jump"],[952,1,"pass"],[989,0,"slide"],[1020,-1,"jump"],[1053,-1,"slide"],[1086,0,"jump"],[1120,1,"pass"],[1153,0,"slide"],[1190,-1,"jump"],[1243,0,"leap"],[1296,1,"jump"],[1330,0,"pass"],[1368,0,"jump"]].map(([r,e,t],n)=>({d:r,lane:e,kind:t,i:n}));function wh(r,e,t){let n=[],i=[],s=-11;for(let{d:o,lane:c,kind:l,i:h}of r){let u=l==="leap",d=l==="jump"||u;if(l!=="pass"&&n.push({d:o,lane:c,kind:u?"jump":l}),h>0&&!u)for(let _ of[-1,0,1])_!==c&&(l==="pass"||(h+_)%3===0?n.push({d:o,lane:_,kind:"block"}):h%2===0&&n.push({d:o,lane:_,kind:d?"slide":"jump"}));let p=u?15.4:7.1+2*o/1400;for(let _=-2;_<=2;_++){let f=d?p/2:3.45;i.push({d:o+_*f,lane:c,y:d?.85+(u?3.45:1.89)*(1-.235*_*_):l==="slide"?.51:.89})}let m=h===0?13:r[h-1].kind==="leap"?25:17;if(o-s>33)for(let _=o-19;_>s+m;_-=3.7)i.push({d:_,lane:c,y:.92});s=o}for(let o=1379;o<1399;o+=3.4)i.push({d:o,lane:0,y:1});i.sort((o,c)=>o.d-c.d);let a=o=>o.d>=e&&o.d<=t;return{start:e,finish:t,gates:r.filter(a),rings:i.filter(a),rails:n.filter(a)}}var Eh=wh(Th,0,1400),{rails:c_,rings:h_}=Eh,V0=wh(Th,475,855),vp=[[-1,-1,0,1,0,1,0],[1,0,-1,0,-1,0,-1],[-1,0,-1,0,1,1,0],[0,-1,0,-1,0,-1,0],[1,1,0,-1,-1,-1,0],[0,1,1,0,-1,-1,-1],[-1,-1,-1,0,1,0,-1]].map((r,e)=>{let t=Th.map(n=>{let i=[13,14,15,16,18,19,20].indexOf(n.i);if(i<0)return n;let s=n.kind;return n.i===13&&e%2===1&&(s="slide"),n.i===15&&e%3===1&&(s="jump"),n.i===19&&e%3===2&&(s="slide"),{...n,lane:r[i],kind:s}});return wh(t,475,855)}),tr=(r=new Date)=>r.toISOString().slice(0,10);function rl(r){if(typeof r!="string"||!/^20\d\d-\d\d-\d\d$/.test(r))return!1;let e=Date.parse(r+"T00:00:00Z");return Number.isFinite(e)&&tr(new Date(e))===r}function xp(r,e){return r==="full"?Eh:r==="daily"&&rl(e)?vp[Math.floor(Date.parse(e)/864e5)%vp.length]:V0}var il=class{constructor(e=()=>{}){this.emit=e,this.reset()}reset(e=!1,t=Eh){this.course=t,Object.assign(this,{auto:e,assisted:e,dist:t.start,x:0,lane:0,from:0,shift:1,steer:0,elapsed:0,air:0,jumpFor:.87,sky:0,slide:0,crouch:0,speed:16+6.5*t.start/1190,slow:0,stun:0,flash:0,count:0,hits:0,next:0,done:!1,collected:new Set,checked:new Set,cool:0})}action(e){if(!this.done){if(e==="left"||e==="right"){let t=on(this.lane+(e==="left"?-1:1),-1,1);return t===this.lane?void 0:(this.from=this.x,this.shift=0,this.lane=t,this.emit("shift"),!0)}else if(e==="jump"&&this.air===0){let t=this.course.gates[this.next];return this.crouch=this.slide=0,this.air=.001,this.jumpFor=t?.kind==="leap"&&Math.abs(t.d-this.dist)<23?1.48:.87,this.emit(this.jumpFor>1?"launch":"jump"),!0}else if(e==="slide")return this.crouch=.82,this.air>0&&(this.jumpFor=Math.min(this.jumpFor,.36)),this.emit("slide"),!0}}tick(e){if(this.done)return;this.elapsed+=e;let t=this.dist,n=this.course.gates[this.next];if(n&&this.auto){let i=(n.d-this.dist)/this.speed,s=this.course.gates[this.next-1];s&&this.dist-s.d>(s.kind==="leap"?15.45:9.22)&&this.lane!==n.lane&&this.action(n.lane>this.lane?"right":"left"),i>0&&i<(n.kind==="leap"?.739:.427)&&(n.kind==="slide"&&this.crouch===0&&this.action("slide"),(n.kind==="jump"||n.kind==="leap")&&!this.air&&this.action("jump"))}this.shift=Math.min(1,this.shift+e/.34),this.x=this.from+(this.lane*3.62-this.from)*k0(this.shift),this.steer=this.shift===1?0:Math.sin(this.shift*Math.PI)*Math.sign(this.lane*3.62-this.from),this.stun=Math.max(0,this.stun-e),this.flash=Math.max(0,this.flash-3.8*e),this.speed=16+6.5*on(this.dist/1190,0,1)-Math.min(this.stun,.38)*18,this.dist=Math.min(this.course.finish,this.dist+e*this.speed),this.air>0&&(this.air+=e/this.jumpFor,this.air>=1&&(this.air=0,this.emit("land"))),this.sky=(this.jumpFor>1?3.45:1.89)*4*this.air*(1-this.air),this.crouch=Math.max(0,this.crouch-e),this.slide=on(Math.min((.82-this.crouch)*10,this.crouch*9),0,1),n&&this.dist>=n.d&&this.next++;for(let i of this.course.rings)Math.abs(i.d-this.dist)>.85||this.collected.has(i)||Math.abs(this.x-i.lane*3.62)<.94&&Math.abs(this.sky+(this.slide>.45?.47:.95)-i.y)<1.1&&(this.collected.add(i),this.count++,this.emit("ring",i));for(let i of this.course.rails){if(i.d<=t||i.d>this.dist||Math.abs(this.x-i.lane*3.62)>1.55||i.kind==="jump"&&this.sky>.73||i.kind==="slide"&&this.slide>.49)continue;let s=Math.min(5,this.count);this.checked.add(i),this.stun=.69,this.hits++,this.flash=1,this.count-=s,this.emit("hit",s)}this.dist>=this.course.finish&&(this.done=!0,this.emit("finish"))}};var _p=new P(-.391,.135,-.92).normalize();function yp(r){let e=new $e;return e.matrixAutoUpdate=!1,e.matrix.set(1,0,0,0,0,1,.088,510*.088,0,0,1,0,0,0,0,1),r.add(e),e}async function Mp(r,e,t=!1,n=!0){let i=await new xn().loadAsync("./assets/bay.webp?v=3b91c7a435");i.colorSpace=Je,i.wrapS=wr;let s=new Be(new ui(2600,40,24),new St({uniforms:{bay:{value:i}},side:Ut,depthWrite:!1,vertexShader:`varying vec3 dir;
   void main(){ dir=position; vec4 eye=viewMatrix*vec4(position,0.); gl_Position=projectionMatrix*vec4(eye.xyz,1.0);gl_Position.z=gl_Position.w*.999997;}`,fragmentShader:`uniform sampler2D bay;varying vec3 dir;
   void main(){
     vec3 d=normalize(dir);
     float a=atan(d.x,-d.z);
     float u=.529+a/1.506;
     float ang=asin(d.y);
     float v=.18+min(.354,2.95*ang)+1.57*max(0.,ang-.12);
     vec3 c=texture2D(bay,vec2(u,clamp(v,.01,.995))).rgb;
     float sun=distance(d,normalize(vec3(-.391,.135,-.92)));
     c*=.78+pow(max(0.,1.-sun),5.)*1.6;
     c+=vec3(1.,.78,.46)*5.*exp(-sun*sun*210.);
     c=mix(c,vec3(.078,.22,.4),smoothstep(.862,1.002,v));
     c=mix(c,vec3(.16,.2,.22),1.-smoothstep(-.13,.13,v));
     float marine=smoothstep(.133,.175,v);
     vec3 sea=mix(vec3(.07,.125,.148),vec3(.39,.46,.52),smoothstep(-.1,.17,v));
     sea+=vec3(.31,.16,.04)*pow(max(0.,cos(a+.402)),21.);
     c=mix(sea,c,marine);
     gl_FragColor=vec4(c,1.);
   }`}));s.frustumCulled=!1,s.renderOrder=-100;let a=new oi;if(a.add(s),n){let d=new Xr(e),p=d.fromScene(a,0,1,3600);r.environment=p.texture,r.environmentIntensity=.33,d.dispose()}r.add(s);let o=new Gs(16765597,5.6);o.castShadow=!0,o.shadow.mapSize.setScalar(t?1024:2048),Object.assign(o.shadow.camera,{near:1,far:211,left:-33,right:33,top:33,bottom:-33}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-27e-5,o.shadow.normalBias=.022,o.shadow.radius=1.6;let c=new zs(12703743,16767666,.91);r.add(c,o,o.target),r.fog=new Ss(16769214,.0033);let l=new Be(new nt(5800,4600),new St({uniforms:{tm:{value:0}},vertexShader:`
   varying vec3 wp;
   void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`varying vec3 wp; uniform float tm;
   float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float wave(vec2 p){vec2 q=floor(p),s=fract(p);s=s*s*(3.-2.*s);return mix(mix(h(q),h(q+vec2(1,0)),s.x),mix(h(q+vec2(0,1)),h(q+vec2(1)),s.x),s.y);}
   void main(){
     vec3 V=normalize(cameraPosition-wp);
     vec2 p=wp.xz;
     float n=wave(p*vec2(.6,2.)+tm*.68)*.55+wave(p*vec2(.13,.6)-tm*.24)*.3+wave(p*.05)*.15;
     vec3 tint=mix(vec3(.014,.080,.117),vec3(.145,.293,.371),n);
     float glint=pow(max(0.,dot(normalize(vec2(.391,.92)),normalize(V.xz))),23.);
     tint+=vec3(1.,.66,.28)*glint*(.23+1.22*pow(n,4.)+smoothstep(.64,.81,n)*4.);
     float v=.18-2.95*asin(V.y);
     vec3 sea=mix(vec3(.07,.125,.148),vec3(.39,.46,.52),smoothstep(-.1,.17,v));
     sea+=vec3(.31,.16,.04)*glint;
     tint=mix(tint,sea,smoothstep(160.,1150.,length(cameraPosition-wp)));
     gl_FragColor=vec4(tint,1.);
   }`}));l.rotation.x=-Math.PI*.5,l.position.set(0,-52,-1410),r.add(l);let h=new $e,u=(d,p,m,_,f)=>{let x=new Be(d,new di({color:p}));return x.position.set(m,_,f),h.add(x),x};for(let d=0;d<11;d++){let p=(d%2?1:-1)*(70+d*64.3%150),m=-605-d*141.8%735;u(new $t(1.1,.7,1.1,9).scale(2,1,5.2),15326921,p,-51.7,m),u(new $t(.072,.09,13,5),4799280,p,-45,m);let _=new He;_.setAttribute("position",new ve([0,0,0,.22,11.7,.65,4.8,.32,3],3));let f=u(_,16775655,p,-50,m);f.material=new lt({color:16444111,side:mt});let x=u(_,16052455,p,-50,m);x.material=f.material,x.scale.set(-.67,.74,-1.12)}return r.add(h),(d,p)=>{let m=bi(d);o.target.position.set(0,m-1.5,-d-15),o.position.copy(o.target.position).addScaledVector(_p,108);let _=on((d-310)/200,0,1);r.fog.density=.00163-72e-5*_,r.fog.color.set(13546910).lerp(new ye(13942190),_),l.material.uniforms.tm.value=p,l.visible=h.visible=d>235}}function bp(r,e=!1,t=!0){let n=new Bt(2,2,{type:t?Cn:Gt,depthBuffer:!0,samples:e?0:2}),i=new oi,s=new Wi(-1,1,1,-1,0,1),a={frame:{value:n.texture},speed:{value:0},impact:{value:0},sz:{value:new oe},sun:{value:new oe}},o=new St({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D frame;uniform vec2 sz,sun;uniform float speed,impact;
   float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
   vec3 bright(vec2 p){vec3 a=texture2D(frame,p).rgb;return max(a-.87,0.)/ (1.+.2*a);}
   void main(){
     vec2 ray=q-vec2(.5,.654);
     float blur=speed*smoothstep(.16,.64,length(ray*vec2(1.24,.93)));
     vec3 c=texture2D(frame,q).rgb;
     vec2 motion=ray*blur*.013;
     if(blur>.015){
       vec3 b=vec3(0.);
       float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
       for(int i=0;i<${e?4:8};i++)b+=texture2D(frame,q+motion*((float(i)+jitter)*${e?".5":".25"}-1.)).rgb;
       c=mix(c,b*${e?".25":".125"},.76);
     }
     vec2 o=sz*vec2(3.,1.85);
     vec3 glow=bright(q+o)+bright(q-o)+bright(q+o*vec2(-1.,1.))+bright(q+o*vec2(1.,-1.));
     c+=glow*.047;
     c*=.96;
     c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
     c=mix(vec3(lum(c)),c,1.12);
     c+=vec3(-.012,-.003,.008)*pow(1.-lum(c),3.);
     float gate=smoothstep(.7,1.8,lum(texture2D(frame,sun).rgb));
     float r=length((sun-q)*vec2(1.47,1.));
     c+=gate*vec3(.38,.139,.036)*exp(-r*5.4);
     c*=1.-.46*dot(q-.5,q-.5);
     c+=impact*vec3(.79,.083,.005)*smoothstep(.19,.73,length(q-.5));
     c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.004;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`});return i.add(new Be(new nt(2,2),o)),{size(c,l,h=!0){n.samples=h&&!e?2:0,n.setSize(c,l),a.sz.value.set(1/c,1/l)},draw(c,l,h,u){let d=_p.clone().multiplyScalar(500).add(l.position).project(l);a.sun.value.set(d.x*.5+.5,d.y*.5+.5),a.speed.value=h,a.impact.value=u,r.setRenderTarget(n),r.render(c,l),r.setRenderTarget(null),r.render(i,s)}}}function nr(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new He,l=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Sp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);let m=Sp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Sp(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Mt(a,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var na=new P;function ln(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),c=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let l=.5*a/(a+o),h=1-na.angleTo(r)/c;return Math.sign(na[t])===1?h*l:o/(a+o)+l+l*(1-h)}var sl=class r extends Dt{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,h=new P(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,_=new P,f=.5/a;for(let x=0,g=0;x<u.length;x+=3,g+=2)switch(c.fromArray(u,x),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),u[x+0]=h.x*Math.sign(c.x)+l.x*s,u[x+1]=h.y*Math.sign(c.y)+l.y*s,u[x+2]=h.z*Math.sign(c.z)+l.z*s,d[x+0]=l.x,d[x+1]=l.y,d[x+2]=l.z,Math.floor(x/m)){case 0:_.set(1,0,0),p[g+0]=ln(_,l,"z","y",s,n),p[g+1]=1-ln(_,l,"y","z",s,t);break;case 1:_.set(-1,0,0),p[g+0]=1-ln(_,l,"z","y",s,n),p[g+1]=1-ln(_,l,"y","z",s,t);break;case 2:_.set(0,1,0),p[g+0]=1-ln(_,l,"x","z",s,e),p[g+1]=ln(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),p[g+0]=1-ln(_,l,"x","z",s,e),p[g+1]=1-ln(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),p[g+0]=1-ln(_,l,"x","y",s,e),p[g+1]=1-ln(_,l,"y","x",s,t);break;case 5:_.set(0,0,-1),p[g+0]=ln(_,l,"x","y",s,e),p[g+1]=1-ln(_,l,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var H0=new Dt;function W0(r,e){let t=new ye(e),n=new Float32Array(r.attributes.position.count*3);for(let i=0;i<n.length;i+=3)t.toArray(n,i);return r.setAttribute("color",new Mt(n,3)),r}var Qr=class{items=[];rect(e,t,n,i,s,a,o,c=0){let l=c?new sl(i,s,a,1,c):H0.toNonIndexed().scale(i,s,a);return this.items.push(W0(l.translate(e,t,n),o)),l}join(){return nr(this.items)}},jn=new ft;function ir(r,e,t,n,i=!1){let s=new zi(e,t,n);return s.receiveShadow=!0,s.castShadow=i,s.frustumCulled=!1,s.instanceMatrix.setUsage(Zs),s.count=0,r.add(s),s}function ia(r,e,t,n,i=0,s=1){jn.position.set(e,bi(n)+t,-n),jn.scale.setScalar(s),jn.matrix.makeShear(0,0,0,0,0,bh(n)),i!==0&&jn.matrix.multiply(new be().makeRotationY(i)),s!==1&&jn.matrix.scale(jn.scale),jn.matrix.setPosition(jn.position),r.setMatrixAt(r.count++,jn.matrix)}function al(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"));let i=new vn(n);return i.colorSpace=Je,i.anisotropy=8,i}function X0(){return al(768,3072,r=>{let e=44,t=()=>(e=Math.imul(e,16807)>>>0)/4294967296;function n(a,o,c,l,h){r.fillStyle=h,r.fillRect(a,o,c,l)}function i(a,o,c,l){n(a,o,c,l,"#414a53"),n(a,o+l,c,2,"#f8fcfb")}let s=r.createLinearGradient(0,0,768,0);for(let[a,o]of[[0,"#767d85"],[.025,"#ebebdc"],[.09,"#aaadb1"],[.21,"#d8d6d1"],[.51,"#adb3ba"],[.83,"#d9d7d1"],[.96,"#bec0bd"],[1,"#848580"]])s.addColorStop(a,o);n(0,0,768,3072,s);for(let a=0;a<52e3;a++)n(t()*768,t()*3072,t()*1.6,t()*76,t()>.5?"#ffffff14":"#46382c0c");for(let a=0;a<2;a++){let o=a?662:42;for(let c=0;c<3;c++){let l=o+c*23;n(l,0,7,3072,"#ffffff95"),n(l+7,0,6,3072,"#434850a3")}}for(let a=140;a<643;a+=10)n(a,0,2,3072,"#3b465426"),n(a+3,0,2,3072,"#ffffff60");for(let a of[32,112,651,730])n(a,0,3,3072,"#47505a"),n(a+3,0,3,3072,"#f5f0e3");for(let a of[29,755,1550,2300,3010]){n(25,a-1,714,11,"#9da2a3"),i(30,a,710,2),i(30,a+10,710,2);for(let o=49;o<735;o+=51)n(o,a+4,4,5,"#363c46"),n(o,a+4,3,2,"white")}for(let a of[225,1770]){let o=a>1300?442:142;n(o+5,a+8,174,234,"#535456"),n(o,a,174,234,"#d7d4cc"),n(o+3,a+3,167,225,"#acafb1");for(let c=12;c<170;c+=32)for(let l of[8,217])n(o+c,a+l,5,5,"#424854"),n(o+c,a+l,3,2,"#fff");for(let c=0;c<18;c++)n(o+20,a+28+c*10,128,6,"#49545d"),n(o+21,a+34+c*10,129,2,"#dedfdf")}})}function Tp(r=!1,e=!0){let t=new Bt(r?416:640,r?234:360,{type:e?Cn:Gt}),n=new yt,i=new be,s=new P,a=new P,o=new P,c=new P,l=new nn,h=new Ze,u=new Ze;return{texture:t.texture,matrix:i,draw(d,p,m,_){s.set(0,1,-bh(_)).normalize(),a.set(0,bi(_),-_);let f=o.subVectors(m.position,a).dot(s);n.position.copy(m.position).addScaledVector(s,-2*f),m.getWorldDirection(o).reflect(s),c.set(0,1,0).applyQuaternion(m.quaternion).reflect(s),n.up.copy(c),n.lookAt(o.add(n.position)),n.updateMatrixWorld();let x=n.projectionMatrix.copy(m.projectionMatrix);i.multiplyMatrices(x,n.matrixWorldInverse),l.setFromNormalAndCoplanarPoint(s,a).applyMatrix4(n.matrixWorldInverse),h.set(l.normal.x,l.normal.y,l.normal.z,l.constant);let g=x.elements;u.set((Math.sign(h.x)+g[8])/g[0],(Math.sign(h.y)+g[9])/g[5],-1,(1+g[10])/g[14]),h.multiplyScalar(2/h.dot(u)),g[2]=h.x,g[6]=h.y,g[10]=h.z+1-.001,g[14]=h.w,n.projectionMatrixInverse.copy(x).invert(),d.shadowMap.autoUpdate=!1,d.setRenderTarget(t),d.render(p,n),d.setRenderTarget(null),d.shadowMap.autoUpdate=!0}}}function j0(r){let e=new it({map:X0(),metalness:.65,roughness:.33,color:13288637});return e.onBeforeCompile=t=>{t.uniforms.refl={value:r.texture},t.uniforms.reflM={value:r.matrix},t.vertexShader=`uniform mat4 reflM; varying vec4 spec; varying vec2 plate;
`+t.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     spec=reflM*modelMatrix*instanceMatrix*vec4(transformed,1.);
     plate=uv;
   `),t.fragmentShader=`uniform sampler2D refl; varying vec4 spec; varying vec2 plate;
`+t.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <opaque_fragment>",`
     vec2 sq=spec.xy/spec.w*.5+.5;
     float rib=sin(plate.x*492.);
     float warble=sin(plate.y*310.+plate.x*11.)*sin(plate.x*56.-plate.y*43.);
     sq.x+=.0008*rib+.0008*warble;
     sq.y+=.0026*warble;
     vec3 ghost=texture2D(refl,sq).rgb*.47+texture2D(refl,sq+vec2(.001,.004)).rgb*.26+texture2D(refl,sq-vec2(.001,.004)).rgb*.27;
     float f=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.);
     vec3 eye=normalize(vViewPosition);
     vec3 warm=vec3(1.,.66,.34);
     float sheen=pow(max(0.,dot(eye,normalize(vec3(.24,.33,1.)))),22.);
     outgoingLight=outgoingLight*.94+ghost*(.111+.28*f)*(.74+.315*diffuseColor.r);
     outgoingLight+=warm*sheen*(.087+.042*rib);
     outgoingLight*=mix(vec3(.67,.70,.765),vec3(1.03,1.,.98),getShadowMask());
     #include <opaque_fragment>
   `)},e}async function wp(r,e){let t=new $e;r.add(t);let n=[],i=new it({vertexColors:!0,metalness:.29,roughness:.46}),s=(f,x=i,g=!1)=>{let v=ir(t,f,x,64,g);return v.layers.set(1),n.push(v),v},a=new Qr;a.rect(0,-1.54,0,3.13,3.02,19.42,11383992,.2),a.rect(0,-2.99,0,2.68,.39,19.64,2304308),a.rect(0,-1.61,9.78,2.77,2.66,.22,13158334,.108),a.rect(0,-2.38,9.902,2.7,.24,.055,2114389),a.rect(0,-2.11,9.903,2.7,.15,.06,15167544),a.rect(0,-.91,9.699,2.91,1.37,.11,1650752,.054),a.rect(0,-1.97,9.7,2.84,.19,.065,15036470);for(let f of[-1,1]){a.rect(f*1.46,-.071,0,.12,.126,19.03,13489115,.039),a.rect(f*1.3,-.018,0,.042,.046,18.99,7107703),a.rect(f*1.13,-1.8,9.916,.404,.22,.09,1911600,.03),a.rect(f*1.13,-1.8,9.963,.29,.134,.04,16772560,.03);for(let x of[-7.5,7.5])a.rect(f*1.16,-3.22,x,.35,.63,2.35,1185824)}for(let f of[-9.5,9.51])a.rect(0,-.01,f,2.97,.11,.123,6712691,.04);s(a.join());let o=new nt(2.86,18.98);o.rotateX(-Math.PI/2),s(o,j0(e));let c=await new xn().loadAsync("./assets/train.webp?v=96c2b8ee4c");c.colorSpace=Je,c.anisotropy=8,c.wrapS=wn,c.repeat.x=2;let l=[1,-1].map(f=>new nt(19.12,2.68).rotateY(f*Math.PI/2).translate(1.569*f,-1.56,0));s(nr(l),new it({map:c,roughness:.44,metalness:.31}));let h=al(512,256,f=>{f.fillStyle="#071622",f.fillRect(0,0,512,256),f.font="bold 28px monospace",f.textAlign="center",f.fillStyle="#ffb944",f.fillText("N   GOLDEN GATE",256,43);for(let x of[12,266]){let g=f.createLinearGradient(0,64,0,236);g.addColorStop(0,"#435c64"),g.addColorStop(1,"#0d1e24"),f.fillStyle=g,f.fillRect(x,61,233,171)}});s(new nt(2.81,1.31).translate(0,-.91,9.9),new lt({map:h}));let u=[-1,1].map(f=>new nt(.263,.108).translate(f*1.13,-1.8,9.99));s(nr(u),new lt({color:new ye(5.8,4.1,2.2)}));let d=new Qr;for(let[f,x,g]of[[-7.5,5,-.272],[0,10,0],[7.5,5,.272]]){let y=function(M,b,E,C,D,W,k){let N=d.rect(M,b,E,C,D,W,k);N.applyMatrix4(new be().makeShear(0,0,0,0,0,g)),N.translate(0,v,f)},v=g?-.68:-1.36;y(0,-.085,0,1.6,.17,x,4411480);for(let M=0;M<x*4;M++)y(0,0,(M+.5)/4-x*.5,1.56,.024,.06,8884628);for(let M of[-1,1])y(.804*M,-.13,0,.084,.37,x,3620941),y(.804*M,.049,0,.094,.024,x,16758574),y(.66*M,.013,0,.041,.015,x,16642757)}for(let f=-8;f<=8;f+=4){let x=.272*Math.max(0,Math.abs(f)-5)-1.36;d.rect(0,x-.22,f,2.18,.19,.22,5002075);for(let g of[-1,1])d.rect(g*.86,(x-3)/2,f,.18,3+x,.18,2831680)}let p=ir(t,d.join(),i,ea.length,!0);p.layers.set(1);for(let f of ea)ia(p,3.62,-.6,f);p.instanceMatrix.needsUpdate=!0;let m=new Qr;m.rect(0,-4.12,0,11.1,.73,20.05,3751234);for(let f of[1,-1]){m.rect(f*5.49,-3.22,0,.12,1.24,20,8552826),m.rect(f*5.49,-2.57,0,.135,.085,20,15127989);for(let x=-1;x<=1;x++)m.rect(3.62*x+.9*f,-3.55,0,.119,.24,20,8617847)}for(let f=0;f<22;f++)m.rect(0,-3.72,f*(20/22)-9.6,10.65,.17,.28,5590341);let _=ir(t,m.join(),i,22);return _.layers.set(1),(f,x)=>{for(let g of n)g.count=0;for(let g of[-1,0,1]){let v=g===-1?9-x*10:0,y=Math.floor((f-v)/20)-1;for(let M=y;M<y+18;M++){let b=M*20+v;if(!(b>1545||g===1&&ea.includes(b)))for(let E of n)ia(E,g*3.62,g===0?0:-.6,b)}}for(let g of n)g.instanceMatrix.needsUpdate=!0;_.count=0;for(let g=Math.floor(f/20)*20-20;g<Math.min(1551,f+355);g+=20)ia(_,0,0,g);_.instanceMatrix.needsUpdate=!0}}function Ep(r){let e=new it({color:16756498,metalness:.81,roughness:.184,emissive:16217856,emissiveIntensity:.39,envMapIntensity:1.7}),t=ir(r,new Vi(.296,.054,12,40),e,76,!0),n=ir(r,new Vi(.305,.008,6,40).translate(0,0,.052),new lt({color:new ye(2.8,1.69,.28)}),76),i=new it({vertexColors:!0,metalness:.18,roughness:.39}),s=new it({map:al(512,96,u=>{u.fillStyle="#fff7e5",u.fillRect(0,0,512,96),u.fillStyle="#f54909";for(let d=-1;d<7;d++)u.beginPath(),u.moveTo(103*d,0),u.lineTo(103*d+54,0),u.lineTo(103*d-10,96),u.lineTo(103*d-64,96),u.fill();for(let d=0;d<512;d+=5)for(let p=0;p<96;p+=5)u.fillStyle="#21201824",u.fillRect(d,p,2,2);u.fillStyle="#5b5247";for(let d of[14,498])for(let p of[14,82])u.beginPath(),u.arc(d,p,4,0,7),u.fill()}),roughness:.42,emissive:4527616,emissiveIntensity:.42}),a={};for(let u of["jump","slide","block"]){let d=new Qr,p=u==="slide"?1.45:u==="jump"?.73:1.13;for(let f of[-1,1])d.rect(f*1.19,p*.5,0,.115,p+.065,.16,3619907,.025),d.rect(f*1.19,.069,0,.26,.139,.92,1712165,.033),d.rect(f*1.19,.18,0,.153,.093,.181,15383383),d.rect(f*1.19,p+.324,0,.137,.153,.14,16755991,.038);if(u==="block"){d.rect(0,1.15,0,2.65,2.3,1.86,2701635,.073);for(let f=-4;f<=4;f++)d.rect(f*.28,1,.932,.11,1.89,.066,5662057);for(let f of[-1,1])d.rect(f*1.18,1.08,.925,.109,2.15,.112,11777454);d.rect(0,2.23,.93,2.64,.134,.125,12370631)}else d.rect(0,p,0,2.74,.472,.135,4801593,.028);let m=ir(r,d.join(),i,20,!0),_=ir(r,new nt(2.65,.396).translate(0,p,u==="block"?1.02:.073),s,20);a[u]=[m,_]}let o=[t,n,...Object.values(a).flat()],c=al(1024,120,u=>{u.fillStyle="#ffbf17",u.fillRect(0,0,1024,120),u.fillStyle="#15202a",u.font="italic 900 72px Arial",u.textAlign="center",u.fillText("GOLDEN   GATE",512,86);for(let d=0;d<6;d++)for(let p=0;p<4;p++)if((d+p)%2===0)for(let m of[0,844])u.fillRect(d*30+m,p*30,30,30)}),l=new Be(new nt(11.16,1.31),new lt({map:c})),h=new $e;r.add(h),l.position.set(0,6.8,0),h.add(l);for(let u of[-1,1]){let d=new Be(new $t(.083,.115,11.5,8),i.clone());d.material.vertexColors=!1,d.material.color.set(5857636),d.position.set(5.55*u,1.7,0),h.add(d)}return(u,d)=>{for(let p of o)p.count=0;h.position.z=-u.course.finish,h.visible=u.course.finish-u.dist<365;for(let p of u.course.rings){if(p.d-u.dist>104||p.d-u.dist<-.95||u.collected.has(p))continue;let m=.5*Math.sin(d*3+p.d*.23);for(let _ of[t,n])ia(_,p.lane*3.62,p.y-.6*Math.abs(p.lane)+.048*Math.cos(d*4+p.d),p.d,m)}for(let p of u.course.rails)if(!(p.d-u.dist>178||p.d-u.dist<-.68||u.checked.has(p)))for(let m of a[p.kind])ia(m,p.lane*3.62,-.6*Math.abs(p.lane),p.d);for(let p of o)p.instanceMatrix.needsUpdate=!0}}var Wt=2314580,Si=12818004,es=1586488,Ti=5405048,Ap=Math.PI*2;function q0(){let r=document.createElement("canvas");r.width=1024,r.height=512;let e=r.getContext("2d");function t(u,d,p,m,_){e.fillStyle=_,e.fillRect(u,d,p,m)}function n(u,d,p,m,_,f="Arial"){e.font="bold "+m+"px "+f,e.fillStyle=_,e.textAlign="center",e.textBaseline="middle",e.fillText(u,d,p)}function i(u,d,p,m){e.beginPath(),e.arc(u,d,p,0,Ap),e.fillStyle=m,e.fill()}let s="#e2b45f",a="#fff2ca",o="#0c292d";t(0,0,1024,512,o),t(4,4,1016,216,s),t(9,9,1006,206,o),t(14,14,996,3,a),t(14,205,996,3,a),n("NORTH BEACH",512,120,132,a);for(let u of[25,999])for(let d of[32,192])i(u,d,5,s);i(143,367,142,s),i(143,367,134,o),i(143,367,115,a),i(143,367,110,"#8e3022"),n("SF",143,372,134,a,"Georgia"),i(432,367,142,s),i(432,367,135,o),i(432,367,123,a),e.save(),e.translate(432,367);for(let u=0;u<60;u++)t(-2,-118,4,u%5===0?17:7,o),e.rotate(Ap/60);e.rotate(1.92),t(-6,-75,12,87,o),e.rotate(2.37),t(-5,-102,10,117,o),i(0,0,12,"#87372b"),e.restore();let c=73,l=()=>(c=Math.imul(c,16807)>>>0)/4294967296;for(let u=0;u<3e4;u++)t(1024*l(),512*l(),2,1+l()*3,l()>.48?"#e7c39136":"#25090125");t(578,225,446,287,"#e5e9e1");for(let u=0;u<5300;u++)t(580+440*l(),229+282*l(),1+l()*5,l()*31,l()>.52?"#ead9ae54":"#552e1d38");for(let u of[585,592,1001,1012])t(u,226,3,285,"#b47e5770");for(let u of[234,486])for(let d=600;d<1008;d+=53)i(d+1,u+3,6,"#522c2470"),i(d,u,5,"#fffff6");let h=new vn(r);return h.colorSpace=Je,h.anisotropy=8,h}function ra(r,e,t=!1){let n=[],i=[],s=[],a=[],o=[],c=new P,l=new P,h=new Ie,u=new ye,d=t?[.57,.019,.421,.534]:[0,0,1,1];return{add:(_,f,x,g=d)=>{let{position:v,normal:y,uv:M}=_.attributes,b=n.length/3;u.set(x),h.getNormalMatrix(f);for(let C=0;C<v.count;C++){c.fromBufferAttribute(v,C).applyMatrix4(f),n.push(c.x,c.y,c.z),l.fromBufferAttribute(y,C).applyNormalMatrix(h),i.push(l.x,l.y,l.z);let D=t?.92+.16*l.y+.061*Math.cos(c.z*2.3+c.y*11):1;s.push(u.r*D,u.g*D,u.b*D),a.push(g[0]+M.getX(C)*g[2],g[1]+M.getY(C)*g[3])}let E=_.index.array;for(let C=0;C<E.length;C++)o.push(b+E[C])},finish:()=>{let _=new He;for(let[x,g,v]of[["position",n,3],["normal",i,3],["color",s,3],["uv",a,2]])_.setAttribute(x,new ve(g,v));_.setIndex(o);let f=new Be(_,e);return f.castShadow=f.receiveShadow=t,f.matrixAutoUpdate=!1,r.add(f),f}}}function Cp(r){let e=new $e;e.name="North Beach • iron arcade",r.add(e);let t=q0(),n=ra(e,new it({vertexColors:!0,map:t,metalness:.34,roughness:.58}),!0),i=ra(e,new lt({vertexColors:!0,map:t})),s=ra(e,new lt({vertexColors:!0})),a=ra(e,new it({vertexColors:!0,transparent:!0,depthWrite:!1,opacity:.32,side:mt,metalness:.28,roughness:.37,envMapIntensity:1.35})),o=new Dt,c=new $t(1,1,1,10),l=new nt,h=new Ur(.5,32),u=new ui(1,10,7),d=new $t(.38,1,1,16),p=new be,m=new Lt,_=new P(0,1,0),f=new P,x=new P,g=new P;function v(I,A,j,J,q,ne,Y,$,te,ue,Q=0){p.makeRotationZ(Q).scale(g.set(Y,$,te)).setPosition(J,q,ne),I.add(A,p,j,ue)}function y(I,A,j,J,q,ne,Y=Wt){v(n,o,Y,I,A,j,J,q,ne)}function M(I,A,j,J,q,ne,Y,$=Wt,te=Y){f.set(J-I,q-A,ne-j);let ue=f.length();m.setFromUnitVectors(_,f.normalize()),p.compose(x.set((J+I)*.5,(q+A)*.5,(ne+j)*.5),m,g.set(Y,ue+.007,te)),n.add(o,p,$)}function b(I,A,j,J){let q=J*.215;y(I,A,j,J+.095,q+.095,.145,es),v(i,l,16777215,I,A,j+.075,J,q,1,[.001,.566,.998,.431])}let E=(I,A,j,J,q=!1)=>v(i,h,16777215,I,A,j,J,J,1,[(q?291:3)/1024,.01,.272,.546]),C=new ye(5.9,3.11,.86);function D(I,A,j,J){v(n,c,es,I,A+J*.5,j,.028,J,.028),v(n,d,Wt,I,A+.09,j,.285,.173,.285),v(n,c,Si,I,A,j,.284,.032,.284),v(s,u,C,I,A-.055,j,.171,.126,.171)}let W=5.98,k=92/12,N=I=>7.23+1.64*Math.sqrt(Math.max(0,1-(I/W)**2)),B=Array.from({length:17},(I,A)=>W*Math.sin((A-8)*Math.PI/16));for(let I=0;I<=12;I++){let A=-212-I*k;for(let j of[-1,1]){let J=j*W;y(J,1.52,A,.18,11.22,.38,es);for(let q of[-.142,.142])y(J+q,1.5,A,.082,11.2,.47,Wt);for(let q of[-2.96,-.64,4.5,6.84])y(J,q,A,.49,.37,.61,Wt),y(J,q+.19,A,.51,.062,.64,Si),y(J,q-.19,A,.51,.062,.64,Ti);if(y(J,1.36,A+.196,.067,3.47,.028,Ti),y(J,1.36,A-.196,.067,3.47,.028,Ti),I%2===0){v(n,c,Wt,J,3.86,A+.38,.181,.104,.181),v(n,d,Si,J,4.31,A+.38,.188,.095,.188),v(s,c,C,J,4.08,A+.38,.122,.344,.122);for(let q of[-.096,.096])y(J+q,4.08,A+.482,.018,.361,.024,es)}for(let q of[.08,.47,2.96,3.36,4.95,5.49,6.15])v(n,u,Si,J,q,A+.201,.038,.038,.025);if(I%3===0&&E(j*6.26,2.52,A+.33,1.03),I<12){let q=A-k/2;for(let ne of[4.86,6.84])y(J,ne,q,.26,.21,k,Wt);for(let ne of[0,1]){let Y=A-ne*k;M(J,3.2,Y,J,4.84,Y+(ne?1:-1)*1.78,.17,Ti),M(J,4.86,Y,J,6.87,q,.129,Wt)}y(J,5.82,q,.13,1.91,.14,Ti);for(let ne of[-1,0,1]){let Y=q+ne*1.95;y(J,3.69,Y,.23,5.98,.112,es),j<0&&ne===0&&y(J,3.84,Y,.2,5.92,.73,Wt);for(let $ of[1.46,3.32,5.34])v(a,o,10929084,J,$,Y,.023,1.8,1.84)}for(let ne of[.5,2.4,4.24,6.32])y(J,ne,q,.135,.083,k,Ti);D(j*6.46,3.51,q,1.38),y(j*6.25,4.86,q,.65,.11,.15,Wt),y(J,4.688,q,.251,.039,k,Si)}}for(let j=1;j<B.length;j++){let J=B[j-1],q=B[j],ne=N(J),Y=N(q);if(M(J,ne,A,q,Y,A,.151,Wt,.205),M(J,ne+.41,A,q,Y+.41,A,.09,Ti,.165),M(J,ne+(j%2?.41:0),A,q,Y+(j%2?0:.41),A,.064,es,.107),I<12){let $=q-J,te=Y-ne;v(a,o,(j+I)%4===0?12503999:7704719,(J+q)*.5,(ne+Y)*.5+.36,A-k*.5,Math.hypot($,te),.035,k,void 0,Math.atan2(te,$)),M(J,ne+.2,A-k*.5,q,Y+.2,A-k*.5,.075,Wt,.078)}}if(I%2===1){for(let j of[-1,1])D(j*3.4,7.27,A,1.22);I%4===1&&D(0,7.69,A,1.19)}if(I===0||I===12){b(0,7.53,A+.15,5.88);for(let j of[-2.45,2.45])y(j,8.32,A,.071,1.17,.089,Si);E(0,8.71,A+.33,1.36,!0)}}for(let I of B)y(I,N(I)+.28,-258,.067,.12,92,Ti);for(let I of[-1,1]){y(I*7.28,-2.55,-258,3.1,.39,92,7366750),y(I*5.84,-2.34,-258,.2,.039,92,Si),y(I*8.5,-1.69,-258,.05,.086,92,Wt);for(let A of[-227,-272]){let j=I*7.86;b(j,1.55,A,4.05),y(j,2.79,A,4.35,.157,.19,Wt);for(let J of[-1.51,1.51])y(j+J,2.36,A,.07,.89,.094,Si)}}n.finish(),i.finish(),s.finish();let O=a.finish();O.material.forceSinglePass=!0;let F=ra(e,new St({transparent:!0,side:mt,depthWrite:!1,blending:Hs,vertexShader:`varying vec2 coord;
   void main(){
     coord=uv;
     vec3 p=position;
     p.x+=coord.y*11.55;
     p.y-=coord.y*6.36;
     p.z+=coord.y*27.18;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec2 coord;
    void main(){
      float v=sin(3.14159*coord.y);
      float width=abs(coord.x-.5)*2.;
      float haze=(1.-smoothstep(.035,1.,width))*v*v;
      gl_FragColor=vec4(vec3(1.,.676,.31),.065*haze);
    }`}));for(let I=0;I<11;I++){let A=-222-I*k;for(let j of[4.36,5.31])v(F,l,16777215,-5.91,j,A,1.76,.01,1)}let V=F.finish();return V.material.forceSinglePass=!0,V.frustumCulled=!1,(I,A)=>{e.visible=I<318,V.visible=I>136&&I<304}}async function Rp(r){let e=249619,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,{sin:n,cos:i,pow:s,abs:a,max:o,min:c,exp:l}=Math,h=(B,O)=>l(-B*B-O*O);function u(B,O){let F=O-1550,V=F+a(B)*.45+n(B*.013)*33+n(B*.081)*9,I=Rt.smoothstep(V,-91,151),A=135*h((B+205)/196,(O-1574)/248)+88*h((B-163)/259,(O-1712)/227)+133*h((B-475)/481,(O-1790)/300)+102*h((B+615)/298,(O-1677)/335),j=n(.057*O+.016*B+i(B*.021))*7+n(.018*O-.023*B)*10+n(.012*O+B*.083)*3+n(O*.136+B*.18)*2,J=Rt.smoothstep(a(B),24,127),q=(A*.62+j*.76)*I+34*I-58;return(1-J)*(-62+Rt.smoothstep(F,-119,-74)*57.9+Rt.smoothstep(O,1568,1618)*33)+J*q}let d=new $e;r.add(d);let p=await new xn().loadAsync("./assets/marin.webp?v=fb11291ba2");p.wrapS=p.wrapT=wn,p.colorSpace=Je,p.anisotropy=4;let m=new nt(1920,1300,250,175).rotateX(-Math.PI/2).translate(0,0,-1575),_=m.attributes.position,f=m.attributes.uv,x=[],g=new ye;for(let B=0;B<_.count;B++){let O=_.getX(B),F=-_.getZ(B),V=u(O,F);_.setY(B,V),f.setXY(B,O/286,F/286),g.set(V<-26?8420212:16774108).multiplyScalar(.84+t()*.21),x.push(g.r,g.g,g.b)}m.setAttribute("color",new ve(x,3)),m.computeVertexNormals();let v=new Be(m,new di({map:p,vertexColors:!0,emissiveMap:p,emissive:11113076,emissiveIntensity:.44,side:mt}));d.add(v);let y=[];function M(B,O,F,V,I,A,j,J){let q=B.index?B.toNonIndexed():B.clone();q.scale(I,A,j),q.translate(O,F,V);let ne=new ye(J),Y=[];for(let $=0;$<q.attributes.position.count;$++)Y.push(ne.r,ne.g,ne.b);q.setAttribute("color",new ve(Y,3)),y.push(q)}let b=new Dt,E=new Or(1,0);for(let B=0;B<1600;B++){let O=t()>.5?1:-1,F=O*(27+s(t(),1.5)*574),V=1360+t()*462,I=u(F,V);if(I<-48||I>85||Math.cos(F/19+V/37)<-.62)continue;let A=.71+t()*1.42;M(E,F,I+A*.53,-V,A*1.25,A*(.7+t()),A,[7694921,7563073,7299901,7893577][B%4])}for(let B=0;B<210;B++){let O=143+t()*410,F=1405+t()*215,V=u(O,F);if(V<-45||V>39||n(F*.081)<-.15||a(u(O,F+4)-u(O,F-4))>6)continue;let I=4+t()*6,A=4+t()*4.5;M(b,O,V-4,-F,I,A*1.68+6,6,[15062205,16573646,14537670,16774099][B%4]),M(b,O,V+A*.84-1,-F,I+.4,.62,6.6,B%3?9455922:6443859),M(b,O,V+A*.84-2.6,-F+3,I*.77,1.4,.15,4407877)}let C=[];function D(B,O,F,V,I,A){M(b,B,O,F,V,I,A,16759147),C.push(y.pop())}let W=1534;for(let B of[-1,1]){M(b,B*11.45,-4.08,-1520,11.8,.64,80,4868942);for(let O of[5.85,16.96])M(b,B*O,-3.28,-1520,.45,.97,80,10851453),M(b,B*O,-2.76,-1520,.37,.09,80,14273719);for(let O=0;O<7;O++)M(b,B*10.26,-3.747,-1484-O*11,.16,.018,3.5,15130322);for(let O=0;O<7;O++){let F=B*(18.8+3.2*O),V=10.3-1.82*O;M(b,F,(V-12)/2,-1544,3.18,12+V,20,7825751),M(b,F,V,-1544,3.27,.35,20.45,12167823),M(b,F-B*1.48,(V-10)/2,-1533.85,.24,10+V,.34,10127471)}for(let O=0;O<5;O++){let F=B*16.42,V=-1485-O*10;M(b,F,.26,V,.18,7.9,.18,5588791),M(b,F-B*.81,4.13,V,1.8,.163,.26,7622971),D(F-B*1.28,4.02,V,.96,.14,.3)}}for(let B of[-1,0,1]){let O=B===0,F=B*11.72,V=O?6.52:5.2,I=O?5.62:4.33,A=O?3.85:3.25,j=O?4.77:1.16,J=O?11.36:8.27,q=new hi;q.moveTo(-V,-6),q.lineTo(-I,-6),q.lineTo(-I,j);for(let Y=0;Y<=24;Y++){let $=Math.PI*(1-Y/24);q.lineTo(I*i($),j+A*n($))}q.lineTo(I,-6),q.lineTo(V,-6),q.lineTo(V,J),q.lineTo(-V,J),q.closePath();let ne=new ki(q,{depth:1,bevelEnabled:!1});M(ne,F,0,-1561,1,1,26,2301726),M(ne,F,0,-1535,1,1,1,10194038),M(b,F,2.85,-1560,V*2,13.6,.7,460811);for(let Y=0;Y<19;Y++){let $=new hi,te=(Y+.025)*Math.PI/19,ue=(Y+.975)*Math.PI/19,Q=Y===9?.94:.59;$.moveTo(I*i(te),j+A*n(te)),$.lineTo((I+Q)*i(te),j+(A+Q)*n(te)),$.lineTo((I+Q)*i(ue),j+(A+Q)*n(ue)),$.lineTo(I*i(ue),j+A*n(ue)),$.closePath(),M(new ki($,{depth:.23,bevelEnabled:!1}),F,0,-W,1,1,1,[13152918,12758675,13943975][Y%3])}M(b,F,J-.26,-1546,V*2+.18,.54,25.5,13286047),M(b,F,J-.64,-1533.91,V*2,.12,.35,4931639);for(let Y of[-1,1]){let $=F+Y*(I+.27);for(let te=0;te<8;te++)M(b,$,j-.57-te*1.14,-1533.89,.536,1.12,.26,12034439);M(b,$,j,-1533.82,.86,.26,.39,14797734),M(b,$,j-1.65,-1533.63,.46,1.67,.31,3223081),D($,j-1.65,-1533.42,.239,1.2,.18);for(let te=0;te<6;te++){let ue=-1535.3-te*4.35,Q=1-te*.12;D(F+Y*(I-.235),j-.19,ue,.22*Q,.29*Q,1.68),D(F+Y*I*.47,j+A*.825,ue,.43*Q,.15,1.42)}}}let k=new Be(nr(C),new lt({color:new ye(4.7,3.3,1.94),vertexColors:!0}));d.add(k);let N=new Be(nr(y),new di({vertexColors:!0}));return d.add(N),B=>{d.visible=B>200}}async function Ip(r,e,{mobile:t=!1,reduced:n=!1,ldr:i=!1}={}){let s=new oi,a=new yt(56,1,.44,2970),o=new qo({canvas:r,antialias:!1,alpha:!1,powerPreference:"high-performance"}),c=!i&&(o.extensions.has("EXT_color_buffer_float")||o.extensions.has("EXT_color_buffer_half_float"));o.shadowMap.enabled=!0,o.shadowMap.type=ks,a.layers.enable(1);let l=yp(s),h=Tp(t,c),u=bp(o,t,c),d=[Mp(s,o,t,c),Rp(s),wp(s,h),ip()],p=gp(l,t),m=Cp(l),_=op(s),f=Ep(s),[x,g,v,y]=await Promise.all([...d,p.ready]);s.add(y.root);let M=0,b=0,E=0,C=!0;function D(B){y.update(B,{speed:e.speed,air:e.air,slide:e.slide,steer:e.steer,time:e.elapsed})}function W(){M=e.x,b=e.sky,E=0,C=!0}function k(B,O,F=1,V=devicePixelRatio||1){let I=Math.min(V,t?2.25:2,Math.sqrt((t?106e4:235e4)/(B*O)))*F,A=Math.max(2,Math.round(B*I)),j=Math.max(2,Math.round(O*I));o.setSize(A,j,!1),u.size(A,j,F>.83),a.aspect=B/O,a.updateProjectionMatrix(),C=!0}function N(B,O=!1){let F=e.dist,V=e.elapsed,I=Sh(e.x,F),A=e.course.start===0?1-Rt.smoothstep(V,0,.67):0;x(F,V),g(F),m(F,V),v(F,V),p(F,V),_(F,V),f(e,V),y.root.position.set(e.x,bi(F)+e.sky+I+(.4+Math.max(0,-Sh(3.62,F)-.6)*.54*(e.x>0?1:0))*Math.abs(e.steer),-F),y.root.rotation.x=-Math.atan(.088*on((510-F)/9,0,1))*(e.air?.2:1),D(B);let j=1-Math.exp(-B*7.7);M+=(e.x-M)*j,b+=(e.sky-b)*j;let J=1-Rt.smoothstep(a.aspect,.52,1),q=Rt.smoothstep(F,415,553),ne=.088*(1-Rt.smoothstep(F,477,526)),Y=n?0:Math.sin(V*2.65)*.0019,$=bi(F);a.fov=57-A+Math.min(3,F/380)+e.sky*1.24+q*2+9*J;let te=5.1-A*1.33+e.sky*.29+.28*J*(1-A),ue=n?0:e.stun*.062*Math.sin(V*71),Q=Rt.lerp(M*.69,(e.x*.58+M*.42)*.91,J);a.position.set(Q+ue-A*.89,$+(3.1-A*.88)+ne*te+I*.58+b*.44-e.slide*.38+(n?0:Math.sin(V*15.1)*.017),te-F),a.rotation.order="YXZ",a.rotation.set(-Math.atan(ne)-(.204-A*.03)+.041*q+b*.025-e.stun*.041,-M*.012-A*.146,Y+(n?0:e.steer*.021+ue*.39)),a.updateProjectionMatrix(),a.updateMatrixWorld(),(C||!t||E%2===0||Math.abs(e.steer)>.25||e.flash>.75)&&h.draw(o,s,a,F),u.draw(s,a,O||n?.45:e.speed/20,e.flash),C=!1,E++}return D(.097),{reset:W,size:k,paint:N,pose:D,hdr:c,mobile:t}}var{exp:cn,sin:Xt,PI:Ah,min:sa,max:wi,floor:qn,random:sr}=Math,ol=2*Ah,Pp=r=>wi(0,sa(1,r)),Lp=(r,e)=>cn(-((r/e)**2));function Y0(r){let t=919,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function i(h,u,d=!1){let p=Math.ceil(h*24e3),m=r.createBuffer(1,p,24e3),_=m.getChannelData(0),f=1e-5;for(let x=0;x<p;x++)_[x]=u(x/24e3)*sa(1,x/22,(p-x-1)/200);if(d){for(let g=0;g<3e3;g++){let v=g*.5*Ah/3e3;_[g]=_[g]*Xt(v)+_[p-3e3+g]*Math.cos(v)}for(let g=p-3e3;g<p;g++)_[g]=0}for(let x=0;x<p;x++)f=wi(f,Math.abs(_[x]));for(let x=0;x<p;x++)_[x]/=f;return m}function s(h,u){let d=0,p=0,m=1-cn(-ol*h/24e3),_=1-cn(-ol*u/24e3);return()=>{let f=n();return d+=m*(f-d),p+=_*(f-p),(p-d)/Math.sqrt(_)}}function a(h,u,d){let p=s(h,u),m=s(u,u*3.1);return i(d,()=>p()+.13*m(),!0)}function o(h,u,d,p,m){let _=s(d,p),f=s(1300,5400),x=s(3,28);return i(h,g=>{let v=Xt(Ah*.5*(g<u?g/u:(h-g)/(h-u)));return v*v*(_()+m*f())*(1+.19*x())})}function c(h,u,d,p){let m=s(88,620),_=s(1350,5600);return i(p*5,f=>{let x=ol*h*(f+.012*(1-cn(-97*f)));return cn(-f/p)*(.6*Xt(x)+.36*m())+cn(-f/(p*.39))*(d*_()+.24*Xt(x*2.81))+u*cn(-f/(1.36*p))*(.28*Xt(x*4.03)+.11*Xt(x*6.33))})}function l(h,u){let d=s(1700,5e3);return i(u*6,p=>{let m=ol*h*p,_=p/u;return(1-cn(-900*p))*(cn(-_)*(.68*Xt(m)+.31*Xt(1.005*m))+.29*cn(-1.64*_)*Xt(m*2.003)+.13*cn(-2.18*_)*Xt(m*2.71)+.16*cn(-175*p)*d())})}return{windL:a(83,520,4.67),windR:a(91,570,5.31),rail:a(46,164,3.63),hiss:a(385,1390,3.93),step:c(136,.28,.36,.03),heel:c(109,.36,.44,.038),joint:c(76,.96,.56,.046),clang:c(169,1.65,.66,.067),crash:c(52,.83,.87,.089),cloth:o(.21,.063,310,1752,.25),jump:o(.51,.13,138,1050,.08),launch:o(1.36,.28,76,590,.13),slide:o(.79,.086,170,845,.79),pass:o(1.24,.34,75,395,.23),ring:l(830.61,.06),shine:l(659.26,.221)}}function Dp(){let r,e,t,n,i=!1,s=!1,a,o,c,l,h,u=-1,d=.58,p=-10,m=0,_=0,f=0,x=0,g=1;function v(k,N){let B=r.createGain();return B.gain.value=k,B.connect(N),B}function y(k,N){let B=r.createStereoPanner();return B.pan.value=k,B.connect(N),B}function M(k,N,B){k.setTargetAtTime(N,r.currentTime,B)}function b(){let k=globalThis.AudioContext||globalThis.webkitAudioContext;if(!k)return!1;r=new k({latencyHint:"interactive"}),e=Y0(r);let N=r.createDynamicsCompressor();N.threshold.value=-12,N.knee.value=8,N.ratio.value=4,N.attack.value=.003,N.release.value=.15,N.connect(r.destination),t=v(0,N),n=v(0,t),c=y(-.32,n),l=y(.32,n);let B=v(.12,n),O=r.createBiquadFilter();O.frequency.value=2200,O.Q.value=.45,h=v(.78,O);for(let[F,V]of[[.054,-.76],[.091,.73]]){let I=r.createDelay(.12);I.delayTime.value=F,O.connect(I),I.connect(y(V,B))}o={};for(let[F,V]of[["windL",-.87],["windR",.87],["rail",0],["hiss",.19]]){let I=r.createBufferSource();I.buffer=e[F],I.loop=!0,I.loopEnd=I.buffer.duration-.125;let A=v(0,y(V,n));o[F]={level:A.gain,rate:I.playbackRate},I.connect(A),I.start()}return!0}function E(k){!k&&!r||(clearTimeout(a),!(!r&&!b())&&(i=!!k,i?(r.state!=="running"&&r.resume().catch(()=>{}),M(t.gain,.8,.035)):(M(t.gain,0,.022),s=!1,M(n.gain,0,.025),a=setTimeout(()=>{!i&&r.state==="running"&&r.suspend().catch(()=>{})},1200))))}function C(k,N,B=1,O=0,F=n,V=!1){let I=r.createBufferSource();I.buffer=e[k],I.playbackRate.value=B;let A=v(N,F);V&&A.connect(h),I.connect(A),I.start(r.currentTime+O)}function D(k){if(!i||!r||!s&&k!=="finish")return;let N=1+(sr()-.5)*.11;switch(k){case"ring":{let B=r.currentTime;m=B-p>.66?0:sa(5,m+1),p=B;let O=2**([0,2,4,7,9,12][m]/12)*(.998+.004*sr());C("ring",.051-.0023*m,O,0,n,!0);break}case"jump":case"launch":{let B=k==="launch";_=B?1.49:.88,f=0,C("heel",.104,1.16*N),C(k,B?.162:.101,N,.012,n,!0);break}case"land":_=0,d=0,C("heel",.176,.84*N,0,n,!0),C("step",.087,N,.064,l);break;case"slide":f=.82,C("step",.081,.86*N),C("slide",.158,N,0,n,!0);break;case"shift":g*=-1,C("cloth",.071,N,0,g<0?c:l);break;case"hit":m=0,p=-10,C("crash",.319,N,0,n,!0),C("clang",.146,.93*N,.029,l,!0),C("cloth",.14,.63,.056);break;case"finish":C("shine",.112,1,0,t),C("shine",.067,1.503,.043,t),C("shine",.042,2,.086,t);break}}function W(k,N,B){if(!r||!i)return;let O=k>0;O!==s&&(s=O,M(n.gain,s?1:0,s?.084:.034)),(N+.01<u||N===0)&&(_=f=m=0,d=.58,p=-10);let F=wi(0,N-u),V=sa(.09,F/wi(1,k)),I=u;if(u=N,!O||r.state!=="running")return;let A=Pp((k-7)/16),j=Pp((N-470)/66),J=Lp(N-710,10)+Lp(N-1240,10),q=.93+.1*Xt(.97*B)+.059*Xt(2.13*B),ne=(.034+.046*A)*(1+.44*j+.32*J)*q;if(M(o.windL.level,ne*(.95+.14*Xt(B*.8)),.19),M(o.windR.level,ne*(.95-.14*Xt(B*.8)),.19),M(o.rail.level,.056+.053*A,.08),M(o.hiss.level,.023+.031*A,.1),M(h.gain,.76-.56*j+.48*J,.16),Math.abs(k-x)>.1&&(x=k,M(o.rail.rate,.55+.62*A,.17),M(o.hiss.rate,.71+.46*A,.18),M(o.windL.rate,.8+.27*A,.24),M(o.windR.rate,.83+.27*A,.24)),I<0||F>4)return;if(qn(N/13.7)!==qn(I/13.7)){let $=qn(N/13.7)%2?l:c;C("joint",.083,.94+sr()*.09,0,$),C("joint",.057,1.06+sr()*.09,1.73/wi(12,k),$)}if(qn((N+7)/87)!==qn((I+7)/87)&&C("pass",.072+.035*j,.9+sr()*.26,0,qn((N+7)/87)%2?c:l),_=wi(0,_-V),f=wi(0,f-V),_||f)return;let Y=d;if(d+=V*2*sa(1.96,wi(1.3,1.28+.023*k)),qn(d)!==qn(Y)){let $=qn(d)%2;C($?"step":"heel",.066+sr()*.019,.96+sr()*.13,0,$?c:l,!0)}}return{enable:E,update:W,play:D}}var Yn="Run Every City",ts="https://lemontealabs.com/run-every-city/",Ch="1",ns={bridge:"Golden Gate",daily:"Daily run",full:"San Francisco"},Rh=({mode:r,day:e})=>"score."+Ch+"."+r+(r==="daily"?"."+e:"");function ar(r="bridge",e=tr(),t=null){Object.hasOwn(ns,r)||(r="bridge"),rl(e)||(e=tr());let n=xp(r,e),i=n.rings.length;return(!Number.isSafeInteger(t)||t<0||t>i)&&(t=null),{mode:r,day:e,course:n,max:i,target:t}}function Up(r,e=tr(),t=!0){let n=new URLSearchParams(r),i=n.get("v");if(i&&i!==Ch)return{...ar(),invalid:!0};let s=n.get("race")||"bridge";if(s==="daily"&&(!t||n.has("day")&&!rl(n.get("day"))))return{...ar(),invalid:!0};let a=n.get("beat");return ar(s,n.get("day")||e,/^(0|[1-9]\d{0,2})$/.test(a||"")?Number(a):null)}function Np(r,e,t=ts){let n=new URL(t);return n.search="",n.hash="",n.searchParams.set("v",Ch),n.searchParams.set("race",r.mode),r.mode==="daily"&&n.searchParams.set("day",r.day),Number.isInteger(e)&&e>=0&&e<=r.max&&n.searchParams.set("beat",String(e)),n.searchParams.set("via","share"),n.href}function Fp(r,e,t,n){let i=r.max-e;return!i&&!n?"Perfect run":r.target!==null?e>r.target?"Challenge won by "+(e-r.target):e===r.target?"Tie game":r.target-e+" to tie":e>t&&t>0?"New best  +"+(e-t):e<t?t-e+" to tie your best":i+" from perfect"}function cl(r){return new Date(r+"T00:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})}var ll=class{begin(e,t,n,i=18){this.touch={id:e,x:t,y:n,threshold:i,sent:!1}}move(e,t,n,i=!1){let s=this.touch;if(!s||s.id!==e||(i&&this.cancel(e),s.sent))return null;let a=t-s.x,o=n-s.y;return Math.max(Math.abs(a),Math.abs(o))<s.threshold?i?"jump":null:(s.sent=!0,Math.abs(a)>Math.abs(o)?a>0?"right":"left":o>0?"slide":"jump")}cancel(e){(e===void 0||this.touch?.id===e)&&(this.touch=null)}};var Ih={get(r,e=""){try{return localStorage.getItem("runEveryCity."+r)??e}catch{return e}},set(r,e){try{localStorage.setItem("runEveryCity."+r,String(e))}catch{}},clear(){try{for(let r of Object.keys(localStorage))r.startsWith("runEveryCity.")&&localStorage.removeItem(r)}catch{}}},Z0=["x","youtube","share","home","reddit","itch","rednote","tiktok","direct"];function J0(r){return Z0.includes(r)?r:"direct"}var K0=["visit","ready","loadError","start","restart","attempt","practice","watch","takeover","engaged","replay","finish","share","sent","copy","save","received","ios"],hl=class{constructor({qa:e=!1,source:t=null,record:n=()=>{}}={}){this.qa=e,this.source=J0(t),this.record=n,this.plays=0,this.tries=0,this.play=null}event(e){!this.qa&&K0.includes(e)&&this.record(e,this.source,this.play?.mode||"menu")}start(e,t=!1){this.play={mode:e,auto:t,guided:!1,touched:!1,qualified:!1,finished:!1},this.event(t?"watch":this.tries++?"restart":"start")}guide(){this.play&&!this.play.guided&&(this.play.guided=!0,this.event("practice"))}takeover(){this.play?.auto&&!this.play.control&&(this.play.control=!0,this.event("takeover"))}input(){let e=this.play;!e||e.auto||e.guided||e.finished||e.touched||(e.touched=!0,this.event("attempt"))}tick(e){let t=this.play;!t||!t.touched||t.guided||t.auto||t.qualified||t.finished||e<5||(t.qualified=!0,this.event("engaged"),this.plays++,this.plays===2&&this.event("replay"))}finish(e){let t=this.play;return!t||t.finished?!1:(this.tick(e),t.finished=!0,t.qualified&&this.event("finish"),t.qualified)}};function Op(r=Ih,e=()=>new Date){return function(n,i,s){let a=tr(e()),o;try{o=JSON.parse(r.get("counts","{}"))}catch{o={}}(!o||Array.isArray(o)||typeof o!="object")&&(o={});for(let l of Object.keys(o))(!Number.isFinite(Date.parse(l))||Date.parse(a)-Date.parse(l)>=30*864e5)&&delete o[l];(!o[a]||typeof o[a]!="object"||Array.isArray(o[a]))&&(o[a]={source:i});let c=o[a];c[n]=(c[n]||0)+1,n==="engaged"&&(c[s]=(c[s]||0)+1),r.set("counts",JSON.stringify(o))}}var pt=r=>document.getElementById(r),$0=!1,Ph=["localhost","127.0.0.1","[::1]"].includes(location.hostname);function is(r,e={}){let t=window.webkit?.messageHandlers?.runEveryCity;if(!t)return!1;try{return t.postMessage({event:r,...e}),!0}catch{return!1}}function Bp(){return location.protocol==="https:"&&location.origin===new URL(ts).origin&&location.pathname.startsWith(new URL(ts).pathname)?ts:Ph?location.href:$0?ts:null}function zp(r,e){let t=pt("card"),n=t.getContext("2d",{alpha:!1}),i=!1,s=null,a=null,o=t.width,c=t.height;function l(){let p=Math.max(o/r.width,c/r.height);n.drawImage(r,(o-p*r.width)/2,(c-p*r.height)/2,p*r.width,p*r.height),i=!0}function h(){i=!1,s&&URL.revokeObjectURL(s),s=a=null}function u(p,m,_){i||l();let f=p.mode==="daily"?"  /  "+cl(p.day).toUpperCase():"",x=n.createLinearGradient(0,0,0,c);for(let[v,y]of[[0,"#081830b9"],[.26,"#08183000"],[.5,"#06101e00"],[.83,"#081629d9"],[1,"#091627"]])x.addColorStop(v,y);n.fillStyle=x,n.fillRect(0,0,o,c),n.save(),n.transform(1,0,-.175,1,76,0),n.fillStyle="white",n.font='900 80px Impact, "Avenir Next Condensed", Arial',n.fillText(Yn.toUpperCase(),0,123,920),n.restore(),n.fillStyle="#ffcc39",n.font="bold 39px Arial",n.fillText(ns[p.mode].toUpperCase()+f,61,908),n.save(),n.translate(43,1148),n.transform(1,0,-.15,1,0,0),n.font='900 247px Impact, "Avenir Next Condensed", Arial',n.fillText(String(m),0,0);let g=n.measureText(String(m)).width+20;n.font='900 107px Impact, "Avenir Next Condensed", Arial',n.fillStyle="white",n.fillText("/ "+p.max,g,0),n.restore(),n.fillStyle="white",n.font="bold 43px Arial",n.fillText((_===0?"Clean run":_+" hit"+(_===1?"":"s"))+"   ·   "+(Bp()&&!Ph?"lemontealabs.com/run-every-city":"San Francisco"),61,1264,946)}async function d(p,m){let _=Bp(),f=_?Np(p,m,_):"",x=Yn+" · "+ns[p.mode],g="I finished with "+m+" of "+p.max+" rings. "+(m===p.max?"Can you match it?":"Can you beat it?");if(e.event("share"),window.webkit?.messageHandlers?.runEveryCity&&is("share",{text:g,url:f,card:t.toDataURL("image/jpeg",.9)}))return;let v=pt("send");if(v.hidden=!(navigator.share&&f),pt("copy").className=v.hidden?"gold":"link",pt("copy").hidden=!f,v.onclick=async()=>{let y={title:x,text:g,url:f};try{a&&navigator.canShare?.({files:[a],title:x,text:g,url:f})&&(y.files=[a]),await navigator.share(y),e.event("sent")}catch(M){M.name!=="AbortError"&&(pt("shareStatus").textContent="Copy the link or save your card below.")}},pt("url").hidden=!0,pt("url").value=f,pt("shareStatus").textContent="",pt("copy").onclick=async()=>{try{await navigator.clipboard.writeText(f),e.event("copy"),pt("shareStatus").textContent=Ph?"Local test link copied":"Link copied"}catch{pt("url").hidden=!1,pt("url").select(),pt("shareStatus").textContent="Select and copy the link above"}},pt("save").onclick=()=>e.event("save"),pt("sharePanel").open||pt("sharePanel").showModal(),pt("save").hidden=!0,!s){let y=await new Promise(M=>t.toBlob(M,"image/jpeg",.92));if(!y||!pt("sharePanel").open)return;s=URL.createObjectURL(y),typeof File<"u"&&(a=new File([y],"run-every-city.jpg",{type:y.type}))}pt("save").hidden=!1,pt("save").href=s}return{reset:h,capture:l,finish:u,share:d}}var fe=r=>document.getElementById(r),jt=(r,e)=>{let t=fe(r);t.textContent!==e&&(t.textContent=e)},Zn=new URLSearchParams(location.search),aa=Zn.has("stats"),Dh=!1,Uh=Dh&&Zn.has("preview"),kp=Uh||aa||Zn.has("shot")||Zn.has("qa")||!!window.webkit?.messageHandlers?.runEveryCity,oa=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Gp=oa||Math.min(innerHeight,innerWidth)<=520,eg=matchMedia("(prefers-reduced-motion: reduce)").matches,Lh=new Map,Ei=kp&&!window.webkit?.messageHandlers?.runEveryCity?{get:(r,e)=>Lh.get(r)??e,set:(r,e)=>Lh.set(r,String(e)),clear:()=>Lh.clear()}:Ih,_n=new hl({qa:kp,source:Zn.get("via"),record:Op()});_n.event("visit");var la=!1;function Vp(r){la||(la=!0,_n.event("loadError"),is("error"),console.error(r),window.runEveryCityError?.(r?.type==="webglcontextlost"?"Graphics interrupted. Reload to restart.":"Unable to load the course. Check your connection and WebGL 2 support."))}async function tg(){let r=fe("game"),e=Dp(),t=new ll,n=zp(r,_n),i=Up(location.search,void 0,Uh);i.target!==null&&_n.event("received");let s=i,a=Ei.get("sound","1")==="1",o="loading",c=Ei.get("trained","0")==="1",l=0,h=!1,u=!1,d=!1,p=!1,m=0,_=0,f=0,x=0,g=.016,v=1,y=[],M=new il((Q,T)=>{if(o==="playing"){if(e.play(Q),h&&Q==="land"&&M.dist<524){let w=M.course.gates[1].lane;if(w!==0){let G=w<0?"left":"right";B((oa?"Swipe "+G:"Press "+(w<0?"←":"→"))+" to follow the rings",1.5)}else B("Follow the rings",1.5)}if(Q==="hit"){let w=fe("hit");jt("hit",T?"−"+T:"Hit"),w.hidden=!1,w.classList.remove("visible"),w.offsetWidth,w.classList.add("visible"),M.auto||is("hit")}if(Q==="finish"){d=_n.finish(M.elapsed)&&!M.assisted&&!h;let w=b();d&&M.count>w&&Ei.set(Rh(s),M.count),d&&is("finish"),F("finish",w)}}}),b=()=>on(Number(Ei.get(Rh(s),0))||0,0,s.max);r.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),j(),Vp(Q)});let E=await Ip(r,M,{mobile:Gp,reduced:eg,ldr:Dh&&Zn.has("ldr")});function C(Q=0){E.paint(Q,o==="ready"),o==="playing"&&(jt("meters",Math.floor(M.dist-s.course.start)+" m"),jt("count",String(M.count)),l>0&&(l-=Q,l<=0&&(fe("tip").style.opacity=0)),!p&&!h&&!M.assisted&&M.dist>=506&&M.dist<510&&(p=!0,n.capture()))}function D(){let Q=fe("title");if(Q.hidden||fe("screen").hidden)return;let T=fe("panel").clientWidth;Q.style.transform="skew(-12deg) scaleX("+Math.min(.94,(T-Q.offsetHeight*.22)/Q.offsetWidth)+")"}function W(){!innerWidth||!innerHeight||la||(E.size(innerWidth,innerHeight,v),C(),D())}function k(){fe("sound").setAttribute("aria-pressed",String(a)),fe("loud").toggleAttribute("hidden",!a),fe("mute").toggleAttribute("hidden",a)}function N(){a=!a,e.enable(a),Ei.set("sound",a?"1":"0"),k()}function B(Q,T=3.4,w=!1){jt("tip",Q),fe("tip").hidden=!1,fe("tip").style.opacity=1,l=T,fe("tip").classList.toggle("guide",w)}function O(){fe("skip").hidden=!1,B(oa?"Swipe up to jump":"Press ↑ to jump",1/0,!0)}function F(Q,T=0){o=Q;let w=Q==="ready",G=Q==="playing",U=Q==="paused",S=Q==="finish",R=s.mode==="daily"?" · "+cl(s.day):"",H=ns[s.mode]+R;if(fe("screen").hidden=G,fe("screen").dataset.state=Q,fe("hud").hidden=fe("pause").hidden=!G,fe("home").hidden=G||w,fe("help").hidden=G,fe("controls").hidden=!1,fe("tip").hidden=fe("hit").hidden=fe("skip").hidden=!0,fe("long").hidden=fe("watch").hidden=!w,fe("daily").hidden=!w||!Uh||s.mode==="daily",fe("share").hidden=!S||!d,fe("restart").hidden=!U,fe("title").hidden=S,fe("result").hidden=!S,fe("stats").hidden=w&&s.target===null&&!i.invalid,fe("eyebrow").hidden=!1,fe("actionIcon").setAttribute("href",S?"#i-again":"#i-play"),t.cancel(),G){jt("total","/ "+s.max),jt("count",String(M.count)),jt("meters",Math.floor(M.dist-s.course.start)+" m"),u&&O();return}if(e.update(0,M.dist,M.elapsed),fe("start").lastElementChild.textContent=U?"RESUME":S?h?"PLAY 20s":M.assisted?"YOUR TURN":"RETRY":s.mode==="full"?"PLAY FULL":"PLAY 20s",fe("long").lastElementChild.textContent=s.mode==="full"?"20s run":"Full run",jt("title",U?"PAUSED":Yn.toUpperCase()),jt("eyebrow",w&&s.mode!=="daily"&&s.target===null?"San Francisco":h?"Practice":M.assisted&&!w?"Demo"+(M.auto?"":" · Takeover"):H),w){let z=s.target===s.max?"Match ":"Beat ";jt("stats",i.invalid?"This link has expired. Try the bridge.":s.target===null?"":z+s.target+" / "+s.max+" rings")}else if(U)jt("stats",Math.floor(M.dist-s.course.start)+" m  ·  "+M.count+" rings");else{let z=b();jt("score",String(M.count)),jt("possible","/ "+s.max);let ie=d?Fp(s,M.count,T,M.hits)+"  ·  Best "+z:h?"Ready for a scored run?":M.assisted?"Demo complete. Try it yourself.":"Move or jump to set a record";jt("stats",ie)}D()}function V(Q=s,T=!1){s=Q,M.reset(T,s.course),_n.start(s.mode,T),h=s.mode!=="full"&&!T&&!c,h&&_n.guide(),E.reset(),n.reset(),u=d=p=!1,x=f=0,y.length=0,I(),T?B(oa?"Swipe to take over":"Press an arrow to take over"):h?B("Practice",.6):s.mode==="full"?B(oa?"Swipe to move, jump or slide":"←  →    Move      ↑    Jump      ↓    Slide"):s.target!==null&&B("Target   "+s.target+" / "+s.max,1.4)}function I(){e.enable(a),F("playing"),_=0,m=performance.now()}function A(){o==="playing"?F("paused"):o==="paused"&&I()}function j(){o==="playing"&&F("paused"),e.enable(!1)}function J(){s=i,M.reset(),E.reset(),n.reset(),u=h=d=!1,F("ready"),C()}function q(Q){if(o==="playing"){if(h&&M.dist<492.3){if(Q!=="jump"||M.dist<488)return;for(;M.dist<492.3;)M.tick(1/120)}u&&Q!=="jump"||(M.auto&&(_n.takeover(),M.auto=!1,B("Your turn · Demo",1.5)),M.action(Q)&&(h&&!c&&(u=!1,m=performance.now(),_=0,c=!0,Ei.set("trained","1"),fe("skip").hidden=fe("tip").hidden=!0,l=0),_n.input()))}}function ne(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}fe("start").onclick=()=>o==="paused"?I():V(),fe("long").onclick=()=>V(ar(s.mode==="full"?"bridge":"full")),fe("watch").onclick=()=>V(ar("full"),!0),fe("daily").onclick=()=>V(ar("daily")),fe("restart").onclick=()=>V(),fe("skip").onclick=()=>{c=!0,Ei.set("trained","1"),V()},fe("home").onclick=J,fe("share").onclick=()=>{d&&M.done&&n.share(s,M.count)},fe("pause").onclick=A,fe("sound").onclick=N,fe("full").onclick=ne,(!document.fullscreenEnabled||window.webkit?.messageHandlers?.runEveryCity)&&(fe("full").hidden=!0),fe("help").onclick=()=>fe("info").showModal(),fe("privacy").onclick=()=>{fe("info").close(),fe("policy").showModal()},fe("policy").onclose=()=>{fe("erase").hidden=!1,fe("confirmErase").hidden=!0},fe("erase").onclick=()=>{fe("erase").hidden=!0,fe("confirmErase").hidden=!1,fe("confirmErase").focus()},fe("confirmErase").onclick=()=>{Ei.clear(),c=!1,a=!0,k(),fe("policy").close(),J()};for(let Q of document.querySelectorAll("dialog .close"))Q.onclick=()=>Q.closest("dialog").close();let Y={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"jump",ArrowDown:"slide",KeyA:"left",KeyD:"right",KeyW:"jump",KeyS:"slide",Space:"jump"};window.addEventListener("keydown",Q=>{if(Q.metaKey||Q.ctrlKey||Q.altKey||document.querySelector("dialog[open]")||la)return;let T=Q.code;!(T in Y)&&!["Escape","Enter","KeyP","KeyF","KeyM","KeyR"].includes(T)||Q.target.tagName==="BUTTON"&&(T==="Enter"||T==="Space")||(Q.preventDefault(),!Q.repeat&&(T==="KeyP"||T==="Escape"?A():T==="KeyR"?V():T==="KeyM"?N():T==="KeyF"?ne():o!=="playing"&&(T==="Space"||T==="Enter")?fe("start").click():Y[T]&&q(Y[T])))}),document.addEventListener("pointerup",Q=>{Q.target.closest?.("button")?.blur()}),document.addEventListener("visibilitychange",()=>{document.hidden&&j()}),window.addEventListener("pagehide",j),window.addEventListener("runEveryCity-pause",j),r.onpointerdown=Q=>{!Q.isPrimary||Q.button!==0||(r.setPointerCapture(Q.pointerId),t.begin(Q.pointerId,Q.clientX,Q.clientY,Q.pointerType==="touch"?17:20))},r.onpointercancel=Q=>t.cancel(Q.pointerId),r.onlostpointercapture=Q=>t.cancel(Q.pointerId),r.onpointermove=r.onpointerup=Q=>{let T=t.move(Q.pointerId,Q.clientX,Q.clientY,Q.type==="pointerup");T&&q(T)};function $(Q){let T=h&&M.dist<492.3&&M.dist>484;for(_+=Q*(T?.42:1);_>=1/120&&o==="playing"&&!u;)M.tick(1/120),_-=1/120,h&&M.dist>=492.3&&!c&&(_=0,u=!0,O());_n.tick(M.elapsed),e.update(o==="playing"&&!u?M.speed:0,M.dist,M.elapsed),C(Q*(T?.42:1)),d&&o==="finish"&&n.finish(s,M.count,M.hits)}function te(Q){if(!la){if(o==="playing"&&!u){aa&&Q>m&&x>0&&y.push(Q-m);let T=on((Q-m)/1e3,0,.085);if(T>0&&(g+=.055*(T-g)),m=Q,$(T),x++,aa&&x%15===0&&(document.title=Yn+" · "+Math.round(1/g)+" fps · "+Math.round(M.dist)+" m · "+r.width+"px"),aa&&M.done&&y.length){y.sort((G,U)=>G-U);let w=(1e3*y.length/y.reduce((G,U)=>G+U,0)).toFixed(1);document.title=Yn+" · "+w+" fps avg · "+y[Math.floor(y.length*.95)].toFixed(1)+" ms p95 · "+y.length+" frames · "+M.hits+" hits · "+r.width+"×"+r.height}++f>120&&g>1/(Gp?35:41)&&v>.71&&(v*=.84,f=0,W())}requestAnimationFrame(te)}}if(k(),F("ready"),Dh&&Zn.has("shot")){let Q=on(Number(Zn.get("shot"))||0,0,1400);for(M.reset(!0);M.dist<Q&&!M.done;)M.tick(1/120),E.pose(1/120);E.reset(),o="shot",fe("screen").hidden=fe("controls").hidden=!0}if(W(),C(),o==="shot"&&Zn.has("photo")){let Q=document.createElement("img");Q.alt=Yn+" at "+Math.floor(M.dist)+" m",Q.src=r.toDataURL("image/jpeg",.95),Q.style.cssText="position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#111",document.body.append(Q)}window.addEventListener("resize",W),fe("loader").hidden=!0,_n.event("ready");let ue=Math.round(performance.now());aa&&(document.title=Yn+" · Ready "+ue+"ms · "+r.width+"×"+r.height),is("ready",{ms:ue,width:r.width,height:r.height,hdr:E.hdr}),requestAnimationFrame(te)}tg().catch(Vp);})();
