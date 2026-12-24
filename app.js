(()=>{var Bf=0,dh=1,kf=2;var bu=1,zf=2,Hn=3,ui=0,ke=1,sn=2,ci=0,os=1,ph=2,mh=3,gh=4,Vf=5,wi=100,Hf=101,Gf=102,Wf=103,Xf=104,qf=200,Yf=201,Zf=202,$f=203,Go=204,Wo=205,Jf=206,Kf=207,Qf=208,jf=209,td=210,ed=211,nd=212,id=213,sd=214,Xo=0,qo=1,Yo=2,us=3,Zo=4,$o=5,Jo=6,Ko=7,Su=0,rd=1,ad=2,hi=0,od=1,ld=2,cd=3,hd=4,ud=5,fd=6,fc=7;var Tu=300,fs=301,ds=302,Qo=303,jo=304,Fa=306,er=1e3,Ri=1001,tl=1002,rn=1003,dd=1004;var Dr=1005;var Tn=1006,oo=1007;var Ii=1008;var qn=1009,Eu=1010,wu=1011,nr=1012,dc=1013,Pi=1014,En=1015,mr=1016,pc=1017,mc=1018,ps=1020,Au=35902,Cu=1021,Ru=1022,yn=1023,Iu=1024,Pu=1025,ls=1026,ms=1027,gc=1028,xc=1029,Lu=1030,_c=1031;var yc=1033,ra=33776,aa=33777,oa=33778,la=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,yl=37819,vl=37820,Ml=37821,ca=36492,bl=36494,Sl=36495,Du=36283,Tl=36284,El=36285,wl=36286;var ha=2300,Al=2301,lo=2302,xh=2400,_h=2401,yh=2402;var pd=3200,md=3201;var Uu=0,gd=1,li="",Ye="srgb",Ts="srgb-linear",Oa="linear",ue="srgb";var Wi=7680;var vh=519,xd=512,_d=513,yd=514,Nu=515,vd=516,Md=517,bd=518,Sd=519,Mh=35044;var bh="300 es",Wn=2e3,ua=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var co=Math.PI/180,Cl=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function ho(i,t,e){return(1-e)*i+e*t}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],y=s[4],_=s[7],D=s[2],C=s[5],L=s[8];return r[0]=o*x+a*S+l*D,r[3]=o*m+a*y+l*C,r[6]=o*p+a*_+l*L,r[1]=c*x+h*S+u*D,r[4]=c*m+h*y+u*C,r[7]=c*p+h*_+u*L,r[2]=f*x+d*S+g*D,r[5]=f*m+d*y+g*C,r[8]=f*p+d*_+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new Kt;function Fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ed(){let i=fa("canvas");return i.style.display="block",i}var Sh={};function $s(i){i in Sh||(Sh[i]=!0,console.warn(i))}function wd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ad(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?Oa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Th=[.64,.33,.3,.6,.15,.06],Eh=[.2126,.7152,.0722],wh=[.3127,.329],Ah=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Ts]:{primaries:Th,whitePoint:wh,transfer:Oa,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:Eh,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Th,whitePoint:wh,transfer:ue,toXYZ:Ah,fromXYZ:Ch,luminanceCoefficients:Eh,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Xi,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=fa("canvas")),Xi.width=t.width,Xi.height=t.height;let n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,da=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fo(s[o].image)):r.push(fo(s[o]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Id=0,Ze=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Tn,o=Ii,a=yn,l=qn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Es(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Tu;Ze.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,D=(p+1)/2,C=(h+f)/4,L=(u+x)/4,P=(g+m)/4;return y>_&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=L/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=L/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new da(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pa=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let D=Math.sqrt(y),C=Math.atan2(D,p*S);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}let _=a*S;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new k,Rh=new $e,Zn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Nr.subVectors(this.max,Hs),qi.subVectors(t.a,Hs),Yi.subVectors(t.b,Hs),Zi.subVectors(t.c,Hs),ni.subVectors(Yi,qi),ii.subVectors(Zi,Yi),yi.subVectors(qi,Zi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!mo(e,qi,Yi,Zi,Nr)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,qi,Yi,Zi,Nr))?!1:(Fr.crossVectors(ni,ii),e=[Fr.x,Fr.y,Fr.z],mo(e,qi,Yi,Zi,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new k,new k,new k,new k,new k,new k,new k,new k],gn=new k,Ur=new Zn,qi=new k,Yi=new k,Zi=new k,ni=new k,ii=new k,yi=new k,Hs=new k,Nr=new k,Fr=new k,vi=new k;function mo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);let a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pd=new Zn,Gs=new k,go=new k,Li=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(go)),this.expandByPoint(Gs.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new k,xo=new k,Or=new k,si=new k,_o=new k,Br=new k,yo=new k,Ll=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),si.copy(this.origin).sub(xo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=si.dot(this.direction),l=-si.dot(Or),c=si.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xo).addScaledVector(Or,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){_o.subVectors(e,t),Br.subVectors(n,t),yo.crossVectors(_o,Br);let o=this.direction.dot(yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let l=a*this.direction.dot(Br.crossVectors(si,Br));if(l<0)return null;let c=a*this.direction.dot(_o.cross(si));if(c<0||l+c>o)return null;let h=-a*si.dot(yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ri.crossVectors(n,en),ri.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ri.crossVectors(n,en)),ri.normalize(),kr.crossVectors(en,ri),s[0]=ri.x,s[4]=kr.x,s[8]=en.x,s[1]=ri.y,s[5]=kr.y,s[9]=en.y,s[2]=ri.z,s[6]=kr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],_=n[11],D=n[15],C=s[0],L=s[4],P=s[8],M=s[12],v=s[1],T=s[5],B=s[9],V=s[13],H=s[2],Q=s[6],Z=s[10],lt=s[14],$=s[3],mt=s[7],bt=s[11],Et=s[15];return r[0]=o*C+a*v+l*H+c*$,r[4]=o*L+a*T+l*Q+c*mt,r[8]=o*P+a*B+l*Z+c*bt,r[12]=o*M+a*V+l*lt+c*Et,r[1]=h*C+u*v+f*H+d*$,r[5]=h*L+u*T+f*Q+d*mt,r[9]=h*P+u*B+f*Z+d*bt,r[13]=h*M+u*V+f*lt+d*Et,r[2]=g*C+x*v+m*H+p*$,r[6]=g*L+x*T+m*Q+p*mt,r[10]=g*P+x*B+m*Z+p*bt,r[14]=g*M+x*V+m*lt+p*Et,r[3]=S*C+y*v+_*H+D*$,r[7]=S*L+y*T+_*Q+D*mt,r[11]=S*P+y*B+_*Z+D*bt,r[15]=S*M+y*V+_*lt+D*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,D=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,C=e*S+n*y+s*_+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=S*L,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*L,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*L,t[4]=y*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=_*L,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*L,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*L,t[12]=D*L,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*L,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,y=l*h,_=l*u,D=n.x,C=n.y,L=n.z;return s[0]=(1-(x+p))*D,s[1]=(d+_)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(d-_)*C,s[5]=(1-(f+p))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(g+y)*L,s[9]=(m-S)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),a=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Wn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ua)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,x;if(a===Wn)g=(o+r)*u,x=-2*u;else if(a===ua)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new k,xn=new de,Ld=new k(0,0,0),Dd=new k(1,1,1),ri=new k,kr=new k,en=new k,Ih=new de,Ph=new $e,Je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,Lh=new k,Ji=new $e,kn=new de,zr=new k,Ws=new k,Nd=new k,Fd=new $e,Dh=new k(1,0,0),Uh=new k(0,1,0),Nh=new k(0,0,1),Fh={type:"added"},Od={type:"removed"},Ki={type:"childadded",child:null},vo={type:"childremoved",child:null},Ne=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Je,n=new $e,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Lh.copy(t).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ws,zr,this.up):kn.lookAt(zr,Ws,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(kn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new k(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new k,zn=new k,Mo=new k,Vn=new k,Qi=new k,ji=new k,Oh=new k,bo=new k,So=new k,To=new k,Eo=new fe,wo=new fe,Ao=new fe,Ai=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),zn.subVectors(n,e),Mo.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(zn),l=_n.dot(Mo),c=zn.dot(zn),h=zn.dot(Mo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Eo.setScalar(0),wo.setScalar(0),Ao.setScalar(0),Eo.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eo,r.x),o.addScaledVector(wo,r.y),o.addScaledVector(Ao,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),zn.subVectors(t,e),_n.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,n),ji.subVectors(r,n),bo.subVectors(t,n);let l=Qi.dot(bo),c=ji.dot(bo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,s);let h=Qi.dot(So),u=ji.dot(So);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Qi,o);To.subVectors(t,r);let d=Qi.dot(To),g=ji.dot(To);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ji,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Oh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Oh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Qi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Td(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Co(o,r,t+1/3),this.g=Co(o,r,t),this.b=Co(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ne.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ye){ne.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Vr);let n=ho(ai.h,Vr.h,e),s=ho(ai.s,Vr.s,e),r=ho(ai.l,Vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new te;te.NAMES=Ou;var Bd=0,Di=class extends fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Es(),this.name="",this.blending=os,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new k,Hr=new Mt,an=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mh&&(t.usage=this.usage),t}};var ga=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xa=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},kd=0,ln=new de,Ro=new Ne,ts=new k,nn=new Zn,Xs=new Zn,Ie=new k,Ve=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?xa:ga)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(nn.min,Xs.min),nn.expandByPoint(Ie),Ie.addVectors(nn.max,Xs.max),nn.expandByPoint(Ie)):(nn.expandByPoint(Xs.min),nn.expandByPoint(Xs.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(t,c),Ie.add(ts)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let c=new k,h=new k,u=new k,f=new Mt,d=new Mt,g=new Mt,x=new k,m=new k;function p(P,M,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[P].add(x),a[M].add(x),a[v].add(x),l[P].add(m),l[M].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,M=S.length;P<M;++P){let v=S[P],T=v.start,B=v.count;for(let V=T,H=T+B;V<H;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new k,_=new k,D=new k,C=new k;function L(P){D.fromBufferAttribute(s,P),C.copy(D);let M=a[P];y.copy(M),y.sub(D.multiplyScalar(D.dot(M))).normalize(),_.crossVectors(C,M);let T=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,T)}for(let P=0,M=S.length;P<M;++P){let v=S[P],T=v.start,B=v.count;for(let V=T,H=T+B;V<H;V+=3)L(t.getX(V+0)),L(t.getX(V+1)),L(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new an(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new de,Mi=new Ll,Gr=new Li,kh=new k,Wr=new k,Xr=new k,qr=new k,Io=new k,Yr=new k,zh=new k,Zr=new k,Yt=class extends Ne{constructor(t=new Ve,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Io.fromBufferAttribute(u,t),o?Yr.addScaledVector(Io,h):Yr.addScaledVector(Io.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Gr,kh)===null||Mi.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Bh.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,D=y;_<D;_+=3){let C=a.getX(_),L=a.getX(_+1),P=a.getX(_+2);s=$r(this,p,t,n,c,h,u,C,L,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=$r(this,o,t,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,D=y;_<D;_+=3){let C=_,L=_+1,P=_+2;s=$r(this,p,t,n,c,h,u,C,L,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,_=m+2;s=$r(this,o,t,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zd(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;Zr.copy(a),Zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:i}}function $r(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Wr),i.getVertexPosition(l,Xr),i.getVertexPosition(c,qr);let h=zd(i,t,e,n,Wr,Xr,qr,zh);if(h){let u=new k;Ai.getBarycoord(zh,Wr,Xr,qr,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,u,new Mt)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,u,new Mt)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Ai.getNormal(Wr,Xr,qr,f.normal),h.face=f,h.barycoord=u}return h}var Ke=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(x,m,p,S,y,_,D,C,L,P,M){let v=_/L,T=D/P,B=_/2,V=D/2,H=C/2,Q=L+1,Z=P+1,lt=0,$=0,mt=new k;for(let bt=0;bt<Z;bt++){let Et=bt*T-V;for(let Ht=0;Ht<Q;Ht++){let Rt=Ht*v-B;mt[x]=Rt*S,mt[m]=Et*y,mt[p]=H,c.push(mt.x,mt.y,mt.z),mt[x]=0,mt[m]=0,mt[p]=C>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(Ht/L),u.push(1-bt/P),lt+=1}}for(let bt=0;bt<P;bt++)for(let Et=0;Et<L;Et++){let Ht=f+Et+Q*bt,Rt=f+Et+Q*(bt+1),J=f+(Et+1)+Q*(bt+1),pt=f+(Et+1)+Q*bt;l.push(Ht,Rt,pt),l.push(Rt,J,pt),$+=6}a.addGroup(d,$,M),d+=$,f+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Hd={clone:gs,merge:ze},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_a=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new k,Vh=new Mt,Hh=new Mt,Be=class extends _a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Hh),e.subVectors(Hh,Vh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,Dl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new Be(es,ns,t,e);r.layers=this.layers,this.add(r);let o=new Be(es,ns,t,e);o.layers=this.layers,this.add(o);let a=new Be(es,ns,t,e);a.layers=this.layers,this.add(a);let l=new Be(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new Be(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends Ze{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ul=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ci});r.uniforms.tEquirect.value=e;let o=new Yt(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Tn),new Dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Po=new k,Xd=new k,qd=new Kt,Gn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Po.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new Li,Jr=new k,ir=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+h,m+g,_+S).normalize(),n[3].setComponents(l-o,f-h,m-g,_-S).normalize(),n[4].setComponents(l-a,f-u,m-x,_-y).normalize(),e===Wn)n[5].setComponents(l+a,f+u,m+x,_+y).normalize();else if(e===ua)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ku(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ui=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,_=S+c*(p+1),D=S+1+c*(p+1),C=S+1+c*p;d.push(y,_,C),d.push(_,D,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Np=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`struct PhysicalMaterial {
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
}`,Yp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,d0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,v0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Zd,alphahash_pars_fragment:$d,alphamap_fragment:Jd,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:up,clipping_planes_vertex:fp,color_fragment:dp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:xp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:yp,displacementmap_pars_vertex:vp,displacementmap_vertex:Mp,emissivemap_fragment:bp,emissivemap_pars_fragment:Sp,colorspace_fragment:Tp,colorspace_pars_fragment:Ep,envmap_fragment:wp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Cp,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Ip,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Up,gradientmap_pars_fragment:Np,lightmap_pars_fragment:Fp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Bp,lights_pars_begin:kp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:Zp,lights_fragment_end:$p,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:jp,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:hm,normal_fragment_begin:um,normal_fragment_maps:fm,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:ym,iridescence_pars_fragment:vm,opaque_fragment:Mm,packing:bm,premultiplied_alpha_fragment:Sm,project_vertex:Tm,dithering_fragment:Em,dithering_pars_fragment:wm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Im,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Um,skinning_vertex:Nm,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:km,tonemapping_pars_fragment:zm,transmission_fragment:Vm,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:$m,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:Qm,depth_vert:jm,depth_frag:t0,distanceRGBA_vert:e0,distanceRGBA_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:h0,meshmatcap_vert:u0,meshmatcap_frag:f0,meshnormal_vert:d0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:v0,points_vert:M0,points_frag:b0,shadow_vert:S0,shadow_frag:T0,sprite_vert:E0,sprite_frag:w0},Ct={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Sn={basic:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ze([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ze([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ze([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new te(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ze([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ze([Ct.points,Ct.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ze([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ze([Ct.common,Ct.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ze([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ze([Ct.sprite,Ct.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ze([Ct.common,Ct.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ze([Ct.lights,Ct.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Sn.physical={uniforms:ze([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Kr={r:0,b:0,g:0},Si=new Je,A0=new de;function C0(i,t,e,n,s,r,o){let a=new te(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1,_=g(S);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Fa)?(h===void 0&&(h=new Yt(new Ke(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:gs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(y.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(Si)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ue,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Yt(new Ui(2,2),new An({name:"BackgroundMaterial",uniforms:gs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(Kr,Bu(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m}}function R0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,T,B,V,H){let Q=!1,Z=u(V,B,T);r!==Z&&(r=Z,c(r.object)),Q=d(v,V,B,H),Q&&g(v,V,B,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(v,T,B,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,T,B){let V=B.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let Q=H[T.id];Q===void 0&&(Q={},H[T.id]=Q);let Z=Q[V];return Z===void 0&&(Z=f(l()),Q[V]=Z),Z}function f(v){let T=[],B=[],V=[];for(let H=0;H<e;H++)T[H]=0,B[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:V,object:v,attributes:{},index:null}}function d(v,T,B,V){let H=r.attributes,Q=T.attributes,Z=0,lt=B.getAttributes();for(let $ in lt)if(lt[$].location>=0){let bt=H[$],Et=Q[$];if(Et===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),bt===void 0||bt.attribute!==Et||Et&&bt.data!==Et.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function g(v,T,B,V){let H={},Q=T.attributes,Z=0,lt=B.getAttributes();for(let $ in lt)if(lt[$].location>=0){let bt=Q[$];bt===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(bt=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(bt=v.instanceColor));let Et={};Et.attribute=bt,bt&&bt.data&&(Et.data=bt.data),H[$]=Et,Z++}r.attributes=H,r.attributesNum=Z,r.index=V}function x(){let v=r.newAttributes;for(let T=0,B=v.length;T<B;T++)v[T]=0}function m(v){p(v,0)}function p(v,T){let B=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;B[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),H[v]!==T&&(i.vertexAttribDivisor(v,T),H[v]=T)}function S(){let v=r.newAttributes,T=r.enabledAttributes;for(let B=0,V=T.length;B<V;B++)T[B]!==v[B]&&(i.disableVertexAttribArray(B),T[B]=0)}function y(v,T,B,V,H,Q,Z){Z===!0?i.vertexAttribIPointer(v,T,B,H,Q):i.vertexAttribPointer(v,T,B,V,H,Q)}function _(v,T,B,V){x();let H=V.attributes,Q=B.getAttributes(),Z=T.defaultAttributeValues;for(let lt in Q){let $=Q[lt];if($.location>=0){let mt=H[lt];if(mt===void 0&&(lt==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),lt==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor)),mt!==void 0){let bt=mt.normalized,Et=mt.itemSize,Ht=t.get(mt);if(Ht===void 0)continue;let Rt=Ht.buffer,J=Ht.type,pt=Ht.bytesPerElement,Dt=J===i.INT||J===i.UNSIGNED_INT||mt.gpuType===dc;if(mt.isInterleavedBufferAttribute){let xt=mt.data,Nt=xt.stride,zt=mt.offset;if(xt.isInstancedInterleavedBuffer){for(let nt=0;nt<$.locationSize;nt++)p($.location+nt,xt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let nt=0;nt<$.locationSize;nt++)m($.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let nt=0;nt<$.locationSize;nt++)y($.location+nt,Et/$.locationSize,J,bt,Nt*pt,(zt+Et/$.locationSize*nt)*pt,Dt)}else{if(mt.isInstancedBufferAttribute){for(let xt=0;xt<$.locationSize;xt++)p($.location+xt,mt.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let xt=0;xt<$.locationSize;xt++)m($.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let xt=0;xt<$.locationSize;xt++)y($.location+xt,Et/$.locationSize,J,bt,Et*pt,Et/$.locationSize*xt*pt,Dt)}}else if(Z!==void 0){let bt=Z[lt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv($.location,bt);break;case 3:i.vertexAttrib3fv($.location,bt);break;case 4:i.vertexAttrib4fv($.location,bt);break;default:i.vertexAttrib1fv($.location,bt)}}}}S()}function D(){P();for(let v in n){let T=n[v];for(let B in T){let V=T[B];for(let H in V)h(V[H].object),delete V[H];delete T[B]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let T=n[v.id];for(let B in T){let V=T[B];for(let H in V)h(V[H].object),delete V[H];delete T[B]}delete n[v.id]}function L(v){for(let T in n){let B=n[T];if(B[v.id]===void 0)continue;let V=B[v.id];for(let H in V)h(V[H].object),delete V[H];delete B[v.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function I0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==yn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let P=L===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==qn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==En&&!P)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:D,maxSamples:C}}function L0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,_=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let D=0;D!==y;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function D0(i){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=fs:a===jo&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===jo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var va=class extends _a{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,Gh=[.125,.215,.35,.446,.526,.582],Ci=20,Lo=new va,Wh=new te,Do=null,Uo=0,No=0,Fo=!1,Ei=(1+Math.sqrt(5))/2,is=1/Ei,Xh=[new k(-Ei,is,0),new k(Ei,is,0),new k(-is,0,Ei),new k(is,0,Ei),new k(0,Ei,-is),new k(0,Ei,is),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Uo,No),this._renderer.xr.enabled=Fo,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:mr,format:yn,colorSpace:Ts,depthBuffer:!1},s=qh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=N0(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wh),h.toneMapping=hi,h.autoClear=!1;let d=new wn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new Yt(new Ke,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Wh),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Qr(s,S*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===fs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xh[(s-r-1)%Xh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],S=0;for(let L=0;L<Ci;++L){let P=L/x,M=Math.exp(-P*P/2);p.push(M),L===0?S+=M:L<m&&(S+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],D=3*_*(s>y-rs?s-y+rs:0),C=4*(this._cubeSize-_);Qr(e,D,C,3*_,2*_),l.setRenderTarget(e),l.render(u,Lo)}};function U0(i){let t=[],e=[],n=[],s=i,r=i-rs+1+Gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-rs?l=Gh[o-i+rs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let C=0;C<d;C++){let L=C%3*2/3-1,P=C>2?0:-1,M=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];S.set(M,x*g*C),y.set(f,m*g*C);let v=[C,C,C,C,C,C];_.set(v,p*g*C)}let D=new Ve;D.setAttribute("position",new an(S,x)),D.setAttribute("uv",new an(y,m)),D.setAttribute("faceIndex",new an(_,p)),t.push(D),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qh(i,t,e){let n=new Yn(i,t,e);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function N0(i,t,e){let n=new Float32Array(Ci),s=new k(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Yh(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Zh(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function F0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qo||l===jo,h=l===fs||l===ds;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xs(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xs(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function O0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let y=0,_=S.length;y<_;y+=3){let D=S[y+0],C=S[y+1],L=S[y+2];f.push(D,C,C,L,L,D)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let D=y+0,C=y+1,L=y+2;f.push(D,C,C,L,L,D)}}else return;let m=new(Fu(f)?xa:ga)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function k0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V0(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*D*4*u),L=new pa(C,_,D,u);L.type=En,L.needsUpdate=!0;let P=y*4;for(let v=0;v<u;v++){let T=m[v],B=p[v],V=S[v],H=_*D*4*v;for(let Q=0;Q<T.count;Q++){let Z=Q*P;d===!0&&(s.fromBufferAttribute(T,Q),C[H+Z+0]=s.x,C[H+Z+1]=s.y,C[H+Z+2]=s.z,C[H+Z+3]=0),g===!0&&(s.fromBufferAttribute(B,Q),C[H+Z+4]=s.x,C[H+Z+5]=s.y,C[H+Z+6]=s.z,C[H+Z+7]=0),x===!0&&(s.fromBufferAttribute(V,Q),C[H+Z+8]=s.x,C[H+Z+9]=s.y,C[H+Z+10]=s.z,C[H+Z+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Mt(_,D)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ma=class extends Ze{constructor(t,e,n,s,r,o,a,l,c,h=ls){if(h!==ls&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=Pi),n===void 0&&h===ms&&(n=ps),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zu=new Ze,$h=new Ma(1,1),Vu=new pa,Hu=new Pl,Gu=new ya,Jh=[],Kh=[],Qh=new Float32Array(16),jh=new Float32Array(9),tu=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=Kh[t];e===void 0&&(e=new Int32Array(t),Kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),Ce(e,n)}}function Z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Ce(e,n)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),Ce(e,n)}}function J0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=Nu,r=$h):r=zu,e.setTexture2D(t||r,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hu,s)}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gu,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function lg(i){switch(i){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return $0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return Q0;case 35669:case 35673:return j0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function fg(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gg(i,t){i.uniform1iv(this.addr,t)}function xg(i,t){i.uniform2iv(this.addr,t)}function _g(i,t){i.uniform3iv(this.addr,t)}function yg(i,t){i.uniform4iv(this.addr,t)}function vg(i,t){i.uniform1uiv(this.addr,t)}function Mg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function Tg(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zu,r[o])}function Eg(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hu,r[o])}function wg(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gu,r[o])}function Ag(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return vg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lg(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function eu(i,t){i.seq.push(t),i.map[t.id]=t}function Rg(i,t,e){let n=i.name,s=n.length;for(Oo.lastIndex=0;;){let r=Oo.exec(n),o=Oo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){eu(e,c===void 0?new Nl(a,i,t):new Fl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ol(a),eu(e,u)),e=u}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ig=37297,Pg=0;function Lg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var iu=new Kt;function Dg(i){ne._getMatrix(iu,ne.workingColorSpace,i);let t=`mat3( ${iu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function su(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lg(i.getShaderSource(t),o)}else return s}function Ug(i,t){let e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(i,t){let e;switch(t){case od:e="Linear";break;case ld:e="Reinhard";break;case cd:e="Cineon";break;case hd:e="ACESFilmic";break;case fd:e="AgX";break;case fc:e="Neutral";break;case ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jr=new k;function Fg(){ne.getLuminanceCoefficients(jr);let i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function Bg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Js(i){return i!==""}function ru(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(zg,Hg)}var Vg=new Map;function Hg(i,t){let e=Qt[t];if(e===void 0){let n=Vg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(Gg,Wg)}function Wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function Zg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Su:t="ENVMAP_BLENDING_MULTIPLY";break;case rd:t="ENVMAP_BLENDING_MIX";break;case ad:t="ENVMAP_BLENDING_ADD";break}return t}function $g(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Jg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Xg(e),c=qg(e),h=Yg(e),u=Zg(e),f=$g(e),d=Og(e),g=Bg(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Bl(o),o=ru(o,e),o=au(o,e),a=Bl(a),a=ru(a,e),a=au(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,_=S+p+a,D=nu(s,s.VERTEX_SHADER,y),C=nu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,D),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(T){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(C).trim(),Q=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,C);else{let lt=su(s,D,"vertex"),$=su(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+lt+`
`+$)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(Z=!1);Z&&(T.diagnostics={runnable:Q,programLog:B,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(D),s.deleteShader(C),P=new hs(s,x),M=kg(s,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Ig)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=C,this}var Kg=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zl(t),e.set(t,n)),n}},zl=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function Qg(i,t,e,n,s,r,o){let a=new ma,l=new kl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,T,B,V){let H=B.fog,Q=V.geometry,Z=M.isMeshStandardMaterial?B.environment:null,lt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Z),$=lt&&lt.mapping===Fa?lt.image.height:null,mt=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Et=bt!==void 0?bt.length:0,Ht=0;Q.morphAttributes.position!==void 0&&(Ht=1),Q.morphAttributes.normal!==void 0&&(Ht=2),Q.morphAttributes.color!==void 0&&(Ht=3);let Rt,J,pt,Dt;if(mt){let le=Sn[mt];Rt=le.vertexShader,J=le.fragmentShader}else Rt=M.vertexShader,J=M.fragmentShader,l.update(M),pt=l.getVertexShaderID(M),Dt=l.getFragmentShaderID(M);let xt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),zt=V.isInstancedMesh===!0,nt=V.isBatchedMesh===!0,Tt=!!M.map,N=!!M.matcap,G=!!lt,w=!!M.aoMap,ft=!!M.lightMap,rt=!!M.bumpMap,St=!!M.normalMap,ht=!!M.displacementMap,At=!!M.emissiveMap,wt=!!M.metalnessMap,I=!!M.roughnessMap,b=M.anisotropy>0,Y=M.clearcoat>0,at=M.dispersion>0,z=M.iridescence>0,U=M.sheen>0,ut=M.transmission>0,dt=b&&!!M.anisotropyMap,gt=Y&&!!M.clearcoatMap,Pt=Y&&!!M.clearcoatNormalMap,st=Y&&!!M.clearcoatRoughnessMap,R=z&&!!M.iridescenceMap,K=z&&!!M.iridescenceThicknessMap,F=U&&!!M.sheenColorMap,A=U&&!!M.sheenRoughnessMap,W=!!M.specularMap,ot=!!M.specularColorMap,et=!!M.specularIntensityMap,O=ut&&!!M.transmissionMap,_t=ut&&!!M.thicknessMap,it=!!M.gradientMap,ct=!!M.alphaMap,Lt=M.alphaTest>0,It=!!M.alphaHash,Wt=!!M.extensions,he=hi;M.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(he=i.toneMapping);let Se={shaderID:mt,shaderType:M.type,shaderName:M.name,vertexShader:Rt,fragmentShader:J,defines:M.defines,customVertexShaderID:pt,customFragmentShaderID:Dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:nt,batchingColor:nt&&V._colorsTexture!==null,instancing:zt,instancingColor:zt&&V.instanceColor!==null,instancingMorph:zt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ts,alphaToCoverage:!!M.alphaToCoverage,map:Tt,matcap:N,envMap:G,envMapMode:G&&lt.mapping,envMapCubeUVHeight:$,aoMap:w,lightMap:ft,bumpMap:rt,normalMap:St,displacementMap:f&&ht,emissiveMap:At,normalMapObjectSpace:St&&M.normalMapType===gd,normalMapTangentSpace:St&&M.normalMapType===Uu,metalnessMap:wt,roughnessMap:I,anisotropy:b,anisotropyMap:dt,clearcoat:Y,clearcoatMap:gt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:st,dispersion:at,iridescence:z,iridescenceMap:R,iridescenceThicknessMap:K,sheen:U,sheenColorMap:F,sheenRoughnessMap:A,specularMap:W,specularColorMap:ot,specularIntensityMap:et,transmission:ut,transmissionMap:O,thicknessMap:_t,gradientMap:it,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:ct,alphaTest:Lt,alphaHash:It,combine:M.combine,mapUv:Tt&&x(M.map.channel),aoMapUv:w&&x(M.aoMap.channel),lightMapUv:ft&&x(M.lightMap.channel),bumpMapUv:rt&&x(M.bumpMap.channel),normalMapUv:St&&x(M.normalMap.channel),displacementMapUv:ht&&x(M.displacementMap.channel),emissiveMapUv:At&&x(M.emissiveMap.channel),metalnessMapUv:wt&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:dt&&x(M.anisotropyMap.channel),clearcoatMapUv:gt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:R&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:K&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:F&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:A&&x(M.sheenRoughnessMap.channel),specularMapUv:W&&x(M.specularMap.channel),specularColorMapUv:ot&&x(M.specularColorMap.channel),specularIntensityMapUv:et&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:_t&&x(M.thicknessMap.channel),alphaMapUv:ct&&x(M.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(St||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Tt||ct),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Tt&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:At&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===sn,flipSided:M.side===ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Wt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&M.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)v.push(T),v.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(S(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=g[M.type],T;if(v){let B=Sn[v];T=Hd.clone(B.uniforms)}else T=M.uniforms;return T}function D(M,v){let T;for(let B=0,V=h.length;B<V;B++){let H=h[B];if(H.cacheKey===v){T=H,++T.usedTimes;break}}return T===void 0&&(T=new Jg(i,v,M,r),h.push(T)),T}function C(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function L(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:P}}function jg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||tx),n.length>1&&n.sort(f||cu),s.length>1&&s.sort(f||cu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new hu,i.set(n,[o])):s>=r.length?(o=new hu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new te};break;case"SpotLight":e={position:new k,direction:new k,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sx=0;function rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ax(i){let t=new nx,e=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new de,o=new de;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,y=0,_=0,D=0,C=0,L=0;c.sort(rx);for(let M=0,v=c.length;M<v;M++){let T=c[M],B=T.color,V=T.intensity,H=T.distance,Q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=B.r*V,u+=B.g*V,f+=B.b*V;else if(T.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(T.sh.coefficients[Z],V);L++}else if(T.isDirectionalLight){let Z=t.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let lt=T.shadow,$=e.get(T);$.shadowIntensity=lt.intensity,$.shadowBias=lt.bias,$.shadowNormalBias=lt.normalBias,$.shadowRadius=lt.radius,$.shadowMapSize=lt.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=T.shadow.matrix,S++}n.directional[d]=Z,d++}else if(T.isSpotLight){let Z=t.get(T);Z.position.setFromMatrixPosition(T.matrixWorld),Z.color.copy(B).multiplyScalar(V),Z.distance=H,Z.coneCos=Math.cos(T.angle),Z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Z.decay=T.decay,n.spot[x]=Z;let lt=T.shadow;if(T.map&&(n.spotLightMap[D]=T.map,D++,lt.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[x]=lt.matrix,T.castShadow){let $=e.get(T);$.shadowIntensity=lt.intensity,$.shadowBias=lt.bias,$.shadowNormalBias=lt.normalBias,$.shadowRadius=lt.radius,$.shadowMapSize=lt.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=Q,_++}x++}else if(T.isRectAreaLight){let Z=t.get(T);Z.color.copy(B).multiplyScalar(V),Z.halfWidth.set(T.width*.5,0,0),Z.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=Z,m++}else if(T.isPointLight){let Z=t.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),Z.distance=T.distance,Z.decay=T.decay,T.castShadow){let lt=T.shadow,$=e.get(T);$.shadowIntensity=lt.intensity,$.shadowBias=lt.bias,$.shadowNormalBias=lt.normalBias,$.shadowRadius=lt.radius,$.shadowMapSize=lt.mapSize,$.shadowCameraNear=lt.camera.near,$.shadowCameraFar=lt.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=Z,g++}else if(T.isHemisphereLight){let Z=t.get(T);Z.skyColor.copy(T.color).multiplyScalar(V),Z.groundColor.copy(T.groundColor).multiplyScalar(V),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==D||P.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=D,P.numLightProbes=L,n.version=sx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function uu(i){let t=new ax(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ox(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new uu(i),t.set(s,[a])):r>=o.length?(a=new uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vl=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`;function hx(i,t,e){let n=new ir,s=new Mt,r=new Mt,o=new fe,a=new Vl({depthPacking:md}),l=new Hl,c={},h=e.maxTextureSize,u={[ui]:ke,[ke]:ui,[sn]:sn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let p=this.type;this.render=function(C,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ci),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=p!==Hn&&this.type===Hn,H=p===Hn&&this.type!==Hn;for(let Q=0,Z=C.length;Q<Z;Q++){let lt=C[Q],$=lt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let mt=$.getFrameExtents();if(s.multiply(mt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,$.mapSize.y=r.y)),$.map===null||V===!0||H===!0){let Et=this.type!==Hn?{minFilter:rn,magFilter:rn}:{};$.map!==null&&$.map.dispose(),$.map=new Yn(s.x,s.y,Et),$.map.texture.name=lt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let bt=$.getViewportCount();for(let Et=0;Et<bt;Et++){let Ht=$.getViewport(Et);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),B.viewport(o),$.updateMatrices(lt,Et),n=$.getFrustum(),_(L,P,$.camera,lt,this.type)}$.isPointLightShadow!==!0&&this.type===Hn&&S($,P),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,T)};function S(C,L){let P=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,P,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,P,d,x,null)}function y(C,L,P,M){let v=null,T=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)v=T;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let B=v.uuid,V=L.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let Q=H[V];Q===void 0&&(Q=v.clone(),H[V]=Q,L.addEventListener("dispose",D)),v=Q}if(v.visible=L.visible,v.wireframe=L.wireframe,M===Hn?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=P}return v}function _(C,L,P,M,v){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Hn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let V=t.update(C),H=C.material;if(Array.isArray(H)){let Q=V.groups;for(let Z=0,lt=Q.length;Z<lt;Z++){let $=Q[Z],mt=H[$.materialIndex];if(mt&&mt.visible){let bt=y(C,mt,M,v);C.onBeforeShadow(i,C,L,P,V,bt,$),i.renderBufferDirect(P,null,V,bt,C,$),C.onAfterShadow(i,C,L,P,V,bt,$)}}}else if(H.visible){let Q=y(C,H,M,v);C.onBeforeShadow(i,C,L,P,V,Q,null),i.renderBufferDirect(P,null,V,Q,C,null),C.onAfterShadow(i,C,L,P,V,Q,null)}}let B=C.children;for(let V=0,H=B.length;V<H;V++)_(B[V],L,P,M,v)}function D(C){C.target.removeEventListener("dispose",D);for(let P in c){let M=c[P],v=C.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var ux={[Xo]:qo,[Yo]:Jo,[Zo]:Ko,[us]:$o,[qo]:Xo,[Jo]:Yo,[Ko]:Zo,[$o]:us};function fx(i,t){function e(){let O=!1,_t=new fe,it=null,ct=new fe(0,0,0,0);return{setMask:function(Lt){it!==Lt&&!O&&(i.colorMask(Lt,Lt,Lt,Lt),it=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,It,Wt,he,Se){Se===!0&&(Lt*=he,It*=he,Wt*=he),_t.set(Lt,It,Wt,he),ct.equals(_t)===!1&&(i.clearColor(Lt,It,Wt,he),ct.copy(_t))},reset:function(){O=!1,it=null,ct.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,it=null,ct=null,Lt=null;return{setReversed:function(It){if(_t!==It){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let he=Lt;Lt=null,this.setClear(he)}_t=It},getReversed:function(){return _t},setTest:function(It){It?xt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(It){it!==It&&!O&&(i.depthMask(It),it=It)},setFunc:function(It){if(_t&&(It=ux[It]),ct!==It){switch(It){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=It}},setLocked:function(It){O=It},setClear:function(It){Lt!==It&&(_t&&(It=1-It),i.clearDepth(It),Lt=It)},reset:function(){O=!1,it=null,ct=null,Lt=null,_t=!1}}}function s(){let O=!1,_t=null,it=null,ct=null,Lt=null,It=null,Wt=null,he=null,Se=null;return{setTest:function(le){O||(le?xt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(le){_t!==le&&!O&&(i.stencilMask(le),_t=le)},setFunc:function(le,pn,Nn){(it!==le||ct!==pn||Lt!==Nn)&&(i.stencilFunc(le,pn,Nn),it=le,ct=pn,Lt=Nn)},setOp:function(le,pn,Nn){(It!==le||Wt!==pn||he!==Nn)&&(i.stencilOp(le,pn,Nn),It=le,Wt=pn,he=Nn)},setLocked:function(le){O=le},setClear:function(le){Se!==le&&(i.clearStencil(le),Se=le)},reset:function(){O=!1,_t=null,it=null,ct=null,Lt=null,It=null,Wt=null,he=null,Se=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,D=null,C=null,L=new te(0,0,0),P=0,M=!1,v=null,T=null,B=null,V=null,H=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=lt>=1):$.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=lt>=2);let mt=null,bt={},Et=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Rt=new fe().fromArray(Et),J=new fe().fromArray(Ht);function pt(O,_t,it,ct){let Lt=new Uint8Array(4),It=i.createTexture();i.bindTexture(O,It),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(_t+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return It}let Dt={};Dt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(us),rt(!1),St(dh),xt(i.CULL_FACE),w(ci);function xt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Nt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function zt(O,_t){return u[O]!==_t?(i.bindFramebuffer(O,_t),u[O]=_t,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function nt(O,_t){let it=d,ct=!1;if(O){it=f.get(_t),it===void 0&&(it=[],f.set(_t,it));let Lt=O.textures;if(it.length!==Lt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Wt=Lt.length;It<Wt;It++)it[It]=i.COLOR_ATTACHMENT0+It;it.length=Lt.length,ct=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ct=!0);ct&&i.drawBuffers(it)}function Tt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let N={[wi]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};N[Wf]=i.MIN,N[Xf]=i.MAX;let G={[qf]:i.ZERO,[Yf]:i.ONE,[Zf]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[$f]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function w(O,_t,it,ct,Lt,It,Wt,he,Se,le){if(O===ci){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),O!==Vf){if(O!==m||le!==M){if((p!==wi||_!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,_=wi),le)switch(O){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,y=null,D=null,C=null,L.set(0,0,0),P=0,m=O,M=le}return}Lt=Lt||_t,It=It||it,Wt=Wt||ct,(_t!==p||Lt!==_)&&(i.blendEquationSeparate(N[_t],N[Lt]),p=_t,_=Lt),(it!==S||ct!==y||It!==D||Wt!==C)&&(i.blendFuncSeparate(G[it],G[ct],G[It],G[Wt]),S=it,y=ct,D=It,C=Wt),(he.equals(L)===!1||Se!==P)&&(i.blendColor(he.r,he.g,he.b,Se),L.copy(he),P=Se),m=O,M=!1}function ft(O,_t){O.side===sn?Nt(i.CULL_FACE):xt(i.CULL_FACE);let it=O.side===ke;_t&&(it=!it),rt(it),O.blending===os&&O.transparent===!1?w(ci):w(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ct=O.stencilWrite;a.setTest(ct),ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),At(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function St(O){O!==Bf?(xt(i.CULL_FACE),O!==T&&(O===dh?i.cullFace(i.BACK):O===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),T=O}function ht(O){O!==B&&(Z&&i.lineWidth(O),B=O)}function At(O,_t,it){O?(xt(i.POLYGON_OFFSET_FILL),(V!==_t||H!==it)&&(i.polygonOffset(_t,it),V=_t,H=it)):Nt(i.POLYGON_OFFSET_FILL)}function wt(O){O?xt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+Q-1),mt!==O&&(i.activeTexture(O),mt=O)}function b(O,_t,it){it===void 0&&(mt===null?it=i.TEXTURE0+Q-1:it=mt);let ct=bt[it];ct===void 0&&(ct={type:void 0,texture:void 0},bt[it]=ct),(ct.type!==O||ct.texture!==_t)&&(mt!==it&&(i.activeTexture(it),mt=it),i.bindTexture(O,_t||Dt[O]),ct.type=O,ct.texture=_t)}function Y(){let O=bt[mt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function U(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function F(O){Rt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Rt.copy(O))}function A(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function W(O,_t){let it=c.get(_t);it===void 0&&(it=new WeakMap,c.set(_t,it));let ct=it.get(O);ct===void 0&&(ct=i.getUniformBlockIndex(_t,O.name),it.set(O,ct))}function ot(O,_t){let ct=c.get(_t).get(O);l.get(_t)!==ct&&(i.uniformBlockBinding(_t,ct,O.__bindingPointIndex),l.set(_t,ct))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,bt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,D=null,C=null,L=new te(0,0,0),P=0,M=!1,v=null,T=null,B=null,V=null,H=null,Rt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Nt,bindFramebuffer:zt,drawBuffers:nt,useProgram:Tt,setBlending:w,setMaterial:ft,setFlipSided:rt,setCullFace:St,setLineWidth:ht,setPolygonOffset:At,setScissorTest:wt,activeTexture:I,bindTexture:b,unbindTexture:Y,compressedTexImage2D:at,compressedTexImage3D:z,texImage2D:R,texImage3D:K,updateUBOMapping:W,uniformBlockBinding:ot,texStorage2D:Pt,texStorage3D:st,texSubImage2D:U,texSubImage3D:ut,compressedTexSubImage2D:dt,compressedTexSubImage3D:gt,scissor:F,viewport:A,reset:et}}function fu(i,t,e,n){let s=dx(n);switch(e){case Cu:return i*t;case Iu:return i*t;case Pu:return i*t*2;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case Lu:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case bl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Du:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dx(i){switch(i){case qn:case Eu:return{byteLength:1,components:1};case nr:case wu:case mr:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Pi:case dc:case En:return{byteLength:4,components:1};case Au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function px(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):fa("canvas")}function x(I,b,Y){let at=1,z=wt(I);if((z.width>Y||z.height>Y)&&(at=Y/Math.max(z.width,z.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let U=Math.floor(at*z.width),ut=Math.floor(at*z.height);u===void 0&&(u=g(U,ut));let dt=b?g(U,ut):u;return dt.width=U,dt.height=ut,dt.getContext("2d").drawImage(I,0,0,U,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+U+"x"+ut+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,Y,at,z=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let U=b;if(b===i.RED&&(Y===i.FLOAT&&(U=i.R32F),Y===i.HALF_FLOAT&&(U=i.R16F),Y===i.UNSIGNED_BYTE&&(U=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(U=i.R8UI),Y===i.UNSIGNED_SHORT&&(U=i.R16UI),Y===i.UNSIGNED_INT&&(U=i.R32UI),Y===i.BYTE&&(U=i.R8I),Y===i.SHORT&&(U=i.R16I),Y===i.INT&&(U=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(U=i.RG32F),Y===i.HALF_FLOAT&&(U=i.RG16F),Y===i.UNSIGNED_BYTE&&(U=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(U=i.RG8UI),Y===i.UNSIGNED_SHORT&&(U=i.RG16UI),Y===i.UNSIGNED_INT&&(U=i.RG32UI),Y===i.BYTE&&(U=i.RG8I),Y===i.SHORT&&(U=i.RG16I),Y===i.INT&&(U=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(U=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(U=i.RGB16UI),Y===i.UNSIGNED_INT&&(U=i.RGB32UI),Y===i.BYTE&&(U=i.RGB8I),Y===i.SHORT&&(U=i.RGB16I),Y===i.INT&&(U=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),Y===i.UNSIGNED_INT&&(U=i.RGBA32UI),Y===i.BYTE&&(U=i.RGBA8I),Y===i.SHORT&&(U=i.RGBA16I),Y===i.INT&&(U=i.RGBA32I)),b===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),b===i.RGBA){let ut=z?Oa:ne.getTransfer(at);Y===i.FLOAT&&(U=i.RGBA32F),Y===i.HALF_FLOAT&&(U=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(U=ut===ue?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function _(I,b){let Y;return I?b===null||b===Pi||b===ps?Y=i.DEPTH24_STENCIL8:b===En?Y=i.DEPTH32F_STENCIL8:b===nr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===ps?Y=i.DEPTH_COMPONENT24:b===En?Y=i.DEPTH_COMPONENT32F:b===nr&&(Y=i.DEPTH_COMPONENT16),Y}function D(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Tn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function C(I){let b=I.target;b.removeEventListener("dispose",C),P(b),b.isVideoTexture&&h.delete(b)}function L(I){let b=I.target;b.removeEventListener("dispose",L),v(b)}function P(I){let b=n.get(I);if(b.__webglInit===void 0)return;let Y=I.source,at=f.get(Y);if(at){let z=at[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&M(I),Object.keys(at).length===0&&f.delete(Y)}n.remove(I)}function M(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let Y=I.source,at=f.get(Y);delete at[b.__cacheKey],o.memory.textures--}function v(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let z=0;z<b.__webglFramebuffer[at].length;z++)i.deleteFramebuffer(b.__webglFramebuffer[at][z]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=I.textures;for(let at=0,z=Y.length;at<z;at++){let U=n.get(Y[at]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(Y[at])}n.remove(I)}let T=0;function B(){T=0}function V(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function H(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Q(I,b){let Y=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Y,I,b);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function Z(I,b){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){J(Y,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function lt(I,b){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){J(Y,I,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function $(I,b){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){pt(Y,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}let mt={[er]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},bt={[rn]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Et={[xd]:i.NEVER,[Sd]:i.ALWAYS,[_d]:i.LESS,[Nu]:i.LEQUAL,[yd]:i.EQUAL,[bd]:i.GEQUAL,[vd]:i.GREATER,[Md]:i.NOTEQUAL};function Ht(I,b){if(b.type===En&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Tn||b.magFilter===oo||b.magFilter===Dr||b.magFilter===Ii||b.minFilter===Tn||b.minFilter===oo||b.minFilter===Dr||b.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,mt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,mt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,mt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,bt[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Dr&&b.minFilter!==Ii||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Rt(I,b){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",C));let at=b.source,z=f.get(at);z===void 0&&(z={},f.set(at,z));let U=H(b);if(U!==I.__cacheKey){z[U]===void 0&&(z[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),z[U].usedTimes++;let ut=z[I.__cacheKey];ut!==void 0&&(z[I.__cacheKey].usedTimes--,ut.usedTimes===0&&M(b)),I.__cacheKey=U,I.__webglTexture=z[U].texture}return Y}function J(I,b,Y){let at=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=i.TEXTURE_3D);let z=Rt(I,b),U=b.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+Y);let ut=n.get(U);if(U.version!==ut.__version||z===!0){e.activeTexture(i.TEXTURE0+Y);let dt=ne.getPrimaries(ne.workingColorSpace),gt=b.colorSpace===li?null:ne.getPrimaries(b.colorSpace),Pt=b.colorSpace===li||dt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let st=x(b.image,!1,s.maxTextureSize);st=At(b,st);let R=r.convert(b.format,b.colorSpace),K=r.convert(b.type),F=y(b.internalFormat,R,K,b.colorSpace,b.isVideoTexture);Ht(at,b);let A,W=b.mipmaps,ot=b.isVideoTexture!==!0,et=ut.__version===void 0||z===!0,O=U.dataReady,_t=D(b,st);if(b.isDepthTexture)F=_(b.format===ms,b.type),et&&(ot?e.texStorage2D(i.TEXTURE_2D,1,F,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,F,st.width,st.height,0,R,K,null));else if(b.isDataTexture)if(W.length>0){ot&&et&&e.texStorage2D(i.TEXTURE_2D,_t,F,W[0].width,W[0].height);for(let it=0,ct=W.length;it<ct;it++)A=W[it],ot?O&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,A.width,A.height,R,K,A.data):e.texImage2D(i.TEXTURE_2D,it,F,A.width,A.height,0,R,K,A.data);b.generateMipmaps=!1}else ot?(et&&e.texStorage2D(i.TEXTURE_2D,_t,F,st.width,st.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,R,K,st.data)):e.texImage2D(i.TEXTURE_2D,0,F,st.width,st.height,0,R,K,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,F,W[0].width,W[0].height,st.depth);for(let it=0,ct=W.length;it<ct;it++)if(A=W[it],b.format!==yn)if(R!==null)if(ot){if(O)if(b.layerUpdates.size>0){let Lt=fu(A.width,A.height,b.format,b.type);for(let It of b.layerUpdates){let Wt=A.data.subarray(It*Lt/A.data.BYTES_PER_ELEMENT,(It+1)*Lt/A.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,It,A.width,A.height,1,R,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,A.width,A.height,st.depth,R,A.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,F,A.width,A.height,st.depth,0,A.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,A.width,A.height,st.depth,R,K,A.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,F,A.width,A.height,st.depth,0,R,K,A.data)}else{ot&&et&&e.texStorage2D(i.TEXTURE_2D,_t,F,W[0].width,W[0].height);for(let it=0,ct=W.length;it<ct;it++)A=W[it],b.format!==yn?R!==null?ot?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,A.width,A.height,R,A.data):e.compressedTexImage2D(i.TEXTURE_2D,it,F,A.width,A.height,0,A.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?O&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,A.width,A.height,R,K,A.data):e.texImage2D(i.TEXTURE_2D,it,F,A.width,A.height,0,R,K,A.data)}else if(b.isDataArrayTexture)if(ot){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,F,st.width,st.height,st.depth),O)if(b.layerUpdates.size>0){let it=fu(st.width,st.height,b.format,b.type);for(let ct of b.layerUpdates){let Lt=st.data.subarray(ct*it/st.data.BYTES_PER_ELEMENT,(ct+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,st.width,st.height,1,R,K,Lt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,R,K,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,st.width,st.height,st.depth,0,R,K,st.data);else if(b.isData3DTexture)ot?(et&&e.texStorage3D(i.TEXTURE_3D,_t,F,st.width,st.height,st.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,R,K,st.data)):e.texImage3D(i.TEXTURE_3D,0,F,st.width,st.height,st.depth,0,R,K,st.data);else if(b.isFramebufferTexture){if(et)if(ot)e.texStorage2D(i.TEXTURE_2D,_t,F,st.width,st.height);else{let it=st.width,ct=st.height;for(let Lt=0;Lt<_t;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,F,it,ct,0,R,K,null),it>>=1,ct>>=1}}else if(W.length>0){if(ot&&et){let it=wt(W[0]);e.texStorage2D(i.TEXTURE_2D,_t,F,it.width,it.height)}for(let it=0,ct=W.length;it<ct;it++)A=W[it],ot?O&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,R,K,A):e.texImage2D(i.TEXTURE_2D,it,F,R,K,A);b.generateMipmaps=!1}else if(ot){if(et){let it=wt(st);e.texStorage2D(i.TEXTURE_2D,_t,F,it.width,it.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,R,K,st)}else e.texImage2D(i.TEXTURE_2D,0,F,R,K,st);m(b)&&p(at),ut.__version=U.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function pt(I,b,Y){if(b.image.length!==6)return;let at=Rt(I,b),z=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let U=n.get(z);if(z.version!==U.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);let ut=ne.getPrimaries(ne.workingColorSpace),dt=b.colorSpace===li?null:ne.getPrimaries(b.colorSpace),gt=b.colorSpace===li||ut===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,st=b.image[0]&&b.image[0].isDataTexture,R=[];for(let ct=0;ct<6;ct++)!Pt&&!st?R[ct]=x(b.image[ct],!0,s.maxCubemapSize):R[ct]=st?b.image[ct].image:b.image[ct],R[ct]=At(b,R[ct]);let K=R[0],F=r.convert(b.format,b.colorSpace),A=r.convert(b.type),W=y(b.internalFormat,F,A,b.colorSpace),ot=b.isVideoTexture!==!0,et=U.__version===void 0||at===!0,O=z.dataReady,_t=D(b,K);Ht(i.TEXTURE_CUBE_MAP,b);let it;if(Pt){ot&&et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,W,K.width,K.height);for(let ct=0;ct<6;ct++){it=R[ct].mipmaps;for(let Lt=0;Lt<it.length;Lt++){let It=it[Lt];b.format!==yn?F!==null?ot?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,It.width,It.height,F,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,W,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,It.width,It.height,F,A,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,W,It.width,It.height,0,F,A,It.data)}}}else{if(it=b.mipmaps,ot&&et){it.length>0&&_t++;let ct=wt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,W,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(st){ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,R[ct].width,R[ct].height,F,A,R[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,W,R[ct].width,R[ct].height,0,F,A,R[ct].data);for(let Lt=0;Lt<it.length;Lt++){let Wt=it[Lt].image[ct].image;ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,Wt.width,Wt.height,F,A,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,W,Wt.width,Wt.height,0,F,A,Wt.data)}}else{ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,F,A,R[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,W,F,A,R[ct]);for(let Lt=0;Lt<it.length;Lt++){let It=it[Lt];ot?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,F,A,It.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,W,F,A,It.image[ct])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),U.__version=z.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Dt(I,b,Y,at,z,U){let ut=r.convert(Y.format,Y.colorSpace),dt=r.convert(Y.type),gt=y(Y.internalFormat,ut,dt,Y.colorSpace),Pt=n.get(b),st=n.get(Y);if(st.__renderTarget=b,!Pt.__hasExternalTextures){let R=Math.max(1,b.width>>U),K=Math.max(1,b.height>>U);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,U,gt,R,K,b.depth,0,ut,dt,null):e.texImage2D(z,U,gt,R,K,0,ut,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,z,st.__webglTexture,0,rt(b)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,z,st.__webglTexture,U),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(I,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let at=b.depthTexture,z=at&&at.isDepthTexture?at.type:null,U=_(b.stencilBuffer,z),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=rt(b);St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,U,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,U,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,U,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,I)}else{let at=b.textures;for(let z=0;z<at.length;z++){let U=at[z],ut=r.convert(U.format,U.colorSpace),dt=r.convert(U.type),gt=y(U.internalFormat,ut,dt,U.colorSpace),Pt=rt(b);Y&&St(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,gt,b.width,b.height):St(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(b.depthTexture);at.__renderTarget=b,(!at.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);let z=at.__webglTexture,U=rt(b);if(b.depthTexture.format===ls)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(b.depthTexture.format===ms)St(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function zt(I){let b=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",z)};at.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=at}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Nt(b.__webglFramebuffer,I)}else if(Y){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[at],I,!1);else{let z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=b.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,U)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(I,b,Y){let at=n.get(I);b!==void 0&&Dt(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&zt(I)}function Tt(I){let b=I.texture,Y=n.get(I),at=n.get(b);I.addEventListener("dispose",L);let z=I.textures,U=I.isWebGLCubeRenderTarget===!0,ut=z.length>1;if(ut||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=b.version,o.memory.textures++),U){Y.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[dt]=[];for(let gt=0;gt<b.mipmaps.length;gt++)Y.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else Y.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)Y.__webglFramebuffer[dt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ut)for(let dt=0,gt=z.length;dt<gt;dt++){let Pt=n.get(z[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let dt=0;dt<z.length;dt++){let gt=z[dt];Y.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[dt]);let Pt=r.convert(gt.format,gt.colorSpace),st=r.convert(gt.type),R=y(gt.internalFormat,Pt,st,gt.colorSpace,I.isXRRenderTarget===!0),K=rt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,R,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Dt(Y.__webglFramebuffer[dt][gt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else Dt(Y.__webglFramebuffer[dt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let dt=0,gt=z.length;dt<gt;dt++){let Pt=z[dt],st=n.get(Pt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Ht(i.TEXTURE_2D,Pt),Dt(Y.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Pt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,at.__webglTexture),Ht(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)Dt(Y.__webglFramebuffer[gt],I,b,i.COLOR_ATTACHMENT0,dt,gt);else Dt(Y.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,dt,0);m(b)&&p(dt),e.unbindTexture()}I.depthBuffer&&zt(I)}function N(I){let b=I.textures;for(let Y=0,at=b.length;Y<at;Y++){let z=b[Y];if(m(z)){let U=S(I),ut=n.get(z).__webglTexture;e.bindTexture(U,ut),p(U),e.unbindTexture()}}}let G=[],w=[];function ft(I){if(I.samples>0){if(St(I)===!1){let b=I.textures,Y=I.width,at=I.height,z=i.COLOR_BUFFER_BIT,U=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(I),dt=b.length>1;if(dt)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Pt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,z,i.NEAREST),l===!0&&(G.length=0,w.length=0,G.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(G.push(U),w.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Pt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(I){return Math.min(s.maxSamples,I.samples)}function St(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function At(I,b){let Y=I.colorSpace,at=I.format,z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ts&&Y!==li&&(ne.getTransfer(Y)===ue?(at!==yn||z!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=Z,this.setTexture3D=lt,this.setTextureCube=$,this.rebindTextures=nt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=St}function mx(i,t){function e(n,s=li){let r,o=ne.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.BYTE;if(n===wu)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===mr)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Ru)return i.RGB;if(n===yn)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Pu)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Lu)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===bl||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===Tl||n===El||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pe=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new Wl,m=e.getContextAttributes(),p=null,S=null,y=[],_=[],D=new Mt,C=null,L=new Be;L.viewport=new fe;let P=new Be;P.viewport=new fe;let M=[L,P],v=new Gl,T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=y[J];return pt===void 0&&(pt=new Ks,y[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=y[J];return pt===void 0&&(pt=new Ks,y[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=y[J];return pt===void 0&&(pt=new Ks,y[J]=pt),pt.getHandSpace()};function V(J){let pt=_.indexOf(J.inputSource);if(pt===-1)return;let Dt=y[pt];Dt!==void 0&&(Dt.update(J.inputSource,J.frame,c||o),Dt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<y.length;J++){let pt=_[J];pt!==null&&(_[J]=null,y[J].disconnect(pt))}T=null,B=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Yn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,Dt=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?ms:ls,Dt=m.stencil?ps:Pi);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Yn(f.textureWidth,f.textureHeight,{format:yn,type:qn,depthTexture:new Ma(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(J){for(let pt=0;pt<J.removed.length;pt++){let Dt=J.removed[pt],xt=_.indexOf(Dt);xt>=0&&(_[xt]=null,y[xt].disconnect(Dt))}for(let pt=0;pt<J.added.length;pt++){let Dt=J.added[pt],xt=_.indexOf(Dt);if(xt===-1){for(let zt=0;zt<y.length;zt++)if(zt>=_.length){_.push(Dt),xt=zt;break}else if(_[zt]===null){_[zt]=Dt,xt=zt;break}if(xt===-1)break}let Nt=y[xt];Nt&&Nt.connect(Dt)}}let Z=new k,lt=new k;function $(J,pt,Dt){Z.setFromMatrixPosition(pt.matrixWorld),lt.setFromMatrixPosition(Dt.matrixWorld);let xt=Z.distanceTo(lt),Nt=pt.projectionMatrix.elements,zt=Dt.projectionMatrix.elements,nt=Nt[14]/(Nt[10]-1),Tt=Nt[14]/(Nt[10]+1),N=(Nt[9]+1)/Nt[5],G=(Nt[9]-1)/Nt[5],w=(Nt[8]-1)/Nt[0],ft=(zt[8]+1)/zt[0],rt=nt*w,St=nt*ft,ht=xt/(-w+ft),At=ht*-w;if(pt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(At),J.translateZ(ht),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Nt[10]===-1)J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let wt=nt+ht,I=Tt+ht,b=rt-At,Y=St+(xt-At),at=N*Tt/I*wt,z=G*Tt/I*wt;J.projectionMatrix.makePerspective(b,Y,at,z,wt,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function mt(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,Dt=J.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),v.near=P.near=L.near=pt,v.far=P.far=L.far=Dt,(T!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,B=v.far),L.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,v.layers.mask=L.layers.mask|P.layers.mask;let xt=J.parent,Nt=v.cameras;mt(v,xt);for(let zt=0;zt<Nt.length;zt++)mt(Nt[zt],xt);Nt.length===2?$(v,L,P):v.projectionMatrix.copy(L.projectionMatrix),bt(J,v,xt)};function bt(J,pt,Dt){Dt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(Dt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Cl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Et=null;function Ht(J,pt){if(h=pt.getViewerPose(c||o),g=pt,h!==null){let Dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let xt=!1;Dt.length!==v.cameras.length&&(v.cameras.length=0,xt=!0);for(let zt=0;zt<Dt.length;zt++){let nt=Dt[zt],Tt=null;if(d!==null)Tt=d.getViewport(nt);else{let G=u.getViewSubImage(f,nt);Tt=G.viewport,zt===0&&(t.setRenderTargetTextures(S,G.colorTexture,f.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(S))}let N=M[zt];N===void 0&&(N=new Be,N.layers.enable(zt),N.viewport=new fe,M[zt]=N),N.matrix.fromArray(nt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(nt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),zt===0&&(v.matrix.copy(N.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),xt===!0&&v.cameras.push(N)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let zt=u.getDepthInformation(Dt[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,s.renderState)}}for(let Dt=0;Dt<y.length;Dt++){let xt=_[Dt],Nt=y[Dt];xt!==null&&Nt!==void 0&&Nt.update(xt,pt,c||o)}Et&&Et(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Rt=new ku;Rt.setAnimationLoop(Ht),this.setAnimationLoop=function(J){Et=J},this.dispose=function(){}}},Ti=new Je,yx=new de;function vx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,Ti.copy(_),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Ti)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let D=y.program;n.updateUBOMapping(S,D);let C=t.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function h(S){let y=u();S.__bindingPointIndex=y;let _=i.createBuffer(),D=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=s[S.id],_=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,L=_.length;C<L;C++){let P=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,v=P.length;M<v;M++){let T=P[M];if(d(T,C,M,D)===!0){let B=T.__offset,V=Array.isArray(T.value)?T.value:[T.value],H=0;for(let Q=0;Q<V.length;Q++){let Z=V[Q],lt=x(Z);typeof Z=="number"||typeof Z=="boolean"?(T.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,B+H,T.__data)):Z.isMatrix3?(T.__data[0]=Z.elements[0],T.__data[1]=Z.elements[1],T.__data[2]=Z.elements[2],T.__data[3]=0,T.__data[4]=Z.elements[3],T.__data[5]=Z.elements[4],T.__data[6]=Z.elements[5],T.__data[7]=0,T.__data[8]=Z.elements[6],T.__data[9]=Z.elements[7],T.__data[10]=Z.elements[8],T.__data[11]=0):(Z.toArray(T.__data,H),H+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,_,D){let C=S.value,L=y+"_"+_;if(D[L]===void 0)return typeof C=="number"||typeof C=="boolean"?D[L]=C:D[L]=C.clone(),!0;{let P=D[L];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return D[L]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(S){let y=S.uniforms,_=0,D=16;for(let L=0,P=y.length;L<P;L++){let M=Array.isArray(y[L])?y[L]:[y[L]];for(let v=0,T=M.length;v<T;v++){let B=M[v],V=Array.isArray(B.value)?B.value:[B.value];for(let H=0,Q=V.length;H<Q;H++){let Z=V[H],lt=x(Z),$=_%D,mt=$%lt.boundary,bt=$+mt;_+=mt,bt!==0&&D-bt<lt.storage&&(_+=D-bt),B.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=lt.storage}}}let C=_%D;return C>0&&(_+=D-C),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ba=class{constructor(t={}){let{canvas:e=Ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=hi,this.toneMappingExposure=1;let _=this,D=!1,C=0,L=0,P=null,M=-1,v=null,T=new fe,B=new fe,V=null,H=new te(0),Q=0,Z=e.width,lt=e.height,$=1,mt=null,bt=null,Et=new fe(0,0,Z,lt),Ht=new fe(0,0,Z,lt),Rt=!1,J=new ir,pt=!1,Dt=!1,xt=new de,Nt=new de,zt=new k,nt=new fe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function G(){return P===null?$:1}let w=n;function ft(E,X){return e.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",It,!1),w===null){let X="webgl2";if(w=ft(X,E),w===null)throw ft(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,St,ht,At,wt,I,b,Y,at,z,U,ut,dt,gt,Pt,st,R,K,F,A,W,ot,et,O;function _t(){rt=new O0(w),rt.init(),ot=new mx(w,rt),St=new P0(w,rt,t,ot),ht=new fx(w,rt),St.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),At=new z0(w),wt=new jg,I=new px(w,rt,ht,wt,St,ot,At),b=new D0(_),Y=new F0(_),at=new Yd(w),et=new R0(w,at),z=new B0(w,at,At,et),U=new H0(w,z,at,At),F=new V0(w,St,I),st=new L0(wt),ut=new Qg(_,b,Y,rt,St,et,st),dt=new vx(_,wt),gt=new ex,Pt=new ox(rt),K=new C0(_,b,Y,ht,U,d,l),R=new hx(_,U,St),O=new Mx(w,At,St,ht),A=new I0(w,rt,At),W=new k0(w,rt,At),At.programs=ut.programs,_.capabilities=St,_.extensions=rt,_.properties=wt,_.renderLists=gt,_.shadowMap=R,_.state=ht,_.info=At}_t();let it=new Xl(_,w);this.xr=it,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(Z,lt,!1))},this.getSize=function(E){return E.set(Z,lt)},this.setSize=function(E,X,j=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,lt=X,e.width=Math.floor(E*$),e.height=Math.floor(X*$),j===!0&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(Z*$,lt*$).floor()},this.setDrawingBufferSize=function(E,X,j){Z=E,lt=X,$=j,e.width=Math.floor(E*j),e.height=Math.floor(X*j),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,X,j,tt){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,X,j,tt),ht.viewport(T.copy(Et).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,X,j,tt){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,X,j,tt),ht.scissor(B.copy(Ht).multiplyScalar($).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(E){ht.setScissorTest(Rt=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor.apply(K,arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha.apply(K,arguments)},this.clear=function(E=!0,X=!0,j=!0){let tt=0;if(E){let q=!1;if(P!==null){let vt=P.texture.format;q=vt===yc||vt===_c||vt===xc}if(q){let vt=P.texture.type,Ut=vt===qn||vt===Pi||vt===nr||vt===ps||vt===pc||vt===mc,Ft=K.getClearColor(),Ot=K.getClearAlpha(),qt=Ft.r,Jt=Ft.g,Bt=Ft.b;Ut?(g[0]=qt,g[1]=Jt,g[2]=Bt,g[3]=Ot,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=qt,x[1]=Jt,x[2]=Bt,x[3]=Ot,w.clearBufferiv(w.COLOR,0,x))}else tt|=w.COLOR_BUFFER_BIT}X&&(tt|=w.DEPTH_BUFFER_BIT),j&&(tt|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),gt.dispose(),Pt.dispose(),wt.dispose(),b.dispose(),Y.dispose(),U.dispose(),et.dispose(),O.dispose(),ut.dispose(),it.dispose(),it.removeEventListener("sessionstart",rh),it.removeEventListener("sessionend",ah),_i.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let E=At.autoReset,X=R.enabled,j=R.autoUpdate,tt=R.needsUpdate,q=R.type;_t(),At.autoReset=E,R.enabled=X,R.autoUpdate=j,R.needsUpdate=tt,R.type=q}function It(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let X=E.target;X.removeEventListener("dispose",Wt),he(X)}function he(E){Se(E),wt.remove(E)}function Se(E){let X=wt.get(E).programs;X!==void 0&&(X.forEach(function(j){ut.releaseProgram(j)}),E.isShaderMaterial&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,j,tt,q,vt){X===null&&(X=Tt);let Ut=q.isMesh&&q.matrixWorld.determinant()<0,Ft=Nf(E,X,j,tt,q);ht.setMaterial(tt,Ut);let Ot=j.index,qt=1;if(tt.wireframe===!0){if(Ot=z.getWireframeAttribute(j),Ot===void 0)return;qt=2}let Jt=j.drawRange,Bt=j.attributes.position,ie=Jt.start*qt,me=(Jt.start+Jt.count)*qt;vt!==null&&(ie=Math.max(ie,vt.start*qt),me=Math.min(me,(vt.start+vt.count)*qt)),Ot!==null?(ie=Math.max(ie,0),me=Math.min(me,Ot.count)):Bt!=null&&(ie=Math.max(ie,0),me=Math.min(me,Bt.count));let ge=me-ie;if(ge<0||ge===1/0)return;et.setup(q,tt,Ft,j,Ot);let Xe,ae=A;if(Ot!==null&&(Xe=at.get(Ot),ae=W,ae.setIndex(Xe)),q.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*G()),ae.setMode(w.LINES)):ae.setMode(w.TRIANGLES);else if(q.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),ht.setLineWidth(Vt*G()),q.isLineSegments?ae.setMode(w.LINES):q.isLineLoop?ae.setMode(w.LINE_LOOP):ae.setMode(w.LINE_STRIP)}else q.isPoints?ae.setMode(w.POINTS):q.isSprite&&ae.setMode(w.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ae.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ae.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Vt=q._multiDrawStarts,Fn=q._multiDrawCounts,oe=q._multiDrawCount,mn=Ot?at.get(Ot).bytesPerElement:1,Gi=wt.get(tt).currentProgram.getUniforms();for(let tn=0;tn<oe;tn++)Gi.setValue(w,"_gl_DrawID",tn),ae.render(Vt[tn]/mn,Fn[tn])}else if(q.isInstancedMesh)ae.renderInstances(ie,ge,q.count);else if(j.isInstancedBufferGeometry){let Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fn=Math.min(j.instanceCount,Vt);ae.renderInstances(ie,ge,Fn)}else ae.render(ie,ge)};function le(E,X,j){E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,Lr(E,X,j),E.side=ui,E.needsUpdate=!0,Lr(E,X,j),E.side=sn):Lr(E,X,j)}this.compile=function(E,X,j=null){j===null&&(j=E),p=Pt.get(j),p.init(X),y.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),E!==j&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let tt=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ut=0;Ut<vt.length;Ut++){let Ft=vt[Ut];le(Ft,j,q),tt.add(Ft)}else le(vt,j,q),tt.add(vt)}),y.pop(),p=null,tt},this.compileAsync=function(E,X,j=null){let tt=this.compile(E,X,j);return new Promise(q=>{function vt(){if(tt.forEach(function(Ut){wt.get(Ut).currentProgram.isReady()&&tt.delete(Ut)}),tt.size===0){q(E);return}setTimeout(vt,10)}rt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let pn=null;function Nn(E){pn&&pn(E)}function rh(){_i.stop()}function ah(){_i.start()}let _i=new ku;_i.setAnimationLoop(Nn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){pn=E,it.setAnimationLoop(E),E===null?_i.stop():_i.start()},it.addEventListener("sessionstart",rh),it.addEventListener("sessionend",ah),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(X),X=it.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,X,P),p=Pt.get(E,y.length),p.init(X),y.push(p),Nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(Nt),Dt=this.localClippingEnabled,pt=st.init(this.clippingPlanes,Dt),m=gt.get(E,S.length),m.init(),S.push(m),it.enabled===!0&&it.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&ao(vt,X,-1/0,_.sortObjects)}ao(E,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(mt,bt),N=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,N&&K.addToRenderList(m,E),this.info.render.frame++,pt===!0&&st.beginShadows();let j=p.state.shadowsArray;R.render(j,E,X),pt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let vt=X.cameras;if(q.length>0)for(let Ut=0,Ft=vt.length;Ut<Ft;Ut++){let Ot=vt[Ut];lh(tt,q,E,Ot)}N&&K.render(E);for(let Ut=0,Ft=vt.length;Ut<Ft;Ut++){let Ot=vt[Ut];oh(m,E,Ot,Ot.viewport)}}else q.length>0&&lh(tt,q,E,X),N&&K.render(E),oh(m,E,X);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,X),et.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],pt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ao(E,X,j,tt){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){tt&&nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Nt);let Ut=U.update(E),Ft=E.material;Ft.visible&&m.push(E,Ut,Ft,j,nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let Ut=U.update(E),Ft=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),nt.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),nt.copy(Ut.boundingSphere.center)),nt.applyMatrix4(E.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ft)){let Ot=Ut.groups;for(let qt=0,Jt=Ot.length;qt<Jt;qt++){let Bt=Ot[qt],ie=Ft[Bt.materialIndex];ie&&ie.visible&&m.push(E,Ut,ie,j,nt.z,Bt)}}else Ft.visible&&m.push(E,Ut,Ft,j,nt.z,null)}}let vt=E.children;for(let Ut=0,Ft=vt.length;Ut<Ft;Ut++)ao(vt[Ut],X,j,tt)}function oh(E,X,j,tt){let q=E.opaque,vt=E.transmissive,Ut=E.transparent;p.setupLightsView(j),pt===!0&&st.setGlobalState(_.clippingPlanes,j),tt&&ht.viewport(T.copy(tt)),q.length>0&&Pr(q,X,j),vt.length>0&&Pr(vt,X,j),Ut.length>0&&Pr(Ut,X,j),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function lh(E,X,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Yn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?mr:qn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let vt=p.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||T;vt.setSize(Ut.z,Ut.w);let Ft=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(H),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),N&&K.render(j);let Ot=_.toneMapping;_.toneMapping=hi;let qt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),pt===!0&&st.setGlobalState(_.clippingPlanes,tt),Pr(E,j,tt),I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Bt=0,ie=X.length;Bt<ie;Bt++){let me=X[Bt],ge=me.object,Xe=me.geometry,ae=me.material,Vt=me.group;if(ae.side===sn&&ge.layers.test(tt.layers)){let Fn=ae.side;ae.side=ke,ae.needsUpdate=!0,ch(ge,j,tt,Xe,ae,Vt),ae.side=Fn,ae.needsUpdate=!0,Jt=!0}}Jt===!0&&(I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt))}_.setRenderTarget(Ft),_.setClearColor(H,Q),qt!==void 0&&(tt.viewport=qt),_.toneMapping=Ot}function Pr(E,X,j){let tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,vt=E.length;q<vt;q++){let Ut=E[q],Ft=Ut.object,Ot=Ut.geometry,qt=tt===null?Ut.material:tt,Jt=Ut.group;Ft.layers.test(j.layers)&&ch(Ft,X,j,Ot,qt,Jt)}}function ch(E,X,j,tt,q,vt){E.onBeforeRender(_,X,j,tt,q,vt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,X,j,tt,E,vt),q.transparent===!0&&q.side===sn&&q.forceSinglePass===!1?(q.side=ke,q.needsUpdate=!0,_.renderBufferDirect(j,X,tt,q,E,vt),q.side=ui,q.needsUpdate=!0,_.renderBufferDirect(j,X,tt,q,E,vt),q.side=sn):_.renderBufferDirect(j,X,tt,q,E,vt),E.onAfterRender(_,X,j,tt,q,vt)}function Lr(E,X,j){X.isScene!==!0&&(X=Tt);let tt=wt.get(E),q=p.state.lights,vt=p.state.shadowsArray,Ut=q.state.version,Ft=ut.getParameters(E,q.state,vt,X,j),Ot=ut.getProgramCacheKey(Ft),qt=tt.programs;tt.environment=E.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(E.isMeshStandardMaterial?Y:b).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",Wt),qt=new Map,tt.programs=qt);let Jt=qt.get(Ot);if(Jt!==void 0){if(tt.currentProgram===Jt&&tt.lightsStateVersion===Ut)return uh(E,Ft),Jt}else Ft.uniforms=ut.getUniforms(E),E.onBeforeCompile(Ft,_),Jt=ut.acquireProgram(Ft,Ot),qt.set(Ot,Jt),tt.uniforms=Ft.uniforms;let Bt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=st.uniform),uh(E,Ft),tt.needsLights=Of(E),tt.lightsStateVersion=Ut,tt.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.lightProbe.value=q.state.probe,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.directionalShadowMap.value=q.state.directionalShadowMap,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotShadowMap.value=q.state.spotShadowMap,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMap.value=q.state.pointShadowMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=Jt,tt.uniformsList=null,Jt}function hh(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=hs.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function uh(E,X){let j=wt.get(E);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Nf(E,X,j,tt,q){X.isScene!==!0&&(X=Tt),I.resetTextureUnits();let vt=X.fog,Ut=tt.isMeshStandardMaterial?X.environment:null,Ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ts,Ot=(tt.isMeshStandardMaterial?Y:b).get(tt.envMap||Ut),qt=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Jt=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!j.morphAttributes.position,ie=!!j.morphAttributes.normal,me=!!j.morphAttributes.color,ge=hi;tt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ge=_.toneMapping);let Xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ae=Xe!==void 0?Xe.length:0,Vt=wt.get(tt),Fn=p.state.lights;if(pt===!0&&(Dt===!0||E!==v)){let on=E===v&&tt.id===M;st.setState(tt,E,on)}let oe=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Fn.state.version||Vt.outputColorSpace!==Ft||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isBatchedMesh&&Vt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Vt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Ot||tt.fog===!0&&Vt.fog!==vt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==st.numPlanes||Vt.numIntersection!==st.numIntersection)||Vt.vertexAlphas!==qt||Vt.vertexTangents!==Jt||Vt.morphTargets!==Bt||Vt.morphNormals!==ie||Vt.morphColors!==me||Vt.toneMapping!==ge||Vt.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,Vt.__version=tt.version);let mn=Vt.currentProgram;oe===!0&&(mn=Lr(tt,X,q));let Gi=!1,tn=!1,ks=!1,xe=mn.getUniforms(),bn=Vt.uniforms;if(ht.useProgram(mn.program)&&(Gi=!0,tn=!0,ks=!0),tt.id!==M&&(M=tt.id,tn=!0),Gi||v!==E){ht.buffers.depth.getReversed()?(xt.copy(E.projectionMatrix),Ad(xt),Cd(xt),xe.setValue(w,"projectionMatrix",xt)):xe.setValue(w,"projectionMatrix",E.projectionMatrix),xe.setValue(w,"viewMatrix",E.matrixWorldInverse);let ti=xe.map.cameraPosition;ti!==void 0&&ti.setValue(w,zt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&xe.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&xe.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,tn=!0,ks=!0)}if(q.isSkinnedMesh){xe.setOptional(w,q,"bindMatrix"),xe.setOptional(w,q,"bindMatrixInverse");let on=q.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),xe.setValue(w,"boneTexture",on.boneTexture,I))}q.isBatchedMesh&&(xe.setOptional(w,q,"batchingTexture"),xe.setValue(w,"batchingTexture",q._matricesTexture,I),xe.setOptional(w,q,"batchingIdTexture"),xe.setValue(w,"batchingIdTexture",q._indirectTexture,I),xe.setOptional(w,q,"batchingColorTexture"),q._colorsTexture!==null&&xe.setValue(w,"batchingColorTexture",q._colorsTexture,I));let zs=j.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&F.update(q,j,mn),(tn||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,xe.setValue(w,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(bn.envMap.value=Ot,bn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(bn.envMapIntensity.value=X.environmentIntensity),tn&&(xe.setValue(w,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Ff(bn,ks),vt&&tt.fog===!0&&dt.refreshFogUniforms(bn,vt),dt.refreshMaterialUniforms(bn,tt,$,lt,p.state.transmissionRenderTarget[E.id]),hs.upload(w,hh(Vt),bn,I)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(hs.upload(w,hh(Vt),bn,I),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&xe.setValue(w,"center",q.center),xe.setValue(w,"modelViewMatrix",q.modelViewMatrix),xe.setValue(w,"normalMatrix",q.normalMatrix),xe.setValue(w,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let on=tt.uniformsGroups;for(let ti=0,ei=on.length;ti<ei;ti++){let fh=on[ti];O.update(fh,mn),O.bind(fh,mn)}}return mn}function Ff(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Of(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,X,j){wt.get(E.texture).__webglTexture=X,wt.get(E.depthTexture).__webglTexture=j;let tt=wt.get(E);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=j===void 0,tt.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let j=wt.get(E);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,j=0){P=E,C=X,L=j;let tt=!0,q=null,vt=!1,Ut=!1;if(E){let Ot=wt.get(E);if(Ot.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(w.FRAMEBUFFER,null),tt=!1;else if(Ot.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Ot.__hasExternalTextures)I.rebindTextures(E,wt.get(E.texture).__webglTexture,wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&wt.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ut=!0);let Jt=wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?q=Jt[X][j]:q=Jt[X],vt=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?q=wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[j]:q=Jt,T.copy(E.viewport),B.copy(E.scissor),V=E.scissorTest}else T.copy(Et).multiplyScalar($).floor(),B.copy(Ht).multiplyScalar($).floor(),V=Rt;if(ht.bindFramebuffer(w.FRAMEBUFFER,q)&&tt&&ht.drawBuffers(E,q),ht.viewport(T),ht.scissor(B),ht.setScissorTest(V),vt){let Ot=wt.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,j)}else if(Ut){let Ot=wt.get(E.texture),qt=X||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ot.__webglTexture,j||0,qt)}M=-1},this.readRenderTargetPixels=function(E,X,j,tt,q,vt,Ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft){ht.bindFramebuffer(w.FRAMEBUFFER,Ft);try{let Ot=E.texture,qt=Ot.format,Jt=Ot.type;if(!St.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-tt&&j>=0&&j<=E.height-q&&w.readPixels(X,j,tt,q,ot.convert(qt),ot.convert(Jt),vt)}finally{let Ot=P!==null?wt.get(P).__webglFramebuffer:null;ht.bindFramebuffer(w.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,X,j,tt,q,vt,Ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Ft){let Ot=E.texture,qt=Ot.format,Jt=Ot.type;if(!St.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-tt&&j>=0&&j<=E.height-q){ht.bindFramebuffer(w.FRAMEBUFFER,Ft);let Bt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Bt),w.bufferData(w.PIXEL_PACK_BUFFER,vt.byteLength,w.STREAM_READ),w.readPixels(X,j,tt,q,ot.convert(qt),ot.convert(Jt),0);let ie=P!==null?wt.get(P).__webglFramebuffer:null;ht.bindFramebuffer(w.FRAMEBUFFER,ie);let me=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await wd(w,me,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Bt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,vt),w.deleteBuffer(Bt),w.deleteSync(me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,j=0){E.isTexture!==!0&&($s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let tt=Math.pow(2,-j),q=Math.floor(E.image.width*tt),vt=Math.floor(E.image.height*tt),Ut=X!==null?X.x:0,Ft=X!==null?X.y:0;I.setTexture2D(E,0),w.copyTexSubImage2D(w.TEXTURE_2D,j,0,0,Ut,Ft,q,vt),ht.unbindTexture()},this.copyTextureToTexture=function(E,X,j=null,tt=null,q=0){E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,E=arguments[1],X=arguments[2],q=arguments[3]||0,j=null);let vt,Ut,Ft,Ot,qt,Jt,Bt,ie,me,ge=E.isCompressedTexture?E.mipmaps[q]:E.image;j!==null?(vt=j.max.x-j.min.x,Ut=j.max.y-j.min.y,Ft=j.isBox3?j.max.z-j.min.z:1,Ot=j.min.x,qt=j.min.y,Jt=j.isBox3?j.min.z:0):(vt=ge.width,Ut=ge.height,Ft=ge.depth||1,Ot=0,qt=0,Jt=0),tt!==null?(Bt=tt.x,ie=tt.y,me=tt.z):(Bt=0,ie=0,me=0);let Xe=ot.convert(X.format),ae=ot.convert(X.type),Vt;X.isData3DTexture?(I.setTexture3D(X,0),Vt=w.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Vt=w.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Vt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,X.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,X.unpackAlignment);let Fn=w.getParameter(w.UNPACK_ROW_LENGTH),oe=w.getParameter(w.UNPACK_IMAGE_HEIGHT),mn=w.getParameter(w.UNPACK_SKIP_PIXELS),Gi=w.getParameter(w.UNPACK_SKIP_ROWS),tn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ge.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ge.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ot),w.pixelStorei(w.UNPACK_SKIP_ROWS,qt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Jt);let ks=E.isDataArrayTexture||E.isData3DTexture,xe=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let bn=wt.get(E),zs=wt.get(X),on=wt.get(bn.__renderTarget),ti=wt.get(zs.__renderTarget);ht.bindFramebuffer(w.READ_FRAMEBUFFER,on.__webglFramebuffer),ht.bindFramebuffer(w.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ft;ei++)ks&&w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,wt.get(E).__webglTexture,q,Jt+ei),E.isDepthTexture?(xe&&w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,wt.get(X).__webglTexture,q,me+ei),w.blitFramebuffer(Ot,qt,vt,Ut,Bt,ie,vt,Ut,w.DEPTH_BUFFER_BIT,w.NEAREST)):xe?w.copyTexSubImage3D(Vt,q,Bt,ie,me+ei,Ot,qt,vt,Ut):w.copyTexSubImage2D(Vt,q,Bt,ie,me+ei,Ot,qt,vt,Ut);ht.bindFramebuffer(w.READ_FRAMEBUFFER,null),ht.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else xe?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(Vt,q,Bt,ie,me,vt,Ut,Ft,Xe,ae,ge.data):X.isCompressedArrayTexture?w.compressedTexSubImage3D(Vt,q,Bt,ie,me,vt,Ut,Ft,Xe,ge.data):w.texSubImage3D(Vt,q,Bt,ie,me,vt,Ut,Ft,Xe,ae,ge):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,q,Bt,ie,vt,Ut,Xe,ae,ge.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,q,Bt,ie,ge.width,ge.height,Xe,ge.data):w.texSubImage2D(w.TEXTURE_2D,q,Bt,ie,vt,Ut,Xe,ae,ge);w.pixelStorei(w.UNPACK_ROW_LENGTH,Fn),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,oe),w.pixelStorei(w.UNPACK_SKIP_PIXELS,mn),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gi),w.pixelStorei(w.UNPACK_SKIP_IMAGES,tn),q===0&&X.generateMipmaps&&w.generateMipmap(Vt),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,X,j=null,tt=null,q=0){return E.isTexture!==!0&&($s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,tt=arguments[1]||null,E=arguments[2],X=arguments[3],q=arguments[4]||0),$s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,j,tt,q)},this.initRenderTarget=function(E){wt.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){C=0,L=0,P=null,ht.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var _s=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ql=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,h=rn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ss=new de,du=new de,ta=[],pu=new Zn,bx=new de,qs=new Yt,Ys=new Li,ys=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),pu.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ys.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),du.multiplyMatrices(n,ss),qs.matrixWorld=du,qs.raycast(t,ta);for(let o=0,a=ta.length;o<a;o++){let l=ta[o];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ql(new Float32Array(s*this.count),s,this.count,gc,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ta=class extends Ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,l=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ea=new k,Bo=new Mc,ko=new Mc,zo=new Mc,rr=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ko.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),zo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ko.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),zo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bo.calc(l),ko.calc(l),zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Sx(i,t){let e=1-i;return e*e*t}function Tx(i,t){return 2*(1-i)*i*t}function Ex(i,t){return i*i*t}function Qs(i,t,e,n){return Sx(i,t)+Tx(i,e)+Ex(i,n)}function wx(i,t){let e=1-i;return e*e*e*t}function Ax(i,t){let e=1-i;return 3*e*e*i*t}function Cx(i,t){return 3*(1-i)*i*i*t}function Rx(i,t){return i*i*i*t}function js(i,t,e,n,s){return wx(i,t)+Ax(i,e)+Cx(i,n)+Rx(i,s)}var Ea=class extends cn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zl=class extends cn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends cn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends cn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends cn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends cn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,l.x,c.x,h.x,u.x),mu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:rr,CubicBezierCurve:Ea,CubicBezierCurve3:Zl,EllipseCurve:sr,LineCurve:wa,LineCurve3:$l,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ca,SplineCurve:vs}),Jl=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ra[s.type]().fromJSON(s))}return this}},ar=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wa(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Aa(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new sr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class i extends Ve{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,f=new Mt,d=new k,g=new k,x=new k,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let S=0;S<=e;S++){let y=n+S*h*s,_=Math.sin(y),D=Math.cos(y);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*_,u.y=t[C].y,u.z=t[C].x*D,o.push(u.x,u.y,u.z),f.x=S/e,f.y=C/(t.length-1),a.push(f.x,f.y);let L=l[3*C+0]*_,P=l[3*C+1],M=l[3*C+0]*D;c.push(L,P,M)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){let _=y+S*t.length,D=_,C=_+t.length,L=_+t.length+1,P=_+1;r.push(D,C,P),r.push(L,P,C)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ms=class i extends or{constructor(t=1,e=1,n=4,s=8){let r=new ar;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},bs=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function S(){let _=new k,D=new k,C=0,L=(e-t)/n;for(let P=0;P<=r;P++){let M=[],v=P/r,T=v*(e-t)+t;for(let B=0;B<=s;B++){let V=B/s,H=V*l+a,Q=Math.sin(H),Z=Math.cos(H);D.x=T*Q,D.y=-v*n+m,D.z=T*Z,u.push(D.x,D.y,D.z),_.set(Q,L,Z).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-v),M.push(g++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let v=x[M][P],T=x[M+1][P],B=x[M+1][P+1],V=x[M][P+1];(t>0||M!==0)&&(h.push(v,T,V),C+=3),(e>0||M!==r-1)&&(h.push(T,B,V),C+=3)}c.addGroup(p,C,0),p+=C}function y(_){let D=g,C=new Mt,L=new k,P=0,M=_===!0?t:e,v=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let T=g;for(let B=0;B<=s;B++){let H=B/s*l+a,Q=Math.cos(H),Z=Math.sin(H);L.x=M*Z,L.y=m*v,L.z=M*Q,u.push(L.x,L.y,L.z),f.push(0,v,0),C.x=Q*.5+.5,C.y=Z*.5*v+.5,d.push(C.x,C.y),g++}for(let B=0;B<s;B++){let V=D+B,H=T+B;_===!0?h.push(H,H+1,V):h.push(H+1,H,V),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ni=class i extends Cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kl=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new k,_=new k,D=new k;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],_),d(e[C+2],D),l(y,_,D,S)}function l(S,y,_,D){let C=D+1,L=[];for(let P=0;P<=C;P++){L[P]=[];let M=S.clone().lerp(_,P/C),v=y.clone().lerp(_,P/C),T=C-P;for(let B=0;B<=T;B++)B===0&&P===C?L[P][B]=M:L[P][B]=M.clone().lerp(v,B/T)}for(let P=0;P<C;P++)for(let M=0;M<2*(C-P)-1;M++){let v=Math.floor(M/2);M%2===0?(f(L[P][v+1]),f(L[P+1][v]),f(L[P][v])):(f(L[P][v+1]),f(L[P+1][v+1]),f(L[P+1][v]))}}function c(S){let y=new k;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(S),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let S=new k;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let _=m(S)/2/Math.PI+.5,D=p(S)/Math.PI+.5;o.push(_,1-D)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],_=o[S+2],D=o[S+4],C=Math.max(y,_,D),L=Math.min(y,_,D);C>.9&&L<.1&&(y<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),D<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){let _=S*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let S=new k,y=new k,_=new k,D=new k,C=new Mt,L=new Mt,P=new Mt;for(let M=0,v=0;M<r.length;M+=9,v+=6){S.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),C.set(o[v+0],o[v+1]),L.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),D.copy(S).add(y).add(_).divideScalar(3);let T=m(D);x(C,v+0,S,T),x(L,v+2,y,T),x(P,v+4,_,T)}}function x(S,y,_,D){D<0&&S.x===1&&(o[y]=S.x-1),_.x===0&&_.z===0&&(o[y]=D/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var lr=class extends ar{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ar().fromJSON(s))}return this}},Ix={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Nx(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return cr(r,o,e,a,l,d,0),o}};function Wu(i,t,e,n,s){let r,o;if(s===qx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=gu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=gu(r,i[r],i[r+1],o);return o&&ka(o,o.next)&&(ur(o),o=o.next),o}function Fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ka(e,e.next)||ve(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&zx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Lx(i,n,s,r):Px(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dx(Fi(i),t,e),cr(i,t,e,n,s,r,2)):o===2&&Ux(i,t,e,n,s,r):cr(Fi(i),t,e,n,s,r,1);break}}}function Px(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&as(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Ql(d,g,t,e,n),S=Ql(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&as(a,h,l,u,c,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&as(a,h,l,u,c,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&as(a,h,l,u,c,f,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&as(a,h,l,u,c,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Dx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ka(s,r)&&Xu(s,n,n.next,r)&&hr(s,r)&&hr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ur(n),ur(n.next),n=i=r),n=n.next}while(n!==i);return Fi(n)}function Ux(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=qu(o,a);o=Fi(o,o.next),l=Fi(l,l.next),cr(o,t,e,n,s,r,0),cr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Nx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Wu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Hx(c));for(s.sort(Fx),r=0;r<s.length;r++)e=Ox(s[r],e);return e}function Fx(i,t){return i.x-t.x}function Ox(i,t){let e=Bx(i,t);if(!e)return t;let n=qu(e,i);return Fi(n,n.next),Fi(e,e.next)}function Bx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&as(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),hr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&kx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function kx(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function zx(i,t,e,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function as(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Gx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wx(i,t)&&(hr(i,t)&&hr(t,i)&&Xx(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ka(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ka(i,t){return i.x===t.x&&i.y===t.y}function Xu(i,t,e,n){let s=ia(ve(i,t,e)),r=ia(ve(i,t,n)),o=ia(ve(e,n,i)),a=ia(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function Wx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Xx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qu(i,t){let e=new jl(i.i,i.x,i.y),n=new jl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=new jl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xu(t),_u(n,t);let o=t.length;e.forEach(xu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_u(n,e[l]);let a=Ix.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ia=class i extends Ve{constructor(t=new lr([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Yx,y,_=!1,D,C,L,P;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,D=p.computeFrenetFrames(h,!1),C=new k,L=new k,P=new k),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(c),v=M.shape,T=M.holes;if(!tr.isClockWise(v)){v=v.reverse();for(let N=0,G=T.length;N<G;N++){let w=T[N];tr.isClockWise(w)&&(T[N]=w.reverse())}}let V=tr.triangulateShape(v,T),H=v;for(let N=0,G=T.length;N<G;N++){let w=T[N];v=v.concat(w)}function Q(N,G,w){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(G,w)}let Z=v.length,lt=V.length;function $(N,G,w){let ft,rt,St,ht=N.x-G.x,At=N.y-G.y,wt=w.x-N.x,I=w.y-N.y,b=ht*ht+At*At,Y=ht*I-At*wt;if(Math.abs(Y)>Number.EPSILON){let at=Math.sqrt(b),z=Math.sqrt(wt*wt+I*I),U=G.x-At/at,ut=G.y+ht/at,dt=w.x-I/z,gt=w.y+wt/z,Pt=((dt-U)*I-(gt-ut)*wt)/(ht*I-At*wt);ft=U+ht*Pt-N.x,rt=ut+At*Pt-N.y;let st=ft*ft+rt*rt;if(st<=2)return new Mt(ft,rt);St=Math.sqrt(st/2)}else{let at=!1;ht>Number.EPSILON?wt>Number.EPSILON&&(at=!0):ht<-Number.EPSILON?wt<-Number.EPSILON&&(at=!0):Math.sign(At)===Math.sign(I)&&(at=!0),at?(ft=-At,rt=ht,St=Math.sqrt(b)):(ft=ht,rt=At,St=Math.sqrt(b/2))}return new Mt(ft/St,rt/St)}let mt=[];for(let N=0,G=H.length,w=G-1,ft=N+1;N<G;N++,w++,ft++)w===G&&(w=0),ft===G&&(ft=0),mt[N]=$(H[N],H[w],H[ft]);let bt=[],Et,Ht=mt.concat();for(let N=0,G=T.length;N<G;N++){let w=T[N];Et=[];for(let ft=0,rt=w.length,St=rt-1,ht=ft+1;ft<rt;ft++,St++,ht++)St===rt&&(St=0),ht===rt&&(ht=0),Et[ft]=$(w[ft],w[St],w[ht]);bt.push(Et),Ht=Ht.concat(Et)}for(let N=0;N<m;N++){let G=N/m,w=d*Math.cos(G*Math.PI/2),ft=g*Math.sin(G*Math.PI/2)+x;for(let rt=0,St=H.length;rt<St;rt++){let ht=Q(H[rt],mt[rt],ft);xt(ht.x,ht.y,-w)}for(let rt=0,St=T.length;rt<St;rt++){let ht=T[rt];Et=bt[rt];for(let At=0,wt=ht.length;At<wt;At++){let I=Q(ht[At],Et[At],ft);xt(I.x,I.y,-w)}}}let Rt=g+x;for(let N=0;N<Z;N++){let G=f?Q(v[N],Ht[N],Rt):v[N];_?(L.copy(D.normals[0]).multiplyScalar(G.x),C.copy(D.binormals[0]).multiplyScalar(G.y),P.copy(y[0]).add(L).add(C),xt(P.x,P.y,P.z)):xt(G.x,G.y,0)}for(let N=1;N<=h;N++)for(let G=0;G<Z;G++){let w=f?Q(v[G],Ht[G],Rt):v[G];_?(L.copy(D.normals[N]).multiplyScalar(w.x),C.copy(D.binormals[N]).multiplyScalar(w.y),P.copy(y[N]).add(L).add(C),xt(P.x,P.y,P.z)):xt(w.x,w.y,u/h*N)}for(let N=m-1;N>=0;N--){let G=N/m,w=d*Math.cos(G*Math.PI/2),ft=g*Math.sin(G*Math.PI/2)+x;for(let rt=0,St=H.length;rt<St;rt++){let ht=Q(H[rt],mt[rt],ft);xt(ht.x,ht.y,u+w)}for(let rt=0,St=T.length;rt<St;rt++){let ht=T[rt];Et=bt[rt];for(let At=0,wt=ht.length;At<wt;At++){let I=Q(ht[At],Et[At],ft);_?xt(I.x,I.y+y[h-1].y,y[h-1].x+w):xt(I.x,I.y,u+w)}}}J(),pt();function J(){let N=s.length/3;if(f){let G=0,w=Z*G;for(let ft=0;ft<lt;ft++){let rt=V[ft];Nt(rt[2]+w,rt[1]+w,rt[0]+w)}G=h+m*2,w=Z*G;for(let ft=0;ft<lt;ft++){let rt=V[ft];Nt(rt[0]+w,rt[1]+w,rt[2]+w)}}else{for(let G=0;G<lt;G++){let w=V[G];Nt(w[2],w[1],w[0])}for(let G=0;G<lt;G++){let w=V[G];Nt(w[0]+Z*h,w[1]+Z*h,w[2]+Z*h)}}n.addGroup(N,s.length/3-N,0)}function pt(){let N=s.length/3,G=0;Dt(H,G),G+=H.length;for(let w=0,ft=T.length;w<ft;w++){let rt=T[w];Dt(rt,G),G+=rt.length}n.addGroup(N,s.length/3-N,1)}function Dt(N,G){let w=N.length;for(;--w>=0;){let ft=w,rt=w-1;rt<0&&(rt=N.length-1);for(let St=0,ht=h+m*2;St<ht;St++){let At=Z*St,wt=Z*(St+1),I=G+ft+At,b=G+rt+At,Y=G+rt+wt,at=G+ft+wt;zt(I,b,Y,at)}}}function xt(N,G,w){l.push(N),l.push(G),l.push(w)}function Nt(N,G,w){nt(N),nt(G),nt(w);let ft=s.length/3,rt=S.generateTopUV(n,s,ft-3,ft-2,ft-1);Tt(rt[0]),Tt(rt[1]),Tt(rt[2])}function zt(N,G,w,ft){nt(N),nt(G),nt(ft),nt(G),nt(w),nt(ft);let rt=s.length/3,St=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Tt(St[0]),Tt(St[1]),Tt(St[3]),Tt(St[1]),Tt(St[2]),Tt(St[3])}function nt(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Tt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ra[s.type]().fromJSON(s)),new i(n,t.options)}},Yx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(f,1-g),new Mt(x,1-p)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(d,1-g),new Mt(m,1-p)]}};function Zx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fr=class i extends Kl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ye=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){let C=D/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+_,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let y=h[p][S+1],_=h[p][S],D=h[p+1][S],C=h[p+1][S+1];(p!==0||o>0)&&d.push(y,_,C),(p!==n-1||l<Math.PI)&&d.push(_,D,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pa=class i extends Ve{constructor(t=new Ca(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Mt,h=new k,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),p()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],D=o.binormals[y];for(let C=0;C<=s;C++){let L=C/s*Math.PI*2,P=Math.sin(L),M=-Math.cos(L);l.x=M*_.x+P*D.x,l.y=M*_.y+P*D.y,l.z=M*_.z+P*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let D=(s+1)*(y-1)+(_-1),C=(s+1)*y+(_-1),L=(s+1)*y+_,P=(s+1)*(y-1)+_;g.push(D,C,P),g.push(C,L,P)}}function S(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var di=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uu,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=t,a=2*e-n;break;case yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=t,l=2*n-e;break;case yh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+S*o[c+D]+y*o[l+D]+_*o[u+D];return r}},ec=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},nc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Al;var Oi=class extends vn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ha;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends vn{};ic.prototype.ValueTypeName="color";var sc=class extends vn{};sc.prototype.ValueTypeName="number";var rc=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},La=class extends vn{InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends vn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ha;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends vn{};ac.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Jx=new oc,lc=class{constructor(t){this.manager=t!==void 0?t:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Da=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vo=new de,yu=new k,vu=new k,Ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mu=new de,Zs=new k,Ho=new k,cc=class extends Ua{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),Ho.copy(n.position),Ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ho),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}},Na=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hc=class extends Ua{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bc="\\[\\]\\.:\\/",Kx=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",Qx="[^"+bc.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",Sc),t_=/(WCOD+)?/.source.replace("WCOD",Qx),e_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),n_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),i_=new RegExp("^"+jx+t_+e_+n_+"$"),s_=["material","materials","bones","map"],uc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(t){let e=i_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=uc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var za=class extends _s{constructor(){super();let t=new Ke;t.deleteAttribute("uv");let e=new di({side:ke}),n=new di,s=new Na(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Yt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Yt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Yt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Yt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Yt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Yt(t,As(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Yt(t,As(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Yt(t,As(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Yt(t,As(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Yt(t,As(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Yt(t,As(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function As(i){let t=new wn;return t.color.setScalar(i),t}var ee=(i,t,e)=>new k(i,t,e),Tc=(i,t,e)=>i+(t-i)*e,Mn=(i,t,e,n)=>Tc(i,t,1-Math.exp(-e*n)),jt=(i,t)=>i+Math.random()*(t-i),Ec={laranja:{pt:"Laranja",en:"Orange",sw:"#ff6a1f",suit:16737304,acc:16737304,glove:2303534,boot:2303534,head:"helmet",eyes:"round"},heroi:{pt:"Super-her\xF3i",en:"Superhero",sw:"#2456e8",suit:2052064,acc:14884910,glove:14884910,boot:14884910,head:"helmet",eyes:"round",cape:!0},coracao:{pt:"Cora\xE7\xE3o",en:"Sweetheart",sw:"#b98cf0",suit:12093682,acc:12093682,glove:16740255,boot:10909926,head:"cat",eyes:"heart"},rei:{pt:"Rei",en:"King",sw:"#f4f1ea",suit:15986920,acc:14723359,glove:2303534,boot:2303534,head:"crown",eyes:"shades",stache:!0},ouro:{pt:"Ouro",en:"Gold",sw:"#ffc42e",suit:16758815,acc:16769162,glove:12088328,boot:12088328,head:"helmet",eyes:"shades",metal:!0,locked:!0}};function Ga(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ta(n);return s.colorSpace=Ye,s.anisotropy=4,s}var ce=(i,t={})=>new di({color:i,roughness:.42,metalness:0,...t});function Va(i,t,e,n){let s=t.clone().sub(i),r=s.length(),o=new Yt(new Ms(e,r,8,18),n);return o.position.copy(i).addScaledVector(s,.5),o.quaternion.setFromUnitVectors(ee(0,1,0),s.normalize()),o}function Ha(i,t,e,n=!1){return new Yt(new Pa(new rr(i,n),40,t,8,n),e)}function a_(){let i=new Pe,t={suit:ce(16737304),acc:ce(16737304),glove:ce(2303534,{roughness:.3}),boot:ce(2303534,{roughness:.35}),skin:ce(16170901,{roughness:.55}),white:ce(16777215,{roughness:.3}),black:ce(1382172,{roughness:.35}),silver:ce(13226716,{roughness:.25,metalness:.5}),mouth:ce(5901586,{roughness:.5}),tongue:ce(16744326),brow:ce(5911063),glass:ce(10473706,{transparent:!0,opacity:.5,roughness:.05}),gold:ce(16760618,{metalness:.85,roughness:.25}),pink:ce(16732038,{roughness:.2}),hair:ce(7027486,{roughness:.7}),red:ce(14884910,{side:sn}),blue:ce(3107839),lid:ce(14853240)},e=(T,B,V,H,Q,Z)=>{let lt=new Yt(B,V);return H&&lt.position.set(...H),Q&&lt.scale.set(...Q),Z&&lt.rotation.set(...Z),T.add(lt),lt},n=new Pe;i.add(n),e(n,new Ms(.54,.85,10,24),t.suit,[0,0,-.42],[1.08,1,.86],[Math.PI/2,0,0]),e(n,new Rn(.3,.13,12,28),t.acc,[0,.06,.42],null,[-.25,0,0]),e(n,new Ke(.2,.1,1.1),t.white,[.56,.06,-.45],null,[0,0,1.3]),e(n,new Ke(.2,.1,1.1),t.white,[-.56,.06,-.45],null,[0,0,-1.3]);for(let T of[-1,1])n.add(Ha([ee(T*.26,-.5,-.05),ee(T*.34,-.2,.34),ee(T*.33,.3,.32),ee(T*.28,.54,-.1),ee(T*.3,.52,-.75),ee(T*.46,.1,-1.2),ee(T*.3,-.42,-.85)],.062,t.black,!0));n.add(Ha([ee(-.28,-.5,-.3),ee(0,-.55,-.3),ee(.28,-.5,-.3)],.055,t.black)),n.add(Ha([ee(-.28,.54,-.4),ee(0,.57,-.4),ee(.28,.54,-.4)],.055,t.black)),e(n,new Ke(.2,.1,.16),t.silver,[0,-.57,-.3]);let s=[],r=[];for(let T of[-1,1]){let B=new Pe;B.position.set(T*.5,.04,.05),B.add(Va(ee(0,0,0),ee(T*.72,.06,.22),.27,t.suit),Va(ee(T*.72,.06,.22),ee(T*1.2,.72,.42),.235,t.suit)),e(B,new ye(.29,20,16),t.glove,[T*1.36,.98,.5],[.86,1.14,.92],[0,0,-T*.5]),e(B,new ye(.11,12,10),t.glove,[T*1.14,1,.64]),i.add(B),s.push(B);let V=new Pe;V.position.set(T*.3,.02,-1.02),V.add(Va(ee(0,0,0),ee(T*.2,-.06,-.85),.31,t.suit),Va(ee(T*.2,-.06,-.85),ee(T*.28,.5,-1),.27,t.suit)),e(V,new Cn(.28,.29,.5,20),t.boot,[T*.3,.8,-1.03]),e(V,new Ke(.52,.09,.8),t.silver,[T*.3,1.08,-.93]),i.add(V),r.push(V)}let o=new Pe;o.position.set(0,.26,.92),i.add(o),e(o,new ye(.52,32,24),t.skin,null,[.98,1.02,.98]),e(o,new ye(.09,14,12),t.skin,[0,-.02,.55]);let a=e(o,new ye(.17,20,14),t.mouth,[0,-.27,.42],[.95,1.05,.5],[.35,0,0]);e(a,new ye(.1,14,10),t.tongue,[0,-.07,.09],[1,.55,.9]);for(let T of[-1,1])e(o,new Ms(.035,.13,6,10),t.brow,[T*.2,.33,.47],null,[-.2,0,T*1.75]);let l={},c=T=>{let B=new Pe;return o.add(B),l[T]=B,B},h=c("helmet"),u=new ye(.59,36,24,0,Math.PI*2,0,Math.PI*.5),f=-.62;e(h,u,t.white,[0,.03,-.02],null,[f,0,0]);let d=e(h,new Rn(.59,.028,8,48),t.acc,[0,.03,-.02],null,[f+Math.PI/2,0,0]);e(h,new Rn(.598,.03,8,40,Math.PI),t.acc,[0,.03,-.02],[1,1,1],[0,Math.PI/2,0]).rotation.set(0,-Math.PI/2,0);for(let T of[-1,1])e(h,new Cn(.17,.17,.12,22),t.white,[T*.56,-.03,.03],null,[0,0,Math.PI/2]);let g=c("cat");e(g,u,t.white,[0,.03,-.02],null,[f,0,0]);for(let T of[-1,1])e(g,new Ni(.17,.28,4),t.white,[T*.33,.62,-.02],null,[0,.8,-T*.35]),e(g,new Ni(.1,.18,4),t.pink,[T*.32,.62,.06],null,[0,.8,-T*.35]);let x=c("crown");e(x,new ye(.545,30,20,0,Math.PI*2,0,Math.PI*.5),t.hair,[0,.02,-.03],null,[-.55,0,0]),e(x,new Cn(.42,.38,.18,30,1,!0),Object.assign(t.gold.clone(),{side:sn}),[0,.58,-.12],null,[-.15,0,0]);for(let T=0;T<8;T++){let B=T/8*Math.PI*2;e(x,new Ni(.12,.26,4),t.gold,[Math.sin(B)*.4,.76,-.13+Math.cos(B)*.4]),e(x,new ye(.045,10,8),T%2?t.red:t.blue,[Math.sin(B)*.43,.59,-.12+Math.cos(B)*.43])}let m=(T,B)=>e(T,new Rn(.6,.03,6,44),B,[0,.1,-.01],[1,1,1],[Math.PI/2,0,0]),p=c("round");for(let T of[-1,1])e(p,new ye(.13,18,14),t.white,[T*.2,.12,.46],[1,1,.55]),e(p,new ye(.05,12,10),t.black,[T*.19,.08,.535],[1,1,.4]),e(p,new ye(.137,18,12,0,Math.PI*2,0,Math.PI*.42),t.lid,[T*.2,.12,.46],[1,1,.6]),e(p,new Rn(.18,.042,10,28),t.black,[T*.2,.12,.53],null,[0,T*.22,0]),e(p,new bs(.17,24),t.glass,[T*.2,.12,.56],null,[0,T*.22,0]);m(p,t.black);let S=c("shades");for(let T of[-1,1])e(S,new Cn(.19,.19,.05,26),t.black,[T*.2,.12,.53],null,[Math.PI/2,0,-T*.22]);e(S,new Ke(.2,.04,.04),t.black,[0,.16,.55]);let y=c("heart"),_=new lr;_.moveTo(0,-.2),_.bezierCurveTo(-.32,.02,-.2,.26,0,.11),_.bezierCurveTo(.2,.26,.32,.02,0,-.2);let D=new Ia(_,{depth:.05,bevelEnabled:!0,bevelSize:.025,bevelThickness:.02,bevelSegments:3});for(let T of[-1,1])e(y,D,t.pink,[T*.21,.12,.49],null,[0,T*.22,0]);m(y,t.pink);let C=c("stache");for(let T of[-1,1])C.add(Ha([ee(0,-.12,.55),ee(T*.12,-.17,.54),ee(T*.24,-.15,.48),ee(T*.32,-.05,.42)],.045,t.hair));let L=new Ui(1.15,1.9,8,12);L.translate(0,-.95,0);let P=new Yt(L,t.red);P.position.set(0,.45,.25),P.rotation.set(-Math.PI/2+Math.PI,0,0),i.add(P);let M=L.attributes.position.array.slice(),v={root:i,head:o,arms:s,legs:r,M:t,skin(T){let B=Ec[T];t.suit.color.set(B.suit),t.acc.color.set(B.acc),t.glove.color.set(B.glove),t.boot.color.set(B.boot);for(let V of[t.suit,t.acc,t.glove,t.boot])V.metalness=B.metal?.9:0,V.roughness=B.metal?.24:.42;t.white.color.set(B.metal?16766556:16777215),t.white.metalness=B.metal?.8:0;for(let V of["helmet","cat","crown"])l[V].visible=B.head===V;for(let V of["round","heart","shades"])l[V].visible=B.eyes===V;l.stache.visible=!!B.stache,P.visible=!!B.cape},flap(T,B=1){if(s.forEach((V,H)=>{let Q=H?1:-1;V.rotation.z=Math.sin(T*7+H*1.7)*.1*B*Q,V.rotation.y=Math.sin(T*5.3+H)*.07*B}),r.forEach((V,H)=>{V.rotation.x=Math.sin(T*6+H*2.2)*.09*B,V.rotation.y=Math.sin(T*4+H)*.04*B}),o.rotation.set(Math.sin(T*2.3)*.05,Math.sin(T*1.7)*.12,Math.sin(T*3.1)*.04),a.scale.y=1.05+Math.sin(T*9)*.12,P.visible){let V=L.attributes.position,H=M;for(let Q=0;Q<V.count;Q++){let Z=H[Q*3],lt=H[Q*3+1],$=-lt;V.array[Q*3+2]=-$*.5-Math.sin($*3.2-T*9+Z*1.5)*.13*$}V.needsUpdate=!0,L.computeVertexNormals()}}};return v.skin("laranja"),v}function o_(){let i=[],t=new fr(1,0).attributes.position,e=[];for(let C=0;C<t.count;C++){let L=ee(t.getX(C),t.getY(C),t.getZ(C));e.some(P=>P.distanceTo(L)<.01)||e.push(L)}let n=Ga(256,128,(C,L,P)=>{let M=C.createImageData(L,P);for(let v=0;v<P;v++)for(let T=0;T<L;T++){let B=T/L*Math.PI*2,V=v/P*Math.PI,H=ee(-Math.cos(B)*Math.sin(V),Math.cos(V),Math.sin(B)*Math.sin(V)),Q=-1,Z=-1;for(let mt of e){let bt=mt.dot(H);bt>Q?(Z=Q,Q=bt):bt>Z&&(Z=bt)}let lt=(v*L+T)*4,$=Q>.93?28:Q-Z<.035?150:250;M.data[lt]=M.data[lt+1]=$,M.data[lt+2]=$+4,M.data[lt+3]=255}C.putImageData(M,0,0)}),s=new Yt(new ye(.52,30,22),ce(16777215,{map:n}));i.push([s,.52]);let r=["#ff3b46","#fff","#ffc62b","#fff","#2e7bff","#fff"],o=Ga(192,64,(C,L,P)=>{r.forEach((M,v)=>{C.fillStyle=M,C.fillRect(v*L/6,0,L/6+1,P)}),C.fillStyle="#ffc62b",C.fillRect(0,0,L,5),C.fillRect(0,P-5,L,5)});i.push([new Yt(new ye(.6,30,22),ce(16777215,{map:o,roughness:.25})),.6]);let a=Ga(512,256,(C,L,P)=>{C.fillStyle="#57c13c",C.fillRect(0,0,L,P),C.strokeStyle="#14602a",C.lineJoin="round";for(let M=0;M<9;M++){C.beginPath();for(let v=0;v<=16;v++)C.lineTo((M+.5)*L/9+(v%2?9:-9),v*P/16);C.lineWidth=17,C.stroke()}}),l=new Yt(new ye(.62,32,24),ce(16777215,{map:a,roughness:.3}));l.scale.set(1,1.28,1);let c=new Pe;c.add(l),i.push([c,.72]);let h=new Pe,u=ce(16764703,{roughness:.25}),f=ce(16742938),d=ce(1118481,{roughness:.2}),g=(C,L,P,M,v)=>{let T=new Yt(C,L);T.position.set(...P),M&&T.scale.set(...M),v&&T.rotation.set(...v),h.add(T)};g(new ye(.46,26,20),u,[0,-.14,0],[1,.82,1.2]),g(new ye(.31,24,18),u,[0,.36,.26]),g(new Ni(.2,.42,14),u,[0,.06,-.56],[1,1,.5],[-.8,0,0]),g(new ye(.13,16,12),f,[0,.31,.58],[1.25,.45,1.1]);for(let C of[-1,1])g(new ye(.05,12,10),d,[C*.14,.45,.51]),g(new ye(.2,16,12),u,[C*.42,-.08,-.02],[.4,.7,1.2]);i.push([h,.56]);let x=new Pe,m=[[0,-.8],[.17,-.8],[.21,-.7],[.31,-.32],[.29,-.05],[.16,.28],[.12,.42],[.17,.6],[.16,.72],[.09,.81],[0,.83]].map(C=>new Mt(...C));x.add(new Yt(new or(new vs(m).getPoints(40),26),ce(16447472,{roughness:.2})));for(let[C,L]of[[.3,.162],[.4,.127]]){let P=new Yt(new Rn(L,.024,8,28),ce(14884910));P.position.y=C,P.rotation.x=Math.PI/2,x.add(P)}i.push([x,.55]);let p=new Pe,S=ce(15922424,{roughness:.2,side:sn});p.add(new Yt(new Cn(.38,.36,.8,28,1,!0),S));let y=new Yt(new bs(.36,28),S);y.rotation.x=Math.PI/2,y.position.y=-.4,p.add(y);let _=new Yt(new bs(.36,28),ce(5910039));_.rotation.x=-Math.PI/2,_.position.y=.28,p.add(_);let D=new Yt(new Rn(.22,.06,10,24,Math.PI*1.2),S);return D.position.set(.36,0,0),D.rotation.z=-Math.PI*.6,p.add(D),i.push([p,.52]),i}function Yu(i,{reduce:t=!1}={}){let e=new ba({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.toneMapping=fc,e.toneMappingExposure=1.12;let n=new _s,s=14,r=new Be(35,1,.1,260);r.position.z=s;let o=new xs(e);n.environment=o.fromScene(new za,.04).texture,n.environmentIntensity=.55;let a=new Da(14676479,5214176,1.25),l=new pr(16774106,2.3);l.position.set(4,7,8);let c=new pr(16777215,.9);c.position.set(-6,3,-5),n.add(a,l,c);let h=a_(),u=new Pe;u.add(h.root),h.root.position.z=.3,n.add(u);let f=new $e().setFromEuler(new Je(.16,.5,.02)),d=new $e().setFromEuler(new Je(.12,0,0)),g=new $e().setFromRotationMatrix(new de().makeBasis(ee(-1,0,0),ee(0,0,1),ee(0,1,0))),x=[],m=12,p=7,S=new fr(1,3),y=new di({color:16777215,roughness:1,transparent:!1,opacity:.96,emissive:10471167,emissiveIntensity:.22}),_=new ys(S,y,m*p);_.frustumCulled=!1,n.add(_);for(let z=0;z<m;z++)x.push({x:jt(-1,1),y:jt(-1,1),z:jt(-46,-14),s:jt(.8,1.7),b:[...Array(p)].map((U,ut)=>[(ut-3)*.72+jt(-.15,.15),jt(-.12,.2)+(3-Math.abs(ut-3))*.2,jt(-.3,.3),.55+(3-Math.abs(ut-3))*.2+jt(-.08,.08)])});let D=34,C=new ys(new Ke(.014,1,.014),new wn({color:16777215,transparent:!0,opacity:.5}),D);C.frustumCulled=!1,n.add(C);let L=[...Array(D)].map(()=>({x:jt(-1,1),y:jt(-1,1),z:jt(-8,3),l:jt(.6,1.8)})),P=Ga(1024,1024,(z,U)=>{z.fillStyle="#7f858d",z.fillRect(0,0,U,U);let ut=["#a9b8cb","#c8cfdb","#ecd8ca","#dfc6a8","#b8c2d2","#e9e6e0"],dt=8,gt=U/dt;for(let Pt=0;Pt<dt;Pt++)for(let st=0;st<dt;st++){z.fillStyle="#d5d9de",z.fillRect(Pt*gt+13,st*gt+13,gt-26,gt-26);let R=Math.random()<.4,K=R?1:2,F=(gt-36)/K;for(let A=0;A<K;A++)for(let W=0;W<K;W++){let ot=Pt*gt+18+A*F,et=st*gt+18+W*F;if(Math.random()<.09){z.fillStyle="#6fbf6a",z.fillRect(ot+2,et+2,F-4,F-4);continue}z.fillStyle="rgba(30,38,60,.3)",z.fillRect(ot+8,et+8,F-4,F-4),z.fillStyle=ut[Math.random()*6|0],z.fillRect(ot+2,et+2,F-6,F-6),z.fillStyle="rgba(60,72,96,.35)",z.fillRect(ot+F*.4,et+F*.4,F*.2,F*.2),Math.random()<.25&&(z.fillStyle="#6fd2ee",z.beginPath(),z.arc(ot+F*.7,et+F*.28,F*.11,0,7),z.fill())}z.fillStyle="#fff";for(let A=0;A<6;A++)z.fillRect(Pt*gt-1.5,st*gt+A*gt/6+4,3,9),z.fillRect(Pt*gt+A*gt/6+4,st*gt-1.5,9,3);Math.random()<.7&&(z.fillStyle=["#2f62ff","#ffd23f","#ff4b4b","#23262e","#fff"][Math.random()*5|0],z.fillRect(Pt*gt-9,st*gt+jt(16,gt-30),7,14))}z.fillStyle="rgba(120,170,235,.34)",z.fillRect(0,0,U,U)});P.wrapS=P.wrapT=er,P.repeat.set(3,3);let M=new Yt(new Ui(300,300),new wn({map:P,toneMapped:!1}));M.position.z=-125,M.visible=!1,n.add(M);let v=o_(),T=[],B=()=>{let[z,U]=v[Math.random()*v.length|0],ut={g:z.clone(),r:U,v:ee(jt(-2,2),jt(-2,2),jt(-1.5,1.5)),hit:!1};return n.add(ut.g),T.push(ut),ut},V=new Cn(.24,.24,.07,24),H=ce(16762155,{metalness:.6,roughness:.25}),Q=[],Z=26,lt=new ys(new ye(.13,10,8),new wn({color:16765498,transparent:!0,opacity:.55}),Z);lt.frustumCulled=!1,lt.visible=!1,n.add(lt);let $=[],mt=v.map(([z,U],ut)=>{let dt=z.clone();return n.add(dt),{g:dt,r:U,x:[-.86,.9,-.55,.62,-.95,.3][ut],y:jt(-1.4,1.4),z:jt(-9,-3),v:ee(jt(-1,1),jt(-1,1),jt(-.8,.8))}}),bt=!1,Et=1,Ht=1,Rt=1,J=1,pt=0,Dt=!0,xt="front",Nt=0,zt=0,nt=0,Tt=0,N=0,G={x:0,y:0,s:1,on:1},w={x:0,y:6,s:.8},ft={x:0,y:0},rt=[],St=(z,U,ut,dt)=>{let gt=1;for(let Pt of rt){let st=Math.max(Pt[0]-z,z-Pt[2],0)-ut,R=Math.max(Pt[1]-U,U-Pt[3],0)-dt,K=Math.max(st,R);gt=Math.min(gt,Math.max(0,Math.min(1,K/.16)))}return gt*gt*(3-2*gt)},ht={on:!1,dead:!1,view:"front",m:0,speed:0,tx:0,ty:0,x:0,y:0,coins:0,next:0,nextCoin:0,time:0,near:0,cb:{}},At=new Ne;function wt(){Et=innerWidth,Ht=innerHeight,e.setPixelRatio(Math.min(devicePixelRatio||1,bt?1:Et<700?1.6:1.75)),e.setSize(Et,Ht,!1),r.aspect=Et/Ht,r.updateProjectionMatrix(),Rt=Math.tan(r.fov*Math.PI/360)*s,J=Rt*r.aspect}let I=()=>{T.splice(0).forEach(z=>n.remove(z.g)),Q.splice(0).forEach(z=>n.remove(z.g)),$.length=0};function b(z){let U=ht,ut=U.view==="front";if(U.time+=z,U.dead)U.speed=Mn(U.speed,1.5,2.5,z),U.y+=U.vy*z,U.vy-=9*z,U.x+=U.vx*z;else{U.speed=7.5+Math.min(15,U.time*.2),U.m+=U.speed*z*3.2;let Pt=Math.min(J*.86,5.4),st=ut?Rt*.62:Rt*.78;U.tx=Math.max(-Pt,Math.min(Pt,U.tx)),U.ty=Math.max(ut?-Rt*.3:-st,Math.min(st,U.ty));let R=U.x;if(U.x=Mn(U.x,U.tx,13,z),U.y=Mn(U.y,U.ty,13,z),U.vx=Mn(U.vx||0,(U.x-R)/Math.max(z,.001),10,z),(U.next-=z)<=0){let K=B(),F=Math.min(J*.92,5.6);U.next=Math.max(.3,1.02-U.time*.013)*jt(.75,1.2)*(J<2.6?1.12:1);let A=Math.random()<.38,W=A?U.x+jt(-.4,.4):jt(-F,F),ot=J<2.6?.72:.95;K.g.scale.multiplyScalar(ot),K.r*=ot,K.k=jt(.85,1.2),K.g.position.set(W,ut?-Rt-1.6:A?U.y+jt(-.4,.4):jt(-Rt*.8,Rt*.8),ut?0:-78)}if((U.nextCoin-=z)<=0){U.nextCoin=jt(1.6,3);let K=jt(-J*.7,J*.7),F=jt(-Rt*.5,Rt*.6);for(let A=0;A<4;A++){let W=new Yt(V,H);W.position.set(K+Math.sin(A*.8)*.5,ut?-Rt-1-A*.75:F,ut?0:-70-A*4),n.add(W),Q.push({g:W})}}}let dt=.4,gt=ut?1:3.4;for(let Pt=T.length-1;Pt>=0;Pt--){let st=T[Pt],R=st.g.position,K=U.speed*(st.k||1)*gt*z;ut?R.y+=K:R.z+=K,st.g.rotation.x+=st.v.x*z,st.g.rotation.y+=st.v.y*z,st.g.rotation.z+=st.v.z*z;let F=R.x-U.x,A=R.y-U.y,W=Math.hypot(F,A);U.dead||((ut||Math.abs(R.z)<.7)&&W<dt+st.r*.82?Y(st,F,A):!st.passed&&(ut?R.y>U.y:R.z>.7)&&(st.passed=!0,(ut?Math.abs(F):W)-dt-st.r<.42&&(U.near++,U.m+=25,U.cb.near?.()))),(ut?R.y>Rt+2:R.z>12)&&(n.remove(st.g),T.splice(Pt,1))}for(let Pt=Q.length-1;Pt>=0;Pt--){let st=Q[Pt].g.position;ut?st.y+=U.speed*z:st.z+=U.speed*gt*z,Q[Pt].g.rotation.set(Math.PI/2,0,pt*4+Pt,"YXZ"),Q[Pt].g.rotation.set(Math.PI/2,0,pt*5+Pt);let R=!U.dead&&Math.hypot(st.x-U.x,st.y-U.y)<.72&&(ut||Math.abs(st.z)<1);R&&(U.coins++,U.cb.coin?.(U.coins)),(R||(ut?st.y>Rt+1:st.z>11))&&(n.remove(Q[Pt].g),Q.splice(Pt,1))}U.dead||U.cb.tick?.(Math.floor(U.m))}function Y(z,U,ut){let dt=ht;dt.dead=!0,dt.vx=-Math.sign(U||1)*3.2,dt.vy=5,Tt=13,z.k=.3,dt.cb.die?.({m:Math.floor(dt.m),coins:dt.coins,near:dt.near,view:dt.view})}function at(z){pt+=z;let U=ht,ut=t?.25:1;U.on&&b(z);let dt=U.on?U.speed:2.2*ut+Math.max(-16,Math.min(26,zt));Nt=Mn(Nt,(U.on?U.view:xt)==="top"?1:0,6,z);let gt=U.on?U.x:G.x*J,Pt=U.on?U.y:G.y*Rt,st=U.on?J<2.6?.34:.46:G.s*Rt,R=U.on?30:5;w.x=Mn(w.x,gt,R,z),w.y=Mn(w.y,Pt,R,z),w.s=Mn(w.s,st,6,z);let K=U.on?0:Math.sin(pt*1.4)*.12*ut;u.position.set(w.x+ft.x*.25,w.y+K,0),u.scale.setScalar(Math.max(.001,w.s));let F=(U.on?d:f).clone();U.on||F.premultiply(new $e().setFromEuler(new Je(-ft.y*.3,ft.x*.55,0))),F.slerp(g,Nt),nt=nt+Tt*z,Tt=Mn(Tt,0,1.6,z),Math.abs(Tt)<.4&&(nt=Mn(nt,Math.round(nt/(Math.PI*2))*Math.PI*2,6,z));let A=U.on?-(U.vx||0)*.055:Math.sin(pt*.9)*.07*ut;F.premultiply(new $e().setFromAxisAngle(ee(0,0,1),A+nt)),u.quaternion.copy(F),h.flap(pt,(U.on?1.4:1)*ut+Math.abs(zt)*.03),u.visible=U.on||w.y>-Rt*1.8;let W=U.on&&U.view==="top";M.visible=W;let ot=0;W&&(P.offset.y=pt*.004,M.scale.setScalar(1+U.m*6e-5));for(let et of x){let O=et.z,_t=Math.tan(r.fov*Math.PI/360)*(s-O),it=_t*r.aspect;W?(et.tz=(et.tz??jt(-100,0))+U.speed*3.4*z,et.tz>10&&(et.tz=-100,et.x=jt(-1,1))):(et.y+=dt*z*.5/_t,et.y>1.35&&(et.y=-1.35,et.x=jt(-1.1,1.1)),et.y<-1.4&&(et.y=1.34));let ct=W?Math.sign(et.x)*(6+Math.abs(et.x)*14):et.x*it,Lt=W?et.y*14:et.y*_t,It=W?et.tz:O,Wt=et.s*(W?1.6:1.5),he=Wt;U.on||(he=Math.max(1e-4,Wt*St(et.x,et.y,2.9*Wt/it,1.1*Wt/_t)));for(let Se of et.b)At.position.set(ct+Se[0]*he,Lt+Se[1]*he,It+Se[2]*he),At.scale.setScalar(Se[3]*he),At.rotation.set(0,0,0),At.updateMatrix(),_.setMatrixAt(ot++,At.matrix)}if(_.instanceMatrix.needsUpdate=!0,_.visible=N<.97,y.transparent!==N>.05&&(y.transparent=N>.05,y.needsUpdate=!0),y.opacity=1-N*.8,C.visible=!W,L.forEach((et,O)=>{et.y+=dt*2.6*z/Rt*.5,et.y>1.5&&(et.y=-1.5,et.x=jt(-1,1)),et.y<-1.6&&(et.y=1.5),At.position.set(et.x*J*1.1,et.y*Rt,et.z),At.rotation.set(0,0,0),At.scale.set(1,et.l*Math.min(2.4,.35+Math.abs(dt)*.1),1),At.updateMatrix(),C.setMatrixAt(O,At.matrix)}),C.instanceMatrix.needsUpdate=!0,lt.visible=U.on&&!W&&!U.dead,lt.visible){$.unshift([U.x,U.y+.35]),$.length=Math.min($.length,Z);for(let et=0;et<Z;et++){let O=$[et];O?(O[1]+=U.speed*z*.55,At.position.set(O[0],O[1],-.5),At.scale.setScalar(1-et/Z)):At.scale.setScalar(1e-4),At.rotation.set(0,0,0),At.updateMatrix(),lt.setMatrixAt(et,At.matrix)}lt.instanceMatrix.needsUpdate=!0}for(let et of mt){if(et.g.visible=!U.on&&N<.9,!et.g.visible)continue;let O=Math.tan(r.fov*Math.PI/360)*(s-et.z);et.y+=dt*z*1.15/O,et.y>1.25&&(et.y=-1.25),et.y<-1.3&&(et.y=1.24),et.g.position.set(et.x*O*r.aspect*1.02,et.y*O,et.z),et.g.scale.setScalar(Math.max(1e-4,St(et.x*1.02,et.y,et.r/O/r.aspect,et.r/O))),et.g.rotation.x+=et.v.x*z*ut,et.g.rotation.y+=et.v.y*z*ut,et.g.rotation.z+=et.v.z*z*ut}l.intensity=Tc(2.3,1.1,N),a.intensity=Tc(1.25,.8,N),e.render(n,r),zt=Mn(zt,0,5,z)}return addEventListener("resize",wt),wt(),{low(){bt=!0,wt()},frame:at,resize:wt,game:ht,diver:h,dock(z,U,ut){G.x=z,G.y=U,G.s=ut},look(z,U){ft.x=z,ft.y=U},push(z){zt=z},avoid(z){rt=z},night(z){N=z},skin:h.skin,view(z){xt=z},twirl(){Tt=15},start(z,U){I(),Object.assign(ht,{on:!0,dead:!1,view:z,m:0,speed:7,tx:0,ty:z==="front"?Rt*.3:0,coins:0,near:0,next:1.1,nextCoin:2,time:0,vx:0,cb:U}),ht.x=0,ht.y=Rt*.9,nt=0,Tt=0,x.forEach(ut=>ut.tz=jt(-100,0))},stop(){ht.on=!1,I(),M.visible=!1},moveBy(z,U){ht.tx+=z/innerWidth*J*2,ht.ty-=U/innerHeight*Rt*2},moveTo(z,U){ht.tx=(z/innerWidth*2-1)*J,ht.ty=-(U/innerHeight*2-1)*Rt},project(){return{x:(u.position.x/J*.5+.5)*innerWidth,y:(-u.position.y/Rt*.5+.5)*innerHeight}}}}var xr=Math.PI*2,be=(i,t)=>i+Math.random()*(t-i),Zu=(i,t,e)=>Math.max(t,Math.min(e,i)),gr=(i,t,e)=>i+(t-i)*e,Xa={preto:{pt:"Preto",en:"Black",fur:"#15151c",dark:"#0b0b10",ear:"#4a3148",eye:"#fff",rim:"#8ea6ff"},frajola:{pt:"Frajola",en:"Tuxedo",fur:"#17171e",dark:"#0c0c11",ear:"#4a3148",eye:"#fff",rim:"#8ea6ff",chest:"#f3f3fa",paw:"#f3f3fa",muzzle:"#f3f3fa"},laranja:{pt:"Laranja",en:"Ginger",fur:"#e8873a",dark:"#b9622a",ear:"#f6b98a",eye:"#a4e06c",rim:"#ffdcae",stripe:"#a9531f"},cinza:{pt:"Cinza",en:"Grey",fur:"#878c9c",dark:"#62687a",ear:"#d6a6b4",eye:"#ffe24a",rim:"#d3dcff",stripe:"#585d6e"},branco:{pt:"Branco",en:"White",fur:"#f3f4fa",dark:"#c6ccdc",ear:"#f7b4c2",eye:"#6fb6ff",eye2:"#ffd23f",rim:"#c4d2ff",ring:"#7b7f92"},siames:{pt:"Siam\xEAs",en:"Siamese",fur:"#eedfc3",dark:"#4a3026",ear:"#4a3026",eye:"#7cc6ff",rim:"#fff4dc",mask:"#4a3026",paw:"#4a3026",tail:"#4a3026"}},l_={fur:"#f0c4ae",dark:"#d69c86",ear:"#f59aa2",eye:"#66b7f5",rim:"#ffe3d4",wrinkle:"#c98f7c",ring:"#2a1c1c"},Ac={nada:{pt:"Sem nada",en:"None"},gorro:{pt:"Gorro",en:"Beanie"},boina:{pt:"Boina",en:"Beret"},bone:{pt:"Bon\xE9",en:"Cap"},palha:{pt:"Chap\xE9u de palha",en:"Straw hat"},cartola:{pt:"Cartola",en:"Top hat"},farao:{pt:"Coroa de fara\xF3",en:"Pharaoh"},coroa:{pt:"Coroa",en:"Crown"}},Cc={coleira:{pt:"Coleira",en:"Collar"},cachecol:{pt:"Cachecol",en:"Scarf"},gravata:{pt:"Gravata",en:"Bow tie"},bandana:{pt:"Bandana",en:"Bandana"}},kt=(i,t,e,n,s,r,o=0)=>{i.fillStyle=r,i.beginPath(),i.ellipse(t,e,n,s,o,0,xr),i.fill()},Gt=(i,t,e,n)=>{i.strokeStyle=e,i.lineWidth=t,i.lineCap=i.lineJoin="round",i.beginPath(),n(i),i.stroke()},re=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e(i),i.fill()};function c_(i,t,e,n){let s=e||t.fur;for(let o of[-1,1])re(i,s,a=>{a.moveTo(o*23,3),a.quadraticCurveTo(o*24,-22,o*19,-37),a.quadraticCurveTo(o*17,-40,o*13,-36),a.lineTo(o*2,-17)}),e||re(i,t.ear,a=>{a.moveTo(o*18.5,-12),a.lineTo(o*17,-30),a.lineTo(o*8,-18)});if(kt(i,0,0,27,23,s),e)return;if(t.stripe)for(let o of[-7,0,7])Gt(i,3.6,t.stripe,a=>{a.moveTo(o-6,-21+Math.abs(o)*.2),a.lineTo(o-5,-13)});if(t.wrinkle)for(let o of[-18,-14.5,-11])Gt(i,1.3,t.wrinkle,a=>{a.moveTo(-8,o),a.quadraticCurveTo(3,o-4,14,o)});if(t.mask){let o=i.createRadialGradient(17,7,2,15,6,19);o.addColorStop(0,t.mask),o.addColorStop(.55,t.mask+"cc"),o.addColorStop(1,t.mask+"00"),kt(i,13,6,14,15,o)}t.muzzle&&kt(i,15,11,13,9,t.muzzle);let r=Math.sin(n*.9)>.997?.12:1;for(let[o,a]of[[-3,9.6],[14,9.4]]){t.ring&&kt(i,o,-2,a+1.4,12.6*r+1.4,t.ring);let l=o>0&&t.eye2?t.eye2:t.eye;kt(i,o,-2,a,12.6*r,"#fff"),t.eye!=="#fff"&&kt(i,o+1.6,-1,a-2.4,9.8*r,l),kt(i,o+2.6,-1,4.3,7.6*r,"#0b0b12"),kt(i,o+4,-5,1.9,2.2*r,"#fff")}kt(i,17,13,6,3,"rgba(255,130,150,.4)"),re(i,"#ff94a8",o=>{o.moveTo(18,5.5),o.lineTo(25.5,5),o.lineTo(22.5,10)});for(let[o,a]of[[8,-5],[11,0],[14,5]])Gt(i,1,"rgba(255,255,255,.8)",l=>{l.moveTo(24,o),l.lineTo(45,o+a+Math.sin(n*3)*.7)})}function h_(i,t){let e="#141226";if(t==="gorro"&&(re(i,"#e0353b",n=>{n.moveTo(-23,-15),n.bezierCurveTo(-20,-42,20,-44,25,-15)}),Gt(i,9,"#fff",n=>{n.moveTo(-22,-15),n.quadraticCurveTo(2,-21,25,-14)}),kt(i,1,-41,7,7,"#fff")),t==="boina"&&(kt(i,-1,-24,30,12,"#20264f",-.12),kt(i,-9,-28,12,4,"#4a5290",-.2),Gt(i,3.4,"#20264f",n=>{n.moveTo(-3,-34),n.lineTo(-2,-41)})),t==="bone"&&(re(i,"#2f73dd",n=>{n.moveTo(-25,-10),n.bezierCurveTo(-24,-44,24,-44,26,-15),n.quadraticCurveTo(0,-20,-25,-10)}),re(i,"#1f57b4",n=>{n.moveTo(20,-22),n.quadraticCurveTo(46,-26,52,-18),n.quadraticCurveTo(46,-11,24,-13)}),kt(i,0,-38,3.4,3.4,"#fff"),i.save(),i.translate(6,-21),i.rotate(-.1),i.fillStyle="#fff",i.font="700 13px Rubik,sans-serif",i.textAlign="center",i.fillText("CJ",0,0),i.restore()),t==="palha"){re(i,"#e2bd62",n=>{n.moveTo(-42,-7),n.quadraticCurveTo(-4,-32,-1,-48),n.quadraticCurveTo(12,-34,46,-14),n.quadraticCurveTo(4,-22,-42,-7)});for(let n of[-30,-18,-6,8,22,34])Gt(i,1.3,"#b98d35",s=>{s.moveTo(-1,-46),s.lineTo(n,-13-(n+42)*.05)});Gt(i,4,"#d8443c",n=>{n.moveTo(-15,-28),n.quadraticCurveTo(2,-25,17,-32)})}if(t==="cartola"&&(re(i,"#15151d",n=>{n.moveTo(-19,-17),n.lineTo(-22,-58),n.quadraticCurveTo(2,-64,24,-58),n.lineTo(21,-18)}),kt(i,1,-58,23,5,"#2a2c3a"),re(i,"#e0353b",n=>{n.moveTo(-20,-20),n.lineTo(-21,-31),n.quadraticCurveTo(1,-26,22,-31),n.lineTo(21,-20)}),kt(i,1,-17,33,6.5,"#15151d"),Gt(i,3,"#4a5070",n=>{n.moveTo(13,-53),n.lineTo(12,-35)})),t==="farao"){i.save(),i.beginPath(),i.moveTo(-32,34),i.bezierCurveTo(-34,-6,-28,-34,2,-34),i.bezierCurveTo(20,-34,26,-22,27,-12),i.quadraticCurveTo(6,-22,-13,-9),i.quadraticCurveTo(-14,14,-14,34),i.closePath(),i.fillStyle="#f3c437",i.fill(),i.clip();for(let n=-30;n<40;n+=9)Gt(i,4,"#2c59b8",s=>{s.moveTo(-40,n+3),s.quadraticCurveTo(-4,n-7,34,n+3)});i.restore(),Gt(i,4.5,"#f3c437",n=>{n.moveTo(-13,-9),n.quadraticCurveTo(6,-22,27,-12)}),kt(i,17,-24,3.4,5,"#e0353b",.3)}t==="coroa"&&(re(i,"#ffc83d",n=>{n.moveTo(-17,-16),n.lineTo(-22,-42),n.lineTo(-9,-31),n.lineTo(1,-47),n.lineTo(11,-31),n.lineTo(25,-42),n.lineTo(20,-16),n.quadraticCurveTo(1,-22,-17,-16)}),Gt(i,3.4,"#d99a16",n=>{n.moveTo(-17,-18),n.quadraticCurveTo(1,-24,20,-18)}),kt(i,1,-27,3.6,3.6,"#e0353b"),kt(i,-11,-25,2.8,2.8,"#2f73dd"),kt(i,13,-25,2.8,2.8,"#2f73dd"),kt(i,1,-47,2.6,2.6,"#fff"),kt(i,-22,-42,2.4,2.4,"#fff"),kt(i,25,-42,2.4,2.4,"#fff"))}function u_(i,t,e){let n=Math.sin(e*5)*2;if(t==="cachecol"){re(i,"#c4222d",s=>{s.moveTo(-10,20),s.lineTo(-20+n,50),s.lineTo(-7+n,53),s.lineTo(2,22)}),re(i,"#e0353b",s=>{s.moveTo(-6,20),s.lineTo(-12+n,44),s.lineTo(0+n,45),s.lineTo(5,22)}),Gt(i,11,"#f5f5fb",s=>{s.moveTo(-19,14),s.quadraticCurveTo(0,27,20,18)});return}if(t==="gravata"){re(i,"#e0353b",s=>{s.moveTo(3,23),s.lineTo(-11,15),s.lineTo(-10,32),s.closePath(),s.moveTo(3,23),s.lineTo(17,15),s.lineTo(17,32)}),kt(i,3,23.5,4.4,4.6,"#b8222c");return}if(t==="bandana"){re(i,"#2f73dd",s=>{s.moveTo(-18,15),s.quadraticCurveTo(0,27,20,18),s.lineTo(5,43)});for(let[s,r]of[[-6,24],[4,28],[11,25],[4,36]])kt(i,s,r,1.6,1.6,"#fff");Gt(i,5,"#1f57b4",s=>{s.moveTo(-19,14),s.quadraticCurveTo(0,27,20,18)});return}Gt(i,6,"#e0353b",s=>{s.moveTo(-19,14),s.quadraticCurveTo(0,27,20,18)}),kt(i,3,25.5,4.6,4.6,"#ffc83d"),Gt(i,1.4,"#9a6a08",s=>{s.moveTo(.5,26),s.lineTo(5.5,25)})}function Cs(i,t,e=0,n={}){let s=t.sph?l_:Xa[t.cat],r=n.leap||0,o=n.squash||0;i.save(),i.scale(1+o*.25,1-o*.3);let a=Math.sin(e*2.4)*5,l=c=>{let h=c||s.fur,u=c||s.dark,f=c||s.tail||h,d=c||s.paw;if(r){if(Gt(i,11,f,g=>{g.moveTo(-34,-30),g.bezierCurveTo(-58,-22,-64,-8+a,-84,-8+a)}),Gt(i,13,u,g=>{g.moveTo(-26,-28),g.lineTo(-44,-10),g.moveTo(16,-28),g.lineTo(38,-18)}),Gt(i,13,h,g=>{g.moveTo(-22,-26),g.lineTo(-36,-4),g.moveTo(20,-30),g.lineTo(45,-26)}),d&&(kt(i,-37,-3,7,6,d),kt(i,47,-26,7,6,d)),kt(i,-4,-35,40,18,h,-.18),!c){if(s.stripe)for(let g of[-26,-14,-2])Gt(i,4.5,s.stripe,x=>{x.moveTo(g,-46-g*.18),x.lineTo(g-2,-32-g*.18)});s.chest&&kt(i,14,-30,14,11,s.chest,-.3)}}else if(Gt(i,11.5,f,g=>{g.moveTo(-33,-30),g.bezierCurveTo(-52,-38,-52,-62,-44+a*.4,-80+Math.abs(a)*.3)}),Gt(i,13,u,g=>{g.moveTo(-14,-18),g.lineTo(-12,-6),g.moveTo(14,-18),g.lineTo(14,-6)}),Gt(i,14,h,g=>{g.moveTo(-28,-20),g.lineTo(-30,-7),g.moveTo(22,-20),g.lineTo(25,-7)}),d&&(kt(i,-30,-5,9,6,d),kt(i,27,-5,9,6,d)),kt(i,-5,-33,38,23,h),!c){if(s.stripe)for(let g of[-26,-15,-4])Gt(i,5,s.stripe,x=>{x.moveTo(g,-50),x.quadraticCurveTo(g+5,-42,g+1,-32)});if(s.wrinkle)for(let g of[-22,-14,2])Gt(i,1.5,s.wrinkle,x=>{x.moveTo(g,-46),x.lineTo(g+4,-36)});s.chest&&kt(i,17,-28,14,18,s.chest,.15)}i.save(),i.translate(r?32:24,r?-56:-66),i.rotate(r?-.16:0),c_(i,s,c,e),c||(u_(i,t.sph?"coleira":t.neck,e),t.sph||h_(i,t.hat)),i.restore()};n.flat||(i.save(),i.translate(-2,-1.8),l(s.rim),i.restore()),l(),i.restore()}var In=[{id:"cidade",pt:"Cidade",en:"City",sky:["#060a26","#121c55","#2b3a86"],b:["#3b3a63","#34406e","#443c62"],far:"#1b2a66",trim:"#8a92cf",win:["#ffb74a","#ffe08a"]},{id:"rio",pt:"Rio de Janeiro",en:"Rio de Janeiro",sky:["#050b28","#10215c","#2a3f88"],b:["#5d5636","#6b3a56","#2b5f63","#3c4a80"],far:"#1c2458",trim:"#c9b98a",win:["#ffb74a","#ffe08a"]},{id:"vegas",pt:"Las Vegas",en:"Las Vegas",sky:["#0d0626","#2e0f52","#6a2470"],b:["#463c6e","#54407a","#3c3868"],far:"#2a1740",trim:"#a88be0",win:["#ffc24a","#ffe793"]},{id:"japao",pt:"Jap\xE3o",en:"Japan",sky:["#070a28","#231a5e","#5a3479"],b:["#5b3b4a","#57384a","#3c4a78"],far:"#33235e",trim:"#dba7b4",win:["#ffb54a","#ffdf7e"]},{id:"egito",pt:"Egito",en:"Egypt",sky:["#1d2458","#6a4a7c","#e69457"],b:["#a58a5e","#93794f","#b39568"],far:"#a9683f",trim:"#efdcb0",win:["#ffb74a","#ffd97e"]},{id:"paris",pt:"Paris",en:"Paris",sky:["#070a2a","#171a58","#3b3580"],b:["#6b655e","#5b5674","#706a60"],far:"#2a2c66",trim:"#d8cdb8",win:["#ffb74a","#ffe392"]},{id:"ny",pt:"Nova York",en:"New York",sky:["#050a26","#141b56","#33357e"],b:["#6b3a34","#3d4664","#5b4430"],far:"#1e2560",trim:"#c78a72",win:["#ffb74a","#ffe08a"]}],Wa=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function Rc(i){return()=>(i=i*16807%2147483647)/2147483647}function f_(i,t,e,n){let s=(r,o,a,l)=>{let c=i.createLinearGradient(0,r,0,o);return c.addColorStop(0,a),c.addColorStop(1,l),c};if(t==="rio"){re(i,"#172052",a=>{a.moveTo(e*.5,n),a.bezierCurveTo(e*.53,n*.34,e*.72,n*.3,e*.78,n)}),Gt(i,2,"#4a5ba8",a=>{a.moveTo(e*.5,n),a.bezierCurveTo(e*.53,n*.34,e*.72,n*.3,e*.78,n)}),re(i,"#1a2458",a=>{a.moveTo(e*.8,n),a.bezierCurveTo(e*.82,n*.02,e*.93,n*.02,e*.99,n)}),Gt(i,2,"#4a5ba8",a=>{a.moveTo(e*.8,n),a.bezierCurveTo(e*.82,n*.02,e*.93,n*.02,e*.99,n)}),Gt(i,1.2,"#7c8cd0",a=>{a.moveTo(e*.635,n*.48),a.quadraticCurveTo(e*.76,n*.42,e*.882,n*.27)}),kt(i,e*.76,n*.405,5,4,"#ffd66e");let r=Rc(9),o=["#8a4a63","#4a5f96","#8c6a44","#3f7a7c","#6d4a8c","#93594a"];for(let a=0;a<13;a++)for(let l=0;l<30;l++){let c=l*17+a%2*8+r()*5,h=n-40-150*Math.sin(Math.min(1,c/(e*.42))*Math.PI),u=n-a*14;u<h||c>e*.44||(i.fillStyle=o[r()*6|0],i.fillRect(c,u-13,16,12),i.fillStyle="rgba(8,12,44,.42)",i.fillRect(c,u-13,16,12),r()<.5&&(i.fillStyle="#ffc65a",i.fillRect(c+5,u-9,4,4)))}}if(t==="japao"){re(i,s(n*.1,n,"#cfc8f2","#54408c"),o=>{o.moveTo(e*.06,n),o.quadraticCurveTo(e*.3,n*.55,e*.39,n*.14),o.lineTo(e*.5,n*.14),o.quadraticCurveTo(e*.58,n*.55,e*.84,n)}),re(i,"#f4f1ff",o=>{o.moveTo(e*.39,n*.14),o.lineTo(e*.5,n*.14),o.lineTo(e*.553,n*.42),o.lineTo(e*.51,n*.34),o.lineTo(e*.47,n*.47),o.lineTo(e*.43,n*.35),o.lineTo(e*.38,n*.46),o.lineTo(e*.335,n*.42)});let r=e*.9;for(let o=0;o<9;o++){let a=n-o*n*.095,l=a-n*.095,c=30*(1-o/9.5)+3,h=30*(1-(o+1)/9.5)+3;Gt(i,3,o%2?"#f2ece6":"#e2453f",u=>{u.moveTo(r-c,a),u.lineTo(r-h,l),u.moveTo(r+c,a),u.lineTo(r+h,l),u.moveTo(r-c,a),u.lineTo(r+h,l),u.moveTo(r+c,a),u.lineTo(r-h,l)})}Gt(i,2.4,"#f2ece6",o=>{o.moveTo(r,n*.145),o.lineTo(r,4)}),kt(i,r,4,3.4,3.4,"#ff4b4b")}if(t==="egito")for(let[r,o]of[[.22,1],[.55,.66],[.82,.85]]){let a=e*.3*o,l=n*.82*o,c=e*r;re(i,"#dc9d59",h=>{h.moveTo(c-a*.5,n),h.lineTo(c,n-l),h.lineTo(c+a*.14,n)}),re(i,"#a96a3c",h=>{h.moveTo(c+a*.14,n),h.lineTo(c,n-l),h.lineTo(c+a*.5,n)});for(let h=14;h<l;h+=14)Gt(i,1,"rgba(110,60,30,.3)",u=>{u.moveTo(c-a*.5*h/l,n-l+h),u.lineTo(c+a*.14*h/l,n-l+h)})}if(t==="paris"){let r=e*.52,o=a=>5+62*Math.pow(a,2.3);i.save(),re(i,s(0,n,"#ffd98c","#b9793a"),a=>{a.moveTo(r-2,16);for(let l=0;l<=20;l++)a.lineTo(r-o(l/20),16+(n-16)*l/20);a.quadraticCurveTo(r,n*.66,r+o(1),n);for(let l=20;l>=0;l--)a.lineTo(r+o(l/20),16+(n-16)*l/20)}),i.clip();for(let a=20;a<n;a+=9)Gt(i,1,"rgba(90,45,20,.42)",l=>{l.moveTo(r-70,a),l.lineTo(r+70,a+26),l.moveTo(r+70,a),l.lineTo(r-70,a+26)});i.restore();for(let a of[.36,.64]){i.fillStyle="#8a5226";let l=o(a)+5;i.fillRect(r-l,16+(n-16)*a,l*2,6)}Gt(i,2.4,"#ffd98c",a=>{a.moveTo(r,18),a.lineTo(r,2)}),kt(i,r,3,3,3,"#ff5a5a")}if(t==="ny"){let r=e*.16,o=n*.5,a="#5fae94",l="#458a76";i.fillStyle="#4a4a7c",i.fillRect(r-34,n-o*.62,68,o),i.fillRect(r-42,n-o*.66,84,12);let c=n-o*.66;re(i,a,u=>{u.moveTo(r-21,c),u.quadraticCurveTo(r-17,c-66,r-10,c-92),u.lineTo(r+11,c-92),u.quadraticCurveTo(r+18,c-60,r+21,c)});for(let u of[-9,0,9])Gt(i,2,l,f=>{f.moveTo(r+u*.5,c-84),f.lineTo(r+u*1.3,c-3)});Gt(i,9,a,u=>{u.moveTo(r+9,c-86),u.lineTo(r+25,c-138)}),kt(i,r+1,c-104,10,12,a);for(let u=-3;u<=3;u++)Gt(i,2.6,a,f=>{f.moveTo(r+1+u*2,c-112),f.lineTo(r+1+u*6,c-127+Math.abs(u)*2.4)});re(i,"#c98a2c",u=>{u.rect(r+21,c-147,10,9)}),kt(i,r+26,c-154,6,9,"#ffcf5a"),i.fillStyle=a,i.fillRect(r-25,c-78,13,21);let h=e*.72;i.fillStyle="#3a3f86",i.fillRect(h-34,n*.42,68,n),i.fillRect(h-25,n*.27,50,n),re(i,"#d9dcff",u=>{u.moveTo(h-20,n*.28),u.quadraticCurveTo(h-15,n*.12,h,n*.06),u.quadraticCurveTo(h+15,n*.12,h+20,n*.28)}),Gt(i,3,"#d9dcff",u=>{u.moveTo(h,n*.08),u.lineTo(h,2)});for(let u=0;u<40;u++)i.fillStyle="#ffcf6e",i.fillRect(h-22+u%5*10,n*.33+(u/5|0)*17,4,7)}if(t==="vegas"){let r=e*.3;i.save(),i.shadowColor="#ff5ad0",i.shadowBlur=16,Gt(i,4,"#ff7ad9",a=>{a.arc(r,n*.6,n*.36,0,xr)});for(let a=0;a<12;a++){let l=a/12*xr;Gt(i,1.4,"#a34ad0",c=>{c.moveTo(r,n*.6),c.lineTo(r+Math.cos(l)*n*.36,n*.6+Math.sin(l)*n*.36)}),kt(i,r+Math.cos(l)*n*.36,n*.6+Math.sin(l)*n*.36,6,6,a%2?"#ffd23f":"#5ae0ff")}i.restore(),i.fillStyle="#3b1d5e";let o=e*.76;re(i,"#4a2470",a=>{a.moveTo(o-60,n),a.lineTo(o,n*.3),a.lineTo(o+60,n)}),Gt(i,2.5,"#ffd23f",a=>{a.moveTo(o-60,n),a.lineTo(o,n*.3),a.lineTo(o+60,n)}),re(i,s(0,n*.3,"rgba(255,246,190,0)","rgba(255,246,190,.34)"),a=>{a.moveTo(o,n*.3),a.lineTo(o-34,-n),a.lineTo(o+34,-n)})}}var wc={};function d_(i,t,e){let n=i+"|"+t+"|"+e;if(wc[n])return wc[n];let s=In[i],r=Rc(77+i*13),o=Wa(t,e),a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,e);l.addColorStop(0,s.sky[0]),l.addColorStop(.5,s.sky[1]),l.addColorStop(1,s.sky[2]),a.fillStyle=l,a.fillRect(0,0,t,e);for(let y=0;y<t*e/5200;y++){a.globalAlpha=r()*.8+.1;let _=r()<.08?1.6:.9;kt(a,r()*t,r()*e*.62,_,_,"#fff")}a.globalAlpha=1;let c=t*.78,h=e*.24,u=Math.min(58,e*.085),f=a.createRadialGradient(c,h,u*.8,c,h,u*5);f.addColorStop(0,"rgba(210,222,255,.42)"),f.addColorStop(1,"rgba(210,222,255,0)"),a.fillStyle=f,a.fillRect(0,0,t,e),kt(a,c,h,u,u,"#f2f4ff");for(let[y,_,D]of[[-.3,.15,.28],[.05,.3,.2],[.35,-.3,.14],[-.1,-.35,.12]])kt(a,c+y*u,h+_*u,D*u,D*u,"rgba(170,182,226,.5)");let d=Math.round(e*.5),g=Wa(720,d);f_(g.getContext("2d"),s.id,720,d);let x=1400,m=Math.round(e*.42),p=Wa(x,m),S=p.getContext("2d");for(let y=0;y<2;y++){let _=-20;for(S.globalAlpha=y?1:.55;_<x;){let D=46+r()*66,C=m*(y?.22+r()*.4:.45+r()*.5);S.fillStyle=s.far,S.fillRect(_,m-C,D,C),S.fillStyle="rgba(255,255,255,.1)",S.fillRect(_,m-C,D,2);for(let L=m-C+10;L<m;L+=14)for(let P=_+7;P<_+D-8;P+=12)r()<.2&&(S.fillStyle=s.win[r()*2|0],S.globalAlpha=y?.75:.35,S.fillRect(P,L,5,7),S.globalAlpha=y?1:.55);_+=D+r()*14}}return S.globalAlpha=1,wc[n]={sky:o,lm:g,far:p,FW:x,fh:m,lh:d}}function Ic(i,t,e,n,s){let r=d_(t,e,n);i.drawImage(r.sky,0,0);let o=1500,a=-(s*.1%o);for(let c=-1;c<3;c++)i.drawImage(r.lm,a+c*o+(e>900?380:60),n-r.lh-n*.13);let l=-(s*.28%r.FW);for(let c=l-r.FW;c<e;c+=r.FW)i.drawImage(r.far,Math.round(c),n-r.fh)}function _r(i,t,e,n){let s=In[i],r=Rc(n),o=40,a=Wa(t+o*2,e+o),l=a.getContext("2d");l.translate(o,o),r(),r(),r();let c=s.b[r()*s.b.length|0],h=l.createLinearGradient(0,0,t,0);h.addColorStop(0,"rgba(0,0,0,.28)"),h.addColorStop(.14,"rgba(0,0,0,0)"),h.addColorStop(.86,"rgba(255,255,255,.05)"),h.addColorStop(1,"rgba(255,255,255,.16)"),l.fillStyle=c,l.fillRect(0,0,t,e);for(let x=8;x<e;x+=8)l.fillStyle="rgba(0,0,0,.05)",l.fillRect(0,x,t,1);l.fillStyle=h,l.fillRect(0,0,t,e);let u=Math.max(2,Math.round((t-16)/38)),f=(t-8)/u,d=s.id==="rio"||s.id==="paris",g=s.id==="egito";for(let x=30,m=0;x<e;x+=48,m++){for(let p=0;p<u;p++){let S=4+f*p+f/2-11,y=r()<.32,_=s.win[r()*2|0];if(y){let D=l.createRadialGradient(S+11,x+14,6,S+11,x+14,34);D.addColorStop(0,_+"66"),D.addColorStop(1,_+"00"),l.fillStyle=D,l.fillRect(S-24,x-20,70,70)}if(l.fillStyle="rgba(0,0,0,.35)",l.fillRect(S-2,x-2,26,32),l.fillStyle=y?_:"#141a44",l.fillRect(S,x,22,28),l.fillStyle=y?"rgba(140,70,10,.55)":"rgba(110,130,210,.28)",l.fillRect(S+10,x,2,28),l.fillRect(S,x+13,22,2),y&&r()<.2&&(kt(l,S+14,x+17,3.6,4.4,"rgba(60,24,6,.8)"),l.fillStyle="rgba(60,24,6,.8)",l.fillRect(S+9.5,x+21,9,7)),g&&r()<.3)for(let D=0;D<5;D++)l.fillStyle=D%2?"#fff":["#e0353b","#2f9e6a","#e8962a"][(p+m)%3],l.fillRect(S-5+D*6.4,x-5,6.4,11);if(s.id==="paris"&&r()<.45){l.fillStyle="#26262f",l.fillRect(S-3,x+24,28,7);for(let D=0;D<4;D++)kt(l,S+2+D*6,x+23,2.6,2.6,D%2?"#ff6d84":"#fff")}}if(d&&m%2===1){l.strokeStyle="rgba(230,230,250,.5)",l.lineWidth=1.2,l.beginPath();for(let p=12;p<=t-12;p+=6)l.moveTo(p,x+18),l.lineTo(p,x+32);l.moveTo(12,x+18),l.lineTo(t-12,x+18),l.stroke(),l.fillStyle="rgba(0,0,0,.35)",l.fillRect(8,x+32,t-16,3)}}if(s.id==="japao"&&r()<.7){Gt(l,1.5,"#1b1230",x=>{x.moveTo(0,10),x.quadraticCurveTo(t/2,26,t,10)});for(let x=14;x<t-6;x+=22){let m=14+Math.sin(x/t*Math.PI)*8+6,p=l.createRadialGradient(x,m,2,x,m,17);p.addColorStop(0,"#ff5a4a99"),p.addColorStop(1,"#ff5a4a00"),l.fillStyle=p,l.fillRect(x-18,m-18,36,36),kt(l,x,m,6.5,7.5,"#f2473c"),l.fillStyle="#2a1230",l.fillRect(x-3,m-9,6,2.4),l.fillRect(x-3,m+7,6,2.4)}}if(s.id==="vegas"&&r()<.75){let x=["BAR","777","CLUB"][r()*3|0],m=["#7af4ff","#ffe27a","#ff8ae0"][r()*3|0],p=t/2;l.fillStyle="#0c0a1c",l.beginPath(),l.roundRect(p-34,76,68,30,6),l.fill(),l.save(),l.shadowColor=m,l.shadowBlur=14,l.fillStyle=m,l.font="800 20px Rubik,sans-serif",l.textAlign="center",l.fillText(x,p,98),l.fillText(x,p,98),l.restore()}if(s.id==="ny"&&r()<.55&&Gt(l,1.6,"rgba(10,8,20,.75)",x=>{for(let m=60;m<e;m+=96)x.moveTo(t-58,m),x.lineTo(t-6,m),x.moveTo(t-58,m-12),x.lineTo(t-6,m-12),x.moveTo(t-58,m-12),x.lineTo(t-58,m),x.moveTo(t-50,m),x.lineTo(t-14,m+48),x.moveTo(t-58,m+48),x.lineTo(t-6,m+48)}),l.fillStyle=s.trim,l.fillRect(-7,-4,t+14,9),l.fillStyle="rgba(255,255,255,.55)",l.fillRect(-7,-4,t+14,2),l.fillStyle="rgba(0,0,0,.3)",l.fillRect(-3,5,t+6,4),r()<.55){let x=t*(.3+r()*.4),m=l.createLinearGradient(0,4,0,62);m.addColorStop(0,"rgba(255,248,214,.5)"),m.addColorStop(1,"rgba(255,248,214,0)"),re(l,m,p=>{p.moveTo(x-9,6),p.lineTo(x+9,6),p.lineTo(x+27,62),p.lineTo(x-27,62)}),l.fillStyle="#fffbe6",l.fillRect(x-11,3,22,4)}return{cv:a,P2:o}}function Pc(i,t,e,n,s,r=1){i.save(),i.translate(t,e+Math.sin(s*3+t)*3),i.scale(r,r);let o=i.createRadialGradient(0,0,2,0,0,24);o.addColorStop(0,n?"rgba(255,205,90,.5)":"rgba(150,205,255,.42)"),o.addColorStop(1,"rgba(150,205,255,0)"),i.fillStyle=o,i.fillRect(-25,-25,50,50);let a=n?"#ffb52e":"#7fb7ea";re(i,n?"#e08a12":"#4a86c8",c=>{c.moveTo(-9,0),c.lineTo(-18,-7),c.lineTo(-15,0),c.lineTo(-18,7)}),kt(i,1,0,12,6.4,a),kt(i,1,1.8,10,3.6,n?"#ffd97a":"#c4e2fb"),kt(i,7.5,-1.4,2.4,2.4,"#fff"),kt(i,8.1,-1.4,1.2,1.2,"#0c1030"),i.restore()}function p_(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(s,1);let r=Math.sin(n*14);kt(i,0,0,15,8,"#7b8296",-.15),re(i,"#5a6076",o=>{o.moveTo(-12,1),o.lineTo(-25,4),o.lineTo(-13,6)}),kt(i,13,-7,6.4,6,"#4f9a86"),re(i,"#ffb052",o=>{o.moveTo(19,-8),o.lineTo(25,-5),o.lineTo(18,-4)}),kt(i,15,-8,1.6,1.6,"#fff"),re(i,"#a3aabd",o=>{o.moveTo(-7,-3),o.quadraticCurveTo(-3,-24*r,-15,-27*r),o.quadraticCurveTo(6,-16*r,8,-2)}),i.restore()}function $u(i,{getLook:t,getWorld:e,sfx:n,ev:s,T:r,reduce:o}){let a=i.getContext("2d"),l=960,c=540,h=1,u=1,f=1500,d=860,g=170,x,m,p,S,y,_,D,C,L=0,P,M="idle",v=0,T=null,B,V=1,H=0,Q=[],Z=-1,lt=!1,$=1,mt=()=>c*.62;function bt(){let nt=i.getBoundingClientRect();nt.width&&(u=Math.min(devicePixelRatio||1,2),i.width=nt.width*u,i.height=nt.height*u,c=nt.width<700?720:600,h=nt.height/c,l=Math.ceil(nt.width/h),x&&Rt(!1))}function Et(){let nt=x[x.length-1],Tt=x.length,N=e(),G=Math.min(1,Tt/26),w=nt?Math.round(be(gr(190,118,G),gr(260,180,G))):300,ft=nt?be(74,gr(130,215,G)):0,rt=nt?nt.x+nt.w+ft:-70,St=nt?Zu(nt.y+be(-88,78),mt()-130,mt()+90):mt(),ht={x:rt,y:St,w,n:Tt,crack:Tt>3&&Math.random()<.16+G*.14?0:null,fall:0,hang:Tt>5&&Math.random()<.14};if(ht.hang?(ht.w=130,ht.crack=null,ht.y0=ht.y-40,ht.y=ht.y0):ht.img=_r(N,w,Math.ceil(c-(mt()-130))+40,V=(V*48271+7)%2147483647),x.push(ht),nt){let At=nt.x+nt.w+ft/2,wt=Math.min(nt.y,St)-be(95,150);if(Math.random()<.72){let I=1+(Math.random()*3|0);for(let b=0;b<I;b++)m.push({x:At+(b-(I-1)/2)*36,y:wt+Math.abs(b-(I-1)/2)*9,gold:!1})}else Math.random()<.4&&m.push({x:At,y:wt-55,gold:!0});Tt>4&&Math.random()<.2+G*.2&&p.push({x:At+60,y:wt-be(30,70),x0:At,v:be(26,52),d:-1})}}function Ht(){let nt=C;P=nt<2?0:Math.round(be(-1,1)*Math.min(5,1+nt/5)),s.wind?.(P)}function Rt(nt=!0){x=[],m=[],p=[],S=[],y=[],C=0,V=1+Math.random()*1e6|0;for(let Tt=0;Tt<7;Tt++)Et();_={x:120,y:x[0].y,vx:0,vy:0,on:0,a:0,sq:0,dead:!1,dx:0},D=_.x-l*.24,B={x:-260,on:!1},T=null,M="idle",Ht(),s.score?.(0)}let J=(nt,Tt)=>{let N=Math.hypot(nt,Tt);if(N<14)return null;let G=Math.min(N,g)/N,w=d/g;return[nt*G*w,Tt*G*w,Math.min(N,g)/g]};function pt(nt){if(!(_.on===null||_.dead)){_.vx=nt[0],_.vy=nt[1],_.on=null,_.sq=-.5,M="play",n("jump");for(let Tt=0;Tt<6;Tt++)S.push({x:_.x,y:_.y,vx:be(-90,40),vy:be(-70,0),l:.5,c:"#dfe6ff",r:be(2,5)});s.jump?.()}}function Dt(nt){if(_.dead)return;_.dead=!0,H=o?0:12,n("meow");let Tt=_;setTimeout(()=>{_===Tt&&(M="over",s.over?.({score:C,why:nt}))},750)}function xt(nt){let Tt=x[nt],N=Math.max(0,nt-_.max||nt);_.on=nt,_.y=Tt.y,_.vx=_.vy=0,_.a=0,_.sq=1;let G=Math.max(0,nt-(_.max||0));_.max=Math.max(_.max||0,nt),_.dx=_.x-Tt.x,G?(C+=G,s.score?.(C),y.push({x:_.x,y:_.y-120,l:1,s:G>1?`+${G} ${r("pulo duplo!","double jump!")}`:"+1"}),n("land"),Ht()):n("land");for(let w=0;w<8;w++)S.push({x:_.x+be(-24,24),y:_.y,vx:be(-110,110),vy:be(-60,-5),l:.45,c:"#cfd6f5",r:be(2,5)});for(Tt.crack===0&&(Tt.crack=.001);x.length<nt+7;)Et();C>=6&&(B.on=!0,B.roof=nt,B.x=_.x-330,B.v=Math.min(96,40+C*1.6),B.said||(B.said=!0,y.push({x:_.x-120,y:_.y-150,l:2,s:r("Volta aqui!","Come back!")})))}function Nt(nt){v+=nt,_.sq=gr(_.sq,0,1-Math.exp(-9*nt)),H=Math.max(0,H-nt*30);for(let G of x){if(G.hang){let w=G.y0+Math.sin(v*1.1+G.n)*34;_.on===G.n&&(_.y+=w-G.y),G.y=w}G.crack&&(G.crack+=nt/3.2,G.crack>=1&&!G.fall&&(G.fall=1,n("crack"),_.on===G.n&&(_.on=null,_.vy=30))),G.fall&&(G.fv=(G.fv||0)+1300*nt,G.y+=G.fv*nt)}if(_.on===null){let G=_.y;if(_.vy+=f*nt,_.vx+=(_.dead?0:P*26)*nt,_.x+=_.vx*nt,_.y+=_.vy*nt,_.a=_.dead?_.a+nt*7:Math.atan2(_.vy,Math.max(220,Math.abs(_.vx)))*.6,!_.dead){for(let w of x){if(w.fall)continue;if(_.x>w.x-16&&_.x<w.x+w.w+16&&_.vy>0&&G<=w.y+6&&_.y>=w.y){_.x=Zu(_.x,w.x+6,w.x+w.w-6),xt(w.n);break}!w.hang&&_.x+26>w.x&&_.x<w.x+30&&_.y>w.y+14&&_.vx>0&&(_.vx=-70,_.x=w.x-27,n("bump"),Dt("wall"))}for(let w of p)if(!w.hit&&Math.hypot(w.x-_.x-10,w.y-_.y+45)<38){w.hit=!0;for(let ft=0;ft<10;ft++)S.push({x:w.x,y:w.y,vx:be(-130,130),vy:be(-130,60),l:.9,c:"#a3aabd",r:be(2,5)});_.vx*=.35,_.vy=Math.max(_.vy,60),n("coo"),y.push({x:w.x,y:w.y-30,l:1,s:r("Sai, pombo!","Shoo, pigeon!")})}}_.y>c+200&&!_.dead&&Dt("fall")}else B.on&&_.dead;B.on&&!_.dead&&_.on!==null&&(B.x+=B.v*nt,B.x>_.x-58&&(_.on=null,_.vy=-420,_.vx=90,Dt("sphynx")));for(let G=m.length-1;G>=0;G--){let w=m[G];if(Math.hypot(w.x-_.x-6,w.y-_.y+42)<46&&!_.dead){let ft=w.gold?5:1;L+=ft,s.fish?.(ft),n(w.gold?"gold":"coin"),y.push({x:w.x,y:w.y-14,l:.8,s:"+"+ft,f:1}),m.splice(G,1)}else w.x<D-80&&m.splice(G,1)}for(let G of p)G.x+=G.v*G.d*nt,Math.abs(G.x-G.x0)>70&&(G.d=-Math.sign(G.x-G.x0)),G.hit&&(G.y-=160*nt);for(let G of S)G.l-=nt,G.x+=G.vx*nt,G.y+=G.vy*nt,G.vy+=240*nt;S=S.filter(G=>G.l>0);for(let G of y)G.l-=nt,G.y-=34*nt;y=y.filter(G=>G.l>0);let Tt=_.x-l*(l<560?.2:.24)+(_.on===null?Math.max(0,_.vx)*.06:0);_.dead||(D=gr(D,Tt,1-Math.exp(-5*nt)));let N=e();if(N!==Z){Z=N,Q=["japao","paris","ny"].includes(In[N].id)?[...Array(34)].map(()=>({x:Math.random(),y:Math.random(),s:be(.5,1.2),p:be(0,6)})):[];for(let G of x)G.hang||(G.img=_r(N,G.w,Math.ceil(c-(mt()-130))+40,G.n*991+17))}}function zt(){let nt=e(),Tt=In[nt].id;a.setTransform(u*h,0,0,u*h,0,0),a.imageSmoothingQuality="high",Ic(a,nt,l,c,D+200),H&&a.translate(be(-H,H)*.5,be(-H,H)*.5),a.save(),a.translate(-D,0);for(let N of x){if(N.x>D+l+60||N.x+N.w<D-80)continue;if(N.hang){Gt(a,1.6,"rgba(210,215,240,.65)",w=>{for(let ft of[16,N.w-16])w.moveTo(N.x+ft,N.y),w.lineTo(N.x+N.w/2+(ft-N.w/2)*.45,-20)}),a.fillStyle="#b4502c",a.fillRect(N.x,N.y-2,N.w,13),a.fillStyle="#e07b45",a.fillRect(N.x,N.y-2,N.w,4);for(let w=8;w<N.w;w+=16)kt(a,N.x+w,N.y+7,1.7,1.7,"#5a2412");continue}let G=N.crack>.45&&!N.fall&&!o?be(-1.6,1.6):0;a.drawImage(N.img.cv,Math.round(N.x-N.img.P2+G),Math.round(N.y-N.img.P2)),N.crack!==null&&Gt(a,3,"#0d0a1c",w=>{let ft=N.x+N.w*.5,rt=.6+Math.min(1,N.crack)*.7;for(let[St,ht]of[[-34,1],[6,-1],[38,1]])w.moveTo(ft+St,N.y),w.lineTo(ft+St+9*ht,N.y+13*rt),w.lineTo(ft+St-2*ht,N.y+24*rt),w.lineTo(ft+St+8*ht,N.y+40*rt)})}for(let N of m)Pc(a,N.x,N.y,N.gold,v);for(let N of p)p_(a,N.x,N.y,v,N.d);if(B.on&&_.on!==null&&B.x>D-120){let N=x[_.on];a.save(),a.translate(Math.max(B.x,N.x-60),(B.x<N.x?Math.min(N.y,N.y-0):N.y)+(B.x<N.x-10?-Math.sin((N.x-B.x)*.02)*40:0)),a.translate(B.x-Math.max(B.x,N.x-60),0),a.scale(.74,.74),Cs(a,{sph:!0},v*2,{leap:B.x<N.x-10?1:0}),a.restore()}if(T&&_.on!==null){let N=J(T.dx,T.dy),G=_.x+6-T.dx*.62,w=_.y-34-T.dy*.62;if(a.setLineDash([6,7]),Gt(a,2.4,"rgba(255,255,255,.85)",ft=>{ft.moveTo(_.x+6,_.y-34),ft.lineTo(G,w)}),a.setLineDash([]),Gt(a,3.4,"#fff",ft=>{ft.arc(G,w,19,0,xr)}),N)for(let ft=1;ft<=10;ft++){let rt=ft*.062,St=_.x+N[0]*rt+.5*P*26*rt*rt,ht=_.y-36+N[1]*rt+.5*f*rt*rt;a.globalAlpha=1-ft*.075,kt(a,St,ht,5.4-ft*.28,5.4-ft*.28,"#fff")}a.globalAlpha=1}if(a.save(),a.translate(_.x,_.y),a.scale(.74,.74),_.on===null&&(a.translate(0,-34),a.rotate(_.a),a.translate(0,34)),Cs(a,t(),v,{leap:_.on===null?1:0,squash:T?.35*Math.min(1,Math.hypot(T.dx,T.dy)/g):_.sq*.7}),a.restore(),M==="idle"&&!T){let N=v*.55%1,G=Math.min(1,N*1.7),w=_.x+6-72*G,ft=_.y-34+58*G;a.globalAlpha=N>.85?(1-N)/.15:Math.max(0,Math.min(1,G*4-.6)),a.setLineDash([6,7]),Gt(a,2.4,"#fff",rt=>{rt.moveTo(_.x+6,_.y-34),rt.lineTo(w,ft)}),a.setLineDash([]),Gt(a,3.4,"#fff",rt=>{rt.arc(w,ft,19,0,xr)}),kt(a,w,ft,9,9,"rgba(255,255,255,.85)"),a.globalAlpha=1}for(let N of S)a.globalAlpha=Math.min(1,N.l*2),kt(a,N.x,N.y,N.r,N.r,N.c);a.globalAlpha=1,a.textAlign="center";for(let N of y)a.globalAlpha=Math.min(1,N.l*2),a.font="26px Bagel,sans-serif",a.lineWidth=6,a.strokeStyle="#0b1038",a.lineJoin="round",a.strokeText(N.s,N.x,N.y),a.fillStyle=N.f?"#9fd2ff":"#fff",a.fillText(N.s,N.x,N.y);a.globalAlpha=1,a.restore();for(let N of Q){o||(N.y+=N.s*.0016,N.x+=P*4e-4+Math.sin(v+N.p)*4e-4,N.y>1&&(N.y=0,N.x=Math.random()));let G=(N.x%1+1)%1*l,w=N.y*c;Tt==="ny"?kt(a,G,w,2*N.s,2*N.s,"rgba(255,255,255,.85)"):kt(a,G,w,5*N.s,2.6*N.s,Tt==="japao"?"#ffb0cc":"#e0822c",v+N.p)}}return{resize:bt,reset:Rt,get state(){return M},get score(){return C},wind:()=>P,frame(nt){Nt(Math.min(nt,.034)),zt()},near(nt,Tt){return _.on!==null&&Math.hypot(nt/h-(_.x-D),Tt/h-(_.y-34))<150},aimStart(nt,Tt){return _.on===null||_.dead?!1:(T={sx:nt,sy:Tt,dx:0,dy:0},!0)},aimMove(nt,Tt){T&&(T.dx=(T.sx-nt)/h,T.dy=(T.sy-Tt)/h)},aimEnd(){if(!T)return;let nt=J(T.dx,T.dy);T=null,nt&&pt(nt)},aimCancel(){T=null},aimSet(nt,Tt){_.on!==null&&!_.dead&&(T={sx:0,sy:0,dx:nt,dy:Tt})},get aim(){return T},dbg:{get cat(){return _},get roofs(){return x},vel:J,G:f,launch:pt,get sph(){return B},setScore(nt){C=nt}}}}var ki=Math.PI*2,Re=(i,t)=>i+Math.random()*(t-i),qa=(i,t,e)=>Math.max(t,Math.min(e,i)),Ju=i=>i[Math.random()*i.length|0],Le=.72,Ya={tio:{pt:"Tio do churrasco",en:"Barbecue uncle",say:["Aqui n\xE3o!!","Not here!!"]},pirata:{pt:"Pirata",en:"Pirate",say:["Mais fogo!!","More fire!!"]},vampiro:{pt:"Vampiro",en:"Vampire",say:["Sem alho, por favor","No garlic, please"]},zumbi:{pt:"Zumbi",en:"Zombie",say:["Chuuurrasco...","Baaarbecue..."]},neide:{pt:"Neide",en:"Neide",say:["Tira o p\xE9 da minha horta!","Get off my garden!"]}},yr={espeto:{img:"e",max:4,pt:["Espeto girat\xF3rio","Mais um espeto rodando em volta da churrasqueira."],en:["Spinning skewer","One more skewer circling the grill."]},peixe:{img:"metralha",max:4,pt:["Metralhadora de peixe","Dispara peixes sem parar no vegetal mais perto."],en:["Fish machine gun","Keeps firing fish at the closest veggie."]},fogo:{img:"f",max:5,pt:["Fogo alto","O hamb\xFArguer bate 45% mais forte."],en:["High heat","Burgers hit 45% harder."]},mao:{img:"lanche",max:5,pt:["M\xE3o r\xE1pida","O tio arremessa 25% mais r\xE1pido."],en:["Quick hands","Throws 25% faster."]},duplo:{img:"d",max:3,pt:["Rodada dupla","Mais um hamb\xFArguer em cada arremesso."],en:["Double order","One more burger per throw."]},cao:{img:"cachorro",max:4,pt:["Caramelo de guarda","O caramelo corre atr\xE1s dos vegetais e morde."],en:["Caramel on guard","The dog chases veggies and bites them."]},tempero:{img:"t",max:4,pt:["Tempero forte","A chuva de brasa recarrega 30% mais r\xE1pido."],en:["Strong seasoning","Ember rain recharges 30% faster."]},lanche:{img:"h",max:99,pt:["Lanch\xE3o","Recupera toda a vida e aumenta o limite em 25."],en:["Big burger","Restores all health and raises the limit by 25."]}},Ku={tomate:{hp:17,v:62,d:4,h:86},cebola:{hp:34,v:46,d:5,h:100,tear:1},alho:{hp:28,v:54,d:5,h:92},milho:{hp:22,v:52,d:3,h:100,shoot:1},pimenta:{hp:15,v:104,d:9,h:98,boom:1},cogumelo:{hp:32,v:62,d:5,h:92},abacaxi:{hp:52,v:46,d:7,h:108},jaca:{hp:90,v:34,d:10,h:116},melancia:{hp:330,v:28,d:12,h:190,boss:1}},m_={tomate:"#ff4a32",cebola:"#d65ad0",alho:"#efe3ff",milho:"#ffcb2e",pimenta:"#ff6a1f",cogumelo:"#b54cff",abacaxi:"#ffd23a",jaca:"#c8d02c",melancia:"#ff4b5c"},Lc=[{id:"quintal",pt:"Quintal",en:"Backyard"},{id:"feira",pt:"Feira livre",en:"Street market"},{id:"junina",pt:"Festa junina",en:"June festival"},{id:"praia",pt:"Praia",en:"Beach"}],Zt=(i,t,e,n,s,r,o=0)=>{i.fillStyle=r,i.beginPath(),i.ellipse(t,e,n,s,o,0,ki),i.fill()},Xt=(i,t,e,n,s,r,o=0)=>{i.fillStyle=r,i.beginPath(),i.roundRect(t,e,n,s,o),i.fill()},hn=(i,t,e)=>{i.fillStyle=t,i.beginPath(),e.forEach((n,s)=>s?i.lineTo(...n):i.moveTo(...n)),i.fill()},Qe=(i,t,e,n)=>{i.strokeStyle=e,i.lineWidth=t,i.lineCap=i.lineJoin="round",i.beginPath(),n.forEach((s,r)=>r?i.lineTo(...s):i.moveTo(...s)),i.stroke()};function g_(i){return()=>(i=i*16807%2147483647)/2147483647}function Dc(i,t,e,n,s,r=26){for(let a=-30;a<t;a+=250){i.strokeStyle="rgba(40,20,30,.8)",i.lineWidth=2,i.beginPath(),i.moveTo(a,e),i.quadraticCurveTo(a+250/2,e+r*2,a+250,e),i.stroke();for(let l=1;l<9;l++){let c=l/9,h=a+250*c,u=e+r*4*c*(1-c);l%4===0?(Zt(i,h,u+7,15,15,"rgba(255,226,150,.25)"),Zt(i,h,u+7,5,6,"#fff0c0")):hn(i,n[s()*n.length|0],[[h-9,u],[h+9,u],[h+9,u+24],[h,u+16],[h-9,u+24]])}}}function Qu(i,t,e,n,s,r,o,a=84){i.fillStyle=s[0],i.fillRect(0,e,t,n-e);let l=a*.6,c=0;for(let h=e-6;h<n+l;h+=l,c++){let u=-r()*a;for(;u<t+10;){let f=a*(.66+r()*.62),d=()=>(r()-.5)*a*o*.3,g=[[u+7+d(),h+7+d()*.7],[u+f-7+d(),h+7+d()*.7],[u+f-7+d(),h+l-7+d()*.7],[u+7+d(),h+l-7+d()*.7]];i.fillStyle=i.strokeStyle=s[1+(r()*(s.length-1)|0)],i.lineWidth=10,i.lineJoin="round",i.beginPath(),g.forEach((x,m)=>m?i.lineTo(...x):i.moveTo(...x)),i.closePath(),i.fill(),i.stroke(),Qe(i,2.5,"rgba(255,240,235,.16)",[[g[0][0]+3,g[0][1]-2],[g[1][0]-3,g[1][1]-2]]),u+=f}}}var pi=(i,t,e,...n)=>{let s=i.createLinearGradient(0,t,0,e);return n.forEach((r,o)=>s.addColorStop(o/(n.length-1),r)),s};function x_(i,t,e,n){let s=document.createElement("canvas");s.width=t*n,s.height=e*n;let r=s.getContext("2d");r.scale(n,n);let o=g_(31+i.length*7),a=e*.235,l=t/2;if(i==="quintal"){Xt(r,0,0,t,a,pi(r,0,a,"#e8a878","#c98a6e"));for(let d=0;d<5;d++){let g=o()*t,x=a*(.62+o()*.2);for(let m=0;m<5;m++)Xt(r,g+m%3*25+(m>2?12:0),x+(m>2?13:0),23,11,"#b5583c",2)}for(let[d,g]of[[-330,1],[250,0],[-760,0],[660,1]]){let x=l+d;if(g){Xt(r,x-8,a-92,136,74,"#5a3a3a",4),Xt(r,x,a-86,120,62,"#22304e"),Qe(r,4,"#5a3a3a",[[x+60,a-86],[x+60,a-24]]),Qe(r,4,"#5a3a3a",[[x,a-55],[x+120,a-55]]);for(let m of[-44,128]){Xt(r,x+m,a-92,36,74,"#2d5f86",3);for(let p=0;p<6;p++)Xt(r,x+m+4,a-86+p*11,28,4,"#1f4664")}Xt(r,x+40,a-34,34,16,"#c4452e",3)}else{Xt(r,x-6,a-100,84,100,"#1f4664",4),Xt(r,x,a-94,72,94,"#2f6c98");for(let m of[8,40])Xt(r,x+m,a-84,24,32,"#255a80",2),Xt(r,x+m,a-44,24,34,"#255a80",2);Zt(r,x+64,a-44,4,4,"#ffc43d")}}let h=a*.42;for(let d=0;d<7;d++)for(let g=-20+d%2*13;g<t+20;g+=26){let x=h-18-(6-d)*0-(6-d)*16+6;r.fillStyle=["#a6472f","#b9553a","#963d2a","#c4623f"][o()*4|0],r.beginPath(),r.roundRect(g,x,24,24,[0,0,11,11]),r.fill(),Xt(r,g+4,x,5,18,"rgba(255,190,140,.22)",3)}Xt(r,0,h-2+6,t,9,"rgba(50,18,24,.42)"),Dc(r,t,a*.56,["#e8574a","#f2b33d","#4f9fc4","#6dae5c","#f2ead8","#8d6fc0"],o),Qu(r,t,a,e,["#7d5c63","#b8938f","#ae8a8b","#c29d95","#a78387"],o,.6),Xt(r,0,a-3,t,14,"#8b6a70");let u=Math.max(-60,l-640);Xt(r,u,a+34,230,120,"#6b3b28",8),Xt(r,u+12,a+44,206,98,"#432419",5);for(let d=0;d<3;d++)for(let g=0;g<6;g++){let x=u+34+g*33,m=a+66+d*30;Zt(r,x,m+5,11,5,"#2e170f"),Qe(r,3,"#5fae3c",[[x,m+3],[x-7,m-9]]),Qe(r,3,"#78c94c",[[x,m+3],[x+7,m-10]])}Xt(r,u+168,a+4,74,26,"#a5683a",4),r.fillStyle="#4a2614",r.font="16px Bagel",r.textAlign="center",r.fillText("HORTA",u+205,a+23),Xt(r,u+201,a+28,7,28,"#7d4b28");let f=Math.min(t-90,l+520);Zt(r,f,a+94,62,20,"rgba(50,25,45,.3)"),Xt(r,f-46,a+38,92,52,"#3f7fb0",7),Xt(r,f-50,a+28,100,20,"#eef3f7",7),Zt(r,l+Math.min(t*.4,430),e*.84,60,22,"rgba(50,25,45,.28)"),Zt(r,l+Math.min(t*.4,430),e*.8,66,32,"#e8dcd2"),Zt(r,l+Math.min(t*.4,430),e*.795,58,26,"#f7efe6");{let d=l+Math.min(t*.4,430),g=e*.795;Zt(r,d+18,g+6,19,9,"#d8c7b8"),Zt(r,d+18,g+4,15,7,"#e8973c"),Xt(r,d-34,g-34,13,36,"#2f8a4a",4),Xt(r,d-31,g-46,7,14,"#2f8a4a",2),Zt(r,d-6,g-6,8,5,"#e8504a")}}if(i==="feira"){Xt(r,0,0,t,a,pi(r,0,a,"#5b6fa3","#7c86b5"));for(let f=0,d=0;f<t;f+=190,d++){Xt(r,f,0,186,a,["#7a86b8","#b98a78","#6a8f8c","#a37a94"][d%4]);for(let g=0;g<3;g++)Xt(r,f+18+g*56,14,38,44,"#2c3760",3),Xt(r,f+21+g*56,17,14,38,"rgba(255,255,255,.12)")}Qu(r,t,a,e,["#5b6070","#777d8e","#70768a","#80879a"],o,.25,60);for(let f=0;f<3;f++){r.strokeStyle="rgba(240,244,255,.22)",r.lineWidth=14,r.beginPath();for(let d=-20;d<t+40;d+=20)r.lineTo(d,a+20+f*30+Math.sin(d*.03)*9);r.stroke()}let h=[["#e8504a","#fff"],["#36a35f","#fff"],["#f3b72e","#fff"],["#3f8fd4","#fff"]],u=["3 POR 10","DOCE!","DA RO\xC7A","FRESCO"];for(let f=-4;f<5;f++){let d=l+f*236-104,g=h[(f+8)%4];if(!(d>t||d<-220)){Xt(r,d+8,a-40,192,66,"#7a4a2c",4);for(let x=0;x<3;x++)for(let m=0;m<12;m++)Zt(r,d+20+m*15.4,a-28+x*12,7.4,7.4,[["#ff8a2e","#e8322e","#8fce3c"],["#8c3fb0","#e8322e","#ffb02e"],["#ffd23f","#ff8a2e","#8fce3c"]][(f+9)%3][Math.min(2,m/4|0)]);Xt(r,d+8,a+8,192,24,"#f4ead6",3),r.fillStyle=g[0],r.font="17px Bagel",r.textAlign="center",r.fillText(u[(f+8)%4],d+104,a+26);for(let x=0;x<8;x++)r.fillStyle=g[x%2],r.beginPath(),r.moveTo(d+12+x*23,a-108),r.lineTo(d+12+(x+1)*23,a-108),r.lineTo(d-6+(x+1)*27.5,a-52),r.arc(d-6+(x+.5)*27.5,a-52,13.75,0,Math.PI),r.closePath(),r.fill()}}for(let f=0;f<26;f++)Zt(r,o()*t,a+60+o()*(e-a),6,2.6,"#6fae4a",o()*3)}if(i==="junina"){Xt(r,0,0,t,a,pi(r,0,a,"#1c1546","#4a2c74"));for(let d=0;d<60;d++)Zt(r,o()*t,o()*a*.7,1.3,1.3,"rgba(255,255,255,.7)");for(let d=-40;d<t;d+=120)Zt(r,d+o()*40,a-16,84,48+o()*26,"#1f2b4a");r.fillStyle=pi(r,a,e,"#4b3b7a","#6d4b8c","#5a4282"),r.fillRect(0,a,t,e-a);for(let d=0;d<260;d++){let g=o()*t,x=a+10+o()*(e-a),m=o()*3;Qe(r,2,["rgba(240,205,140,.4)","rgba(30,18,60,.3)","rgba(255,190,220,.22)"][o()*3|0],[[g,x],[g+Math.cos(m)*15,x+Math.sin(m)*7]])}for(let d=-4;d<5;d++){let g=l+d*270-110;if(!(g>t||g<-230)){Xt(r,g,a-34,220,58,"#5a3524",3);for(let x=0;x<9;x++)Xt(r,g+4+x*24,a-30,20,52,"#6e4230",2);Xt(r,g+6,a-86,208,54,"#2a1630"),Zt(r,g+60,a-70,40,26,"rgba(255,190,90,.35)"),Zt(r,g+160,a-70,40,26,"rgba(255,190,90,.35)"),Zt(r,g+60,a-74,8,9,"#ffd98a"),Zt(r,g+160,a-74,8,9,"#ffd98a");for(let x=0;x<16;x++)hn(r,["#c79a57","#b38648","#d6ab68"][x%3],[[g-18+x*16,a-128],[g-2+x*16,a-128],[g+x*16,a-82+x%2*7],[g-20+x*16,a-82+x%2*7]])}}Dc(r,t,a*.2,["#ff5a5a","#ffd23f","#4fb0ff","#ff7ad0","#7ae08a"],o,22),Dc(r,t,a*.6,["#ffd23f","#4fb0ff","#ff5a5a","#7ae08a"],o,16);for(let[d,g]of[[-210,"#ff6a6a"],[300,"#ffd84a"],[560,"#7ad0ff"]]){let x=l+d;Zt(r,x,a*.46,44,44,"rgba(255,200,120,.14)"),hn(r,g,[[x,a*.46-30],[x+22,a*.46],[x+9,a*.46+26],[x-9,a*.46+26],[x-22,a*.46]]),hn(r,"rgba(255,255,255,.25)",[[x,a*.46-30],[x,a*.46+26],[x-9,a*.46+26],[x-22,a*.46]])}let h=Math.max(56,l-480),u=e*.46,f=r.createRadialGradient(h,u,10,h,u,230);f.addColorStop(0,"rgba(255,150,50,.5)"),f.addColorStop(1,"rgba(255,150,50,0)"),r.fillStyle=f,r.fillRect(h-230,u-230,460,460);for(let d of[-.5,0,.5])r.save(),r.translate(h,u+16),r.rotate(d),Xt(r,-48,-8,96,16,"#5a3220",6),r.restore();hn(r,"#ff6a1f",[[h-38,u+8],[h-24,u-50],[h-10,u-24],[h+2,u-88],[h+16,u-30],[h+28,u-56],[h+38,u+8]]),hn(r,"#ffd23f",[[h-20,u+8],[h-10,u-22],[h+2,u-48],[h+12,u-18],[h+20,u+8]])}if(i==="praia"){Xt(r,0,0,t,a,pi(r,0,a*.5,"#1f8fd8","#7fd0f2")),Xt(r,0,a*.42,t,a*.7,pi(r,a*.42,a*1.1,"#118ec0","#3fd0d8"));for(let f=0;f<4;f++){r.strokeStyle=`rgba(255,255,255,${.35+f*.15})`,r.lineWidth=4+f*3,r.beginPath();for(let d=-10;d<t+20;d+=14)r.lineTo(d,a*(.56+f*.14)+Math.sin(d*.02+f*2)*6);r.stroke()}hn(r,"#b9753f",[[l+130,a*.5],[l+270,a*.5],[l+250,a*.62],[l+150,a*.62]]),hn(r,"#fff",[[l+200,a*.08],[l+200,a*.47],[l+262,a*.47]]),hn(r,"#ff6a5a",[[l+194,a*.14],[l+194,a*.47],[l+152,a*.47]]),r.fillStyle=pi(r,a,e,"#f3dba6","#e9c88c","#dfb878"),r.beginPath(),r.moveTo(0,e),r.lineTo(0,a);for(let f=0;f<=t+20;f+=20)r.lineTo(f,a+Math.sin(f*.013)*9);r.lineTo(t,e),r.fill();for(let f=0;f<90;f++){let d=o()*t,g=a+26+o()*(e-a),x=16+o()*30;Qe(r,3,"rgba(176,126,66,.2)",[[d,g],[d+x/2,g-4],[d+x,g]])}let h=Math.max(120,l-470);Xt(r,h-76,a-20,152,66,"#2f8fae",4),Xt(r,h-84,a-28,168,13,"#8a552e",4);for(let f of[-70,64])Xt(r,h+f,a-96,8,80,"#7a4a2a");hn(r,"#c08a45",[[h-122,a-74],[h,a-156],[h+122,a-74]]);for(let f=-5;f<6;f++)Qe(r,5,f%2?"#a87434":"#d8a557",[[h+f*5,a-146],[h+f*21,a-68]]);for(let f=0;f<5;f++)Zt(r,h-44+f*22,a-36,9,9,"#4f9a3c");for(let[f,d]of[[0,"#ffb02e"],[1,"#f4f7ff"],[2,"#ff7ab0"]]){let g=l-120+f*32;Zt(r,g,a-22,12,48,d,.06),Qe(r,2.5,"rgba(0,0,0,.2)",[[g+2,a-64],[g-2,a+18]])}let u=Math.min(t-70,l+520);Zt(r,u,a+150,92,26,"rgba(120,70,30,.24)"),Qe(r,7,"#f7f0e4",[[u,a+30],[u+6,a+146]]);for(let f=0;f<6;f++)r.fillStyle=f%2?"#fff":"#ff5a4a",r.beginPath(),r.moveTo(u-4,a-14),r.lineTo(u-104+f*35,a+52),r.quadraticCurveTo(u-86+f*35,a+38,u-69+f*35,a+52),r.closePath(),r.fill();for(let[f,d]of[[l-260,a+58],[l+330,e*.82]]){Zt(r,f,d,13,9,"#f0593c");for(let g of[-1,1])Qe(r,3,"#f0593c",[[f+g*10,d],[f+g*21,d+6]]),Zt(r,f+g*17,d-9,5,5,"#f0593c"),Zt(r,f+g*4,d-11,2.4,2.4,"#fff")}}let c=r.createRadialGradient(l,e*.58,e*.3,l,e*.58,Math.max(t,e)*.75);c.addColorStop(0,"rgba(40,10,40,0)"),c.addColorStop(1,"rgba(40,10,40,.42)"),r.fillStyle=c,r.fillRect(0,0,t,e),r.setLineDash([26,20]),r.strokeStyle="rgba(255,240,190,.5)",r.lineWidth=4,r.beginPath(),r.ellipse(l,e*.58,330,330*Le,0,0,ki),r.stroke(),r.setLineDash([]),Zt(r,l,e*.58+16,124,124*Le,"#6e3428");for(let h=0;h<26;h++){let u=h/26*ki;r.save(),r.translate(l+Math.cos(u)*112,e*.58+16+Math.sin(u)*112*Le),r.rotate(Math.atan2(Math.sin(u)*Le,Math.cos(u))),Xt(r,-9,-11,20,23,h%3?"#c45a3c":"#a84832",4),r.restore()}return Zt(r,l,e*.58+16,97,97*Le,"#8d5a56"),s}function ju(i,t=92){Qe(i,4,"#d8dce6",[[-t/2-10,0],[t/2+12,0]]),[["#8a3a22",15],["#4f9a3c",6],["#a04a28",15],["#e8504a",6],["#8a3a22",15],["#ffcf4a",6],["#a04a28",13]].reduce((e,[n,s])=>(Xt(i,e,-10,s,20,n,5),Xt(i,e+2,-8,s-4,5,"rgba(255,255,255,.22)",3),e+s+1),-t/2+4)}function Uc(i,t,e,n,s,r){for(let[o,a]of[["#ff5a1f",1],["#ffa22e",.66],["#ffe27a",.36]]){let l=n*a*(1+Math.sin(s*9+r)*.16),c=n*.36*a;i.fillStyle=o,i.beginPath(),i.moveTo(t-c,e),i.quadraticCurveTo(t-c*1.1,e-l*.5,t+Math.sin(s*7+r)*c*.5,e-l),i.quadraticCurveTo(t+c*1.1,e-l*.5,t+c,e),i.fill()}}function Nc(i,t,e,n=0){i.save(),i.translate(60,60);let s=(r,o,a=0,l=0)=>{let c=e[r];if(!c?.complete||!c.naturalWidth)return;let h=o*c.naturalWidth/c.naturalHeight;i.drawImage(c,a-h/2,l-o/2,h,o)};if(t==="e")i.rotate(-.7),ju(i,100);else if(t==="f")Uc(i,0,46,96,n,1);else if(t==="d")s("lanche",62,-18,12),s("lanche",62,20,-12);else if(t==="h")s("lanche",92);else if(t==="t")for(let[r,o,a]of[[-26,30,44],[6,42,62],[32,14,40]])Uc(i,r,o,a,n,r);else s(t,t==="metralha"?104:t==="lanche"?78:106);i.restore()}function tf(i,{base:t,sfx:e,ev:n,T:s,reduce:r,who:o}){let a=i.getContext("2d"),l={},c={},h=0,u=[...Object.keys(Ku),...Object.keys(Ya),"cachorro","metralha","lanche"];for(let R of u){let K=l[R]=new Image;K.onload=()=>{h++;let F=document.createElement("canvas");F.width=K.naturalWidth,F.height=K.naturalHeight;let A=F.getContext("2d");A.drawImage(K,0,0),A.globalCompositeOperation="source-atop",A.fillStyle="rgba(255,255,255,.82)",A.fillRect(0,0,F.width,F.height),c[R]=F,n.load?.()},K.src=t+R+".webp"}let f=1200,d=760,g=1,x=1,m=600,p=440,S=0,y="demo",_={},D=0,C=null,L=0,P,M,v,T,B,V,H,Q,Z,lt,$,mt,bt,Et,Ht,Rt=0,J,pt,Dt=0,xt=0,Nt=0,zt=null,nt="",Tt=R=>{let K=Lc[R].id;return _[K]||(_[K]=x_(K,f,d,Math.min(2,Math.max(1,g*x))))};function N(){let R=i.getBoundingClientRect();if(!R.width)return;let K=R.width+"x"+R.height;if(K===nt)return;nt=K,x=Math.min(devicePixelRatio||1,2),i.width=R.width*x,i.height=R.height*x;let F=f,A=d;if(d=R.width<700?860:780,g=R.height/d,f=Math.ceil(R.width/g),m=f/2,p=d*.58,_={},M)for(let W of M)W.x+=(f-F)/2,W.y+=(d-A)*.58}function G(){P=Object.fromEntries(Object.keys(yr).map(R=>[R,0])),M=[],v=[],T=[],B=[],V=[],H=0,Q=Z=0,lt=0,$=mt=100,bt=.4,Et=1,Ht=0,zt=null,pt=0,J={x:m-120,y:p+74,st:0,f:1},Rt=xt=0}let w=(R,K=m,F=p)=>Math.hypot(R.x-K,(R.y-F)/Le);function ft(R,K){let F=Ku[R],A=Re(0,ki),W=F.boss?400:K?Re(200,280):Re(390,520),ot=1+(Math.max(1,H)-1)*.15+Math.max(0,H-5)*.26,et=qa(m+Math.cos(A)*W,50,f-50),O=qa(p+Math.sin(A)*W*Le,d*.235+66,d-26),_t={k:R,...F,x:et,y:O,hp:F.hp*ot,mx:F.hp*ot,born:0,fl:0,at:0,w:Re(0,6),v:F.v*Re(.9,1.12)*Math.min(1.35,1+H*.02),sk:0,kx:0,ky:0};return M.push(_t),rt(et,O,"#7a4a30",7),F.boss&&(zt=_t,n.boss?.(1),e("boss")),_t}function rt(R,K,F,A,W=1){if(!(T.length>240))for(let ot=0;ot<A;ot++)T.push({x:R,y:K-10,z:Re(10,50),vx:Re(-130,130)*W,vy:Re(-60,60)*W,vz:Re(60,240)*W,l:Re(.4,.8),c:F,r:Re(3,8)})}function St(){H++,D=(H-1)%4,H>1&&(C=Tt((H-2)%4),L=1);let R=H%5===0;Q=Z=R?10+H:9+H*4,lt=.7,Et=Math.max(Et,.5),y="play",n.wave?.(H,Lc[D]),R&&(Q++,ft("melancia")),n.left?.(Q)}function ht(){let R=["tomate","tomate"];return H>1&&R.push("cebola","pimenta"),H>2&&R.push("milho","alho"),H>3&&R.push("abacaxi","cogumelo","pimenta"),H>5&&R.push("jaca","abacaxi","milho"),Ju(R)}function At(R,K,F="#fff",A){if(R.dead||R.born<.35)return;let W=Math.random()<.1;if(W&&(K*=2),R.hp-=K,R.fl<-.16&&(R.fl=R.boss?.05:.08),A&&!R.boss){let ot=Math.hypot(R.x-A.x,R.y-A.y)||1;R.kx+=(R.x-A.x)/ot*90,R.ky+=(R.y-A.y)/ot*60}B.push({x:R.x+Re(-14,14),y:R.y-R.h*.9,l:.6,s:Math.round(K)+(W?"!":""),c:W?"#ffc43d":F,z:W?30:21}),B.length>40&&B.shift(),R.boss&&n.bossHp?.(Math.max(0,R.hp/R.mx)),R.hp<=0&&wt(R)}function wt(R,K){if(!R.dead){if(R.dead=1e-4,Ht++,Q--,rt(R.x,R.y-R.h*.4,m_[R.k],R.boss?60:12,R.boss?1.9:1.1),e(R.boss?"boom":"splat"),R.boom&&!K&&I(R.x,R.y,95,26,!1),R.boss){zt=null,Rt=16,n.boss?.(0),n.bossDead?.(H);for(let F of M)F.dead||wt(F,!0);Q=0,Z=0}n.left?.(Math.max(0,Q))}}function I(R,K,F,A,W){if(e("boom"),Rt=Math.max(Rt,7),rt(R,K,"#ff8a2e",16,1.3),rt(R,K,"#ffe27a",8,1.1),v.push({t:"ring",x:R,y:K,l:.3,r:F}),!W)for(let ot of M)!ot.dead&&Math.hypot(ot.x-R,(ot.y-K)/Le)<F&&At(ot,A,"#ffb04a",{x:R,y:K})}function b(R){y==="play"&&($=Math.max(0,$-R),xt=.3,Rt=Math.max(Rt,r?0:6),e("bump"),n.hp?.($,mt),$<=0&&(y="over",e("burn"),rt(m,p,"#ff8a2e",30,1.6),setTimeout(()=>y==="over"&&n.over?.({wave:H,kills:Ht}),900)))}let Y=(R,K,F=1e9,A)=>{let W=null,ot=F;for(let et of M){if(et.dead||et.born<.4||A?.includes(et))continue;let O=Math.hypot(et.x-R,(et.y-K)/Le);O<ot&&(ot=O,W=et)}return W};function at(){if(y!=="play"||Et<1)return!1;Et=0,e("fire");let R=M.filter(K=>!K.dead);for(let K=0;K<16;K++){let F=R.length?R[K%R.length]:null;V.push({x:F&&K<R.length?F.x+Re(-24,24):m+Re(-360,360),y:F&&K<R.length?F.y+Re(-14,14):p+Re(-210,210),k:-K*.055,f:K<R.length?F:null})}return!0}function z(R){S+=R,L=Math.max(0,L-R*1.6),Rt=Math.max(0,Rt-R*26),xt=Math.max(0,xt-R),Dt=Math.max(0,Dt-R*4);let K=y==="play",F=y==="demo";if(F&&M.length<6&&Math.random()<R*1.4&&ft(Ju(["tomate","cebola","pimenta","milho","alho","abacaxi"])),K&&Z>0&&(lt-=R)<=0){let A=H>3&&Math.random()<.3?2:1;for(let W=0;W<A&&Z>0;W++)Z--,ft(ht());lt=Math.max(.3,1.05-H*.09)*Re(.7,1.25)}if(K||F){bt-=R;let A=Y(m,p,430);if(bt<=0&&A){bt=(F?1.1:.62)/Math.pow(1.25,P.mao),Dt=1,e(F?"":"throw");let W=[];for(let ot=0;ot<=P.duplo;ot++){let et=Y(m,p,430,W)||A;W.push(et),v.push({t:"burger",x0:m-44,y0:p-150,f:et,x:et.x,y:et.y,k:-ot*.16,d:(F?14:12)*Math.pow(1.45,P.fogo)})}}if(P.espeto){Nt+=R*(2+P.espeto*.1);for(let W=0;W<P.espeto;W++){let ot=Nt+W/P.espeto*ki,et=m+Math.cos(ot)*178,O=p+14+Math.sin(ot)*178*Le;for(let _t of M)!_t.dead&&_t.sk<=0&&Math.hypot(_t.x-et,(_t.y-O)/Le)<(_t.boss?92:58)&&(_t.sk=.42,At(_t,9+H*1.2,"#ffd9b0",{x:m,y:p}))}}if(P.peixe&&(pt-=R)<=0){let W=Y(m+110,p,480);if(W){pt=.42/Math.pow(1.35,P.peixe-1);let ot=Math.atan2(W.y-W.h*.4-(p+6),W.x-(m+150));v.push({t:"fish",x:m+150,y:p+6,vx:Math.cos(ot)*640,vy:Math.sin(ot)*640,a:ot,l:.95,d:7+H*1.1,g:Math.random()<.3}),e("plop")}}if(P.cao){let W=J;if(W.st<=0){let ot=W.f2&&!W.f2.dead?W.f2:W.f2=Y(W.x,W.y,460);if(ot){let et=Math.hypot(ot.x-W.x,ot.y-W.y);W.f=Math.sign(ot.x-W.x)||1,et>40?(W.x+=(ot.x-W.x)/et*330*R,W.y+=(ot.y-W.y)/et*330*R,W.run=1):(At(ot,13*(1+(P.cao-1)*.55)+H*1.6,"#ffd08a",W),W.st=.5,W.f2=null,Math.random()<.3&&e("bark"))}else U(R)}else W.st-=R,W.run=0}else U(R);K&&(Et=Math.min(1,Et+R/(13/Math.pow(1.3,P.tempero)))),n.skill?.(Et)}else U(R);for(let A of M){if(A.born=Math.min(1,A.born+R*2.2),A.fl-=R,A.sk-=R,A.at-=R,A.dead){A.dead+=R*3.4;continue}if(A.x+=A.kx*R,A.y+=A.ky*R,A.kx*=Math.exp(-7*R),A.ky*=Math.exp(-7*R),A.born<.6||y==="pick"||y==="over")continue;let W=w(A),ot=A.shoot?268:A.boss?172:116;if(A.dir=m>A.x?1:-1,W>ot){let et=Math.hypot(m-A.x,p-A.y)||1;A.x+=(m-A.x)/et*A.v*R,A.y+=(p-A.y)/et*A.v*R,A.w+=R*A.v*.16}else A.at<=0&&(A.at=A.shoot?2.2:A.boss?1.5:1.05,A.lun=1,A.boom?(wt(A,!0),I(A.x,A.y,90,20,!0),b(A.d)):A.shoot?v.push({t:"corn",x:A.x,y:A.y-48,k:0,x0:A.x,y0:A.y-48,d:A.d}):b(A.d),F&&(A.hp-=6),A.boss&&Math.random()<.55&&M.length<26&&(ft("tomate"),Q++,n.left?.(Q)));A.lun=Math.max(0,(A.lun||0)-R*5);for(let et of M)if(et!==A&&!et.dead){let O=A.x-et.x,_t=(A.y-et.y)/Le,it=Math.hypot(O,_t),ct=A.boss||et.boss?92:50;it<ct&&it>.1&&(A.x+=O/it*(ct-it)*R*3,A.y+=_t/it*(ct-it)*R*3*Le)}A.x=qa(A.x,30,f-30),A.y=qa(A.y,d*.235+40,d-10)}M=M.filter(A=>!(A.dead>1));for(let A of v)if(A.t==="burger"){if(A.k+=R*2.5,A.f&&!A.f.dead&&(A.x=A.f.x,A.y=A.f.y),A.k>=1){A.end=1,rt(A.x,A.y-30,"#ffb52e",5,.7);for(let W of M)!W.dead&&(W===A.f||Math.hypot(W.x-A.x,(W.y-A.y)/Le)<54)&&At(W,W===A.f?A.d:A.d*.5,"#fff",{x:m,y:p});y!=="demo"&&e("hit")}}else if(A.t==="fish"){A.x+=A.vx*R,A.y+=A.vy*R,A.l-=R,A.l<0&&(A.end=1);for(let W of M)if(!W.dead&&W.born>.4&&Math.abs(W.x-A.x)<(W.boss?80:36)&&Math.abs(W.y-W.h*.45-A.y)<W.h*.5){At(W,A.d,"#a8dcff",A),A.end=1,rt(A.x,A.y+20,"#9fd8ff",3,.6);break}}else A.t==="corn"?(A.k+=R*1.1,A.k>=1&&(A.end=1,y==="play"&&b(A.d))):(A.l-=R,A.l<0&&(A.end=1));v=v.filter(A=>!A.end);for(let A of V)if(A.f&&!A.f.dead&&A.k<.7&&(A.x+=(A.f.x-A.x)*R*4,A.y+=(A.f.y-A.y)*R*4),A.k+=R*1.9,A.k>=1){A.end=1,rt(A.x,A.y,"#ff7a1f",7,1),v.push({t:"ring",x:A.x,y:A.y,l:.3,r:64}),Rt=Math.max(Rt,r?0:5),Math.random()<.35&&e("boom");for(let W of M)!W.dead&&Math.hypot(W.x-A.x,(W.y-A.y)/Le)<74&&At(W,17+H*5,"#ffb04a",A)}V=V.filter(A=>!A.end);for(let A of T)A.l-=R,A.x+=A.vx*R,A.y+=A.vy*R,A.z+=A.vz*R,A.vz-=620*R,A.z<0&&(A.z=0,A.vx*=.6,A.vy*=.6);T=T.filter(A=>A.l>0);for(let A of B)A.l-=R,A.y-=46*R;if(B=B.filter(A=>A.l>0),K&&Q<=0&&Z<=0&&!M.some(A=>!A.dead)){y="pick",e("win"),$=Math.min(mt,$+18),n.hp?.($,mt);let A=Object.keys(yr).filter(ot=>P[ot]<yr[ot].max&&(ot!=="lanche"||$<mt*.7)),W=[];for(;W.length<3&&A.length;)W.push(A.splice(Math.random()*A.length|0,1)[0]);setTimeout(()=>y==="pick"&&n.pick?.(W,P),700)}}function U(R){let K=m-128,F=p+78,A=Math.hypot(K-J.x,F-J.y);J.run=A>8,J.run?(J.f=Math.sign(K-J.x)||1,J.x+=(K-J.x)/A*Math.min(A,220*R),J.y+=(F-J.y)/A*Math.min(A,220*R)):J.f=1}function ut(R,K,F,A,W={}){let ot=l[R];if(!ot.complete||!ot.naturalWidth)return;let et=A*ot.naturalWidth/ot.naturalHeight;a.save(),a.translate(K,F),a.rotate(W.rot||0),a.scale((W.flip?-1:1)*(W.sx||1),W.sy||1),a.drawImage(W.white&&c[R]?c[R]:ot,-et/2,-A,et,A),a.restore()}function dt(){a.setTransform(x*g,0,0,x*g,0,0),a.imageSmoothingQuality="high",a.drawImage(Tt(D),0,0,f,d),L>0&&C&&(a.globalAlpha=L,a.drawImage(C,0,0,f,d),a.globalAlpha=1),Rt&&!r&&a.translate(Re(-Rt,Rt)*.5,Re(-Rt,Rt)*.5);let R=a.createRadialGradient(m,p,20,m,p,250);R.addColorStop(0,`rgba(255,170,70,${.34+Math.sin(S*8)*.04})`),R.addColorStop(1,"rgba(255,170,70,0)"),a.fillStyle=R,a.fillRect(m-250,p-250,500,500);let K=[{y:p+34,d:st},{y:J.y,d:()=>{Zt(a,J.x,J.y-3,34,11,"rgba(30,8,30,.32)"),ut("cachorro",J.x,J.y-(J.run?Math.abs(Math.sin(S*16))*9:0),92,{flip:J.f<0,rot:J.run?Math.sin(S*16)*.07:0,sy:J.run?1:1+Math.sin(S*4)*.012})}}];P.peixe&&K.push({y:p+86,d:()=>{Zt(a,m+134,p+82,58,17,"rgba(30,8,30,.32)"),ut("metralha",m+134,p+88,116,{sx:1+(pt>.2?.05:0)})}});for(let F=0;F<P.espeto;F++){let A=Nt+F/P.espeto*ki,W=m+Math.cos(A)*178,ot=p+14+Math.sin(A)*178*Le;K.push({y:ot,d:()=>{Zt(a,W,ot+6,46,9,"rgba(30,8,30,.26)"),a.save(),a.translate(W,ot-30),a.scale(1,.86),a.rotate(A),ju(a,100),a.restore()}})}for(let F of M)K.push({y:F.y,d:()=>gt(F)});K.sort((F,A)=>F.y-A.y).forEach(F=>F.d());for(let F of T)a.globalAlpha=Math.min(1,F.l*3),Zt(a,F.x,F.y-F.z,F.r,F.r,F.c);a.globalAlpha=1;for(let F of v)if(F.t==="burger"){if(F.k<0)continue;let A=F.x0+(F.x-F.x0)*F.k,W=F.y0+(F.y-34-F.y0)*F.k,ot=W-Math.sin(F.k*Math.PI)*74;Zt(a,A,F.y0+150+(F.y-F.y0-150)*F.k,17,6,"rgba(30,8,30,.26)"),a.save(),a.translate(A,ot),a.rotate(F.k*9);let et=l.lanche,O=40+P.fogo*3;et.naturalWidth&&a.drawImage(et,-O*.6,-O/2,O*1.19,O),a.restore()}else if(F.t==="fish")a.save(),a.translate(F.x,F.y),a.rotate(F.a),Pc(a,0,0,F.g,0,1.5),a.restore();else if(F.t==="corn"){let A=F.x0+(m-F.x0)*F.k,W=F.y0+(p-60-F.y0)*F.k-Math.sin(F.k*Math.PI)*40;Zt(a,A,W,9,9,"#8a5a10"),Zt(a,A,W,7,7,"#ffd23a")}else{let A=1-F.l/.3;a.globalAlpha=1-A,a.strokeStyle="#ffd98a",a.lineWidth=9*(1-A)+2,a.beginPath(),a.ellipse(F.x,F.y,F.r*(.3+A*.7),F.r*(.3+A*.7)*Le,0,0,ki),a.stroke(),a.globalAlpha=1}for(let F of V){if(F.k<0)continue;let A=F.k,W=F.y-(1-A)*620,ot=F.x+(1-A)*190;Zt(a,F.x,F.y,26*A,26*A*Le,"rgba(255,90,20,.35)"),a.lineCap="round";let et=a.createLinearGradient(ot,W,ot+46,W-150);et.addColorStop(0,"#ffb02e"),et.addColorStop(1,"rgba(255,90,20,0)"),a.strokeStyle=et,a.lineWidth=24,a.beginPath(),a.moveTo(ot,W),a.lineTo(ot+46,W-150),a.stroke(),Zt(a,ot,W,15,15,"#ff6a1f"),Zt(a,ot,W,9,9,"#ffe27a")}a.textAlign="center",a.lineJoin="round";for(let F of B)a.globalAlpha=Math.min(1,F.l*3),a.font=`${F.z}px Bagel,sans-serif`,a.lineWidth=6,a.strokeStyle="#260d18",a.strokeText(F.s,F.x,F.y),a.fillStyle=F.c,a.fillText(F.s,F.x,F.y);a.globalAlpha=1,xt>0&&(a.fillStyle=`rgba(255,30,20,${xt*.7})`,a.fillRect(-20,-20,f+40,d+40))}function gt(R){let K=R.born<1?1-Math.pow(1-R.born,3)*Math.cos(R.born*9):1,F=R.dead?Math.max(0,1-R.dead):1,A=R.h,W=Math.abs(Math.sin(R.w))*7,ot=(R.lun||0)*(m-R.x)*.16,et=(R.lun||0)*(p-R.y)*.16;Zt(a,R.x,R.y-3,A*.42*K,A*.13*K,"rgba(30,8,30,.32)"),ut(R.k,R.x+ot,R.y-W+et,A,{rot:Math.sin(R.w)*.09,sx:K*(R.dead?1+R.dead*.5:1),sy:K*F,white:R.fl>0}),R.boss&&!R.dead?Pt(R.x+ot,R.y-A*.93-W+et):R.hp<R.mx&&!R.dead&&(Xt(a,R.x-46/2,R.y+5,46,7,"#260d18",4),Xt(a,R.x-46/2+1.5,R.y+6.5,43*Math.max(.05,R.hp/R.mx),4,"#ff5a3c",2))}function Pt(R,K){hn(a,"#260d18",[[R-38,K+14],[R-46,K-34],[R-20,K-14],[R,K-44],[R+20,K-14],[R+46,K-34],[R+38,K+14]]),hn(a,"#ffc43d",[[R-33,K+9],[R-39,K-23],[R-18,K-6],[R,K-34],[R+18,K-6],[R+39,K-23],[R+33,K+9]]),Zt(a,R,K-2,5,6,"#e0353b"),Zt(a,R-20,K+2,4,5,"#3fa8ff"),Zt(a,R+20,K+2,4,5,"#3fa8ff")}function st(){let R=Dt,K=o();Zt(a,m,p+14,78,22,"rgba(30,8,30,.35)"),ut(K,m+4,p+8,226,{rot:-Math.sin(R*Math.PI)*.13,sy:1+Math.sin(S*3)*.012-(xt>0?.05:0),sx:1+Math.sin(R*Math.PI)*.04,white:xt>.2});let F=p+40,A="#260d18";for(let W of[-1,1])Qe(a,13,A,[[m+W*48,F-16],[m+W*64,F+32]]),Qe(a,7,"#5a5f74",[[m+W*48,F-16],[m+W*64,F+32]]);for(let W=0;W<6;W++)Uc(a,m-58+W*23,F-38,34+W%2*12+Math.max(0,R)*8,S,W*1.7);a.fillStyle=A,a.beginPath(),a.moveTo(m-92,F-48),a.lineTo(m+92,F-48),a.quadraticCurveTo(m+88,F+20,m,F+20),a.quadraticCurveTo(m-88,F+20,m-92,F-48),a.fill(),a.fillStyle=pi(a,F-42,F+14,"#4f86b4","#2a4a72"),a.beginPath(),a.moveTo(m-85,F-40),a.lineTo(m+85,F-40),a.quadraticCurveTo(m+80,F+13,m,F+13),a.quadraticCurveTo(m-80,F+13,m-85,F-40),a.fill(),Xt(a,m-88,F-47,176,12,"#8a94ac",5),Xt(a,m-78,F-44,156,5,`rgba(255,${120+Math.sin(S*10)*40|0},40,.95)`,3),Xt(a,m-52,F-24,42,7,"rgba(255,255,255,.28)",4)}return G(),{resize:N,img:l,frame(R){R=Math.min(R,.034),z(R),dt()},start(){G(),n.hp?.($,mt),n.boss?.(0),St()},choose(R){y==="pick"&&(P[R]++,R==="lanche"&&(mt+=25,$=mt,n.hp?.($,mt)),St())},skill:at,demo(){G(),y="demo"},get state(){return y},get wave(){return H},get kills(){return Ht},get map(){return Lc[D]},setMap(R){y==="demo"&&(C=Tt(D),D=R,L=1)},get up(){return P},dbg:{step:z,draw:dt,get foes(){return M},get hp(){return $},get loaded(){return h},set(R,K){H=R-1,Object.assign(P,K),M=[],St()}}}}var yt=i=>document.querySelector(i),je=i=>[...document.querySelectorAll(i)],Os=document.documentElement,Jn=matchMedia("(prefers-reduced-motion:reduce)").matches,dn=(i,t)=>{try{let e=localStorage.getItem("fdi:"+i);return e===null?t:JSON.parse(e)}catch{return t}},fn=(i,t)=>{try{localStorage.setItem("fdi:"+i,JSON.stringify(t))}catch{}},Bs=dn("lang",(navigator.language||"pt").toLowerCase().startsWith("pt")?"pt":"en"),$t=(i,t)=>Bs==="pt"?i:t,Qn=i=>Math.round(i).toLocaleString(Bs==="pt"?"pt-BR":"en-US"),jn=i=>i[Bs],__=je("[data-en]").map(i=>[i,i.textContent,i.dataset.en]),_f=[];function yf(i){Bs=i,fn("lang",i),Os.lang=i==="pt"?"pt-BR":"en",__.forEach(([t,e,n])=>t.textContent=i==="pt"?e:n),yt("#blang").textContent=i==="pt"?"EN":"PT",yt("#blang").setAttribute("aria-label",i==="pt"?"Switch to English":"Mudar para portugu\xEAs"),_f.forEach(t=>t())}yt("#blang").onclick=()=>yf(Bs==="pt"?"en":"pt");var Is=dn("sound",!0),zi,Ds;function Kc(){if(!Is)return null;try{return zi||(zi=new(window.AudioContext||window.webkitAudioContext),Ds=zi.createGain(),Ds.gain.value=.5,Ds.connect(zi.destination)),zi.state==="suspended"&&zi.resume(),zi}catch{return null}}function Ee(i,t,e,n="sine",s=.3,r=0){let o=Kc();if(!o)return;let a=o.createOscillator(),l=o.createGain(),c=o.currentTime+r;a.type=n,a.frequency.setValueAtTime(i,c),a.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+e),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(s,c+.012),l.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(l).connect(Ds),a.start(c),a.stop(c+e+.02)}function mi(i,t,e=.3){let n=Kc();if(!n)return;let s=n.createBuffer(1,n.sampleRate*i,n.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*(1-c/r.length);let o=n.createBufferSource(),a=n.createBiquadFilter(),l=n.createGain();o.buffer=s,a.type="lowpass",a.frequency.value=t,l.gain.value=e,o.connect(a).connect(l).connect(Ds),o.start()}function Fc(i,t,e,n=.5){let s=Kc();if(!s)return;let r=s.createOscillator(),o=s.currentTime,a=s.createGain(),l=s.createOscillator(),c=s.createGain();r.type="sawtooth",i.forEach(([h,u],f)=>f?r.frequency.linearRampToValueAtTime(u,o+h*t):r.frequency.setValueAtTime(u,o)),l.frequency.value=7,c.gain.value=12,l.connect(c).connect(r.frequency),a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(n,o+.05),a.gain.setValueAtTime(n,o+t*.7),a.gain.linearRampToValueAtTime(0,o+t);for(let[h,u,f]of e){let d=s.createBiquadFilter(),g=s.createGain();d.type="bandpass",d.frequency.value=h,d.Q.value=u,g.gain.value=f,r.connect(d).connect(g).connect(a)}a.connect(Ds),r.start(o),l.start(o),r.stop(o+t),l.stop(o+t)}var Me=i=>({coin:()=>{Ee(988,988,.08,"square",.07),Ee(1319,1319,.22,"square",.07,.07)},gold:()=>[784,988,1319,1568].forEach((t,e)=>Ee(t,t,.16,"square",.07,e*.06)),jump:()=>Ee(260,640,.18,"triangle",.3),land:()=>{mi(.09,700,.35),Ee(170,90,.1,"sine",.3)},bump:()=>{mi(.16,420,.6),Ee(120,50,.18,"sine",.5)},crack:()=>mi(.4,1800,.4),coo:()=>{Ee(420,330,.12,"triangle",.2),Ee(440,320,.16,"triangle",.2,.13)},meow:()=>Fc([[0,420],[.25,720],[1,360]],.6,[[900,5,1.6],[1900,7,1]],.5),scream:()=>Fc([[0,330],[.15,620],[.6,560],[1,260]],1.1,[[800,5,1.8],[1250,7,1.3],[2700,9,.7]],.55),splat:()=>{mi(.09,1300,.22),Ee(330,110,.09,"triangle",.13)},hit:()=>mi(.05,1e3,.16),throw:()=>Ee(240,420,.07,"triangle",.07),plop:()=>Ee(620,300,.06,"sine",.09),boom:()=>{mi(.26,520,.42),Ee(110,40,.24,"sine",.34)},fire:()=>{mi(.7,2300,.26),Ee(180,520,.5,"sawtooth",.05)},burn:()=>{mi(.8,700,.5),Ee(300,60,.8,"triangle",.28)},bark:()=>Fc([[0,300],[.3,430],[1,210]],.16,[[700,4,1.6],[1500,6,1]],.4),boss:()=>[196,185,174,131].forEach((t,e)=>Ee(t,t,.26,"sawtooth",.1,e*.16)),near:()=>Ee(700,1400,.13,"triangle",.2),tap:()=>Ee(520,620,.06,"triangle",.16),ok:()=>[659,784,1047].forEach((t,e)=>Ee(t,t,.18,"triangle",.22,e*.08)),no:()=>{Ee(300,230,.22,"triangle",.25)},win:()=>[523,659,784,1047,1319].forEach((t,e)=>Ee(t,t,.3,"triangle",.22,e*.1))})[i]?.(),vf=yt("#bsom"),Mf=()=>vf.setAttribute("aria-pressed",Is);vf.onclick=()=>{Is=!Is,fn("sound",Is),Mf(),Is&&Me("ok")};Mf();var ef,wr=i=>{let t=yt("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(ef),ef=setTimeout(()=>t.classList.remove("on"),3200)},Us=[["scream","Fa\xE7a o paraquedista gritar","Make the skydiver scream"],["m500","Caia 500 m no Fall","Fall 500 m in Fall"],["near3","Passe raspando 3 vezes na mesma queda","Have 3 close calls in one fall"],["roof5","Chegue a 5 telhados no Cat Jumps","Reach 5 rooftops in Cat Jumps"],["world7","Leve o gato \xE0s 7 cidades","Take the cat to all 7 cities"],["boss","Derrube a Melancia Brava","Take down the Angry Watermelon"]],Kn=dn("done",[]).filter(i=>Us.some(t=>t[0]===i));Kn.length>=5&&!Kn.includes("boss")&&fn("gold",!0);var zc=()=>dn("gold",!1)||Kn.length===Us.length,bf=()=>{yt("#misn").textContent=`${Kn.length}/${Us.length}`,yt("#mis ul").innerHTML=Us.map(i=>`<li class="${Kn.includes(i[0])?"ok":""}">${$t(i[1],i[2])}</li>`).join("")};function Ns(i){if(Kn.includes(i))return;Kn.push(i),fn("done",Kn),bf(),Qc();let t=Us.find(e=>e[0]===i);Kn.length===Us.length?(Me("win"),wr($t("Macac\xE3o de ouro liberado! Vista o paraquedista.","Gold suit unlocked! Put it on the skydiver."))):(Me("ok"),wr($t("Miss\xE3o cumprida: ","Mission done: ")+$t(t[1],t[2]).toLowerCase()))}var Qa=yt("#mis");yt("#bmis").onclick=()=>Qa.showModal();Qa.onclick=i=>{i.target===Qa&&Qa.close()};var pe=null;try{pe=Yu(yt("#gl"),{reduce:Jn})}catch{Os.classList.add("no3d"),je(".dock").forEach(t=>t.style.background="url(img/fall-icon.webp) center/min(240px,60%) no-repeat")}var Ps=dn("skin","laranja"),nf="front";function Qc(){let i=yt("#skins");Ps==="ouro"&&!zc()&&(Ps="laranja"),i.innerHTML="";for(let[t,e]of Object.entries(Ec)){let n=document.createElement("button"),s=e.locked&&!zc();n.type="button",n.style.setProperty("--w",e.sw),n.title=jn(e),n.setAttribute("aria-label",jn(e)+(s?$t(" (bloqueado)"," (locked)"):"")),n.setAttribute("aria-pressed",Ps===t),s&&(n.className="lk"),n.onclick=()=>{if(s){Me("no"),wr($t("Complete as 6 miss\xF5es para liberar o macac\xE3o de ouro.","Complete all 6 missions to unlock the gold suit."));return}Ps=t,fn("skin",t),pe?.skin(t),pe?.twirl(),Me("tap"),Qc(),t==="rei"&&jc($t("Agora sim, t\xF4 chique!","Now that's classy!"))},i.append(n)}}pe?.skin(Ps==="ouro"&&!zc()?"laranja":Ps);je("[data-view]").forEach(i=>i.onclick=()=>{nf=i.dataset.view,je("[data-view]").forEach(t=>t.setAttribute("aria-pressed",t===i)),pe?.view(nf),Me("tap")});var sf,rf=[["M\xE3\xE3\xE3\xE3e!!","Mooooom!!"],["Ai, minha coluna!","Ow, my back!"],["Cad\xEA o paraquedas?","Where's my parachute?"],["Aaaaaaah!","Aaaaaaah!"]],y_=0;function jc(i){let t=yt("#bub");t.textContent=i,t.classList.add("on"),clearTimeout(sf),sf=setTimeout(()=>t.classList.remove("on"),1700)}je(".dock").forEach(i=>i.onclick=()=>{let t=rf[y_++%rf.length];jc($t(...t)),Me("scream"),pe?.twirl(),Ns("scream")});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&pe?.look(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight*2-1))},{passive:!0});var Un=yt("#fg"),af=yt("#fover"),Dn="front",He=!1,gi=null,Sf,Vc={m:0},Hc=()=>dn("rec_"+Dn,0),of=()=>yt("#frec").textContent=$t(`Recorde ${Dn==="front"?"de frente":"de cima"}: ${Qn(Hc())} m`,`Best ${Dn==="front"?"front view":"top view"}: ${Qn(Hc())} m`);function no(){if(!pe){open("https://play.google.com/store/apps/details?id=com.fall.jogo","_blank");return}He||(Sf=document.activeElement),He=!0,yt("#bub").classList.remove("on"),Os.classList.add("play","lock"),Un.hidden=!1,Un.classList.remove("ov"),af.hidden=!0,yt("#fcoin").textContent=0,yt("#fm").textContent="0 m",of(),gi=null,pe.night(0),yt("#gl").style.opacity=1,Lf(["#0a4fc4","#2b86ee","#8fd2ff"]);let i=yt("#ftip");i.textContent=matchMedia("(pointer:coarse)").matches?$t("Arraste para desviar","Drag to dodge"):$t("Mova o mouse ou use as setas","Move the mouse or use the arrow keys"),i.style.opacity=1,setTimeout(()=>i.style.opacity=0,2600),pe.start(Dn,{tick:t=>yt("#fm").textContent=Qn(t)+" m",coin:t=>{yt("#fcoin").textContent=t,Me("coin")},near:()=>{let t=pe.project(),e=yt("#fine");e.textContent=$t("Raspou! +25","Close! +25"),e.style.left=Math.min(innerWidth-190,Math.max(10,t.x-70))+"px",e.style.top=t.y-90+"px",e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Me("near"),pe.game.near>=3&&Ns("near3")},die:t=>{Vc=t,yt("#fm").textContent=Qn(t.m)+" m",Me("bump"),Me("scream"),jc(Dn==="front"?$t("M\xE3\xE3\xE3\xE3e!!","Mooooom!!"):$t("Ai, minha coluna!","Ow, my back!")),navigator.vibrate?.(80);let e=t.m>Hc();e&&fn("rec_"+Dn,t.m),of(),t.m>=500&&Ns("m500"),setTimeout(()=>{He&&(yt("#fover h3").textContent=Qn(t.m)+" m",yt("#fover p").textContent=(e?$t("Novo recorde! ","New best! "):"")+$t(`A pr\xF3xima queda \xE9 ${Dn==="front"?"vista de cima":"de frente"}.`,`Next fall: ${Dn==="front"?"top view":"front view"}.`),af.hidden=!1,Un.classList.add("ov"),Dn=Dn==="front"?"top":"front",yt("#fagain").focus({preventScroll:!0}))},1100)}})}function th(){He&&(He=!1,pe.stop(),Os.classList.remove("play","lock"),Un.hidden=!0,Rr=!0,Sf?.focus({preventScroll:!0}))}je(".play-fall").forEach(i=>i.onclick=no);yt("#fagain").onclick=no;yt("#fx").onclick=th;Un.addEventListener("pointerdown",i=>{if(!i.target.closest("button,a,.panel")){gi=[i.clientX,i.clientY];try{Un.setPointerCapture(i.pointerId)}catch{}}});Un.addEventListener("pointermove",i=>{He&&(i.pointerType==="mouse"?pe.moveTo(i.clientX,i.clientY):gi&&(pe.moveBy((i.clientX-gi[0])*1.35,(i.clientY-gi[1])*1.35),gi=[i.clientX,i.clientY]))});Un.addEventListener("pointerup",()=>gi=null);Un.addEventListener("pointercancel",()=>gi=null);var Ln={};addEventListener("keydown",i=>{if(He&&(i.key==="Escape"&&th(),(i.key.startsWith("Arrow")||"wasd".includes(i.key))&&(Ln[i.key]=1,i.key.startsWith("Arrow")&&i.preventDefault()),i.key==="Tab")){let t=[...Un.querySelectorAll("button,a")].filter(n=>n.offsetParent!==null),e=t.indexOf(document.activeElement);i.preventDefault(),t[(e+(i.shiftKey?-1:1)+t.length)%t.length]?.focus()}});addEventListener("keyup",i=>delete Ln[i.key]);je(".share").forEach(i=>i.onclick=async()=>{let t="https://fdiapps.github.io/",e=i.dataset.g==="fall"?$t(`Ca\xED ${Qn(Vc.m)} m sem paraquedas no Fall. Voc\xEA aguenta mais?`,`I fell ${Qn(Vc.m)} m with no parachute in Fall. Can you beat that?`):i.dataset.g==="brasa"?$t(`Segurei a horda de vegetais at\xE9 a onda ${Xc.wave} no Brasa Total. Consegue mais?`,`I held off the veggie horde until wave ${Xc.wave} in Brasa Total. Can you beat that?`):$t(`Meu gato pulou ${we.score} telhados no Cat Jumps. Faz mais?`,`My cat jumped ${we.score} rooftops in Cat Jumps. Can you do better?`);if(navigator.share)try{await navigator.share({text:e,url:t});return}catch(n){if(n.name==="AbortError")return}try{await navigator.clipboard.writeText(e+" "+t),wr($t("Desafio copiado. \xC9 s\xF3 colar na conversa.","Challenge copied. Paste it in a chat."))}catch{wr(e+" "+t)}});var Ge=Object.assign({cat:"preto",hat:"nada",neck:"coleira"},dn("look",{}));Xa[Ge.cat]||(Ge.cat="preto");Ac[Ge.hat]||(Ge.hat="nada");Cc[Ge.neck]||(Ge.neck="coleira");var io=0,Za=dn("seen",[0]),Gc=dn("fish",0),Wc=dn("catrec",0),We=yt("#cg"),eh=yt("#cover"),to=()=>{yt("#crec").textContent=`${jn(In[io])}, ${$t("recorde","best")} ${Wc}`,yt("#cfish b").textContent=Qn(Gc)},we=$u(We,{getLook:()=>Ge,getWorld:()=>io,sfx:i=>Me(i),T:$t,reduce:Jn,ev:{score:i=>{yt("#cscore").textContent=i,i>=5&&Ns("roof5"),i>Wc&&(Wc=i,fn("catrec",i)),to()},fish:i=>{Gc+=i,fn("fish",Gc),to()},jump:()=>{yt("#ctip").style.opacity=0,We.classList.add("on")},wind:i=>{let t=yt("#cwind");t.className=i>0?"fav":i<0?"con":"no",t.querySelector("span").textContent=i>0?$t("a favor","tailwind"):i<0?$t("contra","headwind"):$t("sem vento","no wind"),t.querySelectorAll("i").forEach((e,n)=>e.className=n<Math.abs(i)?"f":"")},over:i=>{We.classList.remove("on"),yt("#cover h3").textContent=i.score===0?$t("Quase!","So close!"):i.score===1?$t("1 telhado","1 rooftop"):$t(`${i.score} telhados`,`${i.score} rooftops`),yt("#cover p").textContent={fall:$t("O gato caiu de p\xE9. Sempre caem.","The cat landed on its feet. They always do."),wall:$t("Bateu na parede. Mire um pouco mais alto.","Hit the wall. Aim a little higher."),sphynx:$t("O Sphynx alcan\xE7ou voc\xEA. Pule mais r\xE1pido.","The Sphynx caught you. Jump sooner.")}[i.why],eh.hidden=!1}}}),Tf=()=>{eh.hidden=!0,we.reset(),yt("#ctip").style.opacity=1};yt("#cagain").onclick=()=>{Tf(),We.focus({preventScroll:!0})};We.addEventListener("pointerdown",i=>{if(!(i.pointerType==="touch"&&!We.classList.contains("on")&&!we.near(i.offsetX,i.offsetY))&&we.aimStart(i.clientX,i.clientY))try{We.setPointerCapture(i.pointerId)}catch{}});We.addEventListener("pointermove",i=>we.aimMove(i.clientX,i.clientY));We.addEventListener("pointerup",()=>we.aimEnd());We.addEventListener("pointercancel",()=>we.aimCancel());var Ef=!1;We.addEventListener("touchstart",i=>{let t=i.touches[0],e=We.getBoundingClientRect();Ef=We.classList.contains("on")||we.near(t.clientX-e.left,t.clientY-e.top)},{passive:!0});We.addEventListener("touchmove",i=>{Ef&&i.cancelable&&i.preventDefault()},{passive:!1});var vr=[70,-80];We.addEventListener("keydown",i=>{let t={ArrowRight:[8,0],ArrowLeft:[-8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[i.key];t&&(i.preventDefault(),vr=[Math.max(10,Math.min(165,vr[0]+t[0])),Math.max(-165,Math.min(0,vr[1]+t[1]))],we.aimSet(...vr)),(i.key===" "||i.key==="Enter")&&(i.preventDefault(),we.state==="over"?Tf():(we.aimSet(...vr),we.aimEnd()))});var wf=yt("#cfull");document.fullscreenEnabled||(wf.hidden=!0);wf.onclick=()=>document.fullscreenElement?document.exitFullscreen():yt("#stage").requestFullscreen().catch(()=>{});document.addEventListener("fullscreenchange",()=>{we.resize()});function v_(i){let t=document.createElement("canvas");t.width=320,t.height=240;let e=t.getContext("2d");e.scale(.5,.5),Ic(e,i,640,480,0);let n=_r(i,230,260,991+i*31);e.drawImage(n.cv,-30-n.P2,330-n.P2);let s=_r(i,190,260,77+i*17);return e.drawImage(s.cv,420-s.P2,290-s.P2),t}var so=yt("#worlds");In.forEach((i,t)=>{let e=document.createElement("button");e.type="button",e.append(document.createElement("span")),e.onclick=()=>Af(t,!0),so.append(e)});var lf=!1,M_=()=>{lf||(lf=!0,In.forEach((i,t)=>so.children[t].prepend(v_(t))))};function Af(i,t){io=i,[...so.children].forEach((e,n)=>e.setAttribute("aria-pressed",n===i)),to(),Rr=!0,t&&(Me("tap"),Za.includes(i)||(Za.push(i),fn("seen",Za),Za.length===7&&Ns("world7")),He||yt("#stage").getBoundingClientRect().bottom<innerHeight*.35&&yt("#stage").scrollIntoView({block:"center"}))}var nh=yt("#prev"),b_=nh.getContext("2d"),Vi="cat",cf=0,Ls=0,S_={cat:Xa,hat:Ac,neck:Cc};function T_(i){cf+=i,Ls=Math.max(0,Ls-i*2.2);let t=b_;t.setTransform(1,0,0,1,0,0);let e=t.createLinearGradient(0,0,0,560);e.addColorStop(0,"#2c3fae"),e.addColorStop(1,"#5a6fe0"),t.fillStyle=e,t.fillRect(0,0,640,560),t.fillStyle="#f2f4ff",t.beginPath(),t.arc(520,116,58,0,7),t.fill(),t.fillStyle="#101642",t.fillRect(0,452,640,108),t.fillStyle="#aab8ff",t.fillRect(0,452,640,7);let n=Math.sin(Ls*Math.PI)*90;t.fillStyle="rgba(5,8,34,.45)",t.beginPath(),t.ellipse(300,466,130-n*.5,13,0,0,7),t.fill(),t.translate(300,456-n),t.scale(3.25,3.25),Cs(t,Ge,cf,{squash:Ls>.9?.4:0})}nh.onclick=()=>{Ls=1,Me("meow")};function ih(){let i=yt("#items");i.innerHTML="";for(let[t,e]of Object.entries(S_[Vi])){let n=document.createElement("button"),s=document.createElement("canvas"),r=s.getContext("2d");s.width=176,s.height=148,n.type="button";let o={...Ge,[Vi]:t};Vi==="cat"?(r.translate(84,138),r.scale(1.18,1.18)):(r.translate(30,Vi==="hat"?238:200),r.scale(2,2)),Cs(r,o,1),n.append(s,jn(e)),n.setAttribute("aria-pressed",Ge[Vi]===t),n.onclick=()=>{Ge[Vi]=t,fn("look",Ge),Ls=1,Me("tap"),[...i.children].forEach(a=>a.setAttribute("aria-pressed",a===n))},i.append(n)}}je("[data-tab]").forEach(i=>i.onclick=()=>{Vi=i.dataset.tab,je("[data-tab]").forEach(t=>t.setAttribute("aria-pressed",t===i)),Me("tap"),ih()});var Ar=dn("tio","tio");Ya[Ar]||(Ar="tio");var Mr=dn("brasarec",0),Xc={wave:0,kills:0};var eo=yt("#bg"),Cr=yt("#bstage"),sh=yt("#bskill"),E_=sh.querySelector("canvas").getContext("2d"),Cf=i=>[".bhud",".blife","#bskill"].forEach(t=>yt(t).hidden=!i),ja=0,qc=null,Yc=()=>{yt("#bmap").textContent=qc?jn(qc):"",yt("#bleft").textContent=$t(ja===1?"Falta 1":`Faltam ${ja}`,`${ja} left`)},un=tf(eo,{base:"img/brasa/",sfx:Me,T:$t,reduce:Jn,who:()=>Ar,ev:{wave:(i,t)=>{yt("#bw").textContent=i,qc=t,Yc()},left:i=>{ja=i,Yc()},hp:(i,t)=>{yt(".blife i i").style.width=i/t*100+"%",yt("#bhp").textContent=Math.ceil(i)},boss:i=>{yt("#bboss").hidden=!i,yt("#bboss i i").style.width="100%"},bossHp:i=>yt("#bboss i i").style.width=i*100+"%",bossDead:()=>Ns("boss"),pick:(i,t)=>{let e=un.wave;yt("#bpick h3").textContent=e%5===0?$t("Domingo salvo! E a horda continua","Sunday saved! The horde goes on"):$t(`Onda ${e} vencida!`,`Wave ${e} cleared!`);let n=yt(".ups");n.innerHTML="";for(let s of i){let r=yr[s],o=document.createElement("button"),a=document.createElement("canvas"),l=t[s];o.type="button",a.width=a.height=120,Nc(a.getContext("2d"),r.img,un.img,1),o.append(a),o.insertAdjacentHTML("beforeend",`<b>${jn(r)[0]}</b><span>${jn(r)[1]}</span>`+(l&&s!=="lanche"?`<small>${$t("N\xEDvel","Level")} ${l+1}</small>`:"")),o.onclick=()=>{yt("#bpick").hidden=!0,Me("gold"),un.choose(s)},n.append(o)}yt("#bpick").hidden=!1},over:i=>{Xc=i,Cf(!1);let t=i.wave>Mr;t&&(Mr=i.wave,fn("brasarec",Mr)),yt("#bover h3").textContent=$t(`Onda ${i.wave}`,`Wave ${i.wave}`),yt("#bover p").textContent=(t?$t("Novo recorde! ","New best! "):"")+$t(`${i.kills} vegetais foram para a grelha.`,`${i.kills} veggies hit the grill.`)+(t?"":$t(` Seu recorde \xE9 a onda ${Mr}.`,` Your best is wave ${Mr}.`)),yt("#bover").hidden=!1},skill:i=>{sh.classList.toggle("pr",i>=1);let t=E_;t.clearRect(0,0,120,120),t.save(),t.translate(60,60),t.scale(.72,.72),t.translate(-60,-60),Nc(t,"t",un.img,1),t.restore(),i<1&&(t.fillStyle="rgba(38,13,24,.72)",t.beginPath(),t.moveTo(60,60),t.arc(60,60,60,-Math.PI/2+i*Math.PI*2,Math.PI*1.5),t.fill())}}}),w_=()=>{yt("#bstart").hidden=yt("#bover").hidden=yt("#bpick").hidden=!0,Cf(!0),Me("fire"),un.start();let i=Cr.getBoundingClientRect();(i.top<70||i.bottom>innerHeight)&&Cr.scrollIntoView({block:"center"}),eo.focus({preventScroll:!0})};yt("#bgo").onclick=yt("#bagain").onclick=w_;sh.onclick=()=>{un.skill()||Me("no")};addEventListener("keydown",i=>{if(He||document.querySelector("dialog[open]"))return;let t=Cr.getBoundingClientRect(),e=document.activeElement;t.bottom<0||t.top>innerHeight||!(e===eo||Cr.contains(e))||(i.key===" "&&e===eo&&(i.preventDefault(),un.state==="play"&&un.skill()),"123".includes(i.key)&&!yt("#bpick").hidden&&yt(".ups").children[i.key-1]?.click())});var hf,Rf=(i,t)=>{je(".fala").forEach(e=>e.parentElement.classList.remove("on")),i.querySelector(".fala").textContent=t,i.classList.add("on"),clearTimeout(hf),hf=setTimeout(()=>i.classList.remove("on"),1700)},uf=[["Aqui n\xE3o!!","Not here!!"],["Mais fogo!!","More fire!!"],["Quem manda sou eu!","I'm the boss here!"],["Olha o peixe!!","Fish coming!!"]],A_=0;yt("#btio").onclick=()=>{let i=yt("#btio");i.classList.remove("hit"),i.offsetWidth,i.classList.add("hit"),Rf(i,$t(...uf[A_++%uf.length])),Me("fire")};function C_(){let i=yt("#tios");i.innerHTML="";for(let[t,e]of Object.entries(Ya)){let n=document.createElement("button");n.type="button",n.setAttribute("aria-pressed",Ar===t),n.innerHTML=`<span class="fala"></span><img src="img/brasa/${t}.webp" alt="" loading="lazy">${jn(e)}`,n.onclick=()=>{Ar=t,fn("tio",t),Me("tap"),[...i.children].forEach(s=>s.setAttribute("aria-pressed",s===n)),Rf(n,$t(...e.say))},i.append(n)}}var Zc=[["The cat is on the roof.","O gato est\xE1 no telhado."],["Look at the moon.","Olhe para a lua."],["I forgot my parachute.","Esqueci meu paraquedas."],["One more time, please.","Mais uma vez, por favor."]],If=yt("#demo"),R_=If.querySelector("canvas"),I_=R_.getContext("2d"),Sr=yt("#den"),$c=yt("#dpt"),br=0,ff=0,Jc=-1,Rs=0;function df(i){Jc=i,Sr.innerHTML=Zc[i][0].split(" ").map(t=>`<span>${t}</span>`).join(" "),$c.textContent=Zc[i][1],$c.classList.remove("on"),Sr.parentElement.classList.remove("in"),Sr.offsetWidth,Sr.parentElement.classList.add("in")}function P_(i){ff+=i,br+=i,Jc<0&&df(0);let t=Sr.children,e=t.length,n=Jn?e:(br-.5)/.36,s=!Jn&&n>=0&&n<e;for(let c=0;c<e;c++)t[c].className=c<=n?"on":"";(Jn||br>.5+e*.36+.5)&&$c.classList.add("on"),!Jn&&br>.5+e*.36+3&&(br=0,df((Jc+1)%Zc.length)),Rs+=((s?1:.12)-Rs)*Math.min(1,i*9);let r=I_,o=Jn?1:ff;r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,560,300),r.lineCap=r.lineJoin="round",r.fillStyle="#0c2a22",r.beginPath(),r.ellipse(280,280,262,15,0,0,7),r.fill();for(let c=0;c<3;c++){let h=(o*.9+c/3)%1;r.globalAlpha=Rs*(1-h)*.9,r.strokeStyle="#c3efb0",r.lineWidth=5,r.beginPath(),r.arc(372,160,22+h*74,Math.PI*.82,Math.PI*1.18),r.stroke()}r.globalAlpha=1,r.save(),r.translate(440,156),r.rotate(.07+Math.sin(o*22)*.006*Rs),r.fillStyle="#07130f",r.beginPath(),r.roundRect(-62,-118,124,236,24),r.fill(),r.fillStyle="#1d5a49",r.beginPath(),r.roundRect(-54,-110,108,220,17),r.fill(),r.strokeStyle="#c3efb0",r.fillStyle="#c3efb0",r.lineWidth=4,r.beginPath(),r.arc(0,-78,7,Math.PI,0),r.stroke(),r.beginPath(),r.roundRect(-11,-77,22,17,4),r.fill(),r.fillStyle="#fff",r.font="30px Bagel,sans-serif",r.textAlign="center";let a=new Date;r.fillText(String(a.getHours()).padStart(2,"0")+":"+String(a.getMinutes()).padStart(2,"0"),0,-24),r.fillStyle="#0c2a22",r.beginPath(),r.roundRect(-46,6,92,74,14),r.fill(),r.fillStyle="#c3efb0";for(let c=0;c<9;c++){let h=7+(Math.abs(Math.sin(o*7.3+c*1.9))*.6+Math.abs(Math.sin(o*4.1+c*.8))*.4)*42*Rs;r.beginPath(),r.roundRect(-37+c*8.7,43-h/2,5,h,2.5),r.fill()}r.restore();let l=Math.abs(Math.sin(o*4.36))*Rs;r.save(),r.translate(160,279),r.scale(2.05,2.05),r.scale(1+l*.018,1-l*.03),Cs(r,{cat:Ge.cat,hat:"nada",neck:Ge.neck},o),r.strokeStyle="#ffc43d",r.lineWidth=6,r.beginPath(),r.ellipse(15,-66,17,29,.12,Math.PI*1.02,Math.PI*1.86),r.stroke(),r.fillStyle="#ff7a2b",r.beginPath(),r.ellipse(1,-62,8,11.5,0,0,7),r.fill(),r.fillStyle="#ffc43d",r.beginPath(),r.ellipse(1,-62,4,6.5,0,0,7),r.fill(),r.restore()}var De=yt("#lb"),ro=De.querySelector(".in"),Tr=[],xi=0,L_=/github\.io$/.test(location.hostname);function Fs(i){xi=(i+Tr.length)%Tr.length;let t=new Image;t.src=Tr[xi].src,t.alt=Tr[xi].alt,ro.replaceChildren(t)}je(".reel").forEach(i=>{let t=[...i.querySelectorAll(".sh img")];t.forEach((e,n)=>e.parentElement.onclick=()=>{Tr=t,De.classList.remove("solo"),Fs(n),De.showModal()}),i.addEventListener("keydown",e=>{e.target===i&&(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),i.scrollBy({left:e.key==="ArrowRight"?400:-400,behavior:"smooth"}))})});je(".vid").forEach(i=>i.onclick=()=>{let t;i.dataset.yt&&L_?(t=document.createElement("iframe"),t.src=`https://www.youtube-nocookie.com/embed/${i.dataset.yt}?autoplay=1&rel=0&playsinline=1`,t.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",t.allowFullscreen=!0,t.title="Trailer",t.referrerPolicy="strict-origin-when-cross-origin"):(t=document.createElement("video"),t.src=i.dataset.mp4,t.controls=t.autoplay=t.playsInline=!0),ro.replaceChildren(t),De.classList.add("solo"),De.showModal()});De.querySelector(".cl").onclick=()=>De.close();De.querySelector(".pv").onclick=()=>Fs(xi-1);De.querySelector(".nx").onclick=()=>Fs(xi+1);De.addEventListener("close",()=>ro.replaceChildren());De.onclick=i=>{(i.target===De||i.target===ro)&&De.close()};De.addEventListener("keydown",i=>{De.classList.contains("solo")||(i.key==="ArrowLeft"&&Fs(xi-1),i.key==="ArrowRight"&&Fs(xi+1))});var Pf=0;De.addEventListener("touchstart",i=>Pf=i.touches[0].clientX,{passive:!0});De.addEventListener("touchend",i=>{let t=i.changedTouches[0].clientX-Pf;!De.classList.contains("solo")&&Math.abs(t)>50&&Fs(xi+(t<0?1:-1))});var Rr=!0,$n=[],Er=1,Oc={day:["#0a4fc4","#176fdd","#6cc3ff"],low:["#0d55c8","#1a6fdb","#58b2fb"],dusk:["#3a3aa8","#a3529c","#ff9a62"]},pf=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Bc=(i,t,e)=>{let n=pf(i),s=pf(t);return"#"+n.map((r,o)=>Math.round(r+(s[o]-r)*e).toString(16).padStart(2,"0")).join("")};function Lf(i){i.forEach((t,e)=>Os.style.setProperty("--s"+e,t)),yt("meta[name=theme-color]").content=i[0]}var D_=yt("#ruler"),Ir=[["#fall","Fall","Fall"],["#cat","Cat Jumps","Cat Jumps"],["#brasa","Brasa Total","Brasa Total"],["#fdinglis","FDINGLIS","FDINGLIS"],["#chao","Ch\xE3o","Ground"]];Ir.forEach(i=>{let t=document.createElement("a");t.href=i[0],D_.append(t),i.push(t)});var Pn=i=>yt(i).getBoundingClientRect().top+scrollY;function Hi(){let i=innerHeight;Er=Math.max(1,Os.scrollHeight-i);let t=Pn("#cat"),e=Pn("#reel-fall");$n=[[0,4e3],[Pn("#fall"),2600],[e-i*.4,900],[t,120],[Pn("#stage")+yt("#stage").offsetHeight-i*.5,40],[Pn("#brasa")-i*.3,6],[Pn("#bstage"),3],[Pn("#fdinglis")-i*.3,1],[Er,0]],$n.sort((s,r)=>s[0]-r[0]),Rr=!0,Hi.k={f:Pn("#fall"),r:e-i*.55,c:t-i*.28};let n=1;[...Ir].reverse().forEach(s=>{let r=Math.min(n,Pn(s[0])/Er);s[3].style.top=r*100+"%",n=r-.07})}var $a=(i,t,e)=>Math.max(0,Math.min(1,(i-t)/Math.max(1,e-t))),kc=scrollY,Df=0,mf=!0;function U_(){let i=scrollY,t=0;for(let s=0;s<$n.length-1;s++)if(i>=$n[s][0]){let r=$a(i,$n[s][0],$n[s+1][0]);t=$n[s][1]+($n[s+1][1]-$n[s][1])*r}i>=Er-2&&(t=0),yt("#alt").textContent=Qn(t)+" m";let e=i/Er;yt("#mark").style.top=e*100+"%";let n=null;if(Ir.forEach(s=>{i>=Pn(s[0])-innerHeight*.5&&(n=s)}),Ir.forEach(s=>s[3].classList.toggle("on",s===n)),yt("#bar").classList.toggle("s",i>40),!He){let s=Hi.k,r=$a(i,0,s.f),o=$a(i,s.f+innerHeight*.2,s.r),a=$a(i,s.r,s.c),l=Oc.day.map((h,u)=>Bc(h,Oc.low[u],r));l=l.map((h,u)=>Bc(h,Oc.dusk[u],o));let c=In[io].sky;l=l.map((h,u)=>Bc(h,c[u],a)),Lf(l),Df=a,yt("#gl").style.opacity=1-Math.max(0,Math.min(1,(a-.35)/.5)),yt("#stars").style.opacity=a*.8,pe?.night(a)}}yt("#up").onclick=()=>{Me("jump"),scrollTo({top:0,behavior:Jn?"auto":"smooth"})};var N_=je(".logo, #alt, .tools, .hero .txt, #fall .txt, .ctl, #cat .head"),gf=je(".dock"),F_=yt("#stage"),Ja=performance.now(),Ka=0;function O_(){let i=innerHeight,t=innerWidth,e=null,n=1e9;for(let c of gf){let h=c.getBoundingClientRect(),u=Math.abs(h.top+h.height/2-i/2);u<n&&(n=u,e=[c,h])}let[s,r]=e,o=r.top+r.height/2,a=+s.dataset.s*Math.min(1,r.width/i*1.55)*Math.min(1.15,r.height/i*1.55),l=s===gf[1]&&o<0;pe.avoid(N_.map(c=>c.getBoundingClientRect()).filter(c=>c.bottom>-80&&c.top<i+80).map(c=>[c.left/t*2-1-.02,1-c.bottom/i*2-.02,c.right/t*2-1+.02,1-c.top/i*2+.02])),pe.dock((r.left+r.width/2)/t*2-1,l?-2.6:-(o/i*2-1),a)}function Uf(i){requestAnimationFrame(Uf);let t=Math.min(.05,(i-Ja)/1e3);if(i-Ja>34&&i-Ja<400&&pe&&!document.hidden?++Ka===90&&pe.low():Ka>0&&Ka<90&&(Ka-=.5),Ja=i,document.hidden)return;if((scrollY!==kc||Rr)&&(pe&&!He&&!mf&&pe.push((scrollY-kc)*.16),kc=scrollY,Rr=!1,mf=!1,U_()),pe&&(He||Df<.9)){if(He){let a=620*t,l=0,c=0;(Ln.ArrowLeft||Ln.a)&&(l-=a),(Ln.ArrowRight||Ln.d)&&(l+=a),(Ln.ArrowUp||Ln.w)&&(c-=a),(Ln.ArrowDown||Ln.s)&&(c+=a),(l||c)&&pe.moveBy(l,c)}else O_();pe.frame(t);let o=yt("#bub");if(o.classList.contains("on")){let a=pe.project();o.style.transform=`translate(${Math.min(innerWidth-o.offsetWidth-12,Math.max(12,a.x-10))}px,${Math.max(70,a.y-innerHeight*(He?.15:.24))}px)`}}if(He)return;let e=F_.getBoundingClientRect();e.bottom>0&&e.top<innerHeight&&we.frame(t);let n=nh.getBoundingClientRect();n.bottom>0&&n.top<innerHeight&&T_(t);let s=Cr.getBoundingClientRect();s.bottom>0&&s.top<innerHeight&&!document.querySelector("dialog[open]")&&un.frame(t);let r=If.getBoundingClientRect();r.bottom>0&&r.top<innerHeight&&P_(t)}var B_=()=>{we.resize(),un.resize(),Hi()},xf=innerWidth;addEventListener("resize",()=>{innerWidth!==xf||document.fullscreenElement?(xf=innerWidth,B_()):Hi()});_f.push(C_,Yc,bf,Qc,to,ih,()=>{Ir.forEach(i=>i[3].textContent=$t(i[1],i[2])),[...so.children].forEach((i,t)=>i.querySelector("span").textContent=jn(In[t])),we.reset(),eh.hidden=!0},Hi);we.resize();we.reset();un.resize();Af(0);yf(Bs);M_();new ResizeObserver(()=>Hi()).observe(document.body);document.fonts?.ready.then(()=>{ih(),Hi()});location.hash==="#jogar"&&no();requestAnimationFrame(Uf);window.__fdi={F:pe,cg:we,bz:un,start:no,stop:th,look:Ge};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
