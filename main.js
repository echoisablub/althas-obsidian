var AlthasLib=(()=>{var Do=Object.create;var Ee=Object.defineProperty;var To=Object.getOwnPropertyDescriptor;var Oo=Object.getOwnPropertyNames;var Vo=Object.getPrototypeOf,No=Object.prototype.hasOwnProperty;var Mo=(e,t,n)=>t in e?Ee(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Lo=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},xs=(e,t)=>{for(var n in t)Ee(e,n,{get:t[n],enumerable:!0})},ks=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Oo(t))!No.call(e,s)&&s!==n&&Ee(e,s,{get:()=>t[s],enumerable:!(r=To(t,s))||r.enumerable});return e};var Ro=(e,t,n)=>(n=e!=null?Do(Vo(e)):{},ks(t||!e||!e.__esModule?Ee(n,"default",{value:e,enumerable:!0}):n,e)),Bo=e=>ks(Ee({},"__esModule",{value:!0}),e);var on=(e,t,n)=>Mo(e,typeof t!="symbol"?t+"":t,n);var Co=Lo((Gh,Ao)=>{var et=-1,P=1,N=0;function sn(e,t,n,r,s){if(e===t)return e?[[N,e]]:[];if(n!=null){var i=Pa(e,t,n);if(i)return i}var o=ys(e,t),c=e.substring(0,o);e=e.substring(o),t=t.substring(o),o=rr(e,t);var l=e.substring(e.length-o);e=e.substring(0,e.length-o),t=t.substring(0,t.length-o);var h=Ba(e,t);return c&&h.unshift([N,c]),l&&h.push([N,l]),bs(h,s),r&&ja(h),h}function Ba(e,t){var n;if(!e)return[[P,t]];if(!t)return[[et,e]];var r=e.length>t.length?e:t,s=e.length>t.length?t:e,i=r.indexOf(s);if(i!==-1)return n=[[P,r.substring(0,i)],[N,s],[P,r.substring(i+s.length)]],e.length>t.length&&(n[0][0]=n[2][0]=et),n;if(s.length===1)return[[et,e],[P,t]];var o=Fa(e,t);if(o){var c=o[0],l=o[1],h=o[2],a=o[3],u=o[4],d=sn(c,h),f=sn(l,a);return d.concat([[N,u]],f)}return $a(e,t)}function $a(e,t){for(var n=e.length,r=t.length,s=Math.ceil((n+r)/2),i=s,o=2*s,c=new Array(o),l=new Array(o),h=0;h<o;h++)c[h]=-1,l[h]=-1;c[i+1]=0,l[i+1]=0;for(var a=n-r,u=a%2!==0,d=0,f=0,p=0,g=0,y=0;y<s;y++){for(var m=-y+d;m<=y-f;m+=2){var _=i+m,k;m===-y||m!==y&&c[_-1]<c[_+1]?k=c[_+1]:k=c[_-1]+1;for(var v=k-m;k<n&&v<r&&e.charAt(k)===t.charAt(v);)k++,v++;if(c[_]=k,k>n)f+=2;else if(v>r)d+=2;else if(u){var U=i+a-m;if(U>=0&&U<o&&l[U]!==-1){var A=n-l[U];if(k>=A)return yo(e,t,k,v)}}}for(var q=-y+p;q<=y-g;q+=2){var U=i+q,A;q===-y||q!==y&&l[U-1]<l[U+1]?A=l[U+1]:A=l[U-1]+1;for(var it=A-q;A<n&&it<r&&e.charAt(n-A-1)===t.charAt(r-it-1);)A++,it++;if(l[U]=A,A>n)g+=2;else if(it>r)p+=2;else if(!u){var _=i+a-q;if(_>=0&&_<o&&c[_]!==-1){var k=c[_],v=i+k-_;if(A=n-A,k>=A)return yo(e,t,k,v)}}}}return[[et,e],[P,t]]}function yo(e,t,n,r){var s=e.substring(0,n),i=t.substring(0,r),o=e.substring(n),c=t.substring(r),l=sn(s,i),h=sn(o,c);return l.concat(h)}function ys(e,t){if(!e||!t||e.charAt(0)!==t.charAt(0))return 0;for(var n=0,r=Math.min(e.length,t.length),s=r,i=0;n<s;)e.substring(i,s)==t.substring(i,s)?(n=s,i=n):r=s,s=Math.floor((r-n)/2+n);return So(e.charCodeAt(s-1))&&s--,s}function bo(e,t){var n=e.length,r=t.length;if(n==0||r==0)return 0;n>r?e=e.substring(n-r):n<r&&(t=t.substring(0,n));var s=Math.min(n,r);if(e==t)return s;for(var i=0,o=1;;){var c=e.substring(s-o),l=t.indexOf(c);if(l==-1)return i;o+=l,(l==0||e.substring(s-o)==t.substring(0,o))&&(i=o,o++)}}function rr(e,t){if(!e||!t||e.slice(-1)!==t.slice(-1))return 0;for(var n=0,r=Math.min(e.length,t.length),s=r,i=0;n<s;)e.substring(e.length-s,e.length-i)==t.substring(t.length-s,t.length-i)?(n=s,i=n):r=s,s=Math.floor((r-n)/2+n);return Eo(e.charCodeAt(e.length-s))&&s--,s}function Fa(e,t){var n=e.length>t.length?e:t,r=e.length>t.length?t:e;if(n.length<4||r.length*2<n.length)return null;function s(f,p,g){for(var y=f.substring(g,g+Math.floor(f.length/4)),m=-1,_="",k,v,U,A;(m=p.indexOf(y,m+1))!==-1;){var q=ys(f.substring(g),p.substring(m)),it=rr(f.substring(0,g),p.substring(0,m));_.length<it+q&&(_=p.substring(m-it,m)+p.substring(m,m+q),k=f.substring(0,g-it),v=f.substring(g+q),U=p.substring(0,m-it),A=p.substring(m+q))}return _.length*2>=f.length?[k,v,U,A,_]:null}var i=s(n,r,Math.ceil(n.length/4)),o=s(n,r,Math.ceil(n.length/2)),c;if(!i&&!o)return null;o?i?c=i[4].length>o[4].length?i:o:c=o:c=i;var l,h,a,u;e.length>t.length?(l=c[0],h=c[1],a=c[2],u=c[3]):(a=c[0],u=c[1],l=c[2],h=c[3]);var d=c[4];return[l,h,a,u,d]}function ja(e){for(var t=!1,n=[],r=0,s=null,i=0,o=0,c=0,l=0,h=0;i<e.length;)e[i][0]==N?(n[r++]=i,o=l,c=h,l=0,h=0,s=e[i][1]):(e[i][0]==P?l+=e[i][1].length:h+=e[i][1].length,s&&s.length<=Math.max(o,c)&&s.length<=Math.max(l,h)&&(e.splice(n[r-1],0,[et,s]),e[n[r-1]+1][0]=P,r--,r--,i=r>0?n[r-1]:-1,o=0,c=0,l=0,h=0,s=null,t=!0)),i++;for(t&&bs(e),Ha(e),i=1;i<e.length;){if(e[i-1][0]==et&&e[i][0]==P){var a=e[i-1][1],u=e[i][1],d=bo(a,u),f=bo(u,a);d>=f?(d>=a.length/2||d>=u.length/2)&&(e.splice(i,0,[N,u.substring(0,d)]),e[i-1][1]=a.substring(0,a.length-d),e[i+1][1]=u.substring(d),i++):(f>=a.length/2||f>=u.length/2)&&(e.splice(i,0,[N,a.substring(0,f)]),e[i-1][0]=P,e[i-1][1]=u.substring(0,u.length-f),e[i+1][0]=et,e[i+1][1]=a.substring(f),i++),i++}i++}}var xo=/[^a-zA-Z0-9]/,ko=/\s/,_o=/[\r\n]/,Ga=/\n\r?\n$/,za=/^\r?\n\r?\n/;function Ha(e){function t(f,p){if(!f||!p)return 6;var g=f.charAt(f.length-1),y=p.charAt(0),m=g.match(xo),_=y.match(xo),k=m&&g.match(ko),v=_&&y.match(ko),U=k&&g.match(_o),A=v&&y.match(_o),q=U&&f.match(Ga),it=A&&p.match(za);return q||it?5:U||A?4:m&&!k&&v?3:k||v?2:m||_?1:0}for(var n=1;n<e.length-1;){if(e[n-1][0]==N&&e[n+1][0]==N){var r=e[n-1][1],s=e[n][1],i=e[n+1][1],o=rr(r,s);if(o){var c=s.substring(s.length-o);r=r.substring(0,r.length-o),s=c+s.substring(0,s.length-o),i=c+i}for(var l=r,h=s,a=i,u=t(r,s)+t(s,i);s.charAt(0)===i.charAt(0);){r+=s.charAt(0),s=s.substring(1)+i.charAt(0),i=i.substring(1);var d=t(r,s)+t(s,i);d>=u&&(u=d,l=r,h=s,a=i)}e[n-1][1]!=l&&(l?e[n-1][1]=l:(e.splice(n-1,1),n--),e[n][1]=h,a?e[n+1][1]=a:(e.splice(n+1,1),n--))}n++}}function bs(e,t){e.push([N,""]);for(var n=0,r=0,s=0,i="",o="",c;n<e.length;){if(n<e.length-1&&!e[n][1]){e.splice(n,1);continue}switch(e[n][0]){case P:s++,o+=e[n][1],n++;break;case et:r++,i+=e[n][1],n++;break;case N:var l=n-s-r-1;if(t){if(l>=0&&Uo(e[l][1])){var h=e[l][1].slice(-1);if(e[l][1]=e[l][1].slice(0,-1),i=h+i,o=h+o,!e[l][1]){e.splice(l,1),n--;var a=l-1;e[a]&&e[a][0]===P&&(s++,o=e[a][1]+o,a--),e[a]&&e[a][0]===et&&(r++,i=e[a][1]+i,a--),l=a}}if(vo(e[n][1])){var h=e[n][1].charAt(0);e[n][1]=e[n][1].slice(1),i+=h,o+=h}}if(n<e.length-1&&!e[n][1]){e.splice(n,1);break}if(i.length>0||o.length>0){i.length>0&&o.length>0&&(c=ys(o,i),c!==0&&(l>=0?e[l][1]+=o.substring(0,c):(e.splice(0,0,[N,o.substring(0,c)]),n++),o=o.substring(c),i=i.substring(c)),c=rr(o,i),c!==0&&(e[n][1]=o.substring(o.length-c)+e[n][1],o=o.substring(0,o.length-c),i=i.substring(0,i.length-c)));var u=s+r;i.length===0&&o.length===0?(e.splice(n-u,u),n=n-u):i.length===0?(e.splice(n-u,u,[P,o]),n=n-u+1):o.length===0?(e.splice(n-u,u,[et,i]),n=n-u+1):(e.splice(n-u,u,[et,i],[P,o]),n=n-u+2)}n!==0&&e[n-1][0]===N?(e[n-1][1]+=e[n][1],e.splice(n,1)):n++,s=0,r=0,i="",o="";break}}e[e.length-1][1]===""&&e.pop();var d=!1;for(n=1;n<e.length-1;)e[n-1][0]===N&&e[n+1][0]===N&&(e[n][1].substring(e[n][1].length-e[n-1][1].length)===e[n-1][1]?(e[n][1]=e[n-1][1]+e[n][1].substring(0,e[n][1].length-e[n-1][1].length),e[n+1][1]=e[n-1][1]+e[n+1][1],e.splice(n-1,1),d=!0):e[n][1].substring(0,e[n+1][1].length)==e[n+1][1]&&(e[n-1][1]+=e[n+1][1],e[n][1]=e[n][1].substring(e[n+1][1].length)+e[n+1][1],e.splice(n+1,1),d=!0)),n++;d&&bs(e,t)}function So(e){return e>=55296&&e<=56319}function Eo(e){return e>=56320&&e<=57343}function vo(e){return Eo(e.charCodeAt(0))}function Uo(e){return So(e.charCodeAt(e.length-1))}function Ja(e){for(var t=[],n=0;n<e.length;n++)e[n][1].length>0&&t.push(e[n]);return t}function ws(e,t,n,r){return Uo(e)||vo(r)?null:Ja([[N,e],[et,t],[P,n],[N,r]])}function Pa(e,t,n){var r=typeof n=="number"?{index:n,length:0}:n.oldRange,s=typeof n=="number"?null:n.newRange,i=e.length,o=t.length;if(r.length===0&&(s===null||s.length===0)){var c=r.index,l=e.slice(0,c),h=e.slice(c),a=s?s.index:null;t:{var u=c+o-i;if(a!==null&&a!==u||u<0||u>o)break t;var d=t.slice(0,u),f=t.slice(u);if(f!==h)break t;var p=Math.min(c,u),g=l.slice(0,p),y=d.slice(0,p);if(g!==y)break t;var m=l.slice(p),_=d.slice(p);return ws(g,m,_,h)}t:{if(a!==null&&a!==c)break t;var k=c,d=t.slice(0,k),f=t.slice(k);if(d!==l)break t;var v=Math.min(i-k,o-k),U=h.slice(h.length-v),A=f.slice(f.length-v);if(U!==A)break t;var m=h.slice(0,h.length-v),_=f.slice(0,f.length-v);return ws(l,m,_,U)}}if(r.length>0&&s&&s.length===0)t:{var g=e.slice(0,r.index),U=e.slice(r.index+r.length),p=g.length,v=U.length;if(o<p+v)break t;var y=t.slice(0,p),A=t.slice(o-v);if(g!==y||U!==A)break t;var m=e.slice(p,i-v),_=t.slice(p,o-v);return ws(g,m,_,U)}return null}function sr(e,t,n,r){return sn(e,t,n,r,!0)}sr.INSERT=P;sr.DELETE=et;sr.EQUAL=N;Ao.exports=sr});var qa={};xs(qa,{Y:()=>ms,diff:()=>Io.default});var ms={};xs(ms,{AbsolutePosition:()=>jn,AbstractConnector:()=>Jr,AbstractStruct:()=>ke,AbstractType:()=>I,Array:()=>Ht,ContentAny:()=>It,ContentBinary:()=>Xt,ContentDeleted:()=>_e,ContentDoc:()=>Kt,ContentEmbed:()=>bt,ContentFormat:()=>D,ContentJSON:()=>nn,ContentString:()=>ot,ContentType:()=>st,Doc:()=>At,GC:()=>G,ID:()=>wt,Item:()=>E,Map:()=>Jt,PermanentUserData:()=>qr,RelativePosition:()=>be,Skip:()=>$,Snapshot:()=>Ke,Text:()=>xe,Transaction:()=>zn,UndoManager:()=>Zr,UpdateDecoderV1:()=>Y,UpdateDecoderV2:()=>J,UpdateEncoderV1:()=>dt,UpdateEncoderV2:()=>tt,XmlElement:()=>qt,XmlFragment:()=>Pt,XmlHook:()=>en,XmlText:()=>Yn,YArrayEvent:()=>Pn,YEvent:()=>zt,YMapEvent:()=>qn,YTextEvent:()=>Xn,YXmlEvent:()=>Kn,applyUpdate:()=>gl,applyUpdateV2:()=>Qn,cleanupYTextFormatting:()=>uo,compareIDs:()=>Bt,compareRelativePositions:()=>Ol,convertUpdateFormatV1ToV2:()=>Ql,convertUpdateFormatV2ToV1:()=>Xi,createAbsolutePositionFromRelativePosition:()=>Tl,createDeleteSet:()=>Zn,createDeleteSetFromStructStore:()=>rs,createDocFromSnapshot:()=>Bl,createID:()=>b,createRelativePositionFromJSON:()=>Sl,createRelativePositionFromTypeIndex:()=>vl,createSnapshot:()=>as,decodeRelativePosition:()=>Il,decodeSnapshot:()=>Ml,decodeSnapshotV2:()=>Mi,decodeStateVector:()=>os,decodeUpdate:()=>Pl,decodeUpdateV2:()=>Gi,diffUpdate:()=>Yl,diffUpdateV2:()=>hs,emptySnapshot:()=>Ll,encodeRelativePosition:()=>Al,encodeSnapshot:()=>Nl,encodeSnapshotV2:()=>Ni,encodeStateAsUpdate:()=>wl,encodeStateAsUpdateV2:()=>Ti,encodeStateVector:()=>xl,encodeStateVectorFromUpdate:()=>ql,encodeStateVectorFromUpdateV2:()=>Hi,equalDeleteSets:()=>Ii,equalSnapshots:()=>Vl,findIndexSS:()=>rt,findRootTypeKey:()=>ls,getItem:()=>$t,getItemCleanEnd:()=>Yr,getItemCleanStart:()=>j,getState:()=>C,getTypeChildren:()=>ra,isDeleted:()=>Yt,isParentOf:()=>Xe,iterateDeletedStructs:()=>Ft,logType:()=>kl,logUpdate:()=>Jl,logUpdateV2:()=>ji,mergeDeleteSets:()=>jt,mergeUpdates:()=>zi,mergeUpdatesV2:()=>We,obfuscateUpdate:()=>Wl,obfuscateUpdateV2:()=>Zl,parseUpdateMeta:()=>Xl,parseUpdateMetaV2:()=>Ji,readUpdate:()=>pl,readUpdateV2:()=>is,relativePositionToJSON:()=>_l,snapshot:()=>Rl,snapshotContainsUpdate:()=>Fl,transact:()=>S,tryGc:()=>zl,typeListToArraySnapshot:()=>sa,typeMapGetAllSnapshot:()=>oo,typeMapGetSnapshot:()=>ca});var O=()=>new Map,cn=e=>{let t=O();return e.forEach((n,r)=>{t.set(r,n)}),t},z=(e,t,n)=>{let r=e.get(t);return r===void 0&&e.set(t,r=n()),r},_s=(e,t)=>{let n=[];for(let[r,s]of e)n.push(t(s,r));return n},Ss=(e,t)=>{for(let[n,r]of e)if(t(r,n))return!0;return!1};var pt=()=>new Set;var ln=e=>e[e.length-1];var Es=(e,t)=>{for(let n=0;n<t.length;n++)e.push(t[n])},ct=Array.from,an=(e,t)=>{for(let n=0;n<e.length;n++)if(!t(e[n],n,e))return!1;return!0},Ue=(e,t)=>{for(let n=0;n<e.length;n++)if(t(e[n],n,e))return!0;return!1};var vs=(e,t)=>{let n=new Array(e);for(let r=0;r<e;r++)n[r]=t(r,n);return n};var gt=Array.isArray;var Wt=class{constructor(){this._observers=O()}on(t,n){return z(this._observers,t,pt).add(n),n}once(t,n){let r=(...s)=>{this.off(t,r),n(...s)};this.on(t,r)}off(t,n){let r=this._observers.get(t);r!==void 0&&(r.delete(n),r.size===0&&this._observers.delete(t))}emit(t,n){return ct((this._observers.get(t)||O()).values()).forEach(r=>r(...n))}destroy(){this._observers=O()}};var H=Math.floor;var Dt=Math.abs;var hn=(e,t)=>e<t?e:t,mt=(e,t)=>e>t?e:t,Ya=Number.isNaN;var un=e=>e!==0?e<0:1/e<0;var Zt=Number.MAX_SAFE_INTEGER,or=Number.MIN_SAFE_INTEGER,Wa=1<<31;var Us=Number.isInteger||(e=>typeof e=="number"&&isFinite(e)&&H(e)===e),Za=Number.isNaN,Qa=Number.parseInt;var lr=String.fromCharCode,$o=String.fromCodePoint,th=lr(65535),Fo=e=>e.toLowerCase(),jo=/^\s*/g,Go=e=>e.replace(jo,""),zo=/([A-Z])/g,ar=(e,t)=>Go(e.replace(zo,n=>`${t}${Fo(n)}`));var Ho=e=>{let t=unescape(encodeURIComponent(e)),n=t.length,r=new Uint8Array(n);for(let s=0;s<n;s++)r[s]=t.codePointAt(s);return r},te=typeof TextEncoder<"u"?new TextEncoder:null,Jo=e=>te.encode(e),As=te?Jo:Ho;var Qt=typeof TextDecoder>"u"?null:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0});Qt&&Qt.decode(new Uint8Array).length===1&&(Qt=null);var dn=(e,t)=>vs(t,()=>e).join("");var Tt=class{constructor(){this.cpos=0,this.cbuf=new Uint8Array(100),this.bufs=[]}},Vt=()=>new Tt;var Po=e=>{let t=e.cpos;for(let n=0;n<e.bufs.length;n++)t+=e.bufs[n].length;return t};var W=e=>{let t=new Uint8Array(Po(e)),n=0;for(let r=0;r<e.bufs.length;r++){let s=e.bufs[r];t.set(s,n),n+=s.length}return t.set(new Uint8Array(e.cbuf.buffer,0,e.cpos),n),t},qo=(e,t)=>{let n=e.cbuf.length;n-e.cpos<t&&(e.bufs.push(new Uint8Array(e.cbuf.buffer,0,e.cpos)),e.cbuf=new Uint8Array(mt(n,t)*2),e.cpos=0)},M=(e,t)=>{let n=e.cbuf.length;e.cpos===n&&(e.bufs.push(e.cbuf),e.cbuf=new Uint8Array(n*2),e.cpos=0),e.cbuf[e.cpos++]=t};var se=M;var w=(e,t)=>{for(;t>127;)M(e,128|127&t),t=H(t/128);M(e,127&t)},Te=(e,t)=>{let n=un(t);for(n&&(t=-t),M(e,(t>63?128:0)|(n?64:0)|63&t),t=H(t/64);t>0;)M(e,(t>127?128:0)|127&t),t=H(t/128)},hr=new Uint8Array(3e4),Xo=hr.length/3,Ko=(e,t)=>{if(t.length<Xo){let n=te.encodeInto(t,hr).written||0;w(e,n);for(let r=0;r<n;r++)M(e,hr[r])}else X(e,As(t))},Yo=(e,t)=>{let n=unescape(encodeURIComponent(t)),r=n.length;w(e,r);for(let s=0;s<r;s++)M(e,n.codePointAt(s))},xt=te&&te.encodeInto?Ko:Yo;var Os=(e,t)=>ie(e,W(t)),ie=(e,t)=>{let n=e.cbuf.length,r=e.cpos,s=hn(n-r,t.length),i=t.length-s;e.cbuf.set(t.subarray(0,s),r),e.cpos+=s,i>0&&(e.bufs.push(e.cbuf),e.cbuf=new Uint8Array(mt(n*2,i)),e.cbuf.set(t.subarray(s)),e.cpos=i)},X=(e,t)=>{w(e,t.byteLength),ie(e,t)},ur=(e,t)=>{qo(e,t);let n=new DataView(e.cbuf.buffer,e.cpos,t);return e.cpos+=t,n},Wo=(e,t)=>ur(e,4).setFloat32(0,t,!1),Zo=(e,t)=>ur(e,8).setFloat64(0,t,!1),Qo=(e,t)=>ur(e,8).setBigInt64(0,t,!1);var Is=new DataView(new ArrayBuffer(4)),tc=e=>(Is.setFloat32(0,e),Is.getFloat32(0)===e),ne=(e,t)=>{switch(typeof t){case"string":M(e,119),xt(e,t);break;case"number":Us(t)&&Dt(t)<=2147483647?(M(e,125),Te(e,t)):tc(t)?(M(e,124),Wo(e,t)):(M(e,123),Zo(e,t));break;case"bigint":M(e,122),Qo(e,t);break;case"object":if(t===null)M(e,126);else if(gt(t)){M(e,117),w(e,t.length);for(let n=0;n<t.length;n++)ne(e,t[n])}else if(t instanceof Uint8Array)M(e,116),X(e,t);else{M(e,118);let n=Object.keys(t);w(e,n.length);for(let r=0;r<n.length;r++){let s=n[r];xt(e,s),ne(e,t[s])}}break;case"boolean":M(e,t?120:121);break;default:M(e,127)}},De=class extends Tt{constructor(t){super(),this.w=t,this.s=null,this.count=0}write(t){this.s===t?this.count++:(this.count>0&&w(this,this.count-1),this.count=1,this.w(this,t),this.s=t)}};var Ds=e=>{e.count>0&&(Te(e.encoder,e.count===1?e.s:-e.s),e.count>1&&w(e.encoder,e.count-2))},Ot=class{constructor(){this.encoder=new Tt,this.s=0,this.count=0}write(t){this.s===t?this.count++:(Ds(this),this.count=1,this.s=t)}toUint8Array(){return Ds(this),W(this.encoder)}};var Ts=e=>{if(e.count>0){let t=e.diff*2+(e.count===1?0:1);Te(e.encoder,t),e.count>1&&w(e.encoder,e.count-2)}},re=class{constructor(){this.encoder=new Tt,this.s=0,this.count=0,this.diff=0}write(t){this.diff===t-this.s?(this.s=t,this.count++):(Ts(this),this.count=1,this.diff=t-this.s,this.s=t)}toUint8Array(){return Ts(this),W(this.encoder)}},fn=class{constructor(){this.sarr=[],this.s="",this.lensE=new Ot}write(t){this.s+=t,this.s.length>19&&(this.sarr.push(this.s),this.s=""),this.lensE.write(t.length)}toUint8Array(){let t=new Tt;return this.sarr.push(this.s),this.s="",xt(t,this.sarr.join("")),ie(t,this.lensE.toUint8Array()),W(t)}};var Z=e=>new Error(e),Q=()=>{throw Z("Method unimplemented")},L=()=>{throw Z("Unexpected case")};var gn=Z("Unexpected end of array"),Vs=Z("Integer out of Range"),nc=(e,t,n)=>{if(t<0||n<0||t+n>e.length)throw gn;return new Uint8Array(e.buffer,e.byteOffset+t,n)},rc=(e,t,n)=>{if(t<0||n<0||t+n>e.length)throw gn;return new DataView(e.buffer,e.byteOffset+t,n)},oe=class{constructor(t){this.arr=t,this.pos=0}},B=e=>new oe(e),fr=e=>e.pos!==e.arr.length;var sc=(e,t)=>{let n=nc(e.arr,e.pos,t);return e.pos+=t,n},K=e=>sc(e,x(e));var Nt=e=>e.arr[e.pos++];var x=e=>{let t=0,n=1,r=e.arr.length;for(;e.pos<r;){let s=e.arr[e.pos++];if(t=t+(s&127)*n,n*=128,s<128)return t;if(t>Zt)throw Vs}throw gn},Ve=e=>{let t=e.arr[e.pos++],n=t&63,r=64,s=(t&64)>0?-1:1;if((t&128)===0)return s*n;let i=e.arr.length;for(;e.pos<i;){if(t=e.arr[e.pos++],n=n+(t&127)*r,r*=128,t<128)return s*n;if(n>Zt)throw Vs}throw gn};var ic=e=>{let t=x(e);if(t===0)return"";{let n=String.fromCodePoint(Nt(e));if(--t<100)for(;t--;)n+=String.fromCodePoint(Nt(e));else for(;t>0;){let r=t<1e4?t:1e4,s=e.arr.subarray(e.pos,e.pos+r);e.pos+=r,n+=String.fromCodePoint.apply(null,s),t-=r}return decodeURIComponent(escape(n))}},oc=e=>Qt.decode(K(e)),_t=Qt?oc:ic;var pr=(e,t)=>{let n=rc(e.arr,e.pos,t);return e.pos+=t,n},cc=e=>pr(e,4).getFloat32(0,!1),lc=e=>pr(e,8).getFloat64(0,!1),ac=e=>pr(e,8).getBigInt64(0,!1);var hc=[e=>{},e=>null,Ve,cc,lc,ac,e=>!1,e=>!0,_t,e=>{let t=x(e),n={};for(let r=0;r<t;r++){let s=_t(e);n[s]=ce(e)}return n},e=>{let t=x(e),n=[];for(let r=0;r<t;r++)n.push(ce(e));return n},K],ce=e=>hc[127-Nt(e)](e),Oe=class extends oe{constructor(t,n){super(t),this.reader=n,this.s=null,this.count=0}read(){return this.count===0&&(this.s=this.reader(this),fr(this)?this.count=x(this)+1:this.count=-1),this.count--,this.s}};var Mt=class extends oe{constructor(t){super(t),this.s=0,this.count=0}read(){if(this.count===0){this.s=Ve(this);let t=un(this.s);this.count=1,t&&(this.s=-this.s,this.count=x(this)+2)}return this.count--,this.s}};var le=class extends oe{constructor(t){super(t),this.s=0,this.count=0,this.diff=0}read(){if(this.count===0){let t=Ve(this),n=t&1;this.diff=H(t/2),this.count=1,n&&(this.count=x(this)+2)}return this.s+=this.diff,this.count--,this.s}},pn=class{constructor(t){this.decoder=new Mt(t),this.str=_t(this.decoder),this.spos=0}read(){let t=this.spos+this.decoder.read(),n=this.str.slice(this.spos,t);return this.spos=t,n}};var rh=crypto.subtle,Ns=crypto.getRandomValues.bind(crypto);var gr=()=>Ns(new Uint32Array(1))[0];var dc="10000000-1000-4000-8000"+-1e11,Ms=()=>dc.replace(/[018]/g,e=>(e^gr()&15>>e/4).toString(16));var mn=Date.now;var mr=e=>new Promise(e);var oh=Promise.all.bind(Promise);var wr=e=>e===void 0?null:e;var yr=class{constructor(){this.map=new Map}setItem(t,n){this.map.set(t,n)}getItem(t){return this.map.get(t)}},Rs=new yr,mc=!0;try{typeof window<"u"&&typeof localStorage<"u"&&localStorage&&(Rs=localStorage,mc=!1)}catch{}var Bs=Rs;var Lt=Symbol("Equality"),wn=(e,t)=>e===t||!!e?.[Lt]?.(t)||!1;var $s=e=>typeof e=="object",Fs=Object.assign,yc=Object.keys;var js=(e,t)=>{for(let n in e)t(e[n],n)};var Ne=e=>yc(e).length;var Gs=e=>{for(let t in e)return!1;return!0},ae=(e,t)=>{for(let n in e)if(!t(e[n],n))return!1;return!0},Me=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),xr=(e,t)=>e===t||Ne(e)===Ne(t)&&ae(e,(n,r)=>(n!==void 0||Me(t,r))&&wn(t[r],n)),bc=Object.freeze,kr=e=>{for(let t in e){let n=e[t];(typeof n=="object"||typeof n=="function")&&kr(e[t])}return bc(e)};var Re=(e,t,n=0)=>{try{for(;n<e.length;n++)e[n](...t)}finally{n<e.length&&Re(e,t,n+1)}};var Sr=e=>e;var Le=(e,t)=>{if(e===t)return!0;if(e==null||t==null||e.constructor!==t.constructor&&(e.constructor||Object)!==(t.constructor||Object))return!1;if(e[Lt]!=null)return e[Lt](t);switch(e.constructor){case ArrayBuffer:e=new Uint8Array(e),t=new Uint8Array(t);case Uint8Array:{if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;break}case Set:{if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;break}case Map:{if(e.size!==t.size)return!1;for(let n of e.keys())if(!t.has(n)||!Le(e.get(n),t.get(n)))return!1;break}case void 0:case Object:if(Ne(e)!==Ne(t))return!1;for(let n in e)if(!Me(e,n)||!Le(e[n],t[n]))return!1;break;case Array:if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!Le(e[n],t[n]))return!1;break;default:return!1}return!0},zs=(e,t)=>t.includes(e);var Be=typeof process<"u"&&process.release&&/node|io\.js/.test(process.release.name)&&Object.prototype.toString.call(typeof process<"u"?process:0)==="[object process]";var ch=typeof navigator<"u"?/Mac/.test(navigator.platform):!1,lt,xc=[],kc=()=>{if(lt===void 0)if(Be){lt=O();let e=process.argv,t=null;for(let n=0;n<e.length;n++){let r=e[n];r[0]==="-"?(t!==null&&lt.set(t,""),t=r):t!==null?(lt.set(t,r),t=null):xc.push(r)}t!==null&&lt.set(t,"")}else typeof location=="object"?(lt=O(),(location.search||"?").slice(1).split("&").forEach(e=>{if(e.length!==0){let[t,n]=e.split("=");lt.set(`--${ar(t,"-")}`,n),lt.set(`-${ar(t,"-")}`,n)}})):lt=O();return lt},vr=e=>kc().has(e);var $e=e=>Be?wr(process.env[e.toUpperCase().replaceAll("-","_")]):wr(Bs.getItem(e));var Hs=e=>vr("--"+e)||$e(e)!==null,Js=Hs("production"),_c=Be&&zs(process.env.FORCE_COLOR,["true","1","2"]),Ps=_c||!vr("--no-colors")&&!Hs("no-color")&&(!Be||process.stdout.isTTY)&&(!Be||vr("--color")||$e("COLORTERM")!==null||($e("TERM")||"").includes("color"));var Sc=e=>new Uint8Array(e);var qs=e=>{let t=Sc(e.byteLength);return t.set(e),t};var Ar=class{constructor(t,n){this.left=t,this.right=n}},at=(e,t)=>new Ar(e,t);var Cr=e=>e.next()>=.5,yn=(e,t,n)=>H(e.next()*(n+1-t)+t);var Ir=(e,t,n)=>H(e.next()*(n+1-t)+t);var Dr=(e,t,n)=>Ir(e,t,n);var Uc=e=>lr(Dr(e,97,122)),Xs=(e,t=0,n=20)=>{let r=Dr(e,t,n),s="";for(let i=0;i<r;i++)s+=Uc(e);return s};var bn=(e,t)=>t[Dr(e,0,t.length-1)];var Cc=Symbol("0schema"),Tr=class{constructor(){this._rerrs=[]}extend(t,n,r,s=null){this._rerrs.push({path:t,expected:n,has:r,message:s})}toString(){let t=[];for(let n=this._rerrs.length-1;n>0;n--){let r=this._rerrs[n];t.push(dn(" ",(this._rerrs.length-n)*2)+`${r.path!=null?`[${r.path}] `:""}${r.has} doesn't match ${r.expected}. ${r.message}`)}return t.join(`
`)}},Or=(e,t)=>e===t?!0:e==null||t==null||e.constructor!==t.constructor?!1:e[Lt]?wn(e,t):gt(e)?an(e,n=>Ue(t,r=>Or(n,r))):$s(e)?ae(e,(n,r)=>Or(n,t[r])):!1,R=class{extends(t){let[n,r]=[this.shape,t.shape];return this.constructor._dilutes&&([r,n]=[n,r]),Or(n,r)}equals(t){return this.constructor===t.constructor&&Le(this.shape,t.shape)}[Cc](){return!0}[Lt](t){return this.equals(t)}validate(t){return this.check(t)}check(t,n){Q()}get nullable(){return ge(this,On)}get optional(){return new xn(this)}cast(t){return Ks(t,this),t}expect(t){return Ks(t,this),t}};on(R,"_dilutes",!1);var Fe=class extends R{constructor(t,n){super(),this.shape=t,this._c=n}check(t,n=void 0){let r=t?.constructor===this.shape&&(this._c==null||this._c(t));return!r&&n?.extend(null,this.shape.name,t?.constructor.name,t?.constructor!==this.shape?"Constructor match failed":"Check failed"),r}},T=(e,t=null)=>new Fe(e,t),ah=T(Fe),je=class extends R{constructor(t){super(),this.shape=t}check(t,n){let r=this.shape(t);return!r&&n?.extend(null,"custom prop",t?.constructor.name,"failed to check custom prop"),r}},V=e=>new je(e),hh=T(je),fe=class extends R{constructor(t){super(),this.shape=t}check(t,n){let r=this.shape.some(s=>s===t);return!r&&n?.extend(null,this.shape.join(" | "),t.toString()),r}},Dn=(...e)=>new fe(e),Ys=T(fe),Ic=RegExp.escape||(e=>e.replace(/[().|&,$^[\]]/g,t=>"\\"+t)),Ws=e=>{if(pe.check(e))return[Ic(e)];if(Ys.check(e))return e.shape.map(t=>t+"");if(ni.check(e))return["[+-]?\\d+.?\\d*"];if(ri.check(e))return[".*"];if(An.check(e))return e.shape.map(Ws).flat(1);L()},Vr=class extends R{constructor(t){super(),this.shape=t,this._r=new RegExp("^"+t.map(Ws).map(n=>`(${n.join("|")})`).join("")+"$")}check(t,n){let r=this._r.exec(t)!=null;return!r&&n?.extend(null,this._r.toString(),t.toString(),"String doesn't match string template."),r}};var uh=T(Vr),Dc=Symbol("optional"),xn=class extends R{constructor(t){super(),this.shape=t}check(t,n){let r=t===void 0||this.shape.check(t);return!r&&n?.extend(null,"undefined (optional)","()"),r}get[Dc](){return!0}},Tc=T(xn),kn=class extends R{check(t,n){return n?.extend(null,"never",typeof t),!1}},dh=new kn,fh=T(kn),In=class In extends R{constructor(t,n=!1){super(),this.shape=t,this._isPartial=n}get partial(){return new In(this.shape,!0)}check(t,n){return t==null?(n?.extend(null,"object","null"),!1):ae(this.shape,(r,s)=>{let i=this._isPartial&&!Me(t,s)||r.check(t[s],n);return!i&&n?.extend(s.toString(),r.toString(),typeof t[s],"Object property does not match"),i})}};on(In,"_dilutes",!0);var _n=In,Oc=e=>new _n(e),Vc=T(_n),Nc=V(e=>e!=null&&(e.constructor===Object||e.constructor==null)),Sn=class extends R{constructor(t,n){super(),this.shape={keys:t,values:n}}check(t,n){return t!=null&&ae(t,(r,s)=>{let i=this.shape.keys.check(s,n);return!i&&n?.extend(s+"","Record",typeof t,i?"Key doesn't match schema":"Value doesn't match value"),i&&this.shape.values.check(r,n)})}},Zs=(e,t)=>new Sn(e,t),Mc=T(Sn),En=class extends R{constructor(t){super(),this.shape=t}check(t,n){return t!=null&&ae(this.shape,(r,s)=>{let i=r.check(t[s],n);return!i&&n?.extend(s.toString(),"Tuple",typeof r),i})}},Lc=(...e)=>new En(e),ph=T(En),vn=class extends R{constructor(t){super(),this.shape=t.length===1?t[0]:new ue(t)}check(t,n){let r=gt(t)&&an(t,s=>this.shape.check(s));return!r&&n?.extend(null,"Array",""),r}},Qs=(...e)=>new vn(e),Rc=T(vn),Bc=V(e=>gt(e)),Un=class extends R{constructor(t,n){super(),this.shape=t,this._c=n}check(t,n){let r=t instanceof this.shape&&(this._c==null||this._c(t));return!r&&n?.extend(null,this.shape.name,t?.constructor.name),r}},$c=(e,t=null)=>new Un(e,t),gh=T(Un),Fc=$c(R),Nr=class extends R{constructor(t){super(),this.len=t.length-1,this.args=Lc(...t.slice(-1)),this.res=t[this.len]}check(t,n){let r=t.constructor===Function&&t.length<=this.len;return!r&&n?.extend(null,"function",typeof t),r}};var jc=T(Nr),Gc=V(e=>typeof e=="function"),Mr=class extends R{constructor(t){super(),this.shape=t}check(t,n){let r=an(this.shape,s=>s.check(t,n));return!r&&n?.extend(null,"Intersectinon",typeof t),r}};var mh=T(Mr,e=>e.shape.length>0),ue=class extends R{constructor(t){super(),this.shape=t}check(t,n){let r=Ue(this.shape,s=>s.check(t,n));return n?.extend(null,"Union",typeof t),r}};on(ue,"_dilutes",!0);var ge=(...e)=>e.findIndex(t=>An.check(t))>=0?ge(...e.map(t=>Ge(t)).map(t=>An.check(t)?t.shape:[t]).flat(1)):e.length===1?e[0]:new ue(e),An=T(ue),ti=()=>!0,Cn=V(ti),zc=T(je,e=>e.shape===ti),Rr=V(e=>typeof e=="bigint"),Hc=V(e=>e===Rr),ei=V(e=>typeof e=="symbol"),wh=V(e=>e===ei),de=V(e=>typeof e=="number"),ni=V(e=>e===de),pe=V(e=>typeof e=="string"),ri=V(e=>e===pe),Tn=V(e=>typeof e=="boolean"),Jc=V(e=>e===Tn),si=Dn(void 0),yh=T(fe,e=>e.shape.length===1&&e.shape[0]===void 0),bh=Dn(void 0);var On=Dn(null),Pc=T(fe,e=>e.shape.length===1&&e.shape[0]===null),xh=T(Uint8Array),kh=T(Fe,e=>e.shape===Uint8Array),qc=ge(de,pe,On,si,Rr,Tn,ei),_h=(()=>{let e=Qs(Cn),t=Zs(pe,Cn),n=ge(de,pe,On,Tn,e,t);return e.shape=n,t.shape.values=n,n})(),Ge=e=>{if(Fc.check(e))return e;if(Nc.check(e)){let t={};for(let n in e)t[n]=Ge(e[n]);return Oc(t)}else{if(Bc.check(e))return ge(...e.map(Ge));if(qc.check(e))return Dn(e);if(Gc.check(e))return T(e)}L()},Ks=Js?()=>{}:(e,t)=>{let n=new Tr;if(!t.check(e,n))throw Z(`Expected value to be of type ${t.constructor.name}.
${n.toString()}`)},Lr=class{constructor(t){this.patterns=[],this.$state=t}if(t,n){return this.patterns.push({if:Ge(t),h:n}),this}else(t){return this.if(Cn,t)}done(){return(t,n)=>{for(let r=0;r<this.patterns.length;r++){let s=this.patterns[r];if(s.if.check(t))return s.h(t,n)}throw Z("Unhandled pattern")}}},Xc=e=>new Lr(e),ii=Xc(Cn).if(ni,(e,t)=>yn(t,or,Zt)).if(ri,(e,t)=>Xs(t)).if(Jc,(e,t)=>Cr(t)).if(Hc,(e,t)=>BigInt(yn(t,or,Zt))).if(An,(e,t)=>he(t,bn(t,e.shape))).if(Vc,(e,t)=>{let n={};for(let r in e.shape){let s=e.shape[r];if(Tc.check(s)){if(Cr(t))continue;s=s.shape}n[r]=ii(s,t)}return n}).if(Rc,(e,t)=>{let n=[],r=Ir(t,0,42);for(let s=0;s<r;s++)n.push(he(t,e.shape));return n}).if(Ys,(e,t)=>bn(t,e.shape)).if(Pc,(e,t)=>null).if(jc,(e,t)=>{let n=he(t,e.res);return()=>n}).if(zc,(e,t)=>he(t,bn(t,[de,pe,On,si,Rr,Tn,Qs(de),Zs(ge("a","b","c"),de)]))).if(Mc,(e,t)=>{let n={},r=yn(t,0,3);for(let s=0;s<r;s++){let i=he(t,e.shape.keys),o=he(t,e.shape.values);n[i]=o}return n}).done(),he=(e,t)=>ii(Ge(t),e);var Rt=typeof document<"u"?document:{};var Eh=V(e=>e.nodeType===Qc);var vh=typeof DOMParser<"u"?new DOMParser:null;var Uh=V(e=>e.nodeType===Yc);var Ah=V(e=>e.nodeType===Wc);var oi=e=>_s(e,(t,n)=>`${n}:${t};`).join("");var Yc=Rt.ELEMENT_NODE,Wc=Rt.TEXT_NODE,Ch=Rt.CDATA_SECTION_NODE,Ih=Rt.COMMENT_NODE,Zc=Rt.DOCUMENT_NODE,Dh=Rt.DOCUMENT_TYPE_NODE,Qc=Rt.DOCUMENT_FRAGMENT_NODE,Th=V(e=>e.nodeType===Zc);var ht=Symbol;var ze=ht(),He=ht(),Br=ht(),$r=ht(),Fr=ht(),Je=ht(),jr=ht(),me=ht(),Gr=ht(),ci=e=>{e.length===1&&e[0]?.constructor===Function&&(e=e[0]());let t=[],n=[],r=0;for(;r<e.length;r++){let s=e[r];if(s===void 0)break;if(s.constructor===String||s.constructor===Number)t.push(s);else if(s.constructor===Object)break}for(r>0&&n.push(t.join(""));r<e.length;r++){let s=e[r];s instanceof Symbol||n.push(s)}return n};var Oh=mn();var rl={[ze]:at("font-weight","bold"),[He]:at("font-weight","normal"),[Br]:at("color","blue"),[Fr]:at("color","green"),[$r]:at("color","grey"),[Je]:at("color","red"),[jr]:at("color","purple"),[me]:at("color","orange"),[Gr]:at("color","black")},sl=e=>{e.length===1&&e[0]?.constructor===Function&&(e=e[0]());let t=[],n=[],r=O(),s=[],i=0;for(;i<e.length;i++){let o=e[i],c=rl[o];if(c!==void 0)r.set(c.left,c.right);else{if(o===void 0)break;if(o.constructor===String||o.constructor===Number){let l=oi(r);i>0||l.length>0?(t.push("%c"+o),n.push(l)):t.push(o)}else break}}for(i>0&&(s=n,s.unshift(t.join("")));i<e.length;i++){let o=e[i];o instanceof Symbol||s.push(o)}return s},li=Ps?sl:ci,Vn=(...e)=>{console.log(...li(e)),ai.forEach(t=>t.print(e))},zr=(...e)=>{console.warn(...li(e)),e.unshift(me),ai.forEach(t=>t.print(e))};var ai=pt();var hi=e=>({[Symbol.iterator](){return this},next:e}),ui=(e,t)=>hi(()=>{let n;do n=e.next();while(!n.done&&!t(n.value));return n}),Nn=(e,t)=>hi(()=>{let{done:n,value:r}=e.next();return{done:n,value:n?void 0:t(r)}});var Jr=class extends Wt{constructor(t,n){super(),this.doc=t,this.awareness=n}},we=class{constructor(t,n){this.clock=t,this.len=n}},Ut=class{constructor(){this.clients=new Map}},Ft=(e,t,n)=>t.clients.forEach((r,s)=>{let i=e.doc.store.clients.get(s);if(i!=null){let o=i[i.length-1],c=o.id.clock+o.length;for(let l=0,h=r[l];l<r.length&&h.clock<c;h=r[++l])Ri(e,i,h.clock,h.len,n)}}),al=(e,t)=>{let n=0,r=e.length-1;for(;n<=r;){let s=H((n+r)/2),i=e[s],o=i.clock;if(o<=t){if(t<o+i.len)return s;n=s+1}else r=s-1}return null},Yt=(e,t)=>{let n=e.clients.get(t.client);return n!==void 0&&al(n,t.clock)!==null},ns=e=>{e.clients.forEach(t=>{t.sort((s,i)=>s.clock-i.clock);let n,r;for(n=1,r=1;n<t.length;n++){let s=t[r-1],i=t[n];s.clock+s.len>=i.clock?t[r-1]=new we(s.clock,mt(s.len,i.clock+i.len-s.clock)):(r<n&&(t[r]=i),r++)}t.length=r})},jt=e=>{let t=new Ut;for(let n=0;n<e.length;n++)e[n].clients.forEach((r,s)=>{if(!t.clients.has(s)){let i=r.slice();for(let o=n+1;o<e.length;o++)Es(i,e[o].clients.get(s)||[]);t.clients.set(s,i)}});return ns(t),t},qe=(e,t,n,r)=>{z(e.clients,t,()=>[]).push(new we(n,r))},Zn=()=>new Ut,rs=e=>{let t=Zn();return e.clients.forEach((n,r)=>{let s=[];for(let i=0;i<n.length;i++){let o=n[i];if(o.deleted){let c=o.id.clock,l=o.length;if(i+1<n.length)for(let h=n[i+1];i+1<n.length&&h.deleted;h=n[++i+1])l+=h.length;s.push(new we(c,l))}}s.length>0&&t.clients.set(r,s)}),t},ut=(e,t)=>{w(e.restEncoder,t.clients.size),ct(t.clients.entries()).sort((n,r)=>r[0]-n[0]).forEach(([n,r])=>{e.resetDsCurVal(),w(e.restEncoder,n);let s=r.length;w(e.restEncoder,s);for(let i=0;i<s;i++){let o=r[i];e.writeDsClock(o.clock),e.writeDsLen(o.len)}})},yt=e=>{let t=new Ut,n=x(e.restDecoder);for(let r=0;r<n;r++){e.resetDsCurVal();let s=x(e.restDecoder),i=x(e.restDecoder);if(i>0){let o=z(t.clients,s,()=>[]);for(let c=0;c<i;c++)o.push(new we(e.readDsClock(),e.readDsLen()))}}return t},pi=(e,t,n)=>{let r=new Ut,s=x(e.restDecoder);for(let i=0;i<s;i++){e.resetDsCurVal();let o=x(e.restDecoder),c=x(e.restDecoder),l=n.clients.get(o)||[],h=C(n,o);for(let a=0;a<c;a++){let u=e.readDsClock(),d=u+e.readDsLen();if(u<h){h<d&&qe(r,o,h,d-h);let f=rt(l,u),p=l[f];for(!p.deleted&&p.id.clock<u&&(l.splice(f+1,0,Wn(t,p,u-p.id.clock)),f++);f<l.length&&(p=l[f++],p.id.clock<d);)p.deleted||(d<p.id.clock+p.length&&l.splice(f,0,Wn(t,p,d-p.id.clock)),p.delete(t))}else qe(r,o,u,d-u)}}if(r.clients.size>0){let i=new tt;return w(i.restEncoder,0),ut(i,r),i.toUint8Array()}return null},Ii=(e,t)=>{if(e.clients.size!==t.clients.size)return!1;for(let[n,r]of e.clients.entries()){let s=t.clients.get(n);if(s===void 0||r.length!==s.length)return!1;for(let i=0;i<r.length;i++){let o=r[i],c=s[i];if(o.clock!==c.clock||o.len!==c.len)return!1}}return!0},Di=gr,At=class e extends Wt{constructor({guid:t=Ms(),collectionid:n=null,gc:r=!0,gcFilter:s=()=>!0,meta:i=null,autoLoad:o=!1,shouldLoad:c=!0}={}){super(),this.gc=r,this.gcFilter=s,this.clientID=Di(),this.guid=t,this.collectionid=n,this.share=new Map,this.store=new Gn,this._transaction=null,this._transactionCleanups=[],this.subdocs=new Set,this._item=null,this.shouldLoad=c,this.autoLoad=o,this.meta=i,this.isLoaded=!1,this.isSynced=!1,this.isDestroyed=!1,this.whenLoaded=mr(h=>{this.on("load",()=>{this.isLoaded=!0,h(this)})});let l=()=>mr(h=>{let a=u=>{(u===void 0||u===!0)&&(this.off("sync",a),h())};this.on("sync",a)});this.on("sync",h=>{h===!1&&this.isSynced&&(this.whenSynced=l()),this.isSynced=h===void 0||h===!0,this.isSynced&&!this.isLoaded&&this.emit("load",[this])}),this.whenSynced=l()}load(){let t=this._item;t!==null&&!this.shouldLoad&&S(t.parent.doc,n=>{n.subdocsLoaded.add(this)},null,!0),this.shouldLoad=!0}getSubdocs(){return this.subdocs}getSubdocGuids(){return new Set(ct(this.subdocs).map(t=>t.guid))}transact(t,n=null){return S(this,t,n)}get(t,n=I){let r=z(this.share,t,()=>{let i=new n;return i._integrate(this,null),i}),s=r.constructor;if(n!==I&&s!==n)if(s===I){let i=new n;i._map=r._map,r._map.forEach(o=>{for(;o!==null;o=o.left)o.parent=i}),i._start=r._start;for(let o=i._start;o!==null;o=o.right)o.parent=i;return i._length=r._length,this.share.set(t,i),i._integrate(this,null),i}else throw new Error(`Type with the name ${t} has already been defined with a different constructor`);return r}getArray(t=""){return this.get(t,Ht)}getText(t=""){return this.get(t,xe)}getMap(t=""){return this.get(t,Jt)}getXmlElement(t=""){return this.get(t,qt)}getXmlFragment(t=""){return this.get(t,Pt)}toJSON(){let t={};return this.share.forEach((n,r)=>{t[r]=n.toJSON()}),t}destroy(){this.isDestroyed=!0,ct(this.subdocs).forEach(n=>n.destroy());let t=this._item;if(t!==null){this._item=null;let n=t.content;n.doc=new e({guid:this.guid,...n.opts,shouldLoad:!1}),n.doc._item=t,S(t.parent.doc,r=>{let s=n.doc;t.deleted||r.subdocsAdded.add(s),r.subdocsRemoved.add(this)},null,!0)}this.emit("destroyed",[!0]),this.emit("destroy",[this]),super.destroy()}},Gt=class{constructor(t){this.restDecoder=t}resetDsCurVal(){}readDsClock(){return x(this.restDecoder)}readDsLen(){return x(this.restDecoder)}},Y=class extends Gt{readLeftID(){return b(x(this.restDecoder),x(this.restDecoder))}readRightID(){return b(x(this.restDecoder),x(this.restDecoder))}readClient(){return x(this.restDecoder)}readInfo(){return Nt(this.restDecoder)}readString(){return _t(this.restDecoder)}readParentInfo(){return x(this.restDecoder)===1}readTypeRef(){return x(this.restDecoder)}readLen(){return x(this.restDecoder)}readAny(){return ce(this.restDecoder)}readBuf(){return qs(K(this.restDecoder))}readJSON(){return JSON.parse(_t(this.restDecoder))}readKey(){return _t(this.restDecoder)}},Fn=class{constructor(t){this.dsCurrVal=0,this.restDecoder=t}resetDsCurVal(){this.dsCurrVal=0}readDsClock(){return this.dsCurrVal+=x(this.restDecoder),this.dsCurrVal}readDsLen(){let t=x(this.restDecoder)+1;return this.dsCurrVal+=t,t}},J=class extends Fn{constructor(t){super(t),this.keys=[],x(t),this.keyClockDecoder=new le(K(t)),this.clientDecoder=new Mt(K(t)),this.leftClockDecoder=new le(K(t)),this.rightClockDecoder=new le(K(t)),this.infoDecoder=new Oe(K(t),Nt),this.stringDecoder=new pn(K(t)),this.parentInfoDecoder=new Oe(K(t),Nt),this.typeRefDecoder=new Mt(K(t)),this.lenDecoder=new Mt(K(t))}readLeftID(){return new wt(this.clientDecoder.read(),this.leftClockDecoder.read())}readRightID(){return new wt(this.clientDecoder.read(),this.rightClockDecoder.read())}readClient(){return this.clientDecoder.read()}readInfo(){return this.infoDecoder.read()}readString(){return this.stringDecoder.read()}readParentInfo(){return this.parentInfoDecoder.read()===1}readTypeRef(){return this.typeRefDecoder.read()}readLen(){return this.lenDecoder.read()}readAny(){return ce(this.restDecoder)}readBuf(){return K(this.restDecoder)}readJSON(){return ce(this.restDecoder)}readKey(){let t=this.keyClockDecoder.read();if(t<this.keys.length)return this.keys[t];{let n=this.stringDecoder.read();return this.keys.push(n),n}}},Ct=class{constructor(){this.restEncoder=Vt()}toUint8Array(){return W(this.restEncoder)}resetDsCurVal(){}writeDsClock(t){w(this.restEncoder,t)}writeDsLen(t){w(this.restEncoder,t)}},dt=class extends Ct{writeLeftID(t){w(this.restEncoder,t.client),w(this.restEncoder,t.clock)}writeRightID(t){w(this.restEncoder,t.client),w(this.restEncoder,t.clock)}writeClient(t){w(this.restEncoder,t)}writeInfo(t){se(this.restEncoder,t)}writeString(t){xt(this.restEncoder,t)}writeParentInfo(t){w(this.restEncoder,t?1:0)}writeTypeRef(t){w(this.restEncoder,t)}writeLen(t){w(this.restEncoder,t)}writeAny(t){ne(this.restEncoder,t)}writeBuf(t){X(this.restEncoder,t)}writeJSON(t){xt(this.restEncoder,JSON.stringify(t))}writeKey(t){xt(this.restEncoder,t)}},ye=class{constructor(){this.restEncoder=Vt(),this.dsCurrVal=0}toUint8Array(){return W(this.restEncoder)}resetDsCurVal(){this.dsCurrVal=0}writeDsClock(t){let n=t-this.dsCurrVal;this.dsCurrVal=t,w(this.restEncoder,n)}writeDsLen(t){t===0&&L(),w(this.restEncoder,t-1),this.dsCurrVal+=t}},tt=class extends ye{constructor(){super(),this.keyMap=new Map,this.keyClock=0,this.keyClockEncoder=new re,this.clientEncoder=new Ot,this.leftClockEncoder=new re,this.rightClockEncoder=new re,this.infoEncoder=new De(se),this.stringEncoder=new fn,this.parentInfoEncoder=new De(se),this.typeRefEncoder=new Ot,this.lenEncoder=new Ot}toUint8Array(){let t=Vt();return w(t,0),X(t,this.keyClockEncoder.toUint8Array()),X(t,this.clientEncoder.toUint8Array()),X(t,this.leftClockEncoder.toUint8Array()),X(t,this.rightClockEncoder.toUint8Array()),X(t,W(this.infoEncoder)),X(t,this.stringEncoder.toUint8Array()),X(t,W(this.parentInfoEncoder)),X(t,this.typeRefEncoder.toUint8Array()),X(t,this.lenEncoder.toUint8Array()),ie(t,W(this.restEncoder)),W(t)}writeLeftID(t){this.clientEncoder.write(t.client),this.leftClockEncoder.write(t.clock)}writeRightID(t){this.clientEncoder.write(t.client),this.rightClockEncoder.write(t.clock)}writeClient(t){this.clientEncoder.write(t)}writeInfo(t){this.infoEncoder.write(t)}writeString(t){this.stringEncoder.write(t)}writeParentInfo(t){this.parentInfoEncoder.write(t?1:0)}writeTypeRef(t){this.typeRefEncoder.write(t)}writeLen(t){this.lenEncoder.write(t)}writeAny(t){ne(this.restEncoder,t)}writeBuf(t){X(this.restEncoder,t)}writeJSON(t){ne(this.restEncoder,t)}writeKey(t){let n=this.keyMap.get(t);n===void 0?(this.keyClockEncoder.write(this.keyClock++),this.stringEncoder.write(t)):this.keyClockEncoder.write(n)}},hl=(e,t,n,r)=>{r=mt(r,t[0].id.clock);let s=rt(t,r);w(e.restEncoder,t.length-s),e.writeClient(n),w(e.restEncoder,r);let i=t[s];i.write(e,r-i.id.clock);for(let o=s+1;o<t.length;o++)t[o].write(e,0)},ss=(e,t,n)=>{let r=new Map;n.forEach((s,i)=>{C(t,i)>s&&r.set(i,s)}),rn(t).forEach((s,i)=>{n.has(i)||r.set(i,0)}),w(e.restEncoder,r.size),ct(r.entries()).sort((s,i)=>i[0]-s[0]).forEach(([s,i])=>{hl(e,t.clients.get(s),s,i)})},ul=(e,t)=>{let n=O(),r=x(e.restDecoder);for(let s=0;s<r;s++){let i=x(e.restDecoder),o=new Array(i),c=e.readClient(),l=x(e.restDecoder);n.set(c,{i:0,refs:o});for(let h=0;h<i;h++){let a=e.readInfo();switch(31&a){case 0:{let u=e.readLen();o[h]=new G(b(c,l),u),l+=u;break}case 10:{let u=x(e.restDecoder);o[h]=new $(b(c,l),u),l+=u;break}default:{let u=(a&192)===0,d=new E(b(c,l),null,(a&128)===128?e.readLeftID():null,null,(a&64)===64?e.readRightID():null,u?e.readParentInfo()?t.get(e.readString()):e.readLeftID():null,u&&(a&32)===32?e.readString():null,go(e,a));o[h]=d,l+=d.length}}}}return n},dl=(e,t,n)=>{let r=[],s=ct(n.keys()).sort((f,p)=>f-p);if(s.length===0)return null;let i=()=>{if(s.length===0)return null;let f=n.get(s[s.length-1]);for(;f.refs.length===f.i;)if(s.pop(),s.length>0)f=n.get(s[s.length-1]);else return null;return f},o=i();if(o===null)return null;let c=new Gn,l=new Map,h=(f,p)=>{let g=l.get(f);(g==null||g>p)&&l.set(f,p)},a=o.refs[o.i++],u=new Map,d=()=>{for(let f of r){let p=f.id.client,g=n.get(p);g?(g.i--,c.clients.set(p,g.refs.slice(g.i)),n.delete(p),g.i=0,g.refs=[]):c.clients.set(p,[f]),s=s.filter(y=>y!==p)}r.length=0};for(;;){if(a.constructor!==$){let p=z(u,a.id.client,()=>C(t,a.id.client))-a.id.clock;if(p<0)r.push(a),h(a.id.client,a.id.clock-1),d();else{let g=a.getMissing(e,t);if(g!==null){r.push(a);let y=n.get(g)||{refs:[],i:0};if(y.refs.length===y.i)h(g,C(t,g)),d();else{a=y.refs[y.i++];continue}}else(p===0||p<a.length)&&(a.integrate(e,p),u.set(a.id.client,a.id.clock+a.length))}}if(r.length>0)a=r.pop();else if(o!==null&&o.i<o.refs.length)a=o.refs[o.i++];else{if(o=i(),o===null)break;a=o.refs[o.i++]}}if(c.clients.size>0){let f=new tt;return ss(f,c,new Map),w(f.restEncoder,0),{missing:l,update:f.toUint8Array()}}return null},fl=(e,t)=>ss(e,t.doc.store,t.beforeState),is=(e,t,n,r=new J(e))=>S(t,s=>{s.local=!1;let i=!1,o=s.doc,c=o.store,l=ul(r,o),h=dl(s,c,l),a=c.pendingStructs;if(a){for(let[d,f]of a.missing)if(f<C(c,d)){i=!0;break}if(h){for(let[d,f]of h.missing){let p=a.missing.get(d);(p==null||p>f)&&a.missing.set(d,f)}a.update=We([a.update,h.update])}}else c.pendingStructs=h;let u=pi(r,s,c);if(c.pendingDs){let d=new J(B(c.pendingDs));x(d.restDecoder);let f=pi(d,s,c);u&&f?c.pendingDs=We([u,f]):c.pendingDs=u||f}else c.pendingDs=u;if(i){let d=c.pendingStructs.update;c.pendingStructs=null,Qn(s.doc,d)}},n,!1),pl=(e,t,n)=>is(e,t,n,new Y(e)),Qn=(e,t,n,r=J)=>{let s=B(t);is(s,e,n,new r(s))},gl=(e,t,n)=>Qn(e,t,n,Y),ml=(e,t,n=new Map)=>{ss(e,t.store,n),ut(e,rs(t.store))},Ti=(e,t=new Uint8Array([0]),n=new tt)=>{let r=os(t);ml(n,e,r);let s=[n.toUint8Array()];if(e.store.pendingDs&&s.push(e.store.pendingDs),e.store.pendingStructs&&s.push(hs(e.store.pendingStructs.update,t)),s.length>1){if(n.constructor===dt)return zi(s.map((i,o)=>o===0?i:Xi(i)));if(n.constructor===tt)return We(s)}return s[0]},wl=(e,t)=>Ti(e,t,new dt),Oi=e=>{let t=new Map,n=x(e.restDecoder);for(let r=0;r<n;r++){let s=x(e.restDecoder),i=x(e.restDecoder);t.set(s,i)}return t},os=e=>Oi(new Gt(B(e))),cs=(e,t)=>(w(e.restEncoder,t.size),ct(t.entries()).sort((n,r)=>r[0]-n[0]).forEach(([n,r])=>{w(e.restEncoder,n),w(e.restEncoder,r)}),e),yl=(e,t)=>cs(e,rn(t.store)),bl=(e,t=new ye)=>(e instanceof Map?cs(t,e):yl(t,e),t.toUint8Array()),xl=e=>bl(e,new Ct),Pr=class{constructor(){this.l=[]}},gi=()=>new Pr,mi=(e,t)=>e.l.push(t),wi=(e,t)=>{let n=e.l,r=n.length;e.l=n.filter(s=>t!==s),r===e.l.length&&console.error("[yjs] Tried to remove event handler that doesn't exist.")},Vi=(e,t,n)=>Re(e.l,[t,n]),wt=class{constructor(t,n){this.client=t,this.clock=n}},Bt=(e,t)=>e===t||e!==null&&t!==null&&e.client===t.client&&e.clock===t.clock,b=(e,t)=>new wt(e,t),yi=(e,t)=>{w(e,t.client),w(e,t.clock)},bi=e=>b(x(e),x(e)),ls=e=>{for(let[t,n]of e.doc.share.entries())if(n===e)return t;throw L()},Xe=(e,t)=>{for(;t!==null;){if(t.parent===e)return!0;t=t.parent._item}return!1},kl=e=>{let t=[],n=e._start;for(;n;)t.push(n),n=n.right;console.log("Children: ",t),console.log("Children content: ",t.filter(r=>!r.deleted).map(r=>r.content))},qr=class{constructor(t,n=t.getMap("users")){let r=new Map;this.yusers=n,this.doc=t,this.clients=new Map,this.dss=r;let s=(i,o)=>{let c=i.get("ds"),l=i.get("ids"),h=a=>this.clients.set(a,o);c.observe(a=>{a.changes.added.forEach(u=>{u.content.getContent().forEach(d=>{d instanceof Uint8Array&&this.dss.set(o,jt([this.dss.get(o)||Zn(),yt(new Gt(B(d)))]))})})}),this.dss.set(o,jt(c.map(a=>yt(new Gt(B(a)))))),l.observe(a=>a.changes.added.forEach(u=>u.content.getContent().forEach(h))),l.forEach(h)};n.observe(i=>{i.keysChanged.forEach(o=>s(n.get(o),o))}),n.forEach(s)}setUserMapping(t,n,r,{filter:s=()=>!0}={}){let i=this.yusers,o=i.get(r);o||(o=new Jt,o.set("ids",new Ht),o.set("ds",new Ht),i.set(r,o)),o.get("ids").push([n]),i.observe(c=>{setTimeout(()=>{let l=i.get(r);if(l!==o){o=l,this.clients.forEach((u,d)=>{r===u&&o.get("ids").push([d])});let h=new Ct,a=this.dss.get(r);a&&(ut(h,a),o.get("ds").push([h.toUint8Array()]))}},0)}),t.on("afterTransaction",c=>{setTimeout(()=>{let l=o.get("ds"),h=c.deleteSet;if(c.local&&h.clients.size>0&&s(c,h)){let a=new Ct;ut(a,h),l.push([a.toUint8Array()])}})})}getUserByClientId(t){return this.clients.get(t)||null}getUserByDeletedId(t){for(let[n,r]of this.dss.entries())if(Yt(r,t))return n;return null}},be=class{constructor(t,n,r,s=0){this.type=t,this.tname=n,this.item=r,this.assoc=s}},_l=e=>{let t={};return e.type&&(t.type=e.type),e.tname&&(t.tname=e.tname),e.item&&(t.item=e.item),e.assoc!=null&&(t.assoc=e.assoc),t},Sl=e=>new be(e.type==null?null:b(e.type.client,e.type.clock),e.tname??null,e.item==null?null:b(e.item.client,e.item.clock),e.assoc==null?0:e.assoc),jn=class{constructor(t,n,r=0){this.type=t,this.index=n,this.assoc=r}},El=(e,t,n=0)=>new jn(e,t,n),Mn=(e,t,n)=>{let r=null,s=null;return e._item===null?s=ls(e):r=b(e._item.id.client,e._item.id.clock),new be(r,s,t,n)},vl=(e,t,n=0)=>{let r=e._start;if(n<0){if(t===0)return Mn(e,null,n);t--}for(;r!==null;){if(!r.deleted&&r.countable){if(r.length>t)return Mn(e,b(r.id.client,r.id.clock+t),n);t-=r.length}if(r.right===null&&n<0)return Mn(e,r.lastId,n);r=r.right}return Mn(e,null,n)},Ul=(e,t)=>{let{type:n,tname:r,item:s,assoc:i}=t;if(s!==null)w(e,0),yi(e,s);else if(r!==null)se(e,1),xt(e,r);else if(n!==null)se(e,2),yi(e,n);else throw L();return Te(e,i),e},Al=e=>{let t=Vt();return Ul(t,e),W(t)},Cl=e=>{let t=null,n=null,r=null;switch(x(e)){case 0:r=bi(e);break;case 1:n=_t(e);break;case 2:t=bi(e)}let s=fr(e)?Ve(e):0;return new be(t,n,r,s)},Il=e=>Cl(B(e)),Dl=(e,t)=>{let n=$t(e,t),r=t.clock-n.id.clock;return{item:n,diff:r}},Tl=(e,t,n=!0)=>{let r=t.store,s=e.item,i=e.type,o=e.tname,c=e.assoc,l=null,h=0;if(s!==null){if(C(r,s.client)<=s.clock)return null;let a=n?ts(r,s):Dl(r,s),u=a.item;if(!(u instanceof E))return null;if(l=u.parent,l._item===null||!l._item.deleted){h=u.deleted||!u.countable?0:a.diff+(c>=0?0:1);let d=u.left;for(;d!==null;)!d.deleted&&d.countable&&(h+=d.length),d=d.left}}else{if(o!==null)l=t.get(o);else if(i!==null){if(C(r,i.client)<=i.clock)return null;let{item:a}=n?ts(r,i):{item:$t(r,i)};if(a instanceof E&&a.content instanceof st)l=a.content.type;else return null}else throw L();c>=0?h=l._length:h=0}return El(l,h,e.assoc)},Ol=(e,t)=>e===t||e!==null&&t!==null&&e.tname===t.tname&&Bt(e.item,t.item)&&Bt(e.type,t.type)&&e.assoc===t.assoc,Ke=class{constructor(t,n){this.ds=t,this.sv=n}},Vl=(e,t)=>{let n=e.ds.clients,r=t.ds.clients,s=e.sv,i=t.sv;if(s.size!==i.size||n.size!==r.size)return!1;for(let[o,c]of s.entries())if(i.get(o)!==c)return!1;for(let[o,c]of n.entries()){let l=r.get(o)||[];if(c.length!==l.length)return!1;for(let h=0;h<c.length;h++){let a=c[h],u=l[h];if(a.clock!==u.clock||a.len!==u.len)return!1}}return!0},Ni=(e,t=new ye)=>(ut(t,e.ds),cs(t,e.sv),t.toUint8Array()),Nl=e=>Ni(e,new Ct),Mi=(e,t=new Fn(B(e)))=>new Ke(yt(t),Oi(t)),Ml=e=>Mi(e,new Gt(B(e))),as=(e,t)=>new Ke(e,t),Ll=as(Zn(),new Map),Rl=e=>as(rs(e.store),rn(e.store)),St=(e,t)=>t===void 0?!e.deleted:t.sv.has(e.id.client)&&(t.sv.get(e.id.client)||0)>e.id.clock&&!Yt(t.ds,e.id),Xr=(e,t)=>{let n=z(e.meta,Xr,pt),r=e.doc.store;n.has(t)||(t.sv.forEach((s,i)=>{s<C(r,i)&&j(e,b(i,s))}),Ft(e,t.ds,s=>{}),n.add(t))},Bl=(e,t,n=new At)=>{if(e.gc)throw new Error("Garbage-collection must be disabled in `originDoc`!");let{sv:r,ds:s}=t,i=new tt;return e.transact(o=>{let c=0;r.forEach(l=>{l>0&&c++}),w(i.restEncoder,c);for(let[l,h]of r){if(h===0)continue;h<C(e.store,l)&&j(o,b(l,h));let a=e.store.clients.get(l)||[],u=rt(a,h-1);w(i.restEncoder,u+1),i.writeClient(l),w(i.restEncoder,0);for(let d=0;d<=u;d++)a[d].write(i,0)}ut(i,s)}),Qn(n,i.toUint8Array(),"snapshot"),n},$l=(e,t,n=J)=>{let r=new n(B(t)),s=new ft(r,!1);for(let o=s.curr;o!==null;o=s.next())if((e.sv.get(o.id.client)||0)<o.id.clock+o.length)return!1;let i=jt([e.ds,yt(r)]);return Ii(e.ds,i)},Fl=(e,t)=>$l(e,t,Y),Gn=class{constructor(){this.clients=new Map,this.pendingStructs=null,this.pendingDs=null}},rn=e=>{let t=new Map;return e.clients.forEach((n,r)=>{let s=n[n.length-1];t.set(r,s.id.clock+s.length)}),t},C=(e,t)=>{let n=e.clients.get(t);if(n===void 0)return 0;let r=n[n.length-1];return r.id.clock+r.length},Li=(e,t)=>{let n=e.clients.get(t.id.client);if(n===void 0)n=[],e.clients.set(t.id.client,n);else{let r=n[n.length-1];if(r.id.clock+r.length!==t.id.clock)throw L()}n.push(t)},rt=(e,t)=>{let n=0,r=e.length-1,s=e[r],i=s.id.clock;if(i===t)return r;let o=H(t/(i+s.length-1)*r);for(;n<=r;){if(s=e[o],i=s.id.clock,i<=t){if(t<i+s.length)return o;n=o+1}else r=o-1;o=H((n+r)/2)}throw L()},jl=(e,t)=>{let n=e.clients.get(t.client);return n[rt(n,t.clock)]},$t=jl,Kr=(e,t,n)=>{let r=rt(t,n),s=t[r];return s.id.clock<n&&s instanceof E?(t.splice(r+1,0,Wn(e,s,n-s.id.clock)),r+1):r},j=(e,t)=>{let n=e.doc.store.clients.get(t.client);return n[Kr(e,n,t.clock)]},Yr=(e,t,n)=>{let r=t.clients.get(n.client),s=rt(r,n.clock),i=r[s];return n.clock!==i.id.clock+i.length-1&&i.constructor!==G&&r.splice(s+1,0,Wn(e,i,n.clock-i.id.clock+1)),i},Gl=(e,t,n)=>{let r=e.clients.get(t.id.client);r[rt(r,t.id.clock)]=n},Ri=(e,t,n,r,s)=>{if(r===0)return;let i=n+r,o=Kr(e,t,n),c;do c=t[o++],i<c.id.clock+c.length&&Kr(e,t,i),s(c);while(o<t.length&&t[o].id.clock<i)},zn=class{constructor(t,n,r){this.doc=t,this.deleteSet=new Ut,this.beforeState=rn(t.store),this.afterState=new Map,this.changed=new Map,this.changedParentTypes=new Map,this._mergeStructs=[],this.origin=n,this.meta=new Map,this.local=r,this.subdocsAdded=new Set,this.subdocsRemoved=new Set,this.subdocsLoaded=new Set,this._needFormattingCleanup=!1}},xi=(e,t)=>t.deleteSet.clients.size===0&&!Ss(t.afterState,(n,r)=>t.beforeState.get(r)!==n)?!1:(ns(t.deleteSet),fl(e,t),ut(e,t.deleteSet),!0),ki=(e,t,n)=>{let r=t._item;(r===null||r.id.clock<(e.beforeState.get(r.id.client)||0)&&!r.deleted)&&z(e.changed,t,pt).add(n)},Bn=(e,t)=>{let n=e[t],r=e[t-1],s=t;for(;s>0;n=r,r=e[--s-1]){if(r.deleted===n.deleted&&r.constructor===n.constructor&&r.mergeWith(n)){n instanceof E&&n.parentSub!==null&&n.parent._map.get(n.parentSub)===n&&n.parent._map.set(n.parentSub,r);continue}break}let i=t-s;return i&&e.splice(t+1-i,i),i},Bi=(e,t,n)=>{for(let[r,s]of e.clients.entries()){let i=t.clients.get(r);for(let o=s.length-1;o>=0;o--){let c=s[o],l=c.clock+c.len;for(let h=rt(i,c.clock),a=i[h];h<i.length&&a.id.clock<l;a=i[++h]){let u=i[h];if(c.clock+c.len<=u.id.clock)break;u instanceof E&&u.deleted&&!u.keep&&n(u)&&u.gc(t,!1)}}}},$i=(e,t)=>{e.clients.forEach((n,r)=>{let s=t.clients.get(r);for(let i=n.length-1;i>=0;i--){let o=n[i],c=hn(s.length-1,1+rt(s,o.clock+o.len-1));for(let l=c,h=s[l];l>0&&h.id.clock>=o.clock;h=s[l])l-=1+Bn(s,l)}})},zl=(e,t,n)=>{Bi(e,t,n),$i(e,t)},Fi=(e,t)=>{if(t<e.length){let n=e[t],r=n.doc,s=r.store,i=n.deleteSet,o=n._mergeStructs;try{ns(i),n.afterState=rn(n.doc.store),r.emit("beforeObserverCalls",[n,r]);let c=[];n.changed.forEach((l,h)=>c.push(()=>{(h._item===null||!h._item.deleted)&&h._callObserver(n,l)})),c.push(()=>{n.changedParentTypes.forEach((l,h)=>{h._dEH.l.length>0&&(h._item===null||!h._item.deleted)&&c.push(()=>{l=l.filter(a=>a.target._item===null||!a.target._item.deleted),l.forEach(a=>{a.currentTarget=h,a._path=null}),l.sort((a,u)=>a.path.length-u.path.length),Vi(h._dEH,l,n)})}),c.push(()=>r.emit("afterTransaction",[n,r])),c.push(()=>{n._needFormattingCleanup&&ua(n)})}),Re(c,[])}finally{r.gc&&Bi(i,s,r.gcFilter),$i(i,s),n.afterState.forEach((a,u)=>{let d=n.beforeState.get(u)||0;if(d!==a){let f=s.clients.get(u),p=mt(rt(f,d),1);for(let g=f.length-1;g>=p;)g-=1+Bn(f,g)}});for(let a=o.length-1;a>=0;a--){let{client:u,clock:d}=o[a].id,f=s.clients.get(u),p=rt(f,d);p+1<f.length&&Bn(f,p+1)>1||p>0&&Bn(f,p)}if(!n.local&&n.afterState.get(r.clientID)!==n.beforeState.get(r.clientID)&&(Vn(me,ze,"[yjs] ",He,Je,"Changed the client-id because another client seems to be using it."),r.clientID=Di()),r.emit("afterTransactionCleanup",[n,r]),r._observers.has("update")){let a=new dt;xi(a,n)&&r.emit("update",[a.toUint8Array(),n.origin,r,n])}if(r._observers.has("updateV2")){let a=new tt;xi(a,n)&&r.emit("updateV2",[a.toUint8Array(),n.origin,r,n])}let{subdocsAdded:c,subdocsLoaded:l,subdocsRemoved:h}=n;(c.size>0||h.size>0||l.size>0)&&(c.forEach(a=>{a.clientID=r.clientID,a.collectionid==null&&(a.collectionid=r.collectionid),r.subdocs.add(a)}),h.forEach(a=>r.subdocs.delete(a)),r.emit("subdocs",[{loaded:l,added:c,removed:h},r,n]),h.forEach(a=>a.destroy())),e.length<=t+1?(r._transactionCleanups=[],r.emit("afterAllTransactions",[r,e])):Fi(e,t+1)}}},S=(e,t,n=null,r=!0)=>{let s=e._transactionCleanups,i=!1,o=null;e._transaction===null&&(i=!0,e._transaction=new zn(e,n,r),s.push(e._transaction),s.length===1&&e.emit("beforeAllTransactions",[e]),e.emit("beforeTransaction",[e._transaction,e]));try{o=t(e._transaction)}finally{if(i){let c=e._transaction===s[0];e._transaction=null,c&&Fi(s,0)}}return o},Wr=class{constructor(t,n){this.insertions=n,this.deletions=t,this.meta=new Map}},_i=(e,t,n)=>{Ft(e,n.deletions,r=>{r instanceof E&&t.scope.some(s=>s===e.doc||Xe(s,r))&&gs(r,!1)})},Si=(e,t,n)=>{let r=null,s=e.doc,i=e.scope;S(s,c=>{for(;t.length>0&&e.currStackItem===null;){let l=s.store,h=t.pop(),a=new Set,u=[],d=!1;Ft(c,h.insertions,f=>{if(f instanceof E){if(f.redone!==null){let{item:p,diff:g}=ts(l,f.id);g>0&&(p=j(c,b(p.id.client,p.id.clock+g))),f=p}!f.deleted&&i.some(p=>p===c.doc||Xe(p,f))&&u.push(f)}}),Ft(c,h.deletions,f=>{f instanceof E&&i.some(p=>p===c.doc||Xe(p,f))&&!Yt(h.insertions,f.id)&&a.add(f)}),a.forEach(f=>{d=po(c,f,a,h.insertions,e.ignoreRemoteMapChanges,e)!==null||d});for(let f=u.length-1;f>=0;f--){let p=u[f];e.deleteFilter(p)&&(p.delete(c),d=!0)}e.currStackItem=d?h:null}c.changed.forEach((l,h)=>{l.has(null)&&h._searchMarker&&(h._searchMarker.length=0)}),r=c},e);let o=e.currStackItem;if(o!=null){let c=r.changedParentTypes;e.emit("stack-item-popped",[{stackItem:o,type:n,changedParentTypes:c,origin:e},e]),e.currStackItem=null}return o},Zr=class extends Wt{constructor(t,{captureTimeout:n=500,captureTransaction:r=l=>!0,deleteFilter:s=()=>!0,trackedOrigins:i=new Set([null]),ignoreRemoteMapChanges:o=!1,doc:c=gt(t)?t[0].doc:t instanceof At?t:t.doc}={}){super(),this.scope=[],this.doc=c,this.addToScope(t),this.deleteFilter=s,i.add(this),this.trackedOrigins=i,this.captureTransaction=r,this.undoStack=[],this.redoStack=[],this.undoing=!1,this.redoing=!1,this.currStackItem=null,this.lastChange=0,this.ignoreRemoteMapChanges=o,this.captureTimeout=n,this.afterTransactionHandler=l=>{if(!this.captureTransaction(l)||!this.scope.some(y=>l.changedParentTypes.has(y)||y===this.doc)||!this.trackedOrigins.has(l.origin)&&(!l.origin||!this.trackedOrigins.has(l.origin.constructor)))return;let h=this.undoing,a=this.redoing,u=h?this.redoStack:this.undoStack;h?this.stopCapturing():a||this.clear(!1,!0);let d=new Ut;l.afterState.forEach((y,m)=>{let _=l.beforeState.get(m)||0,k=y-_;k>0&&qe(d,m,_,k)});let f=mn(),p=!1;if(this.lastChange>0&&f-this.lastChange<this.captureTimeout&&u.length>0&&!h&&!a){let y=u[u.length-1];y.deletions=jt([y.deletions,l.deleteSet]),y.insertions=jt([y.insertions,d])}else u.push(new Wr(l.deleteSet,d)),p=!0;!h&&!a&&(this.lastChange=f),Ft(l,l.deleteSet,y=>{y instanceof E&&this.scope.some(m=>m===l.doc||Xe(m,y))&&gs(y,!0)});let g=[{stackItem:u[u.length-1],origin:l.origin,type:h?"redo":"undo",changedParentTypes:l.changedParentTypes},this];p?this.emit("stack-item-added",g):this.emit("stack-item-updated",g)},this.destroy=this.destroy.bind(this),this.doc.on("afterTransaction",this.afterTransactionHandler),this.doc.on("destroy",this.destroy)}addToScope(t){let n=new Set(this.scope);t=gt(t)?t:[t],t.forEach(r=>{n.has(r)||(n.add(r),(r instanceof I?r.doc!==this.doc:r!==this.doc)&&zr("[yjs#509] Not same Y.Doc"),this.scope.push(r))})}addTrackedOrigin(t){this.trackedOrigins.add(t)}removeTrackedOrigin(t){this.trackedOrigins.delete(t)}clear(t=!0,n=!0){(t&&this.canUndo()||n&&this.canRedo())&&this.doc.transact(r=>{t&&(this.undoStack.forEach(s=>_i(r,this,s)),this.undoStack=[]),n&&(this.redoStack.forEach(s=>_i(r,this,s)),this.redoStack=[]),this.emit("stack-cleared",[{undoStackCleared:t,redoStackCleared:n}])})}stopCapturing(){this.lastChange=0}undo(){this.undoing=!0;let t;try{t=Si(this,this.undoStack,"undo")}finally{this.undoing=!1}return t}redo(){this.redoing=!0;let t;try{t=Si(this,this.redoStack,"redo")}finally{this.redoing=!1}return t}canUndo(){return this.undoStack.length>0}canRedo(){return this.redoStack.length>0}destroy(){this.trackedOrigins.delete(this),this.doc.off("afterTransaction",this.afterTransactionHandler),this.doc.off("destroy",this.destroy),super.destroy()}};function*Hl(e){let t=x(e.restDecoder);for(let n=0;n<t;n++){let r=x(e.restDecoder),s=e.readClient(),i=x(e.restDecoder);for(let o=0;o<r;o++){let c=e.readInfo();if(c===10){let l=x(e.restDecoder);yield new $(b(s,i),l),i+=l}else if((31&c)!==0){let l=(c&192)===0,h=new E(b(s,i),null,(c&128)===128?e.readLeftID():null,null,(c&64)===64?e.readRightID():null,l?e.readParentInfo()?e.readString():e.readLeftID():null,l&&(c&32)===32?e.readString():null,go(e,c));yield h,i+=h.length}else{let l=e.readLen();yield new G(b(s,i),l),i+=l}}}}var ft=class{constructor(t,n){this.gen=Hl(t),this.curr=null,this.done=!1,this.filterSkips=n,this.next()}next(){do this.curr=this.gen.next().value||null;while(this.filterSkips&&this.curr!==null&&this.curr.constructor===$);return this.curr}},Jl=e=>ji(e,Y),ji=(e,t=J)=>{let n=[],r=new t(B(e)),s=new ft(r,!1);for(let o=s.curr;o!==null;o=s.next())n.push(o);Vn("Structs: ",n);let i=yt(r);Vn("DeleteSet: ",i)},Pl=e=>Gi(e,Y),Gi=(e,t=J)=>{let n=[],r=new t(B(e)),s=new ft(r,!1);for(let i=s.curr;i!==null;i=s.next())n.push(i);return{structs:n,ds:yt(r)}},Ye=class{constructor(t){this.currClient=0,this.startClock=0,this.written=0,this.encoder=t,this.clientStructs=[]}},zi=e=>We(e,Y,dt),Hi=(e,t=ye,n=J)=>{let r=new t,s=new ft(new n(B(e)),!1),i=s.curr;if(i!==null){let o=0,c=i.id.client,l=i.id.clock!==0,h=l?0:i.id.clock+i.length;for(;i!==null;i=s.next())c!==i.id.client&&(h!==0&&(o++,w(r.restEncoder,c),w(r.restEncoder,h)),c=i.id.client,h=0,l=i.id.clock!==0),i.constructor===$&&(l=!0),l||(h=i.id.clock+i.length);h!==0&&(o++,w(r.restEncoder,c),w(r.restEncoder,h));let a=Vt();return w(a,o),Os(a,r.restEncoder),r.restEncoder=a,r.toUint8Array()}else return w(r.restEncoder,0),r.toUint8Array()},ql=e=>Hi(e,Ct,Y),Ji=(e,t=J)=>{let n=new Map,r=new Map,s=new ft(new t(B(e)),!1),i=s.curr;if(i!==null){let o=i.id.client,c=i.id.clock;for(n.set(o,c);i!==null;i=s.next())o!==i.id.client&&(r.set(o,c),n.set(i.id.client,i.id.clock),o=i.id.client),c=i.id.clock+i.length;r.set(o,c)}return{from:n,to:r}},Xl=e=>Ji(e,Y),Kl=(e,t)=>{if(e.constructor===G){let{client:n,clock:r}=e.id;return new G(b(n,r+t),e.length-t)}else if(e.constructor===$){let{client:n,clock:r}=e.id;return new $(b(n,r+t),e.length-t)}else{let n=e,{client:r,clock:s}=n.id;return new E(b(r,s+t),null,b(r,s+t-1),null,n.rightOrigin,n.parent,n.parentSub,n.content.splice(t))}},We=(e,t=J,n=tt)=>{if(e.length===1)return e[0];let r=e.map(a=>new t(B(a))),s=r.map(a=>new ft(a,!0)),i=null,o=new n,c=new Ye(o);for(;s=s.filter(d=>d.curr!==null),s.sort((d,f)=>{if(d.curr.id.client===f.curr.id.client){let p=d.curr.id.clock-f.curr.id.clock;return p===0?d.curr.constructor===f.curr.constructor?0:d.curr.constructor===$?1:-1:p}else return f.curr.id.client-d.curr.id.client}),s.length!==0;){let a=s[0],u=a.curr.id.client;if(i!==null){let d=a.curr,f=!1;for(;d!==null&&d.id.clock+d.length<=i.struct.id.clock+i.struct.length&&d.id.client>=i.struct.id.client;)d=a.next(),f=!0;if(d===null||d.id.client!==u||f&&d.id.clock>i.struct.id.clock+i.struct.length)continue;if(u!==i.struct.id.client)Et(c,i.struct,i.offset),i={struct:d,offset:0},a.next();else if(i.struct.id.clock+i.struct.length<d.id.clock)if(i.struct.constructor===$)i.struct.length=d.id.clock+d.length-i.struct.id.clock;else{Et(c,i.struct,i.offset);let p=d.id.clock-i.struct.id.clock-i.struct.length;i={struct:new $(b(u,i.struct.id.clock+i.struct.length),p),offset:0}}else{let p=i.struct.id.clock+i.struct.length-d.id.clock;p>0&&(i.struct.constructor===$?i.struct.length-=p:d=Kl(d,p)),i.struct.mergeWith(d)||(Et(c,i.struct,i.offset),i={struct:d,offset:0},a.next())}}else i={struct:a.curr,offset:0},a.next();for(let d=a.curr;d!==null&&d.id.client===u&&d.id.clock===i.struct.id.clock+i.struct.length&&d.constructor!==$;d=a.next())Et(c,i.struct,i.offset),i={struct:d,offset:0}}i!==null&&(Et(c,i.struct,i.offset),i=null),us(c);let l=r.map(a=>yt(a)),h=jt(l);return ut(o,h),o.toUint8Array()},hs=(e,t,n=J,r=tt)=>{let s=os(t),i=new r,o=new Ye(i),c=new n(B(e)),l=new ft(c,!1);for(;l.curr;){let a=l.curr,u=a.id.client,d=s.get(u)||0;if(l.curr.constructor===$){l.next();continue}if(a.id.clock+a.length>d)for(Et(o,a,mt(d-a.id.clock,0)),l.next();l.curr&&l.curr.id.client===u;)Et(o,l.curr,0),l.next();else for(;l.curr&&l.curr.id.client===u&&l.curr.id.clock+l.curr.length<=d;)l.next()}us(o);let h=yt(c);return ut(i,h),i.toUint8Array()},Yl=(e,t)=>hs(e,t,Y,dt),Pi=e=>{e.written>0&&(e.clientStructs.push({written:e.written,restEncoder:W(e.encoder.restEncoder)}),e.encoder.restEncoder=Vt(),e.written=0)},Et=(e,t,n)=>{e.written>0&&e.currClient!==t.id.client&&Pi(e),e.written===0&&(e.currClient=t.id.client,e.encoder.writeClient(t.id.client),w(e.encoder.restEncoder,t.id.clock+n)),t.write(e.encoder,n),e.written++},us=e=>{Pi(e);let t=e.encoder.restEncoder;w(t,e.clientStructs.length);for(let n=0;n<e.clientStructs.length;n++){let r=e.clientStructs[n];w(t,r.written),ie(t,r.restEncoder)}},tr=(e,t,n,r)=>{let s=new n(B(e)),i=new ft(s,!1),o=new r,c=new Ye(o);for(let h=i.curr;h!==null;h=i.next())Et(c,t(h),0);us(c);let l=yt(s);return ut(o,l),o.toUint8Array()},qi=({formatting:e=!0,subdocs:t=!0,yxml:n=!0}={})=>{let r=0,s=O(),i=O(),o=O(),c=O();return c.set(null,null),l=>{switch(l.constructor){case G:case $:return l;case E:{let h=l,a=h.content;switch(a.constructor){case _e:break;case st:{if(n){let u=a.type;u instanceof qt&&(u.nodeName=z(i,u.nodeName,()=>"node-"+r)),u instanceof en&&(u.hookName=z(i,u.hookName,()=>"hook-"+r))}break}case It:{let u=a;u.arr=u.arr.map(()=>r);break}case Xt:{let u=a;u.content=new Uint8Array([r]);break}case Kt:{let u=a;t&&(u.opts={},u.doc.guid=r+"");break}case bt:{let u=a;u.embed={};break}case D:{let u=a;e&&(u.key=z(o,u.key,()=>r+""),u.value=z(c,u.value,()=>({i:r})));break}case nn:{let u=a;u.arr=u.arr.map(()=>r);break}case ot:{let u=a;u.str=dn(r%10+"",u.str.length);break}default:L()}return h.parentSub&&(h.parentSub=z(s,h.parentSub,()=>r+"")),r++,l}default:L()}}},Wl=(e,t)=>tr(e,qi(t),Y,dt),Zl=(e,t)=>tr(e,qi(t),J,tt),Ql=e=>tr(e,Sr,Y,tt),Xi=e=>tr(e,Sr,J,dt),Ei="You must not compute changes after the event-handler fired.",zt=class{constructor(t,n){this.target=t,this.currentTarget=t,this.transaction=n,this._changes=null,this._keys=null,this._delta=null,this._path=null}get path(){return this._path||(this._path=ta(this.currentTarget,this.target))}deletes(t){return Yt(this.transaction.deleteSet,t.id)}get keys(){if(this._keys===null){if(this.transaction.doc._transactionCleanups.length===0)throw Z(Ei);let t=new Map,n=this.target;this.transaction.changed.get(n).forEach(s=>{if(s!==null){let i=n._map.get(s),o,c;if(this.adds(i)){let l=i.left;for(;l!==null&&this.adds(l);)l=l.left;if(this.deletes(i))if(l!==null&&this.deletes(l))o="delete",c=ln(l.content.getContent());else return;else l!==null&&this.deletes(l)?(o="update",c=ln(l.content.getContent())):(o="add",c=void 0)}else if(this.deletes(i))o="delete",c=ln(i.content.getContent());else return;t.set(s,{action:o,oldValue:c})}}),this._keys=t}return this._keys}get delta(){return this.changes.delta}adds(t){return t.id.clock>=(this.transaction.beforeState.get(t.id.client)||0)}get changes(){let t=this._changes;if(t===null){if(this.transaction.doc._transactionCleanups.length===0)throw Z(Ei);let n=this.target,r=pt(),s=pt(),i=[];if(t={added:r,deleted:s,delta:i,keys:this.keys},this.transaction.changed.get(n).has(null)){let c=null,l=()=>{c&&i.push(c)};for(let h=n._start;h!==null;h=h.right)h.deleted?this.deletes(h)&&!this.adds(h)&&((c===null||c.delete===void 0)&&(l(),c={delete:0}),c.delete+=h.length,s.add(h)):this.adds(h)?((c===null||c.insert===void 0)&&(l(),c={insert:[]}),c.insert=c.insert.concat(h.content.getContent()),r.add(h)):((c===null||c.retain===void 0)&&(l(),c={retain:0}),c.retain+=h.length);c!==null&&c.retain===void 0&&l()}this._changes=t}return t}},ta=(e,t)=>{let n=[];for(;t._item!==null&&t!==e;){if(t._item.parentSub!==null)n.unshift(t._item.parentSub);else{let r=0,s=t._item.parent._start;for(;s!==t._item&&s!==null;)!s.deleted&&s.countable&&(r+=s.length),s=s.right;n.unshift(r)}t=t._item.parent}return n},F=()=>{zr("Invalid access: Add Yjs type to a document before reading data.")},Ki=80,ds=0,Qr=class{constructor(t,n){t.marker=!0,this.p=t,this.index=n,this.timestamp=ds++}},ea=e=>{e.timestamp=ds++},Yi=(e,t,n)=>{e.p.marker=!1,e.p=t,t.marker=!0,e.index=n,e.timestamp=ds++},na=(e,t,n)=>{if(e.length>=Ki){let r=e.reduce((s,i)=>s.timestamp<i.timestamp?s:i);return Yi(r,t,n),r}else{let r=new Qr(t,n);return e.push(r),r}},er=(e,t)=>{if(e._start===null||t===0||e._searchMarker===null)return null;let n=e._searchMarker.length===0?null:e._searchMarker.reduce((i,o)=>Dt(t-i.index)<Dt(t-o.index)?i:o),r=e._start,s=0;for(n!==null&&(r=n.p,s=n.index,ea(n));r.right!==null&&s<t;){if(!r.deleted&&r.countable){if(t<s+r.length)break;s+=r.length}r=r.right}for(;r.left!==null&&s>t;)r=r.left,!r.deleted&&r.countable&&(s-=r.length);for(;r.left!==null&&r.left.id.client===r.id.client&&r.left.id.clock+r.left.length===r.id.clock;)r=r.left,!r.deleted&&r.countable&&(s-=r.length);return n!==null&&Dt(n.index-s)<r.parent.length/Ki?(Yi(n,r,s),n):na(e._searchMarker,r,s)},Ze=(e,t,n)=>{for(let r=e.length-1;r>=0;r--){let s=e[r];if(n>0){let i=s.p;for(i.marker=!1;i&&(i.deleted||!i.countable);)i=i.left,i&&!i.deleted&&i.countable&&(s.index-=i.length);if(i===null||i.marker===!0){e.splice(r,1);continue}s.p=i,i.marker=!0}(t<s.index||n>0&&t===s.index)&&(s.index=mt(t,s.index+n))}},ra=e=>{e.doc??F();let t=e._start,n=[];for(;t;)n.push(t),t=t.right;return n},nr=(e,t,n)=>{let r=e,s=t.changedParentTypes;for(;z(s,e,()=>[]).push(n),e._item!==null;)e=e._item.parent;Vi(r._eH,n,t)},I=class{constructor(){this._item=null,this._map=new Map,this._start=null,this.doc=null,this._length=0,this._eH=gi(),this._dEH=gi(),this._searchMarker=null}get parent(){return this._item?this._item.parent:null}_integrate(t,n){this.doc=t,this._item=n}_copy(){throw Q()}clone(){throw Q()}_write(t){}get _first(){let t=this._start;for(;t!==null&&t.deleted;)t=t.right;return t}_callObserver(t,n){!t.local&&this._searchMarker&&(this._searchMarker.length=0)}observe(t){mi(this._eH,t)}observeDeep(t){mi(this._dEH,t)}unobserve(t){wi(this._eH,t)}unobserveDeep(t){wi(this._dEH,t)}toJSON(){}},Wi=(e,t,n)=>{e.doc??F(),t<0&&(t=e._length+t),n<0&&(n=e._length+n);let r=n-t,s=[],i=e._start;for(;i!==null&&r>0;){if(i.countable&&!i.deleted){let o=i.content.getContent();if(o.length<=t)t-=o.length;else{for(let c=t;c<o.length&&r>0;c++)s.push(o[c]),r--;t=0}}i=i.right}return s},Zi=e=>{e.doc??F();let t=[],n=e._start;for(;n!==null;){if(n.countable&&!n.deleted){let r=n.content.getContent();for(let s=0;s<r.length;s++)t.push(r[s])}n=n.right}return t},sa=(e,t)=>{let n=[],r=e._start;for(;r!==null;){if(r.countable&&St(r,t)){let s=r.content.getContent();for(let i=0;i<s.length;i++)n.push(s[i])}r=r.right}return n},Qe=(e,t)=>{let n=0,r=e._start;for(e.doc??F();r!==null;){if(r.countable&&!r.deleted){let s=r.content.getContent();for(let i=0;i<s.length;i++)t(s[i],n++,e)}r=r.right}},Qi=(e,t)=>{let n=[];return Qe(e,(r,s)=>{n.push(t(r,s,e))}),n},ia=e=>{let t=e._start,n=null,r=0;return{[Symbol.iterator](){return this},next:()=>{if(n===null){for(;t!==null&&t.deleted;)t=t.right;if(t===null)return{done:!0,value:void 0};n=t.content.getContent(),r=0,t=t.right}let s=n[r++];return n.length<=r&&(n=null),{done:!1,value:s}}}},to=(e,t)=>{e.doc??F();let n=er(e,t),r=e._start;for(n!==null&&(r=n.p,t-=n.index);r!==null;r=r.right)if(!r.deleted&&r.countable){if(t<r.length)return r.content.getContent()[t];t-=r.length}},Hn=(e,t,n,r)=>{let s=n,i=e.doc,o=i.clientID,c=i.store,l=n===null?t._start:n.right,h=[],a=()=>{h.length>0&&(s=new E(b(o,C(c,o)),s,s&&s.lastId,l,l&&l.id,t,null,new It(h)),s.integrate(e,0),h=[])};r.forEach(u=>{if(u===null)h.push(u);else switch(u.constructor){case Number:case Object:case Boolean:case Array:case String:h.push(u);break;default:switch(a(),u.constructor){case Uint8Array:case ArrayBuffer:s=new E(b(o,C(c,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Xt(new Uint8Array(u))),s.integrate(e,0);break;case At:s=new E(b(o,C(c,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Kt(u)),s.integrate(e,0);break;default:if(u instanceof I)s=new E(b(o,C(c,o)),s,s&&s.lastId,l,l&&l.id,t,null,new st(u)),s.integrate(e,0);else throw new Error("Unexpected content type in insert operation")}}}),a()},eo=()=>Z("Length exceeded!"),no=(e,t,n,r)=>{if(n>t._length)throw eo();if(n===0)return t._searchMarker&&Ze(t._searchMarker,n,r.length),Hn(e,t,null,r);let s=n,i=er(t,n),o=t._start;for(i!==null&&(o=i.p,n-=i.index,n===0&&(o=o.prev,n+=o&&o.countable&&!o.deleted?o.length:0));o!==null;o=o.right)if(!o.deleted&&o.countable){if(n<=o.length){n<o.length&&j(e,b(o.id.client,o.id.clock+n));break}n-=o.length}return t._searchMarker&&Ze(t._searchMarker,s,r.length),Hn(e,t,o,r)},oa=(e,t,n)=>{let s=(t._searchMarker||[]).reduce((i,o)=>o.index>i.index?o:i,{index:0,p:t._start}).p;if(s)for(;s.right;)s=s.right;return Hn(e,t,s,n)},ro=(e,t,n,r)=>{if(r===0)return;let s=n,i=r,o=er(t,n),c=t._start;for(o!==null&&(c=o.p,n-=o.index);c!==null&&n>0;c=c.right)!c.deleted&&c.countable&&(n<c.length&&j(e,b(c.id.client,c.id.clock+n)),n-=c.length);for(;r>0&&c!==null;)c.deleted||(r<c.length&&j(e,b(c.id.client,c.id.clock+r)),c.delete(e),r-=c.length),c=c.right;if(r>0)throw eo();t._searchMarker&&Ze(t._searchMarker,s,-i+r)},Jn=(e,t,n)=>{let r=t._map.get(n);r!==void 0&&r.delete(e)},fs=(e,t,n,r)=>{let s=t._map.get(n)||null,i=e.doc,o=i.clientID,c;if(r==null)c=new It([r]);else switch(r.constructor){case Number:case Object:case Boolean:case Array:case String:case Date:case BigInt:c=new It([r]);break;case Uint8Array:c=new Xt(r);break;case At:c=new Kt(r);break;default:if(r instanceof I)c=new st(r);else throw new Error("Unexpected content type")}new E(b(o,C(i.store,o)),s,s&&s.lastId,null,null,t,n,c).integrate(e,0)},ps=(e,t)=>{e.doc??F();let n=e._map.get(t);return n!==void 0&&!n.deleted?n.content.getContent()[n.length-1]:void 0},so=e=>{let t={};return e.doc??F(),e._map.forEach((n,r)=>{n.deleted||(t[r]=n.content.getContent()[n.length-1])}),t},io=(e,t)=>{e.doc??F();let n=e._map.get(t);return n!==void 0&&!n.deleted},ca=(e,t,n)=>{let r=e._map.get(t)||null;for(;r!==null&&(!n.sv.has(r.id.client)||r.id.clock>=(n.sv.get(r.id.client)||0));)r=r.left;return r!==null&&St(r,n)?r.content.getContent()[r.length-1]:void 0},oo=(e,t)=>{let n={};return e._map.forEach((r,s)=>{let i=r;for(;i!==null&&(!t.sv.has(i.id.client)||i.id.clock>=(t.sv.get(i.id.client)||0));)i=i.left;i!==null&&St(i,t)&&(n[s]=i.content.getContent()[i.length-1])}),n},Ln=e=>(e.doc??F(),ui(e._map.entries(),t=>!t[1].deleted)),Pn=class extends zt{},Ht=class e extends I{constructor(){super(),this._prelimContent=[],this._searchMarker=[]}static from(t){let n=new e;return n.push(t),n}_integrate(t,n){super._integrate(t,n),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new e}clone(){let t=new e;return t.insert(0,this.toArray().map(n=>n instanceof I?n.clone():n)),t}get length(){return this.doc??F(),this._length}_callObserver(t,n){super._callObserver(t,n),nr(this,t,new Pn(this,t))}insert(t,n){this.doc!==null?S(this.doc,r=>{no(r,this,t,n)}):this._prelimContent.splice(t,0,...n)}push(t){this.doc!==null?S(this.doc,n=>{oa(n,this,t)}):this._prelimContent.push(...t)}unshift(t){this.insert(0,t)}delete(t,n=1){this.doc!==null?S(this.doc,r=>{ro(r,this,t,n)}):this._prelimContent.splice(t,n)}get(t){return to(this,t)}toArray(){return Zi(this)}slice(t=0,n=this.length){return Wi(this,t,n)}toJSON(){return this.map(t=>t instanceof I?t.toJSON():t)}map(t){return Qi(this,t)}forEach(t){Qe(this,t)}[Symbol.iterator](){return ia(this)}_write(t){t.writeTypeRef(Ca)}},la=e=>new Ht,qn=class extends zt{constructor(t,n,r){super(t,n),this.keysChanged=r}},Jt=class e extends I{constructor(t){super(),this._prelimContent=null,t===void 0?this._prelimContent=new Map:this._prelimContent=new Map(t)}_integrate(t,n){super._integrate(t,n),this._prelimContent.forEach((r,s)=>{this.set(s,r)}),this._prelimContent=null}_copy(){return new e}clone(){let t=new e;return this.forEach((n,r)=>{t.set(r,n instanceof I?n.clone():n)}),t}_callObserver(t,n){nr(this,t,new qn(this,t,n))}toJSON(){this.doc??F();let t={};return this._map.forEach((n,r)=>{if(!n.deleted){let s=n.content.getContent()[n.length-1];t[r]=s instanceof I?s.toJSON():s}}),t}get size(){return[...Ln(this)].length}keys(){return Nn(Ln(this),t=>t[0])}values(){return Nn(Ln(this),t=>t[1].content.getContent()[t[1].length-1])}entries(){return Nn(Ln(this),t=>[t[0],t[1].content.getContent()[t[1].length-1]])}forEach(t){this.doc??F(),this._map.forEach((n,r)=>{n.deleted||t(n.content.getContent()[n.length-1],r,this)})}[Symbol.iterator](){return this.entries()}delete(t){this.doc!==null?S(this.doc,n=>{Jn(n,this,t)}):this._prelimContent.delete(t)}set(t,n){return this.doc!==null?S(this.doc,r=>{fs(r,this,t,n)}):this._prelimContent.set(t,n),n}get(t){return ps(this,t)}has(t){return io(this,t)}clear(){this.doc!==null?S(this.doc,t=>{this.forEach(function(n,r,s){Jn(t,s,r)})}):this._prelimContent.clear()}_write(t){t.writeTypeRef(Ia)}},aa=e=>new Jt,vt=(e,t)=>e===t||typeof e=="object"&&typeof t=="object"&&e&&t&&xr(e,t),tn=class{constructor(t,n,r,s){this.left=t,this.right=n,this.index=r,this.currentAttributes=s}forward(){this.right===null&&L(),this.right.content.constructor===D?this.right.deleted||Se(this.currentAttributes,this.right.content):this.right.deleted||(this.index+=this.right.length),this.left=this.right,this.right=this.right.right}},vi=(e,t,n)=>{for(;t.right!==null&&n>0;)t.right.content.constructor===D?t.right.deleted||Se(t.currentAttributes,t.right.content):t.right.deleted||(n<t.right.length&&j(e,b(t.right.id.client,t.right.id.clock+n)),t.index+=t.right.length,n-=t.right.length),t.left=t.right,t.right=t.right.right;return t},Rn=(e,t,n,r)=>{let s=new Map,i=r?er(t,n):null;if(i){let o=new tn(i.p.left,i.p,i.index,s);return vi(e,o,n-i.index)}else{let o=new tn(null,t._start,0,s);return vi(e,o,n)}},co=(e,t,n,r)=>{for(;n.right!==null&&(n.right.deleted===!0||n.right.content.constructor===D&&vt(r.get(n.right.content.key),n.right.content.value));)n.right.deleted||r.delete(n.right.content.key),n.forward();let s=e.doc,i=s.clientID;r.forEach((o,c)=>{let l=n.left,h=n.right,a=new E(b(i,C(s.store,i)),l,l&&l.lastId,h,h&&h.id,t,null,new D(c,o));a.integrate(e,0),n.right=a,n.forward()})},Se=(e,t)=>{let{key:n,value:r}=t;r===null?e.delete(n):e.set(n,r)},lo=(e,t)=>{for(;e.right!==null;){if(!(e.right.deleted||e.right.content.constructor===D&&vt(t[e.right.content.key]??null,e.right.content.value)))break;e.forward()}},ao=(e,t,n,r)=>{let s=e.doc,i=s.clientID,o=new Map;for(let c in r){let l=r[c],h=n.currentAttributes.get(c)??null;if(!vt(h,l)){o.set(c,h);let{left:a,right:u}=n;n.right=new E(b(i,C(s.store,i)),a,a&&a.lastId,u,u&&u.id,t,null,new D(c,l)),n.right.integrate(e,0),n.forward()}}return o},Hr=(e,t,n,r,s)=>{n.currentAttributes.forEach((d,f)=>{s[f]===void 0&&(s[f]=null)});let i=e.doc,o=i.clientID;lo(n,s);let c=ao(e,t,n,s),l=r.constructor===String?new ot(r):r instanceof I?new st(r):new bt(r),{left:h,right:a,index:u}=n;t._searchMarker&&Ze(t._searchMarker,n.index,l.getLength()),a=new E(b(o,C(i.store,o)),h,h&&h.lastId,a,a&&a.id,t,null,l),a.integrate(e,0),n.right=a,n.index=u,n.forward(),co(e,t,n,c)},Ui=(e,t,n,r,s)=>{let i=e.doc,o=i.clientID;lo(n,s);let c=ao(e,t,n,s);t:for(;n.right!==null&&(r>0||c.size>0&&(n.right.deleted||n.right.content.constructor===D));){if(!n.right.deleted)switch(n.right.content.constructor){case D:{let{key:l,value:h}=n.right.content,a=s[l];if(a!==void 0){if(vt(a,h))c.delete(l);else{if(r===0)break t;c.set(l,h)}n.right.delete(e)}else n.currentAttributes.set(l,h);break}default:r<n.right.length&&j(e,b(n.right.id.client,n.right.id.clock+r)),r-=n.right.length;break}n.forward()}if(r>0){let l="";for(;r>0;r--)l+=`
`;n.right=new E(b(o,C(i.store,o)),n.left,n.left&&n.left.lastId,n.right,n.right&&n.right.id,t,null,new ot(l)),n.right.integrate(e,0),n.forward()}co(e,t,n,c)},ho=(e,t,n,r,s)=>{let i=t,o=O();for(;i&&(!i.countable||i.deleted);){if(!i.deleted&&i.content.constructor===D){let h=i.content;o.set(h.key,h)}i=i.right}let c=0,l=!1;for(;t!==i;){if(n===t&&(l=!0),!t.deleted){let h=t.content;if(h.constructor===D){let{key:a,value:u}=h,d=r.get(a)??null;(o.get(a)!==h||d===u)&&(t.delete(e),c++,!l&&(s.get(a)??null)===u&&d!==u&&(d===null?s.delete(a):s.set(a,d))),!l&&!t.deleted&&Se(s,h)}}t=t.right}return c},ha=(e,t)=>{for(;t&&t.right&&(t.right.deleted||!t.right.countable);)t=t.right;let n=new Set;for(;t&&(t.deleted||!t.countable);){if(!t.deleted&&t.content.constructor===D){let r=t.content.key;n.has(r)?t.delete(e):n.add(r)}t=t.left}},uo=e=>{let t=0;return S(e.doc,n=>{let r=e._start,s=e._start,i=O(),o=cn(i);for(;s;)s.deleted===!1&&(s.content.constructor===D?Se(o,s.content):(t+=ho(n,r,s,i,o),i=cn(o),r=s)),s=s.right}),t},ua=e=>{let t=new Set,n=e.doc;for(let[r,s]of e.afterState.entries()){let i=e.beforeState.get(r)||0;s!==i&&Ri(e,n.store.clients.get(r),i,s,o=>{!o.deleted&&o.content.constructor===D&&o.constructor!==G&&t.add(o.parent)})}S(n,r=>{Ft(e,e.deleteSet,s=>{if(s instanceof G||!s.parent._hasFormatting||t.has(s.parent))return;let i=s.parent;s.content.constructor===D?t.add(i):ha(r,s)});for(let s of t)uo(s)})},Ai=(e,t,n)=>{let r=n,s=cn(t.currentAttributes),i=t.right;for(;n>0&&t.right!==null;){if(t.right.deleted===!1)switch(t.right.content.constructor){case st:case bt:case ot:n<t.right.length&&j(e,b(t.right.id.client,t.right.id.clock+n)),n-=t.right.length,t.right.delete(e);break}t.forward()}i&&ho(e,i,t.right,s,t.currentAttributes);let o=(t.left||t.right).parent;return o._searchMarker&&Ze(o._searchMarker,t.index,-r+n),t},Xn=class extends zt{constructor(t,n,r){super(t,n),this.childListChanged=!1,this.keysChanged=new Set,r.forEach(s=>{s===null?this.childListChanged=!0:this.keysChanged.add(s)})}get changes(){if(this._changes===null){let t={keys:this.keys,delta:this.delta,added:new Set,deleted:new Set};this._changes=t}return this._changes}get delta(){if(this._delta===null){let t=this.target.doc,n=[];S(t,r=>{let s=new Map,i=new Map,o=this.target._start,c=null,l={},h="",a=0,u=0,d=()=>{if(c!==null){let f=null;switch(c){case"delete":u>0&&(f={delete:u}),u=0;break;case"insert":(typeof h=="object"||h.length>0)&&(f={insert:h},s.size>0&&(f.attributes={},s.forEach((p,g)=>{p!==null&&(f.attributes[g]=p)}))),h="";break;case"retain":a>0&&(f={retain:a},Gs(l)||(f.attributes=Fs({},l))),a=0;break}f&&n.push(f),c=null}};for(;o!==null;){switch(o.content.constructor){case st:case bt:this.adds(o)?this.deletes(o)||(d(),c="insert",h=o.content.getContent()[0],d()):this.deletes(o)?(c!=="delete"&&(d(),c="delete"),u+=1):o.deleted||(c!=="retain"&&(d(),c="retain"),a+=1);break;case ot:this.adds(o)?this.deletes(o)||(c!=="insert"&&(d(),c="insert"),h+=o.content.str):this.deletes(o)?(c!=="delete"&&(d(),c="delete"),u+=o.length):o.deleted||(c!=="retain"&&(d(),c="retain"),a+=o.length);break;case D:{let{key:f,value:p}=o.content;if(this.adds(o)){if(!this.deletes(o)){let g=s.get(f)??null;vt(g,p)?p!==null&&o.delete(r):(c==="retain"&&d(),vt(p,i.get(f)??null)?delete l[f]:l[f]=p)}}else if(this.deletes(o)){i.set(f,p);let g=s.get(f)??null;vt(g,p)||(c==="retain"&&d(),l[f]=g)}else if(!o.deleted){i.set(f,p);let g=l[f];g!==void 0&&(vt(g,p)?g!==null&&o.delete(r):(c==="retain"&&d(),p===null?delete l[f]:l[f]=p))}o.deleted||(c==="insert"&&d(),Se(s,o.content));break}}o=o.right}for(d();n.length>0;){let f=n[n.length-1];if(f.retain!==void 0&&f.attributes===void 0)n.pop();else break}}),this._delta=n}return this._delta}},xe=class e extends I{constructor(t){super(),this._pending=t!==void 0?[()=>this.insert(0,t)]:[],this._searchMarker=[],this._hasFormatting=!1}get length(){return this.doc??F(),this._length}_integrate(t,n){super._integrate(t,n);try{this._pending.forEach(r=>r())}catch(r){console.error(r)}this._pending=null}_copy(){return new e}clone(){let t=new e;return t.applyDelta(this.toDelta()),t}_callObserver(t,n){super._callObserver(t,n);let r=new Xn(this,t,n);nr(this,t,r),!t.local&&this._hasFormatting&&(t._needFormattingCleanup=!0)}toString(){this.doc??F();let t="",n=this._start;for(;n!==null;)!n.deleted&&n.countable&&n.content.constructor===ot&&(t+=n.content.str),n=n.right;return t}toJSON(){return this.toString()}applyDelta(t,{sanitize:n=!0}={}){this.doc!==null?S(this.doc,r=>{let s=new tn(null,this._start,0,new Map);for(let i=0;i<t.length;i++){let o=t[i];if(o.insert!==void 0){let c=!n&&typeof o.insert=="string"&&i===t.length-1&&s.right===null&&o.insert.slice(-1)===`
`?o.insert.slice(0,-1):o.insert;(typeof c!="string"||c.length>0)&&Hr(r,this,s,c,o.attributes||{})}else o.retain!==void 0?Ui(r,this,s,o.retain,o.attributes||{}):o.delete!==void 0&&Ai(r,s,o.delete)}}):this._pending.push(()=>this.applyDelta(t))}toDelta(t,n,r){this.doc??F();let s=[],i=new Map,o=this.doc,c="",l=this._start;function h(){if(c.length>0){let u={},d=!1;i.forEach((p,g)=>{d=!0,u[g]=p});let f={insert:c};d&&(f.attributes=u),s.push(f),c=""}}let a=()=>{for(;l!==null;){if(St(l,t)||n!==void 0&&St(l,n))switch(l.content.constructor){case ot:{let u=i.get("ychange");t!==void 0&&!St(l,t)?(u===void 0||u.user!==l.id.client||u.type!=="removed")&&(h(),i.set("ychange",r?r("removed",l.id):{type:"removed"})):n!==void 0&&!St(l,n)?(u===void 0||u.user!==l.id.client||u.type!=="added")&&(h(),i.set("ychange",r?r("added",l.id):{type:"added"})):u!==void 0&&(h(),i.delete("ychange")),c+=l.content.str;break}case st:case bt:{h();let u={insert:l.content.getContent()[0]};if(i.size>0){let d={};u.attributes=d,i.forEach((f,p)=>{d[p]=f})}s.push(u);break}case D:St(l,t)&&(h(),Se(i,l.content));break}l=l.right}h()};return t||n?S(o,u=>{t&&Xr(u,t),n&&Xr(u,n),a()},"cleanup"):a(),s}insert(t,n,r){if(n.length<=0)return;let s=this.doc;s!==null?S(s,i=>{let o=Rn(i,this,t,!r);r||(r={},o.currentAttributes.forEach((c,l)=>{r[l]=c})),Hr(i,this,o,n,r)}):this._pending.push(()=>this.insert(t,n,r))}insertEmbed(t,n,r){let s=this.doc;s!==null?S(s,i=>{let o=Rn(i,this,t,!r);Hr(i,this,o,n,r||{})}):this._pending.push(()=>this.insertEmbed(t,n,r||{}))}delete(t,n){if(n===0)return;let r=this.doc;r!==null?S(r,s=>{Ai(s,Rn(s,this,t,!0),n)}):this._pending.push(()=>this.delete(t,n))}format(t,n,r){if(n===0)return;let s=this.doc;s!==null?S(s,i=>{let o=Rn(i,this,t,!1);o.right!==null&&Ui(i,this,o,n,r)}):this._pending.push(()=>this.format(t,n,r))}removeAttribute(t){this.doc!==null?S(this.doc,n=>{Jn(n,this,t)}):this._pending.push(()=>this.removeAttribute(t))}setAttribute(t,n){this.doc!==null?S(this.doc,r=>{fs(r,this,t,n)}):this._pending.push(()=>this.setAttribute(t,n))}getAttribute(t){return ps(this,t)}getAttributes(){return so(this)}_write(t){t.writeTypeRef(Da)}},da=e=>new xe,Pe=class{constructor(t,n=()=>!0){this._filter=n,this._root=t,this._currentNode=t._start,this._firstCall=!0,t.doc??F()}[Symbol.iterator](){return this}next(){let t=this._currentNode,n=t&&t.content&&t.content.type;if(t!==null&&(!this._firstCall||t.deleted||!this._filter(n)))do if(n=t.content.type,!t.deleted&&(n.constructor===qt||n.constructor===Pt)&&n._start!==null)t=n._start;else for(;t!==null;){let r=t.next;if(r!==null){t=r;break}else t.parent===this._root?t=null:t=t.parent._item}while(t!==null&&(t.deleted||!this._filter(t.content.type)));return this._firstCall=!1,t===null?{value:void 0,done:!0}:(this._currentNode=t,{value:t.content.type,done:!1})}},Pt=class e extends I{constructor(){super(),this._prelimContent=[]}get firstChild(){let t=this._first;return t?t.content.getContent()[0]:null}_integrate(t,n){super._integrate(t,n),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new e}clone(){let t=new e;return t.insert(0,this.toArray().map(n=>n instanceof I?n.clone():n)),t}get length(){return this.doc??F(),this._prelimContent===null?this._length:this._prelimContent.length}createTreeWalker(t){return new Pe(this,t)}querySelector(t){t=t.toUpperCase();let r=new Pe(this,s=>s.nodeName&&s.nodeName.toUpperCase()===t).next();return r.done?null:r.value}querySelectorAll(t){return t=t.toUpperCase(),ct(new Pe(this,n=>n.nodeName&&n.nodeName.toUpperCase()===t))}_callObserver(t,n){nr(this,t,new Kn(this,n,t))}toString(){return Qi(this,t=>t.toString()).join("")}toJSON(){return this.toString()}toDOM(t=document,n={},r){let s=t.createDocumentFragment();return r!==void 0&&r._createAssociation(s,this),Qe(this,i=>{s.insertBefore(i.toDOM(t,n,r),null)}),s}insert(t,n){this.doc!==null?S(this.doc,r=>{no(r,this,t,n)}):this._prelimContent.splice(t,0,...n)}insertAfter(t,n){if(this.doc!==null)S(this.doc,r=>{let s=t&&t instanceof I?t._item:t;Hn(r,this,s,n)});else{let r=this._prelimContent,s=t===null?0:r.findIndex(i=>i===t)+1;if(s===0&&t!==null)throw Z("Reference item not found");r.splice(s,0,...n)}}delete(t,n=1){this.doc!==null?S(this.doc,r=>{ro(r,this,t,n)}):this._prelimContent.splice(t,n)}toArray(){return Zi(this)}push(t){this.insert(this.length,t)}unshift(t){this.insert(0,t)}get(t){return to(this,t)}slice(t=0,n=this.length){return Wi(this,t,n)}forEach(t){Qe(this,t)}_write(t){t.writeTypeRef(Oa)}},fa=e=>new Pt,qt=class e extends Pt{constructor(t="UNDEFINED"){super(),this.nodeName=t,this._prelimAttrs=new Map}get nextSibling(){let t=this._item?this._item.next:null;return t?t.content.type:null}get prevSibling(){let t=this._item?this._item.prev:null;return t?t.content.type:null}_integrate(t,n){super._integrate(t,n),this._prelimAttrs.forEach((r,s)=>{this.setAttribute(s,r)}),this._prelimAttrs=null}_copy(){return new e(this.nodeName)}clone(){let t=new e(this.nodeName),n=this.getAttributes();return js(n,(r,s)=>{t.setAttribute(s,r)}),t.insert(0,this.toArray().map(r=>r instanceof I?r.clone():r)),t}toString(){let t=this.getAttributes(),n=[],r=[];for(let c in t)r.push(c);r.sort();let s=r.length;for(let c=0;c<s;c++){let l=r[c];n.push(l+'="'+t[l]+'"')}let i=this.nodeName.toLocaleLowerCase(),o=n.length>0?" "+n.join(" "):"";return`<${i}${o}>${super.toString()}</${i}>`}removeAttribute(t){this.doc!==null?S(this.doc,n=>{Jn(n,this,t)}):this._prelimAttrs.delete(t)}setAttribute(t,n){this.doc!==null?S(this.doc,r=>{fs(r,this,t,n)}):this._prelimAttrs.set(t,n)}getAttribute(t){return ps(this,t)}hasAttribute(t){return io(this,t)}getAttributes(t){return t?oo(this,t):so(this)}toDOM(t=document,n={},r){let s=t.createElement(this.nodeName),i=this.getAttributes();for(let o in i){let c=i[o];typeof c=="string"&&s.setAttribute(o,c)}return Qe(this,o=>{s.appendChild(o.toDOM(t,n,r))}),r!==void 0&&r._createAssociation(s,this),s}_write(t){t.writeTypeRef(Ta),t.writeKey(this.nodeName)}},pa=e=>new qt(e.readKey()),Kn=class extends zt{constructor(t,n,r){super(t,r),this.childListChanged=!1,this.attributesChanged=new Set,n.forEach(s=>{s===null?this.childListChanged=!0:this.attributesChanged.add(s)})}},en=class e extends Jt{constructor(t){super(),this.hookName=t}_copy(){return new e(this.hookName)}clone(){let t=new e(this.hookName);return this.forEach((n,r)=>{t.set(r,n)}),t}toDOM(t=document,n={},r){let s=n[this.hookName],i;return s!==void 0?i=s.createDom(this):i=document.createElement(this.hookName),i.setAttribute("data-yjs-hook",this.hookName),r!==void 0&&r._createAssociation(i,this),i}_write(t){t.writeTypeRef(Va),t.writeKey(this.hookName)}},ga=e=>new en(e.readKey()),Yn=class e extends xe{get nextSibling(){let t=this._item?this._item.next:null;return t?t.content.type:null}get prevSibling(){let t=this._item?this._item.prev:null;return t?t.content.type:null}_copy(){return new e}clone(){let t=new e;return t.applyDelta(this.toDelta()),t}toDOM(t=document,n,r){let s=t.createTextNode(this.toString());return r!==void 0&&r._createAssociation(s,this),s}toString(){return this.toDelta().map(t=>{let n=[];for(let s in t.attributes){let i=[];for(let o in t.attributes[s])i.push({key:o,value:t.attributes[s][o]});i.sort((o,c)=>o.key<c.key?-1:1),n.push({nodeName:s,attrs:i})}n.sort((s,i)=>s.nodeName<i.nodeName?-1:1);let r="";for(let s=0;s<n.length;s++){let i=n[s];r+=`<${i.nodeName}`;for(let o=0;o<i.attrs.length;o++){let c=i.attrs[o];r+=` ${c.key}="${c.value}"`}r+=">"}r+=t.insert;for(let s=n.length-1;s>=0;s--)r+=`</${n[s].nodeName}>`;return r}).join("")}toJSON(){return this.toString()}_write(t){t.writeTypeRef(Na)}},ma=e=>new Yn,ke=class{constructor(t,n){this.id=t,this.length=n}get deleted(){throw Q()}mergeWith(t){return!1}write(t,n,r){throw Q()}integrate(t,n){throw Q()}},wa=0,G=class extends ke{get deleted(){return!0}delete(){}mergeWith(t){return this.constructor!==t.constructor?!1:(this.length+=t.length,!0)}integrate(t,n){n>0&&(this.id.clock+=n,this.length-=n),Li(t.doc.store,this)}write(t,n){t.writeInfo(wa),t.writeLen(this.length-n)}getMissing(t,n){return null}},Xt=class e{constructor(t){this.content=t}getLength(){return 1}getContent(){return[this.content]}isCountable(){return!0}copy(){return new e(this.content)}splice(t){throw Q()}mergeWith(t){return!1}integrate(t,n){}delete(t){}gc(t){}write(t,n){t.writeBuf(this.content)}getRef(){return 3}},ya=e=>new Xt(e.readBuf()),_e=class e{constructor(t){this.len=t}getLength(){return this.len}getContent(){return[]}isCountable(){return!1}copy(){return new e(this.len)}splice(t){let n=new e(this.len-t);return this.len=t,n}mergeWith(t){return this.len+=t.len,!0}integrate(t,n){qe(t.deleteSet,n.id.client,n.id.clock,this.len),n.markDeleted()}delete(t){}gc(t){}write(t,n){t.writeLen(this.len-n)}getRef(){return 1}},ba=e=>new _e(e.readLen()),fo=(e,t)=>new At({guid:e,...t,shouldLoad:t.shouldLoad||t.autoLoad||!1}),Kt=class e{constructor(t){t._item&&console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."),this.doc=t;let n={};this.opts=n,t.gc||(n.gc=!1),t.autoLoad&&(n.autoLoad=!0),t.meta!==null&&(n.meta=t.meta)}getLength(){return 1}getContent(){return[this.doc]}isCountable(){return!0}copy(){return new e(fo(this.doc.guid,this.opts))}splice(t){throw Q()}mergeWith(t){return!1}integrate(t,n){this.doc._item=n,t.subdocsAdded.add(this.doc),this.doc.shouldLoad&&t.subdocsLoaded.add(this.doc)}delete(t){t.subdocsAdded.has(this.doc)?t.subdocsAdded.delete(this.doc):t.subdocsRemoved.add(this.doc)}gc(t){}write(t,n){t.writeString(this.doc.guid),t.writeAny(this.opts)}getRef(){return 9}},xa=e=>new Kt(fo(e.readString(),e.readAny())),bt=class e{constructor(t){this.embed=t}getLength(){return 1}getContent(){return[this.embed]}isCountable(){return!0}copy(){return new e(this.embed)}splice(t){throw Q()}mergeWith(t){return!1}integrate(t,n){}delete(t){}gc(t){}write(t,n){t.writeJSON(this.embed)}getRef(){return 5}},ka=e=>new bt(e.readJSON()),D=class e{constructor(t,n){this.key=t,this.value=n}getLength(){return 1}getContent(){return[]}isCountable(){return!1}copy(){return new e(this.key,this.value)}splice(t){throw Q()}mergeWith(t){return!1}integrate(t,n){let r=n.parent;r._searchMarker=null,r._hasFormatting=!0}delete(t){}gc(t){}write(t,n){t.writeKey(this.key),t.writeJSON(this.value)}getRef(){return 6}},_a=e=>new D(e.readKey(),e.readJSON()),nn=class e{constructor(t){this.arr=t}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new e(this.arr)}splice(t){let n=new e(this.arr.slice(t));return this.arr=this.arr.slice(0,t),n}mergeWith(t){return this.arr=this.arr.concat(t.arr),!0}integrate(t,n){}delete(t){}gc(t){}write(t,n){let r=this.arr.length;t.writeLen(r-n);for(let s=n;s<r;s++){let i=this.arr[s];t.writeString(i===void 0?"undefined":JSON.stringify(i))}}getRef(){return 2}},Sa=e=>{let t=e.readLen(),n=[];for(let r=0;r<t;r++){let s=e.readString();s==="undefined"?n.push(void 0):n.push(JSON.parse(s))}return new nn(n)},Ea=$e("node_env")==="development",It=class e{constructor(t){this.arr=t,Ea&&kr(t)}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new e(this.arr)}splice(t){let n=new e(this.arr.slice(t));return this.arr=this.arr.slice(0,t),n}mergeWith(t){return this.arr=this.arr.concat(t.arr),!0}integrate(t,n){}delete(t){}gc(t){}write(t,n){let r=this.arr.length;t.writeLen(r-n);for(let s=n;s<r;s++){let i=this.arr[s];t.writeAny(i)}}getRef(){return 8}},va=e=>{let t=e.readLen(),n=[];for(let r=0;r<t;r++)n.push(e.readAny());return new It(n)},ot=class e{constructor(t){this.str=t}getLength(){return this.str.length}getContent(){return this.str.split("")}isCountable(){return!0}copy(){return new e(this.str)}splice(t){let n=new e(this.str.slice(t));this.str=this.str.slice(0,t);let r=this.str.charCodeAt(t-1);return r>=55296&&r<=56319&&(this.str=this.str.slice(0,t-1)+"\uFFFD",n.str="\uFFFD"+n.str.slice(1)),n}mergeWith(t){return this.str+=t.str,!0}integrate(t,n){}delete(t){}gc(t){}write(t,n){t.writeString(n===0?this.str:this.str.slice(n))}getRef(){return 4}},Ua=e=>new ot(e.readString()),Aa=[la,aa,da,pa,fa,ga,ma],Ca=0,Ia=1,Da=2,Ta=3,Oa=4,Va=5,Na=6,st=class e{constructor(t){this.type=t}getLength(){return 1}getContent(){return[this.type]}isCountable(){return!0}copy(){return new e(this.type._copy())}splice(t){throw Q()}mergeWith(t){return!1}integrate(t,n){this.type._integrate(t.doc,n)}delete(t){let n=this.type._start;for(;n!==null;)n.deleted?n.id.clock<(t.beforeState.get(n.id.client)||0)&&t._mergeStructs.push(n):n.delete(t),n=n.right;this.type._map.forEach(r=>{r.deleted?r.id.clock<(t.beforeState.get(r.id.client)||0)&&t._mergeStructs.push(r):r.delete(t)}),t.changed.delete(this.type)}gc(t){let n=this.type._start;for(;n!==null;)n.gc(t,!0),n=n.right;this.type._start=null,this.type._map.forEach(r=>{for(;r!==null;)r.gc(t,!0),r=r.left}),this.type._map=new Map}write(t,n){this.type._write(t)}getRef(){return 7}},Ma=e=>new st(Aa[e.readTypeRef()](e)),ts=(e,t)=>{let n=t,r=0,s;do r>0&&(n=b(n.client,n.clock+r)),s=$t(e,n),r=n.clock-s.id.clock,n=s.redone;while(n!==null&&s instanceof E);return{item:s,diff:r}},gs=(e,t)=>{for(;e!==null&&e.keep!==t;)e.keep=t,e=e.parent._item},Wn=(e,t,n)=>{let{client:r,clock:s}=t.id,i=new E(b(r,s+n),t,b(r,s+n-1),t.right,t.rightOrigin,t.parent,t.parentSub,t.content.splice(n));return t.deleted&&i.markDeleted(),t.keep&&(i.keep=!0),t.redone!==null&&(i.redone=b(t.redone.client,t.redone.clock+n)),t.right=i,i.right!==null&&(i.right.left=i),e._mergeStructs.push(i),i.parentSub!==null&&i.right===null&&i.parent._map.set(i.parentSub,i),t.length=n,i},Ci=(e,t)=>Ue(e,n=>Yt(n.deletions,t)),po=(e,t,n,r,s,i)=>{let o=e.doc,c=o.store,l=o.clientID,h=t.redone;if(h!==null)return j(e,h);let a=t.parent._item,u=null,d;if(a!==null&&a.deleted===!0){if(a.redone===null&&(!n.has(a)||po(e,a,n,r,s,i)===null))return null;for(;a.redone!==null;)a=j(e,a.redone)}let f=a===null?t.parent:a.content.type;if(t.parentSub===null){for(u=t.left,d=t;u!==null;){let m=u;for(;m!==null&&m.parent._item!==a;)m=m.redone===null?null:j(e,m.redone);if(m!==null&&m.parent._item===a){u=m;break}u=u.left}for(;d!==null;){let m=d;for(;m!==null&&m.parent._item!==a;)m=m.redone===null?null:j(e,m.redone);if(m!==null&&m.parent._item===a){d=m;break}d=d.right}}else{if(d=null,t.right&&!s){for(u=t;u!==null&&u.right!==null&&(u.right.redone||Yt(r,u.right.id)||Ci(i.undoStack,u.right.id)||Ci(i.redoStack,u.right.id));)for(u=u.right;u.redone;)u=j(e,u.redone);if(u&&u.right!==null)return null}else u=f._map.get(t.parentSub)||null;u!==null&&u.parent._item!==a&&(u=f._map.get(t.parentSub)||null)}let p=C(c,l),g=b(l,p),y=new E(g,u,u&&u.lastId,d,d&&d.id,f,t.parentSub,t.content.copy());return t.redone=g,gs(y,!0),y.integrate(e,0),y},E=class e extends ke{constructor(t,n,r,s,i,o,c,l){super(t,l.getLength()),this.origin=r,this.left=n,this.right=s,this.rightOrigin=i,this.parent=o,this.parentSub=c,this.redone=null,this.content=l,this.info=this.content.isCountable()?2:0}set marker(t){(this.info&8)>0!==t&&(this.info^=8)}get marker(){return(this.info&8)>0}get keep(){return(this.info&1)>0}set keep(t){this.keep!==t&&(this.info^=1)}get countable(){return(this.info&2)>0}get deleted(){return(this.info&4)>0}set deleted(t){this.deleted!==t&&(this.info^=4)}markDeleted(){this.info|=4}getMissing(t,n){if(this.origin&&this.origin.client!==this.id.client&&this.origin.clock>=C(n,this.origin.client))return this.origin.client;if(this.rightOrigin&&this.rightOrigin.client!==this.id.client&&this.rightOrigin.clock>=C(n,this.rightOrigin.client))return this.rightOrigin.client;if(this.parent&&this.parent.constructor===wt&&this.id.client!==this.parent.client&&this.parent.clock>=C(n,this.parent.client))return this.parent.client;if(this.origin&&(this.left=Yr(t,n,this.origin),this.origin=this.left.lastId),this.rightOrigin&&(this.right=j(t,this.rightOrigin),this.rightOrigin=this.right.id),this.left&&this.left.constructor===G||this.right&&this.right.constructor===G)this.parent=null;else if(!this.parent)this.left&&this.left.constructor===e?(this.parent=this.left.parent,this.parentSub=this.left.parentSub):this.right&&this.right.constructor===e&&(this.parent=this.right.parent,this.parentSub=this.right.parentSub);else if(this.parent.constructor===wt){let r=$t(n,this.parent);r.constructor===G?this.parent=null:this.parent=r.content.type}return null}integrate(t,n){if(n>0&&(this.id.clock+=n,this.left=Yr(t,t.doc.store,b(this.id.client,this.id.clock-1)),this.origin=this.left.lastId,this.content=this.content.splice(n),this.length-=n),this.parent){if(!this.left&&(!this.right||this.right.left!==null)||this.left&&this.left.right!==this.right){let r=this.left,s;if(r!==null)s=r.right;else if(this.parentSub!==null)for(s=this.parent._map.get(this.parentSub)||null;s!==null&&s.left!==null;)s=s.left;else s=this.parent._start;let i=new Set,o=new Set;for(;s!==null&&s!==this.right;){if(o.add(s),i.add(s),Bt(this.origin,s.origin)){if(s.id.client<this.id.client)r=s,i.clear();else if(Bt(this.rightOrigin,s.rightOrigin))break}else if(s.origin!==null&&o.has($t(t.doc.store,s.origin)))i.has($t(t.doc.store,s.origin))||(r=s,i.clear());else break;s=s.right}this.left=r}if(this.left!==null){let r=this.left.right;this.right=r,this.left.right=this}else{let r;if(this.parentSub!==null)for(r=this.parent._map.get(this.parentSub)||null;r!==null&&r.left!==null;)r=r.left;else r=this.parent._start,this.parent._start=this;this.right=r}this.right!==null?this.right.left=this:this.parentSub!==null&&(this.parent._map.set(this.parentSub,this),this.left!==null&&this.left.delete(t)),this.parentSub===null&&this.countable&&!this.deleted&&(this.parent._length+=this.length),Li(t.doc.store,this),this.content.integrate(t,this),ki(t,this.parent,this.parentSub),(this.parent._item!==null&&this.parent._item.deleted||this.parentSub!==null&&this.right!==null)&&this.delete(t)}else new G(this.id,this.length).integrate(t,0)}get next(){let t=this.right;for(;t!==null&&t.deleted;)t=t.right;return t}get prev(){let t=this.left;for(;t!==null&&t.deleted;)t=t.left;return t}get lastId(){return this.length===1?this.id:b(this.id.client,this.id.clock+this.length-1)}mergeWith(t){if(this.constructor===t.constructor&&Bt(t.origin,this.lastId)&&this.right===t&&Bt(this.rightOrigin,t.rightOrigin)&&this.id.client===t.id.client&&this.id.clock+this.length===t.id.clock&&this.deleted===t.deleted&&this.redone===null&&t.redone===null&&this.content.constructor===t.content.constructor&&this.content.mergeWith(t.content)){let n=this.parent._searchMarker;return n&&n.forEach(r=>{r.p===t&&(r.p=this,!this.deleted&&this.countable&&(r.index-=this.length))}),t.keep&&(this.keep=!0),this.right=t.right,this.right!==null&&(this.right.left=this),this.length+=t.length,!0}return!1}delete(t){if(!this.deleted){let n=this.parent;this.countable&&this.parentSub===null&&(n._length-=this.length),this.markDeleted(),qe(t.deleteSet,this.id.client,this.id.clock,this.length),ki(t,n,this.parentSub),this.content.delete(t)}}gc(t,n){if(!this.deleted)throw L();this.content.gc(t),n?Gl(t,this,new G(this.id,this.length)):this.content=new _e(this.length)}write(t,n){let r=n>0?b(this.id.client,this.id.clock+n-1):this.origin,s=this.rightOrigin,i=this.parentSub,o=this.content.getRef()&31|(r===null?0:128)|(s===null?0:64)|(i===null?0:32);if(t.writeInfo(o),r!==null&&t.writeLeftID(r),s!==null&&t.writeRightID(s),r===null&&s===null){let c=this.parent;if(c._item!==void 0){let l=c._item;if(l===null){let h=ls(c);t.writeParentInfo(!0),t.writeString(h)}else t.writeParentInfo(!1),t.writeLeftID(l.id)}else c.constructor===String?(t.writeParentInfo(!0),t.writeString(c)):c.constructor===wt?(t.writeParentInfo(!1),t.writeLeftID(c)):L();i!==null&&t.writeString(i)}this.content.write(t,n)}},go=(e,t)=>La[t&31](e),La=[()=>{L()},ba,Sa,ya,Ua,ka,_a,Ma,va,xa,()=>{L()}],Ra=10,$=class extends ke{get deleted(){return!0}delete(){}mergeWith(t){return this.constructor!==t.constructor?!1:(this.length+=t.length,!0)}integrate(t,n){L()}write(t,n){t.writeInfo(Ra),w(t.restEncoder,this.length-n)}getMissing(t,n){return null}},mo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:{},wo="__ $YJS$ __";mo[wo]===!0&&console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438");mo[wo]=!0;var Io=Ro(Co());return Bo(qa);})();

'use strict';
/* Althas Map – a shared, syncable campaign map for Obsidian.
 * All markings are stored as one JSON object per line inside a ```althas-map-data block
 * in an ordinary markdown note, so any note sync (Relay, Obsidian Sync, Git, OneDrive) carries them. */
const obsidian = require('obsidian');
const { Plugin, MarkdownRenderChild, Modal, Setting, PluginSettingTab, Notice, TFile } = obsidian;

const DATA_LANG = 'althas-map-data';
const DATA_RE = /```althas-map-data[^\n]*\n([\s\S]*?)\n?```/;
const PALETTE = ['#f38ba8', '#fab387', '#f9e2af', '#a6e3a1', '#94e2d5', '#89b4fa', '#cba6f7', '#f5c2e7', '#ffffff', '#1e1e2e'];
const SHAPES = { token: 'Player character (PC)', npc: 'NPC', foe: 'Enemy', dot: 'Point', town: 'Town / house', city: 'City', castle: 'Castle / fortress', temple: 'Temple', tavern: 'Tavern / inn', ship: 'Ship / port', camp: 'Camp', cave: 'Cave / dungeon', mountain: 'Mountain / pass', forest: 'Forest', battle: 'Battle', danger: 'Danger', treasure: 'Treasure / loot', quest: 'Quest', rumor: 'Rumor / unknown', secret: 'Secret', person: 'Person / NPC', flag: 'Flag / goal' };
// glyphs drawn white inside the pin head, designed in a box of about -8..8
const GLYPHS = {
  dot: { d: 'M-3.5,0a3.5,3.5 0 1 0 7,0a3.5,3.5 0 1 0 -7,0Z' },
  town: { d: 'M-7,0L0,-7L7,0H5V7H1.5V3H-1.5V7H-5V0Z' },
  city: { d: 'M-8,7V-1H-5V-4H-2V7ZM0,7V-7L3,-9L6,-7V7ZM-6.5,1V3H-4.5V1ZM1.5,-4V-2H4.5V-4ZM1.5,1V3H4.5V1Z', evenodd: true },
  castle: { d: 'M-7,7V-3H-7V-7H-4.5V-4.5H-2.5V-7H2.5V-4.5H4.5V-7H7V-3V7H2V3A2,2 0 0 0 -2,3V7Z' },
  temple: { d: 'M-8,-2L0,-8L8,-2ZM-6.5,-1H-4V5H-6.5ZM-1.25,-1H1.25V5H-1.25ZM4,-1H6.5V5H4ZM-8,5.5H8V7.5H-8Z' },
  tavern: { d: 'M-6,-6H3V7H-6ZM3,-3H5.5A2.5,2.5 0 0 1 8,-0.5V1.5A2.5,2.5 0 0 1 5.5,4H3V2H5.5A0.5,0.5 0 0 0 6,1.5V-0.5A0.5,0.5 0 0 0 5.5,-1H3ZM-4,-3.5V4.5H-2.5V-3.5ZM-0.5,-3.5V4.5H1V-3.5Z', evenodd: true },
  ship: { d: 'M-8.5,2H8.5L5.5,7H-5.5ZM-0.8,-8H0.8V2H-0.8ZM1.5,-7L7,0.5H1.5ZM-1.5,-5L-6,0.5H-1.5Z' },
  camp: { d: 'M-8.5,7L0,-7.5L8.5,7ZM0,1L-2.5,7H2.5Z', evenodd: true },
  cave: { d: 'M-8.5,7C-8.5,-6 8.5,-6 8.5,7ZM-3.5,7C-3.5,0.5 3.5,0.5 3.5,7Z', evenodd: true },
  mountain: { d: 'M-8.5,6.5L-3,-2.5L-0.5,1L3.5,-7L8.5,6.5Z' },
  forest: { d: 'M0,-8.5L5.5,-1H2.5L7,5H1V8H-1V5H-7L-2.5,-1H-5.5Z' },
  battle: { d: 'M-7,-7L7,7M7,-7L-7,7M-7.5,3.5L-3.5,7.5M3.5,7.5L7.5,3.5', stroke: true },
  danger: { d: 'M-6.5,-0.5A6.5,6.5 0 1 1 6.5,-0.5V3H3.5V7H-3.5V3H-6.5ZM-4.2,-0.5a1.9,1.9 0 1 0 3.8,0a1.9,1.9 0 1 0 -3.8,0ZM0.4,-0.5a1.9,1.9 0 1 0 3.8,0a1.9,1.9 0 1 0 -3.8,0Z', evenodd: true },
  treasure: { d: 'M-7.5,-1H7.5V7H-7.5ZM-7.5,-2C-7.5,-8 7.5,-8 7.5,-2ZM-1.5,0V3.5H1.5V0Z', evenodd: true },
  quest: { d: 'M0,-8.5L2.4,-2.8L8.5,-2.6L3.8,1.3L5.4,7.3L0,3.9L-5.4,7.3L-3.8,1.3L-8.5,-2.6L-2.4,-2.8Z' },
  rumor: { text: '?' },
  secret: { d: 'M-8.5,0C-5,-6 5,-6 8.5,0C5,6 -5,6 -8.5,0ZM-3,0a3,3 0 1 0 6,0a3,3 0 1 0 -6,0Z', evenodd: true },
  person: { d: 'M-3.2,-4.5a3.2,3.2 0 1 0 6.4,0a3.2,3.2 0 1 0 -6.4,0ZM-6.5,8C-6.5,0.5 6.5,0.5 6.5,8Z' },
  flag: { d: 'M-5,8V-8H-3V8ZM-3,-8H7L4,-4.5L7,-1H-3Z' },
};
const LEGACY_SHAPE = { pin: 'dot', circle: 'dot', square: 'dot', diamond: 'dot', triangle: 'dot', star: 'quest', cross: 'battle' };
function drawMarker(parent, shape, color, r) {
  const key = GLYPHS[shape] ? shape : (LEGACY_SHAPE[shape] || 'dot');
  const gl = GLYPHS[key];
  const R = r * 1.25; // head radius
  el('path', { d: `M0,0C${-R * 0.45},${-R * 0.75} ${-R},${-R * 1.15} ${-R},${-R * 1.85}A${R},${R} 0 1 1 ${R},${-R * 1.85}C${R},${-R * 1.15} ${R * 0.45},${-R * 0.75} 0,0Z`, fill: color, stroke: '#1e1e2e', 'stroke-width': 1.5 }, parent);
  const g = el('g', { transform: `translate(0,${-R * 1.85}) scale(${(R * 0.78) / 9})` }, parent);
  if (gl.text) { const tx = el('text', { x: 0, y: 1, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': 17, 'font-weight': 800, fill: '#1e1e2e' }, g); tx.textContent = gl.text; }
  else if (gl.stroke) el('path', { d: gl.d, fill: 'none', stroke: '#1e1e2e', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
  else el('path', { d: gl.d, fill: '#1e1e2e', 'fill-rule': gl.evenodd ? 'evenodd' : 'nonzero' }, g);
  return -R * 1.85; // y of the head centre
}
const DASHES = { solid: { label: 'Solid', arr: '' }, dashed: { label: 'Dashed', arr: '12 7' }, dotted: { label: 'Dotted', arr: '1 7' }, dashdot: { label: 'Dash-dot', arr: '12 6 2 6' } };
const DEFAULT_LAYERS = [
  { id: 'L-permanent', name: 'Permanent', order: 0 },
  { id: 'L-temporary', name: 'Temporary', order: 1 },
  { id: 'L-characters', name: 'Characters', order: 2 },
];
const MONTHS = ['Deepfrost', 'Thawing', 'Seedwake', 'Bloomtide', 'Greenreach', 'Highsun', 'Emberrise', 'Harvest', 'Leafturn', 'Mistfall', 'Duskwind', 'Longnight'];
const TOOLS = [
  ['select', '@hand', 'Select / move / pan (V)'],
  ['marker', '@map-pin', 'Marker (M)'],
  ['text', '@type', 'Text label (T)'],
  ['free', '@pencil', 'Freehand (F)'],
  ['line', '@slash', 'Line (L)'],
  ['arrow', '@move-up-right', 'Arrow (A)'],
  ['rect', '@square', 'Rectangle (R)'],
  ['ellipse', '@circle', 'Ellipse (E)'],
  ['area', '@pentagon', 'Area – click points, double-click to finish (P)'],
  ['measure', '@ruler', 'Measure distance – click points, double-click to stop (D)'],
  ['reveal', '@cloud-fog', 'Clear the fog – drag over the map · with Alt: bring the fog back (G)'],
  ['erase', '@eraser', 'Eraser – click or drag over markings to delete them (X)'],
];
const TOOL_KEYS = { v: 'select', m: 'marker', t: 'text', f: 'free', l: 'line', a: 'arrow', r: 'rect', e: 'ellipse', p: 'area', d: 'measure', x: 'erase', g: 'reveal' };
const SVGNS = 'http://www.w3.org/2000/svg';

/* ---------------- data helpers ---------------- */
const uid = (p) => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const nowIso = () => new Date().toISOString();

function parseData(text) {
  const out = { meta: { t: 'meta' }, layers: new Map(), items: new Map() };
  const m = (text || '').match(DATA_RE);
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const s = line.trim();
    if (!s || s[0] !== '{') continue;
    let o;
    try { o = JSON.parse(s); } catch (e) { continue; }
    if (o.t === 'meta') Object.assign(out.meta, o);
    else if (o.t === 'layer' && o.id) out.layers.set(o.id, o);
    else if (o.t === 'item' && o.id) {
      const prev = out.items.get(o.id);
      if (!prev || (o.updated || '') >= (prev.updated || '')) out.items.set(o.id, o);
    }
  }
  return out;
}
function ensureDefaults(d) {
  if (d.layers.size === 0) DEFAULT_LAYERS.forEach((l) => d.layers.set(l.id, Object.assign({ t: 'layer' }, l)));
}
function serialize(d) {
  const lines = [JSON.stringify(d.meta)];
  [...d.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)).forEach((l) => lines.push(JSON.stringify(l)));
  [...d.items.values()]
    .sort((a, b) => (a.created || '').localeCompare(b.created || '') || a.id.localeCompare(b.id))
    .forEach((i) => lines.push(JSON.stringify(i)));
  return lines.join('\n');
}
function writeBlock(text, body) {
  const block = '```' + DATA_LANG + '\n' + body + '\n```';
  if (DATA_RE.test(text)) return text.replace(DATA_RE, () => block);
  return (text || '').replace(/\s*$/, '') + '\n\n' + block + '\n';
}
const DATA_TEMPLATE = (body) => `---
type: map-data
tags:
  - map
---
# Map data
> Managed by the **Althas Map** plugin – change things on the map, not in this note.

\`\`\`${DATA_LANG}
${body}
\`\`\`
`;

function fmtDate(s) {
  const m = String(s || '').trim().match(/^(-?\d+)-(\d+)-(\d+)/);
  if (!m) return s || '';
  const mo = MONTHS[Number(m[2]) - 1];
  return mo ? `${Number(m[3])} ${mo}, ${m[1]} AA` : s;
}
function dayIdx(s) { const m = String(s || '').trim().match(/^(-?\d+)-(\d+)-(\d+)/); return m ? Number(m[1]) * 360 + (Number(m[2]) - 1) * 30 + (Number(m[3]) - 1) : null; }
function idxToDate(i) { const y = Math.floor(i / 360), r = i - y * 360; return `${y}-${String(Math.floor(r / 30) + 1).padStart(2, '0')}-${String((r % 30) + 1).padStart(2, '0')}`; }
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const pathLen = (pts) => pts.reduce((s, p, i) => (i ? s + dist(pts[i - 1], p) : 0), 0);
function polyArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
  return Math.abs(a) / 2;
}
function bbox(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}
function el(tag, attrs, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs || {}) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function initials(name) {
  const w = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!w.length) return '?';
  return (w.length === 1 ? w[0].slice(0, 2) : w[0][0] + w[w.length - 1][0]).toUpperCase();
}
const TOKENS = { token: 'pc', npc: 'npc', foe: 'foe' };
// character icons for tokens, drawn in a box of about -8..8; `holes` are painted in the token colour
const CHAR_ICONS = {
  initials: { label: 'Initials' },
  fairy: { label: 'Faerie', d: 'M-1.6,-5.6a1.7,1.7 0 1 0 3.4,0a1.7,1.7 0 1 0 -3.4,0ZM-1.3,-3.4H1.5L2.7,4.6H-2.5ZM-0.9,-2.2C-3.6,-7.6 -8.6,-6.6 -7.8,-2.8C-7.2,-0.2 -3.2,-0.2 -0.9,-1.2ZM1.1,-2.2C3.8,-7.6 8.8,-6.6 8,-2.8C7.4,-0.2 3.4,-0.2 1.1,-1.2ZM-1,0.2C-3.8,1 -6.8,3.8 -4.9,5.4C-3.4,6.6 -1.5,3.4 -1,1.4ZM1.2,0.2C4,1 7,3.8 5.1,5.4C3.6,6.6 1.7,3.4 1.2,1.4Z', holes: 'M-6.5,-6.8l0.5,1.1l1.1,0.5l-1.1,0.5l-0.5,1.1l-0.5,-1.1l-1.1,-0.5l1.1,-0.5Z' },
  frog: { label: 'Ribbet / frog', d: 'M-7.2,3C-7.2,-1 -4,-2.6 0,-2.6C4,-2.6 7.2,-1 7.2,3C7.2,5.6 4,6.8 0,6.8C-4,6.8 -7.2,5.6 -7.2,3ZM-6.3,-3a2.7,2.7 0 1 0 5.4,0a2.7,2.7 0 1 0 -5.4,0ZM0.9,-3a2.7,2.7 0 1 0 5.4,0a2.7,2.7 0 1 0 -5.4,0Z', holes: 'M-4.6,-3.2a1.1,1.1 0 1 0 2.2,0a1.1,1.1 0 1 0 -2.2,0ZM2.4,-3.2a1.1,1.1 0 1 0 2.2,0a1.1,1.1 0 1 0 -2.2,0ZM-3.4,2.4Q0,4.8 3.4,2.4Q0,3.9 -3.4,2.4Z' },
  ember: { label: 'Emberkin', d: 'M0,-8.8C2.2,-6.2 4.8,-4.6 4.8,-1.4C4.8,1.1 3,2.6 0,2.6C-3,2.6 -4.8,1.1 -4.8,-1.4C-4.8,-3.6 -3.2,-4.8 -2.6,-6.8C-1.6,-5.2 -1,-4.6 0,-4.6C0,-6.1 -0.6,-7.2 0,-8.8ZM-6.8,8.2C-6.8,4.6 -3.6,3.5 0,3.5C3.6,3.5 6.8,4.6 6.8,8.2Z', holes: 'M-2.4,-0.9a0.95,0.95 0 1 0 1.9,0a0.95,0.95 0 1 0 -1.9,0ZM0.5,-0.9a0.95,0.95 0 1 0 1.9,0a0.95,0.95 0 1 0 -1.9,0Z' },
};
const ANCESTRY_ICON = [[/fae|fairy|faerie|\bfee\b/i, 'fairy'], [/ribbet|frog|frosch/i, 'frog'], [/ember|infernis|drakona|fire|flamm/i, 'ember']];
function iconForAncestry(a) { for (const [re, k] of ANCESTRY_ICON) if (re.test(String(a || ''))) return k; return null; }
function tokenShape(variant, r) {
  if (variant === 'npc') { const k = r * 0.88; return `M${-k + 4},${-k}H${k - 4}Q${k},${-k} ${k},${-k + 4}V${k - 4}Q${k},${k} ${k - 4},${k}H${-k + 4}Q${-k},${k} ${-k},${k - 4}V${-k + 4}Q${-k},${-k} ${-k + 4},${-k}Z`; }
  if (variant === 'foe') { let d = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + (r * 1.08 * Math.cos(a)).toFixed(2) + ',' + (r * 1.08 * Math.sin(a)).toFixed(2); } return d + 'Z'; }
  return `M${-r},0A${r},${r} 0 1 0 ${r},0A${r},${r} 0 1 0 ${-r},0Z`;
}
// character tokens: PC = circle with a white ring, NPC = rounded square, enemy = hexagon with a red ring.
// Shows initials, or a portrait image clipped to the shape.
function drawToken(parent, color, r, name, imgHref, clipId, variant, icon) {
  variant = variant || 'pc';
  const outer = tokenShape(variant, r + 2.5), inner = tokenShape(variant, r), pic = tokenShape(variant, r - 2.5);
  el('path', { d: outer, fill: '#1e1e2e' }, parent);
  el('path', { d: inner, fill: color }, parent);
  if (imgHref && clipId) {
    const defs = el('defs', {}, parent);
    const cp = el('clipPath', { id: clipId }, defs); el('path', { d: pic }, cp);
    el('image', { href: imgHref, x: -(r - 2.5), y: -(r - 2.5), width: 2 * (r - 2.5), height: 2 * (r - 2.5), preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${clipId})` }, parent);
  } else if (icon && CHAR_ICONS[icon] && CHAR_ICONS[icon].d) {
    const ic = CHAR_ICONS[icon], g = el('g', { transform: `scale(${(r * 0.8) / 8.5})` }, parent);
    el('path', { d: ic.d, fill: isDark(color) ? '#ffffff' : '#1e1e2e' }, g);
    if (ic.holes) el('path', { d: ic.holes, fill: color }, g);
  } else {
    const tx = el('text', { x: 0, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'am-token-txt', fill: isDark(color) ? '#ffffff' : '#1e1e2e', 'font-size': r * (variant === 'pc' ? 0.95 : 0.85) }, parent);
    tx.textContent = initials(name);
  }
  const ring = { pc: { stroke: '#ffffff', w: 2.2 }, npc: { stroke: '#cdd6f4', w: 1.4, dash: '3 2' }, foe: { stroke: '#f38ba8', w: 2.4 } }[variant];
  el('path', { d: inner, fill: 'none', stroke: ring.stroke, 'stroke-width': ring.w, 'stroke-dasharray': ring.dash, 'stroke-opacity': 0.95 }, parent);
}
function isDark(c) { const m = /^#([0-9a-f]{6})$/i.exec(c || ''); if (!m) return false; const n = parseInt(m[1], 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 110; }
function setIco(el, name) {
  let i = el.querySelector(':scope > .am-ico');
  if (!i) { i = document.createElement('span'); i.className = 'am-ico'; el.prepend(i); }
  i.innerHTML = '';
  if (obsidian.setIcon) obsidian.setIcon(i, name); else i.textContent = name;
  return i;
}
function h(tag, cls, parent, text) {
  const e = document.createElement(tag);
  if (tag === 'input') e.type = 'text'; // without it the theme leaves the field unstyled
  if (cls) e.className = cls;
  if (text !== undefined) {
    const m = typeof text === 'string' && text.match(/^@([a-z0-9-]+)(?:\s([\s\S]*))?$/);
    if (m) { setIco(e, m[1]); if (m[2]) { const s = document.createElement('span'); s.className = 'am-ico-label'; s.textContent = m[2]; e.appendChild(s); } }
    else e.textContent = text;
  }
  if (parent) parent.appendChild(e);
  return e;
}
function markerPath(shape, r) {
  switch (shape) {
    case 'square': return `M${-r},${-r}H${r}V${r}H${-r}Z`;
    case 'diamond': return `M0,${-r * 1.25}L${r * 1.1},0L0,${r * 1.25}L${-r * 1.1},0Z`;
    case 'triangle': return `M0,${-r * 1.2}L${r * 1.15},${r * 0.85}H${-r * 1.15}Z`;
    case 'star': {
      let d = '';
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * 0.5 : r * 1.25, a = -Math.PI / 2 + (i * Math.PI) / 5;
        d += (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(2) + ',' + (rr * Math.sin(a)).toFixed(2);
      }
      return d + 'Z';
    }
    case 'cross': { const w = r * 0.42; return `M${-w},${-r}H${w}V${-w}H${r}V${w}H${w}V${r}H${-w}V${w}H${-r}V${-w}H${-w}Z`; }
    case 'flag': return `M${-r * 0.7},${r * 1.4}V${-r * 1.3}L${r * 1.2},${-r * 0.75}L${-r * 0.55},${-r * 0.15}V${r * 1.4}Z`;
    case 'pin': return `M0,0C${-r * 0.4},${-r * 0.9} ${-r * 1.05},${-r * 1.2} ${-r * 1.05},${-r * 1.9}A${r * 1.05},${r * 1.05} 0 1 1 ${r * 1.05},${-r * 1.9}C${r * 1.05},${-r * 1.2} ${r * 0.4},${-r * 0.9} 0,0Z`;
    default: return `M${-r},0A${r},${r} 0 1 0 ${r},0A${r},${r} 0 1 0 ${-r},0Z`;
  }
}

const WIDTHS = [2, 3, 5, 8];
function previewSvg(kind, value) {
  const s = document.createElementNS(SVGNS, 'svg');
  s.setAttribute('class', 'am-prev');
  if (kind === 'charicon') {
    s.setAttribute('viewBox', '-15 -15 30 30'); s.setAttribute('width', 22); s.setAttribute('height', 22);
    drawToken(s, 'currentColor', 12, 'Ab', null, null, 'pc', value);
  } else if (kind === 'shape' && TOKENS[value]) {
    s.setAttribute('viewBox', '-15 -15 30 30'); s.setAttribute('width', 20); s.setAttribute('height', 20);
    drawToken(s, 'currentColor', 11, { token: 'PC', npc: 'N', foe: '!' }[value], null, null, TOKENS[value]);
  } else if (kind === 'shape') {
    s.setAttribute('viewBox', '-12.5 -32 25 33'); s.setAttribute('width', 17); s.setAttribute('height', 22);
    drawMarker(s, value, 'currentColor', 9);
  } else {
    s.setAttribute('viewBox', '0 0 36 14'); s.setAttribute('width', 36); s.setAttribute('height', 14);
    const w = kind === 'width' ? Number(value) * 0.8 : 2.4;
    const arr = kind === 'dash' ? DASHES[value].arr.split(' ').filter(Boolean).map((n) => Number(n) * 0.55).join(' ') : '';
    el('line', { x1: 3, y1: 7, x2: 33, y2: 7, stroke: 'currentColor', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': arr || undefined }, s);
  }
  return s;
}
function picker(parent, kind, values, titles, onPick) {
  const wrap = h('div', 'am-picker', parent);
  const btns = {};
  values.forEach((v, i) => {
    const b = h('button', 'am-btn am-pick', wrap); b.appendChild(previewSvg(kind, v)); b.title = titles[i];
    b.onclick = (e) => { e.preventDefault(); onPick(v); };
    btns[v] = b;
  });
  return { el: wrap, set(v) { for (const k in btns) btns[k].classList.toggle('is-active', String(k) === String(v)); } };
}
// compact version: one button showing the current choice, click opens a grid
function dropPicker(parent, kind, values, titles, onPick) {
  const wrap = h('div', 'am-drop', parent);
  const cur = h('button', 'am-btn am-pick am-drop-cur', wrap); cur.title = 'Marker symbol';
  const grid = h('div', 'am-drop-grid', wrap);
  const inner = picker(grid, kind, values, titles, (v) => { grid.classList.remove('is-open'); onPick(v); });
  cur.onclick = (e) => { e.preventDefault(); grid.classList.toggle('is-open'); };
  return { el: wrap, set(v) { inner.set(v); cur.innerHTML = ''; cur.appendChild(previewSvg(kind, v)); const n = h('span', 'am-drop-name', cur, titles[values.indexOf(v)] || ''); cur.title = 'Marker symbol: ' + n.textContent; } };
}

/* ---------------- modals ---------------- */
class PromptModal extends Modal {
  constructor(app, title, value, placeholder, onSubmit) { super(app); this.t = title; this.v = value || ''; this.ph = placeholder || ''; this.cb = onSubmit; }
  onOpen() {
    this.titleEl.setText(this.t);
    const input = h('input', 'am-modal-input', this.contentEl);
    input.type = 'text'; input.value = this.v; input.placeholder = this.ph;
    const row = h('div', 'am-modal-buttons', this.contentEl);
    const ok = h('button', 'mod-cta', row, 'OK');
    const cancel = h('button', '', row, 'Cancel');
    const done = (val) => { this.close(); this.cb(val); };
    ok.onclick = () => done(input.value);
    cancel.onclick = () => this.close();
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done(input.value); } });
    setTimeout(() => input.focus(), 10);
  }
  onClose() { this.contentEl.empty ? this.contentEl.empty() : (this.contentEl.innerHTML = ''); }
}
class ConfirmModal extends Modal {
  constructor(app, title, text, okText, onOk) { super(app); this.t = title; this.x = text; this.o = okText; this.cb = onOk; }
  onOpen() {
    this.titleEl.setText(this.t);
    h('p', '', this.contentEl, this.x);
    const row = h('div', 'am-modal-buttons', this.contentEl);
    const ok = h('button', 'mod-warning', row, this.o);
    const cancel = h('button', '', row, 'Cancel');
    ok.onclick = () => { this.close(); this.cb(); };
    cancel.onclick = () => this.close();
  }
  onClose() { this.contentEl.empty ? this.contentEl.empty() : (this.contentEl.innerHTML = ''); }
}
const ask = (app, title, value, ph) => new Promise((res) => new PromptModal(app, title, value, ph, res).open());
const confirm = (app, title, text, okText) => new Promise((res) => {
  let done = false;
  const m = new ConfirmModal(app, title, text, okText, () => { done = true; res(true); });
  const oc = m.onClose.bind(m); m.onClose = () => { oc(); setTimeout(() => { if (!done) res(false); }, 0); };
  m.open();
});

/* ---------------- storage ---------------- */
class MapStore {
  constructor(app, file) { this.app = app; this.file = file; }
  async load() { const d = parseData(await this.app.vault.read(this.file)); ensureDefaults(d); return d; }
  async mutate(fn) {
    let result;
    await this.app.vault.process(this.file, (text) => {
      const d = parseData(text); ensureDefaults(d);
      result = fn(d);
      return writeBlock(text, serialize(d));
    });
    if (this.onChange) try { this.onChange(); } catch (e) { console.error(e); }
    return result;
  }
}

/* ---------------- the map view ---------------- */
class MapView extends MarkdownRenderChild {
  constructor(plugin, containerEl, cfg, sourcePath) {
    super(containerEl);
    this.plugin = plugin; this.app = plugin.app; this.cfg = cfg; this.sourcePath = sourcePath;
    this.view = { s: 1, tx: 0, ty: 0 };
    this.tool = 'select';
    this.style = Object.assign({ color: '#f38ba8', shape: 'dot', dash: 'solid', width: 3, fill: true }, plugin.settings.lastStyle || {});
    this.data = { meta: { t: 'meta' }, layers: new Map(), items: new Map() };
    this.selected = null; this.draft = null; this.measure = null; this.drag = null;
    this.showLabels = plugin.settings.showLabels !== false;
    this.authorFilter = '';
    this.sidePanel = null; // 'item' | 'multi' | 'layers' | null
    this.multi = new Set(); this.eraseLayerOnly = true; this.erasing = null;
    this.timeOn = false; this.timeVal = null; this.showUndated = true; this.showRoutes = plugin.settings.showRoutes !== false;
  }

  onload() { this.init().catch((e) => { console.error(e); this.containerEl.setText ? this.containerEl.setText('Althas Map: ' + e.message) : (this.containerEl.textContent = 'Althas Map: ' + e.message); }); }

  async init() {
    const mc = this.app.metadataCache;
    const imgName = this.cfg.image || 'Althas Map.png';
    this.imageFile = mc.getFirstLinkpathDest(imgName, this.sourcePath);
    if (!this.imageFile) throw new Error(`image "${imgName}" not found in the vault`);
    const dataName = this.cfg.data;
    // default: keep the map data inside this very note (an althas-map-data block at the bottom)
    let df = dataName ? (mc.getFirstLinkpathDest(dataName, this.sourcePath) || mc.getFirstLinkpathDest(dataName + '.md', this.sourcePath)) : this.app.vault.getAbstractFileByPath(this.sourcePath);
    if (!df && dataName) {
      const folder = this.sourcePath.includes('/') ? this.sourcePath.slice(0, this.sourcePath.lastIndexOf('/')) : '';
      const d = { meta: { t: 'meta' }, layers: new Map(), items: new Map() }; ensureDefaults(d);
      df = await this.app.vault.create((folder ? folder + '/' : '') + dataName + '.md', DATA_TEMPLATE(serialize(d)));
    }
    this.dataFile = df;
    this.store = new MapStore(this.app, df);
    this.store.onChange = () => this.scheduleWiki();
    this.hiddenKey = 'althas-map-hidden:' + df.path;
    try { this.hidden = new Set(JSON.parse(localStorage.getItem(this.hiddenKey) || '[]')); } catch (e) { this.hidden = new Set(); }

    this.buildDom();
    await this.loadImage();
    await this.reload();
    if (this._gone) return;
    this.fit(); this.takeOver();
    this.registerEvent(this.app.vault.on('modify', (f) => {
      if (f.path !== this.dataFile.path) return;
      clearTimeout(this._reloadT);
      this._reloadT = setTimeout(() => (this.drag || this.draft || this.erasing || this.reveal || this.pinch) ? (this._pendingReload = true) : this.reload(), 120);
    }));
    this._ro = new ResizeObserver(() => { if (!this._fitted) { this.fit(); this.takeOver(); } else if (this._fitted === JSON.stringify(this.view)) this.fit(); else this.render(); }); // nobody has moved the map yet: keep it centred
    this._ro.observe(this.canvas);
  }
  onunload() {
    this._gone = true; if (this._ro) this._ro.disconnect(); if (!this.root) return;
    // Obsidian may redraw the note underneath: the new map takes over zoom, tool and fullscreen
    const full = this.root.classList.contains('am-full');
    if (full || this.root.offsetWidth) this.plugin._mapHand = { path: this.sourcePath, t: Date.now(), view: this.view, w: this.canvas.clientWidth, full, tool: this.tool, selected: this.selected, side: this.sidePanel };
    this.root.remove(); if (this._wikiT) clearTimeout(this._wikiT);
  }
  takeOver() {
    const k = this.plugin._mapHand; if (!k || k.path !== this.sourcePath || Date.now() - k.t > 2500 || !this.root.offsetWidth) return; this.plugin._mapHand = null;
    if (k.full) this.toggleFull(true);
    this.tool = k.tool; if (k.selected && this.data.items.has(k.selected)) { this.selected = k.selected; this.sidePanel = k.side; }
    if (Math.abs(this.canvas.clientWidth - k.w) < 3) this.view = k.view;
    this.refreshToolbar(); this.render(); this.renderSide();
  }

  loadImage() {
    return new Promise((res, rej) => {
      this.imgSrc = this.app.vault.getResourcePath(this.imageFile);
      const im = new Image();
      im.onload = () => { this.iw = im.naturalWidth; this.ih = im.naturalHeight; if (this._fitHeight) this._fitHeight(); res(); };
      im.onerror = () => rej(new Error('could not load map image'));
      im.src = this.imgSrc;
    });
  }

  async reload() {
    this._pendingReload = false;
    this.data = await this.store.load();
    if (!this.activeLayer || !this.data.layers.has(this.activeLayer)) this.activeLayer = this.plugin.settings.activeLayer && this.data.layers.has(this.plugin.settings.activeLayer) ? this.plugin.settings.activeLayer : [...this.data.layers.keys()][0];
    if (this.selected && !this.data.items.has(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; }
    for (const id of [...this.multi]) if (!this.data.items.has(id)) this.multi.delete(id);
    if (this.sidePanel === 'multi' && this.multi.size === 0) this.sidePanel = null;
    this.refreshToolbar();
    if (this.timeOn) this.buildTimebar();
    this.render();
    // don't rebuild the panel while someone is typing in it (our own saves trigger a reload too)
    if (!(this.side && this.side.contains(document.activeElement))) this.renderSide();
  }

  /* ---------- DOM ---------- */
  buildDom() {
    const host = this.containerEl;
    host.empty ? host.empty() : (host.innerHTML = '');
    host.classList.add('am-host');
    const root = h('div', 'am-root', host);
    root.tabIndex = 0;
    ['mousedown', 'click', 'dblclick', 'pointerdown', 'touchstart', 'contextmenu'].forEach((ev) => root.addEventListener(ev, (e) => e.stopPropagation()));
    const auto = !this.cfg.height || this.cfg.height === 'auto';
    root.style.setProperty('--am-height', auto ? '640px' : this.cfg.height);
    if (auto && window.ResizeObserver) {
      // map height follows the page: as tall as the image needs at this width, but never taller than the window
      const fit = () => {
        const w = root.clientWidth; if (!w || root.classList.contains('am-full')) return;
        const ratio = this.iw && this.ih ? this.ih / this.iw : 0.78;
        const win = root.ownerDocument.defaultView || window, sc = root.closest('.markdown-preview-view, .cm-scroller'), box = root.getBoundingClientRect();
        // near the top of a page the whole map fits into the window without scrolling
        const top = sc ? box.top + sc.scrollTop : win.innerHeight, bar = this.tb0 ? this.tb0.offsetHeight : 54, room = win.innerHeight - top - bar - 44;
        const hgt = Math.round(Math.max(320, Math.min(w * ratio + 10, room >= 360 ? room : win.innerHeight * 0.8)));
        root.style.setProperty('--am-height', hgt + 'px');
      };
      const ro = new ResizeObserver(() => fit()); ro.observe(root); this._fitHeight = fit; for (const ms of [250, 900]) setTimeout(() => { if (root.isConnected) { const z = root.closest('.markdown-preview-sizer, .cm-sizer'); if (z) ro.observe(z); fit(); } }, ms);
      this.register && this.register(() => ro.disconnect());
    }
    this.root = root;

    const tb = this.tb0 = h('div', 'am-toolbar', root);
    const g1 = h('div', 'am-group', tb);
    this.toolBtns = {};
    for (const [id, icon, tip] of TOOLS) {
      const b = h('button', 'am-btn am-tool', g1, icon);
      b.title = tip; b.dataset.tool = id;
      b.onclick = () => this.setTool(id);
      this.toolBtns[id] = b;
    }
    const g2 = h('div', 'am-group', tb);
    this.swatches = [];
    for (const c of PALETTE) {
      const s = h('button', 'am-swatch', g2); s.style.background = c; s.title = c; s.dataset.color = c;
      s.onclick = () => this.setStyle({ color: c }); this.swatches.push(s);
    }
    this.colorInput = h('input', 'am-color', g2); this.colorInput.type = 'color'; this.colorInput.title = 'Custom colour';
    this.colorInput.oninput = () => this.setStyle({ color: this.colorInput.value });
    const g3 = this.opts = h('div', 'am-group am-opts');
    this.shapeSel = dropPicker(g3, 'shape', Object.keys(SHAPES), Object.values(SHAPES), (v) => this.setStyle({ shape: v }));
    this.dashSel = picker(g3, 'dash', Object.keys(DASHES), Object.values(DASHES).map((d) => d.label), (v) => this.setStyle({ dash: v }));
    this.widthSel = picker(g3, 'width', WIDTHS, ['Thin', 'Normal', 'Thick', 'Heavy'], (v) => this.setStyle({ width: Number(v) }));
    this.fillChk = h('label', 'am-check', g3); const fc = h('input', '', this.fillChk); fc.type = 'checkbox'; h('span', '', this.fillChk, 'Fill');
    fc.onchange = () => this.setStyle({ fill: fc.checked }); this.fillInput = fc;
    this.eraseChk = h('label', 'am-check', g3); const ec = h('input', '', this.eraseChk); ec.type = 'checkbox'; ec.checked = true; h('span', '', this.eraseChk, 'Only active layer');
    this.eraseChk.title = 'Eraser only removes markings on the layer selected on the right';
    ec.onchange = () => { this.eraseLayerOnly = ec.checked; };
    const g4 = h('div', 'am-group', tb);
    h('span', 'am-lbl', g4, 'Layer');
    this.layerSel = h('select', 'am-select', g4);
    this.layerSel.title = 'New markings go on this layer';
    this.layerSel.onchange = () => { this.activeLayer = this.layerSel.value; this.plugin.settings.activeLayer = this.activeLayer; this.plugin.saveSettings(); };
    const g5 = h('div', 'am-group am-right', tb);
    const btn = (icon, tip, fn) => { const b = h('button', 'am-btn', g5, icon); b.title = tip; b.onclick = fn; return b; };
    this.fogBtn = btn('@cloud', 'Fog over places you have not been to (only for you)', () => { this.plugin.settings.fog = this.plugin.settings.fog === false; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.routesBtn = btn('@route', 'Show character routes', () => { this.showRoutes = !this.showRoutes; this.plugin.settings.showRoutes = this.showRoutes; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.timeBtn = btn('@history', 'Time travel – show the map at an in-game date', () => { this.timeOn = !this.timeOn; this.buildTimebar(); this.refreshToolbar(); this.render(); });
    this.labelsBtn = btn('@tag', 'Show / hide labels', () => { this.showLabels = !this.showLabels; this.plugin.settings.showLabels = this.showLabels; this.plugin.saveSettings(); this.refreshToolbar(); this.render(); });
    this.layersBtn = btn('@layers', 'Layers & filters', () => { this.sidePanel = this.sidePanel === 'layers' ? (this.selected ? 'item' : null) : 'layers'; this.renderSide(); });
    btn('⤢', 'Fit map', () => this.fit());
    this.fullBtn = btn('@maximize', 'Fullscreen (Esc to leave)', () => this.toggleFull());

    const body = h('div', 'am-body', root);
    this.canvas = h('div', 'am-canvas', body);
    this.svg = el('svg', { class: 'am-svg' }, this.canvas);
    this.imgEl = el('image', { preserveAspectRatio: 'none' }, this.svg);
    this.fogEl = el('image', { preserveAspectRatio: 'none', class: 'am-fog' }, this.svg);
    this.gItems = el('g', {}, this.svg);
    this.gDraft = el('g', {}, this.svg);
    this.status = h('div', 'am-status', this.canvas);
    this.timebar = h('div', 'am-timebar', this.canvas); this.timebar.style.display = 'none';
    this.tip = h('div', 'am-tip', this.canvas);
    this.canvas.appendChild(this.opts);
    this.side = h('div', 'am-side', this.canvas); // floating card that travels with the map

    this.svg.addEventListener('pointerdown', (e) => this.onDown(e));
    this.svg.addEventListener('pointermove', (e) => this.onMove(e));
    this.svg.addEventListener('pointerup', (e) => this.onUp(e));
    this.svg.addEventListener('pointercancel', (e) => this.onUp(e));
    this.svg.addEventListener('dblclick', (e) => this.onDbl(e));
    this.svg.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
    this.svg.addEventListener('pointerleave', () => { this.tip.style.display = 'none'; });
    root.addEventListener('keydown', (e) => this.onKey(e));
  }
  toggleFull(force) {
    const on = force !== undefined ? force : !this.root.classList.contains('am-full');
    if (on === this.root.classList.contains('am-full')) return;
    const host = this.containerEl;
    if (on) {
      // the block keeps its height, so the note underneath doesn't move; the map itself goes to <body>, where nothing can clip it
      const sc = this.root.closest('.markdown-preview-view, .cm-scroller'); this._back = sc && { el: sc, top: sc.scrollTop };
      host.style.minHeight = host.offsetHeight + 'px';
      this.root.classList.add('am-full'); document.body.appendChild(this.root);
    } else {
      this.root.classList.remove('am-full'); host.appendChild(this.root); host.style.minHeight = '';
      if (this._fitHeight) this._fitHeight();
      const k = this._back; this._back = null; if (k && k.el.isConnected) k.el.scrollTop = k.top;
    }
    this.fullBtn.classList.toggle('is-active', on);
    this.root.focus({ preventScroll: true });
    this.fit();
    setTimeout(() => this.fit(), 50);
  }
  select(parent, opts, title, onChange) {
    const s = h('select', 'am-select', parent); s.title = title;
    for (const k in opts) { const o = h('option', '', s, opts[k]); o.value = k; }
    s.onchange = () => onChange(s.value);
    return s;
  }
  refreshToolbar() {
    for (const id in this.toolBtns) this.toolBtns[id].classList.toggle('is-active', id === this.tool);
    this.swatches.forEach((s) => s.classList.toggle('is-active', s.dataset.color === this.style.color));
    this.colorInput.value = /^#[0-9a-f]{6}$/i.test(this.style.color) ? this.style.color : '#ffffff';
    this.shapeSel.set(this.style.shape); this.dashSel.set(this.style.dash); this.widthSel.set(this.style.width);
    this.root.style.setProperty('--am-cur', this.style.color);
    this.fillInput.checked = !!this.style.fill;
    const t = this.tool;
    this.shapeSel.el.style.display = t === 'marker' ? '' : 'none';
    this.dashSel.el.style.display = this.widthSel.el.style.display = ['free', 'line', 'arrow', 'rect', 'ellipse', 'area'].includes(t) ? '' : 'none';
    this.fillChk.style.display = ['rect', 'ellipse', 'area'].includes(t) ? '' : 'none';
    this.eraseChk.style.display = t === 'erase' ? '' : 'none';
    this.opts.style.display = ['marker', 'free', 'line', 'arrow', 'rect', 'ellipse', 'area', 'erase'].includes(t) ? '' : 'none';
    this.labelsBtn.classList.toggle('is-active', this.showLabels);
    if (this.fogBtn) this.fogBtn.classList.toggle('is-active', this.plugin.settings.fog !== false);
    if (this.routesBtn) { this.routesBtn.classList.toggle('is-active', this.showRoutes); this.timeBtn.classList.toggle('is-active', this.timeOn); }
    this.layersBtn.classList.toggle('is-active', this.sidePanel === 'layers');
    const cur = this.layerSel.value;
    this.layerSel.innerHTML = '';
    for (const l of this.sortedLayers()) { const o = h('option', '', this.layerSel, l.name); o.value = l.id; }
    this.layerSel.value = this.activeLayer || cur;
    this.svg.dataset.tool = t;
  }
  sortedLayers() { return [...this.data.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)); }
  setTool(t) {
    if (t !== 'select' && (this.sidePanel === 'item' || this.sidePanel === 'multi')) { this.selected = null; this.clearMulti(); this.sidePanel = null; this.renderSide(); }
    this.tool = t; this.draft = null;
    if (t !== 'measure') this.measure = null;
    this.refreshToolbar(); this.render();
    this.root.focus({ preventScroll: true });
  }
  setStyle(patch) {
    Object.assign(this.style, patch);
    this.plugin.settings.lastStyle = Object.assign({}, this.style); this.plugin.saveSettings();
    this.refreshToolbar();
    if (this.selected && this.sidePanel === 'item' && this.tool === 'select') {
      const it = this.data.items.get(this.selected);
      if (it) this.updateItem(it.id, { style: Object.assign({}, it.style, patch) });
    }
  }

  /* ---------- coordinates ---------- */
  rect() { return this.canvas.getBoundingClientRect(); }
  toImg(e) { const r = this.rect(); return [((e.clientX - r.left) - this.view.tx) / this.view.s, ((e.clientY - r.top) - this.view.ty) / this.view.s]; }
  toScr(p) { return [p[0] * this.view.s + this.view.tx, p[1] * this.view.s + this.view.ty]; }
  fit() {
    const r = this.rect(); if (!this.iw || !r.width) return;
    const s = Math.min(r.width / this.iw, r.height / this.ih);
    this.view = { s, tx: (r.width - this.iw * s) / 2, ty: (r.height - this.ih * s) / 2 };
    this._fitted = JSON.stringify(this.view); this.minS = s * 0.5; this.render();
  }
  zoomAt(sx, sy, f) {
    const s2 = Math.max(this.minS || 0.05, Math.min(10, this.view.s * f));
    const k = s2 / this.view.s;
    this.view = { s: s2, tx: sx - (sx - this.view.tx) * k, ty: sy - (sy - this.view.ty) * k };
    this.render();
  }

  /* ---------- distance ---------- */
  fmtDist(px) {
    const sc = this.data.meta.scale;
    if (sc && sc.pxPerUnit > 0) { const v = px / sc.pxPerUnit; return (v >= 100 ? v.toFixed(0) : v.toFixed(1)) + ' ' + (sc.unit || 'mi'); }
    return Math.round(px) + ' px';
  }

  /* ---------- pointer handling ---------- */
  hitId(e) { const t = e.target && e.target.closest ? e.target.closest('[data-id]') : null; return t ? t.dataset.id : null; }
  hitAt(x, y) { const n = document.elementFromPoint(x, y); const t = n && n.closest ? n.closest('[data-id]') : null; return t && this.svg.contains(t) ? t.dataset.id : null; }
  eraseAt(e) {
    const id = this.hitAt(e.clientX, e.clientY); if (!id) return;
    const it = this.data.items.get(id); if (!it) return;
    if (this.eraseLayerOnly && it.layer !== this.activeLayer) return;
    this.erasing.ids.add(id); this.erasing.removed.push(it); this.data.items.delete(id); this.render();
  }
  clearMulti() { this.multi.clear(); if (this.sidePanel === 'multi') this.sidePanel = null; }
  // two fingers: zoom and move
  fingers() { const r = this.rect(), [a, b] = [...this.touches.values()]; return { d: Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2 - r.left, y: (a[1] + b[1]) / 2 - r.top }; }
  pinchStart() {
    if (this.drag && this.drag.type === 'move' && this.drag.moved) { const it = this.data.items.get(this.drag.id); if (it) it.pts = this.drag.orig; } if (this.drag && this.drag.type === 'movemulti') for (const [k, pts] of this.drag.orig) { const it = this.data.items.get(k); if (it) it.pts = pts; }
    if (this.erasing) { this.erasing.removed.forEach((it) => this.data.items.set(it.id, it)); this.erasing = null; } if (this.reveal) { this.reveal = null; this.data.items.delete('fog-draft'); this._pendingReload = true; }
    if (this.draft && this.draft.kind !== 'polygon') this.draft = null; this.drag = null; this.tap = null; this.pinch = this.fingers(); this.render();
  }
  onDown(e) {
    if (e.button === 2) return;
    if (e.pointerType === 'touch') { this.touches = this.touches || new Map(); if (e.isPrimary) this.touches.clear(); this.touches.set(e.pointerId, [e.clientX, e.clientY]); if (this.touches.size === 2) { this.pinchStart(); return; } if (this.touches.size > 2) return; this.pinch = null; }
    this.root.focus({ preventScroll: true });
    const p = this.toImg(e);
    const r = this.rect();
    const sp = [e.clientX - r.left, e.clientY - r.top];
    this.svg.setPointerCapture && this.svg.setPointerCapture(e.pointerId);
    const panStart = () => { this.drag = { type: 'pan', sp, tx: this.view.tx, ty: this.view.ty }; };
    if (e.button === 1 || e.shiftKey && this.tool !== 'select' && this.tool !== 'erase') { panStart(); return; }
    const t = this.tool;
    if (t === 'reveal') { this.reveal = { pts: [], r: Math.max(18, 46 / this.view.s), cover: e.altKey, gone: new Set() }; this.revealAt(p); return; }
    if (t === 'erase') { this.erasing = { ids: new Set(), removed: [] }; this.eraseAt(e); return; }
    if (t === 'select' && e.shiftKey) {
      const id = this.hitId(e);
      if (id) { if (this.selected && !this.multi.size) this.multi.add(this.selected); this.multi.has(id) ? this.multi.delete(id) : this.multi.add(id); this.selected = null; this.sidePanel = this.multi.size ? 'multi' : null; this.render(); this.renderSide(); return; }
      this.drag = { type: 'box', sp0: sp, sp }; return;
    }
    if (t === 'select') {
      const id = this.hitId(e);
      if (id && this.multi.size && this.multi.has(id)) {
        this.drag = { type: 'movemulti', start: p, orig: new Map([...this.multi].map((k) => [k, JSON.parse(JSON.stringify((this.data.items.get(k) || {}).pts || []))])), moved: false, sp };
        return;
      }
      if (this.multi.size) { this.clearMulti(); this.renderSide(); }
      if (id) {
        const it = this.data.items.get(id);
        if ((e.metaKey || e.ctrlKey) && it && it.link) { this.openLink(it.link); return; }
        this.selectItem(id);
        this.drag = { type: 'move', id, start: p, orig: JSON.parse(JSON.stringify(it.pts)), moved: false, sp };
      } else { if (this.selected) { this.selected = null; this.sidePanel = this.sidePanel === 'item' ? null : this.sidePanel; this.renderSide(); this.render(); } panStart(); }
      return;
    }
    if (t === 'marker' || t === 'text') {
      const hid = this.hitId(e), hit = hid && this.data.items.get(hid);
      if (hit && (hit.kind === 'marker' || hit.kind === 'text')) {
        this.selectItem(hid);
        this.drag = { type: 'move', id: hid, start: p, orig: JSON.parse(JSON.stringify(hit.pts)), moved: false, sp };
        return;
      }
    }
    if (e.pointerType === 'touch' && (t === 'marker' || t === 'text')) { this.tap = { t, p, sp }; return; } // set on lifting the finger, a second one may still come
    if (t === 'marker') { this.createItem('marker', [p]); return; }
    if (t === 'text') { this.createText(p); return; }
    if (t === 'free') { this.draft = { kind: 'path', pts: [p], lastSp: sp }; this.render(); return; }
    if (['line', 'arrow', 'rect', 'ellipse'].includes(t)) { this.draft = { kind: t, pts: [p, p.slice()], sp0: sp }; this.render(); return; }
    const now = Date.now(), last = this._lastDown || { t: 0, sp: [-99, -99] };
    const isDouble = now - last.t < 380 && Math.hypot(sp[0] - last.sp[0], sp[1] - last.sp[1]) < 8;
    this._lastDown = { t: now, sp };
    if (t === 'area') {
      if (this.draft && isDouble) { this.draft.pts.pop(); if (this.draft.pts.length >= 3) this.finishDraft(); else { this.draft = null; this.render(); } this._lastDown = null; return; }
      if (!this.draft) { this.draft = { kind: 'polygon', pts: [p, p.slice()] }; }
      else {
        const first = this.toScr(this.draft.pts[0]);
        if (this.draft.pts.length >= 4 && Math.hypot(first[0] - sp[0], first[1] - sp[1]) < 12) { this.draft.pts.pop(); this.finishDraft(); return; }
        this.draft.pts[this.draft.pts.length - 1] = p; this.draft.pts.push(p.slice());
      }
      this.render(); return;
    }
    if (t === 'measure') {
      if (this.measure && !this.measure.done && isDouble) { this.measure.pts.pop(); this.measure.done = true; this._lastDown = null; this.render(); return; }
      if (!this.measure || this.measure.done) this.measure = { pts: [p, p.slice()], done: false };
      else { this.measure.pts[this.measure.pts.length - 1] = p; this.measure.pts.push(p.slice()); }
      this.render(); return;
    }
  }
  onMove(e) {
    if (e.pointerType === 'touch' && this.touches && this.touches.has(e.pointerId)) this.touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (this.pinch) { if (this.touches.size < 2) return; const f = this.fingers(), k = this.pinch; this.pinch = f; this.view.tx += f.x - k.x; this.view.ty += f.y - k.y; this.zoomAt(f.x, f.y, f.d / k.d); return; }
    const r = this.rect();
    const sp = [e.clientX - r.left, e.clientY - r.top];
    const p = this.toImg(e);
    if (this.tap) { if (Math.hypot(sp[0] - this.tap.sp[0], sp[1] - this.tap.sp[1]) < 10) return; this.drag = { type: 'pan', sp: this.tap.sp, tx: this.view.tx, ty: this.view.ty }; this.tap = null; }
    if (this.drag && this.drag.type === 'pan') {
      this.view.tx = this.drag.tx + sp[0] - this.drag.sp[0]; this.view.ty = this.drag.ty + sp[1] - this.drag.sp[1]; this.render(); return;
    }
    if (this.reveal) { this.revealAt(p); return; }
    if (this.erasing) { this.eraseAt(e); return; }
    if (this.drag && this.drag.type === 'box') { this.drag.sp = sp; this.render(); return; }
    if (this.drag && this.drag.type === 'movemulti') {
      if (!this.drag.moved && Math.hypot(sp[0] - this.drag.sp[0], sp[1] - this.drag.sp[1]) < 4) return;
      this.drag.moved = true;
      const dx = p[0] - this.drag.start[0], dy = p[1] - this.drag.start[1];
      for (const [k, pts] of this.drag.orig) { const it = this.data.items.get(k); if (it) it.pts = pts.map((q) => [q[0] + dx, q[1] + dy]); }
      this.render(); return;
    }
    if (this.drag && this.drag.type === 'move') {
      if (!this.drag.moved && Math.hypot(sp[0] - this.drag.sp[0], sp[1] - this.drag.sp[1]) < 4) return;
      this.drag.moved = true;
      const dx = p[0] - this.drag.start[0], dy = p[1] - this.drag.start[1];
      const it = this.data.items.get(this.drag.id);
      if (it) { it.pts = this.drag.orig.map((q) => [q[0] + dx, q[1] + dy]); this.render(); }
      return;
    }
    if (this.draft) {
      if (this.draft.kind === 'path') {
        if (e.buttons && Math.hypot(sp[0] - this.draft.lastSp[0], sp[1] - this.draft.lastSp[1]) > 3) { this.draft.pts.push(p); this.draft.lastSp = sp; this.render(); }
      } else { this.draft.pts[this.draft.pts.length - 1] = p; this.render(); }
      return;
    }
    if (this.measure && !this.measure.done) { this.measure.pts[this.measure.pts.length - 1] = p; this.render(); return; }
    this.hover(e, sp);
  }
  onUp(e) {
    if (this.touches) this.touches.delete(e.pointerId); if (this.pinch) { if (!this.touches.size) { this.pinch = null; if (this._pendingReload) this.reload(); } return; }
    if (this.tap) { const k = this.tap; this.tap = null; if (e.type !== 'pointercancel') { if (k.t === 'marker') this.createItem('marker', [k.p]); else this.createText(k.p); } return; }
    if (this.reveal) { this.revealDone().catch(console.error); return; }
    if (this.erasing) {
      const er = this.erasing; this.erasing = null;
      if (er.ids.size) { const ids = [...er.ids]; if (ids.includes(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; } ids.forEach((id) => this.multi.delete(id)); this.renderSide(); this.store.mutate((d) => ids.forEach((id) => d.items.delete(id))).then(() => new Notice(`Erased ${ids.length} marking${ids.length > 1 ? 's' : ''}`)); }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.drag && this.drag.type === 'box') {
      const d = this.drag; this.drag = null;
      const x0 = Math.min(d.sp0[0], d.sp[0]), x1 = Math.max(d.sp0[0], d.sp[0]), y0 = Math.min(d.sp0[1], d.sp[1]), y1 = Math.max(d.sp0[1], d.sp[1]);
      for (const it of this.data.items.values()) {
        if (!this.visible(it)) continue;
        const b = bbox(it.pts.map((q) => this.toScr(q)));
        if (b.x1 >= x0 && b.x0 <= x1 && b.y1 >= y0 && b.y0 <= y1) this.multi.add(it.id);
      }
      if (this.selected) { this.multi.add(this.selected); this.selected = null; }
      this.sidePanel = this.multi.size ? 'multi' : null;
      this.render(); this.renderSide(); return;
    }
    if (this.drag && this.drag.type === 'movemulti') {
      const d = this.drag; this.drag = null;
      if (d.moved) { const upd = [...d.orig.keys()].map((k) => this.data.items.get(k)).filter(Boolean); const now = nowIso(), who = this.plugin.settings.userName;
        this.store.mutate((dd) => upd.forEach((it) => { const cur = dd.items.get(it.id); if (cur) dd.items.set(it.id, Object.assign({}, cur, { pts: it.pts, updated: now, editedBy: who })); })); }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.drag) {
      const d = this.drag; this.drag = null;
      if (d.type === 'move' && d.moved) {
        const it = this.data.items.get(d.id);
        if (it && it.kind === 'marker' && TOKENS[(it.style || {}).shape] && dist(d.orig[0], it.pts[0]) * this.view.s > 6) {
          // a character token was moved: remember where it was, so the route can be drawn
          const trail = (it.trail || []).concat([{ pt: d.orig[0], date: it.date || '', at: it.updated || it.created }]);
          const patch = { pts: it.pts, trail };
          if (this.data.meta.today) patch.date = this.data.meta.today;
          this.updateItem(d.id, patch); if (this.sidePanel === 'item') this.renderSide();
        } else if (it) this.updateItem(d.id, { pts: it.pts });
      }
      if (this._pendingReload) this.reload();
      return;
    }
    if (this.draft && ['path', 'line', 'arrow', 'rect', 'ellipse'].includes(this.draft.kind)) {
      const pts = this.draft.pts;
      const a = this.toScr(pts[0]), b = this.toScr(pts[pts.length - 1]);
      const big = this.draft.kind === 'path' ? pts.length >= 2 : Math.hypot(a[0] - b[0], a[1] - b[1]) > 4;
      if (big) this.finishDraft(); else { this.draft = null; this.render(); }
    }
  }
  onDbl(e) {
    if (this.tool === 'select') {
      const id = this.hitId(e); if (id) { this.selectItem(id); this.sidePanel = 'item'; this.renderSide(); }
    }
  }
  onWheel(e) {
    e.preventDefault();
    const r = this.rect();
    const f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015));
    this.zoomAt(e.clientX - r.left, e.clientY - r.top, f);
  }
  onKey(e) {
    const tag = (e.target && e.target.tagName) || '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (e.key === 'Escape' && !this.draft && !this.measure && !this.selected && !this.multi.size && this.root.classList.contains('am-full')) { this.toggleFull(false); e.preventDefault(); return; }
    if (e.key === 'Escape' && this.multi.size) { this.clearMulti(); this.renderSide(); this.render(); e.preventDefault(); return; }
    if (e.key === 'Escape') { this.draft = null; this.measure = null; if (this.selected) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; this.renderSide(); } this.render(); e.preventDefault(); return; }
    if (e.key === 'Enter' && this.draft && this.draft.kind === 'polygon') { this.draft.pts.pop(); if (this.draft.pts.length >= 3) this.finishDraft(); e.preventDefault(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && this.multi.size) { this.deleteItems([...this.multi]); this.clearMulti(); this.renderSide(); e.preventDefault(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && this.selected) { this.deleteItems([this.selected]); e.preventDefault(); return; }
    if (!e.metaKey && !e.ctrlKey && !e.altKey && TOOL_KEYS[e.key.toLowerCase()]) { this.setTool(TOOL_KEYS[e.key.toLowerCase()]); e.preventDefault(); e.stopPropagation(); }
    if (e.key === '+' || e.key === '=') { const r = this.rect(); this.zoomAt(r.width / 2, r.height / 2, 1.25); }
    if (e.key === '-') { const r = this.rect(); this.zoomAt(r.width / 2, r.height / 2, 0.8); }
  }
  hover(e, sp) {
    const id = this.hitId(e);
    const it = id && this.data.items.get(id);
    if (!it) { this.tip.style.display = 'none'; return; }
    const layer = this.data.layers.get(it.layer);
    const lines = [];
    if (it.label) lines.push('<b>' + esc(it.label) + '</b>');
    if (it.date) lines.push('Date: ' + esc(fmtDate(it.date)));
    if (it.link) lines.push('Link: ' + esc(it.link) + ' <span class="am-dim">(Ctrl/Cmd-click)</span>');
    const len = this.itemLength(it); if (len) lines.push('Length: ' + len);
    lines.push('<span class="am-dim">' + esc(it.author || '?') + ' · ' + esc(layer ? layer.name : '?') + '</span>');
    this.tip.innerHTML = lines.join('<br>');
    this.tip.style.display = 'block';
    this.tip.style.left = Math.min(sp[0] + 14, this.rect().width - 230) + 'px'; this.tip.style.top = (sp[1] + 14) + 'px';
  }
  itemLength(it) {
    if (['path', 'line', 'arrow'].includes(it.kind)) return this.fmtDist(pathLen(it.pts));
    if (it.kind === 'polygon') return 'perimeter ' + this.fmtDist(pathLen(it.pts.concat([it.pts[0]])));
    return '';
  }

  /* ---------- create / update / delete ---------- */
  async ensureUser() {
    if (this.plugin.settings.userName) return this.plugin.settings.userName;
    const n = await ask(this.app, 'Who are you? (shown on everything you put on the map)', '', 'e.g. Pulke');
    if (!n) return null;
    this.plugin.settings.userName = n.trim(); await this.plugin.saveSettings();
    return this.plugin.settings.userName;
  }
  async createText(p) {
    const label = await ask(this.app, 'Text on the map', '', 'e.g. Ambush here!');
    if (!label) return;
    this.createItem('text', [p], { label });
  }
  async createItem(kind, pts, extra) {
    const author = await this.ensureUser(); if (!author) { this.draft = null; this.render(); return; }
    if (!this.activeLayer) { new Notice('No layer – add one in Layers'); return; }
    const st = { color: this.style.color };
    if (kind === 'marker') {
      st.shape = this.style.shape;
      // markers on a "Characters" layer become character tokens automatically
      const L = this.data.layers.get(this.activeLayer);
      if (L && /charact|charakter|\bchars?\b|party|tokens?/i.test(L.name) && !(extra && extra.style)) st.shape = 'token';
    }
    if (['path', 'line', 'arrow', 'rect', 'ellipse', 'polygon'].includes(kind)) { st.dash = this.style.dash; st.width = this.style.width; }
    if (['rect', 'ellipse', 'polygon'].includes(kind)) st.fill = !!this.style.fill;
    const it = Object.assign({ t: 'item', id: uid('i'), layer: this.activeLayer, kind, pts: pts.map((q) => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]), style: st, label: '', desc: '', link: '', date: '', author, created: nowIso(), updated: nowIso() }, extra || {});
    this.data.items.set(it.id, it);
    this.draft = null;
    this.selected = it.id;
    if (kind === 'marker' || this.sidePanel === 'item') { this.sidePanel = 'item'; this.renderSide(true); }
    this.render();
    await this.store.mutate((d) => { d.items.set(it.id, it); });
  }
  finishDraft() {
    const d = this.draft; if (!d) return;
    let pts = d.pts;
    if (d.kind === 'path' && pts.length > 2) pts = simplify(pts, 0.8 / this.view.s);
    this.createItem(d.kind, pts);
  }
  async updateItem(id, patch) {
    const it = this.data.items.get(id); if (!it) return;
    Object.assign(it, patch, { updated: nowIso(), editedBy: this.plugin.settings.userName || it.editedBy });
    this.render();
    await this.store.mutate((d) => { const cur = d.items.get(id) || it; d.items.set(id, Object.assign({}, cur, patch, { updated: it.updated, editedBy: it.editedBy })); });
  }
  async deleteItems(ids) {
    ids.forEach((id) => { this.data.items.delete(id); this.multi.delete(id); });
    if (this.sidePanel === 'multi' && !this.multi.size) this.sidePanel = null;
    if (ids.includes(this.selected)) { this.selected = null; if (this.sidePanel === 'item') this.sidePanel = null; }
    this.render(); this.renderSide();
    await this.store.mutate((d) => ids.forEach((id) => d.items.delete(id)));
  }
  selectItem(id) { this.selected = id; this.sidePanel = 'item'; this.render(); this.renderSide(); }
  openLink(link) { this.toggleFull(false); this.app.workspace.openLinkText(String(link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath, false); }

  /* ---------- rendering ---------- */
  allDates() {
    const s = new Set();
    for (const it of this.data.items.values()) { const d = dayIdx(it.date); if (d !== null) s.add(d); (it.trail || []).forEach((q) => { const e = dayIdx(q.date); if (e !== null) s.add(e); }); }
    const today = dayIdx(this.data.meta.today); if (today !== null) s.add(today);
    return [...s].sort((a, b) => a - b);
  }
  buildTimebar() {
    const bar = this.timebar; bar.innerHTML = '';
    if (!this.timeOn) { bar.style.display = 'none'; return; }
    bar.style.display = '';
    const dates = this.allDates();
    if (!dates.length) { h('span', '', bar, 'No dated markings yet – give markings an in-game date (e.g. 5-01-15) or set "Today in-game" in Layers.'); return; }
    let lo = dates[0], hi = dates[dates.length - 1]; if (lo === hi) { lo -= 1; hi += 1; }
    if (this.timeVal === null || this.timeVal < lo || this.timeVal > hi) this.timeVal = hi;
    const prev = h('button', 'am-btn am-mini', bar, '◀'); prev.title = 'Previous event';
    const range = h('input', 'am-range', bar); range.type = 'range'; range.min = lo; range.max = hi; range.step = 1; range.value = this.timeVal;
    const next = h('button', 'am-btn am-mini', bar, '▶'); next.title = 'Next event';
    const lab = h('b', 'am-timelabel', bar, fmtDate(idxToDate(this.timeVal)));
    const ul = h('label', 'am-check', bar); const uc = h('input', '', ul); uc.type = 'checkbox'; uc.checked = this.showUndated; h('span', '', ul, 'undated too');
    const play = h('button', 'am-btn am-mini', bar, '@play'); play.title = 'Play through all events';
    const set = (v) => { this.timeVal = Math.max(lo, Math.min(hi, v)); range.value = this.timeVal; lab.textContent = fmtDate(idxToDate(this.timeVal)); this.render(); };
    range.oninput = () => set(Number(range.value));
    prev.onclick = () => { const d = [...dates].reverse().find((x) => x < this.timeVal); set(d !== undefined ? d : lo); };
    next.onclick = () => { const d = dates.find((x) => x > this.timeVal); set(d !== undefined ? d : hi); };
    uc.onchange = () => { this.showUndated = uc.checked; this.render(); };
    play.onclick = () => {
      if (this._play) { clearInterval(this._play); this._play = null; setIco(play, 'play'); return; }
      let i = 0; set(dates[0]); setIco(play, 'pause');
      this._play = setInterval(() => { i++; if (i >= dates.length || !this.timeOn) { clearInterval(this._play); this._play = null; setIco(play, 'play'); return; } set(dates[i]); }, 1100);
    };
  }
  // where an item is at the current time-travel date (tokens with a route jump back along it); null = hidden
  atTime(it) {
    if (!this.timeOn || this.timeVal === null) return it;
    const own = dayIdx(it.date);
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape] && it.trail && it.trail.length) {
      const stops = it.trail.map((q) => ({ pt: q.pt, d: dayIdx(q.date) })).concat([{ pt: it.pts[0], d: own }]);
      let best = null;
      for (const s of stops) { if (s.d === null ? this.showUndated : s.d <= this.timeVal) best = s; }
      return best ? Object.assign({}, it, { pts: [best.pt] }) : null;
    }
    if (own === null) return this.showUndated ? it : null;
    return own <= this.timeVal ? it : null;
  }
  routeStops(it) {
    let stops = (it.trail || []).map((q) => ({ pt: q.pt, d: dayIdx(q.date), date: q.date })).concat([{ pt: it.pts[0], d: dayIdx(it.date), date: it.date }]);
    if (this.timeOn && this.timeVal !== null) { const out = []; for (const s of stops) { if (s.d === null ? this.showUndated : s.d <= this.timeVal) out.push(s); } stops = out; }
    return stops;
  }
  travelText(px) {
    const sc = this.data.meta.scale; if (!sc || !(sc.pxPerUnit > 0)) return '';
    const u = String(sc.unit || '').toLowerCase();
    const per = Number(this.data.meta.perDay) || (/^km|kilomet/.test(u) ? 40 : /^mi|mile|meil/.test(u) ? 24 : 0);
    if (!per) return '';
    const days = px / sc.pxPerUnit / per;
    return days < 1 ? ' · < 1 day' : ` · ≈ ${days < 10 ? days.toFixed(1) : Math.round(days)} days`;
  }
  drawRoutes() {
    for (const it of this.data.items.values()) {
      if (it.kind !== 'marker' || !TOKENS[(it.style || {}).shape] || !it.trail || !it.trail.length) continue;
      if (this.hidden.has(it.layer) || (this.authorFilter && it.author !== this.authorFilter)) continue;
      const stops = this.routeStops(it); if (stops.length < 2) continue;
      const P = stops.map((s) => this.toScr(s.pt));
      const c = (it.style || {}).color || '#cba6f7';
      el('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: '#1e1e2e', 'stroke-width': 5, 'stroke-opacity': 0.35, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.gItems);
      el('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': 2.6, 'stroke-dasharray': '7 6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, this.gItems);
      P.slice(0, -1).forEach((q, i) => { const dot = el('circle', { cx: q[0], cy: q[1], r: 3.5, fill: c, stroke: '#1e1e2e', 'stroke-width': 1.2 }, this.gItems); if (stops[i].date) { const tt = el('title', {}, dot); tt.textContent = fmtDate(stops[i].date); } });
      const px = pathLen(stops.map((s) => s.pt));
      const k = Math.floor((P.length - 1) / 2);
      this.segTag(this.gItems, P[k], P[k + 1], (it.label ? it.label + ': ' : '') + this.fmtDist(px) + this.travelText(px), 'am-dist am-route-tag');
    }
  }
  /* ---------- fog of war ---------- */
  fogHoles() {
    const H = [], nums = (s) => String(s || '').split(';').map((x) => x.split(',').map(Number)).filter((a) => a.length > 2 && !a.some(isNaN)), R = this.iw * 0.062, mc = this.app.metadataCache;
    nums(this.cfg.known).forEach(([x, y, r]) => H.push([x, y, r]));
    for (const it of this.data.items.values()) {
      if (it.kind === 'reveal') { it.pts.forEach((p) => H.push([p[0], p[1], it.r || R * 0.7])); continue; }
      if (it.kind !== 'marker') continue;
      if ((it.style || {}).shape === 'token') { H.push([...it.pts[0], R]); (it.trail || []).forEach((q) => { if (q.date) H.push([...q.pt, R]); }); }
      else if (it.link) { const f = mc.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, '').split('|')[0], this.sourcePath), fm = f && (mc.getFileCache(f) || {}).frontmatter; if (fm && fm.visited === true) H.push([...it.pts[0], R]); }
    }
    return H;
  }
  drawFog() {
    const on = this.plugin.settings.fog !== false; this.fogEl.style.display = on ? '' : 'none'; if (!on) return;
    const { s, tx, ty } = this.view, H = this.fogHoles(), key = JSON.stringify(H.map((q) => q.map(Math.round)));
    if (key !== this._fogKey) {
      this._fogKey = key; const k = 4, w = Math.ceil(this.iw / k), hh = Math.ceil(this.ih / k), c = document.createElement('canvas'); c.width = w; c.height = hh; const g = c.getContext('2d'), rnd = seeded('fog');
      g.fillStyle = 'rgba(38,40,62,.86)'; g.fillRect(0, 0, w, hh);
      for (let i = 0; i < 420; i++) { const x = rnd() * w, y = rnd() * hh, r = 14 + rnd() * 52, l = rnd() < 0.55, q = g.createRadialGradient(x, y, 0, x, y, r), a = 0.05 + rnd() * 0.1; q.addColorStop(0, l ? `rgba(172,180,214,${a})` : `rgba(20,20,34,${a})`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
      g.globalCompositeOperation = 'destination-out';
      for (const [x, y, r0] of H) { const r = (r0 * 1.35) / k, q = g.createRadialGradient(x / k, y / k, r * 0.45, x / k, y / k, r); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x / k, y / k, r, 0, 7); g.fill(); }
      String(this.cfg.keep || '').split(';').map((x) => x.split(',').map(Number)).filter((a) => a.length === 4 && !a.some(isNaN)).forEach(([x, y, a, b]) => { g.shadowColor = '#000'; g.shadowBlur = 8; g.fillStyle = '#000'; g.fillRect(x / k, y / k, a / k, b / k); g.shadowBlur = 0; });
      this.fogEl.setAttribute('href', c.toDataURL());
    }
    this.fogEl.setAttribute('x', tx); this.fogEl.setAttribute('y', ty); this.fogEl.setAttribute('width', this.iw * s); this.fogEl.setAttribute('height', this.ih * s);
  }
  revealAt(p) { const R = this.reveal, r = R.r; const l = R.pts[R.pts.length - 1]; if (R.cover) { for (const it of [...this.data.items.values()]) if (it.kind === 'reveal' && it.pts.some((q) => dist(q, p) < r)) { R.gone.add(it.id); this.data.items.delete(it.id); } } else if (!l || dist(l, p) > r * 0.45) { R.pts.push(p.map(Math.round)); this.data.items.set('fog-draft', { id: 'fog-draft', kind: 'reveal', pts: R.pts, r }); } this.render(); }
  async revealDone() {
    const R = this.reveal; this.reveal = null; this.data.items.delete('fog-draft');
    if (R.cover) { if (R.gone.size) await this.store.mutate((d) => R.gone.forEach((id) => d.items.delete(id))); return; }
    if (!R.pts.length) return; const it = { t: 'item', id: uid('f'), layer: 'L-fog', kind: 'reveal', pts: R.pts, r: Math.round(R.r), author: this.plugin.settings.userName || '', created: nowIso(), updated: nowIso() };
    this.data.items.set(it.id, it); this.render(); await this.store.mutate((d) => { d.items.set(it.id, it); });
  }
  visible(it) {
    if (it.kind === 'reveal') return false;
    if (this.hidden.has(it.layer)) return false;
    if (this.authorFilter && (it.author || '') !== this.authorFilter) return false;
    return true;
  }
  render() {
    if (!this.svg || !this.iw) return;
    const { s, tx, ty } = this.view;
    this.imgEl.setAttribute('href', this.imgSrc);
    this.imgEl.setAttribute('x', tx); this.imgEl.setAttribute('y', ty);
    this.imgEl.setAttribute('width', this.iw * s); this.imgEl.setAttribute('height', this.ih * s);
    this.drawFog();
    this.gItems.innerHTML = ''; this.gDraft.innerHTML = '';
    if (this.showRoutes) this.drawRoutes();
    const items = [...this.data.items.values()].filter((i) => this.visible(i)).map((i) => this.atTime(i)).filter(Boolean);
    const order = { polygon: 0, rect: 0, ellipse: 0, path: 1, line: 1, arrow: 1, text: 2, marker: 3 };
    const layerOrder = (id) => { const l = this.data.layers.get(id); return l ? (l.order || 0) : 0; };
    items.sort((a, b) => layerOrder(a.layer) - layerOrder(b.layer) || order[a.kind] - order[b.kind]);
    for (const it of items) this.drawItem(this.gItems, it, false);
    if (this.selected && this.data.items.get(this.selected) && this.visible(this.data.items.get(this.selected)) && this.atTime(this.data.items.get(this.selected))) this.drawSelection(this.atTime(this.data.items.get(this.selected)));
    for (const id of this.multi) { const it = this.data.items.get(id); if (it && this.visible(it)) this.drawSelection(it); }
    if (this.drag && this.drag.type === 'box') { const d = this.drag; el('rect', { x: Math.min(d.sp0[0], d.sp[0]), y: Math.min(d.sp0[1], d.sp[1]), width: Math.abs(d.sp[0] - d.sp0[0]), height: Math.abs(d.sp[1] - d.sp0[1]), class: 'am-boxsel' }, this.gDraft); }
    if (this.draft) this.drawItem(this.gDraft, { id: '', kind: this.draft.kind, pts: this.draft.pts, style: Object.assign({}, this.style, { shape: this.style.shape }) }, true);
    if (this.measure) this.drawMeasure();
    this.positionSide();
    const sc = this.data.meta.scale;
    this.status.textContent = (this.timeOn && this.timeVal !== null ? 'Time: ' + fmtDate(idxToDate(this.timeVal)) + ' · ' : '') + `${Math.round(s * 100)}%` + (sc ? ` · scale: ${Math.round(sc.pxPerUnit * 10) / 10} px = 1 ${sc.unit}` : ' · no scale set (Layers → Scale)') + (this.tool === 'area' && this.draft ? ' · double-click or Enter to finish' : '') + (this.tool === 'measure' ? (this.measure && this.measure.pts.length > 1 ? ' · total ' + this.fmtDist(pathLen(this.measure.done ? this.measure.pts : this.measure.pts)) : '') + ' · click points, double-click to stop, Esc to clear' : '') + (this.tool === 'erase' ? ' · click or drag over markings' + (this.eraseLayerOnly ? ' (only on layer "' + ((this.data.layers.get(this.activeLayer) || {}).name || '?') + '")' : '') : '') + (this.tool === 'select' ? ' · Shift-drag: select several' : '');
  }
  drawItem(g, it, isDraft) {
    const st = it.style || {};
    const color = st.color || '#f38ba8';
    const P = it.pts.map((q) => this.toScr(q));
    const id = isDraft ? undefined : it.id;
    const w = st.width || 3;
    const dash = (DASHES[st.dash] || DASHES.solid).arr.split(' ').filter(Boolean).map((n) => Number(n) * Math.max(1, w / 3)).join(' ');
    const common = { stroke: color, 'stroke-width': w, 'stroke-dasharray': dash || undefined, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: isDraft ? 0.75 : 1 };
    const fillOn = (k) => st.fill && ['rect', 'ellipse', 'polygon'].includes(k);
    const fillAttrs = (k) => ({ fill: fillOn(k) ? color : 'transparent', 'fill-opacity': fillOn(k) ? 0.22 : 0, 'pointer-events': 'all' });
    switch (it.kind) {
      case 'marker': {
        const grp = el('g', { transform: `translate(${P[0][0]},${P[0][1]})`, 'data-id': id, class: 'am-item' }, g);
        if (TOKENS[st.shape]) {
          let href = null;
          if (it.image && !this._exporting) { const f = this.app.metadataCache.getFirstLinkpathDest(String(it.image).replace(/^!?\[\[|\]\]$/g, ''), this.sourcePath); if (f) href = this.app.vault.getResourcePath(f); }
          drawToken(grp, color, st.shape === 'token' ? 14 : 12, it.label, href, href ? 'amclip-' + (id || 'draft') : null, TOKENS[st.shape], this.tokenIcon(it));
          if (this.showLabels && it.label) { const t = el('text', { x: 0, y: 27, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-label' }, grp); t.textContent = it.label; }
        } else {
          const hy = drawMarker(grp, st.shape || 'dot', color, 10);
          if (this.showLabels && it.label) this.label(grp, it.label, 15, hy);
        }
        break;
      }
      case 'text': {
        const grp = el('g', { transform: `translate(${P[0][0]},${P[0][1]})`, 'data-id': id, class: 'am-item' }, g);
        const t = el('text', { x: 0, y: 0, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-text', fill: color }, grp);
        t.textContent = it.label || 'Text';
        break;
      }
      case 'path': case 'line': case 'arrow': {
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        const pts = P.map((q) => q.join(',')).join(' ');
        el('polyline', { points: pts, fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(14, w + 10), 'pointer-events': 'stroke' }, grp);
        el('polyline', Object.assign({ points: pts, fill: 'none' }, common), grp);
        if (it.kind === 'arrow' && P.length >= 2) {
          const a = P[P.length - 2], b = P[P.length - 1];
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 9 + w * 2.2, W2 = 5 + w * 1.4;
          const p1 = [b[0] - L * Math.cos(ang) + W2 * Math.sin(ang), b[1] - L * Math.sin(ang) - W2 * Math.cos(ang)];
          const p2 = [b[0] - L * Math.cos(ang) - W2 * Math.sin(ang), b[1] - L * Math.sin(ang) + W2 * Math.cos(ang)];
          el('polygon', { points: [b, p1, p2].map((q) => q.join(',')).join(' '), fill: color, opacity: common.opacity }, grp);
        }
        if (this.showLabels && it.label && P.length) this.label(grp, it.label, 0, 0, P[Math.floor(P.length / 2)]);
        if (isDraft && it.kind !== 'path' && P.length >= 2) this.segTag(g, P[0], P[P.length - 1], this.fmtDist(pathLen(it.pts)));
        break;
      }
      case 'rect': {
        const [a, b] = [P[0], P[P.length - 1]];
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        el('rect', Object.assign({ x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(a[0] - b[0]), height: Math.abs(a[1] - b[1]), rx: 3 }, common, fillAttrs('rect')), grp);
        if (this.showLabels && it.label) this.label(grp, it.label, 0, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
        break;
      }
      case 'ellipse': {
        const [a, b] = [P[0], P[P.length - 1]];
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        el('ellipse', Object.assign({ cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2, rx: Math.abs(a[0] - b[0]) / 2, ry: Math.abs(a[1] - b[1]) / 2 }, common, fillAttrs('ellipse')), grp);
        if (this.showLabels && it.label) this.label(grp, it.label, 0, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
        break;
      }
      case 'polygon': {
        const grp = el('g', { 'data-id': id, class: 'am-item' }, g);
        const pts = P.map((q) => q.join(',')).join(' ');
        if (isDraft) {
          el('polyline', Object.assign({ points: pts, fill: 'none' }, common), grp);
          el('circle', { cx: P[0][0], cy: P[0][1], r: 6, fill: '#ffffff', stroke: color, 'stroke-width': 2 }, grp);
        } else el('polygon', Object.assign({ points: pts }, common, fillAttrs('polygon')), grp);
        if (!isDraft && this.showLabels && it.label) { const c = centroid(P); this.label(grp, it.label, 0, 0, c); }
        break;
      }
    }
  }
  tokenIcon(it) {
    const st = it.style || {};
    if (st.icon) return st.icon === 'initials' ? null : st.icon;
    if (!it.link) return null;
    const f = this.app.metadataCache.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath);
    const fm = f && (this.app.metadataCache.getFileCache(f) || {}).frontmatter;
    return fm ? iconForAncestry(fm.ancestry) : null;
  }
  label(parent, text, dx, dy, at) {
    const x = at ? at[0] : dx, y = at ? at[1] : dy;
    const t = el('text', { x: at ? x : dx, y: at ? y : y - 2, 'text-anchor': at ? 'middle' : 'start', 'dominant-baseline': 'middle', class: 'am-label' }, parent);
    t.textContent = text;
  }
  distTag(g, at, txt) {
    const t = el('text', { x: at[0] + 12, y: at[1] - 12, class: 'am-dist' }, g); t.textContent = txt;
  }
  // label sitting on the middle of segment a→b, rotated along it and lifted a little off the line
  segTag(g, a, b, txt, cls) {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    let ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 40) ang = 0;
    const r = ang * Math.PI / 180, off = 11;
    const x = mx + off * Math.sin(r), y = my - off * Math.cos(r);
    const t = el('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${ang.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`, class: cls || 'am-dist' }, g);
    t.textContent = txt;
  }
  drawSelection(it) {
    let P = it.pts.map((q) => this.toScr(q));
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape]) P = [[P[0][0] - 17, P[0][1] - 17], [P[0][0] + 17, P[0][1] + 17]];
    else if (it.kind === 'marker') P = [[P[0][0] - 14, P[0][1] - 37], [P[0][0] + 14, P[0][1] + 4]];
    if (it.kind === 'text') P = [[P[0][0] - 40, P[0][1] - 12], [P[0][0] + 40, P[0][1] + 12]];
    const b = bbox(P);
    el('rect', { x: b.x0 - 6, y: b.y0 - 6, width: b.x1 - b.x0 + 12, height: b.y1 - b.y0 + 12, rx: 6, class: 'am-selbox' }, this.gDraft);
  }
  drawMeasure() {
    const P = this.measure.pts.map((q) => this.toScr(q));
    el('polyline', { points: P.map((q) => q.join(',')).join(' '), class: 'am-measure' }, this.gDraft);
    P.forEach((q) => el('circle', { cx: q[0], cy: q[1], r: 4, class: 'am-measure-pt' }, this.gDraft));
    const pts = this.measure.pts;
    let total = 0;
    for (let i = 1; i < P.length; i++) {
      const d = dist(pts[i - 1], pts[i]); total += d;
      if (Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) > 18) this.segTag(this.gDraft, P[i - 1], P[i], this.fmtDist(d));
    }
    this.measureTotal = total;
    if (P.length > 2) { // more than one segment: total sits on the middle segment, in a pill
      const k = Math.floor((P.length - 1) / 2);
      const a = P[k], b = P[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const t = el('text', { x: mx, y: my + 16, 'text-anchor': 'middle', 'dominant-baseline': 'middle', class: 'am-dist am-dist-total' }, this.gDraft);
      t.textContent = 'Σ ' + this.fmtDist(total);
    }
  }

  /* ---------- side panel ---------- */
  isWikiLayer(l) { return !!l && (l.wiki !== undefined ? !!l.wiki : l.id !== 'L-temporary'); }
  scheduleWiki() {
    if (!this.cfg.wiki) return;
    clearTimeout(this._wikiT);
    this._wikiT = setTimeout(() => this.exportWiki(false).catch((e) => console.error('Althas Map: website map export failed', e)), 5000);
  }
  wikiPath() {
    let p = String(this.cfg.wiki).trim();
    if (!/\.(jpe?g|png|webp)$/i.test(p)) p += '.jpg';
    if (!p.includes('/')) { const dir = this.imageFile.parent ? this.imageFile.parent.path : ''; p = (dir && dir !== '/' ? dir + '/' : '') + p; }
    return obsidian.normalizePath ? obsidian.normalizePath(p) : p;
  }
  // draws the public layers (no temporary layer, no secret markers, no portraits) onto the map image and saves it as a picture for the website
  async exportWiki(manual) {
    if (!this.cfg.wiki || !this.iw) { if (manual) new Notice('Add a line "wiki: Althas Map (Wiki).jpg" to the map block first.'); return; }
    const K = 1.6, W = this.iw, H = this.ih;
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('xmlns', SVGNS); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const st = document.createElementNS(SVGNS, 'style');
    st.textContent = '.am-label,.am-text,.am-dist,.am-token-txt{font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}.am-label,.am-text,.am-dist{paint-order:stroke;stroke:#1e1e2e;stroke-width:3.5px;stroke-linejoin:round}.am-label{font-size:13px;font-weight:600;fill:#fff}.am-text{font-size:16px;font-weight:700}.am-dist{font-size:13px;font-weight:700;fill:#f9e2af}.am-route-tag{fill:#fff;font-size:12px}.am-token-txt{font-weight:800;letter-spacing:.5px}';
    svg.appendChild(st);
    const g = el('g', { transform: `scale(${K})` }, svg);
    const saved = { view: this.view, g: this.gItems, hidden: this.hidden, af: this.authorFilter, timeOn: this.timeOn, labels: this.showLabels };
    try {
      this._exporting = true;
      this.view = { s: 1 / K, tx: 0, ty: 0 }; this.gItems = g;
      this.hidden = new Set([...this.data.layers.values()].filter((l) => !this.isWikiLayer(l)).map((l) => l.id));
      this.authorFilter = ''; this.timeOn = false; this.showLabels = true;
      if (this.showRoutes) this.drawRoutes();
      const order = { polygon: 0, rect: 0, ellipse: 0, path: 1, line: 1, arrow: 1, text: 2, marker: 3 };
      const lo = (id) => { const l = this.data.layers.get(id); return l ? (l.order || 0) : 0; };
      const items = [...this.data.items.values()].filter((i) => this.visible(i) && (i.style || {}).shape !== 'secret');
      items.sort((a, b) => lo(a.layer) - lo(b.layer) || order[a.kind] - order[b.kind]);
      for (const it of items) this.drawItem(g, it, false);
    } finally {
      this._exporting = false;
      this.view = saved.view; this.gItems = saved.g; this.hidden = saved.hidden; this.authorFilter = saved.af; this.timeOn = saved.timeOn; this.showLabels = saved.labels;
    }
    const bin = await this.app.vault.readBinary(this.imageFile);
    const ext = (this.imageFile.extension || 'png').toLowerCase();
    const mapUrl = URL.createObjectURL(new Blob([bin], { type: ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/' + ext }));
    const svgUrl = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    const load = (u) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('image load failed')); im.src = u; });
    let buf;
    try {
      const [a, b] = await Promise.all([load(mapUrl), load(svgUrl)]);
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const cx = cv.getContext('2d'); cx.drawImage(a, 0, 0, W, H); cx.drawImage(b, 0, 0, W, H);
      const path0 = this.wikiPath();
      const type = /\.png$/i.test(path0) ? 'image/png' : /\.webp$/i.test(path0) ? 'image/webp' : 'image/jpeg';
      const blob = await new Promise((r) => cv.toBlob(r, type, 0.88));
      buf = await blob.arrayBuffer();
    } finally { URL.revokeObjectURL(mapUrl); URL.revokeObjectURL(svgUrl); }
    const path = this.wikiPath();
    const ex = this.app.vault.getAbstractFileByPath(path);
    if (ex) await this.app.vault.modifyBinary(ex, buf); else await this.app.vault.createBinary(path, buf);
    if (manual) new Notice('Website map updated: ' + path.split('/').pop());
  }
  positionSide() {
    const side = this.side; if (!side || side.style.display === 'none') return;
    const r = this.rect(); const W = side.offsetWidth || 270, H = side.offsetHeight || 200, pad = 10;
    let box = null;
    if (this.sidePanel === 'item' && this.selected && this.data.items.get(this.selected)) box = this.data.items.get(this.selected).pts.map((q) => this.toScr(q));
    else if (this.sidePanel === 'multi' && this.multi.size) box = [...this.multi].map((id) => this.data.items.get(id)).filter(Boolean).flatMap((i) => i.pts.map((q) => this.toScr(q)));
    let x, y;
    if (box && box.length) {
      const b = bbox(box);
      const markerish = this.sidePanel === 'item' && ['marker', 'text'].includes((this.data.items.get(this.selected) || {}).kind);
      const x1 = b.x1 + (markerish ? 18 : 14), x0 = b.x0 - (markerish ? 18 : 14);
      x = x1 + W + pad <= r.width ? x1 : (x0 - W >= pad ? x0 - W : r.width - W - pad);
      y = (markerish ? b.y0 - 40 : b.y0) ;
    } else { x = r.width - W - pad; y = pad; }
    x = Math.max(pad, Math.min(r.width - W - pad, x));
    y = Math.max(pad, Math.min(r.height - H - pad, y));
    side.style.left = Math.round(x) + 'px'; side.style.top = Math.round(y) + 'px';
  }
  renderSide(focusLabel) {
    const side = this.side; side.innerHTML = '';
    this.refreshToolbar();
    if (!this.sidePanel) { side.style.display = 'none'; return; }
    side.style.display = '';
    if (this.sidePanel === 'layers') { this.renderLayers(side); return this.positionSide(); }
    if (this.sidePanel === 'multi') { this.renderMulti(side); return this.positionSide(); }
    const it = this.data.items.get(this.selected);
    if (!it) { side.style.display = 'none'; return; }
    const head = h('div', 'am-side-head', side);
    h('b', '', head, { marker: '@map-pin Marker', text: '@type Text', path: '@pencil Drawing', line: '@slash Line', arrow: '@move-up-right Arrow', rect: '@square Rectangle', ellipse: '@circle Ellipse', polygon: '@pentagon Area' }[it.kind] || it.kind);
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.selected = null; this.sidePanel = null; this.renderSide(); this.render(); };
    const field = (label) => { const f = h('label', 'am-field', side); h('span', '', f, label); return f; };
    const save = (patch) => this.updateItem(it.id, patch);
    const deb = (fn) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), 500); }; };

    const lab = h('input', '', field(it.kind === 'text' ? 'Text' : 'Name')); lab.value = it.label || ''; lab.placeholder = 'e.g. Roseport, Ambush, Nysa';
    lab.oninput = deb(() => save({ label: lab.value }));
    if (focusLabel) this._nameAt = Date.now(); // a new marker: type its name right away, also when the panel is drawn again after saving
    if (Date.now() - (this._nameAt || 0) < 900 && !obsidian.Platform.isMobile) setTimeout(() => { if (lab.isConnected && !side.contains(document.activeElement)) lab.focus({ preventScroll: true }); }, 60);
    const desc = h('textarea', '', field('Notes')); desc.value = it.desc || ''; desc.rows = 3;
    desc.oninput = deb(() => save({ desc: desc.value }));

    const lf = field('Linked note (place, NPC, event, session …)');
    const link = h('input', '', lf); link.value = it.link || ''; link.placeholder = 'Note name';
    const dlId = 'am-notes-' + Math.random().toString(36).slice(2, 7);
    link.setAttribute('list', dlId);
    const dl = h('datalist', '', lf); dl.id = dlId;
    [...new Set(this.app.vault.getMarkdownFiles().map((f) => f.basename))].sort().forEach((n) => { const o = h('option', '', dl); o.value = n; });
    link.onchange = () => {
      const patch = { link: link.value.trim() };
      if (it.kind === 'marker') { // linking a character note turns the marker into the matching token
        const lf2 = this.app.metadataCache.getFirstLinkpathDest(patch.link, this.sourcePath);
        const ty = lf2 && ((this.app.metadataCache.getFileCache(lf2) || {}).frontmatter || {}).type;
        const map = { pc: 'token', npc: 'npc', contact: 'npc' };
        if (ty && map[ty] && !(it.style || {}).shapeLocked) patch.style = Object.assign({}, it.style, { shape: map[ty] });
        if (!it.label && lf2) patch.label = lf2.basename;
      }
      save(patch); this.renderSide();
    };
    if (it.link) {
      const row = h('div', 'am-row', side);
      const ob = h('button', 'am-btn', row, '@external-link Open ' + it.link); ob.onclick = () => this.openLink(it.link);
      const lfile = this.app.metadataCache.getFirstLinkpathDest(String(it.link).replace(/^\[\[|\]\]$/g, ''), this.sourcePath);
      const fm = lfile && this.app.metadataCache.getFileCache(lfile) && this.app.metadataCache.getFileCache(lfile).frontmatter;
      if (fm && fm['fc-date']) h('div', 'am-note', side, 'Linked note is on the calendar: ' + fmtDate(fm['fc-date']) + (fm['fc-end'] ? ' – ' + fmtDate(fm['fc-end']) : ''));
      else if (!lfile) h('div', 'am-note am-warn', side, 'No note with this name yet – it will be created when you open the link.');
    }
    const df = field('In-game date (year-month-day, e.g. 5-01-15)');
    const date = h('input', '', df); date.value = it.date || ''; date.placeholder = '5-01-15';
    const dShow = h('div', 'am-note', side, it.date ? fmtDate(it.date) : '');
    date.oninput = deb(() => { save({ date: date.value.trim() }); dShow.textContent = date.value.trim() ? fmtDate(date.value.trim()) : ''; });

    const layf = field('Layer');
    const lsel = h('select', 'am-select', layf);
    for (const l of this.sortedLayers()) { const o = h('option', '', lsel, l.name); o.value = l.id; }
    lsel.value = it.layer; lsel.onchange = () => save({ layer: lsel.value });

    const st = it.style || {};
    const sw = h('div', 'am-row am-swatches', field('Colour'));
    PALETTE.forEach((c) => { const s = h('button', 'am-swatch' + (st.color === c ? ' is-active' : ''), sw); s.style.background = c; s.onclick = (e) => { e.preventDefault(); save({ style: Object.assign({}, st, { color: c }) }); this.renderSide(); }; });
    if (it.kind === 'marker') {
      const sp = dropPicker(field('Symbol'), 'shape', Object.keys(SHAPES), Object.values(SHAPES), (v) => { save({ style: Object.assign({}, it.style, { shape: v }) }); sp.set(v); this.renderSide(); });
      sp.set(st.shape || 'pin'); sp.el.style.color = st.color;
      if (TOKENS[(it.style || {}).shape]) {
        const pf = field('Portrait (image in the vault, optional)');
        const pi = h('input', '', pf); pi.value = it.image || ''; pi.placeholder = 'e.g. Nysa Portrait.jpg';
        const pid = 'am-imgs-' + Math.random().toString(36).slice(2, 7); pi.setAttribute('list', pid);
        const pdl = h('datalist', '', pf); pdl.id = pid;
        (this.app.vault.getFiles ? this.app.vault.getFiles() : []).filter((f) => /^(png|jpe?g|webp|gif|avif|svg)$/i.test(f.extension)).map((f) => f.name).sort().forEach((n) => { const o = h('option', '', pdl); o.value = n; });
        pi.onchange = () => save({ image: pi.value.trim() });
        const icf = field('Token icon (used when there is no portrait)');
        const auto = this.tokenIcon(Object.assign({}, it, { style: Object.assign({}, it.style, { icon: null }) }));
        const ip = picker(icf, 'charicon', Object.keys(CHAR_ICONS), Object.values(CHAR_ICONS).map((c) => c.label), (v) => { save({ style: Object.assign({}, it.style, { icon: v }) }); ip.set(v); });
        ip.set((it.style || {}).icon || auto || 'initials'); ip.el.style.color = st.color;
        if (!(it.style || {}).icon && auto) h('div', 'am-note', icf, 'Picked automatically from the linked note\'s ancestry.');
      }
    }
    if (['path', 'line', 'arrow', 'rect', 'ellipse', 'polygon'].includes(it.kind)) {
      const lineField = field('Line');
      const ds = picker(lineField, 'dash', Object.keys(DASHES), Object.values(DASHES).map((d) => d.label), (v) => { save({ style: Object.assign({}, it.style, { dash: v }) }); ds.set(v); });
      ds.set(st.dash || 'solid'); ds.el.style.color = st.color;
      const ws = picker(lineField, 'width', WIDTHS, ['Thin', 'Normal', 'Thick', 'Heavy'], (v) => { save({ style: Object.assign({}, it.style, { width: Number(v) }) }); ws.set(v); });
      ws.set(st.width || 3); ws.el.style.color = st.color;
      const row = h('div', 'am-row', side);
      if (['rect', 'ellipse', 'polygon'].includes(it.kind)) {
        const fl = h('label', 'am-check', row); const fi = h('input', '', fl); fi.type = 'checkbox'; fi.checked = !!st.fill; h('span', '', fl, 'Fill');
        fi.onchange = () => save({ style: Object.assign({}, it.style, { fill: fi.checked }) });
      }
    }
    const len = this.itemLength(it);
    if (len) h('div', 'am-note', side, 'Length: ' + len);
    if (it.kind === 'marker' && TOKENS[(it.style || {}).shape]) {
      const n = (it.trail || []).length;
      const rr = h('div', 'am-row', side);
      if (n) {
        const px = pathLen((it.trail || []).map((q) => q.pt).concat([it.pts[0]]));
        h('span', 'am-note', rr, `Route: ${n} stop${n > 1 ? 's' : ''} · ${this.fmtDist(px)}${this.travelText(px)}`);
        const cb = h('button', 'am-btn am-mini', rr, 'Clear route'); cb.onclick = () => { save({ trail: [] }); this.renderSide(); };
        const ub = h('button', 'am-btn am-mini', rr, '@undo-2 Undo last move'); ub.title = 'Put the token back on its previous stop';
        ub.onclick = () => { const tr = (it.trail || []).slice(); const last = tr.pop(); if (last) { save({ pts: [last.pt], trail: tr, date: last.date || '' }); this.renderSide(); } };
      } else h('span', 'am-note', rr, 'Drag this token to travel – its route is drawn automatically.');
    }
    const meta = h('div', 'am-meta', side);
    meta.innerHTML = `Placed by <b>${esc(it.author || '?')}</b> · ${esc(new Date(it.created || Date.now()).toLocaleString())}` + (it.editedBy && it.updated !== it.created ? `<br>Last change by <b>${esc(it.editedBy)}</b> · ${esc(new Date(it.updated).toLocaleString())}` : '');
    const row = h('div', 'am-row', side);
    const del = h('button', 'am-btn mod-warning', row, '@trash-2 Delete'); del.onclick = () => this.deleteItems([it.id]);
    const dup = h('button', 'am-btn', row, '⧉ Duplicate');
    dup.onclick = async () => { const off = 20 / this.view.s; const copy = JSON.parse(JSON.stringify(it)); this.createItem(copy.kind, copy.pts.map((q) => [q[0] + off, q[1] + off]), { label: copy.label, desc: copy.desc, link: copy.link, date: copy.date, style: copy.style, layer: copy.layer }); };
    this.positionSide();
    if (focusLabel) setTimeout(() => lab.focus({ preventScroll: true }), 30);
  }
  renderMulti(side) {
    const items = [...this.multi].map((id) => this.data.items.get(id)).filter(Boolean);
    const head = h('div', 'am-side-head', side);
    h('b', '', head, `${items.length} selected`);
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.clearMulti(); this.renderSide(); this.render(); };
    const byKind = {}; items.forEach((i) => { byKind[i.kind] = (byKind[i.kind] || 0) + 1; });
    h('div', 'am-hint', side, Object.entries(byKind).map(([k, n]) => `${n}× ${k}`).join(' · '));
    const list = h('div', 'am-multilist', side);
    items.slice(0, 40).forEach((i) => { const r = h('div', 'am-multirow', list, `${i.label || i.kind} · ${i.author || '?'}`); r.onclick = () => { this.multi.delete(i.id); this.sidePanel = this.multi.size ? 'multi' : null; this.renderSide(); this.render(); }; r.title = 'Click to remove from selection'; });
    const lf = h('label', 'am-field', side); h('span', '', lf, 'Move to layer');
    const ls = h('select', 'am-select', lf); const o0 = h('option', '', ls, '—'); o0.value = '';
    for (const l of this.sortedLayers()) { const o = h('option', '', ls, l.name); o.value = l.id; }
    ls.onchange = async () => { if (!ls.value) return; const ids = items.map((i) => i.id), L = ls.value, now = nowIso(), who = this.plugin.settings.userName;
      items.forEach((i) => { i.layer = L; }); this.render();
      await this.store.mutate((d) => ids.forEach((id) => { const c = d.items.get(id); if (c) d.items.set(id, Object.assign({}, c, { layer: L, updated: now, editedBy: who })); })); };
    const sw = h('div', 'am-row am-swatches', (() => { const f = h('label', 'am-field', side); h('span', '', f, 'Colour for all'); return f; })());
    PALETTE.forEach((c) => { const s = h('button', 'am-swatch', sw); s.style.background = c; s.onclick = async (e) => { e.preventDefault(); const ids = items.map((i) => i.id), now = nowIso(), who = this.plugin.settings.userName;
      items.forEach((i) => { i.style = Object.assign({}, i.style, { color: c }); }); this.render();
      await this.store.mutate((d) => ids.forEach((id) => { const cur = d.items.get(id); if (cur) d.items.set(id, Object.assign({}, cur, { style: Object.assign({}, cur.style, { color: c }), updated: now, editedBy: who })); })); }; });
    const row = h('div', 'am-row', side);
    const del = h('button', 'am-btn mod-warning', row, `@trash-2 Delete ${items.length}`);
    del.onclick = async () => { if (items.length < 4 || await confirm(this.app, `Delete ${items.length} markings?`, 'They disappear for everyone.', 'Delete')) { await this.deleteItems(items.map((i) => i.id)); this.clearMulti(); this.renderSide(); } };
    h('div', 'am-hint', side, 'Shift-click adds/removes single markings, Shift-drag a box adds more. Drag a selected marking to move all. Esc clears.');
  }
  renderLayers(side) {
    const head = h('div', 'am-side-head', side);
    h('b', '', head, '@layers Layers');
    const x = h('button', 'am-btn am-x', head, '@x'); x.onclick = () => { this.sidePanel = this.selected ? 'item' : null; this.renderSide(); };
    const counts = {}; for (const it of this.data.items.values()) counts[it.layer] = (counts[it.layer] || 0) + 1;
    const layers = this.sortedLayers();
    for (const l of layers) {
      const r = h('div', 'am-layer' + (l.id === this.activeLayer ? ' is-active' : ''), side);
      const vis = h('input', '', r); vis.type = 'checkbox'; vis.checked = !this.hidden.has(l.id); vis.title = 'Show / hide (only for you)';
      vis.onchange = () => { vis.checked ? this.hidden.delete(l.id) : this.hidden.add(l.id); localStorage.setItem(this.hiddenKey, JSON.stringify([...this.hidden])); this.render(); };
      const name = h('span', 'am-layer-name', r, l.name); name.title = 'Click: draw on this layer · double-click: rename';
      name.onclick = () => { this.activeLayer = l.id; this.plugin.settings.activeLayer = l.id; this.plugin.saveSettings(); this.renderSide(); };
      name.ondblclick = async () => { const n = await ask(this.app, 'Rename layer', l.name); if (n) await this.store.mutate((d) => { const L = d.layers.get(l.id); if (L) L.name = n.trim(); }); };
      h('span', 'am-count', r, String(counts[l.id] || 0));
      if (this.cfg.wiki) {
        const on = this.isWikiLayer(l);
        const wb = h('button', 'am-btn am-mini' + (on ? '' : ' am-off'), r, '@globe'); wb.title = on ? 'Shown on the website map – click to keep this layer off the website' : 'Not on the website map – click to show it there';
        wb.onclick = () => this.store.mutate((d) => { const L = d.layers.get(l.id); if (L) L.wiki = !on; });
      }
      const up = h('button', 'am-btn am-mini', r, '@arrow-up'); up.title = 'Move layer up (drawn later = on top)';
      up.onclick = () => this.store.mutate((d) => { const ls = [...d.layers.values()].sort((a, b) => (a.order || 0) - (b.order || 0)); const i = ls.findIndex((q) => q.id === l.id); if (i < ls.length - 1) { [ls[i], ls[i + 1]] = [ls[i + 1], ls[i]]; } ls.forEach((q, k) => { q.order = k; }); });
      const clr = h('button', 'am-btn am-mini', r, '@eraser'); clr.title = 'Remove everything on this layer';
      clr.onclick = async () => { if (await confirm(this.app, `Clear layer "${l.name}"?`, `Deletes all ${counts[l.id] || 0} markings on this layer – for everyone.`, 'Clear layer')) { await this.store.mutate((d) => { for (const [id, it] of d.items) if (it.layer === l.id) d.items.delete(id); }); } };
      const del = h('button', 'am-btn am-mini', r, '@trash-2'); del.title = 'Delete layer and everything on it';
      del.onclick = async () => {
        if (layers.length <= 1) { new Notice('Keep at least one layer'); return; }
        if (await confirm(this.app, `Delete layer "${l.name}"?`, `Deletes the layer and its ${counts[l.id] || 0} markings – for everyone.`, 'Delete layer')) {
          await this.store.mutate((d) => { d.layers.delete(l.id); for (const [id, it] of d.items) if (it.layer === l.id) d.items.delete(id); });
        }
      };
    }
    const add = h('button', 'am-btn am-wide', side, '＋ New layer');
    add.onclick = async () => { const n = await ask(this.app, 'New layer', '', 'e.g. Session 3 plans'); if (n) { const id = uid('L'); await this.store.mutate((d) => { d.layers.set(id, { t: 'layer', id, name: n.trim(), order: d.layers.size }); }); this.activeLayer = id; } };
    h('div', 'am-hint', side, 'Ticks hide layers only for you. Clear/delete affects everyone.' + (this.cfg.wiki ? ' The globe = layer appears on the website map (secret markers never do).' : ''));
    if (this.cfg.wiki) {
      const wbtn = h('button', 'am-btn am-wide', side, '@globe Update website map now');
      wbtn.onclick = () => this.exportWiki(true);
      h('div', 'am-hint', side, 'Also happens by itself a few seconds after you change the map. Publish the wiki afterwards to put it online.');
    }

    h('div', 'am-side-sub', side, '@user Show markings by');
    const af = h('select', 'am-select am-wide', side);
    const authors = [...new Set([...this.data.items.values()].map((i) => i.author || '?'))].sort();
    [['', 'Everyone']].concat(authors.map((a) => [a, a])).forEach(([v, t]) => { const o = h('option', '', af, t); o.value = v; });
    af.value = this.authorFilter; af.onchange = () => { this.authorFilter = af.value; this.render(); };
    const byAuthor = {}; for (const it of this.data.items.values()) byAuthor[it.author || '?'] = (byAuthor[it.author || '?'] || 0) + 1;
    h('div', 'am-hint', side, Object.entries(byAuthor).map(([a, n]) => `${a}: ${n}`).join(' · ') || 'Nothing on the map yet.');

    h('div', 'am-side-sub', side, '@calendar Today in-game');
    const tf = h('div', 'am-row', side);
    const ti = h('input', '', tf); ti.value = this.data.meta.today || ''; ti.placeholder = 'e.g. 5-01-15'; ti.style.width = '110px';
    const tl = h('span', 'am-note', tf, this.data.meta.today ? fmtDate(this.data.meta.today) : '');
    ti.onchange = async () => { const v = ti.value.trim(); tl.textContent = v ? fmtDate(v) : ''; await this.store.mutate((d) => { if (v) d.meta.today = v; else delete d.meta.today; }); };
    h('div', 'am-hint', side, 'Moved character tokens get this date – that makes routes and time travel work.');
    h('div', 'am-side-sub', side, '@ruler Scale');
    const sc = this.data.meta.scale;
    h('div', 'am-hint', side, sc ? `${Math.round(sc.pxPerUnit * 10) / 10} map px = 1 ${sc.unit}` : 'Not set – distances show in pixels.');
    const pdr = h('div', 'am-row', side); h('span', 'am-note', pdr, 'Travel per day:');
    const pdi = h('input', '', pdr); pdi.style.width = '60px'; pdi.value = this.data.meta.perDay || ''; pdi.placeholder = sc && /km/i.test(sc.unit) ? '40' : '24';
    h('span', 'am-note', pdr, (sc && sc.unit) || 'units');
    pdi.onchange = async () => { const v = Number(pdi.value.replace(',', '.')); await this.store.mutate((d) => { if (v > 0) d.meta.perDay = v; else delete d.meta.perDay; }); };
    const scb = h('button', 'am-btn am-wide', side, 'Set scale from a measurement');
    scb.onclick = async () => {
      if (!this.measure || this.measure.pts.length < 2) { new Notice('First measure a known distance with the ruler (e.g. between two towns), then click here.'); this.setTool('measure'); return; }
      const px = pathLen(this.measure.done ? this.measure.pts : this.measure.pts.slice(0, -1));
      const v = await ask(this.app, 'How far is the measured line in reality?', '', 'e.g. 50 miles  or  3 days');
      const m = v && v.trim().match(/^([\d.,]+)\s*(.*)$/);
      if (!m) return;
      const num = Number(m[1].replace(',', '.')); if (!(num > 0)) return;
      await this.store.mutate((d) => { d.meta.scale = { pxPerUnit: px / num, unit: (m[2] || 'mi').trim() }; });
      this.measure = null;
    };

    h('div', 'am-side-sub', side, '@triangle-alert Danger zone');
    const all = h('button', 'am-btn mod-warning am-wide', side, '@trash-2 Delete ALL markings');
    all.onclick = async () => {
      const n = this.data.items.size;
      if (await confirm(this.app, 'Delete all markings?', `Removes all ${n} markings on every layer – for everyone. Layers stay.`, 'Delete everything')) {
        await this.store.mutate((d) => { d.items.clear(); });
      }
    };
  }
}

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function centroid(P) { const b = bbox(P); return [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2]; }
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const sq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const segD = (p, a, b) => { const l = sq(a, b); if (!l) return sq(p, a); let t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l; t = Math.max(0, Math.min(1, t)); return sq(p, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); };
  const keep = new Array(pts.length).fill(false); keep[0] = keep[pts.length - 1] = true;
  const stack = [[0, pts.length - 1]]; const t2 = tol * tol;
  while (stack.length) { const [i, j] = stack.pop(); let md = 0, mi = -1; for (let k = i + 1; k < j; k++) { const d = segD(pts[k], pts[i], pts[j]); if (d > md) { md = d; mi = k; } } if (md > t2 && mi > 0) { keep[mi] = true; stack.push([i, mi], [mi, j]); } }
  return pts.filter((_, i) => keep[i]);
}

/* ---------------- plugin ---------------- */
const DEFAULT_SETTINGS = { userName: '', showLabels: true, lastStyle: null, activeLayer: null };
class AlthasMapPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.registerMarkdownCodeBlockProcessor('althas-map', (source, elx, ctx) => {
      const cfg = {};
      source.split('\n').forEach((line) => { const m = line.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
      ctx.addChild(new MapView(this, elx, cfg, ctx.sourcePath));
    });
    this.registerMarkdownCodeBlockProcessor('campaign-quote', async (source, elx, ctx) => {
      const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
      const box = h('div', 'am-quote', elx);
      const f = this.app.metadataCache.getFirstLinkpathDest(cfg.note || 'Quotes', ctx.sourcePath);
      if (!f) { box.textContent = `No note "${cfg.note || 'Quotes'}" found.`; return; }
      const text = await this.app.vault.cachedRead(f);
      const quotes = text.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.trim()).filter((l) => /^[-*] /.test(l) && !/^[-*] \[?\s*\]?\s*$/.test(l) && l.length > 4 && !/^[-*] (quote|zitat)\b/i.test(l)).map((l) => l.replace(/^[-*] /, ''));
      const show = () => {
        box.innerHTML = '';
        if (!quotes.length) { box.textContent = 'No quotes yet – add some to ' + f.basename + '.'; return; }
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        const body = h('div', 'am-quote-body', box);
        if (obsidian.MarkdownRenderer && obsidian.MarkdownRenderer.render) obsidian.MarkdownRenderer.render(this.app, q, body, ctx.sourcePath, this);
        else body.textContent = q;
        const b = h('button', 'am-btn am-mini am-quote-btn', box, '@shuffle'); b.title = 'Another quote'; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); show(); };
      };
      show();
    });
    this.registerMarkdownCodeBlockProcessor(DATA_LANG, (source, elx) => {
      const d = parseData('```' + DATA_LANG + '\n' + source + '\n```');
      const box = elx.createDiv ? elx.createDiv({ cls: 'am-databox' }) : h('div', 'am-databox', elx);
      const authors = new Set([...d.items.values()].map((i) => i.author));
      box.textContent = `Map data – ${d.items.size} markings on ${d.layers.size || 3} layers by ${authors.size} people. Managed by the Althas Map plugin; edit on the map.`;
    });
    this.addSettingTab(new AlthasMapSettingTab(this.app, this));
    this.scheme = new Scheme(this); this.scheme.install(); this.companion = new Companion(this); this.features = new Features(this); this.edit = new Edit(this); this.more = new More(this); this.table = new Table(this); this.companion.install(); this.features.install(); this.more.install(); this.table.install(); this.edit.install(); this.lists = new Lists(this); this.lists.install(); this.frame = new Frame(this); this.frame.install(); this.web = new Web(this); this.web.install(); this.persona = new Persona(this); this.persona.install(); this.mood = new Mood(this); this.mood.install(); this.briefs = new Briefs(this); this.briefs.install(); this.tidy = new Tidy(this); this.tidy.install(); this.sync = new Sync(this); this.sync.install(); this.cal = new Cal(this); this.cal.install(); this.safe = new Safe(this); this.safe.install();
    this.addCommand({ id: 'check-update', name: 'Check for plugin updates', callback: () => this.checkUpdate(true) });
    this.app.workspace.onLayoutReady(() => { setTimeout(() => this.checkUpdate(false), 15000); });
    this.registerInterval(window.setInterval(() => this.checkUpdate(false), 6 * 3600 * 1000));
    this.addCommand({ id: 'rebuild-chronicle', name: 'Rebuild chronicle (timeline page)', callback: () => this.buildChronicle(true) });
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.metadataCache.on('resolved', () => this.queueChronicle()));
      this.queueChronicle();
    });
  }
  // update check: looks for a newer version on GitHub and OFFERS it – nothing is installed without a click
  async checkUpdate(manual) {
    if (!manual && this.app.plugins.enabledPlugins && this.app.plugins.enabledPlugins.has('obsidian42-brat')) return; // BRAT does the updating
    const BASE = 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/';
    const get = async (f) => (await obsidian.requestUrl({ url: BASE + f + '?t=' + Date.now(), throw: true }));
    const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) > (y[i] || 0)) return true; if ((x[i] || 0) < (y[i] || 0)) return false; } return false; };
    let remote;
    try { remote = (await get('manifest.json')).json; } catch (e) { if (manual === 'ask') throw new Error('No answer from GitHub. Are you online?'); if (manual) new Notice('Update check failed – are you online?'); return; }
    const install = async () => {
      const files = {}; for (const f of ['main.js', 'styles.css', 'manifest.json']) files[f] = (await get(f)).text;
      if (!files['main.js'] || !files['main.js'].includes('AlthasMapPlugin') || JSON.parse(files['manifest.json']).id !== this.manifest.id) throw new Error('The download looks broken.');
      const dir = this.manifest.dir || (this.app.vault.configDir + '/plugins/' + this.manifest.id); for (const [f, text] of Object.entries(files)) await this.app.vault.adapter.write(dir + '/' + f, text);
      new Notice(`Althas ${remote.version} is installed and starts now.`, 5000); setTimeout(async () => { const id = this.manifest.id, P = this.app.plugins; await P.disablePlugin(id); if (P.loadManifests) await P.loadManifests(); await P.enablePlugin(id); }, 800);
    };
    if (manual === 'ask') return remote && newer(remote.version, this.manifest.version) ? { version: remote.version, install } : null;
    if (!remote || !newer(remote.version, this.manifest.version)) { if (manual) new Notice('Althas is up to date (' + this.manifest.version + ')'); return; }
    if (!manual && this._offered === remote.version) return;
    this._offered = remote.version;
    const n = new Notice('', 0);
    const box = n.noticeEl || n.messageEl; if (!box) return;
    box.empty ? box.empty() : (box.innerHTML = '');
    h('div', '', box, `Althas update available: ${this.manifest.version} → ${remote.version}`);
    const row = h('div', 'alt-update-row', box);
    const yes = h('button', 'mod-cta', row, 'Install'); const no = h('button', '', row, 'Later');
    no.onclick = (e) => { e.stopPropagation(); n.hide(); };
    yes.onclick = async (e) => {
      e.stopPropagation(); yes.disabled = true; yes.textContent = 'Installing …';
      try { await install(); n.hide();
      } catch (err) { console.error(err); yes.textContent = 'Failed – try again'; yes.disabled = false; }
    };
  }
  queueChronicle() { clearTimeout(this._chronT); this._chronT = setTimeout(() => this.buildChronicle(false).catch((e) => console.error('Althas Map: chronicle failed', e)), 4000); }
  // fills a note with `chronicle: auto` in its frontmatter with every dated note of the calendar, in in-game order.
  // Only notes marked dg-publish get a link (the page is for the website); sessions appear by name only.
  async buildChronicle(manual) {
    const mc = this.app.metadataCache;
    const files = this.app.vault.getMarkdownFiles();
    const targets = files.filter((f) => ((mc.getFileCache(f) || {}).frontmatter || {}).chronicle === 'auto');
    if (!targets.length) { if (manual) new Notice('No note with "chronicle: auto" in its properties.'); return; }
    for (const target of targets) {
      const tfm = mc.getFileCache(target).frontmatter;
      const cal = tfm['chronicle-calendar'] || 'Althas';
      const pubOnly = tfm['chronicle-public'] !== false;
      const E = [];
      for (const f of files) {
        if (f === target || /(^|\/)Templates?\//.test(f.path)) continue;
        const fm = (mc.getFileCache(f) || {}).frontmatter;
        if (!fm || fm['fc-calendar'] !== cal) continue;
        const d = dayIdx(fm['fc-date']); if (d === null) continue;
        const pub = fm['dg-publish'] === true || fm['dg-publish'] === 'true';
        const session = fm.type === 'session';
        if (pubOnly && !pub && !session) continue;
        const end = dayIdx(fm['fc-end']);
        E.push({ d, end: end !== null && end > d ? end : null, name: String(fm['fc-display-name'] || f.basename), file: f.basename, link: pub || !pubOnly, type: fm.type || '', session, num: Number(fm.session), summary: (pub || !pubOnly) && fm.summary ? String(fm.summary).replace(/\s+/g, ' ') : '' });
      }
      E.sort((a, b) => a.d - b.d || (b.session - a.session) || a.name.localeCompare(b.name));
      let md = '';
      if (!E.length) md = '_Nothing dated yet._\n';
      let lastMonth = null;
      for (const e of E) {
        const y = Math.floor(e.d / 360), m = Math.floor((e.d - y * 360) / 30), day = e.d - y * 360 - m * 30 + 1;
        const key = y + '-' + m;
        if (key !== lastMonth) { md += `${lastMonth === null ? '' : '\n'}### ${MONTHS[m]} ${y} AA\n`; lastMonth = key; }
        let when = String(day);
        if (e.end !== null) { const y2 = Math.floor(e.end / 360), m2 = Math.floor((e.end - y2 * 360) / 30), d2 = e.end - y2 * 360 - m2 * 30 + 1; when += '–' + d2 + (m2 !== m || y2 !== y ? ' ' + MONTHS[m2] : ''); }
        const title = e.session ? (e.link ? `[[${e.file}|Session ${isNaN(e.num) ? '' : e.num}]]` : `Session ${isNaN(e.num) ? '' : e.num} played`) : (e.link ? `[[${e.file}|${e.name}]]` : e.name);
        md += `- **${when}** · ${title}${e.summary ? ' – ' + e.summary : ''}\n`;
      }
      const START = '<!-- chronicle:start -->', END = '<!-- chronicle:end -->';
      const block = START + '\n' + md.trimEnd() + '\n' + END;
      const cur = await this.app.vault.read(target);
      const i = cur.indexOf(START), j = cur.indexOf(END);
      const next = i >= 0 && j > i ? cur.slice(0, i) + block + cur.slice(j + END.length) : cur.replace(/\s*$/, '') + '\n\n' + block + '\n';
      if (next !== cur) await this.app.vault.process(target, () => next);
      if (manual) new Notice('Chronicle updated (' + E.length + ' entries)');
    }
  }
  async saveSettings() { await this.saveData(this.settings); }
}

// ===================== Althas companion: headers, dashboards, automation =====================
// Appended to main.js by build.sh. Uses obsidian, h(), dayIdx, idxToDate, MONTHS, parseData, writeBlock, serialize, ask, confirm from above.

const PUBLIC_TYPES = new Set(['npc', 'location', 'nation', 'event', 'lore', 'quest', 'item']);
const TYPE_INFO = {
  npc: { icon: 'user', label: 'NPC' }, pc: { icon: 'drama', label: 'Player character' }, nation: { icon: 'flag', label: 'Nation' },
  location: { icon: 'map-pin', label: 'Place' }, event: { icon: 'calendar-days', label: 'Event' }, session: { icon: 'dices', label: 'Session' },
  quest: { icon: 'compass', label: 'Quest' }, item: { icon: 'gem', label: 'Loot' }, lore: { icon: 'scroll-text', label: 'Lore' },
  rumor: { icon: 'message-circle-question', label: 'Rumor' }, favour: { icon: 'handshake', label: 'Favour' }, contact: { icon: 'contact', label: 'Contact' },
  countdown: { icon: 'hourglass', label: 'Countdown' }, live: { icon: 'zap', label: 'Live notes' },
  party: { icon: 'users', label: 'Our party' }, frame: { icon: 'flag', label: 'Campaign frame' }, map: { icon: 'map', label: 'Map' },
  index: { icon: 'library', label: 'Overview' }, 'wiki-home': { icon: 'book-open', label: 'Wiki' }, credits: { icon: 'image', label: 'Credits' },
  letter: { icon: 'mail', label: 'Letter' }, clock: { icon: 'timer', label: 'Clock' }, courier: { icon: 'newspaper', label: 'Newspaper' }, market: { icon: 'coins', label: 'Information market' },
  readme: { icon: 'book-open', label: 'Guide' }, setup: { icon: 'book-open', label: 'Guide' }, tool: { icon: 'dices', label: 'Tool' },
  secrets: { icon: 'lock', label: 'Spoilers' }, secret: { icon: 'lock', label: 'Secret' }, 'pc-private': { icon: 'drama', label: 'Private character notes' },
  'dm-briefings': { icon: 'inbox', label: 'From the players, for you' }, 'dm-briefing': { icon: 'send', label: 'Only for the DM' },
  'pc-story': { icon: 'scroll-text', label: 'Backstory' }, reputation: { icon: 'scale', label: 'Standing' }, moodboard: { icon: 'image', label: 'Moodboard' },
  'party-note': { icon: 'users', label: 'Private note' }, 'npc-private': { icon: 'user', label: 'Private contact' }, note: { icon: 'scroll-text', label: 'Note' }, nations: { icon: 'flag', label: 'Five Banners Burning' }, 'dm-screen': { icon: 'shield', label: 'Rules at a glance' },
};
const NO_HEADER = new Set(['home', 'home-dm', 'briefing']); // these have their own big picture (althas-hero)
// The picture a note gets when it has no `banner:` of its own. Names are files in Assets/Banners (without " Banner.jpg").
const ART = {
  npc: 'People', pc: 'The Party', party: 'The Party', session: ['Mapmaker', 'Campaign Start', 'Five Banners', 'Parlay Point', 'Moonlit Sea', 'Breakwater Sound'],
  event: 'Armistice', lore: 'Chronicle', quest: 'Night Quay', item: 'Old Ledger', rumor: 'Night Quay', favour: 'Card Sharps', contact: 'Card Sharps',
  countdown: 'Lightning Valley', live: 'Quotes', frame: 'Five Banners', map: 'Mapmaker', index: 'Chronicle', secrets: 'Alchemist', secret: 'Alchemist',
  'pc-private': 'Beacon Heights', 'pc-story': 'Moonlit Sea', reputation: 'Council', moodboard: 'Nysa', 'party-note': 'The Party', 'npc-private': 'Card Sharps',
  letter: 'Old Ledger', clock: 'Lightning Valley', courier: 'Council', market: 'Card Sharps', readme: 'Quiet Harbour', setup: 'Quiet Harbour', tool: 'Quiet Harbour', note: 'Moonlit Sea', nations: 'Five Banners', 'dm-screen': 'Last Fortress',
};
const ART_PLACE = [[/port|harbou?r|dock|town|city|settlement|village/, 'Roseport'], [/fort|keep|castle|outpost|tower/, 'Last Fortress'], [/mount|peak|height|hill/, 'Mount Arvold'], [/forest|wood/, 'Sempiternal Woods'],
  [/lake|river/, 'Shimmerlake'], [/bay|cove|coast|headland/, 'Sunset Cove'], [/sea|ocean|sound/, 'Breakwater Sound'], [/isle|island/, 'Stonelayer Isle'], [/field|farm|plain/, 'Blessed Fields'], [/valley/, 'Lightning Valley'], [/ruin|temple|church|chapel/, 'Faintwatch']];
const TONE = {
  alive: 'good', dead: 'bad', missing: 'warn', unknown: 'mute', captured: 'warn',
  friendly: 'good', allied: 'good', neutral: 'mute', wary: 'warn', unfriendly: 'warn', hostile: 'bad', enemy: 'bad',
  open: 'info', done: 'good', failed: 'bad', true: 'good', false: 'bad', partly: 'warn',
  high: 'bad', medium: 'warn', low: 'mute',
};
const fmtDay = (s) => { const i = dayIdx(s); if (i === null) return ''; const y = Math.floor(i / 360), m = Math.floor((i - y * 360) / 30), d = i - y * 360 - m * 30 + 1; return `${d} ${MONTHS[m]} ${y} AA`; };
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const safeName = (s) => String(s).replace(/[\\/:#^[\]|*"<>?]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
const asList = (v) => (v === undefined || v === null || v === '' ? [] : Array.isArray(v) ? v.filter((x) => x !== null && x !== '') : [v]);
const linkText = (v) => { const m = String(v).match(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/); return m ? { path: m[1].trim(), alias: (m[2] || m[1].split('/').pop()).trim() } : null; };
const linksIn = (s) => [...String(s).matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]+)?\]\]/g)].map((m) => m[1].trim());
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const hue = (s) => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) % 360; return x; };


// ---------- what can be created, and where it lives ----------
const KINDS_NEW = {
  npc: { label: 'Person (NPC)', icon: 'user', shared: '03 World/NPCs', fm: (n) => ({ type: 'npc', portrait: '', faction: [], location: '', role: '', attitude: 'neutral', status: 'alive', secret: false }), body: '## What the party knows\n- \n\n## Notes\n- \n' },
  location: { label: 'Place', icon: 'map-pin', shared: '03 World/Locations', fm: () => ({ type: 'location', nation: '', region: '', kind: '', visited: false, secret: false }), body: '## What it is like\n- \n\n## Visits\n' },
  quest: { label: 'Quest / lead', icon: 'compass', shared: '04 Quests & Plans/Quests', fm: () => ({ type: 'quest', status: 'open', giver: '', faction: [], reward: '', started: today(), secret: false }), body: '## What we know\n- \n\n## Progress\n' },
  item: { label: 'Loot / item', icon: 'gem', shared: '04 Quests & Plans/Loot', fm: () => ({ type: 'item', holder: '', found_in: '', found_at: '', value: '', secret: false }), body: '## Where we got it\n- \n\n## What we know about it\n- \n\n## Who carries it\n- \n' },
  event: { label: 'Event (with date)', icon: 'calendar-days', shared: '03 World/Events', date: true, fm: (n, d) => ({ type: 'event', 'fc-calendar': 'Althas', 'fc-date': d, 'fc-end': d, 'fc-category': 'events', 'fc-display-name': n, importance: 'medium', secret: false }), body: '## What happened\n- \n' },
  clock: { label: 'Clock (fills up)', icon: 'timer', shared: '04 Quests & Plans/Clocks', fm: () => ({ type: 'clock', progress: 0, size: 6, done: false }), body: '## What happens when it is full\n- \n' },
  letter: { label: 'Letter (sealed)', icon: 'mail', shared: '04 Quests & Plans/Letters', fm: () => ({ type: 'letter', from: '', to: 'The party', nation: '', sealed: false }), body: 'Write the letter here. Then pick a seal at the top and press "Seal the letter".\n' },
  lore: { label: 'Lore / history', icon: 'scroll-text', shared: '03 World/Lore', fm: () => ({ type: 'lore', secret: false }), body: '' },
  rumor: { label: 'Rumor (private)', icon: 'message-circle-question', priv: 'Rumors', fm: () => ({ type: 'rumor', source: '', about: [], heard_in: '', heard_on: today(), truth: 'unknown', value: '', sold_to: [] }), body: '' },
  favour: { label: 'Favour (private)', icon: 'handshake', priv: 'Favours', fm: () => ({ type: 'favour', who: '', direction: 'they owe me', size: 'small', since: today(), redeemed: false }), body: '## What happened\n- \n' },
  contact: { label: 'Contact (private)', icon: 'contact', priv: 'Contacts', fm: (n) => ({ type: 'contact', npc: `[[${n}]]`, faction: [], location: '', relationship: '', attitude: 'friendly', debt: '', status: 'alive' }), body: '## How I know them\n- \n' },
  countdown: { label: 'Countdown (private)', icon: 'hourglass', priv: 'Countdowns', fm: () => ({ type: 'countdown', nation: '', kind: '', progress: 0, size: 6, done: false }), body: '## What happens when it runs out\n- \n' },
  mynpc: { label: 'My notes on an NPC (private)', icon: 'user-round', priv: 'NPCs', fm: (n) => ({ type: 'npc-private', about: `[[${n}]]` }), body: '## What I know\n- \n\n## What I think of them\n- \n' },
  secret: { label: 'Secret (private)', icon: 'lock', priv: 'Secrets', fm: () => ({ type: 'secret', teaser: '', known_by: [] }), body: '- \n' },
};
const kindTitle = (k) => (k === 'mynpc' ? 'My notes on an NPC' : 'New ' + KINDS_NEW[k].label[0].toLowerCase() + KINDS_NEW[k].label.slice(1).replace(/ \((?:private|NPC|with date|fills up)\)/, ''));
const yamlOf = (o) => Object.entries(o).map(([k, v]) => Array.isArray(v) ? (v.length ? `${k}:\n` + v.map((x) => `  - ${JSON.stringify(x)}`).join('\n') : `${k}: []`) : `${k}: ${v === '' ? '' : typeof v === 'string' && /[\[:#{}"']|^\s|\s$/.test(v) ? JSON.stringify(v) : v}`).join('\n');

class KindModal extends Modal {
  constructor(app, opts) { super(app); this.o = opts; }
  ask() { return new Promise((res) => { this.res = res; this.open(); }); }
  onOpen() {
    const { contentEl: c, o } = this; c.addClass('alt-kind-modal');
    c.createEl('h3', { text: o.title || 'New' });
    let name = o.name || '', date = o.date || '';
    if (!o.fixedName) { const inp = c.createEl('input', { type: 'text' }); inp.addClass('alt-kind-name'); inp.placeholder = 'Name'; inp.value = name; inp.oninput = () => (name = inp.value); setTimeout(() => inp.focus(), 30); }
    const dwrap = c.createDiv({ cls: 'alt-kind-date' }); dwrap.hide && dwrap.hide(); dwrap.style.display = 'none';
    const dinp = dwrap.createEl('input', { type: 'text' }); dinp.placeholder = 'In-game date, e.g. 5-01-15'; dinp.value = date; const dlab = dwrap.createDiv({ cls: 'alt-finish-date' });
    dinp.oninput = () => { date = dinp.value; dlab.setText(fmtDay(date)); }; dlab.setText(fmtDay(date));
    const pick = (k) => {
      const K = KINDS_NEW[k]; if (!name.trim()) { new Notice('Give it a name first'); return; }
      if (K.date && dayIdx(date) === null) { dwrap.style.display = ''; dinp.focus(); new Notice('When did it happen? e.g. 5-01-15'); return; }
      this.done = true; this.close(); this.res({ kind: k, name: name.trim(), date });
    };
    if (o.only) { // the kind is already clear: a name is enough
      if (KINDS_NEW[o.only].date) dwrap.style.display = ''; c.querySelectorAll('input').forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); pick(o.only); } }));
      const b = c.createDiv({ cls: 'am-modal-buttons' }).createEl('button', { cls: 'mod-cta', text: 'Create' }); b.onclick = () => pick(o.only); return;
    }
    const grid = c.createDiv({ cls: 'alt-kind-grid' });
    const groups = [['Party (Shared)', Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].shared)], ['Private (only you)', this.o.priv || Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].priv)]];
    for (const [title, keys] of groups) {
      grid.createDiv({ cls: 'alt-kind-group', text: title });
      for (const k of keys) {
        const K = KINDS_NEW[k]; const b = grid.createEl('button', { cls: 'alt-kind-btn' }); setIco(b, K.icon); h('span', '', b, K.label.replace(' (private)', ''));
        b.onclick = () => pick(k);
      }
    }
    if (o.allowPlain) { const p = c.createEl('button', { cls: 'alt-kind-plain', text: 'Just a normal note' }); p.onclick = () => { this.done = true; this.close(); this.res({ kind: null }); }; }
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.res(undefined); }
}

class Companion {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get s() { return this.plugin.settings; }
  fm(f) { return (f && (this.app.metadataCache.getFileCache(f) || {}).frontmatter) || null; }
  files() { const y = this.plugin.sync, l = this.app.vault.getMarkdownFiles(); return y && y.players.length ? l.filter((f) => !y.hides(f.path)) : l; } // the DM's vault can hold the players' private folders
  isTemplate(f) { return /(^|\/)Templates?\//.test(f.path); }

  // ---------- where things live ----------
  sharedRoot() {
    const home = this.files().find((f) => f.basename === 'Home (Party)');
    return home ? (home.parent && home.parent.path !== '/' ? home.parent.path : '') : null;
  }
  campaignRoot() { const s = this.sharedRoot(); if (s === null) return null; const i = s.lastIndexOf('/'); return i < 0 ? '' : s.slice(0, i); }
  join(...p) { return obsidian.normalizePath(p.filter((x) => x !== '' && x !== null && x !== undefined).join('/')); }
  privateRoot() {
    if (this.s.privateFolder && this.app.vault.getAbstractFileByPath(this.s.privateFolder)) return this.s.privateFolder;
    const shared = this.sharedRoot(); if (shared === null) return null;
    const base = this.campaignRoot();
    for (const f of this.files()) {
      if (f.path.startsWith(shared + '/') || this.isTemplate(f) || /Setup\//.test(f.path)) continue;
      const fm = this.fm(f); if (!fm || fm.type !== 'home' || !/^Home \(/.test(f.basename)) continue;
      const rel = base ? f.path.slice(base.length + 1) : f.path;
      const top = rel.split('/')[0]; if (rel.split('/').length < 2 || top === 'Players') continue;
      return this.join(base, top);
    }
    return null;
  }
  // the private area a note belongs to: mine, or for the DM the one of the player whose folder it is in
  rootFor(path) { const base = this.campaignRoot(), pre = base ? base + '/Players/' : 'Players/'; return path && path.startsWith(pre) && path.slice(pre.length).includes('/') ? pre + path.slice(pre.length).split('/')[0] : this.privateRoot(); }
  // rumors, favours, contacts and countdowns are only offered to whoever keeps folders for them
  trader() { const r = this.privateRoot(); return r === null || !!(this.findFolder(r, 'Rumors') || this.findFolder(r, 'Favours')); }
  privKinds() { const t = this.trader(), r = this.privateRoot(); return Object.keys(KINDS_NEW).filter((k) => KINDS_NEW[k].priv && (k === 'secret' || (k === 'countdown' && r !== null && this.findFolder(r, 'Countdowns')) || (k === 'mynpc') !== t)); }
  filesIn(root) { return root === null ? [] : this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(root + '/') && !this.isTemplate(f)); } // also a player's folder, which files() leaves out
  findFolder(root, name) {
    const r = this.app.vault.getAbstractFileByPath(root); if (!r || !r.children) return null;
    const want = String(name).toLowerCase();
    const stack = [r];
    while (stack.length) { const d = stack.shift(); for (const c of d.children || []) if (c.children) { if (c.name.toLowerCase().replace(/^\d+\s+/, '') === want) return c.path; stack.push(c); } }
    return null;
  }
  async ensureFolder(p) { if (!p) return; if (this.app.vault.getAbstractFileByPath(p)) return; const parts = p.split('/'); let cur = ''; for (const x of parts) { cur = cur ? cur + '/' + x : x; if (!this.app.vault.getAbstractFileByPath(cur)) { try { await this.app.vault.createFolder(cur); } catch (e) { /* exists */ } } } }
  async privDir(name) { const root = this.privateRoot(); if (root === null) return null; return this.findFolder(root, name) || (await this.ensureFolder(this.join(root, name)), this.join(root, name)); }
  uniquePath(dir, name) { let p = this.join(dir, name + '.md'), i = 2; while (this.app.vault.getAbstractFileByPath(p)) p = this.join(dir, `${name} ${i++}.md`); return p; }
  resolve(link, from) { const l = linkText(link) || { path: String(link) }; return this.app.metadataCache.getFirstLinkpathDest(l.path, from || ''); }
  open(path) { this.app.workspace.openLinkText(path, '', false); }

  // ---------- 1. pretty note headers ----------
  initHeaders() {
    const p = this.plugin;
    const refresh = () => this.queueHeaders();
    p.registerEvent(this.app.workspace.on('layout-change', () => { refresh(); this.readingAll(); })); this.app.workspace.onLayoutReady(() => this.readingAll());
    p.registerEvent(this.app.workspace.on('active-leaf-change', () => { refresh(); this.readingAll(); }));
    p.registerEvent(this.app.workspace.on('file-open', () => { refresh(); this.readingAll(); }));
    p.registerEvent(this.app.metadataCache.on('changed', refresh));
    p.registerInterval(window.setInterval(() => { this.applyHeaders(true); this.cardIcons(document.body); }, 1500));
    p.register(() => document.querySelectorAll('.alt-header').forEach((e) => { const k = e.closest('.markdown-preview-sizer, .cm-sizer'); if (k) k._altHd = null; e.remove(); }));
    refresh();
  }
  // Pages that draw themselves (home, map, cards, tables, sheets) open in reading view, so nobody sees raw code. Notes you write in stay as they are.
  // It happens once per visit: after a click on the pencil the page stays in editing until another note is opened in that tab.
  async isPage(f) {
    if (this.isTemplate(f)) return false; const t = await this.app.vault.cachedRead(f), y = (t.match(/^---\n([\s\S]*?)\n---/) || [])[1] || '', type = (y.match(/^type:\s*"?([\w-]+)/m) || [])[1] || '';
    if (type === 'live') return false; if (['home', 'home-dm', 'wiki-home', 'readme', 'setup', 'credits', 'moodboard', 'briefing'].includes(type) || /^\s*-\s*"?dashboard"?\s*$/m.test(y) || /^cssclasses:.*\bdashboard\b/m.test(y) || /^chronicle:\s*\S/m.test(y)) return true;
    return /^(?:> ?)*```(?:althas-|daggerforge-|base\b|js-engine|dataview|campaign-quote)/m.test(t) || /^(?:> ?)+\[!grid\]/m.test(t) || /<iframe\s/.test(t);
  }
  async readingLeaf(leaf, again) {
    const v = leaf && leaf.view, f = v && v.getViewType && v.getViewType() === 'markdown' && v.file; if (leaf && !f) leaf._altPath = null; if (!f || f.extension !== 'md' || this.s.readPages === false || leaf._altPath === f.path) return; leaf._altPath = f.path;
    const page = await this.isPage(f); if (leaf.view !== v || v.file !== f) { if (leaf._altPath === f.path) leaf._altPath = null; setTimeout(() => this.readingLeaf(leaf).catch(console.error), 150); return; } const st = leaf.getViewState(), mode = st.state && st.state.mode;
    const to = page && mode === 'source' ? 'preview' : !page && leaf._altRead && mode === 'preview' ? 'source' : null; leaf._altRead = page ? leaf._altRead || to === 'preview' : false;
    // a canvas, a board or the Homepage plugin may set the mode once more, a moment later
    if (!again && (to || page)) setTimeout(() => { const w = leaf.view; if (w && w.file && w.file.path === f.path && leaf._altPath === f.path && w.getMode && w.getMode() !== (page ? 'preview' : to)) { leaf._altPath = null; this.readingLeaf(leaf, true).catch(console.error); } }, 450);
    if (!to) return;
    st.state.mode = to; await leaf.setViewState(st, { focus: leaf === this.app.workspace.activeLeaf });
  }
  readingAll() { this.app.workspace.iterateAllLeaves((l) => { this.readingLeaf(l).catch(console.error); }); }
  queueHeaders() { clearTimeout(this._hT); this._hT = setTimeout(() => this.applyHeaders(false), 60); }
  applyHeaders(onlyMissing) {
    if (this.s.headers === false) return;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view; if (!v || v.getViewType() !== 'markdown' || !v.file) return;
      const f = v.file, fm = this.fm(f);
      const type = this.headerType(f, fm);
      const title = type ? this.titleOf(f) : '';
      const sig = type ? JSON.stringify(fm) + f.path + title : '';
      // the only "# Heading" is already the big title: hide that line (class on the view, because the editor redraws its lines)
      v.containerEl.toggleClass('alt-sealed', type === 'letter' && fm.sealed === true); v.containerEl.toggleClass('alt-letter', type === 'letter' && fm.sealed !== true);
      v.containerEl.toggleClass('alt-h1-shown', !!type && this.hasTitleHeading(f));
      if (type) try { this.leaveTitle(v, f); } catch (e) { console.error(e); }
      v.containerEl.toggleClass('alt-headed', !!type);
      if (type) v.containerEl.setAttr('data-alt-type', type); else v.containerEl.removeAttribute('data-alt-type');
      // the header shows the name, so the note's own "# Name" heading is hidden (it comes back while you edit that line)
      v.containerEl.querySelectorAll('.alt-dup-title').forEach((e) => { if (!type) e.removeClass('alt-dup-title'); });
      if (type) {
        const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const h1 = v.containerEl.querySelector('.markdown-preview-sizer h1');
        if (h1 && [norm(f.basename), norm(title)].includes(norm(h1.textContent))) { const blk = h1.closest('.markdown-preview-sizer > div') || h1; blk.addClass('alt-dup-title'); }
        const line = [...v.containerEl.querySelectorAll('.cm-content > .HyperMD-header-1')].find((l) => [norm(f.basename), norm(title)].includes(norm(l.textContent.replace(/^#\s*/, ''))));
        if (line) line.addClass('alt-dup-title');
      }
      const hosts = [...v.containerEl.querySelectorAll('.cm-sizer, .markdown-preview-sizer')];
      for (const host of hosts) {
        const all = this.headersIn(host), old = all.find((e) => e.dataset.sig === sig) || all[0]; all.forEach((e) => { if (e !== old) e.remove(); }); // never two
        if (!type) { host._altHd = null; if (old) old.remove(); continue; }
        if (old && old.dataset.sig === sig) continue;
        if (onlyMissing && old && old.dataset.path === f.path) continue;
        const hd = this.buildHeader(f, fm || {}, type, title); hd.dataset.sig = sig; hd.dataset.path = f.path; host._altHd = hd; host._altFor = f.path;
        if (old) old.replaceWith(hd); else this.placeHeader(host, hd);
        this.keepHeader(host, v);
      }
    });
  }
  headersIn(host) { return [...host.querySelectorAll(':scope > .alt-header, :scope > .mod-header > .alt-header')]; }
  placeHeader(host, hd) {
    this.headersIn(host).forEach((e) => { if (e !== hd) e.remove(); });
    // reading view: inside Obsidian's own note header, which survives every redraw
    const own = host.matches('.markdown-preview-sizer') && host.querySelector(':scope > .mod-header'); if (own) { own.append(hd); return; }
    const inl = host.querySelector(':scope > .inline-title') || host.querySelector(':scope > .mod-header');
    if (inl) inl.insertAdjacentElement('afterend', hd); else host.prepend(hd);
  }
  // Obsidian throws the header out whenever it redraws a note (every save). Put it back before anything is painted, or the page jumps.
  keepHeader(host, v) {
    if (host._altMo) return;
    host._altMo = new MutationObserver(() => { const hd = host._altHd; if (hd && !host.contains(hd) && host.isConnected && v.file && v.file.path === host._altFor) this.placeHeader(host, hd); });
    host._altMo.observe(host, { childList: true }); this.plugin.register(() => { host._altHd = null; host._altMo.disconnect(); });
  }
  chipLinks(row, values, from, cls) {
    for (const v of asList(values)) {
      const l = linkText(v);
      if (l) { const a = h('a', 'alt-chip internal-link ' + (cls || ''), row, l.alias); a.setAttr('data-href', l.path); a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(l.path, from, e.metaKey || e.ctrlKey); }; }
      else h('span', 'alt-chip ' + (cls || ''), row, String(v));
    }
  }
  badge(row, text, tone) { if (text === undefined || text === null || text === '') return; const b = h('span', 'alt-badge tone-' + (tone || TONE[String(text).toLowerCase()] || 'mute'), row, String(text)); return b; }
  field(grid, label, values, from, cls) {
    const vals = asList(values); if (!vals.length) return;
    const cell = h('div', 'alt-field' + (cls ? ' ' + cls : ''), grid); h('div', 'alt-field-label', cell, label); const row = h('div', 'alt-field-val', cell);
    this.chipLinks(row, vals, from);
  }
  imgFor(value, from) {
    const l = linkText(value) || (value ? { path: String(value) } : null); if (!l) return null;
    const f = this.app.metadataCache.getFirstLinkpathDest(l.path, from); return f ? this.app.vault.getResourcePath(f) : null;
  }
  embeddedImage(f, kind) {
    const c = this.app.metadataCache.getFileCache(f) || {};
    for (const e of c.embeds || []) { if (new RegExp('\\|\\s*' + kind + '\\s*\\]\\]$').test(e.original)) { const t = this.app.metadataCache.getFirstLinkpathDest(e.link, f.path); if (t) return this.app.vault.getResourcePath(t); } }
    return null;
  }
  headerType(f, fm) {
    if (this.isTemplate(f) || (fm && (fm['kanban-plugin'] || fm['excalidraw-plugin']))) return null;
    const t = fm && fm.type; if (t && NO_HEADER.has(t)) return null;
    if (t && Object.prototype.hasOwnProperty.call(TYPE_INFO, t)) return t;
    const inside = (r) => r !== null && r !== '' && f.path.startsWith(r + '/');
    return inside(this.sharedRoot()) || inside(this.privateRoot()) ? 'note' : null;
  }
  // a note with exactly one "# Heading" at its top uses that as its title, otherwise the file name
  // a freshly opened note has its cursor on the (hidden) title line, which would make that line visible again: start below it
  leaveTitle(v, f) {
    const cm = v.editor && v.editor.cm; if (!cm || !cm.state || v._altCursor === f.path) return; v._altCursor = f.path;
    if (!this.hasTitleHeading(f)) return; const doc = cm.state.doc, h = this.app.metadataCache.getFileCache(f).headings[0], sel = cm.state.selection.main;
    let n = h.position.start.line + 1; if (n > doc.lines || !sel.empty || doc.lineAt(sel.head).number > n) return;
    // only onto an empty line: a cursor inside a code block or heading would show its raw text
    for (let k = n + 1; k <= Math.min(doc.lines, n + 3); k++) if (!doc.line(k).text.trim()) { cm.dispatch({ selection: { anchor: doc.line(k).from } }); return; }
    if (!cm.hasFocus) return; cm.contentDOM.blur();
  }
  hasTitleHeading(f) { const hs = (this.app.metadataCache.getFileCache(f) || {}).headings || []; return hs.length > 0 && hs[0].level === 1 && hs.filter((x) => x.level === 1).length === 1; }
  titleOf(f) {
    return this.hasTitleHeading(f) ? this.app.metadataCache.getFileCache(f).headings[0].heading.replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/[*_`]/g, '') : f.basename;
  }
  art(name) { const x = this.app.metadataCache.getFirstLinkpathDest(name + ' Banner.jpg', ''); return x ? this.app.vault.getResourcePath(x) : null; }
  bannerFor(f, fm, type) {
    if (fm.banner === false || fm.banner === 'none') return null;
    const own = this.imgFor(fm.banner, f.path) || this.embeddedImage(f, 'banner'); if (own) return own;
    const via = { session: [fm.location], npc: [fm.location, ...asList(fm.faction)], contact: [fm.npc, ...asList(fm.faction)], countdown: [fm.nation] }[type] || [];
    for (const l of via) { if (!l) continue; const g = this.resolve(l, f.path); const b = g && this.imgFor((this.fm(g) || {}).banner, g.path); if (b) return b; }
    let a = ART[type];
    if (type === 'location') { const k = String(fm.kind || '').toLowerCase(), hit = ART_PLACE.find(([re]) => re.test(k)); a = hit ? hit[1] : 'Campaign Start'; }
    if (Array.isArray(a)) a = a[Math.abs(Number(fm.session) || 0) % a.length];
    return (a && this.art(a)) || this.art('Althas');
  }
  buildHeader(f, fm, type, title) {
    const info = TYPE_INFO[type], from = f.path;
    const box = document.createElement('div'); box.className = `alt-header alt-type-${type}`;
    box.setAttr('contenteditable', 'false');
    const banner = this.bannerFor(f, fm, type);
    if (banner) { box.addClass('has-banner'); const b = h('div', 'alt-banner', box); b.style.backgroundImage = `url("${banner}")`; }
    const main = h('div', 'alt-main', box);
    const portrait = ['npc', 'pc', 'contact'].includes(type) ? (this.imgFor(fm.portrait, from) || this.embeddedImage(f, 'portrait') || (type === 'contact' && fm.npc ? this.npcPortrait(fm.npc, from) : null)) : null;
    if (['npc', 'pc', 'contact'].includes(type)) {
      const av = h('div', 'alt-avatar', main);
      if (portrait) av.style.backgroundImage = `url("${portrait}")`;
      else { av.addClass('alt-initials'); av.style.setProperty('--h', hue(f.basename)); av.textContent = f.basename.split(/\s+/).filter((w) => /^[A-ZÄÖÜ]/.test(w)).slice(0, 2).map((w) => w[0]).join('') || f.basename.slice(0, 2); }
    } else { setIco(h('div', 'alt-icon', main), info.icon); }
    const body = h('div', 'alt-body', main);
    const top = h('div', 'alt-top', body);
    h('span', 'alt-kind', top, info.label);
    h('div', 'alt-title', body, title || f.basename);
    const pb = h('a', 'alt-props-btn', box, '@sliders-horizontal'); pb.title = 'Show / hide properties';
    pb.onclick = (e) => { e.preventDefault(); this.toggleProps(); }; this.plugin.edit.button(f, type, box);
    const sub = h('div', 'alt-sub', body);
    const grid = h('div', 'alt-grid', box);
    const add = (label, v, cls) => this.field(grid, label, v, from, cls);
    switch (type) {
      case 'npc':
        this.badge(top, fm.status); this.badge(top, fm.attitude);
        if (fm.role) sub.textContent = fm.role;
        add('Faction', fm.faction); add('Where', fm.location); add('First seen', fm.first_seen);
        break;
      case 'pc':
        if (fm.level) this.badge(top, 'Level ' + fm.level, 'info');
        sub.textContent = [fm.class && (fm.class + (fm.subclass ? ' – ' + fm.subclass : '')), [fm.ancestry, fm.community].filter(Boolean).join(' · ')].filter(Boolean).join('  ·  ');
        add('Player', fm.player); add('Home', fm.nation); add('Domains', fm.domains);
        break;
      case 'nation':
        sub.textContent = fm.government || '';
        add('Allied', fm.allied, 'rel-allied'); add('Friendly', fm.friendly, 'rel-friendly'); add('Unfriendly', fm.unfriendly, 'rel-unfriendly'); add('Enemies', fm.enemies, 'rel-enemies'); add('Nemeses', fm.nemeses, 'rel-nemeses');
        break;
      case 'location':
        if (fm.visited === true) this.badge(top, 'visited', 'good'); else if (fm.visited === false) this.badge(top, 'not visited', 'mute');
        sub.textContent = [fm.kind, fm.region].filter(Boolean).join(' · ');
        add('Nation', fm.nation);
        break;
      case 'event': case 'lore': {
        this.badge(top, fm.importance);
        const a = fmtDay(fm['fc-date']), b = fmtDay(fm['fc-end']);
        sub.textContent = a ? (b && b !== a ? `${a} – ${b}` : a) : '';
        if (fm['fc-category']) this.badge(top, fm['fc-category'], 'info');
        break;
      }
      case 'session': {
        const n = Number(fm.session);
        sub.textContent = [fmtDay(fm['fc-date']), fm.date && 'played ' + fm.date].filter(Boolean).join('   ·   ');
        if (fm.summary) h('div', 'alt-summary', body, fm.summary); else { const a = h('a', 'alt-summary alt-todo', body, 'Write what happened'); a.onclick = (e) => { e.preventDefault(); this.plugin.edit.open(f); }; }
        add('Where', fm.location); add('Met', fm.npcs); add('Quests', fm.quests);
        const sess = this.sessions();
        const nav = h('div', 'alt-nav', box);
        const prev = sess.filter((x) => x.n < n).pop(), next = sess.find((x) => x.n > n);
        if (prev) { const a = h('a', 'alt-navbtn', nav, '@chevron-left ' + prev.f.basename); a.onclick = () => this.open(prev.f.path); }
        h('span', 'alt-spacer', nav);
        if (next) { const a = h('a', 'alt-navbtn alt-next', nav, '@chevron-right ' + next.f.basename); a.onclick = () => this.open(next.f.path); }
        if (!prev && !next) nav.remove();
        break;
      }
      case 'quest': this.badge(top, fm.status); add('Given by', fm.giver); add('Faction', fm.faction); add('Reward', fm.reward); break;
      case 'item': if (fm.holder) this.badge(top, 'carried', 'good'); else this.badge(top, 'nobody carries it', 'warn'); add('Carried by', fm.holder || fm.owner); add('Got it in', fm.found_in); add('Found at', fm.found_at); add('Worth', fm.value); break;
      case 'rumor': this.badge(top, fm.truth === 'unknown' ? 'unverified' : fm.truth, fm.truth === 'unknown' ? 'warn' : undefined); add('Source', fm.source); add('About', fm.about); add('Heard in', fm.heard_in); add('Worth', fm.value); add('Sold to', fm.sold_to); break;
      case 'favour': {
        const mine = /they owe/i.test(fm.direction || '');
        this.badge(top, mine ? 'they owe me' : 'I owe them', mine ? 'good' : 'warn'); this.badge(top, fm.size, fm.size === 'life debt' ? 'bad' : 'info');
        if (fm.redeemed === true) this.badge(top, 'redeemed', 'mute');
        add('Who', fm.who); add('Since', fm.since); break;
      }
      case 'contact': this.badge(top, fm.attitude); sub.textContent = fm.relationship || ''; add('NPC', fm.npc); add('Where', fm.location); add('Faction', fm.faction); add('Debt', fm.debt); break;
      case 'countdown': {
        const p = Number(fm.progress) || 0, s = Number(fm.size) || 6;
        const bar = h('div', 'alt-progress', body); const fill = h('div', 'alt-progress-fill', bar); fill.style.width = Math.min(100, (p / s) * 100) + '%';
        sub.textContent = `${p} / ${s}` + (fm.kind ? ' · ' + fm.kind : ''); add('Nation', fm.nation); break;
      }
      case 'live': {
        if (fm.session) { this.badge(top, 'done', 'good'); add('Became', fm.session); }
        else { sub.textContent = 'Scribble during play. Afterwards one click sorts everything into the right notes.'; }
        const nav = h('div', 'alt-nav', box);
        const b = h('button', 'mod-cta alt-cta', nav, fm.session ? '@refresh-cw Sort again into a new session' : '@flag Finish session – sort everything');
        b.onclick = () => this.finishSession(f);
        break;
      }
    }
    const feat = this.plugin.features;
    if (feat) { if (type === 'letter') { add('From', fm.from); add('To', fm.to); feat.letterHeader(f, fm, box); } if (type === 'npc') feat.posterButton(f, fm, box); if (this.plugin.table && ['npc', 'pc', 'location', 'nation', 'item', 'event', 'letter', 'lore'].includes(type)) this.plugin.table.sendButton(f, box); feat.mood(null, f, fm, box); }
    if (!grid.childElementCount) grid.remove();
    if (!sub.textContent) sub.remove();
    return box;
  }
  npcPortrait(npc, from) { const f = this.resolve(npc, from); if (!f) return null; const fm = this.fm(f); return (fm && this.imgFor(fm.portrait, f.path)) || this.embeddedImage(f, 'portrait'); }
  sessions() {
    return this.files().filter((f) => !this.isTemplate(f) && (this.fm(f) || {}).type === 'session').map((f) => ({ f, n: Number(this.fm(f).session), fm: this.fm(f) })).filter((x) => !isNaN(x.n)).sort((a, b) => a.n - b.n);
  }

  toggleProps(on) { const b = document.body; b.toggleClass('alt-show-props', on === undefined ? !b.hasClass('alt-show-props') : on); }

  // ---------- auto-filled properties (derived from links, so nobody has to type them) ----------
  queueAutoProps() { clearTimeout(this._apT); this._apT = setTimeout(() => this.autoProps().catch((e) => console.error('Althas: auto properties', e)), 8000); }
  async autoProps() {
    if (!this.settled()) return;
    if (this.s.autoProps === false) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const RL = this.app.metadataCache.resolvedLinks || {};
    const inShared = (f) => f.path.startsWith(shared + '/') && !this.isTemplate(f);
    const sess = this.sessions().filter((s) => inShared(s.f));
    const typeOf = (p) => { const f = this.app.vault.getAbstractFileByPath(p); return f && (this.fm(f) || {}).type; };
    const L = (f) => `[[${f.basename}]]`;
    const same = (a, b) => JSON.stringify(asList(a).map(String).sort()) === JSON.stringify(asList(b).map(String).sort());
    const seen = new Map(); // path -> [session numbers]
    for (const s of sess) {
      const targets = Object.keys(RL[s.f.path] || {}).filter((p) => p !== s.f.path);
      const files = targets.map((p) => this.app.vault.getAbstractFileByPath(p)).filter((f) => f instanceof TFile && inShared(f));
      const npcs = files.filter((f) => typeOf(f.path) === 'npc').map(L).sort();
      const quests = files.filter((f) => typeOf(f.path) === 'quest').map(L).sort();
      const places = files.filter((f) => typeOf(f.path) === 'location');
      for (const f of files) { if (!seen.has(f.path)) seen.set(f.path, []); seen.get(f.path).push(s); }
      const fm = s.fm;
      const upd = {};
      if (!same(fm.npcs, npcs) && npcs.length) upd.npcs = npcs;
      if (!same(fm.quests, quests) && quests.length) upd.quests = quests;
      if (!fm.location && places.length) upd.location = L(places[0]);
      if (Object.keys(upd).length) await this.app.fileManager.processFrontMatter(s.f, (x) => Object.assign(x, upd));
    }
    for (const [p, list] of seen) {
      const f = this.app.vault.getAbstractFileByPath(p), fm = this.fm(f) || {};
      list.sort((a, b) => a.n - b.n);
      const first = L(list[0].f), last = L(list[list.length - 1].f), upd = {};
      if (fm.type === 'npc' || fm.type === 'quest') {
        if (String(fm.last_seen || '') !== last) upd.last_seen = last;
        if (fm.type === 'npc' && (!fm.first_seen || /^\d{4}-\d\d-\d\d$/.test(String(fm.first_seen)))) upd.first_seen = first;
        if (fm.type === 'npc' && !fm.location) { const loc = list[list.length - 1].fm.location; if (loc) upd.location = loc; }
      } else if (fm.type === 'location') {
        if (fm.visited !== true) upd.visited = true;
        if (String(fm.last_visited || '') !== last) upd.last_visited = last;
      } else continue;
      if (Object.keys(upd).length) await this.app.fileManager.processFrontMatter(f, (x) => Object.assign(x, upd));
    }
  }

  // ---------- nav pills: ```althas-nav  (Label | Note | icon) ----------
  navBlock(source, el, ctx) {
    const box = h('div', 'alt-navrow', el);
    for (const line of source.split('\n')) {
      const [label, target, icon] = line.split('|').map((x) => (x || '').trim()); if (!label) continue;
      const a = h('a', 'alt-pill', box); if (icon) setIco(a, icon); h('span', '', a, label);
      a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(target || label, ctx.sourcePath, e.metaKey || e.ctrlKey); };
    }
  }
  // ---------- icons on dashboard cards: > [!card|blue|icon-dices] ----------
  cardIcons(el) {
    el.querySelectorAll('.callout[data-callout-metadata*="icon-"]').forEach((c) => {
      const m = (c.getAttribute('data-callout-metadata') || '').match(/icon-([a-z0-9-]+)/); const ic = c.querySelector(':scope > .callout-title > .callout-icon');
      if (m && ic && (ic.dataset.alt !== m[1] || ic._alt !== ic.firstElementChild)) { ic.innerHTML = ''; if (obsidian.setIcon) obsidian.setIcon(ic, m[1]); ic.dataset.alt = m[1]; ic._alt = ic.firstElementChild; } // Obsidian may draw its own icon over it
    });
  }


  // ---------- hero header for dashboards: ```althas-hero ----------
  async heroBlock(source, el, ctx) {
    const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2].replace(/^\[\[|\]\]$/g, ''); });
    const box = h('div', 'alt-hero', el);
    const paint = () => { const img = cfg.image && this.app.metadataCache.getFirstLinkpathDest(cfg.image, ctx.sourcePath); if (img) box.style.backgroundImage = `url("${this.app.vault.getResourcePath(img)}")`; return !!img; };
    if (!paint() && cfg.image) { const child = new obsidian.MarkdownRenderChild(el), name = cfg.image.split('/').pop(); child.registerEvent(this.app.vault.on('create', (f) => { if (f.name === name) setTimeout(paint, 300); })); ctx.addChild(child); }
    if (cfg.position) box.style.backgroundPosition = cfg.position;
    const inner = h('div', 'alt-hero-inner', box);
    if (cfg.kicker) h('div', 'alt-hero-kicker', inner, cfg.kicker);
    h('div', 'alt-hero-title', inner, cfg.title || '');
    if (cfg.subtitle) h('div', 'alt-hero-sub', inner, cfg.subtitle);
    if (cfg.quote) {
      const qf = this.app.metadataCache.getFirstLinkpathDest(cfg.quote, ctx.sourcePath);
      if (qf) {
        const text = await this.app.vault.cachedRead(qf);
        const qs = text.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.trim()).filter((l) => /^[-*] /.test(l) && l.length > 4).map((l) => l.replace(/^[-*] /, '').replace(/\s*\(\[\[[^\]]+\]\]\)\s*$/, ''));
        if (qs.length) {
          const row = h('div', 'alt-hero-quote', inner);
          const q = h('span', '', row);
          const show = () => { q.textContent = qs[Math.floor(Math.random() * qs.length)].replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2'); };
          show();
          if (qs.length > 1) { const b = h('a', 'alt-hero-shuffle', row, '@shuffle'); b.title = 'Another quote'; b.onclick = (e) => { e.preventDefault(); show(); }; }
        }
      }
    }
  }

  // ---------- 2. dashboard tiles: ```althas-stats ----------
  statsBlock(source, el, ctx) {
    const cfg = {}; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) cfg[m[1].toLowerCase()] = m[2]; });
    const want = (cfg.show || 'next, today, sessions, quests, questions, npcs').split(/[,\s]+/).filter(Boolean);
    const box = h('div', 'alt-stats', el);
    if (want.includes('next') && this.plugin.cal) this.plugin.cal.card(el);
    const render = () => {
      box.empty();
      const all = this.files().filter((f) => !this.isTemplate(f));
      const shared = this.sharedRoot(), priv = this.rootFor(ctx.sourcePath);
      const of = (t, root) => (priv !== null && root === priv ? this.filesIn(priv) : all).filter((f) => (this.fm(f) || {}).type === t && (root === undefined || root === null || f.path.startsWith(root + '/')));
      const tile = (icon, big, label, target, tone) => {
        const t = h('div', 'alt-tile' + (tone ? ' tone-' + tone : ''), box);
        setIco(h('div', 'alt-tile-icon', t), icon); h('div', 'alt-tile-big' + (String(big).length > 7 ? ' is-text' : ''), t, String(big)); h('div', 'alt-tile-label', t, label);
        if (typeof target === 'function') { t.addClass('is-link'); t.title = 'Click to change'; t.onclick = target; }
        else if (target) { t.addClass('is-link'); t.onclick = (e) => { const own = /\.base$/.test(target) && priv && this.app.vault.getFiles().find((f) => f.name === target && f.path.startsWith(priv + '/')); this.app.workspace.openLinkText(own ? own.path : target, ctx.sourcePath, e.metaKey || e.ctrlKey); }; }
      };
      const sess = this.sessions();
      for (const w of want) {
        if (w === 'next') {
          const home = all.find((f) => f.basename === 'Home (Party)'); const v = home && (this.fm(home) || {}).next_session;
          if (!v) { tile('calendar-clock', '—', 'next session: set date', () => new NextModal(this.plugin.cal).open(), 'mute'); continue; }
          const d = new Date(String(v).slice(0, 10) + 'T00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
          const days = Math.round((d - now) / 864e5);
          tile('calendar-clock', days === 0 ? 'Today!' : days === 1 ? 'Tomorrow' : days < 0 ? `${-days} d ago` : `in ${days} d`, 'next · ' + d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + (/^\d\d:\d\d$/.test(this.fm(home).next_time || '') ? ', ' + this.fm(home).next_time : ''), () => new NextModal(this.plugin.cal).open(), days >= 0 && days <= 1 ? 'good' : undefined);
        } else if (w === 'today') {
          const d = fmtDay(this.todayIngame());
          tile('sun-moon', d ? d.replace(/ \d+ AA$/, '') : '—', d ? 'in-game · year ' + d.match(/(\d+) AA$/)[1] + ' AA' : 'in-game date: set', () => new DateModal(this, 'ingame').open());
        } else if (w === 'sessions') tile('dices', sess.length, 'sessions played', sess.length ? sess[sess.length - 1].f.path : null);
        else if (w === 'quests') tile('compass', of('quest', shared).filter((f) => String(this.fm(f).status || 'open').trim().startsWith('open')).length, 'open quests', 'Quests.base');
        else if (w === 'questions') {
          const q = all.find((f) => f.basename === 'Open Questions'); let n = 0;
          if (q) { const c = this.app.metadataCache.getFileCache(q) || {}; n = (c.listItems || []).filter((li) => li.task === ' ').length; }
          tile('circle-help', n, 'open questions', 'Open Questions');
        } else if (w === 'npcs') tile('users', of('npc', shared).length, 'people met', 'People');
        else if (w === 'places') tile('map-pin', of('location', shared).filter((f) => this.fm(f).visited === true).length, 'places visited', 'Althas Map');
        else if (w === 'favours') {
          const fs = of('favour', priv).filter((f) => this.fm(f).redeemed !== true);
          const mine = fs.filter((f) => /they owe/i.test(this.fm(f).direction || '')).length;
          tile('handshake', `${mine} / ${fs.length - mine}`, 'owed to me / I owe', 'Favours.base', mine > fs.length - mine ? 'good' : undefined);
        } else if (w === 'rumors') tile('message-circle-question', of('rumor', priv).filter((f) => this.fm(f).truth === 'unknown').length, 'rumors to sell', 'Rumors.base');
        else if (w === 'countdowns') { const n = of('countdown', priv).filter((f) => this.fm(f).done !== true).length; tile('hourglass', n, 'countdowns running', 'Countdowns.base', n ? 'warn' : undefined); }
        else if (w === 'contacts') tile('contact', of('contact', priv).length, 'contacts', 'Contacts.base');
      }
    };
    render();
    const child = new obsidian.MarkdownRenderChild(el);
    child.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(child._t); child._t = setTimeout(render, 500); }));
    ctx.addChild(child);
  }


  // ---------- create anything in the right place ----------
  async createKind(kind, name, date, existing) {
    this.plugin.tidy.mine(12);
    const K = KINDS_NEW[kind]; const shared = this.sharedRoot();
    let dir;
    if (K.shared) { if (shared === null) { new Notice('Shared folder not found'); return null; } dir = this.join(shared, K.shared); }
    else dir = await this.privDir(K.priv);
    if (!dir) { new Notice('No private folder yet'); return null; }
    await this.ensureFolder(dir);
    const fm = K.fm(name, date);
    const text = `---\n${yamlOf(fm)}\ntags:\n  - ${kind === 'mynpc' ? 'private' : kind}\n---\n# ${name}\n\n${K.body}`;
    if (existing) {
      const target = this.uniquePath(dir, safeName(name));
      await this.app.vault.modify(existing, text);
      if (existing.path !== target) await this.app.fileManager.renameFile(existing, target);
      return existing;
    }
    const f = await this.app.vault.create(this.uniquePath(dir, safeName(name)), text);
    await this.app.workspace.getLeaf(false).openFile(f);
    return f;
  }
  async quickNew(kind) {
    const r = await new KindModal(this.app, { priv: this.privKinds(), title: kind ? kindTitle(kind) : 'Create something new', only: kind, date: this.todayIngame() }).ask();
    if (!r || !r.kind) return;
    const f = await this.createKind(kind || r.kind, r.name, r.date); if (f) await this.plugin.edit.fresh(f);
  }
  todayIngame() { const o = (this.fm(this.partyHome()) || {}).today_ingame; if (dayIdx(o) !== null) return String(o); const s = this.sessions(); return (s.length && s[s.length - 1].fm['fc-date']) || ''; }
  partyHome() { return this.files().find((f) => f.basename === 'Home (Party)') || null; }
  async setNextSession(v, more) { const h = this.partyHome(); if (h) await this.app.fileManager.processFrontMatter(h, (x) => { x.next_session = v || null; for (const k in more || {}) if (more[k] === null) delete x[k]; else x[k] = more[k]; }); }
  async setTodayIngame(v) {
    const h = this.partyHome(); if (h) await this.app.fileManager.processFrontMatter(h, (x) => { x.today_ingame = v; });
    const m = this.files().find((f) => f.basename === 'Althas Map'); if (m) await this.app.vault.process(m, (t) => { const d = parseData(t); d.meta = d.meta || {}; d.meta.today = v; return writeBlock(t, serialize(d)); });
  }
  // clicking a not-yet-existing [[link]] makes an empty note – ask what it is and put it where it belongs
  async classifyNew(f) {
    if (!this.settled()) return;
    if (this.s.askNewNotes === false || !(f instanceof TFile) || f.extension !== 'md') return;
    await new Promise((r) => setTimeout(r, 400));
    if (!this.app.vault.getAbstractFileByPath(f.path)) return;
    if ((await this.app.vault.read(f)).trim() !== '') return;
    const active = this.app.workspace.getActiveFile(); if (!active || active.path !== f.path) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const base = this.campaignRoot(), priv = this.privateRoot();
    const dir = f.parent ? f.parent.path : '';
    const loose = dir === '' || dir === '/' || dir === base || dir === shared || (priv && dir === priv);
    if (!loose) return;
    const r = await new KindModal(this.app, { priv: this.privKinds(), title: `What is "${f.basename}"?`, name: f.basename, fixedName: true, allowPlain: true, date: this.todayIngame() }).ask();
    if (!r || !r.kind) return;
    await this.createKind(r.kind, f.basename, r.date, f);
  }
  actionsBlock(source, el) {
    let box = h('div', 'alt-actions', el);
    const items = source.split('\n').map((l) => l.trim()).filter(Boolean);
    for (const it of items) {
      let label, icon, fn;
      if (it === 'intro') { label = 'Previously on …'; icon = 'clapperboard'; fn = () => this.plugin.features.playIntro(); }
      else if (it === 'live') { label = 'Live notes'; icon = 'zap'; fn = () => this.startLive(); }
      else if (it === 'new') { label = 'New …'; icon = 'plus'; fn = () => this.quickNew(); }
      else if (KINDS_NEW[it]) { label = KINDS_NEW[it].label.replace(' (private)', ''); icon = KINDS_NEW[it].icon; fn = () => this.quickNew(it); }
      else if (it === 'mine') { label = 'My area'; icon = 'lock'; fn = () => { const r = this.privateRoot(), f = r !== null && this.files().find((x) => x.path.startsWith(r + '/') && (this.fm(x) || {}).type === 'home'); if (f) this.open(f.path); else new Notice('Your private area is not there yet. Restart Obsidian and tell it who you are.'); }; }
      else if (it === 'map') { label = 'Map'; icon = 'map'; fn = () => this.open('Althas Map'); }
      else if (it === 'briefing') { label = 'Briefing'; icon = 'key-round'; fn = () => this.open('Briefing'); }
      else if (it.includes('|')) { const [l, target, ic] = it.split('|').map((x) => x.trim()); label = l; icon = ic || 'file-text'; fn = (e) => this.app.workspace.openLinkText(target || l, '', e && (e.metaKey || e.ctrlKey)); }
      else if (it === '---') { h('span', 'alt-action-sep', box); continue; }
      else if (/^more\b/i.test(it)) { const b = h('button', 'alt-action is-link', box), m = h('div', 'alt-actions alt-more', el); setIco(b, 'chevron-down'); h('span', '', b, it.replace(/^more:?\s*/i, '') || 'More'); m.style.display = 'none'; b.onclick = (e) => { e.preventDefault(); const on = m.style.display === 'none'; m.style.display = on ? '' : 'none'; b.classList.toggle('is-open', on); }; box = m; continue; }
      else continue;
      const b = h('button', 'alt-action' + (it === 'live' ? ' is-primary' : it.includes('|') ? ' is-link' : ''), box); setIco(b, icon); h('span', '', b, label);
      b.onclick = (e) => { e.preventDefault(); fn(e); };
    }
  }

  // ---------- 3. live notes and "finish session" ----------
  // tonight's live note: the unfinished one from today or last night, otherwise a new one
  async liveNote() {
    const dir = await this.privDir('Live'); if (!dir) { new Notice('No private folder found.'); return null; }
    const now = new Date(), iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, days = [iso(now)]; if (now.getHours() < 9) days.push(iso(new Date(now.getTime() - 86400000)));
    const open = this.files().filter((f) => f.path.startsWith(dir + '/') && (this.fm(f) || {}).type === 'live' && !(this.fm(f) || {}).session && days.includes(String((this.fm(f) || {}).date || '').slice(0, 10))).sort((a, b) => (b.stat.mtime || 0) - (a.stat.mtime || 0))[0]; if (open) return open;
    await this.ensureFolder(dir); const d = new Date(), name = `Live – ${today()}`, p = this.uniquePath(dir, name);
    return this.app.vault.create(p, `---\ntype: live\ndate: ${today()}\ntags:\n  - live\n---\n# Live – ${d.getDate()}.${d.getMonth() + 1}.\n\n> [!tip] Scribble fast, one line per thing. Write names as [[links]]. After the session press **Finish session** at the top – everything gets sorted.\n\n## People\n- \n\n## Places\n- \n\n## Leads & quests\n- \n\n## Loot / gold\n- \n\n## Quotes\n- \n\n## Questions for next time\n- \n\n${this.trader() ? '## Rumors & secrets (private)\n- \n\n## Favours (private)\n- \n' : '## Just for me\n- \n'}`);
  }
  async startLive() { const f = await this.liveNote(); if (f) await this.app.workspace.getLeaf(false).openFile(f); }
  parseLive(text) {
    const KINDS = [['own', /just for me|nur für mich/i], ['questions', /question|frage|❓/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['people', /people|leute|personen|\bnpc|👤/i], ['places', /place|\borte?\b|📍/i], ['leads', /lead|quest|auftrag|🎯/i], ['loot', /loot|gold|beute|💰/i], ['quotes', /quote|zitat|💬/i], ['rumors', /rumou?r|gerücht|secret|geheim|🤫/i], ['favours', /favou?r|gefallen|🤝/i], ['happened', /happen|passiert|story|📝/i]];
    const out = {}; let cur = 'happened';
    for (const raw of text.replace(/^---[\s\S]*?\n---\n/, '').split('\n')) {
      const hm = raw.match(/^#{2,3}\s+(.*)$/);
      if (hm) { cur = (KINDS.find(([, re]) => re.test(hm[1])) || ['happened'])[0]; continue; }
      const m = raw.match(/^\s*(?:[-*+]|\d+\.)\s+(?:\[[ x]\]\s+)?(.*\S)\s*$/); if (!m) continue;
      (out[cur] = out[cur] || []).push(m[1]);
    }
    return out;
  }
  async finishSession(live) {
    const shared = this.sharedRoot(); if (shared === null) { new Notice('Home (Party) not found – is the Shared folder there?'); return; }
    this.plugin.tidy.mine(600); const L = this.parseLive(await this.app.vault.read(live)); await this.plugin.table.mergeLog(L);
    const sess = this.sessions(), last = sess[sess.length - 1];
    const mapNote = this.files().find((f) => f.basename === 'Althas Map');
    let mapToday = null; if (mapNote) { const d = parseData(await this.app.vault.cachedRead(mapNote)); mapToday = d.meta && d.meta.today; }
    const answers = await new FinishModal(this.app, {
      num: last ? last.n + 1 : 1, title: '', date: mapToday || (last && last.fm['fc-date']) || '5-01-01',
      summary: '', next: '', counts: L, trader: this.trader(),
    }).ask();
    if (!answers) return;
    const num = Number(answers.num), tag = `Session ${String(num).padStart(2, '0')}`;
    const sname = safeName(tag + (answers.title ? ' – ' + answers.title : ''));
    const sdir = this.join(shared, '01 Sessions'); await this.ensureFolder(sdir);
    const spath = this.uniquePath(sdir, sname), sbase = spath.split('/').pop().replace(/\.md$/, ''), slink = `[[${sbase}]]`;
    const created = [], updated = [];
    const npcs = [...new Set((L.people || []).flatMap(linksIn))], places = [...new Set((L.places || []).flatMap(linksIn))], quests = [...new Set((L.leads || []).flatMap(linksIn))];
    // --- shared notes: people, places, quests
    const touch = async (name, dir, fmLines, sectionTitle, line) => {
      let f = this.resolve(name, spath);
      if (!f) {
        await this.ensureFolder(dir);
        const p = this.join(dir, safeName(name.split('/').pop()) + '.md');
        if (this.app.vault.getAbstractFileByPath(p)) f = this.app.vault.getAbstractFileByPath(p);
        else { f = await this.app.vault.create(p, `---\n${fmLines.join('\n')}\n---\n# ${name.split('/').pop()}\n\n## ${sectionTitle}\n- ${slink}: ${line}\n`); created.push(f.basename); return f; }
      }
      await this.app.vault.process(f, (t) => {
        const entry = `- ${slink}: ${line}`; if (t.includes(entry)) return t;
        const lines = t.split('\n');
        const hi = lines.findIndex((l) => new RegExp('^##\\s+' + sectionTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$').test(l));
        if (hi < 0) return t.replace(/\s*$/, '\n\n') + `## ${sectionTitle}\n${entry}\n`;
        let end = lines.findIndex((l, i) => i > hi && /^#{1,2}\s/.test(l)); if (end < 0) end = lines.length;
        let ins = end; while (ins > hi + 1 && /^\s*([-*]\s*)?$/.test(lines[ins - 1])) ins--;
        const tail = lines.slice(ins, end).filter((l) => !/^\s*[-*]\s*$/.test(l));
        return [...lines.slice(0, ins), entry, ...tail, ...lines.slice(end)].join('\n');
      });
      updated.push(f.basename); return f;
    };
    const lineFor = (arr, name) => (arr || []).filter((l) => linksIn(l).includes(name)).map((l) => { const own = new RegExp('^\\s*\\[\\[' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\|[^\\]]*)?\\]\\]\\s*[:–—-]?\\s*'); return l.replace(own, '').replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1'); }).join(' · ');
    for (const n of npcs) await touch(n, this.join(shared, '03 World/NPCs'), ['type: npc', 'portrait: ', 'faction: []', 'location: ' + (places[0] ? `"[[${places[0]}]]"` : ''), 'role: ', 'attitude: neutral', 'status: alive', `first_seen: "${slink}"`, 'secret: false', 'tags:', '  - npc'], 'What the party knows', lineFor(L.people, n));
    for (const n of places) { const f = await touch(n, this.join(shared, '03 World/Locations'), ['type: location', 'nation: ', 'region: ', 'kind: ', 'visited: true', 'secret: false', 'tags:', '  - location'], 'Visits', lineFor(L.places, n)); if (f) await this.app.fileManager.processFrontMatter(f, (fm) => { if (fm.type === 'location') fm.visited = true; }); }
    const loot = [...new Set((L.loot || []).flatMap(linksIn))].filter((n) => { const f = this.resolve(n, spath); return !f || (this.fm(f) || {}).type === 'item' || !f; });
    for (const n of loot) await touch(n, this.join(shared, '04 Quests & Plans/Loot'), ['type: item', 'holder: ', `found_in: "${slink}"`, 'found_at: ' + (places[0] ? `"[[${places[0]}]]"` : ''), 'value: ', 'secret: false', 'tags:', '  - loot'], 'Where we got it', lineFor(L.loot, n));
    for (const n of quests) await touch(n, this.join(shared, '04 Quests & Plans/Quests'), ['type: quest', 'status: open', 'giver: ', 'faction: []', 'reward: ', `started: ${today()}`, 'secret: false', 'tags:', '  - quest'], 'Progress', lineFor(L.leads, n));
    // --- questions & quotes
    const qf = this.files().find((f) => f.basename === 'Open Questions');
    if (qf && (L.questions || []).length) { await this.app.vault.process(qf, (t) => t.replace(/\n- \[ \] *\n/g, '\n').replace(/\s*$/, '\n') + L.questions.map((q) => `- [ ] ${q} (${slink})`).join('\n') + '\n'); updated.push('Open Questions'); }
    const quf = this.files().find((f) => f.basename === 'Quotes');
    if (quf && (L.quotes || []).length) { await this.app.vault.process(quf, (t) => t.replace(/\s*$/, '\n') + L.quotes.map((q) => `- ${q} (${slink})`).join('\n') + '\n'); updated.push('Quotes'); }
    // --- private: rumors & favours
    const privMade = [];
    const me = this.s.userName || 'me';
    for (const r of L.rumors || []) {
      const dir = await this.privDir('Rumors'); if (!dir) break;
      const who = linksIn(r)[0];
      const title = safeName(r.replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').split(/\s+/).slice(0, 7).join(' ')) || 'Rumor';
      const f = await this.app.vault.create(this.uniquePath(dir, title), `---\ntype: rumor\nsource: ${who ? `"[[${who}]]"` : ''}\nabout: []\nheard_in: "${slink}"\nheard_on: ${today()}\ntruth: unknown\nvalue: \nsold_to: []\ntags:\n  - rumor\n---\n# ${title}\n\n${r}\n`);
      privMade.push(f.basename);
    }
    for (const r of L.favours || []) {
      const dir = await this.privDir('Favours'); if (!dir) break;
      const who = linksIn(r)[0];
      const mine = /owes? me|schuldet mir|schulden mir|in my debt|they owe/i.test(r) || !/i owe|ich schulde|we owe|wir schulden/i.test(r);
      const big = /life|leben/i.test(r) ? 'life debt' : /big|gro(ß|ss)/i.test(r) ? 'big' : 'small';
      const f = await this.app.vault.create(this.uniquePath(dir, safeName(`${who ? who.split('/').pop() : 'Someone'} – ${mine ? 'owes me' : 'I owe'}`)), `---\ntype: favour\nwho: ${who ? `"[[${who}]]"` : ''}\ndirection: ${mine ? 'they owe me' : 'I owe them'}\nsize: ${big}\nsince: ${today()}\nredeemed: false\ntags:\n  - favour\n---\n# ${who ? who.split('/').pop() : 'Favour'} – ${mine ? 'owes me' : 'I owe'}\n\nRedeemed: \`INPUT[toggle:redeemed]\`\n\n## What happened\n- ${r} (${slink})\n`);
      privMade.push(f.basename);
    }
    // --- the session note
    const prev = last ? last.f : null;
    const bl = (arr) => (arr && arr.length ? arr.map((x) => '- ' + x).join('\n') : '- ');
    const fmq = (arr) => (arr.length ? '\n' + arr.map((x) => `  - "[[${x}]]"`).join('\n') : ' []');
    let body = `---\ntype: session\nsession: ${num}\nfc-calendar: Althas\nfc-date: ${answers.date}\nfc-category: sessions\nfc-display-name: Session ${num}\ndate: ${today()}\nlocation: ${places[0] ? `"[[${places[0]}]]"` : ''}\nnpcs:${fmq(npcs)}\nquests:${fmq(quests)}\nsummary: ${JSON.stringify(answers.summary || '')}\nscribe: ${me}\ntags:\n  - session\n---\n# ${sbase}\n\n`;
    if (prev) { body += `> [!quote]- Previously on… [[${prev.basename}]]\n` + (this.fm(prev).summary ? `> **${this.fm(prev).summary}**\n>\n` : '') + `> ![[${prev.basename}#Hooks & open threads]]\n\n`; }
    body += `## Recap\n${answers.summary ? '- ' + answers.summary : '- '}\n\n## What happened\n${bl([...(L.happened || []), ...(L.places || [])])}\n\n## NPCs met\n${bl(L.people)}\n\n## Loot / gold\n${bl(L.loot)}\n\n## Hooks & open threads\n${bl(L.leads)}\n\n## Questions raised\n${bl(L.questions)}\n\n## Political shifts\n- \n`;
    const sfile = await this.app.vault.create(spath, body); await this.plugin.table.clearLog();
    await this.app.fileManager.processFrontMatter(live, (fm) => { fm.session = slink; });
    // --- in-game today on the map, next session date
    if (mapNote && answers.date) {
      await this.app.vault.process(mapNote, (text) => { const d = parseData(text); d.meta = d.meta || {}; d.meta.today = answers.date; return writeBlock(text, serialize(d)); });
    }
    const home = this.files().find((f) => f.basename === 'Home (Party)');
    if (home) await this.app.fileManager.processFrontMatter(home, (fm) => { if (answers.next) fm.next_session = answers.next; if (answers.date) fm.today_ingame = answers.date; });
    await this.app.workspace.getLeaf(false).openFile(sfile);
    new Notice(`${sbase} written.\n${created.length ? 'New: ' + created.join(', ') + '\n' : ''}${updated.length ? 'Updated: ' + [...new Set(updated)].join(', ') + '\n' : ''}${privMade.length ? 'Private: ' + privMade.length + ' rumors / favours' : ''}`, 12000);
    if (this.s.autoPublish !== false && this.canPublish()) setTimeout(() => this.publishWebsite(true), 8000);
  }

  // ---------- 4. website: publish flags + push ----------
  isPublicCandidate(f) {
    const shared = this.sharedRoot(); if (shared === null || !f.path.startsWith(shared + '/')) return false;
    const rel = f.path.slice(shared.length + 1);
    if (/^(99 System|01 Sessions)\//.test(rel) || /(^|\/)(Secrets?|Templates?)\//i.test(rel)) return false;
    return true;
  }
  async autoFlag(f) {
    if (!this.settled()) return;
    if (this.s.autoPublishFlags === false || !(f instanceof TFile) || f.extension !== 'md' || !this.isPublicCandidate(f)) return;
    const fm = this.fm(f); if (!fm || !PUBLIC_TYPES.has(fm.type)) return;
    const secret = fm.secret === true || fm.secret === 'true' || asList(fm.tags).some((t) => /^#?secret$/i.test(t));
    const want = !secret;
    const has = Object.prototype.hasOwnProperty.call(fm, 'dg-publish');
    if (secret && fm['dg-publish'] === true) await this.app.fileManager.processFrontMatter(f, (x) => { x['dg-publish'] = false; });
    else if (!has) await this.app.fileManager.processFrontMatter(f, (x) => { x['dg-publish'] = want; });
  }
  canPublish() { const dg = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins.digitalgarden; return !!(dg && dg.settings && dg.settings.githubToken); }
  websiteDirty() {
    const last = this.s.lastPublish || 0;
    return this.app.vault.getFiles().some((f) => f.stat.mtime > last && (f.extension === 'md' ? (this.fm(f) || {})['dg-publish'] === true : /\(Wiki\)\.(jpe?g|png)$/.test(f.name)));
  }
  async publishWebsite(manual) {
    if (!this.canPublish()) { if (manual) new Notice('Digital Garden is not set up on this device.'); return; }
    if (!manual && !this.websiteDirty()) return;
    const ok = this.app.commands.executeCommandById('digitalgarden:publish-multiple-notes');
    if (ok !== false) { this.s.lastPublish = Date.now(); await this.plugin.saveSettings(); }
  }

  // ---------- 5. relations canvas keeps up with new people ----------
  async syncRelations() {
    if (!this.settled()) return;
    if (this.s.autoRelations === false) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const cf = this.app.vault.getAbstractFileByPath(this.join(shared, '03 World/Relations.canvas')); if (!(cf instanceof TFile)) return;
    let data; try { data = JSON.parse(await this.app.vault.read(cf)); } catch (e) { return; }
    const text = JSON.stringify(data.nodes || []);
    const npcs = this.files().filter((f) => f.path.startsWith(shared + '/') && !this.isTemplate(f) && (this.fm(f) || {}).type === 'npc');
    const missing = npcs.filter((f) => !text.includes('[[' + f.basename + ']]') && !text.includes('[[' + f.basename + '|') && !(data.nodes || []).some((n) => n.file === f.path || n.id === 'auto-' + slug(f.basename)));
    if (!missing.length) return;
    await this.app.vault.process(cf, (raw) => {
      let d; try { d = JSON.parse(raw); } catch (e) { return raw; }
      d.nodes = d.nodes || []; d.edges = d.edges || [];
      const nodeFor = (name) => d.nodes.find((n) => n.type === 'text' && new RegExp('\\[\\[' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(\\]\\]|\\|)').test(n.text || ''));
      const cx = d.nodes.reduce((s, n) => s + n.x + n.width / 2, 0) / Math.max(1, d.nodes.length), cy = d.nodes.reduce((s, n) => s + n.y + n.height / 2, 0) / Math.max(1, d.nodes.length);
      let loose = 0;
      for (const f of missing) {
        const id = 'auto-' + slug(f.basename); if (d.nodes.some((n) => n.id === id)) continue;
        const fm = this.fm(f) || {};
        const fac = asList(fm.faction).map((v) => (linkText(v) || {}).path).filter(Boolean).map((p) => p.split('/').pop())[0];
        const anchor = fac && nodeFor(fac);
        let x, y;
        if (anchor) {
          const ax = anchor.x + anchor.width / 2, ay = anchor.y + anchor.height / 2;
          const k = d.nodes.filter((n) => n.id.startsWith('auto-') && n._near === anchor.id).length;
          const base = Math.atan2(ay - cy, ax - cx), ang = base + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.55, r = 330 + Math.floor(k / 5) * 160;
          x = ax + Math.cos(ang) * r - 130; y = ay + Math.sin(ang) * r - 55;
        } else { x = d.nodes.reduce((m, n) => Math.min(m, n.x), 0) - 420; y = d.nodes.reduce((m, n) => Math.min(m, n.y), 0) + 160 * loose++; }
        const tone = { hostile: '1', unfriendly: '2', wary: '3', friendly: '4', allied: '4' }[String(fm.attitude || '').toLowerCase()];
        const node = { id, type: 'text', text: `**[[${f.basename}]]**${fm.role ? '\n' + fm.role : ''}`, x: Math.round(x), y: Math.round(y), width: 260, height: 100 };
        if (tone) node.color = tone;
        d.nodes.push(node);
        if (anchor) { node._near = anchor.id; d.edges.push({ id: id + '-e', fromNode: id, fromSide: 'top', toNode: anchor.id, toSide: 'bottom', label: fm.role ? String(fm.role).split(/[,.;–-]/)[0].trim().slice(0, 30) : 'belongs to' }); }
      }
      d.nodes.forEach((n) => { if (n._near) { n.near = n._near; delete n._near; } });
      return JSON.stringify(d, null, '\t');
    });
  }

  // ---------- 6. private area appears by itself ----------
  // A fresh vault fills up bit by bit while Relay downloads Shared. Until that is over nothing is written automatically.
  settled() { return this._ok === true; }
  starterReady() {
    const shared = this.sharedRoot(); if (shared === null) return false;
    const st = this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/Private Starter')); if (!st || !st.children) return false;
    const all = this.files().filter((f) => f.path.startsWith(st.path + '/')), one = (t) => all.some((f) => (this.fm(f) || {}).type === t);
    return one('home') && one('pc-private') && one('pc-story');
  }
  async settle(quiet) {
    const p = this.plugin; if (this._ok || this._settling) return;
    if (this.sharedRoot() !== null && this.privateRoot() !== null) { this._ok = true; return; }
    this._last = Date.now(); const t0 = Date.now(), touch = (f) => { if (f && f.extension === 'md') this._last = Date.now(); };
    for (const ev of ['create', 'modify']) p.registerEvent(this.app.vault.on(ev, touch));
    this._settling = true; let told = false;
    return new Promise((done) => {
      const id = window.setInterval(() => {
        if (this.sharedRoot() === null) { this._last = Date.now(); return; }
        if (!told) { told = true; new Notice('Shared is loading. Keep Obsidian open, your private area comes right after.', 12000); }
        if (Date.now() - this._last < quiet) return;
        if (this.privateRoot() === null && !this.starterReady() && Date.now() - t0 < 30 * 60000 && this.s.autoPrivate !== false) return;
        window.clearInterval(id); this._settling = false; this._ok = true; done();
      }, Math.min(2000, quiet / 3));
      p.registerInterval(id);
    });
  }
  async ensurePrivateArea() {
    if (this.s.autoPrivate === false || this.privateRoot() !== null) return;
    const shared = this.sharedRoot(); if (shared === null) return;
    const starter = this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/Private Starter')); if (!starter || !starter.children) return;
    let name = this.s.userName;
    if (!name) { const w = await new Promise((r) => new WhoModal(this.app, this.plugin.scheme, r).open()); if (!w) return; name = this.s.userName = w.name; if (!/^(dm|gm)$/i.test(name)) this.s.shareDm = w.share; }
    const root = this.join(this.campaignRoot(), safeName(name)), dm = /^(dm|gm)$/i.test(name);
    if (this.app.vault.getAbstractFileByPath(root)) { this.s.privateFolder = root; await this.plugin.saveSettings(); return; }
    // what the shared character note already says goes in by itself
    const pcs = this.files().filter((f) => f.path.startsWith(shared + '/') && !this.isTemplate(f) && !/Setup\//.test(f.path) && (this.fm(f) || {}).type === 'pc'), low = (x) => String(x || '').trim().toLowerCase(), names = (f) => [f.basename, (this.fm(f) || {}).character_name].map(low).filter(Boolean);
    const mine = dm ? null : pcs.find((f) => names(f).includes(low(name))) || pcs.find((f) => names(f).some((n) => n.split(/\s+/)[0] === low(name).split(/\s+/)[0])), m = (mine && this.fm(mine)) || {}, one = (x) => plain(Array.isArray(x) ? x.map(plain).filter(Boolean).join(', ') : x || '').replace(/["\\]/g, '').trim(), art = (f, x) => { const l = linkText((x || {}).banner); return (l && l.path) || null; }; // pictures arrive last, so the name is enough
    const V = { name, root, pc: mine ? mine.basename : '', banner: art(mine, m) || 'Althas Banner.jpg', subtitle: [[m.ancestry, m.class].map(one).filter(Boolean).join(' '), one(m.subclass), one(m.community)].filter(Boolean).join(' · ') || 'Everything that is not for the whole party' };
    for (const k of ['class', 'subclass', 'ancestry', 'community', 'domains', 'level', 'player']) V[k] = one(m[k]);
    V.nation = m.nation ? String([].concat(m.nation)[0]).replace(/"/g, '') : '';
    V.others = pcs.filter((f) => f !== mine).map((f) => `- [[${f.basename}]]: `).join('\n') || '- ';
    const sheet = mine ? (await this.app.vault.read(mine)).match(/^```daggerforge-character\n[\s\S]*?\n```/m) : null; V.sheet = sheet ? sheet[0] : '```althas-sheet\n```';
    const fill = (t, v) => t.replace(/\{\{(\w+)\}\}/g, (x, k) => (v[k] === undefined ? x : String(v[k])));
    const copy = async (folder, dest) => {
      await this.ensureFolder(dest);
      for (const c of folder.children) {
        if (c.children) { await copy(c, this.join(dest, c.name)); continue; } if (!(c instanceof TFile)) continue;
        const t = await this.app.vault.read(c), n = c.basename === 'Home (private)' ? `Home (${name}).md` : fill(c.name, Object.assign({}, V, { name: safeName(name) }));
        if (!this.app.vault.getAbstractFileByPath(this.join(dest, n))) await this.app.vault.create(this.join(dest, n), fill(t, V));
      }
    };
    if (dm) V.nations = this.plugin.frame.table();
    const own = dm && this.app.vault.getAbstractFileByPath(this.join(shared, '99 System/Setup/DM Starter'));
    await copy(own && own.children ? own : starter, root);
    if (dm && own) await this.plugin.frame.seed(root); else if (!dm) for (const sub of ['NPCs', 'Live']) await this.ensureFolder(this.join(root, sub));
    this.s.privateFolder = root; await this.plugin.saveSettings();
    new Notice(`Your private area "${name}" is ready.${this.s.shareDm ? ' Only you and the DM can see it.' : ' Only you can see it.'}`, 8000);
    this.open(this.join(root, `Home (${name}).md`));
  }
  // the welcome note of the starter pack goes to the trash once everything is set up; a note with own text in it stays
  async dropWelcome() {
    const V = this.app.vault, get = () => V.getAbstractFileByPath('START HIER.md'); if (!(get() instanceof TFile)) return;
    const done = () => { const r = this.privateRoot(), y = this.plugin.sync; return this.sharedRoot() !== null && r !== null && !!V.getAbstractFileByPath(r) && !!y && y.status === 'live'; };
    for (let i = 0; i < 720 && !(done() && !document.querySelector('.modal')); i++) { await new Promise((r) => setTimeout(r, 5000)); if (this.plugin._gone) return; }
    const f = get(); if (!done() || !(f instanceof TFile)) return;
    const t = (await V.read(f)).trim(); if (!t.startsWith('# Willkommen bei der Gruppe') || !/\nFertig\. [^\n]*$/.test(t) || t.length > 1600) return;
    const home = this.files().find((x) => x.path.startsWith(this.privateRoot() + '/') && (this.fm(x) || {}).type === 'home');
    for (const l of this.app.workspace.getLeavesOfType('markdown')) if (l.view.file === f && home) await l.openFile(home);
    await V.trash(f, true); new Notice('Setup is done. The note "START HIER" is in the trash now.', 8000);
  }

  // ---------- wiring ----------
  install() {
    const p = this.plugin;
    p.registerMarkdownCodeBlockProcessor('althas-stats', (src, el, ctx) => this.statsBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-hero', (src, el, ctx) => this.heroBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-nav', (src, el, ctx) => this.navBlock(src, el, ctx));
    p.registerMarkdownCodeBlockProcessor('althas-actions', (src, el) => this.actionsBlock(src, el));
    p.addCommand({ id: 'new-thing', name: 'Create something new (person, place, quest, rumor …)', callback: () => this.quickNew() });
    for (const k of Object.keys(KINDS_NEW)) p.addCommand({ id: 'new-' + k, name: kindTitle(k), checkCallback: (chk) => { const ok = !KINDS_NEW[k].priv || (this.privateRoot() !== null && this.privKinds().includes(k)); if (!chk && ok) this.quickNew(k); return ok; } });
    p.addRibbonIcon('plus-circle', 'Althas: create something new', () => this.quickNew());
    p.registerMarkdownPostProcessor((el) => { this.cardIcons(el); setTimeout(() => this.cardIcons(el), 50); });
    // a nation's relations already stand in its header, so the list in the note is only there for the website and for editing
    p.registerMarkdownPostProcessor((el, ctx) => {
      if (this.s.headers === false || (ctx.frontmatter || {}).type !== 'nation') return; const h2 = el.querySelector(':scope > h2'), ul = el.querySelector(':scope > ul');
      if ((h2 && /^relationships$/i.test(h2.textContent.trim())) || (ul && [...ul.children].every((li) => /^(allied|friendly|unfriendly|enemies|nemeses) \(/i.test(li.textContent.trim())))) el.addClass('alt-twice');
    });
    p.addCommand({ id: 'toggle-properties', name: 'Show / hide properties', callback: () => this.toggleProps() });
    p.addCommand({ id: 'fill-properties', name: 'Fill properties from links now', callback: () => this.autoProps() });
    p.addCommand({ id: 'start-live-notes', name: 'Start live notes for tonight', callback: () => this.startLive() });
    p.addCommand({ id: 'finish-session', name: 'Finish session (live notes → session note)', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(); const ok = f && (this.fm(f) || {}).type === 'live'; if (!chk && ok) this.finishSession(f); return !!ok; } });
    p.addCommand({ id: 'publish-website', name: 'Publish website now', callback: () => this.publishWebsite(true) });
    p.addCommand({ id: 'sync-relations', name: 'Add new people to the relations canvas', callback: () => this.syncRelations() });
    p.addRibbonIcon('zap', 'Althas: start live notes', () => this.startLive());
    p.addRibbonIcon('sliders-horizontal', 'Althas: show / hide properties', () => this.toggleProps());
    this.app.workspace.onLayoutReady(() => {
      this.initHeaders();
      p.registerEvent(this.app.vault.on('create', (f) => { this.classifyNew(f).catch(console.error); }));
      p.registerEvent(this.app.metadataCache.on('changed', (f) => { this.autoFlag(f).catch(console.error); this.queueAutoProps(); clearTimeout(this._relT); this._relT = setTimeout(() => this.syncRelations().catch(console.error), 6000); }));
      setTimeout(async () => {
        await this.settle(25000);
        try { await this.ensurePrivateArea(); } catch (e) { console.error(e); }
        this.dropWelcome().catch(console.error);
        if (this.plugin.sync && this.plugin.sync.on) this.plugin.sync.deskWork();
        for (const f of this.files()) await this.autoFlag(f).catch(() => {});
        this.syncRelations().catch(console.error);
        this.autoProps().catch(console.error);
      }, 4000);
      p.registerInterval(window.setInterval(() => { if (this.s.autoPublish !== false) this.publishWebsite(false).catch(console.error); }, 20 * 60 * 1000));
    });
  }
}

class DateModal extends Modal {
  constructor(c, kind) { super(c.app); this.c = c; this.kind = kind; }
  onOpen() {
    const el = this.contentEl; el.addClass('alf-sell'); const c = this.c; let get, clear = null;
    {
      h('h3', '', el, 'What day is it in Althas?'); const cur = dayIdx(c.todayIngame()), k = cur === null ? 5 * 360 : cur, y0 = Math.floor(k / 360), m0 = Math.floor((k - y0 * 360) / 30), d0 = k - y0 * 360 - m0 * 30 + 1;
      const r = h('div', 'alf-date', el), d = h('input', '', r), m = h('select', 'dropdown', r), y = h('input', '', r); d.type = y.type = 'number'; d.min = 1; d.max = 30; d.value = d0; y.value = y0; MONTHS.forEach((n, i) => { const o = h('option', '', m, n); o.value = i + 1; }); m.value = m0 + 1; h('span', '', r, 'AA');
      get = async () => { const D = Number(d.value), Y = Number(y.value); if (!(D >= 1 && D <= 30) || !Number.isInteger(D) || !Number.isInteger(Y) || y.value === '') { new Notice('A day from 1 to 30 and a year, please'); return false; } await c.setTodayIngame(`${Y}-${String(m.value).padStart(2, '0')}-${String(D).padStart(2, '0')}`); };
    }
    const row = h('div', 'alf-date', el), ok = h('button', 'mod-cta', row, 'Save'); if (clear) { const x = h('button', '', row, 'No date'); x.onclick = () => clear().catch(console.error); }
    const save = async () => { try { if ((await get()) !== false) this.close(); } catch (e) { console.error(e); new Notice('Could not save the date'); } }; ok.onclick = save; el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); save(); } });
  }
  onClose() { this.contentEl.empty(); }
}

class FinishModal extends Modal {
  constructor(app, v) { super(app); this.v = Object.assign({}, v); }
  ask() { return new Promise((res) => { this.res = res; this.open(); }); }
  onOpen() {
    const { contentEl: c, v } = this; c.addClass('alt-finish');
    c.createEl('h2', { text: 'Finish session' });
    const n = (k) => (v.counts[k] || []).length;
    const sum = c.createDiv({ cls: 'alt-finish-sum' });
    const people = [...new Set((v.counts.people || []).flatMap(linksIn))].length;
    sum.setText(`${n('people')} people lines (${people} linked) · ${n('places')} places · ${n('leads')} leads · ${n('questions')} questions · ${n('quotes')} quotes${v.trader ? ` · private: ${n('rumors')} rumors, ${n('favours')} favours` : ''}`);
    new Setting(c).setName('Session number').addText((t) => t.setValue(String(v.num)).onChange((x) => (v.num = x)));
    new Setting(c).setName('Title').setDesc('Short, e.g. "The empty carriage"').addText((t) => t.setValue(v.title).onChange((x) => (v.title = x)));
    let dl;
    new Setting(c).setName('In-game date at the end').setDesc('year-month-day').addText((t) => { t.setValue(v.date).onChange((x) => { v.date = x; dl.setText(fmtDay(x) || '?'); }); }).then((s) => { dl = s.descEl.createDiv({ cls: 'alt-finish-date', text: fmtDay(v.date) }); });
    new Setting(c).setName('One-line summary').addTextArea((t) => { t.setPlaceholder('We found the carriage – Clover was gone.').onChange((x) => (v.summary = x)); t.inputEl.rows = 2; });
    new Setting(c).setName('Next session (real date)').setDesc('Optional – shows up on the dashboards and in the reminder.').addText((t) => { t.inputEl.type = 'date'; t.onChange((x) => (v.next = x)); });
    c.createDiv({ cls: 'alt-finish-note', text: 'People, places, leads, loot, quotes and questions go to the party (Shared). ' + (v.trader ? 'Rumors and favours become private notes in your own folder.' : '"Just for me" stays in your live notes.') });
    new Setting(c).addButton((b) => b.setButtonText('Cancel').onClick(() => this.close())).addButton((b) => b.setCta().setButtonText('Sort everything').onClick(() => { if (dayIdx(v.date) === null) { new Notice('In-game date like 5-01-12'); return; } this.done = true; this.close(); this.res(v); }));
  }
  onClose() { this.contentEl.empty(); if (!this.done) this.res(null); }
}

// First start: the name, and openly whether the DM may see the private area (on unless switched off)
class WhoModal extends Modal {
  constructor(app, scheme, done) { super(app); this.scheme = scheme; this.done = done; this.share = true; this.name = ''; }
  onOpen() {
    const c = this.contentEl; this.modalEl.addClass('alx-modal'); this.titleEl.setText('Who are you?'); let row, err;
    const ok = () => { const n = this.name.trim(); if (!n) { err.setText('Type a name first.'); return; } this.res = { name: n, share: this.share }; this.close(); };
    const input = c.createEl('input', { type: 'text', cls: 'alx-who', placeholder: "Your character's name, or DM" });
    input.oninput = () => { this.name = input.value; row.settingEl.toggle(!/^\s*(dm|gm)\s*$/i.test(this.name)); }; input.onkeydown = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } };
    c.createEl('p', { cls: 'alx-soft', text: 'You get a private area with this name.' });
    row = new Setting(c).setName('Share it with the DM').setDesc('The DM can read and write in your private area. The other players never see it.').addToggle((t) => t.setValue(true).onChange((v) => { this.share = v; }));
    c.createEl('p', { cls: 'alx-soft', text: 'Pick your colours. You can change them any time.' }); this.scheme.picker(c);
    err = c.createDiv({ cls: 'alx-err' }); new Setting(c).addButton((b) => b.setButtonText('OK').setCta().onClick(ok)); setTimeout(() => input.focus(), 30);
  }
  onClose() { this.done(this.res || null); }
}

// ===================== Althas features: burning banners, intro, letters, fog, courier, moods, posters, achievements, market, relations =====================
const NATION_STYLE = {
  Armada: { color: '#4fb8c4', icon: 'anchor', mood: 'spray' }, Hilltop: { color: '#e6c36a', icon: 'church', mood: 'motes' },
  Jesthaen: { color: '#8cc46f', icon: 'landmark', mood: 'leaves' }, Polaris: { color: '#8ab8ff', icon: 'snowflake', mood: 'snow' },
  Voldaen: { color: '#e0677b', icon: 'crown', mood: 'embers' },
};
const nationStyle = (n) => NATION_STYLE[n] || { color: '#cba6f7', icon: 'flag', mood: null };
const RELS = [
  ['allied', 'Allied', '#a6e3a1', ''], ['friendly', 'Friendly', '#89dceb', ''], ['unfriendly', 'Unfriendly', '#f9e2af', '7 6'],
  ['enemies', 'Enemies', '#fab387', '3 6'], ['nemeses', 'Nemeses', '#f38ba8', '12 5'],
];
const TENSION = [[0, 'calm'], [1, 'uneasy'], [3, 'tense'], [5, 'smouldering'], [7, 'burning'], [9, 'at war']];
const tensionWord = (t) => TENSION.filter(([n]) => t >= n).pop()[1];
const plain = (s) => String(s || '').replace(/!?\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
const seeded = (s) => { let x = 2166136261; for (const c of String(s)) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; };
const num = (v) => { const m = String(v === undefined || v === null ? '' : v).match(/\d+(?:[.,]\d+)?/); return m ? Number(m[0].replace(',', '.')) : 0; };
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

class Features {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; }
  get s() { return this.plugin.settings; }
  // ---------- small helpers ----------
  // draws only while the element is on screen and Obsidian is the window in use, stops for good once it is removed
  loop(node, fps, draw) {
    const win = node.win || window, still = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches, born = performance.now();
    let seen = false, on = false, ever = false;
    const end = () => { io.disconnect(); win.removeEventListener('focus', go); }, gone = () => this.dead || this.plugin._gone || (!node.isConnected && (ever || performance.now() - born > 8000));
    const tick = (t) => {
      on = false; if (gone()) { end(); return; } if (node.isConnected) ever = true; if (!seen) return;
      draw(t); if (!still && node.ownerDocument.hasFocus()) { on = true; win.setTimeout(() => win.requestAnimationFrame(tick), 1000 / fps - 6); }
    };
    const go = () => { if (gone()) { end(); return; } if (seen && !on) { on = true; win.requestAnimationFrame(tick); } };
    const io = new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; go(); }); io.observe(node); win.addEventListener('focus', go);
  }
  image(src, cb) { if (!src) return null; const im = new Image(); im.onload = () => cb && cb(im); im.src = src; return im; }
  sharedOf(type) { const r = this.c.sharedRoot(); if (r === null) return []; return this.c.files().filter((f) => f.path.startsWith(r + '/') && !this.c.isTemplate(f) && !/99 System\//.test(f.path) && (this.c.fm(f) || {}).type === type); }
  privateOf(type, from) { const r = from ? this.c.rootFor(from) : this.c.privateRoot(); if (r === null) return []; return this.c.filesIn(r).filter((f) => (this.c.fm(f) || {}).type === type); }
  nations() { return this.sharedOf('nation').sort((a, b) => a.basename.localeCompare(b.basename)); }
  linkNames(v) { return asList(v).map((x) => (linkText(x) || { path: String(x) }).path.split('/').pop().trim()).filter(Boolean); }
  nationOf(f, fm, depth) {
    if (!f || !fm) return null; if (fm.type === 'nation') return f.basename;
    if ((depth || 0) > 1) return null;
    for (const v of [fm.nation, ...asList(fm.faction), fm.location, fm.npc, ...asList(fm.about)]) {
      if (!v || !String(v).trim()) continue; const g = this.c.resolve(v, f.path); if (!g || g.path === f.path) continue;
      const n = this.nationOf(g, this.c.fm(g), (depth || 0) + 1); if (n) return n;
    }
    return null;
  }
  // tension 0-10: set by hand, or guessed from how many enemies a nation has
  tension(f) {
    const fm = this.c.fm(f) || {}; const v = fm.tension;
    if (v !== undefined && v !== null && v !== '' && !isNaN(Number(v))) return { t: Math.max(0, Math.min(10, Math.round(Number(v)))), set: true };
    return { t: Math.min(10, asList(fm.enemies).length + 2 * asList(fm.nemeses).length), set: false };
  }
  portraitOf(f) { const fm = this.c.fm(f) || {}; return this.c.imgFor(fm.portrait, f.path) || this.c.embeddedImage(f, 'portrait'); }
  live(el, ctx, render) {
    render(); const child = new obsidian.MarkdownRenderChild(el); let t;
    child.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(t); t = setTimeout(render, 700); })); ctx.addChild(child);
  }
  go(f, e) { this.app.workspace.openLinkText(typeof f === 'string' ? f : f.path, '', !!(e && (e.metaKey || e.ctrlKey))); }
  conf(source) { const o = { lines: [] }; source.split('\n').forEach((l) => { const m = l.match(/^\s*([\w-]+)\s*:\s*(.+?)\s*$/); if (m) { const k = m[1].toLowerCase(); o[k] = m[2]; o.lines.push([k, m[2]]); } }); return o; }
  initials(name) { return String(name).split(/\s+/).filter((w) => /^[A-ZÄÖÜ]/.test(w)).slice(0, 2).map((w) => w[0]).join('') || String(name).slice(0, 2); }
  face(parent, f, cls) {
    const d = h('div', 'alf-face ' + (cls || ''), parent), p = this.portraitOf(f);
    if (p) d.style.backgroundImage = `url("${p}")`; else { d.textContent = this.initials(f.basename); d.style.setProperty('--h', hue(f.basename)); d.classList.add('is-initials'); }
    return d;
  }
  // bullets of one "## Section" of a note (callouts and empty bullets are skipped)
  bullets(text, re) {
    const out = []; let on = false;
    for (const l of String(text).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n')) {
      const m = l.match(/^#{1,6}\s+(.*)$/); if (m) { on = re.test(m[1]); continue; }
      const b = on && l.match(/^\s*[-*]\s+(?:\[.\]\s+)?(.*\S)\s*$/); if (b) out.push(plain(b[1]));
    }
    return out;
  }
  async quotes() {
    const f = this.c.files().find((x) => x.basename === 'Quotes'); if (!f) return [];
    return (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').filter((l) => /^\s*[-*] \S/.test(l) && l.trim().length > 4).map((l) => l.replace(/^\s*[-*] /, '').replace(/\s*\(\[\[[^\]]+\]\]\)\s*$/, '')).map(plain);
  }
  async openQuestions() {
    const f = this.c.files().find((x) => x.basename === 'Open Questions'); if (!f) return [];
    return (await this.app.vault.cachedRead(f)).split('\n').map((l) => l.match(/^\s*[-*] \[ \]\s+(\S.*)$/)).filter(Boolean).map((m) => plain(m[1]).replace(/\s*\([^)]*\)\s*$/, ''));
  }

  // ---------- 1. five burning banners: ```althas-banners ----------
  bannersBlock(source, el, ctx) {
    const box = h('div', 'alf-banners', el); let sig = '';
    this.live(el, ctx, () => {
      const list = this.nations(); const s = JSON.stringify(list.map((f) => [f.path, this.tension(f), (this.c.fm(f) || {}).banner])); if (s === sig) return; sig = s;
      box.innerHTML = ''; if (!list.length) { box.textContent = 'No nation notes found.'; return; }
      for (const f of list) this.oneBanner(box, f);
    });
  }
  oneBanner(box, f) {
    const { t, set } = this.tension(f), st = nationStyle(f.basename);
    const w = h('div', 'alf-banner', box); w.style.setProperty('--nat', st.color);
    const cv = h('canvas', 'alf-flag', w); cv.width = 300; cv.height = 472; cv.title = `${f.basename} – open`; cv.onclick = (e) => this.go(f, e);
    setIco(h('div', 'alf-crest', w), st.icon);
    h('div', 'alf-banner-name', w, f.basename);
    const row = h('div', 'alf-banner-row', w);
    const less = h('button', 'alf-step', row, '@minus'), word = h('span', 'alf-word', row, `${tensionWord(t)} · ${t}`), more = h('button', 'alf-step', row, '@plus');
    less.title = 'Tension down'; more.title = 'Tension up'; word.title = set ? 'Tension 0 (calm) to 10 (war)' : 'Guessed from its enemies – press + or − to set it yourselves';
    if (!set) word.classList.add('is-guess');
    const step = (d) => (e) => { e.preventDefault(); e.stopPropagation(); const n = Math.max(0, Math.min(10, t + d)); this.app.fileManager.processFrontMatter(f, (x) => { x.tension = n; }).catch(console.error); };
    less.onclick = step(-1); more.onclick = step(1); less.disabled = t <= 0; more.disabled = t >= 10;
    this.burn(cv, this.c.bannerFor(f, this.c.fm(f) || {}, 'nation'), st.color, t, f.basename);
  }
  burn(cv, src, color, t, seed) {
    const Q = 2, W = cv.width / Q, H = cv.height / Q, g = cv.getContext('2d'), rnd = seeded(seed); g.scale(Q, Q);
    const flag = document.createElement('canvas'); flag.width = W * Q; flag.height = H * Q; flag.getContext('2d').scale(Q, Q); const cloth = document.createElement('canvas'); cloth.width = flag.width; cloth.height = flag.height;
    // jagged edge the fire has eaten into the cloth
    const n = 31, jag = Array.from({ length: n }, () => rnd()), edgeAt = (x) => { const p = (x / W) * (n - 1), i = Math.min(n - 2, Math.floor(p)), k = p - i; return jag[i] * (1 - k) + jag[i + 1] * k; };
    const eaten = t <= 0 ? 0 : 14 + t * 13, edge = [];
    const bottom = (x) => H - 8 - 26 * (1 - Math.abs(x / W - 0.5) * 2) * (t > 5 ? 0 : 1); // swallowtail
    for (let x = 0; x <= W; x++) edge.push(Math.min(bottom(x), H - 8 - eaten - (edgeAt(x) - 0.5) * (t ? 16 + t * 3 : 0)));
    const paint = (im) => {
      const f = flag.getContext('2d'); f.clearRect(0, 0, W, H); f.save();
      f.beginPath(); f.moveTo(5, 9); f.lineTo(W - 5, 9); for (let x = W - 5; x >= 5; x--) f.lineTo(x, edge[x]); f.closePath(); f.clip();
      f.fillStyle = color; f.fillRect(0, 0, W, H);
      if (im) { const k = Math.max(W / im.width, H / im.height), iw = im.width * k, ih = im.height * k; f.globalAlpha = 0.82; f.drawImage(im, (W - iw) / 2, (H - ih) / 2, iw, ih); f.globalAlpha = 1; }
      f.fillStyle = color; f.globalAlpha = 0.3; f.fillRect(0, 0, W, H); f.globalAlpha = 1;
      const sh = f.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 6; i++) sh.addColorStop(i / 6, i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.24)'); f.fillStyle = sh; f.fillRect(0, 0, W, H);
      f.strokeStyle = color; f.lineWidth = 7; f.strokeRect(5, 9, W - 10, H);
      if (t > 0) for (let x = 0; x <= W; x += 2) { const y = edge[x], c = f.createLinearGradient(0, y - 34, 0, y); c.addColorStop(0, 'rgba(12,6,4,0)'); c.addColorStop(1, 'rgba(12,6,4,.95)'); f.fillStyle = c; f.fillRect(x, y - 34, 2, 35); }
      f.restore();
      f.fillStyle = '#6b4a2c'; f.fillRect(0, 3, W, 7); f.fillStyle = '#d9b36c'; f.beginPath(); f.arc(4, 6.5, 4, 0, 7); f.arc(W - 4, 6.5, 4, 0, 7); f.fill();
      const c = cloth.getContext('2d'); c.clearRect(0, 0, cloth.width, cloth.height); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 12; c.shadowOffsetY = 8; c.drawImage(flag, 0, 0); // the shadow is painted once, not on every frame
    };
    paint(null);
    const fw = 50, fh = 79, heat = new Float32Array(fw * fh), fire = document.createElement('canvas'); fire.width = fw; fire.height = fh; const fg = fire.getContext('2d'), px = fg.createImageData(fw, fh);
    const glow = document.createElement('canvas'); glow.width = 10; glow.height = 16; const gg = glow.getContext('2d'), col = Array.from({ length: fw }, (_, x) => edge[Math.round((x / fw) * W)] / 3);
    const cool = 0.16 - t * 0.0085, top = Math.max(0, Math.floor(Math.min(...col)) - 16); let sparks = [];
    const step = () => {
      for (let x = 0; x < fw; x++) { const ey = Math.min(fh - 1, Math.round(col[x])); const on = x > 2 && x < fw - 3 && Math.random() < 0.35 + t * 0.065; const k = ey * fw + x, seed = heat[k] * 0.6 + 0.4 * (on ? 1.15 : 0.35); for (let y = ey - 1; y < fh; y++) heat[y * fw + x] = x < 2 || x > fw - 3 ? 0 : Math.min(1, seed); }
      for (let y = 0; y < fh - 1; y++) for (let x = 0; x < fw; x++) { const v = heat[(y + 1) * fw + Math.max(0, Math.min(fw - 1, x + Math.floor(Math.random() * 3) - 1))]; if (v > 0 || heat[y * fw + x] > 0) { const ey = col[x]; if (y < Math.round(ey) - 1) heat[y * fw + x] = Math.max(0, v - Math.random() * cool); } }
    };
    const draw = (time) => {
      g.clearRect(0, 0, W, H);
      const sway = Math.sin(time / 1500 + jag[0] * 6) * 1.6;
      for (let y = 0; y < H; y += 4) g.drawImage(cloth, 0, y * Q, W * Q, 4 * Q, Math.sin(time / 700 + y / 38) * 1.5 * (y / H) + sway * (y / H), y, W, 4);
      if (t <= 0) return;
      step();
      for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { // softened here on the small picture, far cheaper than a blur on the big one
        const i = y * fw + x; let v = 0; const m = Math.min(1, col[x] + 2.4 - y); if (m > 0) { const l = x ? i - 1 : i, q = x < fw - 1 ? i + 1 : i, u = y ? -fw : 0, d = y < fh - 1 ? fw : 0; v = (heat[i] * 4 + (heat[l] + heat[q] + heat[i + u] + heat[i + d]) * 2 + heat[l + u] + heat[q + u] + heat[l + d] + heat[q + d]) / 16 * m; }
        const j = i * 4; px.data[j] = Math.min(255, 330 * v); px.data[j + 1] = 188 * v * v; px.data[j + 2] = 62 * v * v * v * v; px.data[j + 3] = v < 0.1 ? 0 : Math.min(225, 300 * (v - 0.1));
      }
      fg.putImageData(px, 0, 0); gg.clearRect(0, 0, 10, 16); gg.drawImage(fire, 0, 0, 10, 16); fg.globalCompositeOperation = 'lighter'; fg.globalAlpha = 0.3; fg.drawImage(glow, 0, -1, fw, fh); fg.globalAlpha = 1; fg.globalCompositeOperation = 'source-over';
      g.save(); g.globalCompositeOperation = 'lighter'; g.drawImage(fire, 0, top, fw, fh - top, 0, top * 3, W, (fh - top) * 3); // only the part that burns
      if (Math.random() < t * 0.05) { const x = 12 + Math.random() * (W - 24); sparks.push({ x, y: edge[Math.round(x)], v: 0.8 + Math.random() * 1.6, l: 1 }); }
      sparks = sparks.filter((q) => q.l > 0); for (const q of sparks) { q.y -= q.v; q.x += Math.sin(q.y / 9) * 0.5; q.l -= 0.014; g.fillStyle = `rgba(255,${150 + 80 * q.l | 0},80,${q.l})`; g.fillRect(q.x, q.y, 1.8, 1.8); }
      g.restore();
    };
    this.image(src, (im) => { paint(im); draw(performance.now()); });
    if (t > 0) for (let i = 0; i < 26; i++) step(); draw(0);
    this.loop(cv, 18, draw);
  }

  // ---------- 2. "Previously on ..." ----------
  async introSlides() {
    const c = this.c, art = (n) => c.art(n) || c.art('Althas'), home = c.files().find((f) => f.basename === 'Home (Party)');
    const sess = c.sessions(), last = sess[sess.length - 1], S = [];
    S.push({ bg: art('Althas'), kicker: 'Previously on', big: 'Five Banners Burning' });
    if (last) {
      const text = await this.app.vault.cachedRead(last.f), fm = last.fm, bg = c.bannerFor(last.f, fm, 'session');
      S.push({ bg, kicker: fmtDay(fm['fc-date']) || 'Last time', big: last.f.basename, sub: plain(fm.summary) });
      const happened = this.bullets(text, /what happened|recap|passiert/i).filter((x) => x !== plain(fm.summary)).slice(0, 5);
      const arts = ['Campaign Start', 'Night Quay', 'Parlay Point', 'Breakwater Sound', 'Lightning Valley'];
      happened.forEach((x, i) => S.push({ bg: art(arts[i % arts.length]), text: x }));
      const met = asList(fm.npcs).map((n) => c.resolve(n, last.f.path)).filter(Boolean).slice(0, 5); if (met.length) S.push({ bg: art('People'), kicker: 'You met', faces: met });
    }
    const hot = this.nations().filter((f) => this.tension(f).set).map((f) => ({ f, t: this.tension(f).t })).sort((a, b) => b.t - a.t)[0];
    if (hot && hot.t > 0) S.push({ bg: c.bannerFor(hot.f, c.fm(hot.f), 'nation'), kicker: 'The banners', big: `${hot.f.basename} is ${tensionWord(hot.t)}` });
    const q = (await this.openQuestions()).slice(0, 4); if (q.length) S.push({ bg: art('Open Questions'), kicker: 'Still unanswered', list: q });
    const quotes = await this.quotes(); if (quotes.length) S.push({ bg: art('Quotes'), quote: quotes[Math.floor(Math.random() * quotes.length)] });
    const next = last ? last.n + 1 : 0;
    S.push({ bg: art('Five Banners'), kicker: 'And now', big: `Session ${String(next).padStart(2, '0')}`, sub: (home && (c.fm(home) || {}).campaign) || '', end: true });
    return S;
  }
  async playIntro() {
    if (this._intro) return; this._intro = true;
    let S; try { S = await this.introSlides(); } catch (e) { this._intro = false; throw e; }
    const o = h('div', 'alf-intro', document.body); o.tabIndex = 0; const stage = h('div', 'alf-stage', o);
    const bars = h('div', 'alf-intro-bars', o); const B = S.map(() => h('i', '', h('span', '', bars)));
    const x = h('button', 'alf-intro-x', o, '@x'); x.title = 'Close (Esc)'; const pause = h('button', 'alf-intro-x is-pause', o, '@pause'); pause.title = 'Pause (Space)';
    let i = -1, timer, paused = false;
    const close = () => { clearTimeout(timer); document.removeEventListener('keydown', key, true); o.classList.add('is-out'); setTimeout(() => o.remove(), 500); this._intro = false; };
    const arm = () => { clearTimeout(timer); if (!paused && !S[i].end) timer = setTimeout(() => show(i + 1), S[i].dur); };
    const show = (n) => {
      if (n >= S.length) { close(); return; } if (n < 0) n = 0; i = n; const s = S[i];
      const words = [s.big, s.sub, s.text, s.quote, ...(s.list || [])].join(' ').split(/\s+/).length; s.dur = Math.max(5000, 2600 + words * 330);
      [...stage.children].forEach((k) => { k.classList.remove('is-in'); setTimeout(() => k.remove(), 1400); });
      const d = h('div', 'alf-slide' + (i % 2 ? ' is-alt' : ''), stage); const bg = h('div', 'alf-slide-bg', d); if (s.bg) bg.style.backgroundImage = `url("${s.bg}")`; bg.style.animationDuration = s.dur + 3000 + 'ms';
      const b = h('div', 'alf-slide-body', d);
      if (s.kicker) h('div', 'alf-kicker', b, s.kicker); if (s.big) h('div', 'alf-big', b, s.big); if (s.sub) h('div', 'alf-sub', b, s.sub);
      if (s.text) h('div', 'alf-text', b, s.text); if (s.quote) h('div', 'alf-quote', b, s.quote);
      (s.list || []).forEach((t, k) => { h('div', 'alf-line', b, t).style.animationDelay = 0.5 + k * 0.7 + 's'; });
      if (s.faces) { const r = h('div', 'alf-faces', b); s.faces.forEach((f) => { const w = h('div', '', r); this.face(w, f); h('div', 'alf-face-name', w, f.basename); }); }
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-in')));
      B.forEach((q, k) => { q.style.transition = 'none'; q.style.width = k < i ? '100%' : '0'; }); void B[i].offsetWidth; if (!paused) { B[i].style.transition = `width ${s.dur}ms linear`; B[i].style.width = '100%'; }
      arm();
    };
    const toggle = () => { paused = !paused; setIco(pause, paused ? 'play' : 'pause'); if (paused) { clearTimeout(timer); const w = getComputedStyle(B[i]).width; B[i].style.transition = 'none'; B[i].style.width = w; } else if (S[i].end) return; else show(i + 1); };
    const key = (e) => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' || e.key === 'Enter') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1); else if (e.key === ' ') toggle(); else return; e.preventDefault(); e.stopPropagation(); };
    document.addEventListener('keydown', key, true);
    x.onclick = (e) => { e.stopPropagation(); close(); }; pause.onclick = (e) => { e.stopPropagation(); toggle(); }; stage.onclick = () => show(i + 1);
    o.focus(); show(0);
  }

  // ---------- 3. sealed letters (type: letter) ----------
  letterState(fm) { return fm.sealed === true ? 'sealed' : fm.opened_by ? 'open' : 'draft'; }
  letterHeader(f, fm, box) {
    const st = this.letterState(fm), nat = this.linkNames(fm.nation)[0], ns = nationStyle(nat);
    const set = (fn) => this.app.fileManager.processFrontMatter(f, fn).catch((e) => { console.error(e); new Notice('Could not change the letter'); });
    if (st === 'draft') {
      const r = h('div', 'alf-draft', box); h('span', 'alf-draft-l', r, 'Seal of');
      for (const n of [...this.nations().map((x) => x.basename), '']) {
        const s = nationStyle(n), b = h('button', 'alf-sealpick' + ((nat || '') === n ? ' is-on' : ''), r); b.style.setProperty('--nat', s.color); setIco(b, n ? s.icon : 'feather'); b.title = n || 'No nation';
        b.onclick = (e) => { e.preventDefault(); set((q) => { q.nation = n ? `[[${n}]]` : ''; }); };
      }
      const root = this.c.sharedRoot(), priv = root !== null && !f.path.startsWith(root + '/'), go = h('button', 'mod-cta alf-sealbtn', r, priv ? '@send Seal and give to the party' : '@stamp Seal the letter'); go.onclick = (e) => { e.preventDefault(); set((q) => { q.sealed = true; delete q.opened_by; delete q.opened_on; }).then(async () => { if (!priv) return; const dir = this.c.join(root, '04 Quests & Plans/Letters'); await this.c.ensureFolder(dir); await this.app.fileManager.renameFile(f, this.c.uniquePath(dir, f.basename)); new Notice('The letter is with the party now.'); }).catch(console.error); };
      return;
    }
    if (st === 'open') { h('div', 'alf-opened', box, `Opened by ${plain(fm.opened_by)}${fm.opened_on ? ' · ' + fm.opened_on : ''}`); return; }
    const env = h('div', 'alf-env', box); env.style.setProperty('--nat', ns.color); h('div', 'alf-env-paper', env); h('div', 'alf-env-back', env); h('div', 'alf-env-flap', env);
    const to = h('div', 'alf-env-to', env); h('small', '', to, 'To'); h('div', '', to, plain(fm.to) || 'The party');
    const seal = h('button', 'alf-seal', env); seal.title = 'Break the seal'; for (const k of ['l', 'r']) { const half = h('span', 'alf-half is-' + k, seal); setIco(half, nat ? ns.icon : 'feather'); }
    h('div', 'alf-env-hint', box, 'Click the seal to break it – then everyone can read the letter.');
    seal.onclick = (e) => { e.preventDefault(); if (env.classList.contains('is-breaking')) return; env.classList.add('is-breaking'); setTimeout(() => set((q) => { q.sealed = false; q.opened_by = this.s.userName || 'someone'; q.opened_on = today(); }), 1900); };
  }

  // ---------- 5. the Althas Courier: ```althas-courier ----------
  courierBlock(source, el, ctx) {
    const cfg = this.conf(source), box = h('div', 'alf-paper', el); let at = null, run = 0;
    const render = async () => {
      const my = ++run, sess = this.c.sessions(); if (!sess.length) { box.textContent = 'The first edition appears after the first session.'; return; }
      if (at === null || at >= sess.length) at = sess.length - 1; const S = sess[at], fm = S.fm, text = await this.app.vault.cachedRead(S.f), quotes = await this.quotes(); if (my !== run) return;
      const rnd = seeded('courier' + S.n), pick = (a) => a[Math.floor(rnd() * a.length)];
      box.innerHTML = '';
      const top = h('div', 'alf-paper-top', box); h('span', '', top, `No. ${S.n + 1}`); h('span', '', top, fmtDay(fm['fc-date']) || (fm.date ? `Printed ${fm.date}` : '')); h('span', '', top, 'Price: one copper');
      h('div', 'alf-mast', box, cfg.name || 'The Althas Courier'); h('div', 'alf-motto', box, cfg.motto || 'All the news the five nations would rather not see printed');
      const lead = h('div', 'alf-lead', box); const title = plain(fm.headline) || S.f.basename.replace(/^Session \d+\s*[–-]\s*/, ''); const hd = h('div', 'alf-head', lead, title); hd.onclick = (e) => this.go(S.f, e);
      if (fm.summary) h('div', 'alf-deck', lead, plain(fm.summary));
      const cols = h('div', 'alf-cols', box); const img = this.c.bannerFor(S.f, fm, 'session'); if (img) { const p = h('div', 'alf-photo', cols); p.style.backgroundImage = `url("${img}")`; }
      const art = (hdl, body, cls) => { const a = h('div', 'alf-art ' + (cls || ''), cols); h('div', 'alf-art-h', a, hdl); (Array.isArray(body) ? body : [body]).forEach((b) => h('p', '', a, b)); return a; };
      const news = this.bullets(text, /what happened|passiert|political shifts/i);
      const brief = [];
      news.slice(0, 6).forEach((n) => { const cut = n.split(/\s[–—-]\s|[:;,.!?]\s?|\s(?:and|but|before|after|because|while|when|until|und|aber|weil|bevor|nachdem)\s/)[0]; if (cut.length < n.length - 3 && cut.split(' ').length > 1 && cut.split(' ').length < 11) art(cut[0].toUpperCase() + cut.slice(1), n); else brief.push(n); }); if (brief.length) art('In brief', brief);
      const nat = this.nations().filter((f) => this.tension(f).set).map((f) => `${f.basename}: ${tensionWord(this.tension(f).t)}`); if (at === sess.length - 1 && nat.length) art('The state of the banners', nat);
      const miss = this.sharedOf('npc').filter((f) => /missing/i.test((this.c.fm(f) || {}).status || '')); if (miss.length && at === sess.length - 1) miss.slice(0, 2).forEach((f) => art('Have you seen this person?', `${f.basename}${this.c.fm(f).role ? ', ' + plain(this.c.fm(f).role).replace(/^./, (x) => x.toLowerCase()) : ''}. Word to the editor, discretion assured.`, 'is-boxed'));
      const people = [...asList(fm.npcs).map((x) => (linkText(x) || {}).alias).filter(Boolean), ...this.sharedOf('pc').map((f) => f.basename)], who = () => pick(people.length ? people : ['a certain broker']), land = () => pick(this.nations().map((f) => f.basename).concat(this.nations().length ? [] : ['Armada']));
      const own = cfg.lines.filter(([k]) => k === 'gossip').map(([, v]) => { const m = v.match(/^(\d+)\s*\|\s*(.*)$/); return m ? (Number(m[1]) === S.n ? m[2] : null) : v; }).filter(Boolean);
      const T = [() => `A reader insists that ${who()} is in fact two people sharing one coat.`, () => `${who()} was allegedly banned from three taverns in ${land()} for winning at cards.`, () => `Fishmongers in ${land()} report a smell of treason. It may also be the fish.`, () => `${who()} is said to have proposed to a lighthouse. The lighthouse declined.`, () => `An astrologer from ${land()} predicts war, rain or a good harvest.`, () => `Sources close to nobody claim ${who()} owns a second, better hat.`];
      const g = []; while (g.length < 2 && T.length) g.push(T.splice(Math.floor(rnd() * T.length), 1)[0]()); art('Unconfirmed gossip', [...own, ...g], 'is-gossip');
      if (quotes.length) { const a = h('div', 'alf-art alf-pull', cols); h('p', '', a, quotes[Math.floor(rnd() * quotes.length)]); }
      if (sess.length > 1) { const nav = h('div', 'alf-paper-nav', box); const b = (t, d) => { const x = h('button', '', nav, t); x.disabled = at + d < 0 || at + d >= sess.length; x.onclick = () => { at += d; render(); }; }; b('@chevron-left Older edition', -1); b('@chevron-right Newer edition', 1); }
    };
    this.live(el, ctx, () => { render().catch(console.error); });
  }

  // ---------- 6. nation moods ----------
  mood(view, f, fm, box) {
    const n = this.s.moods === false ? null : this.nationOf(f, fm); if (!n || !NATION_STYLE[n]) return; const st = NATION_STYLE[n];
    box.style.setProperty('--alt-acc', rgbOf(st.color)); const b = box.querySelector('.alt-banner'); if (!b) return;
    const cv = h('canvas', 'alf-mood', b), g = cv.getContext('2d'), kind = st.mood, N = { snow: 46, embers: 34, motes: 26, leaves: 16, spray: 30 }[kind];
    const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), z: 0.4 + Math.random() * 0.6, p: Math.random() * 6.3 })); let W = 0, H = 0;
    this.loop(cv, 24, (t) => {
      const w = b.clientWidth, hh = b.clientHeight; if (!w) return; if (w !== W || hh !== H) { cv.width = W = w; cv.height = H = hh; } g.clearRect(0, 0, W, H);
      for (const q of P) {
        if (kind === 'snow') { q.y += 0.0022 * q.z; q.x += Math.sin(t / 1400 + q.p) * 0.0006; g.fillStyle = `rgba(255,255,255,${0.75 * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 2.1 * q.z, 0, 7); g.fill(); }
        else if (kind === 'embers') { q.y -= 0.0028 * q.z; q.x += Math.sin(t / 900 + q.p) * 0.0009; g.fillStyle = `rgba(255,${110 + 80 * q.z | 0},50,${(0.45 + 0.45 * Math.sin(t / 220 + q.p)) * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 1.9 * q.z, 0, 7); g.fill(); }
        else if (kind === 'motes') { q.y -= 0.0006 * q.z; q.x += Math.sin(t / 2600 + q.p) * 0.0004; g.fillStyle = `rgba(255,226,140,${(0.4 + 0.4 * Math.sin(t / 900 + q.p)) * q.z})`; g.beginPath(); g.arc(q.x * W, q.y * H, 2.4 * q.z, 0, 7); g.fill(); }
        else if (kind === 'leaves') { q.y += 0.0014 * q.z; q.x += 0.0009 + Math.sin(t / 1100 + q.p) * 0.0009; g.save(); g.translate(q.x * W, q.y * H); g.rotate(t / 1300 + q.p); g.fillStyle = `rgba(190,220,130,${0.7 * q.z})`; g.beginPath(); g.ellipse(0, 0, 5 * q.z, 2.2 * q.z, 0, 0, 7); g.fill(); g.restore(); }
        else { q.x += 0.0013 * q.z; g.strokeStyle = `rgba(220,245,255,${0.4 * q.z})`; g.lineWidth = 1; const y = q.y * H + Math.sin(t / 1200 + q.p) * 4; g.beginPath(); g.moveTo(q.x * W, y); g.lineTo(q.x * W + 13 * q.z, y - 1.5); g.stroke(); }
        if (q.y > 1.03) { q.y = -0.03; q.x = Math.random(); } if (q.y < -0.03) { q.y = 1.03; q.x = Math.random(); } if (q.x > 1.03) q.x = -0.03; if (q.x < -0.03) q.x = 1.03;
      }
    });
  }

  // ---------- 7. posters ----------
  posterButton(f, fm, box) { const b = h('a', 'alt-props-btn alf-poster-btn', box, '@scroll'); b.title = 'Make a wanted / missing poster'; b.onclick = (e) => { e.preventDefault(); new PosterModal(this, f).open(); }; }
  async drawPoster(cv, f, o) {
    const fm = this.c.fm(f) || {}, W = (cv.width = 900), H = (cv.height = 1240), g = cv.getContext('2d'), rnd = seeded(f.basename);
    const bg = g.createRadialGradient(W / 2, H / 2, 150, W / 2, H / 2, 800); bg.addColorStop(0, '#ecd9ae'); bg.addColorStop(0.7, '#d9bd84'); bg.addColorStop(1, '#8d6636'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,40,10' : '255,245,215'},${rnd() * 0.09})`; const r = rnd() * 5; g.fillRect(rnd() * W, rnd() * H, r * 2, r); }
    const ink = '#2b1a0c', serif = 'Georgia, "Times New Roman", serif'; g.strokeStyle = ink; g.lineWidth = 7; g.strokeRect(38, 38, W - 76, H - 76); g.lineWidth = 2; g.strokeRect(52, 52, W - 104, H - 104);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const fit = (t, size, max, weight) => { do { g.font = `${weight || 'bold'} ${size}px ${serif}`; size -= 2; } while (g.measureText(t).width > max && size > 14); };
    fit(o.title.toUpperCase(), 170, W - 150, '900'); g.fillText(o.title.toUpperCase(), W / 2, 206);
    const px = 210, py = 250, pw = 480, ph = 510; g.fillStyle = '#b99a62'; g.fillRect(px, py, pw, ph);
    const l = linkText(fm.portrait) || (fm.portrait ? { path: String(fm.portrait) } : null), pf = l && this.app.metadataCache.getFirstLinkpathDest(l.path, f.path); let im = null;
    if (pf) { const url = URL.createObjectURL(new Blob([await this.app.vault.readBinary(pf)])); im = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; }); setTimeout(() => URL.revokeObjectURL(url), 5000); }
    g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
    if (im) { const k = Math.max(pw / im.width, ph / im.height), a = im.width * k, b = im.height * k; g.filter = 'sepia(.75) contrast(1.12)'; g.drawImage(im, px + (pw - a) / 2, py + (ph - b) * 0.2, a, b); g.filter = 'none'; }
    else { g.fillStyle = 'rgba(43,26,12,.82)'; g.beginPath(); g.ellipse(px + pw / 2, py + 205, 92, 116, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(px + pw / 2, py + ph + 20, 200, 195, 0, 0, 7); g.fill(); g.fillStyle = '#d9bd84'; g.font = `bold 130px ${serif}`; g.fillText('?', px + pw / 2, py + 252); }
    g.restore(); g.strokeStyle = ink; g.lineWidth = 5; g.strokeRect(px, py, pw, ph); g.fillStyle = ink;
    fit(f.basename.toUpperCase(), 74, W - 150); g.fillText(f.basename.toUpperCase(), W / 2, 856);
    const wrap = (t, y, size, max, lines) => { g.font = `${size}px ${serif}`; let line = '', n = 0; for (const w of plain(t).split(' ')) { if (g.measureText(line + ' ' + w).width > max && line) { g.fillText(line, W / 2, y); y += size * 1.3; line = w; if (++n >= lines) return y; } else line = line ? line + ' ' + w : w; } if (line) { g.fillText(line, W / 2, y); y += size * 1.3; } return y; };
    if (o.text) wrap(o.text, 916, 36, W - 190, 3);
    if (o.reward) { g.font = `italic 34px ${serif}`; g.fillText('Reward', W / 2, 1072); fit(o.reward, 78, W - 160, '900'); g.fillText(o.reward, W / 2, 1150); }
  }

  // ---------- 8. achievements: ```althas-achievements ----------
  async achievements(source) {
    const c = this.c, sess = c.sessions(), npc = this.sharedOf('npc'), loc = this.sharedOf('location').filter((f) => c.fm(f).visited === true), quests = this.sharedOf('quest'), items = this.sharedOf('item').filter((f) => !/^Example\b/.test(f.basename));
    const nat = new Set(loc.map((f) => this.nationOf(f, c.fm(f))).filter(Boolean)), done = quests.filter((f) => /^done/i.test(String(c.fm(f).status || ''))).length, letters = this.sharedOf('letter').filter((f) => c.fm(f).opened_by && !/^Example\b/.test(f.basename)).length;
    const quotes = (await this.quotes()).length, hot = Math.max(0, ...this.nations().map((f) => (this.tension(f).set ? this.tension(f).t : 0)));
    const qf = c.files().find((x) => x.basename === 'Open Questions'); const answered = qf ? ((await this.app.vault.cachedRead(qf)).match(/^\s*[-*] \[x\]/gim) || []).length : 0;
    const A = (id, icon, name, desc, have, need) => ({ id, icon, name, desc, have: Math.min(have, need), need, done: have >= need });
    const list = [
      A('s1', 'dices', 'And so it begins', 'Play your first session', sess.length, 1), A('s5', 'flame', 'Still alive', 'Play 5 sessions', sess.length, 5), A('s20', 'crown', 'A saga', 'Play 20 sessions', sess.length, 20),
      A('n5', 'users', 'People person', 'Meet 5 people', npc.length, 5), A('n20', 'contact', 'Knows a guy', 'Meet 20 people', npc.length, 20), A('p1', 'map-pin', 'First footprints', 'Visit a place', loc.length, 1), A('p10', 'compass', 'Wayfinders', 'Visit 10 places', loc.length, 10),
      A('five', 'flag', 'Under five banners', 'Visit a place in all five nations', nat.size, 5), A('q1', 'check-circle', 'Job done', 'Finish a quest', done, 1), A('q5', 'swords', 'Problem solvers', 'Finish 5 quests', done, 5), A('l1', 'gem', 'Finders, keepers', 'Pick up loot worth a note', items.length, 1),
      A('m1', 'mail-open', 'Not addressed to you', 'Break the seal of a letter', letters, 1), A('w', 'flame-kindling', 'It was like that when we got here', 'A nation reaches "at war"', hot, 9), A('c10', 'quote', 'Quotable', 'Collect 10 quotes', quotes, 10), A('a5', 'lightbulb', 'We figured it out', 'Answer 5 open questions', answered, 5),
    ];
    for (const l of String(source || '').split('\n')) { const p = l.split('|').map((x) => x.trim()); if (p.length < 2 || !p[0]) continue; const got = p[3] || ''; list.push({ id: 'own-' + slug(p[0]), icon: p[2] || 'trophy', name: p[0], desc: plain(p[1]) + (got ? ' · ' + plain(got) : ''), have: got ? 1 : 0, need: 1, done: !!got, own: true, what: p[1], got, line: l }); }
    return list;
  }
  achievementsBlock(source, el, ctx) {
    const box = h('div', 'alf-ach', el);
    this.live(el, ctx, () => { this.achievements(source).then((L) => {
      box.innerHTML = ''; const n = L.filter((a) => a.done).length; const bar = h('div', 'alz-bar', box), add = h('button', 'alt-action is-primary', bar), E = this.plugin.edit, file = this.app.vault.getAbstractFileByPath(ctx.sourcePath); setIco(add, 'plus'); h('span', '', add, 'New achievement'); add.onclick = () => new AchModal(E, file).open(); h('div', 'alf-ach-sum', bar, `${n} of ${L.length} earned`); const g = h('div', 'alf-ach-grid', box);
      for (const a of L.sort((x, y) => y.done - x.done || (y.have / y.need) - (x.have / x.need))) { const d = h('div', 'alf-badge' + (a.done ? ' is-done' : ''), g); setIco(h('div', 'alf-medal', d), a.icon); const t = h('div', 'alf-badge-t', d); h('div', 'alf-badge-n', t, a.name); h('div', 'alf-badge-d', t, a.desc); if (!a.done && a.need > 1) { const b = h('div', 'alf-prog', t); h('i', '', b).style.width = (100 * a.have) / a.need + '%'; h('small', '', t, `${a.have} / ${a.need}`); } if (a.own) { d.classList.add('is-own'); d.title = 'Change'; d.onclick = () => new AchModal(E, file, a).open(); } }
    }).catch(console.error); });
  }
  async ownAchievements() { const f = this.c.files().find((x) => x.basename === 'Achievements'); return f ? ((await this.app.vault.cachedRead(f)).match(/^```althas-achievements[^\n]*\n([\s\S]*?)^```/m) || [])[1] || '' : ''; }
  async checkAchievements() {
    if (this.c.sharedRoot() === null) return; const got = (await this.achievements(await this.ownAchievements())).filter((a) => a.done), seen = this.s.achSeen;
    const fresh = seen ? got.filter((a) => !seen.includes(a.id)) : []; if (seen && !fresh.length) return;
    this.s.achSeen = [...new Set([...(seen || []), ...got.map((a) => a.id)])]; await this.plugin.saveSettings();
    fresh.forEach((a, i) => setTimeout(() => { const t = h('div', 'alf-toast', document.body); setIco(h('div', 'alf-medal', t), a.icon); const b = h('div', '', t); h('small', '', b, 'Achievement earned'); h('div', 'alf-badge-n', b, a.name); h('div', 'alf-badge-d', b, a.desc); setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 600); }, 6500); }, i * 1500));
  }

  // ---------- 9. information market (private): ```althas-market ----------
  // who pays for news about whom: enemies want to use it, friends want it buried
  buyers(f, fm) {
    const about = new Set(); for (const v of asList(fm.about)) { const g = this.c.resolve(v, f.path); const n = g ? this.nationOf(g, this.c.fm(g)) : NATION_STYLE[plain(v)] ? plain(v) : null; if (n) about.add(n); }
    const sold = this.linkNames(fm.sold_to), out = [];
    for (const subj of about) { const sf = this.nations().find((x) => x.basename === subj); if (!sf) continue; const m = this.c.fm(sf);
      for (const [k, score, why] of [['nemeses', 5, `nemesis of ${subj}`], ['enemies', 4, `enemy of ${subj}`], ['unfriendly', 3, `no friend of ${subj}`], ['allied', 2, `ally of ${subj} – would pay to bury it`]]) for (const n of this.linkNames(m[k])) if (!about.has(n)) { const o = out.find((q) => q.n === n); if (!o) out.push({ n, score, why }); else if (score > o.score) Object.assign(o, { score, why }); }
      out.push({ n: subj, score: 3, why: 'would pay for silence', self: true }); }
    return { about: [...about], list: out.map((b) => Object.assign(b, { sold: sold.includes(b.n) })).sort((a, b) => b.score - a.score) };
  }
  risk(fm, B) {
    if (fm.risk) return { r: String(fm.risk).toLowerCase(), why: 'set by you' };
    let p = 0; const why = []; const tr = String(fm.truth); if (tr === 'false') { p += 2; why.push('it is false'); } else if (tr !== 'true') { p += 1; why.push('not verified'); }
    const home = this.linkNames((this.c.fm(this.c.files().find((f) => f.path.startsWith((this.c.privateRoot() || '\0') + '/') && (this.c.fm(f) || {}).type === 'pc-private' && !/Party notes/.test(f.path))) || {}).nation)[0];
    if (home && B.about.includes(home)) { p += 1; why.push('hurts home'); } const sold = asList(fm.sold_to).length; if (sold) { p += sold; why.push(`sold ${sold}×`); }
    return { r: p >= 3 ? 'high' : p === 2 ? 'medium' : 'low', why: why.join(', ') || 'clean goods' };
  }
  marketBlock(source, el, ctx) {
    const box = h('div', 'alf-market', el);
    this.live(el, ctx, () => {
      box.innerHTML = ''; const R = this.privateOf('rumor'), F = this.privateOf('favour').filter((f) => this.c.fm(f).redeemed !== true), W = { small: 1, big: 3, 'life debt': 6 };
      const earned = R.reduce((s, f) => s + num(this.c.fm(f).earned), 0), mine = F.filter((f) => /they owe/i.test(this.c.fm(f).direction || '')), owe = F.filter((f) => !/they owe/i.test(this.c.fm(f).direction || '')), wt = (a) => a.reduce((s, f) => s + (W[String(this.c.fm(f).size)] || 1), 0);
      const L = h('div', 'alf-ledger', box); const cell = (ic, big, lab) => { const d = h('div', 'alf-led', L); setIco(h('span', '', d), ic); const t = h('div', '', d); h('b', '', t, big); h('small', '', t, lab); };
      cell('coins', `${earned} ${earned === 1 ? 'handful' : 'handfuls'}`, 'earned from secrets'); cell('message-circle-question', String(R.filter((f) => !asList(this.c.fm(f).sold_to).length).length), 'unsold – still exclusive');
      const a = wt(mine), b = wt(owe), sc = h('div', 'alf-scale', L), beam = h('div', 'alf-beam', sc); beam.style.transform = `rotate(${Math.max(-13, Math.min(13, (b - a) * 3))}deg)`; for (const [n, l] of [[mine.length, 'owe me'], [owe.length, 'I owe']]) { const p = h('div', 'alf-pan', beam); h('b', '', p, String(n)); h('small', '', p, l); }
      if (!R.length) { const e = h('div', 'alf-empty', box); h('p', '', e, 'No goods on the shelf yet. Rumors from your live notes land here after a session, or add one now.'); const nb = h('button', 'mod-cta', e, '@plus New rumor'); nb.onclick = () => this.c.quickNew('rumor'); return; }
      const g = h('div', 'alf-goods', box);
      for (const f of R.sort((x, y) => asList(this.c.fm(x).sold_to).length - asList(this.c.fm(y).sold_to).length || y.stat.mtime - x.stat.mtime)) {
        const fm = this.c.fm(f), B = this.buyers(f, fm), rk = this.risk(fm, B), d = h('div', 'alf-good', g), st = nationStyle(B.about[0]); d.style.setProperty('--nat', st.color);
        const tp = h('div', 'alf-good-top', d); h('span', 'alf-tag', tp, B.about.length ? 'about ' + B.about.join(' & ') : 'about: not set'); h('span', 'alf-tag is-risk-' + rk.r, tp, `risk ${rk.r}`).title = rk.why;
        const t = h('div', 'alf-good-n', d, f.basename); t.onclick = (e) => this.go(f, e); h('div', 'alf-good-s', d, [String(fm.truth) === 'true' ? 'verified' : String(fm.truth) === 'partly' ? 'partly true' : '', plain(fm.source) && 'from ' + plain(fm.source), rk.why].filter(Boolean).join(' · '));
        const bl = h('div', 'alf-buyers', d); if (!B.list.length) h('small', '', bl, 'Set "about" (a nation or person) to see who would pay.');
        for (const x of B.list.slice(0, 4)) { const r = h('div', 'alf-buyer' + (x.sold ? ' is-sold' : ''), bl); const ns = nationStyle(x.n); r.style.setProperty('--nat', ns.color); setIco(h('span', 'alf-bi', r), ns.icon); const m = h('div', '', r); h('b', '', m, x.n); h('small', '', m, x.sold ? 'sold' : x.why); const c = h('span', 'alf-int', r); c.title = 'How much they want it'; for (let i = 0; i < 5; i++) h('i', i < x.score ? 'on' : '', c); }
        const bt = h('div', 'alf-good-b', d); h('b', '', bt, fm.value ? (/^\d+$/.test(String(fm.value).trim()) ? fm.value + ' handfuls' : String(fm.value)) : 'no price yet'); const sell = h('button', '', bt, '@hand-coins Sell'); sell.onclick = () => new SellModal(this, f, B).open();
      }
    });
  }

  // ---------- relations: ```althas-relations ----------
  relationsBlock(source, el, ctx) {
    const cfg = this.conf(source), box = h('div', 'alf-rel', el), off = new Set(); let pinned = null, sig = '';
    const draw = (force) => {
      const N = this.nations(), P = this.sharedOf('pc'), all = this.sharedOf('npc'); const s = JSON.stringify([...N, ...P, ...all].map((f) => [f.path, this.c.fm(f)])); if (s === sig && !force) return; sig = s; box.innerHTML = '';
      const wrap = h('div', 'alf-rel-wrap', box), bar = h('div', 'alf-rel-bar', wrap); for (const [k, l, c] of RELS) { const b = h('button', 'alf-rel-f' + (off.has(k) ? ' is-off' : ''), bar); h('i', '', b).style.background = c; h('span', '', b, l); b.title = 'Show / hide'; b.onclick = () => { off.has(k) ? off.delete(k) : off.add(k); draw(true); }; }
      const VW = 1500, VH = 900, svg = el_('svg', { viewBox: `0 0 ${VW} ${VH}`, class: 'alf-rel-svg' }, wrap), info = h('div', 'alf-rel-info', wrap);
      const defs = el_('defs', {}, svg), gE = el_('g', {}, svg), gN = el_('g', {}, svg), pos = {}, meta = {}, edges = [], cx = VW / 2, cy = 430, R = 262; const uidp = 'r' + Math.random().toString(36).slice(2, 7);
      const order = ['Polaris', 'Hilltop', 'Armada', 'Jesthaen', 'Voldaen'], ns = N.slice().sort((a, b) => (order.indexOf(a.basename) + 99) % 99 - (order.indexOf(b.basename) + 99) % 99);
      ns.forEach((f, i) => { const a = -Math.PI / 2 + (i / ns.length) * Math.PI * 2; pos[f.basename] = { x: cx + Math.cos(a) * R * 1.62, y: cy + Math.sin(a) * R, r: 62, a }; });
      const node = (name, p, o) => {
        const g = el_('g', { class: 'alf-node ' + (o.cls || ''), transform: `translate(${p.x},${p.y})` }, gN); meta[name] = Object.assign({ g }, o);
        const id = uidp + slug(name); const cp = el_('clipPath', { id }, defs); el_('circle', { r: p.r - 3 }, cp); el_('circle', { r: p.r, class: 'alf-ring', style: `stroke:${o.color}` }, g);
        if (o.img) el_('image', { href: o.img, x: -p.r, y: -p.r, width: 2 * p.r, height: 2 * p.r, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${id})` }, g); else { el_('circle', { r: p.r - 3, style: `fill:hsl(${hue(name)} 40% 34%)` }, g); el_('text', { class: 'alf-ini', y: p.r * 0.22, 'font-size': p.r * 0.72 }, g).textContent = this.initials(name); }
        const ty = p.r + (o.big ? 26 : 19); el_('text', { class: o.big ? 'alf-nn' : 'alf-pn', y: ty }, g).textContent = name.length > 24 ? name.slice(0, 23) + '…' : name; if (o.sub) el_('text', { class: 'alf-ps', y: ty + 17 }, g).textContent = o.sub.length > 30 ? o.sub.slice(0, 29) + '…' : o.sub;
        g.addEventListener('mouseenter', () => { if (!pinned) focus(name); }); g.addEventListener('mouseleave', () => { if (!pinned) focus(null); }); g.addEventListener('click', (e) => { e.stopPropagation(); if ((e.metaKey || e.ctrlKey) && o.f) { this.go(o.f, e); return; } pinned = pinned === name ? null : name; focus(pinned); });
      };
      const pc = P.slice(0, 6); pc.forEach((f, i) => { const k = pc.length; pos[f.basename] = { x: cx + (i - (k - 1) / 2) * 92, y: cy - 8 + (i % 2 ? 34 : -12), r: 33 }; });
      const free = cfg.lines.filter(([k]) => k === 'person').map(([, v]) => v.split('|').map((x) => x.trim()));
      const groups = {}; all.forEach((f) => { const n = this.nationOf(f, this.c.fm(f)) || ''; (groups[n] = groups[n] || []).push(f); });
      for (const n in groups) { const G = groups[n], q = pos[n]; if (!q) continue; G.slice(0, 9).forEach((f, i) => { const ring = Math.floor(i / 5), k = Math.min(5, G.length - ring * 5), a = q.a + (n === 'Polaris' ? ((i % 5) % 2 ? 1 : -1) * (0.95 + Math.floor((i % 5) / 2) * 0.55) : ((i % 5) - (k - 1) / 2) * 0.78), d = 168 + ring * 82; pos[f.basename] = { x: Math.max(70, Math.min(VW - 70, q.x + Math.cos(a) * d)), y: Math.max(40, Math.min(VH - 58, q.y + Math.sin(a) * d)), r: 28 }; }); }
      const loose = [...(groups[''] || []).map((f) => f.basename), ...free.map((x) => x[0])]; loose.slice(0, 8).forEach((n, i) => { pos[n] = { x: cx + (i - (Math.min(8, loose.length) - 1) / 2) * 130, y: cy + 152, r: 26 }; });
      // crop to what is really there
      { const V = Object.values(pos); if (V.length) { const x0 = Math.min(...V.map((p) => p.x - p.r - 62)), x1 = Math.max(...Object.entries(pos).map(([n, p]) => p.x + Math.max(p.r + 30, n.length * 4.6 + 14))), y0 = Math.min(...V.map((p) => p.y - p.r)) - 24, y1 = Math.max(...V.map((p) => p.y + p.r + (p.r > 50 ? 52 : 46))) + 8; svg.setAttribute('viewBox', `${x0} ${y0} ${x1 - x0} ${y1 - y0}`); } }
      const edge = (a, b, color, dash, label, kind) => { const p = pos[a], q = pos[b]; if (!p || !q) return; const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, big = p.r > 50 && q.r > 50; let vx = mx - cx, vy = my - cy; const vl = Math.hypot(vx, vy) || 1; const k = big ? 46 : 0; const path = el_('path', { d: `M${p.x},${p.y}Q${mx + (vx / vl) * k * 2},${my + (vy / vl) * k * 2} ${q.x},${q.y}`, class: 'alf-edge' + (big ? ' is-big' : ''), style: `stroke:${color}`, 'stroke-dasharray': dash || 'none' }, gE); const t = label ? el_('text', { class: 'alf-el', x: mx + (vx / vl) * k, y: my + (vy / vl) * k - 5 }, gE) : null; if (t) t.textContent = label; edges.push({ a, b, path, t, label, kind, color }); };
      const pairs = new Map(); RELS.forEach(([k, l, c, d], lvl) => ns.forEach((f) => this.linkNames((this.c.fm(f) || {})[k]).forEach((o) => { const key = [f.basename, o].sort().join('|'); if (!pairs.has(key) || pairs.get(key).lvl < lvl) pairs.set(key, { a: f.basename, b: o, k, l, c, d, lvl }); })));
      for (const e of pairs.values()) if (!off.has(e.k)) edge(e.a, e.b, e.c, e.d, '', e.l);
      for (const n in groups) if (pos[n]) groups[n].forEach((f) => edge(f.basename, n, nationStyle(n).color, '', '', plain(this.c.fm(f).role) || 'belongs to'));
      cfg.lines.filter(([k]) => k === 'link').forEach(([, v]) => { const m = v.match(/^(.+?)\s*(?:->|→)\s*(.+?)\s*(?:\|\s*(.*))?$/); if (m) edge(m[1], m[2], '#cba6f7', '2 5', m[3] || '', m[3] || 'connected'); });
      const tone = { hostile: '#f38ba8', enemy: '#f38ba8', unfriendly: '#fab387', wary: '#f9e2af', friendly: '#a6e3a1', allied: '#a6e3a1' };
      ns.forEach((f) => node(f.basename, pos[f.basename], { f, big: true, cls: 'is-nation', color: nationStyle(f.basename).color, img: this.c.bannerFor(f, this.c.fm(f), 'nation'), sub: plain(this.c.fm(f).government) }));
      pc.forEach((f) => node(f.basename, pos[f.basename], { f, cls: 'is-pc', color: '#f5c2e7', img: this.portraitOf(f), sub: plain(this.c.fm(f).class) }));
      all.forEach((f) => { if (pos[f.basename]) node(f.basename, pos[f.basename], { f, cls: 'is-npc', color: tone[String(this.c.fm(f).attitude || '').toLowerCase()] || '#9399b2', img: this.portraitOf(f), sub: [plain(this.c.fm(f).role), /alive/i.test(this.c.fm(f).status || 'alive') ? '' : this.c.fm(f).status].filter(Boolean).pop() }); });
      free.forEach(([n, sub]) => { if (pos[n]) node(n, pos[n], { cls: 'is-npc', color: '#9399b2', sub }); });
      const focus = (name) => {
        const near = new Set([name]); edges.forEach((e) => { const on = !name || e.a === name || e.b === name; e.path.classList.toggle('is-dim', !on); e.path.classList.toggle('is-on', !!name && on); if (e.t) e.t.classList.toggle('is-on', !!name && on); if (on) { near.add(e.a); near.add(e.b); } });
        for (const n in meta) meta[n].g.classList.toggle('is-dim', !!name && !near.has(n)); info.innerHTML = ''; info.classList.toggle('is-on', !!name); if (!name) return;
        const m = meta[name]; h('div', 'alf-ri-n', info, name); if (m.sub) h('div', 'alf-ri-s', info, m.sub); edges.filter((e) => e.a === name || e.b === name).forEach((e) => { const r = h('div', 'alf-ri-r', info); h('i', '', r).style.background = e.color; h('span', '', r, e.a === name ? e.b : e.a); h('small', '', r, e.label || e.kind); });
        if (m.f) { const b = h('button', '', info, '@arrow-up-right Open note'); b.onclick = (ev) => { ev.stopPropagation(); this.go(m.f, ev); }; }
      };
      svg.addEventListener('click', () => { pinned = null; focus(null); }); if (pinned && meta[pinned]) focus(pinned); else pinned = null;
    };
    this.live(el, ctx, () => draw(false));
  }

  install() {
    const p = this.plugin, B = (n, fn) => p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx));
    B('banners', this.bannersBlock); B('courier', this.courierBlock); B('achievements', this.achievementsBlock); B('market', this.marketBlock); B('relations', this.relationsBlock);
    p.addCommand({ id: 'play-intro', name: 'Play the "Previously on …" intro', callback: () => this.playIntro() });
    p.register(() => { this.dead = true; document.querySelectorAll('.alf-intro, .alf-toast').forEach((e) => e.remove()); });
    this.app.workspace.onLayoutReady(() => { setTimeout(() => this.checkAchievements().catch(console.error), 12000); let t; p.registerEvent(this.app.metadataCache.on('resolved', () => { clearTimeout(t); t = setTimeout(() => this.checkAchievements().catch(console.error), 15000); })); });
  }
}
const el_ = (tag, attrs, parent) => el(tag, attrs, parent);

class PosterModal extends Modal {
  constructor(feat, f) { super(feat.app); this.feat = feat; this.f = f; }
  onOpen() {
    const c = this.contentEl, fm = this.feat.c.fm(this.f) || {}; c.addClass('alf-poster'); const miss = /missing|captured/i.test(fm.status || '');
    const o = { title: miss ? 'Missing' : 'Wanted', text: plain(fm.role), reward: miss ? 'For any word' : '10 bags of gold' }; const cv = h('canvas', 'alf-poster-cv', c), side = h('div', 'alf-poster-side', c); h('h3', '', side, 'Poster'); let t;
    const draw = () => { clearTimeout(t); t = setTimeout(() => this.feat.drawPoster(cv, this.f, o).catch(console.error), 120); };
    const quick = h('div', 'alf-poster-q', side); const I = {}; const inp = (k, l) => { h('label', '', side, l); const i = h('input', '', side); i.type = 'text'; i.value = o[k]; i.oninput = () => { o[k] = i.value; draw(); }; I[k] = i; };
    for (const x of ['Wanted', 'Missing', 'Dead or alive', 'Traitor']) { const b = h('button', '', quick, x); b.onclick = () => { o.title = I.title.value = x; draw(); }; }
    inp('title', 'Heading'); inp('text', 'Text'); inp('reward', 'Reward');
    const save = h('button', 'mod-cta', side, '@download Save to the note'); save.onclick = async () => {
      save.disabled = true;
      try {
        await this.feat.drawPoster(cv, this.f, o); const blob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.88)), app = this.app, C = this.feat.c, shared = C.sharedRoot(), inS = shared !== null && this.f.path.startsWith(shared + '/');
        const dir = C.join(inS ? shared : C.privateRoot() || '', '99 System/Assets/Posters'); await C.ensureFolder(dir); const name = safeName(this.f.basename) + ' Poster.jpg', p = C.join(dir, name), old = app.vault.getAbstractFileByPath(p), buf = await blob.arrayBuffer();
        if (old) await app.vault.modifyBinary(old, buf); else await app.vault.createBinary(p, buf);
        await app.vault.process(this.f, (x) => (x.includes('[[' + name) ? x : x.replace(/\s*$/, '\n\n') + `## Poster\n![[${name}|360]]\n`)); new Notice('Poster saved in ' + this.f.basename); this.close();
      } catch (e) { console.error(e); new Notice('Could not save the poster: ' + e.message); save.disabled = false; }
    };
    draw();
  }
  onClose() { this.contentEl.empty(); }
}
class SellModal extends Modal {
  constructor(feat, f, B) { super(feat.app); this.feat = feat; this.f = f; this.B = B; }
  onOpen() {
    const c = this.contentEl; c.addClass('alf-sell'); h('h3', '', c, 'Sell: ' + this.f.basename); let who = (this.B.list.find((b) => !b.sold) || {}).n || '', price = String(num((this.feat.c.fm(this.f) || {}).value) || 1);
    h('label', '', c, 'To whom?'); const row = h('div', 'alf-poster-q', c), inp = h('input', '', c); inp.type = 'text'; inp.value = who; inp.placeholder = 'A nation or a person'; inp.oninput = () => (who = inp.value); for (const b of this.B.list) { const x = h('button', '', row, b.n); x.onclick = () => { who = inp.value = b.n; }; }
    h('label', '', c, 'For how many handfuls of gold?'); const pr = h('input', '', c); pr.type = 'number'; pr.min = '0'; pr.value = price; pr.oninput = () => (price = pr.value);
    const ok = h('button', 'mod-cta', c, '@hand-coins Deal'); ok.onclick = async () => { const n = plain(who); if (!n) { new Notice('Who buys it?'); return; } await this.app.fileManager.processFrontMatter(this.f, (x) => { x.sold_to = [...asList(x.sold_to), `[[${n}]]`]; x.earned = num(x.earned) + num(price); }); new Notice(`Sold to ${n} for ${num(price)}. Pleasure doing business.`); this.close(); };
  }
  onClose() { this.contentEl.empty(); }
}

// ===================== Althas more: clocks, investigation wall, bets, bonds, journal, tarot, DM cockpit =====================
// Small shared stores: one JSON object per line in a code block of a note (merges well when several people sync).
class LineStore {
  constructor(app, file, lang) { this.app = app; this.file = file; this.lang = lang; this.re = new RegExp('```' + lang + '[^\\n]*\\n([\\s\\S]*?)\\n?```'); }
  parse(text) { const M = new Map(), m = String(text || '').match(this.re); if (m) for (const l of m[1].split('\n')) { try { const o = JSON.parse(l); if (o && o.id) M.set(o.id, o); } catch (e) { /* skip broken line */ } } return M; }
  async load() { return this.parse(await this.app.vault.read(this.file)); }
  async mutate(fn) { await this.app.vault.process(this.file, (t) => { const M = this.parse(t); fn(M); const b = '```' + this.lang + '\n' + [...M.values()].map((o) => JSON.stringify(o)).join('\n') + '\n```'; return this.re.test(t) ? t.replace(this.re, () => b) : t.replace(/\s*$/, '\n\n') + b + '\n'; }); }
}
const hide1 = (s) => btoa(unescape(encodeURIComponent(s))).split('').reverse().join('');
const show1 = (s) => { try { return decodeURIComponent(escape(atob(String(s).split('').reverse().join('')))); } catch (e) { return '?'; } };
const hash = (s) => { let x = 5381; for (const c of String(s)) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };
const roman = (n) => { let r = ''; for (const [v, s] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += s; n -= v; } return r; };

class More {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  me() { return this.plugin.settings.userName || 'someone'; }
  // a block that keeps its data in its own note and redraws when that note changes
  stored(el, ctx, lang, render) {
    const file = this.app.vault.getAbstractFileByPath(ctx.sourcePath); if (!file) { el.textContent = 'Open this in its own note.'; return null; }
    const st = new LineStore(this.app, file, lang), child = new obsidian.MarkdownRenderChild(el); let t, busy = 0;
    const go = async () => { const my = ++busy; const M = await st.load(); if (my === busy) await render(M, st, go); };
    child.registerEvent(this.app.vault.on('modify', (f) => { if (f.path !== file.path) return; clearTimeout(t); t = setTimeout(() => { if (!el.querySelector('.is-dragging') && !el.contains(document.activeElement && document.activeElement.matches('input,textarea') ? document.activeElement : null)) go().catch(console.error); }, 150); }));
    ctx.addChild(child); go().catch(console.error); return go;
  }
  ask(title, value, placeholder) { return ask(this.app, title, value || '', placeholder || ''); }

  // ---------- 3. clocks: ```althas-clocks ----------
  clockData() {
    const now = dayIdx(this.c.todayIngame()), ev = [], seg = [];
    if (now !== null) for (const f of this.f.sharedOf('event')) { const fm = this.c.fm(f), a = dayIdx(fm['fc-date']), b = dayIdx(fm['fc-end']); if (a === null || (b === null ? a : b) < now) continue; ev.push({ f, name: String(fm['fc-display-name'] || f.basename), days: a - now, date: fmtDay(fm['fc-date']) }); }
    for (const f of this.f.sharedOf('clock')) { const fm = this.c.fm(f); if (fm.done === true) continue; const size = Math.max(2, Math.min(12, num(fm.size) || 6)); seg.push({ f, name: f.basename, size, p: Math.min(size, num(fm.progress)) }); }
    return { now, ev: ev.sort((a, b) => a.days - b.days), seg };
  }
  clocksBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-clocks', el), max = num(cfg.max) || 6; let sig = '';
    this.f.live(el, ctx, () => {
      const D = this.clockData(), s = JSON.stringify([D.now, D.ev.map((e) => [e.name, e.days]), D.seg.map((e) => [e.name, e.p, e.size])]); if (s === sig) return; sig = s; box.innerHTML = '';
      const polar = (a, r) => [50 + Math.sin(a) * r, 50 - Math.cos(a) * r].map((x) => x.toFixed(2)).join(' ');
      const arc = (a, b, r) => `M50 50L${polar(a, r)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${polar(b, r)}Z`;
      for (const e of D.ev.slice(0, max)) {
        const d = h('div', 'alm-clock' + (e.days <= 3 ? ' is-hot' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d), left = Math.max(0, Math.min(1, e.days / 30));
        el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg); if (left < 1) el_('path', { d: left <= 0 ? '' : arc(0, left * 2 * Math.PI - 0.001, 40), class: 'alm-left' }, svg); else el_('circle', { cx: 50, cy: 50, r: 40, class: 'alm-left' }, svg);
        for (let i = 0; i < 12; i++) el_('line', { x1: 50, y1: 6, x2: 50, y2: i % 3 ? 9 : 12, transform: `rotate(${i * 30} 50 50)`, class: 'alm-tick' }, svg); el_('circle', { cx: 50, cy: 50, r: 25, class: 'alm-core' }, svg);
        el_('text', { x: 50, y: e.days <= 0 ? 55 : 54, class: 'alm-num' + (e.days <= 0 ? ' is-word' : '') }, svg).textContent = e.days <= 0 ? 'NOW' : e.days; if (e.days > 0) el_('text', { x: 50, y: 65, class: 'alm-unit' }, svg).textContent = e.days === 1 ? 'day' : 'days';
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = svg.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, e.date);
      }
      for (const e of D.seg) {
        const full = e.p >= e.size, d = h('div', 'alm-clock is-seg' + (full ? ' is-full' : ''), box), svg = el_('svg', { viewBox: '0 0 100 100' }, d); el_('circle', { cx: 50, cy: 50, r: 46, class: 'alm-dial' }, svg);
        const set = (v) => this.app.fileManager.processFrontMatter(e.f, (x) => { x.progress = Math.max(0, Math.min(e.size, v)); }).catch(console.error);
        for (let i = 0; i < e.size; i++) { const p = el_('path', { d: arc((i / e.size) * 2 * Math.PI, ((i + 1) / e.size) * 2 * Math.PI, 42), class: 'alm-seg' + (i < e.p ? ' is-on' : '') }, svg); p.addEventListener('click', () => set(i + 1 === e.p ? i : i + 1)); }
        const n = h('div', 'alm-clock-n', d, e.name); n.onclick = (x) => this.f.go(e.f, x); h('div', 'alm-clock-s', d, full ? 'It happens!' : `${e.p} of ${e.size}`);
      }
      if (D.now === null) h('div', 'alm-hint', box, 'Set the in-game date above and the countdowns to your events start running.');
      const b = h('button', 'alm-addclock', box, '@plus Clock'); b.title = 'A clock you fill by hand, e.g. "The guards find us"'; b.onclick = () => this.c.quickNew('clock');
    });
  }

  // ---------- 4. investigation wall: ```althas-board  (quest: Name) ----------
  async boardItems(quest) {
    const out = [], shared = this.c.sharedRoot(), RL = this.app.metadataCache.resolvedLinks || {}, seen = new Set(), kinds = new Set(['npc', 'location', 'event', 'item', 'nation']);
    const add = (f) => { if (!f || seen.has(f.path) || f.path === quest.path || !f.path.startsWith(shared + '/') || !kinds.has((this.c.fm(f) || {}).type)) return; seen.add(f.path); out.push({ id: 'n:' + f.basename, kind: 'photo', f, type: this.c.fm(f).type }); };
    const get = (p) => this.app.vault.getAbstractFileByPath(p); Object.keys(RL[quest.path] || {}).forEach((p) => add(get(p))); for (const p in RL) if (RL[p][quest.path] && ['npc', 'location', 'event', 'item'].includes((this.c.fm(get(p)) || {}).type)) add(get(p));
    out.sort((a, b) => (a.type === 'nation') - (b.type === 'nation')); const names = new Set(out.filter((o) => o.type !== 'nation').map((o) => o.f.basename).concat(quest.basename)), texts = new Set();
    const clue = (raw, kind) => { const t = plain(raw.replace(/\s*\(\[\[Session[^\]]*\]\]\)\s*$/, '')); const k = t.toLowerCase(); if (!t || texts.has(k)) return; texts.add(k); out.push({ id: 'c:' + hash(k), kind, text: t, to: [...new Set([...linksIn(raw).map((x) => x.split('/').pop()), ...out.filter((o) => o.f && o.type !== 'nation' && t.includes(o.f.basename)).map((o) => o.f.basename)])] }); };
    const raws = (text) => String(text).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => l.match(/^\s*[-*]\s+(\[.\]\s+)?(.*\S)\s*$/)).filter(Boolean);
    raws(await this.app.vault.cachedRead(quest)).forEach((m) => clue(m[2], 'clue'));
    for (const s of this.c.sessions()) if (s.f.path.startsWith(shared + '/')) raws(await this.app.vault.cachedRead(s.f)).forEach((m) => { const L = linksIn(m[2]).map((x) => x.split('/').pop()); if (L.some((x) => names.has(x)) && plain(m[2]) !== L[0]) clue(m[2], 'clue'); });
    const qf = this.c.files().find((x) => x.basename === 'Open Questions'); if (qf) raws(await this.app.vault.cachedRead(qf)).forEach((m) => { if (/\[ \]/.test(m[1] || '') && linksIn(m[2]).some((x) => names.has(x.split('/').pop()))) clue(m[2].replace(/\s*\(\[\[[^\]]*\]\]\)\s*$/, '') + ' ' + '', 'question'); });
    return out.slice(0, 40);
  }
  boardBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-wall-box', el); let mode = null, first = null;
    this.stored(el, ctx, 'althas-board-data', async (M, st, redraw) => {
      const quest = cfg.quest && this.c.resolve(cfg.quest, ctx.sourcePath); if (!quest) { box.textContent = `No quest "${cfg.quest || ''}" found.`; return; }
      const auto = (await this.boardItems(quest)).filter((o) => !(M.get('p:' + o.id) || {}).hidden), own = [...M.values()].filter((o) => o.t === 'note').map((o) => ({ id: o.id, kind: 'sticky', text: o.text, by: o.by, to: [], own: true })), all = [...auto, ...own];
      box.innerHTML = ''; const bar = h('div', 'alm-wall-bar', box), scroll = h('div', 'alm-wall-scroll', box), wall = h('div', 'alm-wall', scroll), svg = el_('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', class: 'alm-strings' }, wall);
      const hint = h('span', 'alm-hint', null, ''), say = () => { hint.textContent = mode === 'string' ? (first ? 'Now click the second pin card.' : 'Click two cards to tie them together. Click a string to cut it.') : 'Drag cards around · double-click opens the note'; wall.classList.toggle('is-tying', mode === 'string'); sb.classList.toggle('is-active', mode === 'string'); };
      const nb = h('button', '', bar, '@sticky-note Add a note'); nb.onclick = async () => { const t = await this.ask('What did you find out?', '', 'The seal was forged'); if (!t) return; await st.mutate((D) => { const id = uid('s'); D.set(id, { id, t: 'note', text: t.trim(), by: this.me() }); D.set('p:' + id, { id: 'p:' + id, x: 42 + Math.random() * 16, y: 38 + Math.random() * 14 }); }); redraw(); };
      const sb = h('button', '', bar, '@spline Red string'); sb.onclick = () => { mode = mode ? null : 'string'; first = null; say(); }; bar.appendChild(hint);
      const hid = [...M.values()].filter((o) => o.hidden).length; if (hid) { const u = h('button', 'alm-quiet', bar, `@rotate-ccw ${hid} taken down`); u.title = 'Put them back on the wall'; u.onclick = async () => { await st.mutate((D) => { for (const o of D.values()) delete o.hidden; }); redraw(); }; }
      const pos = {}, nodes = {}, ph = all.filter((o) => o.kind === 'photo'), tx = all.filter((o) => o.kind !== 'photo');
      ph.forEach((o, i) => { const per = 7, r = Math.floor(i / per), n = Math.min(per, ph.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * (n > 5 ? 13.4 : 17), y: 5 + r * 30 + ((i % 2) * 3) }; }); const y0 = ph.length > 7 ? 70 : 52;
      tx.forEach((o, i) => { const per = 5, r = Math.floor(i / per), n = Math.min(per, tx.length - r * per); pos[o.id] = { x: 50 + ((i % per) - (n - 1) / 2) * 18.5 + (r % 2 ? 3 : 0), y: y0 + r * 21 + (i % 2) * 3 }; });
      for (const o of all) { const p = M.get('p:' + o.id); if (p && p.x !== undefined) pos[o.id] = { x: p.x, y: p.y }; }
      const low = Math.max(0, ...all.map((o) => pos[o.id].y)); wall.style.setProperty('--rows', String(Math.max(1, (low + 26) / 88))); 
      const strings = []; const byName = {}; ph.forEach((o) => { byName[o.f.basename] = o.id; }); all.forEach((o) => (o.to || []).forEach((n) => { if (byName[n]) strings.push({ a: o.id, b: byName[n], auto: true }); })); for (const o of M.values()) if (o.t === 'string') strings.push(o);
      const cut = new Set([...M.values()].filter((o) => o.t === 'cut').map((o) => o.id)), lines = strings.filter((s) => pos[s.a] && pos[s.b] && !cut.has('x:' + s.a + '|' + s.b));
      const path = (s) => { const a = pos[s.a], b = pos[s.b]; return `M${a.x} ${a.y}Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 3} ${b.x} ${b.y}`; };
      for (const s of lines) { s.hit = el_('path', { d: path(s), class: 'alm-hit' }, svg); s.el = el_('path', { d: path(s), class: 'alm-string' + (s.auto ? '' : ' is-own') }, svg); s.hit.addEventListener('click', async () => { if (mode !== 'string') return; await st.mutate((D) => { if (s.auto) { const id = 'x:' + s.a + '|' + s.b; D.set(id, { id, t: 'cut' }); } else D.delete(s.id); }); redraw(); }); }
      for (const o of all) {
        const p = pos[o.id], rnd = seeded(o.id), c = h('div', 'alm-pin is-' + o.kind, wall); nodes[o.id] = c; c.style.left = p.x + '%'; c.style.top = p.y + '%'; c.style.setProperty('--rot', ((rnd() - 0.5) * 7).toFixed(1) + 'deg'); h('i', 'alm-tack', c);
        const inner = h('div', 'alm-paper', c); if (o.kind === 'photo') { const im = h('div', 'alm-photo', inner), src = this.f.portraitOf(o.f) || (o.type === 'npc' ? null : this.c.bannerFor(o.f, this.c.fm(o.f), o.type)); if (src) im.style.backgroundImage = `url("${src}")`; else { im.classList.add('is-blank'); setIco(im, 'user-round'); } h('b', '', inner, o.f.basename); const st2 = String(this.c.fm(o.f).status || ''); if (/missing|dead|captured/i.test(st2)) h('em', '', inner, st2); }
        else { h('span', '', inner, o.text); if (o.by) h('small', '', inner, '– ' + o.by); }
        const x = h('button', 'alm-x', c, '@x'); x.title = o.own ? 'Throw away' : 'Take down (the note stays)'; x.onpointerdown = (e) => e.stopPropagation(); x.onclick = async (e) => { e.stopPropagation(); await st.mutate((D) => { if (o.own) { D.delete(o.id); D.delete('p:' + o.id); } else D.set('p:' + o.id, Object.assign({ id: 'p:' + o.id }, D.get('p:' + o.id), { hidden: true })); }); redraw(); };
        if (o.f) c.ondblclick = (e) => this.f.go(o.f, e);
        c.onpointerdown = (e) => {
          if (e.button) return; e.preventDefault();
          if (mode === 'string') { if (!first) { first = o.id; c.classList.add('is-first'); say(); } else if (first !== o.id) { const a = first; first = null; st.mutate((D) => { const id = uid('t'); D.set(id, { id, t: 'string', a, b: o.id, by: this.me() }); }).then(redraw); } return; }
          const r = wall.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = p.x, oy = p.y; let moved = false; c.setPointerCapture && c.setPointerCapture(e.pointerId); c.classList.add('is-dragging');
          c.onpointermove = (q) => { if (Math.hypot(q.clientX - sx, q.clientY - sy) > 3) moved = true; if (!moved) return; p.x = Math.max(4, Math.min(96, ox + ((q.clientX - sx) / r.width) * 100)); p.y = Math.max(2, Math.min(92, oy + ((q.clientY - sy) / r.height) * 100)); c.style.left = p.x + '%'; c.style.top = p.y + '%'; lines.forEach((s) => { if (s.a === o.id || s.b === o.id) { s.el.setAttribute('d', path(s)); s.hit.setAttribute('d', path(s)); } }); };
          c.onpointerup = c.onpointercancel = () => { c.onpointermove = c.onpointerup = c.onpointercancel = null; c.classList.remove('is-dragging'); if (moved) st.mutate((D) => { D.set('p:' + o.id, Object.assign({}, D.get('p:' + o.id), { id: 'p:' + o.id, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 })); }).catch(console.error); };
        };
      }
      say(); if (!all.length) h('div', 'alm-hint alm-center', wall, 'Nothing on the wall yet.');
    });
  }

  // ---------- 6. bets: ```althas-bets ----------
  betsBlock(source, el, ctx) {
    const box = h('div', 'alm-bets', el);
    this.stored(el, ctx, 'althas-bets-data', async (M, st, redraw) => {
      box.innerHTML = ''; const bets = [...M.values()].filter((o) => o.t === 'bet').reverse(), tips = [...M.values()].filter((o) => o.t === 'tip'), me = this.me(), score = {};
      bets.filter((b) => b.done).forEach((b) => tips.filter((t) => t.bet === b.id).forEach((t) => { score[t.who] = (score[t.who] || 0) + (t.ok ? 1 : 0); }));
      const top = h('div', 'alm-bets-top', box); const S = Object.entries(score).sort((a, b) => b[1] - a[1]); if (S.length) S.forEach(([w, n], i) => { const s = h('span', 'alm-score' + (i ? '' : ' is-first'), top); if (!i && n) setIco(s, 'crown'); h('b', '', s, w); h('span', '', s, String(n)); }); else h('span', 'alm-hint', top, 'Nobody has been right yet.');
      const nb = h('button', 'mod-cta', top, '@plus New bet'); nb.onclick = async () => { const q = await this.ask('What are we betting on?', '', 'Who kidnapped Clover?'); if (!q) return; await st.mutate((D) => { const id = uid('b'); D.set(id, { id, t: 'bet', q: q.trim(), by: me, on: today() }); }); redraw(); };
      if (!bets.length) h('div', 'alf-empty', box, 'Start a bet. Everybody writes a guess, and nobody sees the others until you open the envelopes.');
      const g = h('div', 'alm-bet-grid', box);
      for (const b of bets) {
        const T = tips.filter((t) => t.bet === b.id), mine = T.find((t) => t.who === me), d = h('div', 'alm-bet' + (b.open ? ' is-open' : ''), g); h('div', 'alm-bet-q', d, b.q); h('div', 'alm-bet-s', d, `${b.by} · ${b.on}${b.done ? ' · settled' : ''}`);
        const L = h('div', 'alm-tips', d); for (const t of T) { const r = h('div', 'alm-tip' + (b.done ? (t.ok ? ' is-ok' : ' is-no') : ''), L); setIco(r, b.open ? (b.done ? (t.ok ? 'check' : 'x') : 'mail-open') : 'mail'); h('b', '', r, t.who); h('span', '', r, b.open ? show1(t.x) : t.who === me ? show1(t.x) + ' (only you see this)' : 'sealed'); if (b.open && !b.done) { const k = h('button', 'alm-ok' + (t.ok ? ' is-on' : ''), r, '@check'); k.title = 'Was right'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(t.id); if (q) q.ok = !q.ok; }); redraw(); }; } }
        if (!T.length) h('small', '', L, 'No guesses yet.'); const row = h('div', 'alm-bet-b', d);
        if (!b.open) {
          const m = h('button', mine ? '' : 'mod-cta', row, mine ? '@pencil Change my guess' : '@feather My guess'); m.onclick = async () => { const x = await this.ask(b.q, mine ? show1(mine.x) : '', 'Your guess'); if (!x) return; await st.mutate((D) => { const id = 'g:' + b.id + ':' + slug(me); D.set(id, { id, t: 'tip', bet: b.id, who: me, x: hide1(x.trim()) }); }); redraw(); };
          if (T.length) { const o = h('button', '', row, '@mail-open Open the envelopes'); o.onclick = async () => { if (!(await confirm(this.app, 'Open the envelopes?', 'Everybody sees all guesses, and nobody can change theirs any more.', 'Open'))) return; await st.mutate((D) => { const q = D.get(b.id); if (q) q.open = true; }); redraw(); }; }
        } else if (!b.done) { const k = h('button', 'mod-cta', row, '@gavel Settle'); k.title = 'Tick everyone who was right first'; k.onclick = async () => { await st.mutate((D) => { const q = D.get(b.id); if (q) q.done = true; }); redraw(); }; }
      }
    });
  }

  // ---------- 7. bonds between the characters: ```althas-bonds ----------
  bondsBlock(source, el, ctx) {
    const cfg = this.f.conf(source), priv = /^(yes|true)$/i.test(cfg.private || ''), box = h('div', 'alm-bonds', el), TONES = [['warm', '#a6e3a1', 'heart'], ['owes', '#f9e2af', 'hand-coins'], ['doubt', '#fab387', 'eye'], ['tense', '#f38ba8', 'zap'], ['plain', '#89b4fa', 'link']];
    this.stored(el, ctx, 'althas-bonds-data', async (M, st, redraw) => {
      box.innerHTML = ''; const P = this.f.sharedOf('pc').sort((a, b) => a.basename.localeCompare(b.basename)), me = P.find((p) => slug(p.basename) === slug(priv ? String(this.c.rootFor(ctx.sourcePath) || '').split('/').pop() : this.me())) || P.find((p) => slug(p.basename) === slug(this.me())); if (P.length < 2) { box.textContent = 'Needs at least two character notes.'; return; }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const A = P[i], B = P[j]; if (priv && me && A !== me && B !== me) continue; const d = h('div', 'alm-bond', box), hd = h('div', 'alm-bond-h', d); this.f.face(hd, A, 'is-s'); setIco(h('span', 'alm-bond-l', hd), priv ? 'lock' : 'link'); this.f.face(hd, B, 'is-s'); h('div', 'alm-bond-n', d, `${A.basename} & ${B.basename}`);
        for (const [x, y] of [[A, B], [B, A]]) {
          const id = `d:${slug(x.basename)}>${slug(y.basename)}`, o = M.get(id) || {}, t = TONES.find((q) => q[0] === o.tone) || TONES[4], r = h('div', 'alm-dir' + (o.text ? '' : ' is-empty'), d); r.style.setProperty('--tone', t[1]); const ic = h('button', 'alm-tone', r); setIco(ic, t[2]); ic.title = 'Change the mood'; const b = h('div', '', r); h('small', '', b, `${x.basename} → ${y.basename}`); h('div', '', b, o.text || (priv ? 'What nobody else knows …' : `How does ${x.basename} feel about ${y.basename}?`));
          b.onclick = async () => { const v = await this.ask(`${x.basename} → ${y.basename}`, o.text, priv ? 'Only in your vault' : 'Trusts him with the ships, not with the money'); if (v === null || v === undefined) return; await st.mutate((D) => { if (!v.trim()) D.delete(id); else D.set(id, Object.assign({ id, tone: 'plain' }, D.get(id), { text: v.trim() })); }); redraw(); };
          ic.onclick = async () => { const n = TONES[(TONES.indexOf(t) + 1) % TONES.length][0]; await st.mutate((D) => D.set(id, Object.assign({ id, text: '' }, D.get(id), { tone: n }))); redraw(); };
        }
      }
    });
  }

  // ---------- 8. travel journal: ```althas-journal ----------
  async journalPages(cfg) {
    const c = this.c, F = this.f, pages = [], pg = (cls) => { const d = document.createElement('div'); d.className = 'alm-page ' + (cls || ''); pages.push(d); return d; }, sess = c.sessions(), quotes = [];
    const qf = c.files().find((x) => x.basename === 'Quotes'); if (qf) (await this.app.vault.cachedRead(qf)).split('\n').forEach((l) => { const m = l.match(/^\s*[-*]\s+(.*?)\s*\(\[\[([^\]|]+)/); if (m) quotes.push([plain(m[1]), m[2]]); });
    const cv = pg('is-cover'); setIco(h('div', 'alm-cover-i', cv), 'compass'); h('div', 'alm-cover-t', cv, cfg.title || 'Travel Journal'); h('div', 'alm-cover-s', cv, F.sharedOf('pc').map((f) => f.basename).join(', ')); 
    const who = pg(); h('div', 'alm-h3', who, 'Who we are'); for (const f of F.sharedOf('pc')) { const r = h('div', 'alm-j-pc', who), fm = c.fm(f); F.face(r, f, 'is-s'); const t = h('div', '', r); h('b', '', t, f.basename); h('span', '', t, [fm.class, fm.ancestry, fm.community].filter(Boolean).map(plain).join(' · ')); }
    for (const s of sess) {
      const fm = s.fm, text = await this.app.vault.cachedRead(s.f), a = pg('is-pic'), im = c.bannerFor(s.f, fm, 'session'); const p = h('div', 'alm-j-photo', a); if (im) p.style.backgroundImage = `url("${im}")`; h('div', 'alm-j-date', a, fmtDay(fm['fc-date']) || String(fm.date || '')); h('div', 'alm-h3', a, s.f.basename.replace(/^Session \d+\s*[–-]\s*/, '')); if (fm.summary) h('p', 'alm-j-lead', a, plain(fm.summary)); if (fm.location) h('div', 'alm-j-place', a, plain(fm.location));
      const b = pg(), news = F.bullets(text, /what happened|passiert|recap/i).filter((x) => x !== plain(fm.summary)); h('div', 'alm-h4', b, news.length ? 'What happened' : 'Nothing written down'); news.slice(0, 9).forEach((x) => h('p', 'alm-j-b', b, x)); if (!news.length) h('p', 'alm-j-b', b, 'The ink must have dried up that evening.');
      const met = asList(fm.npcs).map((n) => c.resolve(n, s.f.path)).filter(Boolean).slice(0, 5); if (met.length) { h('div', 'alm-h4', b, 'We met'); const r = h('div', 'alm-j-met', b); met.forEach((f) => { const w = h('div', '', r); F.face(w, f, 'is-s'); h('small', '', w, f.basename); }); }
      const q = quotes.find((x) => x[1] === s.f.basename); if (q) h('div', 'alm-j-q', b, q[0]);
    }
    const note = c.files().find((f) => f.basename === 'Althas Map'); if (note) {
      const d = parseData(await this.app.vault.cachedRead(note)), img = this.app.metadataCache.getFirstLinkpathDest('Althas Map.png', note.path); if (img) {
        const m = pg('is-map'); h('div', 'alm-h3', m, 'Where we have been'); const src = this.app.vault.getResourcePath(img), size = await new Promise((r) => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.onerror = () => r(null); i.src = src; });
        if (size) { const svg = el_('svg', { viewBox: `60 50 ${size[0] - 120} ${size[1] - 100}` }, m); el_('image', { href: src, width: size[0], height: size[1] }, svg); for (const it of d.items.values()) { if (it.kind !== 'marker' || !TOKENS[(it.style || {}).shape]) continue; const col = (it.style || {}).color || '#a33', P = [...(it.trail || []).filter((q) => q.date).map((q) => q.pt), it.pts[0]]; if (P.length > 1) el_('polyline', { points: P.map((q) => q.join(',')).join(' '), fill: 'none', stroke: col, 'stroke-width': 11, 'stroke-dasharray': '26 18', 'stroke-linejoin': 'round' }, svg); P.forEach((q, i) => el_('circle', { cx: q[0], cy: q[1], r: i === P.length - 1 ? 24 : 12, fill: col, stroke: '#3a2713', 'stroke-width': 6 }, svg)); } }
      } }
    const end = pg('is-end'); h('div', 'alm-j-q', end, 'To be continued …'); if (pages.length % 2) pages.splice(pages.length - 1, 0, (() => { const d = document.createElement('div'); d.className = 'alm-page'; return d; })());
    return pages;
  }
  journalBlock(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alm-journal', el); let at = 0, sig = '', turning = false;
    this.f.live(el, ctx, () => { (async () => {
      const s = JSON.stringify([this.c.sessions().map((x) => [x.f.path, x.f.stat.mtime]), this.f.sharedOf('pc').map((f) => this.c.fm(f))]); if (s === sig) return; sig = s; const P = await this.journalPages(cfg); box.innerHTML = '';
      const book = h('div', 'alm-book', box), L = h('div', 'alm-side is-l', book), R = h('div', 'alm-side is-r', book), nav = h('div', 'alm-j-nav', box), back = h('button', '', nav, '@chevron-left'), lab = h('span', '', nav), next = h('button', '', nav, '@chevron-right'), pr = h('button', 'alm-print', nav, '@printer Print / PDF');
      const put = (w, i) => { w.innerHTML = ''; if (P[i]) w.appendChild(P[i]); }, narrow = () => box.clientWidth < 620, max = () => (narrow() ? P.length - 1 : P.length - 2);
      const show = () => { book.classList.toggle('is-one', narrow()); at = Math.max(0, Math.min(max(), narrow() ? at : at - (at % 2))); if (narrow()) { L.innerHTML = ''; put(R, at); } else { put(L, at); put(R, at + 1); } lab.textContent = narrow() ? `${at + 1} / ${P.length}` : `${at + 1}–${at + 2} / ${P.length}`; back.disabled = at <= 0; next.disabled = at >= max(); };
      const turn = (d) => { const n = narrow() ? 1 : 2, to = at + d * n; if (turning || to < 0 || to > max()) return; if (narrow()) { at = to; show(); return; } turning = true;
        const leaf = h('div', 'alm-leaf' + (d < 0 ? ' is-back' : ''), book), f = h('div', 'alm-lf', leaf), b = h('div', 'alm-lb', leaf); if (d > 0) { f.appendChild(P[at + 1].cloneNode(true)); b.appendChild(P[to].cloneNode(true)); put(R, to + 1); } else { f.appendChild(P[to + 1].cloneNode(true)); b.appendChild(P[at].cloneNode(true)); put(L, to); }
        requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add('is-turned'))); setTimeout(() => { at = to; show(); leaf.remove(); turning = false; }, 820); };
      back.onclick = () => turn(-1); next.onclick = () => turn(1); L.onclick = () => turn(-1); R.onclick = () => turn(1); pr.onclick = () => this.printPages(P); show(); if (box._ro) box._ro.disconnect(); let w0 = narrow(); box._ro = new ResizeObserver(() => { if (narrow() !== w0) { w0 = narrow(); show(); } }); box._ro.observe(box);
    })().catch(console.error); });
  }
  printPages(P) {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;left:-9999px'; document.body.appendChild(f); const d = f.contentDocument, css = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).filter((x) => /alm-|alf-face/.test(x)).join('\n'); } catch (e) { return ''; } }).join('\n');
    d.open(); d.write('<!doctype html><html><head><title>Travel Journal</title></head><body></body></html>'); d.close(); const st = d.createElement('style'); st.textContent = css + '\n@page{size:A5;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0}.alm-page{width:148mm!important;height:209mm!important;break-after:page;box-sizing:border-box}'; d.head.appendChild(st); P.forEach((p) => d.body.appendChild(d.importNode(p, true)));
    setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); }, 1200);
  }

  // ---------- 9. tarot: ```althas-tarot ----------
  tarotDeck() { const C = this.c, D = []; const add = (type, ok) => this.f.sharedOf(type).sort((a, b) => a.basename.localeCompare(b.basename)).forEach((f) => D.push({ f, type, fm: C.fm(f), up: ok(C.fm(f)) })); add('pc', () => true); add('nation', () => true); add('npc', () => true); add('location', (m) => m.visited === true); return D.map((x, i) => Object.assign(x, { n: i })); }
  tarotCard(parent, x, o) {
    const nat = this.f.nationOf(x.f, x.fm), ns = nationStyle(nat), w = h('div', 'alm-tarot' + (x.up ? '' : ' is-down'), parent); w.style.setProperty('--nat', ns.color); const inn = h('div', 'alm-t-in', w), a = h('div', 'alm-t-front', inn), b = h('div', 'alm-t-back', inn);
    if (x.up) {
      h('div', 'alm-t-no', a, x.n === 0 ? '0' : roman(x.n)); const art = h('div', 'alm-t-art', a), src = this.f.portraitOf(x.f) || (x.type === 'npc' || x.type === 'pc' ? null : this.c.bannerFor(x.f, x.fm, x.type)); if (src) art.style.backgroundImage = `url("${src}")`; else { art.classList.add('is-blank'); setIco(art, x.type === 'pc' ? 'drama' : 'user-round'); } for (const k of ['tl', 'tr', 'bl', 'br']) setIco(h('i', 'alm-t-c is-' + k, a), ns.icon); h('div', 'alm-t-name', a, x.f.basename);
      const rows = { npc: [x.fm.role, x.fm.attitude, x.fm.status], pc: [x.fm.class, x.fm.ancestry, x.fm.community], nation: [x.fm.government, tensionWord(this.f.tension(x.f).t)], location: [x.fm.kind, x.fm.region] }[x.type].map(plain).filter(Boolean); h('div', 'alm-t-bn', b, x.f.basename); rows.forEach((r) => h('div', 'alm-t-r', b, r)); if (nat && x.type !== 'nation') h('div', 'alm-t-r', b, nat); const op = h('button', '', b, '@arrow-up-right Open'); op.onclick = (e) => { e.stopPropagation(); this.f.go(x.f, e); };
    } else { a.classList.add('is-cover'); setIco(h('div', 'alm-t-q', a), 'moon-star'); h('div', 'alm-t-name', a, o && o.label ? o.label : 'not visited yet'); }
    w.onclick = () => { if (x.up) w.classList.toggle('is-flipped'); }; return w;
  }
  tarotBlock(source, el, ctx) {
    const box = h('div', 'alm-deck', el); let show = 'all', spread = null, sig = '';
    const draw = (force) => {
      const D = this.tarotDeck(), s = JSON.stringify(D.map((x) => [x.f.path, x.fm])); if (s === sig && !force) return; sig = s; box.innerHTML = ''; const bar = h('div', 'alm-deck-bar', box), up = D.filter((x) => x.up);
      for (const [k, l] of [['all', 'All'], ['pc', 'Party'], ['npc', 'People'], ['nation', 'Nations'], ['location', 'Places']]) { const b = h('button', show === k ? 'is-active' : '', bar, l); b.onclick = () => { show = k; draw(true); }; } h('span', 'alm-hint', bar, `${up.length} of ${D.length} collected`); const r = h('button', 'mod-cta', bar, '@sparkles Draw three'); r.title = 'What do the cards say about tonight?';
      r.onclick = () => { const p = up.slice(); spread = []; while (spread.length < 3 && p.length) spread.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); draw(true); };
      if (spread && spread.length) { const S = h('div', 'alm-spread', box); spread.forEach((x, i) => { const w = h('div', '', S); h('small', '', w, ['What was', 'What is', 'What comes'][i]); const c = this.tarotCard(w, x); c.classList.add('is-dealt'); c.style.animationDelay = i * 0.35 + 's'; }); const x = h('button', 'alm-quiet', S, '@x'); x.title = 'Put them back'; x.onclick = () => { spread = null; draw(true); }; }
      const g = h('div', 'alm-deck-grid', box); D.filter((x) => show === 'all' || x.type === show).forEach((x) => this.tarotCard(g, x));
    };
    this.f.live(el, ctx, () => draw(false));
  }

  // ---------- 10. DM cockpit: ```althas-dm ----------
  dmBlock(source, el, ctx) {
    const box = h('div', 'alm-dm', el), F = this.f, C = this.c; let run = 0, sig = '';
    const render = async () => {
      const my = ++run, sess = C.sessions(), last = sess[sess.length - 1], hooks = last ? F.bullets(await this.app.vault.cachedRead(last.f), /hooks|open threads/i) : [], questions = await F.openQuestions(), know = []; for (const f of F.sharedOf('npc')) know.push([f, F.bullets(await this.app.vault.cachedRead(f), /party knows/i)]); if (my !== run) return;
      const ql = F.sharedOf('quest').filter((f) => /^open/i.test(String(C.fm(f).status || 'open'))), letters = [...F.privateOf('letter'), ...F.sharedOf('letter')].filter((f) => !/^Example\b/.test(f.basename)), pcs = F.sharedOf('pc'), Y = this.plugin.sync, own = (Y ? Y.players : []).map((g) => { const fs = this.app.vault.getMarkdownFiles().filter((f) => f.path.startsWith(g.root + '/') && !/^_Example/.test(f.basename)); return { name: g.root.split('/').pop(), home: fs.find((f) => (C.fm(f) || {}).type === 'home') || fs[0], news: fs.filter((f) => (C.fm(f) || {}).type !== 'home').sort((x, y) => y.stat.mtime - x.stat.mtime).slice(0, 3) }; }), s = JSON.stringify([own.map((o) => [o.name, o.home && o.home.path, o.news.map((f) => [f.path, f.stat.mtime])]), hooks, questions, know.map(([f, k]) => [f.path, C.fm(f), k]), ql.map((f) => f.path), letters.map((f) => C.fm(f)), pcs.map((f) => C.fm(f)), last && last.fm]); if (s === sig) return; sig = s; box.innerHTML = '';
      const act = h('div', 'alt-actions', box), btn = (ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), act); setIco(b, ic); h('span', '', b, l); b.onclick = fn; }; btn('mail', 'Write a letter', () => this.privateLetter().catch(console.error), true); btn('clapperboard', 'Previously on …', () => F.playIntro());
      const g = h('div', 'alm-dm-grid', box), card = (ic, t, wide) => { const d = h('div', 'alm-dm-card' + (wide ? ' is-wide' : ''), g), x = h('div', 'alm-dm-h', d); setIco(x, ic); h('span', '', x, t); return h('div', 'alm-dm-b', d); }, li = (p, t, f, sub) => { const r = h('div', 'alm-dm-l' + (f ? ' is-link' : ''), p); h('span', '', r, t); if (sub) h('small', '', r, sub); if (f) r.onclick = (e) => F.go(f, e); }, none = (p, t) => h('div', 'alm-hint', p, t), cut = (p) => { const k = [...p.children]; if (k.length < 10) return; k.slice(8).forEach((x) => { x.style.display = 'none'; }); const m = h('button', 'alm-quiet', p, `Show all ${k.length}`); m.onclick = () => { k.forEach((x) => { x.style.display = ''; }); m.remove(); }; };
      const mine = (p, o) => { const a = h('a', 'alm-dm-own', p, '@lock-open ' + (o.news[0] ? 'Private folder, changed ' + new Date(o.news[0].stat.mtime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Private folder')); a.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if (o.home) F.go(o.home, e); }; }; let b = card('drama', 'The characters', true); const row = h('div', 'alm-dm-pcs', b); for (const f of pcs) { const m = C.fm(f), w = h('div', 'alm-dm-pc', row); F.face(w, f, 'is-s'); const t = h('div', '', w); h('b', '', t, f.basename); h('small', '', t, [m.class && `${plain(m.class)}${m.subclass ? ' (' + plain(m.subclass) + ')' : ''}`, m.level && 'level ' + m.level, m.player].filter(Boolean).join(' · ')); const low = (x) => String(x || '').trim().toLowerCase(), o = own.find((x) => [f.basename, m.character_name].map(low).includes(low(x.name))); if (o) { o.used = true; mine(t, o); } w.onclick = (e) => F.go(f, e); }
      own.filter((o) => !o.used).forEach((o) => { const w = h('div', 'alm-dm-pc', row), t = h('div', '', w); h('b', '', t, o.name); mine(t, o); });
      b = card('compass', 'Open threads'); ql.forEach((f) => li(b, f.basename, f, 'quest')); hooks.filter((x) => !ql.some((f) => f.basename === x)).forEach((x) => li(b, x)); if (!ql.length && !hooks.length) none(b, 'No open threads.'); cut(b);
      b = card('circle-help', 'What they wonder about'); questions.forEach((x) => li(b, x)); cut(b); if (!questions.length) none(b, 'No open questions.');
      b = card('eye', 'What the party knows'); for (const [f, k] of know.sort((x, y) => y[0].stat.mtime - x[0].stat.mtime)) li(b, f.basename, f, k.join(' · ') || 'nothing yet'); cut(b);
      b = card('mail', 'Letters'); letters.forEach((f) => { const m = C.fm(f), st = F.letterState(m); li(b, f.basename, f, st === 'open' ? 'opened by ' + plain(m.opened_by) : st === 'sealed' ? 'sealed, waiting' : f.path.startsWith((C.privateRoot() || '\0') + '/') ? 'your draft – nobody else sees it' : 'draft in the shared folder – the others can read it'); }); if (!letters.length) none(b, 'None sent yet.');
      this.plugin.table.bar(box);
    };
    F.live(el, ctx, () => { render().catch(console.error); });
  }
  // the DM writes in the private folder; sealing hands the letter over
  async privateLetter() {
    const n = await this.ask('What is the letter called?', '', 'A note under the door'); if (!n) return; const dir = await this.c.privDir('Letters'); if (!dir) { new Notice('No private folder yet'); return; } await this.c.ensureFolder(dir);
    const f = await this.app.vault.create(this.c.uniquePath(dir, safeName(n)), `---\n${yamlOf(KINDS_NEW.letter.fm(n))}\ntags:\n  - letter\n---\n# ${n}\n\n`); await this.app.workspace.getLeaf(false).openFile(f);
  }
  async makeCockpit() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } const home = this.c.files().find((f) => f.path.startsWith(root + '/') && (this.c.fm(f) || {}).type === 'home'); if (home && /^```althas-dm/m.test(await this.app.vault.cachedRead(home))) { this.c.open(home.path); return; } const p = this.c.join(root, 'DM Cockpit.md');
    if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, DM_NOTE); this.c.open(p);
  }

  install() {
    const p = this.plugin, B = (n, fn) => p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx));
    B('clocks', this.clocksBlock); B('board', this.boardBlock); B('bets', this.betsBlock); B('bonds', this.bondsBlock); B('journal', this.journalBlock); B('tarot', this.tarotBlock); B('dm', this.dmBlock);
    for (const k of ['board', 'bets', 'bonds']) p.registerMarkdownCodeBlockProcessor(`althas-${k}-data`, (s, el) => { h('div', 'am-databox', el, 'Saved automatically – change things above, not here.'); });
    p.addCommand({ id: 'dm-cockpit', name: 'DM: my cockpit', checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.makeCockpit().catch(console.error); return ok; } });
  }
}
const DM_NOTE = `---
type: home-dm
tags:
  - private
  - dm
cssclasses:
  - dashboard
---
\`\`\`althas-hero
image: Campaign Start Banner.jpg
kicker: Behind the screen
title: DM Cockpit
\`\`\`

\`\`\`althas-stats
show: next, today, sessions, quests, questions, npcs
\`\`\`

\`\`\`althas-banners
\`\`\`

\`\`\`althas-dm
\`\`\`

\`\`\`althas-clocks
\`\`\`

## My notes for the next session
- 
`;

// ===================== Tabletop Simulator: put things on the table, and let the table write back =====================
// Uses the game's own editor connection (only on this computer): we talk to port 39999, the game answers on 39998.
const TTS_BASE = 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/tts/';
const luaStr = (s) => '"' + String(s === undefined || s === null ? '' : s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r?\n/g, '\\n').replace(/[\0\r]/g, '') + '"';
const LUA_LETTER = `-- Althas letter: the text is in the GM notes, so only the GM can read it before the seal is broken
function onLoad()
  self.createButton({click_function='breakSeal', function_owner=self, label='', position={0,0.3,0.1}, width=420, height=420, color={0,0,0,0}, tooltip='Break the seal'})
end
function breakSeal(obj, color)
  local text, title, pos = self.getGMNotes(), self.getName(), self.getPosition()
  broadcastToAll((Player[color].steam_name or color) .. ' breaks the seal of "' .. title .. '"', {0.91,0.74,0.35})
  spawnObject({type='Notecard', position={pos.x, pos.y+2, pos.z}, rotation={0,180,0}, scale={1.6,1.6,1.6}, sound=true, callback_function=function(o) o.setName(title) o.setDescription(text) end})
  self.destruct()
end`;
const LUA_SCRIBE = `-- Althas scribe: type a line, press what it is. Obsidian picks it up; a copy stays in this object's description.
txt = ''
function onLoad()
  self.createInput({input_function='typed', function_owner=self, label='Write it down ...', position={0,0.15,-0.32}, width=2700, height=420, font_size=150, alignment=2, scale={0.33,1,0.33}, value=''})
  local names = {{'happened','Happened'},{'people','Person'},{'places','Place'},{'leads','Lead'},{'loot','Loot'},{'quotes','Quote'},{'questions','Question'}}
  for i, n in ipairs(names) do
    local row = i <= 4 and 0 or 1
    local col = row == 0 and (i - 2.5) or (i - 6)
    self.createButton({click_function='k_' .. n[1], function_owner=self, label=n[2], position={col * 0.47, 0.15, 0.12 + row * 0.27}, width=620, height=290, font_size=130, scale={0.33,1,0.33}, color={0.86,0.75,0.52}, font_color={0.2,0.13,0.05}})
  end
end
function typed(obj, color, value, editing) txt = value end
function send(kind, color)
  if txt == nil or txt == '' then broadcastToColor('Write something first.', color, {1,1,1}) return end
  local who = Player[color].steam_name or color
  sendExternalMessage({althas='log', kind=kind, by=who, text=txt})
  self.setDescription(self.getDescription() .. '[' .. kind .. '] ' .. txt .. ' (' .. who .. ')\\n')
  broadcastToAll(who .. ' noted: ' .. txt, {0.91,0.74,0.35})
  txt = '' self.editInput({index=0, value=''})
end
function k_happened(o,c) send('happened',c) end
function k_people(o,c) send('people',c) end
function k_places(o,c) send('places',c) end
function k_leads(o,c) send('leads',c) end
function k_loot(o,c) send('loot',c) end
function k_quotes(o,c) send('quotes',c) end
function k_questions(o,c) send('questions',c) end`;
const ttsObj = (Name, o) => Object.assign({ Name, Transform: Object.assign({ posX: 0, posY: 3, posZ: 0, rotX: 0, rotY: 180, rotZ: 0, scaleX: 1, scaleY: 1, scaleZ: 1 }, o.T || {}), Nickname: '', Description: '', GMNotes: '', ColorDiffuse: { r: 1, g: 1, b: 1 }, Locked: false, Grid: false, Snap: false, Autoraise: true, Sticky: true, Tooltip: true, GridProjection: false, HideWhenFaceDown: false, Hands: false, LuaScript: '', LuaScriptState: '', XmlUI: '' }, (() => { const q = Object.assign({}, o); delete q.T; return q; })());
const ttsImage = (url, back, wide) => ({ ImageURL: url, ImageSecondaryURL: back || '', ImageScalar: 1, WidthScale: wide || 0 });
const ttsTile = (name, url, o) => ttsObj('Custom_Tile', Object.assign({ Nickname: name, CustomImage: Object.assign(ttsImage(url, (o || {}).back), { CustomTile: { Type: 0, Thickness: 0.1, Stackable: false, Stretch: true } }) }, (() => { const q = Object.assign({}, o); delete q.back; return q; })()));
const ttsLetter = (title, text, nation) => ttsTile(title, TTS_BASE + 'letters/' + (NATION_STYLE[nation] ? nation : 'Plain') + '.png', { GMNotes: text, LuaScript: LUA_LETTER, T: { scaleX: 2.2, scaleZ: 2.2 } });
const ttsBanner = (n) => { const mk = (i) => ttsObj('Figurine_Custom', { Nickname: n, Description: ['At peace', 'Uneasy', 'Smouldering', 'At war'][i - 1], GMNotes: 'althas:banner:' + n, CustomImage: ttsImage(`${TTS_BASE}banners/${n}-${i}.png`), T: { scaleX: 1.5, scaleY: 1.5, scaleZ: 1.5 } }); const o = mk(1); o.States = { 2: mk(2), 3: mk(3), 4: mk(4) }; return o; };
const ttsScribe = () => ttsTile('Scribe', TTS_BASE + 'scribe.jpg', { LuaScript: LUA_SCRIBE, Description: '', T: { scaleX: 3, scaleZ: 3 } });

class Table {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  get on() { return !!this.plugin.settings.tts; }
  net() { try { return (window.require || require)('net'); } catch (e) { return null; } }
  run(script) {
    const net = this.net(); if (!net) { new Notice('This works in Obsidian on a computer only.'); return Promise.resolve(false); }
    return new Promise((res) => { let done = false; const end = (ok) => { if (!done) { done = true; res(ok); } }, s = net.connect({ host: '127.0.0.1', port: 39999 }, () => { s.end(JSON.stringify({ messageID: 3, guid: '-1', script }), () => end(true)); }); s.on('error', () => { if (!done) new Notice('Tabletop Simulator is not reachable. Start it on this computer and load your table first.', 7000); end(false); }); s.setTimeout(4000, () => { s.destroy(); end(false); }); });
  }
  spawn(o) { return this.run(`spawnObjectJSON({json=${luaStr(JSON.stringify(o))}, position={math.random(-5,5), 4, math.random(-4,4)}})`); }
  async connect(on) {
    this.plugin.settings.tts = on; await this.plugin.saveSettings(); if (on) this.listen(); else this.stop(); this.c.applyHeaders(false); if (!on) new Notice('Table disconnected.'); else if (await this.run('return 1')) new Notice('Table connected. Notes now have a "send to table" button.');
    document.querySelectorAll('.alt-header').forEach((e) => { e.dataset.sig = ''; }); this.c.applyHeaders(false);
  }
  listen() {
    const net = this.net(); if (!net || this.server) return;
    const srv = net.createServer((s) => { let b = ''; s.setEncoding('utf8'); s.on('data', (d) => { b += d; if (b.length > 4e6) s.destroy(); }); s.on('error', () => {}); s.on('end', () => { let m; try { m = JSON.parse(b); } catch (e) { return; } this.message(m).catch(console.error); }); });
    srv.on('error', (e) => { this.server = null; if (e.code === 'EADDRINUSE') new Notice('Another program (a script editor?) is already listening to Tabletop Simulator. Notes from the table will not arrive.', 9000); }); srv.listen(39998, '127.0.0.1'); this.server = srv;
  }
  stop() { if (this.server) { try { this.server.close(); } catch (e) { /* closed */ } this.server = null; } }
  async message(m) {
    if (m.messageID === 3 && m.error) { console.error('Tabletop Simulator:', m.error); new Notice('Tabletop Simulator reports: ' + String(m.error).slice(0, 160)); return; }
    const x = m.messageID === 4 && m.customMessage; if (!x || x.althas !== 'log' || typeof x.text !== 'string') return;
    const H = { happened: 'What happened', people: 'People', places: 'Places', leads: 'Leads & quests', loot: 'Loot / gold', quotes: 'Quotes', questions: 'Questions for next time' }, head = H[x.kind] || H.happened, by = plain(String(x.by || '')).slice(0, 40); let t = x.text.replace(/\s+/g, ' ').trim().slice(0, 500); if (!t) return; if (x.kind === 'quotes') t = `"${t.replace(/^"|"$/g, '')}"` + (/—|–\s*\w+$/.test(t) ? '' : by ? ` — noted by ${by}` : '');
    // names of notes that exist become links
    if (x.kind !== 'quotes') for (const f of [...this.f.sharedOf('npc'), ...this.f.sharedOf('location'), ...this.f.sharedOf('quest')]) if (!t.includes('[[') || !t.includes(f.basename)) { const i = t.indexOf(f.basename); if (i >= 0 && t.slice(Math.max(0, i - 2), i) !== '[[') t = t.slice(0, i) + `[[${f.basename}]]` + t.slice(i + f.basename.length); }
    const f = await this.log(true); await this.app.vault.process(f, (s) => { const L = s.split('\n'); let i = L.findIndex((l) => l.trim() === '## ' + head); if (i < 0) return s.replace(/\s*$/, '\n\n') + `## ${head}\n- ${t}\n`; let j = L.findIndex((l, k) => k > i && /^##? /.test(l)); if (j < 0) j = L.length; while (j > i + 1 && /^\s*-?\s*$/.test(L[j - 1])) j--; L.splice(j, 0, '- ' + t); return L.join('\n'); }); new Notice(`From the table: ${t}`);
  }
  async log(make) {
    const shared = this.c.sharedRoot(); if (shared === null) return null; const p = this.c.join(shared, '01 Sessions/Table Log.md'), f = this.app.vault.getAbstractFileByPath(p); if (f || !make) return f;
    await this.c.ensureFolder(this.c.join(shared, '01 Sessions')); return this.app.vault.create(p, '---\ntype: index\ntags:\n  - table\n---\n# Table Log\n\n> Lines written on the Scribe board in Tabletop Simulator. *Finish session* sorts them into the session note and empties this page.\n');
  }
  async mergeLog(L) { const f = await this.log(false); if (!f) return; const T = this.c.parseLive((await this.app.vault.read(f)).replace(/^---\n[\s\S]*?\n---\n?/, '')); for (const k of ['happened', 'people', 'places', 'leads', 'loot', 'quotes', 'questions']) for (const x of T[k] || []) { L[k] = L[k] || []; if (!L[k].includes(x)) L[k].push(x); } this._merged = f; }
  async clearLog() { const f = this._merged; this._merged = null; if (f) await this.app.vault.process(f, (t) => { const fm = (t.match(/^---\n[\s\S]*?\n---\n?/) || [''])[0]; return fm + t.slice(fm.length).split('\n').filter((l) => !/^\s*-\s/.test(l) && !/^## /.test(l)).join('\n').replace(/\n{3,}/g, '\n\n'); }); }

  // ---------- sending ----------
  async objectFor(f) {
    const fm = this.c.fm(f) || {}, body = plain2((await this.app.vault.cachedRead(f)));
    if (fm.type === 'letter') return ttsLetter(plain(fm.from) ? 'Letter from ' + plain(fm.from) : 'A sealed letter', (this.f.c.titleOf(f) !== f.basename ? this.f.c.titleOf(f) + '\n\n' : '') + body, this.f.linkNames(fm.nation)[0]);
    const own = /^https:\/\//.test(String(fm.tts_image || '')) ? fm.tts_image : null; let art = null; for (const v of [fm.banner]) { const l = linkText(v); if (l) art = l.path.split('/').pop().replace(/ Banner\.jpg$/, ''); }
    const nat = this.f.nationOf(f, fm); if (!art) art = nat || 'Althas'; const facts = [fm.role, fm.government, fm.kind, fm.status && fm.type === 'npc' ? fm.status : '', nat && fm.type !== 'nation' ? nat : '', fm.value ? 'Worth ' + fm.value : ''].map(plain).filter(Boolean).join(' · ');
    return ttsTile(f.basename, own || TTS_BASE + 'art/' + encodeURIComponent(art.replace(/ /g, '_')) + '.jpg', { Description: facts, T: { scaleX: 2.4, scaleZ: 2.4 }, LuaScript: `function onLoad() self.createButton({click_function='nothing', function_owner=self, label=self.getName(), position={0,0.15,0.36}, width=0, height=0, font_size=95, font_color={1,1,1}}) end\nfunction nothing() end` });
  }
  async send(f) { const o = await this.objectFor(f); if (await this.spawn(o)) new Notice(`"${f.basename}" is on the table.`); }
  async box() { const ok = await this.run(`WebRequest.get(${luaStr(TTS_BASE + 'box-object.json')} .. '?' .. os.time(), function(r) if r.is_error then broadcastToAll('Althas box: ' .. r.error) return end spawnObjectJSON({json=r.text, position={0,3,0}}) broadcastToAll('The Althas box is on the table.') end)`); if (ok) new Notice('The Althas box is on its way.'); }
  async banners() { const S = this.f.nations().map((f) => { const t = this.f.tension(f).t; return `[${luaStr(f.basename)}]=${t >= 9 ? 4 : t >= 5 ? 3 : t >= 1 ? 2 : 1}`; }); if (await this.run(`local want={${S.join(',')}} local n=0 for _,o in ipairs(getAllObjects()) do local b=o.getGMNotes():match('^althas:banner:(.+)$') if b and want[b] and o.getStateId()>0 then n=n+1 if o.getStateId()~=want[b] then o.setState(want[b]) end end end if n==0 then broadcastToAll('Take the banners out of the Althas box first.') end`)) new Notice('Banners on the table updated.'); }
  sendButton(f, box) { if (!this.on) return; const b = h('a', 'alt-props-btn alm-send', box, '@dices'); b.title = 'Send to the table (Tabletop Simulator)'; b.onclick = (e) => { e.preventDefault(); this.send(f).catch(console.error); }; }
  bar(parent) {
    const d = h('div', 'alm-table', parent); setIco(h('span', '', d), 'dices'); h('b', '', d, 'Tabletop Simulator'); const B = (ic, l, fn, t) => { const b = h('button', '', d, `@${ic} ${l}`); b.title = t; b.onclick = () => { Promise.resolve(fn()).catch(console.error); }; return b; };
    if (!this.on) { h('span', 'alm-hint', d, 'Only on the computer that hosts the table.'); B('plug', 'Connect', async () => { await this.connect(true); d.replaceWith(this.bar(parent)); }, 'Start Tabletop Simulator first'); }
    else { B('package-open', 'Althas box', () => this.box(), 'Map, cards, banners, figures, wiki tablet and scribe'); B('flame', 'Update banners', () => this.banners(), 'Sets the burning banners to the tension in the notes'); B('unplug', 'Disconnect', async () => { await this.connect(false); d.replaceWith(this.bar(parent)); }, 'Stop listening'); }
    return d;
  }
  install() {
    const p = this.plugin; p.addCommand({ id: 'tts-connect', name: 'Table: connect / disconnect Tabletop Simulator', callback: () => this.connect(!this.on).catch(console.error) });
    p.addCommand({ id: 'tts-box', name: 'Table: put the Althas box down', checkCallback: (chk) => { if (!chk && this.on) this.box().catch(console.error); return this.on; } }); p.addCommand({ id: 'tts-banners', name: 'Table: update the burning banners', checkCallback: (chk) => { if (!chk && this.on) this.banners().catch(console.error); return this.on; } });
    p.addCommand({ id: 'tts-send', name: 'Table: send this note', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = f && this.on && ['npc', 'pc', 'location', 'nation', 'item', 'event', 'letter', 'lore'].includes((this.c.fm(f) || {}).type); if (!chk && ok) this.send(f).catch(console.error); return !!ok; } });
    p.registerMarkdownCodeBlockProcessor('althas-table', (s, el) => { this.bar(el); }); if (this.on) this.listen(); p.register(() => this.stop());
  }
}
// readable text of a note: no properties, no title, no markup
const plain2 = (t) => String(t).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*(!\[\[[^\]]*\]\]\s*)?# .*\n/, '').replace(/```[\s\S]*?```/g, '').replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[([^\]|]+\|)?([^\]]+)\]\]/g, '$2').replace(/^#+\s+/gm, '').replace(/[*_`]/g, '').replace(/\n{3,}/g, '\n\n').trim();

// ===================== Althas lists: calm lists instead of raw tables =====================
class Lists {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  row(p, o) {
    const r = h('div', 'all-row' + (o.f || o.go ? ' is-link' : ''), p); if (o.face) this.f.face(r, o.face, 'is-xs'); else setIco(h('span', 'all-ico', r), o.icon || 'dot'); const t = h('div', 'all-t', r); h('div', 'all-n', t, o.name); if (o.sub) h('div', 'all-s', t, o.sub);
    if (o.edit) { const b = h('button', 'all-edit', r, '@pencil'); b.title = 'Change'; b.onclick = (e) => { e.stopPropagation(); this.plugin.edit.open(o.f); }; }
    for (const [x, tone] of o.tags || []) if (x) { const b = this.c.badge(r, x, tone); if (o.tap) { b.classList.add('is-tap'); b.title = 'Give it to someone else'; b.onclick = o.tap; } } if (o.f || o.go) r.onclick = (e) => (o.go ? o.go(e) : this.f.go(o.f, e)); return r;
  }
  data(kind, from) {
    const C = this.c, F = this.f, fm = (f) => C.fm(f) || {}, S = (t) => F.sharedOf(t), P = (t) => F.privateOf(t, from), byName = (a, b) => a.basename.localeCompare(b.basename), join = (...a) => a.map((x) => plain(x)).filter(Boolean).join(' · '), sess = C.sessions();
    const sRow = (s) => ({ f: s.f, edit: true, icon: 'dices', name: s.f.basename, sub: join(s.fm.summary), tags: [[fmtDay(s.fm['fc-date']) || String(s.fm.date || ''), 'mute']] });
    switch (kind) {
      case 'last-session': return { rows: sess.slice(-1).map(sRow), empty: 'The first session is still to come.' };
      case 'sessions': return { rows: sess.slice().reverse().map(sRow), empty: 'No sessions yet.', add: 'session' };
      case 'leads': return { rows: S('quest').filter((f) => /^open/i.test(String(fm(f).status || 'open').trim())).sort(byName).map((f) => ({ f, edit: true, icon: 'compass', name: f.basename, sub: join(plain(fm(f).giver) && 'from ' + plain(fm(f).giver), plain(fm(f).reward) && 'reward: ' + plain(fm(f).reward)) })), empty: 'No open leads.', add: 'quest' };
      case 'loot': return { rows: S('item').sort(byName).map((f) => ({ f, edit: true, tap: (e) => this.plugin.edit.holderMenu(f, e), icon: 'gem', name: f.basename, sub: join(fm(f).value), tags: [[plain(fm(f).holder) || 'nobody carries it', plain(fm(f).holder) ? 'good' : 'warn']] })), empty: 'Your pockets are empty.', add: 'item' };
      case 'letters': return { rows: S('letter').sort(byName).map((f) => ({ f, icon: fm(f).sealed === true ? 'mail' : 'mail-open', name: f.basename, sub: join(plain(fm(f).from) && 'from ' + plain(fm(f).from)), tags: [[fm(f).sealed === true ? 'sealed' : '', 'warn']] })), empty: 'No letters.', add: 'letter' };
      case 'owed-to-me': case 'i-owe': { const mine = kind === 'owed-to-me'; return { rows: P('favour').filter((f) => fm(f).redeemed !== true && /they owe/i.test(fm(f).direction || '') === mine).map((f) => ({ f, icon: mine ? 'handshake' : 'hand-coins', name: plain(fm(f).who) || f.basename, sub: join(plain(fm(f).who) ? f.basename : ''), tags: [[fm(f).size, fm(f).size === 'life debt' ? 'bad' : 'info']] })), empty: mine ? 'Nobody owes you anything.' : 'You owe nobody. Suspicious.', add: 'favour' }; }
      case 'rumors': return { rows: P('rumor').filter((f) => !asList(fm(f).sold_to).length).map((f) => ({ f, icon: 'message-circle-question', name: f.basename, sub: join(plain(fm(f).source) && 'from ' + plain(fm(f).source)), tags: [[fm(f).value ? (/^\d+$/.test(String(fm(f).value)) ? fm(f).value + ' handfuls' : fm(f).value) : '', 'warn']] })), empty: 'Nothing to sell right now.', add: 'rumor' };
      case 'countdowns': return { rows: P('countdown').filter((f) => fm(f).done !== true).map((f) => ({ f, icon: 'hourglass', name: f.basename, sub: join(fm(f).nation), tags: [[`${num(fm(f).progress)} / ${num(fm(f).size) || 6}`, 'warn']] })), empty: 'No countdowns running.', add: 'countdown' };
      case 'contacts': return { rows: P('contact').sort(byName).map((f) => { const n = C.resolve(fm(f).npc, f.path); return { f, face: n || f, name: n ? n.basename : f.basename, sub: join(fm(f).relationship, fm(f).location), tags: [[plain(fm(f).debt), 'info']] }; }), empty: 'No contacts yet.', add: 'contact' };
      case 'my-npcs': return { rows: P('npc-private').filter((f) => !/^_/.test(f.basename)).sort(byName).map((f) => { const n = C.resolve(fm(f).about, f.path); return { f, face: n || f, name: f.basename, sub: n ? join(fm(n).role) : '' }; }), empty: 'No notes yet. The plus makes one.', add: 'mynpc' };
      case 'private': return { rows: ['party-note', 'secret', 'npc-private', 'pc-private', 'pc-story'].flatMap((t) => P(t)).filter((f) => !/^_/.test(f.basename)).sort((a, b) => b.stat.mtime - a.stat.mtime).map((f) => ({ f, icon: (TYPE_INFO[fm(f).type] || {}).icon, name: f.basename, sub: join(fm(f).about) })), empty: 'No private notes yet.' };
      case 'party': case 'people': return { faces: S(kind === 'party' ? 'pc' : 'npc').sort(byName).map((f) => ({ f, sub: kind === 'party' ? join(fm(f).class, fm(f).player) : join(fm(f).role), tag: /missing|dead|captured/i.test(fm(f).status || '') ? fm(f).status : '' })), empty: 'Nobody yet.', add: kind === 'people' ? 'npc' : null };
    }
    return null;
  }
  listBlock(source, el, ctx) {
    const cfg = this.f.conf(source), kind = String(cfg.show || source.trim()).toLowerCase().trim(), max = num(cfg.max) || 8, box = h('div', 'all-list', el); let sig = '', all = false;
    if (kind === 'questions') { this.f.live(el, ctx, () => { this.f.openQuestions().then((Q) => { const s = JSON.stringify(Q); if (s === sig) return; sig = s; box.innerHTML = ''; Q.slice(0, max).forEach((q) => this.row(box, { icon: 'circle-help', name: q, go: (e) => this.f.go('Open Questions', e) })); if (!Q.length) h('div', 'all-empty', box, 'No open questions.'); }).catch(console.error); }); return; }
    const draw = () => {
      const D = this.data(kind, ctx.sourcePath); if (!D) { box.textContent = `Unknown list "${kind}".`; return; } const s = JSON.stringify([(D.rows || []).map((r) => [r.f && r.f.path, r.name, r.sub, r.tags]), (D.faces || []).map((x) => [x.f.path, x.sub, x.tag, this.f.portraitOf(x.f)]), all]); if (s === sig) return; sig = s; box.innerHTML = '';
      if (D.faces) { const g = h('div', 'all-faces', box); D.faces.forEach((x) => { const w = h('div', 'all-face', g); this.f.face(w, x.f); h('div', 'all-n', w, x.f.basename); if (x.sub) h('div', 'all-s', w, x.sub); if (x.tag) this.c.badge(w, x.tag); w.onclick = (e) => this.f.go(x.f, e); }); }
      else { D.rows.slice(0, all ? 999 : max).forEach((r) => this.row(box, r)); if (D.rows.length > max) { const m = h('button', 'alm-quiet', box, all ? 'Show less' : `Show all ${D.rows.length}`); m.onclick = () => { all = !all; draw(); }; } }
      if (!(D.rows || D.faces).length) h('div', 'all-empty', box, D.empty); if (D.add) { const a = h('button', 'all-add', box, '@plus'); const S = D.add === 'session'; a.title = S ? 'Write a session' : KINDS_NEW[D.add].label.replace(' (private)', ''); a.onclick = () => (S ? this.plugin.edit.newSession().catch(console.error) : this.c.quickNew(D.add)); }
    };
    this.f.live(el, ctx, draw);
  }
  // the character sheet of the DaggerForge plugin: open it, then put it into this note
  sheetBlock(source, el, ctx) {
    const box = h('div', 'all-sheet', el), run = (id) => { if (!this.app.commands.executeCommandById('daggerforge:' + id)) new Notice('The DaggerForge plugin is not running.'); }, btn = (ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), row); setIco(b, ic); h('span', '', b, l); b.onclick = fn; };
    h('p', '', box, 'Fill in your sheet first, then put it into this note. After that it shows up right here.'); const row = h('div', 'alt-actions', box);
    btn('scroll-text', '1. Fill in my sheet', () => run('open-character-sheet'), true);
    btn('file-input', '2. Put it into this note', async () => {
      const f = this.app.vault.getAbstractFileByPath(ctx.sourcePath); if (!f) return; const leaf = this.app.workspace.getLeaf(false); await leaf.openFile(f, { state: { mode: 'source' } }); const ed = leaf.view.editor; if (!ed) return;
      const L = ed.getValue().split('\n'), i = L.findIndex((l) => /^```althas-sheet/.test(l)); if (i >= 0) { let j = i + 1; while (j < L.length && !/^```/.test(L[j])) j++; ed.setCursor({ line: Math.min(j, L.length - 1), ch: (L[j] || '').length }); ed.replaceSelection('\n\n'); } ed.focus(); run('insert-character-sheet');
    });
  }
  // how the nations see me: five crests with a scale from -3 to +3
  standingBlock(source, el, ctx) {
    const box = h('div', 'all-stand', el); let sig = ''; const W = { '-3': 'nemesis', '-2': 'enemy', '-1': 'unfriendly', 0: 'neutral', 1: 'friendly', 2: 'ally', 3: 'close ally' };
    this.f.live(el, ctx, () => {
      const f = this.f.privateOf('reputation', ctx.sourcePath)[0]; if (!f) { box.textContent = 'No reputation note found.'; return; } const fm = this.c.fm(f), s = JSON.stringify(fm); if (s === sig) return; sig = s; box.innerHTML = '';
      for (const n of this.f.nations()) { const k = 'standing_' + n.basename.toLowerCase(), v = Math.max(-3, Math.min(3, Number(fm[k]) || 0)), st = nationStyle(n.basename), d = h('div', 'all-st', box); d.style.setProperty('--nat', st.color); setIco(h('div', 'all-crest', d), st.icon); h('b', '', d, n.basename); h('small', '', d, W[v]); const p = h('div', 'all-pips', d); for (let i = -3; i <= 3; i++) { const b = h('button', (i < 0 ? 'is-neg' : i > 0 ? 'is-pos' : 'is-zero') + ((v < 0 && i < 0 && i >= v) || (v > 0 && i > 0 && i <= v) || (i === 0 && v === 0) ? ' is-on' : ''), p); b.title = `${i > 0 ? '+' : ''}${i} ${W[i]}`; b.onclick = () => { this.app.fileManager.processFrontMatter(f, (x) => { x[k] = i; }).catch(console.error); }; } }
    });
  }
  // cards of Obsidian's own tables that have no picture get initials instead of a black box
  covers() {
    document.querySelectorAll('.bases-cards-cover').forEach((c) => { const empty = !c.style.backgroundImage && !c.querySelector('img'); if (!empty) { if (c.classList.contains('all-cover')) { c.classList.remove('all-cover'); c.textContent = ''; } return; } const it = c.closest('.bases-cards-item'), ln = it && it.querySelector('.bases-cards-line, .bases-cards-property'), n = ln && ((ln.querySelector('.bases-rendered-value') || ln).textContent || '').trim().replace(/^file\s*(base)?name\s*/i, ''); if (!n || c.dataset.all === n) return; c.dataset.all = n; c.classList.add('all-cover'); c.style.setProperty('--h', hue(n.trim())); c.textContent = this.f.initials(n.trim()); });
  }
  install() {
    const p = this.plugin; p.registerMarkdownCodeBlockProcessor('althas-sheet', (s, el, ctx) => this.sheetBlock(s, el, ctx)); p.registerMarkdownCodeBlockProcessor('althas-list', (s, el, ctx) => this.listBlock(s, el, ctx)); p.registerMarkdownCodeBlockProcessor('althas-standing', (s, el, ctx) => this.standingBlock(s, el, ctx)); p.registerInterval(window.setInterval(() => this.covers(), 1500));
  }
}

// ===================== Althas frame: the campaign rules of Five Banners Burning for the DM =====================
// What the frame gives the DM to start with. It is only written into the DM's own folder, never into Shared.
const FRAME_SIZE = { major: 10, minor: 4 };
const FRAME = {
  Armada: { has: ['Big, strong navy', 'The best charts of winds and currents', 'Allied sea monsters'], lacks: ['Little land', 'Hard to get anywhere by land', 'Seen as pirates and thieves'], major: 'Friendly ports in Voldaen and Polaris', minor: ['Get hold of airships', 'Send out privateers'] },
  Hilltop: { has: ['Tithes', 'A devout army', 'Priests and seraphs', 'A temple in every town'], lacks: ['Rivals on every side', 'Hardly any ships', 'Too little food of its own'], major: 'Bring Armada back into the fold', minor: ['A blessed harvest', 'Tie Polaris to a Fallen cult'] },
  Jesthaen: { has: ['Strong army', 'Raw materials', 'Good farmland'], lacks: ['Young and politically shaky', 'Circles still loyal to Voldaen'], major: 'Pay Voldaen back for the old injustice', minor: ['Trade deals with Armada and Polaris', 'Take the temples from Hilltop'] },
  Polaris: { has: ['Skilled mages', 'Magitech', 'Airships', 'Magical creatures'], lacks: ['Too few workers', 'Few and poor raw materials'], major: 'Perfect the magical servitors', minor: ['Open new mines and quarries', 'Draw in workers from abroad'] },
  Voldaen: { has: ['Old authority everyone knows', 'Enormous wealth'], lacks: ['Big towns close to hostile borders', 'Unrest since Jesthaen left'], major: 'Get resources back from Jesthaen without a war', minor: ['Turn Armada against its friends', 'Steal talent and magic from Polaris'] },
};
const FRAME_REL = { 'armada-hilltop': -2, 'armada-jesthaen': 2, 'armada-polaris': 1, 'armada-voldaen': -1, 'hilltop-jesthaen': -2, 'hilltop-polaris': -3, 'hilltop-voldaen': 2, 'jesthaen-polaris': 1, 'jesthaen-voldaen': -3, 'polaris-voldaen': -2 };
const REL_WORD = { '-3': ['nemeses', '#f38ba8'], '-2': ['enemies', '#fab387'], '-1': ['unfriendly', '#f9e2af'], 0: ['neutral', '#a6adc8'], 1: ['friendly', '#89dceb'], 2: ['allies', '#94e2d5'], 3: ['close allies', '#a6e3a1'] };

class Frame {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  set(f, fn) { return this.app.fileManager.processFrontMatter(f, fn); }
  goals() { return this.f.privateOf('countdown').filter((f) => this.c.fm(f).done !== true && FRAME[plain(this.c.fm(f).nation)]).map((f) => { const m = this.c.fm(f), size = Math.max(2, Math.min(12, num(m.size) || 6)); return { f, n: plain(m.nation), kind: m.kind === 'major' ? 'major' : 'minor', size, p: Math.max(0, Math.min(size, num(m.progress))), next: m.next === true }; }); }
  async add(nation, kind, name, root) {
    const dir = root ? this.c.join(root, 'Countdowns') : await this.c.privDir('Countdowns'); if (!dir) return null; await this.c.ensureFolder(dir);
    return this.app.vault.create(this.c.uniquePath(dir, safeName(name)), `---\ntype: countdown\nnation: "[[${nation}]]"\nkind: ${kind}\nprogress: 0\nsize: ${FRAME_SIZE[kind]}\ndone: false\n${kind === 'major' ? 'next: true\n' : ''}tags:\n  - countdown\n---\n# ${name}\n\n## What they do for it\n- \n\n## What changes when it is reached\n- \n`);
  }
  async seed(root) { for (const n of Object.keys(FRAME)) { await this.add(n, 'major', FRAME[n].major, root); for (const x of FRAME[n].minor) await this.add(n, 'minor', x, root); } }
  async choose(g, all) { for (const x of all.filter((y) => y.n === g.n)) if (x.next !== (x.f === g.f)) await this.set(x.f, (m) => { if (x.f === g.f) m.next = true; else delete m.next; }); }
  // each nation moves one of its goals: the marked one, otherwise the one that is furthest along
  plan() { const G = this.goals(), out = []; for (const n of Object.keys(FRAME)) { const L = G.filter((g) => g.n === n && g.p < g.size); if (L.length) out.push(L.find((g) => g.next) || L.sort((a, b) => b.p / b.size - a.p / a.size)[0]); } return out; }
  async week() {
    const P = this.plan(); if (!P.length) { new Notice('No nation has a goal to work on.'); return; } for (const g of P) await this.set(g.f, (m) => { m.progress = g.p + 1; });
    const full = P.filter((g) => g.p + 1 >= g.size); new Notice(full.length ? 'Reached: ' + full.map((g) => `${g.n} – ${g.f.basename}`).join(', ') : 'A week has passed. Every nation is one step further.', 8000);
  }
  block(source, el, ctx) {
    const box = h('div', 'alr', el); let sig = '', busy = false; const cfg = this.f.conf(source);
    const act = (fn) => async () => { if (busy) return; busy = true; try { await fn(); } catch (e) { console.error(e); new Notice('Could not save that'); } finally { busy = false; } };
    const draw = () => {
      const G = this.goals(), rel = this.f.privateOf('nations')[0], R = (rel && this.c.fm(rel)) || {}, s = JSON.stringify([G.map((g) => [g.f.path, g.n, g.kind, g.p, g.size, g.next]), R]); if (s === sig) return; sig = s; box.innerHTML = '';
      const plan = this.plan(), top = h('div', 'alr-top', box), wk = h('button', 'alt-action is-primary', top); setIco(wk, 'calendar-check'); h('span', '', wk, 'A week passes'); wk.onclick = act(() => this.week());
      const soon = plan.filter((g) => g.p + 1 >= g.size); h('div', 'alr-hint', top, soon.length > 2 ? `${soon.length} goals would be reached at once. Mark another goal for some nations, one or two a week is best.` : /^marked$/i.test(cfg.show || '') ? 'This is what every nation is working on. All goals are in The five nations.' : 'Every nation moves its marked goal by one. Click a goal\'s target to mark it, click the steps to change them.').classList.toggle('is-warn', soon.length > 2);
      const grid = h('div', 'alr-grid', box), few = /^marked$/i.test(cfg.show || '');
      for (const n of Object.keys(FRAME)) {
        const st = nationStyle(n), d = h('div', 'alr-n', grid); d.style.setProperty('--nat', st.color); const hd = h('div', 'alr-h', d); setIco(hd, st.icon); const b = h('b', '', hd, n); b.onclick = (e) => this.f.go(n, e); const L = G.filter((g) => g.n === n && (!few || plan.some((x) => x.f === g.f))).sort((a, z) => a.kind.localeCompare(z.kind) || a.f.basename.localeCompare(z.f.basename));
        for (const g of L) {
          const full = g.p >= g.size, on = plan.some((x) => x.f === g.f), r = h('div', 'alr-g' + (full ? ' is-full' : ''), d), t = h('div', 'alr-t', r), pick = h('button', 'alr-pick' + (on ? ' is-on' : ''), t); setIco(pick, full ? 'check' : 'target'); pick.title = full ? 'Reached' : on ? 'Moves next week' : 'Move this one next week'; pick.onclick = act(() => (full ? null : this.choose(g, G))); const nm = h('span', 'alr-name', t, g.f.basename); nm.onclick = (e) => this.f.go(g.f, e); h('small', '', t, g.kind);
          const bar = h('div', 'alr-bar', r); for (let i = 0; i < g.size; i++) { const x = h('button', i < g.p ? 'is-on' : '', bar); x.title = `${i + 1} of ${g.size}`; x.onclick = act(() => this.set(g.f, (m) => { m.progress = i + 1 === g.p ? i : i + 1; })); }
          if (full) { h('div', 'alr-done', r, 'Reached. Give them something new, take a problem away or shift a relationship.'); const nx = h('button', 'alm-quiet', r, 'Next goal'); nx.onclick = act(async () => { const v = await this.plugin.more.ask(`${n}: what do they want next?`, '', 'A new goal'); if (!v || !v.trim()) return; await this.add(n, g.kind, v.trim()); await this.set(g.f, (m) => { m.done = true; delete m.next; }); }); }
        }
        if (few) { if (!L.length) h('div', 'alm-hint', d, 'No goal'); continue; }
        const kind = !L.some((g) => g.kind === 'major') ? 'major' : L.filter((g) => g.kind === 'minor').length < 2 ? 'minor' : null; if (kind) { const a = h('button', 'alm-quiet', d, `@plus ${kind} goal`); a.onclick = act(async () => { const v = await this.plugin.more.ask(`${n}: a new ${kind} goal`, '', 'What do they want?'); if (v && v.trim()) await this.add(n, kind, v.trim()); }); }
      }
      if (!rel || /^no$/i.test(cfg.relations || '')) return;
      const N = Object.keys(FRAME), w = h('div', 'alr-rels', box), tb = h('table', 'alr-rel', w), hr = h('tr', '', tb); h('th', '', hr); N.forEach((n) => h('th', '', hr, n));
      N.forEach((a, i) => { const tr = h('tr', '', tb); h('th', '', tr, a); N.forEach((b, j) => { const td = h('td', '', tr); if (i === j) { td.className = 'is-self'; return; } const k = [a, b].map((x) => x.toLowerCase()).sort().join('-'), raw = R['rel_' + k.replace('-', '_')], v = Math.max(-3, Math.min(3, raw === undefined || raw === null || raw === '' ? FRAME_REL[k] : Number(raw) || 0)), W = REL_WORD[v], sel = h('select', '', td); sel.style.setProperty('--rel', W[1]); sel.title = `${a} and ${b}: ${W[0]}`; for (let q = 3; q >= -3; q--) { const o = h('option', '', sel, `${q > 0 ? '+' : ''}${q} ${REL_WORD[q][0]}`); o.value = q; } sel.value = String(v); sel.onchange = act(() => this.set(rel, (m) => { m['rel_' + k.replace('-', '_')] = Number(sel.value); })); }); });
    };
    this.f.live(el, ctx, draw);
  }
  // the DM's page gets the starting table filled in
  table() { const C = (x) => x.join('<br>'); return ['| Nation | What they have | What they lack |', '|---|---|---|', ...Object.keys(FRAME).map((n) => `| [[${n}]] | ${C(FRAME[n].has)} | ${C(FRAME[n].lacks)} |`)].join('\n'); }
  async setup() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } if (!this.f.privateOf('nations').length) { const p = this.c.join(root, 'The five nations.md'); if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, `---\ntype: nations\ntags:\n  - private\n  - dm\n---\n# The five nations\n\n\`\`\`althas-nations\n\`\`\`\n\n${this.table()}\n`); }
    if (!this.goals().length) await this.seed(); this.c.open('The five nations');
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-nations', (s, el, ctx) => this.block(s, el, ctx)); this.plugin.addCommand({ id: 'dm-nations', name: 'DM: the goals of the five nations', checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.setup().catch(console.error); return ok; } }); }
}

// ===================== Althas web: my own contacts drawn around me: ```althas-web =====================
// Everything comes from notes: contacts, private people, open favours, reputation. Extra lines go into the block.
class Web {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  collect(from, cfg) {
    const C = this.c, F = this.f, fm = (f) => C.fm(f) || {}, root = C.rootFor(from), mine = root === null ? '' : root.split('/').pop(), P = (t) => F.privateOf(t, from), low = (x) => String(x || '').toLowerCase();
    const pcs = F.sharedOf('pc'), me = pcs.find((f) => low(f.basename) === low(mine)) || pcs.find((f) => low(fm(f).character_name) === low(mine)) || null, nations = F.nations(), isN = (n) => nations.some((x) => x.basename === n), people = new Map();
    const put = (name, o) => { const k = low(name), x = people.get(k) || { name, owes: 0, mine: 0, lines: [] }; for (const q in o) if (o[q] !== undefined && o[q] !== '' && o[q] !== null) x[q] = o[q]; people.set(k, x); return x; }, nat = (f, m) => F.linkNames([].concat(m.faction || [], m.location || [])).find(isN) || (f && F.nationOf(f, m)) || '';
    for (const f of P('npc')) { const m = fm(f); put(f.basename, { f, face: f, sub: plain(m.role), nation: nat(f, m), how: '', dead: /dead/i.test(m.status || '') }); }
    for (const f of P('contact')) { const m = fm(f), n = C.resolve(m.npc, f.path); put(n ? n.basename : plain(m.npc) || f.basename, { f, face: n || f, sub: n ? plain(fm(n).role) : plain(m.location), nation: nat(f, m) || (n && nat(n, fm(n))) || '', how: plain(m.relationship), mood: low(plain(m.attitude)), debt: plain(m.debt), dead: /dead/i.test(m.status || '') }); }
    for (const f of P('favour')) { const m = fm(f); if (m.redeemed === true) continue; const w = plain(m.who); if (!w || (me && low(w) === low(me.basename))) continue; const t = C.resolve(m.who, f.path), own = /they owe/i.test(m.direction || ''), x = pcs.some((p) => low(p.basename) === low(w)) || isN(w) ? null : put(t ? t.basename : w, {}); if (x) { if (!x.face && t) Object.assign(x, { f: t, face: t, sub: plain(fm(t).role), nation: nat(t, fm(t)) }); x[own ? 'owes' : 'mine']++; x.lines.push([own ? '#a6e3a1' : '#f38ba8', own ? 'owes me' : 'I owe', f]); } }
    for (const [k, v] of cfg.lines) if (k === 'person') { const [n, sub, na] = v.split('|').map((x) => x.trim()); if (n) put(n, { sub, nation: isN(na) ? na : undefined }); }
    const links = cfg.lines.filter(([k]) => k === 'link').map(([, v]) => v.match(/^(.+?)\s*(?:->|→)\s*(.+?)\s*(?:\|\s*(.*))?$/)).filter(Boolean).map((m) => [m[1], m[2], m[3] || '']);
    return { mine, me, pcs: pcs.filter((f) => f !== me), nations, rep: fm(P('reputation')[0]), people: [...people.values()], links };
  }
  tone(p) {
    if (p.owes > p.mine) return ['#a6e3a1', 'owes me']; if (p.mine) return ['#f38ba8', 'I owe them']; const s = `${p.mood || ''} ${p.debt || ''} ${p.how || ''}`;
    if (/\bi owe\b/i.test(p.debt || '')) return ['#f38ba8', 'I owe them']; if (/owes? me|they owe/i.test(p.debt || '')) return ['#a6e3a1', 'owes me']; if (/rival|hostile|enemy|unfriendly/i.test(s)) return ['#fab387', 'rival']; if (/watch|suspect|wary/i.test(s)) return ['#f9e2af', 'careful']; return ['#b4befe', 'knows me'];
  }
  block(source, el, ctx) {
    const cfg = this.f.conf(source), box = h('div', 'alf-rel alw', el); let sig = '', pinned = null;
    const draw = () => {
      const D = this.collect(ctx.sourcePath, cfg), id = (f) => f && [f.path, this.c.fm(f)], s = JSON.stringify([D.mine, id(D.me), D.pcs.map(id), D.nations.map(id), D.rep, D.people.map((p) => [p, id(p.f), id(p.face)].map((x) => (x === p ? [p.name, p.owes, p.mine] : x)))]); if (s === sig) return; sig = s; box.innerHTML = '';
      const wrap = h('div', 'alf-rel-wrap', box), bar = h('div', 'alf-rel-bar', wrap), VW = 1500, cx = 750, cy = 470, svg = el_('svg', { class: 'alf-rel-svg' }, wrap), info = h('div', 'alf-rel-info', wrap), defs = el_('defs', {}, svg), gE = el_('g', {}, svg), gN = el_('g', {}, svg), gL = el_('g', {}, svg), pos = {}, meta = {}, edges = [], uid0 = 'w' + Math.random().toString(36).slice(2, 7);
      const at = (deg, k, r) => ({ x: cx + Math.cos((deg * Math.PI) / 180) * 520 * k, y: cy + Math.sin((deg * Math.PI) / 180) * 385 * k, r }), order = ['Polaris', 'Hilltop', 'Armada', 'Jesthaen', 'Voldaen'], N = D.nations.slice().sort((a, b) => ((order.indexOf(a.basename) + 99) % 99) - ((order.indexOf(b.basename) + 99) % 99)), step = 360 / (N.length || 1), ang = {}, myName = D.me ? D.me.basename : D.mine;
      pos[myName] = { x: cx, y: cy, r: 70 }; N.forEach((f, i) => { ang[f.basename] = -90 + i * step; pos[f.basename] = at(ang[f.basename], 1, 50); });
      // people stand between me and their nation, everyone else in the gaps
      const G = {}; D.people.forEach((p) => { const n = pos[p.nation] ? p.nation : ''; (G[n] = G[n] || []).push(p); });
      for (const n in G) if (n) G[n].forEach((p, i) => { const L = Math.min(3, G[n].length - Math.floor(i / 3) * 3), side = (i % 3) - (L - 1) / 2; pos[p.name] = at(ang[n] + side * 23, 0.57 + Math.floor(i / 3) * 0.17, 33); });
      const gaps = N.map((_, i) => -90 + (i + 0.5) * step), PG = [gaps[1], gaps[3], gaps[2], gaps[0], gaps[4]].filter((x) => x !== undefined); D.pcs.slice(0, 5).forEach((f, i) => { pos[f.basename] = at(PG[i % PG.length], 0.72, 38); });
      const rest = PG.slice(D.pcs.length % PG.length || PG.length); (G[''] || []).slice(0, 9).forEach((p, i) => { const g = rest.length ? rest : PG; pos[p.name] = at(g[i % g.length] + Math.floor(i / g.length) * 15, 0.6 + Math.floor(i / g.length) * 0.16, 30); });
      // push people apart until no name covers another one
      const fixed = new Set([myName, ...N.map((f) => f.basename)]), long = Object.fromEntries(D.people.map((p) => [p.name, p.sub || ''])), size = (n) => { const p = pos[n], big = fixed.has(n); return { w: Math.max(2 * p.r, Math.min(26, n.length) * (big ? 12.5 : 9.2), Math.min(32, (long[n] || '').length) * 7.4) / 2 + 9, t: p.r + 7, b: p.r + (big ? 50 : 42) }; }, all = Object.keys(pos);
      for (let k = 0; k < 160; k++) { let moved = false; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j], fa = fixed.has(a), fb = fixed.has(b); if (fa && fb) continue; const p = pos[a], q = pos[b], A = size(a), B = size(b), ox = A.w + B.w - Math.abs(p.x - q.x), oy = p.y <= q.y ? p.y + A.b - (q.y - B.t) : q.y + B.b - (p.y - A.t); if (ox <= 0 || oy <= 0) continue; moved = true; const ka = fa ? 0 : fb ? 1 : 0.5, kb = fb ? 0 : fa ? 1 : 0.5; if (ox < oy) { const d = p.x <= q.x ? -1 : 1; p.x += d * ox * ka * 0.6; q.x -= d * ox * kb * 0.6; } else { const d = p.y <= q.y ? -1 : 1; p.y += d * oy * ka * 0.6; q.y -= d * oy * kb * 0.6; } } for (const n of all) if (!fixed.has(n)) { const p = pos[n]; p.x = Math.max(cx - 530, Math.min(cx + 530, p.x)); p.y = Math.max(cy - 400, Math.min(cy + 420, p.y)); } if (!moved) break; }
      const Q = Object.values(pos), y0 = Math.min(...Q.map((p) => p.y - p.r)) - 22, y1 = Math.max(...Q.map((p) => p.y + p.r)) + 58; svg.setAttribute('viewBox', `${cx - 610} ${y0} 1220 ${y1 - y0}`);
      const edge = (a, b, color, label, cls, dash, show) => {
        const p = pos[a], q = pos[b]; if (!p || !q) return; const d = Math.hypot(q.x - p.x, q.y - p.y) || 1, t = Math.min(0.62, (p.r + (d - p.r - q.r) * 0.52) / d), path = el_('path', { d: `M${p.x},${p.y}L${q.x},${q.y}`, class: 'alf-edge ' + (cls || ''), style: `stroke:${color}`, 'stroke-dasharray': dash || 'none' }, gE);
        const x = label && show ? el_('text', { class: 'alf-el is-shown', x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t + 5, style: `fill:${color}` }, gL) : null; if (x) x.textContent = label.length > 26 ? label.slice(0, 25) + '…' : label; edges.push({ a, b, path, t: x, label, color });
      };
      const node = (name, o) => {
        const p = pos[name]; if (!p) return; const g = el_('g', { class: 'alf-node ' + (o.cls || '') + (o.dead ? ' is-dead' : ''), transform: `translate(${p.x},${p.y})` }, gN), k = uid0 + slug(name); meta[name] = Object.assign({ g }, o); el_('circle', { r: p.r - 3 }, el_('clipPath', { id: k }, defs)); el_('circle', { r: p.r, class: 'alf-ring', style: `stroke:${o.color}` }, g);
        if (o.img) el_('image', { href: o.img, x: -p.r, y: -p.r, width: 2 * p.r, height: 2 * p.r, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${k})` }, g); else { el_('circle', { r: p.r - 3, style: `fill:hsl(${hue(name)} 40% 34%)` }, g); el_('text', { class: 'alf-ini', y: p.r * 0.24, 'font-size': p.r * 0.7 }, g).textContent = this.f.initials(name); }
        const cut = (x, n) => (x.length > n ? x.slice(0, n - 1) + '…' : x); el_('text', { class: o.big ? 'alf-nn' : 'alf-pn', y: p.r + (o.big ? 25 : 19) }, g).textContent = cut(name, 26); if (o.sub) el_('text', { class: 'alf-ps', y: p.r + (o.big ? 43 : 35) }, g).textContent = cut(o.sub, 32);
        g.addEventListener('mouseenter', () => { if (!pinned) focus(name); }); g.addEventListener('mouseleave', () => { if (!pinned) focus(null); }); g.addEventListener('click', (e) => { e.stopPropagation(); if ((e.metaKey || e.ctrlKey) && o.f) { this.f.go(o.f, e); return; } pinned = pinned === name ? null : name; focus(pinned); });
      };
      const W = { '-3': 'nemesis', '-2': 'enemy', '-1': 'unfriendly', 0: '', 1: 'friendly', 2: 'ally', 3: 'close ally' }, home = D.me ? this.f.linkNames((this.c.fm(D.me) || {}).nation)[0] : '', said = new Map(); D.links.forEach(([a, b, t]) => { if (a === myName) said.set(b, t); else if (b === myName) said.set(a, t); });
      N.forEach((f) => { const n = f.basename, v = Math.max(-3, Math.min(3, Number(D.rep['standing_' + n.toLowerCase()]) || 0)), t = said.get(n) || (n === home ? 'home' : ''); if (t || v) edge(myName, n, v ? REL_WORD[v][1] : nationStyle(n).color, t || W[v], '', v || n === home ? '' : '2 6', !(G[n] || []).length); });
      D.people.forEach((p) => { const [c, w] = this.tone(p); if (pos[p.nation]) edge(p.name, p.nation, nationStyle(p.nation).color, 'belongs to', 'is-thin', '2 6'); edge(myName, p.name, c, said.get(p.name) || p.how || w, 'is-mine', p.dead ? '5 6' : '', !!(said.get(p.name) || p.how || w !== 'knows me')); });
      D.pcs.forEach((f) => edge(myName, f.basename, '#f5c2e7', said.get(f.basename) || 'party', 'is-mine', '', said.has(f.basename))); D.links.forEach(([a, b, t]) => { if (a !== myName && b !== myName) edge(a, b, '#cba6f7', t, '', '2 6', true); });
      N.forEach((f) => { const n = f.basename, v = Math.max(-3, Math.min(3, Number(D.rep['standing_' + n.toLowerCase()]) || 0)); node(n, { f, big: true, cls: 'is-nation', color: nationStyle(n).color, img: this.c.bannerFor(f, this.c.fm(f), 'nation'), sub: [n === home && 'home', W[v], (G[n] || []).length && said.get(n)].filter(Boolean).join(' · ') }); });
      D.people.forEach((p) => node(p.name, { f: p.f, cls: 'is-npc', color: this.tone(p)[0], img: p.face && this.f.portraitOf(p.face), sub: [p.sub, p.dead && 'dead'].filter(Boolean).join(' · '), dead: p.dead, p })); D.pcs.forEach((f) => node(f.basename, { f, cls: 'is-pc', color: '#f5c2e7', img: this.f.portraitOf(f), sub: plain((this.c.fm(f) || {}).class) })); node(myName, { f: D.me, big: true, cls: 'is-me', color: '#cba6f7', img: D.me && this.f.portraitOf(D.me), sub: '' });
      const seen = new Map(); D.people.forEach((p) => { const [c, w] = this.tone(p); seen.set(w, c); }); for (const [w, c] of seen) { const d = h('div', 'alw-key', bar); h('i', '', d).style.background = c; h('span', '', d, w); } const add = h('button', 'alf-rel-f', bar, '@plus Contact'); add.onclick = () => this.c.quickNew('contact');
      const focus = (name) => {
        const near = new Set([name]); edges.forEach((e) => { const on = !name || e.a === name || e.b === name; e.path.classList.toggle('is-dim', !on); e.path.classList.toggle('is-on', !!name && on); if (e.t) e.t.classList.toggle('is-dim', !on); if (on) { near.add(e.a); near.add(e.b); } }); for (const n in meta) meta[n].g.classList.toggle('is-dim', !!name && !near.has(n)); info.innerHTML = ''; info.classList.toggle('is-on', !!name); if (!name) return;
        const m = meta[name], p = m.p; h('div', 'alf-ri-n', info, name); if (m.sub) h('div', 'alf-ri-s', info, m.sub); if (p && p.debt) h('div', 'alf-ri-s', info, 'Debt: ' + p.debt); edges.filter((e) => e.a === name || e.b === name).forEach((e) => { const r = h('div', 'alf-ri-r', info); h('i', '', r).style.background = e.color; h('span', '', r, e.a === name ? e.b : e.a); h('small', '', r, e.label); });
        if (p) p.lines.forEach(([c, t, f]) => { const r = h('div', 'alf-ri-r', info); h('i', '', r).style.background = c; h('span', '', r, f.basename); h('small', '', r, t); }); if (m.f) { const b = h('button', '', info, '@arrow-up-right Open note'); b.onclick = (ev) => { ev.stopPropagation(); this.f.go(m.f, ev); }; }
      };
      svg.addEventListener('click', () => { pinned = null; focus(null); }); if (pinned && meta[pinned]) focus(pinned); else pinned = null;
    };
    this.f.live(el, ctx, draw);
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-web', (s, el, ctx) => this.block(s, el, ctx)); }
}

// ===================== Althas persona: a character's own rooms: ```althas-persona, althas-ledger, althas-secrets, althas-cues =====================
const MOTH = 'M0,-3C-3,-11 -14,-15 -20,-10C-22,-3 -14,3 -4,3C-11,5 -13,12 -8,15C-3,15 -1,8 0,4C1,8 3,15 8,15C13,12 11,5 4,3C14,3 22,-3 20,-10C14,-15 3,-11 0,-3Z';
class LedgerModal extends Modal {
  constructor(app, mine, people, done) { super(app); this.mine = mine; this.people = people; this.done = done; this.v = { who: '', what: '', size: 'small' }; }
  onOpen() {
    const c = this.contentEl; this.titleEl.setText(this.mine ? 'I owe someone' : 'Someone owes me'); const list = c.createEl('datalist'); list.id = 'alp-people'; this.people.forEach((n) => { list.createEl('option').value = n; });
    let first; const save = () => { const v = this.v; if (!v.who.trim()) { new Notice('Who is it?'); first.focus(); return; } this.close(); this.done({ who: v.who.trim(), what: v.what.trim(), size: v.size }); }, key = (t) => t.inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save(); } });
    new Setting(c).setName('Who').addText((t) => { first = t.inputEl; t.inputEl.setAttribute('list', 'alp-people'); t.onChange((x) => { this.v.who = x; }); key(t); }); new Setting(c).setName('What for').addText((t) => { t.setPlaceholder('kept quiet about the ship').onChange((x) => { this.v.what = x; }); key(t); });
    new Setting(c).setName('How big').addDropdown((d) => d.addOptions({ small: 'small', big: 'big', 'life debt': 'life debt' }).onChange((x) => { this.v.size = x; })); new Setting(c).addButton((b) => b.setButtonText('Write it down').setCta().onClick(save)); setTimeout(() => first.focus(), 30);
  }
  onClose() { this.contentEl.empty(); }
}

class Persona {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  fm(f) { return this.c.fm(f) || {}; }
  pic(name, from) { const f = name && this.app.metadataCache.getFirstLinkpathDest(String(name).replace(/^\[\[|\]\]$/g, ''), from); return f ? this.app.vault.getResourcePath(f) : null; }

  // ---------- the front door ----------
  personaBlock(source, el, ctx) {
    const cfg = this.f.conf(source), all = (k) => cfg.lines.filter(([x]) => x === k).map(([, v]) => v), from = ctx.sourcePath, box = h('div', 'alp-home', el), think = all('thought'); let sig = '', nth = Math.floor(Math.random() * (think.length || 1));
    const draw = () => {
      const P = (t) => this.f.privateOf(t, from), fav = P('favour').filter((f) => this.fm(f).redeemed !== true), me = fav.filter((f) => /they owe/i.test(this.fm(f).direction || '')).length, party = this.c.partyHome(), next = String(this.fm(party).next_session || '').slice(0, 10), day = fmtDay(this.c.todayIngame()), rum = P('rumor').filter((f) => !asList(this.fm(f).sold_to).length).length, sec = P('secret').length, bg = this.pic(cfg.image, from), po = this.pic(cfg.portrait, from);
      const s = JSON.stringify([me, fav.length, next, day, rum, sec, bg, po]); if (s === sig) return; sig = s; box.innerHTML = '';
      const top = h('div', 'alp-top', box); if (bg) h('div', 'alp-bg', top).style.backgroundImage = `url("${bg}")`; const sky = el_('svg', { class: 'alp-sky', viewBox: '0 0 1000 340', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' }, top);
      [[610, 70, 0.8, 0], [735, 150, 0.55, 3], [880, 80, 1, 6], [810, 245, 0.45, 9], [935, 205, 0.65, 4]].forEach(([x, y, k, d]) => { const a = el_('g', { transform: `translate(${x},${y}) scale(${k})` }, sky), b = el_('g', { class: 'alp-drift', style: `animation-delay:-${d}s` }, a); el_('path', { d: MOTH, class: 'alp-moth', style: `animation-delay:-${d / 7}s` }, b); });
      if (po) { const fc = h('div', 'alp-face', top), z = String(cfg.focus || '').split(/\s+/); fc.style.backgroundImage = `url("${po}")`; if (z.length === 3) { fc.style.backgroundPosition = `${z[0]} ${z[1]}`; fc.style.backgroundSize = z[2]; } } const w = h('div', 'alp-w', top); h('div', 'alp-name', w, cfg.name || ''); if (cfg.subtitle) h('div', 'alp-sub', w, cfg.subtitle);
      if (think.length) { const q = h('button', 'alp-think', w, think[nth]); q.title = 'Another thought'; q.onclick = () => { nth = (nth + 1) % think.length; q.classList.remove('is-new'); void q.offsetWidth; q.textContent = think[nth]; q.classList.add('is-new'); }; }
      const chips = h('div', 'alp-chips', box), chip = (ic, t, fn) => { const b = h('button', 'alp-chip', chips); setIco(b, ic); h('span', '', b, t); b.onclick = fn; }, go = (n) => (e) => this.f.go(n, e);
      let when = 'Set the next session'; if (next) { const d = new Date(next + 'T00:00'), n0 = new Date(); n0.setHours(0, 0, 0, 0); const k = Math.round((d - n0) / 864e5); when = k < 0 ? 'Set the next session' : k === 0 ? 'We play today' : k === 1 ? 'We play tomorrow' : `We play in ${k} days`; }
      chip('calendar-clock', when, () => new DateModal(this.c, 'next').open()); chip('sun-moon', day || 'Set the in-game day', () => new DateModal(this.c, 'ingame').open()); chip('handshake', `${me} owe me, I owe ${fav.length - me}`, go('My Ledger')); chip('message-circle-question', `${rum} ${rum === 1 ? 'rumor' : 'rumors'} to sell`, go('Black Market'));
      const rows = cfg.lines.some(([k]) => k === 'row') ? h('div', 'alp-rows', box) : null; let doors = rows ? null : h('div', 'alp-doors', box); cfg.lines.forEach(([kk, v]) => { if (kk === 'row') { const rw = h('div', 'alp-row', rows); h('b', '', rw, v); doors = h('div', 'alp-doors', rw); return; } if (kk !== 'door' || !doors) return; const [l, t, ic, sub] = v.split('|').map((x) => x.trim()), b = h('button', 'alp-door', doors); setIco(h('i', '', b), ic || 'file-text'); h('b', '', b, l); if (sub) h('small', '', b, sub); b.onclick = go(t || l); });
      const act = h('div', 'alt-actions', box), btn = (ic, l, fn, c) => { const b = h('button', 'alt-action ' + (c || ''), act); setIco(b, ic); h('span', '', b, l); b.onclick = fn; }; btn('zap', 'Live notes', () => this.c.startLive(), 'is-primary'); btn('plus', 'New …', () => this.c.quickNew()); all('link').forEach((v) => { const [l, t, ic] = v.split('|').map((x) => x.trim()); btn(ic || 'file-text', l, go(t || l), 'is-link'); });
    };
    this.f.live(el, ctx, draw);
  }

  // ---------- the book of debts ----------
  ledgerBlock(source, el, ctx) {
    const from = ctx.sourcePath, box = h('div', 'alp-book', el), own = this.c.rootFor(from) === this.c.privateRoot(); let sig = '', old = false;
    const draw = () => {
      const F = this.f.privateOf('favour', from).map((f) => ({ f, m: this.fm(f) })).sort((a, b) => String(a.m.since || '').localeCompare(String(b.m.since || ''))), s = JSON.stringify([F.map((x) => [x.f.path, x.m]), old]); if (s === sig) return; sig = s; box.innerHTML = '';
      const gone = F.filter((x) => x.m.redeemed === true).length;
      for (const mine of [false, true]) {
        const pg = h('div', 'alp-page', box), L = F.filter((x) => /they owe/i.test(x.m.direction || '') !== mine); h('div', 'alp-ph', pg, mine ? 'I owe them' : 'They owe me'); const ul = h('div', 'alp-lines', pg);
        for (const { f, m } of L.filter((x) => old || x.m.redeemed !== true)) {
          const done = m.redeemed === true, r = h('div', 'alp-line' + (done ? ' is-done' : ''), ul), t = h('button', 'alp-t', r), who = plain(m.who) || f.basename; h('b', '', t, who); const what = plain(m.for) || (f.basename.startsWith(who) ? '' : f.basename); if (what) h('span', '', t, what); t.title = 'Open the note'; t.onclick = (e) => this.f.go(f, e);
          h('small', '', r, m.size === 'life debt' ? 'a life' : m.size === 'big' ? 'big' : ''); const x = h('button', 'alp-x', r); setIco(x, done ? 'undo-2' : 'check'); x.title = done ? 'Not settled after all' : 'Settled, strike it out'; x.setAttribute('aria-label', x.title); x.onclick = () => { if (!done) r.classList.add('is-done'); setTimeout(() => this.app.fileManager.processFrontMatter(f, (y) => { y.redeemed = !done; }).catch(console.error), done ? 0 : 650); };
        }
        if (!L.some((x) => x.m.redeemed !== true)) h('div', 'alp-none', ul, mine ? 'Nobody. Keep it that way.' : 'Nobody yet.');
        if (own) { const a = h('button', 'alp-add', pg, '@feather Write a line'); a.onclick = () => new LedgerModal(this.app, mine, [...new Set([...this.f.sharedOf('npc'), ...this.f.sharedOf('pc'), ...this.f.privateOf('npc')].map((f) => f.basename))], (v) => this.write(v, mine).catch((e) => { console.error(e); new Notice('Could not write that down'); })).open(); }
      }
      if (gone) { const b = h('button', 'alp-old', box, old ? 'Hide settled debts' : `Show ${gone} settled`); b.onclick = () => { old = !old; draw(); }; }
    };
    this.f.live(el, ctx, draw);
  }
  async write(v, mine) {
    const dir = await this.c.privDir('Favours'); if (!dir) { new Notice('No private folder yet'); return; } await this.c.ensureFolder(dir); const hit = this.c.resolve(v.who), who = hit ? `[[${hit.basename}]]` : v.who.replace(/[[\]]/g, '');
    await this.app.vault.create(this.c.uniquePath(dir, safeName(`${v.who.replace(/[[\]]/g, '')} – ${mine ? 'I owe' : 'owes me'}`)), `---\ntype: favour\nwho: ${JSON.stringify(who)}\ndirection: ${mine ? 'I owe them' : 'they owe me'}\nfor: ${v.what ? JSON.stringify(v.what) : ''}\nsize: ${v.size}\nsince: ${today()}\nredeemed: false\ntags:\n  - favour\n---\n# ${v.who.replace(/[[\]]/g, '')}\n\n## What happened\n- ${v.what}\n`);
  }

  // opened letters stay open while the page is only redrawn, and are sealed again on the next visit
  opened(path) { const o = this._open || (this._open = {}), e = o[path]; if (e && Date.now() - e.gone < 4000) return e.set; return (o[path] = { set: new Set(), gone: 0 }).set; }

  // ---------- sealed secrets ----------
  secretsBlock(source, el, ctx) {
    const from = ctx.sourcePath, box = h('div', 'alp-secrets', el), open = this.opened(from), comp = new obsidian.MarkdownRenderChild(el), own = this.c.rootFor(from) === this.c.privateRoot(); ctx.addChild(comp); comp.register(() => { const e = this._open[from]; if (e) e.gone = Date.now(); }); let sig = '', run = 0;
    const draw = async (force) => {
      const L = this.f.privateOf('secret', from).sort((a, b) => (Number(this.fm(a).order) || 99) - (Number(this.fm(b).order) || 99) || a.basename.localeCompare(b.basename)), s = JSON.stringify([L.map((f) => [f.path, f.stat.mtime, this.fm(f)]), [...open]]); if (s === sig && !force) return; sig = s; const my = ++run, T = await Promise.all(L.map((f) => this.app.vault.cachedRead(f))); if (my !== run) return; box.innerHTML = '';
      const mineName = String(this.c.rootFor(from) || '').split('/').pop().toLowerCase(), pcs = this.f.sharedOf('pc').filter((f) => f.basename.toLowerCase() !== mineName);
      L.forEach((f, i) => {
        const m = this.fm(f), on = open.has(f.path), d = h('div', 'alp-sec' + (on ? ' is-open' : ''), box), knows = asList(m.known_by).map((x) => plain(x));
        if (!on) { const b = h('button', 'alp-shut', d); b.setAttribute('aria-label', `Break the seal: ${f.basename}`); h('b', '', b, f.basename); if (m.teaser) h('span', '', b, plain(m.teaser)); const w = h('i', 'alp-wax', b); setIco(w, 'moon-star'); if (knows.length) h('small', '', b, `${knows.length} ${knows.length === 1 ? 'other knows' : 'others know'}`); b.onclick = () => { b.classList.add('is-breaking'); setTimeout(() => { open.add(f.path); draw().catch(console.error); }, 420); }; return; }
        const hd = h('div', 'alp-sh', d); h('b', '', hd, f.basename); const cl = h('button', 'alp-x', hd); setIco(cl, 'lock'); cl.title = 'Seal it again'; cl.setAttribute('aria-label', cl.title); cl.onclick = () => { open.delete(f.path); draw().catch(console.error); };
        const body = h('div', 'alp-body', d), txt = T[i].replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*# .*\n/, '').trim(); obsidian.MarkdownRenderer.render(this.app, txt || '*Nothing written yet.*', body, f.path, comp);
        const k = h('div', 'alp-knows', d); h('span', '', k, 'Who knows?'); pcs.forEach((p) => { const has = knows.includes(p.basename), b = h('button', has ? 'is-on' : '', k, p.basename); b.setAttribute('aria-pressed', has ? 'true' : 'false'); b.onclick = () => this.app.fileManager.processFrontMatter(f, (y) => { const n = asList(y.known_by).map((q) => plain(q)); y.known_by = has ? n.filter((q) => q !== p.basename) : [...n, p.basename]; }).catch(console.error); }); const o = h('button', 'alp-note', k, 'Open note'); o.onclick = (e) => this.f.go(f, e);
      });
      if (own) { const a = h('button', 'alp-newsec', box, '@plus A new secret'); a.onclick = () => this.c.quickNew('secret'); }
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }

  // ---------- lines for the table: "# Title | icon" and then "- a line" ----------
  cuesBlock(source, el) {
    const G = []; for (const l of source.split('\n')) { const t = l.match(/^#\s*(.+)$/), b = l.match(/^\s*-\s+(.+)$/); if (t) { const [n, ic] = t[1].split('|').map((x) => x.trim()); G.push({ n, ic: ic || 'message-circle', L: [] }); } else if (b && G.length) G[G.length - 1].L.push(b[1].trim()); }
    const box = h('div', 'alp-cues', el); G.filter((g) => g.L.length).forEach((g) => {
      const d = h('div', 'alp-cue', box), hd = h('div', 'alp-ch', d); setIco(hd, g.ic); h('b', '', hd, g.n); let pile = [], all = false; const main = h('button', 'alp-cl', d), ft = h('div', 'alp-cf', d), ul = h('ul', '', d); ul.style.display = 'none'; g.L.forEach((x) => h('li', '', ul, x));
      const next = () => { if (!pile.length) { const last = main.textContent; pile = g.L.slice(); for (let i = pile.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pile[i], pile[j]] = [pile[j], pile[i]]; } if (pile.length > 1 && pile[pile.length - 1] === last) pile.unshift(pile.pop()); } main.classList.remove('is-new'); void main.offsetWidth; main.textContent = pile.pop(); main.classList.add('is-new'); };
      main.title = 'Another one'; main.onclick = next; const a = h('button', '', ft, '@shuffle Another'); a.onclick = next; const b = h('button', '', ft, `All ${g.L.length}`); b.onclick = () => { all = !all; ul.style.display = all ? '' : 'none'; b.textContent = all ? 'Hide' : `All ${g.L.length}`; }; next();
    });
  }
  // ---------- "I know someone here": rolls on the tables of the Contact Generator note ----------
  someoneBlock(source, el, ctx) {
    const box = h('div', 'alp-some', el), pick = (a) => (a && a.length ? a[Math.floor(Math.random() * a.length)] : ''), tabs = h('div', 'alp-tabs', box), out = h('div', 'alp-found', box);
    const tables = async () => { const f = this.app.vault.getMarkdownFiles().find((x) => x.basename === 'Contact Generator'), T = {}; if (!f) return T; let rows = []; for (const l of (await this.app.vault.cachedRead(f)).split('\n')) { const r = l.match(/^\|\s*\d+\s*\|\s*(.+?)\s*\|\s*$/), id = l.match(/^\^([\w-]+)\s*$/); if (r) rows.push(r[1]); else if (id) { T[id[1]] = rows; rows = []; } else if (/^#/.test(l)) rows = []; } return T; };
    const roll = async (n) => {
      const T = await tables(), k = n.toLowerCase(), p = { name: pick(T[k + '-names']), job: pick(T[k + '-jobs']), quirk: pick(T.quirks), us: pick(T.relationship), wants: pick(T.wants) }; out.innerHTML = ''; if (!p.name) { h('div', 'alm-hint', out, 'The note "Contact Generator" is missing or has no names for this nation.'); return; }
      h('b', '', out, p.name); h('span', '', out, `${p.job}, ${n}`); const dl = h('dl', '', out); [['Quirk', p.quirk], ['Between us', p.us], ['Wants', p.wants]].forEach(([a, b]) => { if (b) { h('dt', '', dl, a); h('dd', '', dl, plain(b)); } }); const ft = h('div', 'alp-cf', out), again = h('button', '', ft, '@shuffle Someone else'); again.onclick = () => roll(n).catch(console.error);
      if (this.c.rootFor(ctx.sourcePath) === this.c.privateRoot()) { const keep = h('button', '', ft, '@bookmark Keep as contact'); keep.onclick = async () => { keep.disabled = true; const dir = await this.c.privDir('Contacts'); if (!dir) return; await this.c.ensureFolder(dir); const f = await this.app.vault.create(this.c.uniquePath(dir, safeName(p.name)), `---\ntype: contact\nnpc: ${JSON.stringify(p.name)}\nfaction:\n  - "[[${n}]]"\nlocation: "[[${n}]]"\nrelationship: ${JSON.stringify(plain(p.us))}\nattitude: friendly\ndebt: \nstatus: alive\ntags:\n  - contact\n---\n# ${p.name}\n\n- ${p.job}\n- Quirk: ${plain(p.quirk)}\n- Wants: ${plain(p.wants)}\n`); new Notice(`${f.basename} is in your contacts now.`); }; }
    };
    ['Armada', 'Hilltop', 'Jesthaen', 'Polaris', 'Voldaen'].forEach((n) => { const st = nationStyle(n), b = h('button', '', tabs); b.style.setProperty('--nat', st.color); setIco(b, st.icon); h('span', '', b, n); b.onclick = () => { tabs.querySelectorAll('button').forEach((x) => x.classList.toggle('is-on', x === b)); roll(n).catch(console.error); }; }); h('div', 'alm-hint', out, 'Where are you right now?');
  }
  install() { const p = this.plugin; for (const [n, fn] of [['persona', this.personaBlock], ['ledger', this.ledgerBlock], ['secrets', this.secretsBlock], ['cues', this.cuesBlock], ['someone', this.someoneBlock]]) p.registerMarkdownCodeBlockProcessor('althas-' + n, (s, el, ctx) => fn.call(this, s, el, ctx)); }
}

// ===================== Althas moodboard: a wall you drop pictures on: ```althas-moodboard =====================
// "# Group" starts a group. Lines: pic: file or address | caption | by whom | link · pin: Pinterest number | caption | by whom · color: #hex | name · word: text · sense: title | text | icon · note: scribbled text · song: side | title | artist | why | YouTube address · playlist: Spotify link · style: grunge
const ytId = (x) => (String(x || '').match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/) || String(x || '').match(/^([\w-]{11})$/) || [])[1] || '';
const listOf = (u) => {
  let m = String(u).match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?(playlist|album)\/(\w+)/); if (m) return { n: 'Spotify', open: `https://open.spotify.com/${m[1]}/${m[2]}`, embed: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0` };
  m = String(u).match(/tidal\.com\/(?:browse\/)?(playlist|album|mix)\/([\w-]+)/); if (m) return { n: 'Tidal', open: `https://tidal.com/browse/${m[1]}/${m[2]}`, embed: m[1] === 'mix' ? '' : `https://embed.tidal.com/${m[1]}s/${m[2]}` };
  m = String(u).match(/(music\.)?youtube\.com\/[^\s]*[?&]list=([\w-]+)/); if (m) return { n: m[1] ? 'YouTube Music' : 'YouTube', open: `https://${m[1] || 'www.'}youtube.com/playlist?list=${m[2]}`, embed: '' }; return null;
};
const trackOf = (u) => (String(u || '').match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?track\/(\w+)/) || [])[1] || '';
const songSides = (list) => { const S = [...new Set(list.map((it) => it.v[0]).filter(Boolean))]; for (const x of ['Side A', 'Side B']) if (!S.some((y) => y.toLowerCase().startsWith(x.toLowerCase()))) S.push(x); return S.sort((a, b) => (/^side b/i.test(a) ? 1 : 0) - (/^side b/i.test(b) ? 1 : 0)); };
// one song: paste a link and the rest fills itself, or just type it
class SongModal extends Modal {
  constructor(app, wall, path, group, sides, o = {}) { super(app); Object.assign(this, { w: wall, path, group, sides, it: o.it, v: { side: o.side || sides[0], title: '', artist: '', why: '', link: o.link || '' } }); if (o.it) { const [side, title, artist, why, link] = o.it.v; this.v = { side, title: title || '', artist: artist || '', why: why || '', link: link || '' }; } }
  onOpen() {
    this.modalEl.addClass('alx-modal'); this.titleEl.setText(this.it ? 'Change the song' : 'Add a song'); const c = this.contentEl, v = this.v, F = {}, err = createDiv({ cls: 'alx-err' });
    const row = (k, name, desc, hint) => new Setting(c).setName(name).setDesc(desc).addText((t) => { F[k] = t; t.setPlaceholder(hint).setValue(v[k]).onChange((x) => { v[k] = x; if (k === 'link') this.look(F); }); t.inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save(); } }); });
    row('link', 'Link', 'From YouTube or Spotify, a whole playlist works too. Songs with a YouTube link can be played in a row.', 'https://…'); row('title', 'Song', 'Fills itself from the link', 'Title'); row('artist', 'Artist', '', 'Artist'); row('why', 'Why this song', 'Optional', 'When does it play?');
    new Setting(c).setName('Side').addDropdown((d) => { for (const s of this.sides) d.addOption(s, s); d.setValue(v.side).onChange((x) => { v.side = x; }); }); c.append(err);
    const save = async () => {
      const cl = (x) => String(x || '').replace(/[|\n]/g, '/').trim(), li = !this.it && !v.title.trim() ? listOf(v.link) : null; if (!li && !v.title.trim()) { err.setText('The song needs a title.'); F.title.inputEl.focus(); return; }
      const line = li ? `playlist: ${li.open}` : `song: ${[v.side, v.title, v.artist, v.why, v.link].map(cl).join(' | ').replace(/[\s|]+$/, '')}`; this.close();
      if (this.it) await this.w.edit(this.path, (L) => { L[this.it.i] = line; }, this.it); else await this.w.addSong(this.path, this.group, line, v.side);
    };
    const b = new Setting(c); if (this.it) b.addButton((x) => x.setButtonText('Remove').setWarning().onClick(async () => { this.close(); await this.w.edit(this.path, (L) => { L.splice(this.it.i, 1); }, this.it); })); b.addButton((x) => x.setButtonText(this.it ? 'Save' : 'Add').setCta().onClick(save)); if (v.link && !v.title) this.look(F);
  }
  async look(F) {
    const u = this.v.link.trim(), y = ytId(u), t = trackOf(u); if (!y && !t) return; const n = this._n = (this._n || 0) + 1;
    try {
      const j = (await obsidian.requestUrl({ url: y ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + y)}` : `https://open.spotify.com/oembed?url=${encodeURIComponent('https://open.spotify.com/track/' + t)}` })).json; if (n !== this._n || !j || !j.title) return;
      let ti = j.title.replace(/\s*[([][^)\]]*(official|video|audio|lyric|remaster|visuali[sz]er|\bHD\b|\b4K\b)[^)\]]*[)\]]/gi, '').trim(), ar = y ? String(j.author_name || '').replace(/\s*-\s*Topic$|VEVO$/i, '').trim() : ''; const m = y && ti.match(/^(.+?)\s+[-–—]\s+(.+)$/); if (m) { ar = m[1]; ti = m[2]; }
      for (const [k, x] of [['title', ti], ['artist', ar]]) if (x && !this.v[k].trim()) { this.v[k] = x; F[k].setValue(x); }
    } catch (e) { /* no internet: type it */ }
  }
  onClose() { this.contentEl.empty(); }
}
class PictureModal extends Modal {
  constructor(app, wall, it, src) { super(app); this.w = wall; this.it = it; this.src = src; }
  onOpen() {
    this.modalEl.addClass('alq-modal'); const c = this.contentEl, it = this.it, i = h('img', '', c); i.src = this.src; i.alt = it.v[1] || ''; const b = h('div', 'alq-mb', c), t = h('div', '', b); if (it.v[1]) h('b', '', t, it.v[1]); if (it.v[2]) h('small', '', t, it.v[2]); const r = h('div', 'alq-ma', b), btn = (ic, l, fn) => { const x = h('button', '', r); setIco(x, ic); h('span', '', x, l); x.onclick = fn; };
    const url = it.v[3] || (/^https?:/.test(it.v[0]) ? it.v[0] : ''); if (/^https?:/.test(url)) btn('external-link', 'Source', () => window.open(url)); btn('pencil', 'Caption', async () => { const v = await this.w.plugin.more.ask('Caption', it.v[1] || '', 'What is it for?'); if (v === null || v === undefined) return; this.close(); await this.w.edit(this.w.path, (L) => { const n = it.v.slice(); while (n.length < 2) n.push(''); n[1] = v.replace(/\|/g, '/').trim(); L[it.i] = `${it.k}: ${n.join(' | ').replace(/[\s|]+$/, '')}`; }, it); });
    btn('trash-2', 'Take down', async () => { this.close(); await this.w.edit(this.w.path, (L) => { L.splice(it.i, 1); }, it); });
  }
  onClose() { this.contentEl.empty(); }
}
class Mood {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.group = {}; }
  // changes only the lines inside the block; "same" makes sure the line is still the one that was clicked
  async edit(path, fn, same) {
    const f = this.app.vault.getAbstractFileByPath(path); if (!f) return; let ok = true;
    await this.app.vault.process(f, (t) => { const m = t.match(/^```althas-moodboard[^\n]*\n([\s\S]*?)^```/m); if (!m) { ok = false; return t; } const L = m[1].replace(/\n$/, '').split('\n'); if (same && L[same.i] !== same.raw) { ok = false; return t; } fn(L); const at = m.index + m[0].indexOf('\n') + 1; return t.slice(0, at) + (L.length ? L.join('\n') + '\n' : '') + t.slice(at + m[1].length); });
    if (!ok) new Notice('The wall has changed in the meantime. Please try again.');
  }
  add(path, lines) { const g = this.group[path]; return this.edit(path, (L) => { while (L.length && !L[L.length - 1].trim()) L.pop(); let at = L.length; if (g) { const i = L.findIndex((l) => l.replace(/^#\s*/, '').split('|')[0].trim() === g && /^#/.test(l)); if (i >= 0) { at = L.findIndex((l, j) => j > i && /^#\s/.test(l)); if (at < 0) at = L.length; while (at > i + 1 && !L[at - 1].trim()) at--; } } L.splice(at, 0, ...lines); }); }
  // after the last song of the same side, otherwise at the end of the tape
  addSong(path, group, line, side) {
    return this.edit(path, (L) => {
      const name = (l) => (/^#\s/.test(l) ? l.replace(/^#\s*/, '').split('|')[0].trim() : null); let i = group ? L.findIndex((l) => name(l) === group) : -1; if (group && i < 0) { while (L.length && !L[L.length - 1].trim()) L.pop(); i = L.push(`# ${group}`) - 1; }
      let end = L.findIndex((l, j) => j > i && /^#\s/.test(l)); if (end < 0) end = L.length; while (end > i + 1 && !L[end - 1].trim()) end--; let at = end; for (let j = i + 1; j < end; j++) { const m = L[j].match(/^song:\s*([^|]*)/); if (m && m[1].trim() === side) at = j + 1; } L.splice(at, 0, line);
    });
  }
  async folder(path) { const root = this.c.rootFor(path), base = root === null ? path.split('/').slice(0, -1).join('/') : this.c.findFolder(root, 'Assets') || this.c.join(root, 'Assets'), d = this.c.join(base, 'Moodboard'); await this.c.ensureFolder(d); return d; }
  async keep(path, name, data) { const d = await this.folder(path), dot = name.lastIndexOf('.'), stem = safeName(dot > 0 ? name.slice(0, dot) : name) || 'Picture', ext = (dot > 0 ? name.slice(dot + 1) : 'jpg').toLowerCase(); let p = this.c.join(d, `${stem}.${ext}`), i = 2; while (this.app.vault.getAbstractFileByPath(p) || this.app.metadataCache.getFirstLinkpathDest(p.split('/').pop(), '')) p = this.c.join(d, `${stem} ${i++}.${ext}`); await this.app.vault.createBinary(p, data); return p.split('/').pop(); }
  // files, pictures from a web page, Pinterest pins or copied pictures
  async take(path, dt) {
    const html = dt.getData('text/html') || '', url = (dt.getData('text/uri-list') || dt.getData('text/plain') || '').split('\n').find((x) => /^https?:/.test(x)) || '', pin = (url + ' ' + html).match(/pinterest\.[a-z.]+\/pin\/(?:[\w-]*--)?(\d{6,})/), files = [...(dt.files || [])].filter((f) => /^image\//.test(f.type)), out = [];
    if (pin) out.push(`pin: ${pin[1]}`); else if (files.length) { for (const f of files) { if (f.size > 25 * 1024 * 1024) { new Notice(`${f.name} is too big (25 MB at most).`); continue; } const named = f.name && !/^image\.\w+$/i.test(f.name); out.push(`pic: ${await this.keep(path, named ? f.name : `Picture ${today()}.${(f.type.split('/')[1] || 'png').replace('jpeg', 'jpg').replace(/\+.*/, '')}`, await f.arrayBuffer())}`); } } else { const li = listOf(url); if (li) { await this.add(path, [`playlist: ${li.open}`]); return; } if (/youtu/.test(url) && ytId(url) || trackOf(url)) { new SongModal(this.app, this, path, this.tape || 'Mixtape', this.sides || songSides([]), { link: url }).open(); return; } const src = (html.match(/<img[^>]+src="(https?:[^"]+)"/i) || [])[1], u = src || url; if (u) out.push(`pic: ${u.replace(/&amp;/g, '&').replace(/\|/g, '%7C')}`); }
    if (!out.length) { new Notice('There is no picture in there.'); return; } await this.add(path, out);
  }
  async localise(path, items) {
    let n = 0; const done = []; for (const it of items) { try { const r = await obsidian.requestUrl({ url: it.v[0] }), ty = String((r.headers || {})['content-type'] || (r.headers || {})['Content-Type'] || ''); if (!/^image\//.test(ty)) throw new Error('not a picture'); const name = await this.keep(path, `${it.v[1] || 'Picture'}.${ty.split('/')[1].split(/[;+]/)[0].replace('jpeg', 'jpg')}`, r.arrayBuffer); done.push([it, name]); n++; } catch (e) { console.warn('Althas moodboard', it.v[0], e); } }
    if (done.length) await this.edit(path, (L) => { for (const [it, name] of done) if (L[it.i] === it.raw) { const v = it.v.slice(); if (!v[3]) { while (v.length < 4) v.push(''); v[3] = v[0]; } v[0] = name; L[it.i] = 'pic: ' + v.join(' | '); } }); new Notice(n === items.length ? n === 1 ? "The picture is in your folder now." : `${n} pictures are in your folder now.` : `${n} of ${items.length} saved. The others could not be reached.`);
  }
  block(source, el, ctx) {
    const path = ctx.sourcePath, own = this.c.rootFor(path) === this.c.privateRoot(), box = h('div', 'alq', el), G = [], items = []; let g = '';
    source.split('\n').forEach((raw, i) => { const t = raw.match(/^#\s+(.+)$/), m = raw.match(/^(pic|pin|color|word|note|sense|song|playlist|style):\s*(.+?)\s*$/); if (t && !/^#[0-9a-f]{3,8}\b/i.test(raw)) { g = t[1].split('|')[0].trim(); if (!G.includes(g)) G.push(g); } else if (m && m[1] === 'style') box.classList.add('is-' + slug(m[2])); else if (m) items.push({ i, raw, g, k: m[1], v: m[2].split('|').map((x) => x.trim()) }); });
    if (this.group[path] && !G.includes(this.group[path])) delete this.group[path]; const bar = h('div', 'alq-bar', box), strip = h('div', 'alq-strip', box), wall = h('div', 'alq-wall', box), tapes = h('div', 'alq-tapes', box), chips = [], show = () => { const s = this.group[path]; chips.forEach(([b, n]) => { b.classList.toggle('is-on', (s || '') === n); b.setAttribute('aria-pressed', String((s || '') === n)); }); box.querySelectorAll('.alq-t').forEach((t) => { t.style.display = !s || t.dataset.g === s ? '' : 'none'; }); };
    if (G.length > 1) for (const n of ['', ...G]) { const b = h('button', 'alq-chip', bar, n || 'Everything'); chips.push([b, n]); b.onclick = () => { if (n) this.group[path] = n; else delete this.group[path]; show(); }; } h('span', 'alq-gap', bar);
    if (own) {
      const inp = h('input', '', bar); inp.type = 'file'; inp.accept = 'image/*'; inp.multiple = true; inp.style.display = 'none'; inp.onchange = () => { this.take(path, { getData: () => '', files: inp.files }).catch(fail); }; const web = items.filter((x) => x.k === 'pic' && /^https?:/.test(x.v[0])); if (web.length) { const s = h('button', 'alq-act', bar, '@download Save web pictures'); s.title = 'Puts a copy into your folder, so they also show without internet'; s.onclick = () => { s.disabled = true; this.localise(path, web).catch(fail); }; }
      const a = h('button', 'alq-act', bar, '@image-plus Add pictures'); a.onclick = () => inp.click();
    }
    const fail = (e) => { console.error(e); new Notice('Could not put that on the wall'); }, seeded1 = seeded(path), colors = {}, songs = {}, lum = (x) => { const n = x.length < 7 ? x.slice(1, 4).split('').map((q) => q + q).join('') : x.slice(1, 7), v = parseInt(n, 16); return (0.3 * (v >> 16) + 0.59 * ((v >> 8) & 255) + 0.11 * (v & 255)) / 255; }, tile = (it, cls) => { const t = h('div', 'alq-t ' + cls, cls === 'is-colors' ? strip : wall); t.dataset.g = it.g; t.style.setProperty('--tilt', ((seeded1() - 0.5) * 2.6).toFixed(2) + 'deg'); return t; };
    for (const it of items) {
      const [a, b, c] = it.v;
      if (it.k === 'pic') {
        const f = /^https?:/.test(a) ? null : this.app.metadataCache.getFirstLinkpathDest(a.replace(/^!?\[\[|\]\]$/g, ''), path), src = f ? this.app.vault.getResourcePath(f) : /^https?:/.test(a) ? a : ''; const t = tile(it, 'is-pic'), bt = h('button', 'alq-p', t); bt.setAttribute('aria-label', b || 'Picture'); const fr = h('i', '', bt), im = h('img', '', fr), cut = Number((String(it.v[4] || '').match(/^crop (\d+)/) || [])[1]) || 0; if (cut) im.style.transform = `scale(${(100 / (100 - 2 * Math.min(30, cut))).toFixed(3)})`; im.loading = 'lazy'; im.alt = b || ''; const gone = () => { fr.remove(); const lo = h('div', 'alq-lost', bt, f || src ? 'This picture cannot be reached right now.' : `"${a}" is not here yet.`); bt.prepend(lo); }; im.onerror = gone; if (src) im.src = src; else gone(); if (b) h('span', '', bt, b); bt.onclick = () => { this.path = path; new PictureModal(this.app, this, it, src).open(); };
      } else if (it.k === 'pin') { const id = a.replace(/\D/g, ''); if (!id) continue; const t = tile(it, 'is-pin'), w = h('div', 'alq-if', t), fr = h('iframe', '', w); fr.src = `https://assets.pinterest.com/ext/embed.html?id=${id}`; fr.loading = 'lazy'; fr.setAttribute('scrolling', 'no'); fr.title = b || 'Pinterest pin'; const ft = h('div', 'alq-pf', t); h('span', '', ft, [b, c].filter(Boolean).join(', ')); if (own) { const x = h('button', '', ft); setIco(x, 'x'); x.title = 'Take down'; x.setAttribute('aria-label', 'Take down'); x.onclick = () => this.edit(path, (L) => { L.splice(it.i, 1); }, it).catch(fail); }
      } else if (it.k === 'color') { if (!/^#[0-9a-f]{3,8}$/i.test(a)) continue; const t = colors[it.g] || (colors[it.g] = tile(it, 'is-colors')), s = h('button', '', t); h('i', '', s).style.background = a; const tx = lum(a) > 0.45 ? '#241a16' : '#fff'; h('b', '', s, b || a).style.color = tx; h('small', '', s, a).style.color = tx; s.title = 'Copy this colour'; s.onclick = async () => { await (window.activeWindow || window).navigator.clipboard.writeText(a); new Notice(`${a} copied`); };
      } else if (it.k === 'word' || it.k === 'note') h('p', '', tile(it, 'is-' + it.k), it.v.join(' | ')); else if (it.k === 'song') { (songs[it.g] = songs[it.g] || []).push(it); } else if (it.k === 'playlist') { const L = listOf(a); if (!L) continue; const t = h('div', 'alq-t is-spot', tapes); t.dataset.g = it.g; const hd = h('div', 'alq-sh', t); h('b', '', hd, b || `${L.n} playlist`); const pa = h('button', 'alq-all', hd, `@play Play on ${L.n}`); pa.onclick = () => window.open(L.open); if (own) { const x = h('button', '', hd); setIco(x, 'x'); x.title = 'Take down'; x.setAttribute('aria-label', 'Take down'); x.onclick = () => this.edit(path, (q) => { q.splice(it.i, 1); }, it).catch(fail); } if (L.embed) { const fr = h('iframe', '', t); fr.src = L.embed; fr.title = b || 'Playlist'; fr.loading = 'lazy'; fr.allow = 'encrypted-media; clipboard-write; autoplay; fullscreen'; } } else { const t = tile(it, 'is-sense'); setIco(h('i', '', t), c || 'sparkles'); h('b', '', t, a); h('span', '', t, b || ''); }
    }
    const mix = G.find((x) => /^(mix\s?tape|playlist|songs|music)\b/i.test(x)); if (own && mix && !songs[mix]) songs[mix] = [];
    this.tape = mix || Object.keys(songs)[0] || 'Mixtape'; this.sides = songSides(songs[this.tape] || []); const song = (gr, o) => { new SongModal(this.app, this, path, gr, songSides(songs[gr] || []), o).open(); };
    if (own && !Object.keys(songs).length) { const b = h('button', 'alq-act', bar, '@music Add a song'); b.onclick = () => song('Mixtape'); }
    for (const gr in songs) {
      const t = h('div', 'alq-t is-tape', tapes), top = h('div', 'alq-cass', t); t.dataset.g = gr; h('i', '', top); h('b', '', top, gr || 'Mixtape'); h('i', '', top); const S = {}; songs[gr].forEach((it) => { (S[it.v[0]] = S[it.v[0]] || []).push(it); }); if (own && Object.keys(S).length < 2) for (const x of songSides(songs[gr])) S[x] = S[x] || []; const cols = h('div', 'alq-sides', t);
      for (const sd of Object.keys(S).sort((x, y) => (/^side b/i.test(x) ? 1 : 0) - (/^side b/i.test(y) ? 1 : 0))) { const d = h('div', '', cols); h('b', '', d, sd); const ol = h('ol', '', d); if (!S[sd].length) for (let k = 0; k < 3; k++) h('li', 'is-free', ol); S[sd].forEach((it) => { const [, n, ar, why, yt] = it.v; const li = h('li', '', ol), w = h('div', '', li); h('strong', '', w, n); h('span', '', w, ar || ''); if (why) h('small', '', w, why); const q = encodeURIComponent(`${n} ${ar || ''}`.trim()); for (const [ic, l, u] of [['music', 'Spotify', trackOf(yt) ? `https://open.spotify.com/track/${trackOf(yt)}` : `https://open.spotify.com/search/${q}`], ['play', 'YouTube', ytId(yt) ? `https://www.youtube.com/watch?v=${ytId(yt)}` : `https://www.youtube.com/results?search_query=${q}`]]) { const x = h('button', '', li); setIco(x, ic); x.title = `Find it on ${l}`; x.setAttribute('aria-label', `${n} on ${l}`); x.onclick = () => window.open(u); } if (own) { const x = h('button', 'is-edit', li); setIco(x, 'pencil'); x.title = 'Change or remove'; x.setAttribute('aria-label', `Change ${n}`); x.onclick = () => song(gr, { it }); } }); }
      const ids = songs[gr].map((it) => ytId(it.v[4])).filter(Boolean), ft = h('div', 'alq-tf', t); if (own) { const ad = h('button', songs[gr].length ? 'alq-copy' : 'alq-all', ft, '@plus Add a song'); ad.onclick = () => song(gr); } if (ids.length > 1) { const pa = h('button', 'alq-all', ft, '@play Play all'); pa.title = ids.length === songs[gr].length ? `All ${ids.length} songs in a row on YouTube` : `${ids.length} of ${songs[gr].length} songs, the others have no YouTube address yet`; pa.onclick = () => window.open('https://www.youtube.com/watch_videos?video_ids=' + ids.slice(0, 50).join(',')); }
      if (songs[gr].length) { const cp = h('button', 'alq-copy', ft, '@copy Copy the list'); cp.onclick = async () => { await (window.activeWindow || window).navigator.clipboard.writeText(songs[gr].map((it) => `${it.v[2]} - ${it.v[1]}`).join('\n')); new Notice('Copied, one song per line.'); }; }
    }
    if (own) {
      const z = h('button', 'alq-drop', box, '@image-plus Drop pictures anywhere here, or click and paste one'); box.insertBefore(z, tapes); z.onclick = () => box.focus(); box.tabIndex = -1; let depth = 0; const has = (e) => e.dataTransfer && [...e.dataTransfer.types].some((x) => /Files|text\/(uri-list|html|plain)/.test(x));
      box.addEventListener('dragenter', (e) => { if (!has(e)) return; e.preventDefault(); depth++; box.classList.add('is-over'); }); box.addEventListener('dragover', (e) => { if (has(e)) { e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy'; } }); box.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) box.classList.remove('is-over'); });
      box.addEventListener('drop', (e) => { if (!has(e)) return; e.preventDefault(); e.stopPropagation(); depth = 0; box.classList.remove('is-over'); this.take(path, e.dataTransfer).catch(fail); }); box.addEventListener('paste', (e) => { if (!e.clipboardData || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; e.preventDefault(); e.stopPropagation(); this.take(path, e.clipboardData).catch(fail); });
    }
    show();
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-moodboard', (s, el, ctx) => this.block(s, el, ctx)); }
}

// ===================== Althas colours: one calm scheme per person, chosen on this computer only =====================
// a = main colour, b = second colour, then the backgrounds from light to dark (used by the AnuPpuccin theme)
const SCHEMES = {
  iris: ['Iris', '#b4befe', '#cba6f7', ['88,91,112', '69,71,90', '49,50,68', '30,30,46', '24,24,37', '17,17,27']],
  moth: ['Moth', '#e09aa2', '#ead2ba', ['106,84,92', '82,64,72', '58,45,52', '33,25,30', '26,20,24', '19,14,18']],
  lamp: ['Lamplight', '#efc083', '#e6d6bd', ['105,92,82', '80,70,63', '56,48,45', '32,27,28', '25,21,23', '18,15,17']],
  ember: ['Ember', '#f0a071', '#f3d3a4', ['110,86,75', '85,66,58', '60,46,41', '35,26,24', '27,20,19', '20,14,14']],
  forest: ['Forest', '#a9cc8c', '#ddd0a0', ['84,100,86', '64,78,67', '45,55,48', '25,32,28', '19,25,22', '14,19,16']],
  tide: ['Tide', '#83cbd6', '#c4dccf', ['78,98,112', '59,76,88', '41,54,64', '22,31,39', '17,24,31', '12,18,24']],
  slate: ['Slate', '#c3ccd8', '#e6e2da', ['92,96,104', '71,74,81', '50,53,59', '29,31,35', '22,24,28', '16,18,21']],
};
const hexRgb = (x) => { const v = parseInt(x.slice(1), 16); return `${v >> 16}, ${(v >> 8) & 255}, ${v & 255}`; };
class SchemeModal extends Modal {
  constructor(app, s) { super(app); this.s = s; }
  onOpen() { this.titleEl.setText('My colours'); this.contentEl.createEl('p', { cls: 'alx-soft', text: 'Only for you, on this computer. The others keep theirs.' }); this.s.picker(this.contentEl); new Setting(this.contentEl).addButton((b) => b.setButtonText('Done').setCta().onClick(() => this.close())); }
  onClose() { this.contentEl.empty(); }
}
class Scheme {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get id() { return SCHEMES[this.plugin.settings.scheme] ? this.plugin.settings.scheme : 'iris'; }
  vars() {
    const [, a, b, bg] = SCHEMES[this.id], v = { '--alx-a': a, '--alx-b': b, '--alx-a-rgb': hexRgb(a), '--alx-b-rgb': hexRgb(b), '--ctp-accent': hexRgb(a) }; ['surface2', 'surface1', 'surface0', 'base', 'mantle', 'crust'].forEach((k, i) => { v['--ctp-custom-' + k] = bg[i].split(',').join(', '); });
    for (const k of ['mauve', 'lavender']) v['--ctp-' + k] = hexRgb(a); for (const k of ['pink', 'flamingo', 'rosewater']) v['--ctp-' + k] = hexRgb(b); v['--h1-color'] = 'var(--text-normal)'; for (let i = 2; i < 7; i++) v[`--h${i}-color`] = b; return v;
  }
  apply() { this.clear(); const on = this.plugin.settings.scheme !== 'off', st = document.body.style; document.body.classList.toggle('alx-scheme', on); if (!on) return; const dark = document.body.classList.contains('theme-dark'); for (const [k, x] of Object.entries(this.vars())) if (dark || /^--alx/.test(k)) st.setProperty(k, x); }
  clear() { document.body.classList.remove('alx-scheme'); for (const k of Object.keys(this.vars())) document.body.style.removeProperty(k); }
  async pick(id) { this.plugin.settings.scheme = id; this.apply(); await this.plugin.saveSettings(); }
  picker(el) {
    const row = h('div', 'alx-schemes', el), B = {}; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Colours');
    for (const [id, [n, a, b, bg]] of Object.entries(SCHEMES)) { const x = (B[id] = h('button', '', row)); x.type = 'button'; const s = h('i', '', x); s.style.background = `rgb(${bg[3]})`; h('u', '', s).style.background = a; h('u', '', s).style.background = b; h('span', '', x, n); x.onclick = (e) => { e.preventDefault(); this.pick(id).catch(console.error); mark(); }; }
    const mark = () => { for (const id in B) { B[id].classList.toggle('is-on', id === this.id); B[id].setAttribute('aria-pressed', String(id === this.id)); } }; mark(); return row;
  }
  install() { this.apply(); const p = this.plugin; p.registerEvent(this.app.workspace.on('css-change', () => this.apply())); p.register(() => this.clear()); p.addCommand({ id: 'my-colours', name: 'Choose my colours', callback: () => new SchemeModal(this.app, this).open() }); }
}

// ===================== Althas briefings: what every player tells the DM, on one page: ```althas-briefings =====================
class Briefs {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  roots() { const b = this.c.campaignRoot(), d = this.app.vault.getAbstractFileByPath(b ? b + '/Players' : 'Players'); return d && d.children ? d.children.filter((x) => x.children).map((x) => x.path).sort((a, z) => a.localeCompare(z)) : []; }
  // "## Heading" parts of a note; parts with nothing but empty bullets or a lone link are left out
  parts(t) {
    const out = []; let cur = null, fence = false;
    for (const l of t.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n')) { if (/^\s*```/.test(l)) fence = !fence; const m = !fence && l.match(/^## +(.+)/); if (m) out.push((cur = { t: m[1].trim(), l: [] })); else if (cur) cur.l.push(l); }
    return out.map((p) => ({ t: p.t, b: p.l.join('\n').trim() })).filter((p) => p.b.split('\n').some((l) => l.trim() && !/^\s*(?:[-*]\s*)?(?:\[\[[^\]]*\]\]\s*:?)?\s*$/.test(l) && !/^\s*(?:---+|\|[\s:|-]+\|)\s*$/.test(l)));
  }
  async read(root) {
    const V = this.app.vault, C = this.c, ty = (f) => (C.fm(f) || {}).type, F = C.filesIn(root).filter((f) => !/^(?:_|Example\b)/.test(f.basename) && !/\/(?:Old|Party notes)\//.test(f.path)), P = [];
    const letters = F.filter((f) => ty(f) === 'dm-briefing'), own = F.filter((f) => ['pc-private', 'pc-story'].includes(ty(f)));
    for (const f of letters) for (const p of this.parts(await V.cachedRead(f))) P.push({ ...p, f, k: 'note' });
    // without a letter to the DM the character and backstory notes speak for themselves
    if (!P.length) for (const f of own.sort((a, b) => (ty(a) === 'pc-story' ? 1 : 0) - (ty(b) === 'pc-story' ? 1 : 0))) for (const p of this.parts(await V.cachedRead(f))) P.push({ ...p, f, k: 'auto' });
    const S = []; for (const f of F.filter((x) => ty(x) === 'secret')) { const t = (await V.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').map((l) => plain(l.replace(/^\s*(?:#.*|[-*>]\s*)/, '')).replace(/[*_`]/g, '').trim()).filter(Boolean); if (t.length) S.push({ f, t: t[0].length > 170 ? t[0].slice(0, 168).replace(/\s+\S*$/, '') + ' …' : t[0], o: Number((C.fm(f) || {}).order) || 99 }); }
    S.sort((a, b) => a.o - b.o || a.f.basename.localeCompare(b.f.basename));
    const name = root.split('/').pop(), low = (x) => String(x || '').toLowerCase(), w = low(name).split(/\s+/)[0], pc = this.f.sharedOf('pc').find((f) => low(f.basename).split(/\s+/)[0] === w || low((C.fm(f) || {}).character_name).split(/\s+/)[0] === w), src = letters.length ? letters : own;
    return { root, name, pc, P, S, home: F.find((f) => ty(f) === 'home'), when: Math.max(0, ...src.concat(S.map((x) => x.f)).map((f) => f.stat.mtime)), src };
  }
  block(source, el, ctx) {
    const box = h('div', 'alb', el); let sig = '', run = 0, sel = this._sel || '', comp = null; const parent = new obsidian.MarkdownRenderChild(el); ctx.addChild(parent);
    const draw = async () => {
      const my = ++run, L = await Promise.all(this.roots().map((r) => this.read(r))); if (my !== run) return;
      const s = JSON.stringify([sel, L.map((x) => [x.root, x.pc && this.c.fm(x.pc), x.home && x.home.path, x.P.map((p) => [p.t, p.b, p.f.path]), x.S.map((q) => [q.f.path, q.t])])]); if (s === sig) return; sig = s; box.innerHTML = ''; if (comp) parent.removeChild(comp); comp = parent.addChild(new obsidian.Component());
      if (!L.length) { const e = h('div', 'alb-none', box); setIco(h('i', '', e), 'inbox'); h('b', '', e, 'No briefings yet'); h('span', '', e, 'As soon as a player joins and shares their private folder with you, their briefing shows up here by itself.'); return; }
      const me = L.find((x) => x.root === sel) || L.find((x) => x.P.length || x.S.length) || L[0], tabs = h('div', 'alb-tabs', box); tabs.setAttribute('role', 'tablist');
      for (const x of L) { const b = h('button', x === me ? 'is-on' : '', tabs); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(x === me)); if (x.pc) this.f.face(b, x.pc, 'is-s'); const t = h('span', '', b); h('b', '', t, x.name); h('small', '', t, plain((x.pc && (this.c.fm(x.pc) || {}).player) || '') || (x.P.length || x.S.length ? '' : 'nothing yet')); b.onclick = () => { sel = this._sel = x.root; draw().catch(console.error); }; }
      const m = (me.pc && this.c.fm(me.pc)) || {}, one = (v) => plain(Array.isArray(v) ? v.map(plain).filter(Boolean).join(', ') : v || ''), hd = h('div', 'alb-hd', box); h('span', '', hd, [[one(m.ancestry), one(m.class)].filter(Boolean).join(' '), one(m.subclass), one(m.community), m.level && 'Level ' + m.level].filter(Boolean).join(' · ')); if (me.when) h('small', '', hd, 'changed ' + new Date(me.when).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }));
      const go = (ic, t, f) => { const b = h('button', '', hd); setIco(b, ic); h('span', '', b, t); b.onclick = (e) => this.f.go(f, e); }; me.src.forEach((f) => go('file-text', me.src.length > 1 ? f.basename.replace(/^.* – /, '') : 'Open the note', f)); if (me.home) go('folder-open', 'Private folder', me.home);
      if (!me.P.length && !me.S.length) { h('div', 'alb-none', box, `${me.name} has not written anything yet. The answers in their character and backstory notes appear here.`); return; }
      const grid = h('div', 'alb-grid', box), card = (t, wide) => { const d = h('section', wide ? 'is-wide' : '', grid); h('h4', '', d, t); return h('div', 'alb-b', d); };
      for (const p of me.P) await obsidian.MarkdownRenderer.render(this.app, p.b, card(p.t, /^\|/m.test(p.b)), p.f.path, comp);
      if (me.S.length) { const b = card('Secrets'); for (const q of me.S) { const r = h('button', 'alb-s', b); setIco(r, 'lock'); const t = h('span', '', r); h('b', '', t, q.f.basename); h('small', '', t, q.t); r.onclick = (e) => this.f.go(q.f, e); } }
      box.querySelectorAll('a.internal-link').forEach((a) => { a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(a.dataset.href || a.getAttribute('href'), me.root + '/x.md', e.metaKey || e.ctrlKey); }; });
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }
  async page() {
    const root = this.c.privateRoot(); if (root === null) { new Notice('No private folder yet'); return; } const p = this.c.join(root, 'Briefings.md');
    if (!this.app.vault.getAbstractFileByPath(p)) await this.app.vault.create(p, '---\ntype: dm-briefings\nbanner: "[[Council Banner.jpg]]"\ntags:\n  - private\n  - dm\ncssclasses:\n  - dashboard\n---\n# Briefings\n\n```althas-briefings\n```\n'); this.c.open(p);
  }
  install() { this.plugin.registerMarkdownCodeBlockProcessor('althas-briefings', (s, el, ctx) => this.block(s, el, ctx)); this.plugin.addCommand({ id: 'dm-briefings', name: "DM: the players' briefings", checkCallback: (chk) => { const ok = this.plugin.sync.isDm(); if (!chk && ok) this.page().catch(console.error); return ok; } }); }
}

// ===================== Althas tidy: what is new, quick note, slim sidebar =====================
const QUICK = [ // [kind, icon, label, heading in the live note, what to type first, private]
  ['happened', 'scroll-text', 'Happened', 'What happened', ''], ['people', 'user', 'Person', 'People', '@'], ['places', 'map-pin', 'Place', 'Places', '#'], ['leads', 'compass', 'Lead', 'Leads & quests', '!'], ['loot', 'gem', 'Loot', 'Loot / gold', '$'],
  ['quotes', 'quote', 'Quote', 'Quotes', '"'], ['questions', 'circle-help', 'Question', 'Questions for next time', '?'], ['rumors', 'message-circle-question', 'Rumor', 'Rumors & secrets (private)', '~'], ['favours', 'handshake', 'Favour', 'Favours (private)', '='], ['own', 'lock', 'Just for me', 'Just for me', '~'],
];
const quickKinds = (c) => { const t = c.trader(); return QUICK.filter((q) => (t ? q[0] !== 'own' : !/^(rumors|favours)$/.test(q[0]))); };
const addUnder = (text, re, head, line) => { const L = text.split('\n'); let i = L.findIndex((l) => /^#{2,3}\s/.test(l) && re.test(l)); if (i < 0) return text.replace(/\s*$/, '\n\n') + `## ${head}\n- ${line}\n`; let j = L.findIndex((l, k) => k > i && /^#{1,3}\s/.test(l)); if (j < 0) j = L.length; while (j > i + 1 && /^\s*(?:-\s*)?$/.test(L[j - 1])) L.splice(--j, 1); L.splice(j, 0, '- ' + line, ''); return L.join('\n'); };

class Tidy {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; this.typed = {}; this.mineUntil = 0; this.wait = {}; }
  get s() { return this.plugin.settings; }
  mine(sec) { this.mineUntil = Math.max(this.mineUntil, Date.now() + sec * 1000); }

  // ---------- what the others changed: ```althas-news ----------
  // Only the text people write counts: properties, saved data and self-writing pages are left out.
  async print(f) { const t = (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/```althas-[\w-]*data[\s\S]*?```/g, '').replace(/\s+/g, ' ').trim(); return hash(t); }
  watched(f) { const r = this.c.sharedRoot(); if (r === null || !f || f.extension !== 'md' || !f.path.startsWith(r + '/') || /99 System\/|_to_delete/.test(f.path)) return false; const fm = this.c.fm(f) || {}; return !fm.chronicle && !this.c.isTemplate(f); }
  async scan() {
    if (this.c.sharedRoot() === null) return; const N = this.s.news || (this.s.news = {}), S = this.s.seen, now = {}; let ch = !S;
    for (const f of this.c.files()) if (this.watched(f)) { const p = (now[f.path] = await this.print(f)); if (S && S[f.path] !== p) { ch = true; if (!N[f.path]) N[f.path] = { at: f.stat.mtime || Date.now(), add: S[f.path] === undefined }; } }
    for (const p in N) if (!now[p]) { delete N[p]; ch = true; } this.s.seen = now; this.ready = true; if (ch) await this.save();
  }
  async save() { await this.plugin.saveSettings(); (this.views || []).forEach((v) => v()); }
  changed(f, add) {
    if (!this.ready || !(f && f.extension === 'md')) return; const at = Date.now(), own = () => at < this.mineUntil || at - (this.typed[f.path] || 0) < 90000; clearTimeout(this.wait[f.path]);
    this.wait[f.path] = setTimeout(async () => { delete this.wait[f.path]; if (!this.app.vault.getAbstractFileByPath(f.path) || !this.watched(f)) return; const p = await this.print(f), had = this.s.seen[f.path]; if (had === p) return; this.s.seen[f.path] = p; const a = this.app.workspace.getActiveFile(); if (!own() && !(a && a.path === f.path)) this.s.news[f.path] = { at, add: add || had === undefined }; await this.save(); }, 4000);
  }
  async read(paths) { const N = this.s.news || {}; let ch = false; for (const p of paths) if (N[p]) { delete N[p]; ch = true; } if (ch) await this.save(); }
  newsBlock(source, el, ctx) {
    const box = h('div', 'all-news', el); let open = false, sig = '';
    const ago = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 60 ? 'just now' : m < 1440 ? Math.round(m / 60) + ' h ago' : m < 2880 ? 'yesterday' : Math.round(m / 1440) + ' days ago'; };
    const draw = () => {
      const N = this.s.news || {}, L = Object.keys(N).map((p) => ({ f: this.app.vault.getAbstractFileByPath(p), at: N[p].at, add: N[p].add })).filter((x) => x.f).sort((a, b) => b.at - a.at), s = JSON.stringify([L.map((x) => [x.f.path, x.at]), open]); if (s === sig) return; sig = s; box.innerHTML = ''; box.style.display = L.length ? '' : 'none'; if (!L.length) return;
      const hd = h('div', 'all-news-h', box); setIco(hd, 'bell'); h('b', '', hd, L.length === 1 ? '1 page is new for you' : `${L.length} pages are new for you`); const ok = h('button', 'alm-quiet', hd, '@check Seen'); ok.onclick = () => this.read(L.map((x) => x.f.path)).catch(console.error);
      const g = h('div', 'all-news-l', box); L.slice(0, open ? 99 : 5).forEach((x) => { const t = (TYPE_INFO[(this.c.fm(x.f) || {}).type] || {}).icon || 'scroll-text'; const b = h('button', 'all-chip', g); setIco(b, t); h('span', '', b, x.f.basename); h('small', '', b, (x.add ? 'new · ' : '') + ago(x.at)); b.onclick = (e) => this.f.go(x.f, e); }); if (L.length > 5) { const m = h('button', 'alm-quiet', g, open ? 'Less' : `+ ${L.length - 5} more`); m.onclick = () => { open = !open; draw(); }; }
    };
    this.views = this.views || new Set(); this.views.add(draw); const ch = new obsidian.MarkdownRenderChild(el); if (ch.register) ch.register(() => this.views.delete(draw)); ctx.addChild(ch); draw();
  }

  // ---------- quick note ----------
  // names of existing notes become links; "Name – what about them" links a new name
  link(text, kind) {
    let t = text.replace(/\s+/g, ' ').trim(); if (/\[\[/.test(t) || kind === 'quotes') return t; const L = ['npc', 'pc', 'location', 'quest', 'nation'].flatMap((k) => this.f.sharedOf(k)).sort((a, b) => b.basename.length - a.basename.length);
    for (const f of L) { const i = t.toLowerCase().indexOf(f.basename.toLowerCase()), e = i + f.basename.length; if (i < 0 || /[\p{L}\d]/u.test(t[i - 1] || ' ') || /[\p{L}\d]/u.test(t[e] || ' ')) continue; t = `${t.slice(0, i)}[[${f.basename}]]${t.slice(e)}`; break; }
    if (!/\[\[/.test(t) && ['people', 'places'].includes(kind)) { const m = t.match(/^(.{2,40}?)(\s+[–—-]\s+|\s*[:,]\s+)(.*)$/), n = m ? m[1] : t.split(' ').length <= 4 ? t : null; if (n) t = `[[${safeName(n)}]]${m ? m[2] + m[3] : ''}`; }
    return t;
  }
  async addQuick(kind, text) {
    const K = QUICK.find((q) => q[0] === kind) || QUICK[0], f = await this.c.liveNote(); if (!f) return null; let t = this.link(text, K[0]); if (K[0] === 'quotes' && !/^["“„]/.test(t)) t = `"${t.replace(/"$/, '')}"`;
    const re = { happened: /happened|passiert/i, people: /people/i, places: /place/i, leads: /lead/i, loot: /loot/i, quotes: /quote/i, questions: /question/i, rumors: /rumou?r/i, favours: /favou?r/i, own: /just for me/i }[K[0]]; await this.app.vault.process(f, (s) => addUnder(s, re, K[3], t)); return f;
  }
  quick() { new QuickModal(this).open(); }

  // ---------- slim sidebar ----------
  ribbon() {
    const on = this.s.tidy !== false && !this.showAll; document.body.classList.toggle('alt-tidy', on);
    const own = this.rib, R = own && own.parentElement; if (!R) return; // our own icon tells us where the bar is
    const all = Array.from(R.children), name = (a) => a.getAttribute('aria-label') || a.getAttribute('data-tooltip') || '';
    const keep = all.filter((a) => /^Althas: (start live|quick note|create|show everything)|homepage/i.test(name(a)));
    for (const a of all) a.classList.toggle('alt-hide', on && keep.length > 0 && !keep.includes(a));
  }
  install() {
    const p = this.plugin; this.views = new Set(); p.registerMarkdownCodeBlockProcessor('althas-news', (s, el, ctx) => this.newsBlock(s, el, ctx));
    p.registerEvent(this.app.workspace.on('editor-change', (e, info) => { const f = info && info.file; if (f) this.typed[f.path] = Date.now(); }));
    p.registerEvent(this.app.workspace.on('file-open', (f) => { if (f) this.read([f.path]).catch(console.error); }));
    p.registerEvent(this.app.vault.on('modify', (f) => this.changed(f, false)));
    p.addCommand({ id: 'quick-note', name: 'Quick note (goes into the live notes)', hotkeys: [{ modifiers: ['Mod', 'Shift'], key: 'l' }], callback: () => this.quick() });
    this.rib = p.addRibbonIcon('pencil-line', 'Althas: quick note', () => this.quick()); p.addRibbonIcon('ellipsis', 'Althas: show everything / tidy up', () => { this.showAll = !this.showAll; this.ribbon(); });
    this.app.workspace.onLayoutReady(() => { p.registerEvent(this.app.vault.on('create', (f) => this.changed(f, true))); const first = () => (this.c.settled() ? this.scan().catch(console.error) : setTimeout(first, 5000)); setTimeout(first, 20000); this.ribbon(); setTimeout(() => this.ribbon(), 2500); });
    p.registerInterval(window.setInterval(() => this.ribbon(), 15000)); p.register(() => { document.body.classList.remove('alt-tidy'); document.querySelectorAll('.alt-hide').forEach((a) => a.classList.remove('alt-hide')); });
  }
}
class QuickModal extends Modal {
  constructor(t) { super(t.app); this.t = t; }
  onOpen() {
    const c = this.contentEl; c.addClass('alf-sell'); c.addClass('all-quick'); let kind = 'happened', hand = false; const inp = h('input', '', c); inp.type = 'text'; inp.placeholder = 'What just happened?'; const g = h('div', 'all-quick-k', c), B = {};
    const pick = (k) => { kind = k; for (const x in B) B[x].classList.toggle('is-active', x === k); };
    const QK = quickKinds(this.t.c);
    for (const [k, ic, l, , ch] of QK) { const b = (B[k] = h('button', '', g, `@${ic} ${l}`)); b.title = ch ? `or start the line with ${ch}` : ''; b.tabIndex = -1; b.onmousedown = (e) => e.preventDefault(); b.onclick = () => { hand = true; pick(k); inp.focus(); }; } pick(kind);
    inp.oninput = () => { if (hand) return; const q = QK.find((x) => x[4] && inp.value.startsWith(x[4])); pick(q ? q[0] : /\?\s*$/.test(inp.value) ? 'questions' : 'happened'); };
    h('div', 'alm-hint', c, 'Enter saves · Shift+Enter saves and keeps writing · Tab changes the kind');
    const save = async (stay) => { let v = inp.value.trim(); const q = QK.find((x) => x[0] === kind); if (q[4] && q[4] !== '"' && v.startsWith(q[4])) v = v.slice(1).trim(); if (!v) return; inp.value = ''; try { const f = await this.t.addQuick(kind, v); if (!f) { inp.value = v; return; } if (stay) { new Notice('Noted.'); hand = false; pick('happened'); } else { this.close(); new Notice(`Noted in ${f.basename}`); } } catch (e) { console.error(e); inp.value = v; new Notice('Could not save the note'); } };
    inp.onkeydown = (e) => { if (e.isComposing) return; if (e.key === 'Enter') { e.preventDefault(); save(e.shiftKey); } else if (e.key === 'Tab') { e.preventDefault(); hand = true; const i = QK.findIndex((x) => x[0] === kind); pick(QK[(i + (e.shiftKey ? QK.length - 1 : 1)) % QK.length][0]); } }; setTimeout(() => inp.focus(), 30);
  }
  onClose() { this.contentEl.empty(); }
}

// ===================== Althas sync: the shared folder, live, for the whole party =====================
// Text is a CRDT (Yjs), pictures are stored by content. Everything is encrypted here, the storage never sees a word. Only the shared folder is touched.
const { Y: Yjs, diff: fastDiff } = AlthasLib;
const SYNC_MAX = 25 * 1024 * 1024, SYNC_PART = 1000 * 1024, SYNC_SNAP = 80;
const SYNC_COLORS = ['#cba6f7', '#89b4fa', '#a6e3a1', '#fab387', '#f38ba8', '#94e2d5'];
const syncKeyOf = (p) => p.normalize('NFC').toLowerCase();
const syncB64 = (u) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const syncUnb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const syncHex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const syncText = (d) => d.getText('t');
const syncState = (d) => Yjs.encodeStateAsUpdate(d);
const syncWait = (ms) => new Promise((r) => setTimeout(r, ms));
const syncPack = (head, body) => { const h = new TextEncoder().encode(JSON.stringify(head)), b = body || new Uint8Array(0), o = new Uint8Array(4 + h.length + b.length); new DataView(o.buffer).setUint32(0, h.length); o.set(h, 4); o.set(b, 4 + h.length); return o; };
const syncUnpack = (buf) => { const u = new Uint8Array(buf), n = new DataView(buf).getUint32(0); return { h: JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))), body: u.slice(4 + n) }; };
// "https://host#key", and "https://host#key~me" for another computer of the same person
function parseInvite(s) {
  const m = /(https?:\/\/[^\s#]+?)\/?#([A-Za-z0-9_-]{43})(?:~([A-Za-z0-9_-]+))?(?![A-Za-z0-9_~-])/.exec(String(s || '')); if (!m) return null; const o = { host: m[1], secret: m[2] };
  if (m[3]) { try { const [k, n, f] = JSON.parse(new TextDecoder().decode(syncUnb64(m[3]))); if (!/^[A-Za-z0-9_-]{43}$/.test(k) || !n) return null; o.dev = { k, n: String(n), f: safeName(f || n) }; } catch (e) { return null; } } return o;
}
// A property and a stored entry (map, board, bets) only make sense as a whole. If two people change the same one in the same moment, letters
// would mix ("2026" and "2026" become "22002266"). So these lines are swapped as a whole; then one of the two lines is left over, see syncTidy.
function syncLines(now, next) {
  const cut = (t) => t.match(/[^\n]*\n|[^\n]+$/g) || [], A = cut(now), B = cut(next), ids = new Map(), code = (l) => { let k = ids.get(l); if (!k) { k = ids.size + 1; if (k >= 0xd800) k += 0x800; ids.set(l, k); } return k; };
  const enc = (L) => { let o = ''; for (const l of L) { const k = code(l); if (k > 0xfffe) return null; o += String.fromCharCode(k); } return o; }, a = enc(A), b = enc(B); if (a === null || b === null) return null;
  const top = (L) => { if (L[0] !== '---\n') return 0; const e = L.findIndex((l, i) => i && /^---\s*$/.test(l)); return e < 0 ? 0 : e; }, ta = top(A), tb = top(B), whole = (l, i, t) => l.endsWith('\n') && ((i > 0 && i < t) || /^\s*\{"/.test(l));
  const out = [], put = (d, i, dw, iw) => { if (d === i) { if (d) out.push([0, d]); } else if (dw || iw) { if (d) out.push([-1, d]); if (i) out.push([1, i]); } else out.push(...fastDiff(d, i)); };
  const D = fastDiff(a, b); let i = 0, j = 0;
  for (let k = 0; k < D.length; k++) {
    const n = D[k][1].length; if (D[k][0] === 0) { out.push([0, A.slice(i, i + n).join('')]); i += n; j += n; continue; }
    let x = 0, y = 0; while (k < D.length && D[k][0] !== 0) { if (D[k][0] === -1) x += D[k][1].length; else y += D[k][1].length; k++; } k--;
    const o = A.slice(i, i + x), w = B.slice(j, j + y), ow = o.map((l, q) => whole(l, i + q, ta)), ww = w.map((l, q) => whole(l, j + q, tb));
    if (x === y && (ow.some(Boolean) || ww.some(Boolean))) o.forEach((l, q) => put(l, w[q], ow[q], ww[q])); else put(o.join(''), w.join(''), ow.some(Boolean), ww.some(Boolean)); i += x; j += y;
  }
  return out;
}
// Takes away what is left over when two people changed the same line at once. It only ever deletes, and everybody's computer picks the same line,
// so it does no harm when several do it together. Lists keep the names of both.
function syncTidy(doc) {
  const t = syncText(doc), text = t.toString(), cut = [], end = text.startsWith('---\n') ? text.indexOf('\n---', 3) : -1;
  if (end > 0) {
    const K = new Map(); let cur = null, at = 4; for (const l of text.slice(4, end + 1).match(/[^\n]*\n/g) || []) { const m = l.match(/^([^\s#'"-][^:]*):(?:\s|$)/), L = { a: at, b: at + l.length, s: l.trim() }; at = L.b; if (m) { cur = { a: L.a, b: L.b, key: L, items: [] }; if (!K.has(m[1])) K.set(m[1], []); K.get(m[1]).push(cur); } else if (cur) { cur.b = L.b; cur.items.push(L); } }
    for (const all of K.values()) {
      const lists = all.filter((x) => x.items.length && x.items.every((l) => l.s.startsWith('- '))), keep = lists[0] || all[all.length - 1], seen = new Set();
      if (all.length > 1) { let e = keep.b; for (const x of all) { if (x === keep) continue; if (lists.includes(x) && x.a === e) { cut.push([x.key.a, x.key.b]); keep.items.push(...x.items); e = x.b; } else cut.push([x.a, x.b]); } }
      if (lists.length) for (const l of keep.items) { if (seen.has(l.s)) cut.push([l.a, l.b]); seen.add(l.s); }
    }
  }
  const re = /^([ \t>]*(?:[-*+]|\d+[.)]) \[)([xX /-]{2,4})\]/gm; let m; while ((m = re.exec(text))) cut.push([m.index + m[1].length + 1, m.index + m[1].length + m[2].length]);
  if (!cut.length) return false; cut.sort((x, y) => y[0] - x[0]); doc.transact(() => { for (const [a, b] of cut) t.delete(a, b - a); }, 'tidy'); return true;
}
// Turns the text into `next` with the smallest possible edits
function syncApplyDiff(doc, next, origin) {
  const t = syncText(doc), now = t.toString(); if (now === next) return false; const D = (origin === 'x' && (now.startsWith('---\n') || next.startsWith('---\n') || now.includes('\n{"')) && syncLines(now, next)) || fastDiff(now, next);
  doc.transact(() => { let i = 0; for (const [op, s] of D) { if (op === 0) i += s.length; else if (op === -1) t.delete(i, s.length); else { t.insert(i, s); i += s.length; } } }, origin); return true;
}

// Repeats on `doc` what was typed between `before` and `after`, even if the text there has moved on
function syncCarry(doc, before, after, origin) {
  const t = syncText(doc), move = fastDiff(before, t.toString()), at = (p) => { let a = 0, b = 0; for (const [op, s] of move) { if (op === 1) { b += s.length; continue; } if (p <= a + s.length) return op === 0 ? b + p - a : b; a += s.length; if (op === 0) b += s.length; } return b; };
  const todo = []; let i = 0; for (const [op, s] of fastDiff(before, after)) { if (op === 1) todo.push([at(i), 0, s]); else { if (op === -1) todo.push([at(i), at(i + s.length) - at(i), '']); i += s.length; } } if (!todo.length) return false;
  doc.transact(() => { for (const [p, del, ins] of todo.reverse()) { if (del > 0) t.delete(p, del); if (ins) t.insert(p, ins); } }, origin); return true;
}

class SyncCrypto {
  static async make(secret) {
    const c = new SyncCrypto(), te = new TextEncoder(), raw = await crypto.subtle.importKey('raw', syncUnb64(secret), 'HKDF', false, ['deriveBits', 'deriveKey']);
    const p = (info) => ({ name: 'HKDF', hash: 'SHA-256', salt: te.encode('althas-sync'), info: te.encode(info) });
    c.token = syncHex(await crypto.subtle.deriveBits(p('auth'), raw, 256)); c.salt = syncHex(await crypto.subtle.deriveBits(p('names'), raw, 256));
    c.key = await crypto.subtle.deriveKey(p('notes'), raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); return c;
  }
  async seal(data, tag) { const iv = crypto.getRandomValues(new Uint8Array(12)), e = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(tag) }, this.key, data)), o = new Uint8Array(12 + e.length); o.set(iv); o.set(e, 12); return o; }
  async open(data, tag) { return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.subarray(0, 12), additionalData: new TextEncoder().encode(tag) }, this.key, data.subarray(12))); }
  async name(hash) { return syncHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(this.salt + hash))); }
}

// small memory on this computer, so nothing is lost offline
class SyncStore {
  static open(name) { return new Promise((ok, no) => { const r = indexedDB.open(name, 1); r.onupgradeneeded = () => { r.result.createObjectStore('docs', { keyPath: 'id' }); r.result.createObjectStore('kv'); }; r.onsuccess = () => { const s = new SyncStore(); s.db = r.result; ok(s); }; r.onerror = () => no(r.error); }); }
  all() { return new Promise((ok, no) => { const t = this.db.transaction(['docs', 'kv']), d = t.objectStore('docs').getAll(), k = t.objectStore('kv').get('state'); t.oncomplete = () => ok({ docs: d.result, state: k.result || {} }); t.onerror = () => no(t.error); }); }
  save(docs, state) { return new Promise((ok, no) => { const t = this.db.transaction(['docs', 'kv'], 'readwrite'); for (const d of docs) t.objectStore('docs').put(d); t.objectStore('kv').put(state, 'state'); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); }
  close() { this.db.close(); }
}

class Sync {
  constructor(plugin, boss, cfg) { this.boss = boss || null; this.own0 = cfg || null; this.guests = new Map(); this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.status = 'off'; this.people = new Map(); this.big = []; this.loaded = new WeakMap(); this.own = new Map(); this.born = new WeakMap(); this.held = new WeakSet(); this.watchers = new Set(); }
  config() { if (this.boss) return this.own0; try { return this.app.loadLocalStorage('althas-sync') || null; } catch (e) { return null; } } // kept outside the vault, so the key never ends up in a backup or on GitHub
  setConfig(v) { if (this.boss) { const c = this.boss.config(); if (c) c.rooms = (c.rooms || []).map((x) => (x.id === v.id ? v : x)); return this.boss.setConfig(c); } this.app.saveLocalStorage('althas-sync', v); return this.remember(v); }
  // Obsidian writes its local storage late, a crash right after joining would forget the invite. So it is also kept here.
  async remember(v) { try { const s = await SyncStore.open('althas-sync-' + (this.app.appId || 'vault')); if (v !== undefined) await s.save([], v || {}); const o = (await s.all()).state; s.close(); return o.secret ? o : null; } catch (e) { return null; } }
  all() { return [this, ...this.guests.values()]; }
  get theirs() { return !!this.boss && !this.own0.mine; } // a player's private folder in the DM's vault
  at(path) { const id = this.boss && this.own0.id; return id ? path + (path.includes('?') ? '&' : '?') + 'room=' + id : path; }
  say(status, detail) { this.status = status; this.detail = detail || ''; (this.boss || this).watchers.forEach((w) => w()); }
  inside(p) { return p.startsWith(this.root + '/') && !/(^|\/)(_to_delete|\.[^/]*)(\/|$)/.test(p.slice(this.root.length + 1)); }
  // A private folder has another name in the DM's vault, so its paths travel as "~/...".
  wire(p) { return this.boss ? '~' + p.slice(this.root.length) : p; }
  pathOf(v) { const p = v.get('p'); return this.boss ? (/^~\/(?!.*(^|\/)\.\.?(\/|$))/.test(p) ? this.root + p.slice(1) : '') : p; }
  file(p) { const f = this.app.vault.getAbstractFileByPath(p); return f instanceof TFile ? f : null; }
  get online() { return this.status === 'live'; }

  // ---------- start and stop ----------
  relayInTheWay(root) {
    const r = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins['system3-relay']; if (!r) return false;
    const list = []; try { const s = r.sharedFolders; if (s) (s.items ? s.items() : Array.from(s._set || s)).forEach((x) => list.push(x.path)); } catch (e) { /* other version */ }
    return this.app.vault.adapter.read(this.app.vault.configDir + '/plugins/system3-relay/data.json').then((t) => { for (const x of JSON.parse(t).sharedFolders || []) list.push(x.path); }).catch(() => {}).then(() => list.some((p) => p && (p === root || root.startsWith(p + '/') || p.startsWith(root + '/'))));
  }
  async start() {
    const cfg = this.config(); if (!cfg || this.on) return; this.on = true; this.root = cfg.folder || this.c.sharedRoot() || 'Shared'; this.gen = (this.gen || 0) + 1;
    try {
      if (await this.relayInTheWay(this.root)) { this.on = false; this.say('stopped', 'Relay is still syncing this folder. Two syncs on one folder would double your text, so switch Relay off first.'); return; }
      if (this.boss && cfg.mine && !this.app.vault.getAbstractFileByPath(this.root)) { this.on = false; this.say('stopped', 'The folder ' + this.root + ' is not there any more. Share your private folder again.'); return; }
      this.crypto = await SyncCrypto.make(cfg.secret); this.host = (this.boss || this).host = this.boss ? this.boss.host : cfg.host;
      const id = (await this.crypto.name('store')).slice(0, 16); this.store = await SyncStore.open('althas-sync-' + (this.app.appId || 'vault') + '-' + id + '-' + syncKeyOf(this.root));
      const { docs, state } = await this.store.all();
      this.seq = state.seq || 0; this.known = state.known || {}; this.hashes = state.hashes || {}; this.recs = new Map(); this.touched = new Set(); this.sentN = 0;
      for (const d of docs) this.rec(d.id, d);
      this.meta = this.rec('meta'); this.files = this.meta.doc.getMap('files'); this.reindex();
      this.files.observeDeep((ev, tr) => { this.reindex(); if (tr.origin === 'remote') this.later('reconcile', 250, () => this.job(() => this.reconcile())); });
      if (!this.boss) { this.desk = this.meta.doc.getMap('desk'); this.desk.observe(() => this.later('desk', 200, () => this.deskWork().catch((e) => console.error('Althas sync', e)))); } else this.eachView((v) => { this.loaded.set(v.editor.cm, v.file); this.born.set(v.editor.cm, v.editor.cm.state.doc.toString()); });
      if (!this.app.vault.getAbstractFileByPath(this.root)) await this.app.vault.createFolder(this.root).catch(() => {});
      this.first = !Object.keys(this.known).length; this.say('connecting');
      await this.job(() => this.scanLocal()); this.connect(); if (!this.boss) for (const x of cfg.rooms || []) this.openRoom(x);
    } catch (e) { console.error('Althas sync', e); this.on = false; this.say('stopped', String(e.message || e)); }
  }
  async stop() {
    for (const g of this.guests.values()) await g.stop(); this.guests.clear();
    if (!this.on) return; this.on = false; this.gen++; for (const k of Object.keys(this.timers || {})) clearTimeout(this.timers[k]); this.timers = {}; clearInterval(this.beat);
    for (const r of this.recs.values()) this.flush(r); await (this.out || Promise.resolve()).catch(() => {}); await this.queue; await this.save(); if (this.ws) { this.ws.onclose = null; this.ws.close(); this.ws = null; } this.store.close(); this.people.clear(); this.say('off');
  }
  later(k, ms, fn) { this.timers = this.timers || {}; clearTimeout(this.timers[k]); this.timers[k] = setTimeout(() => { delete this.timers[k]; if (this.on) fn(); }, ms); }
  job(fn) { const g = this.gen; this.queue = (this.queue || Promise.resolve()).then(() => (this.on && g === this.gen ? fn() : null)).catch((e) => { console.warn('Althas sync, trying again', e); this.later('reconcile', 3000, () => this.job(() => this.reconcile())); }); return this.queue; } // one thing at a time

  // ---------- documents ----------
  rec(id, saved) {
    let r = this.recs.get(id); if (r) return r;
    const doc = new Yjs.Doc(); r = { id, doc, base: null, dirty: false, n: 0, got: false, pend: [], ring: [] }; this.recs.set(id, r);
    if (saved) { Yjs.applyUpdate(doc, saved.state, 'remote'); r.base = saved.base || null; r.dirty = !!saved.dirty; r.n = saved.n || 0; r.got = true; }
    doc.on('update', (u, origin) => {
      r.got = true; this.touch(r); if (origin !== 'remote') { r.dirty = true; r.pend.push(u); this.later('flush' + id, 350, () => this.flush(r)); }
      if (id !== 'meta') this.changed(r, origin);
    });
    return r;
  }
  touch(r) { this.touched.add(r.id); this.later('save', 1000, () => this.save()); }
  async save() {
    if (!this.store || !this.touched) return; const ids = [...this.touched]; this.touched.clear();
    const docs = ids.map((i) => this.recs.get(i)).filter(Boolean).map((r) => ({ id: r.id, state: syncState(r.doc), base: r.base, dirty: r.dirty, n: r.n }));
    try { await this.store.save(docs, { seq: this.seq, known: { ...this.known }, hashes: { ...this.hashes } }); } catch (e) { ids.forEach((i) => this.touched.add(i)); if (this.on) console.error('Althas sync', e); }
  }
  reindex() {
    const map = new Map(), twins = []; this.files.forEach((v, id) => { if (v.get('d')) return; const k = syncKeyOf(this.pathOf(v)), o = map.get(k); if (!o) map.set(k, id); else { twins.push(o < id ? id : o); map.set(k, o < id ? o : id); } }); this.index = map; this.twins = twins;
  }
  idOf(p) { return this.index.get(syncKeyOf(p)); }
  // A rename by someone else may not have reached this disk yet: what lies here goes by the name it has here.
  idAt(p) { for (const id in this.known) if (this.known[id] === p) { const v = this.files.get(id); if (v && !v.get('d')) return id; } const id = this.idOf(p); return id && (!this.known[id] || this.known[id] === p || !this.file(this.known[id])) ? id : undefined; }
  disk(id) { const k = this.known[id]; return k && this.file(k) ? k : this.pathOf(this.files.get(id)); }

  // ---------- connection ----------
  connect() {
    if (!this.on) return; const gen = this.gen, ws = new WebSocket(this.host.replace(/^http/, 'ws') + this.at('/ws'), ['althas', this.crypto.token].concat((this.config() || {}).claim ? ['claim'].concat(this.boss ? [this.boss.crypto.token] : []) : [])); ws.binaryType = 'arraybuffer'; this.ws = ws; this.ready = false; let chain = Promise.resolve();
    const alive = () => this.ws === ws && gen === this.gen;
    ws.onopen = () => { this.heard = Date.now(); ws.send(syncPack({ t: 'hello', since: this.seq })); };
    ws.onmessage = (e) => { this.heard = Date.now(); chain = chain.then(() => (alive() ? this.receive(e.data) : null)).catch((x) => console.error('Althas sync', x)); };
    ws.onclose = (e) => {
      if (!alive()) return; this.ws = null; this.ready = false; this.people.clear(); clearInterval(this.beat); this.showCursors();
      if (e.code === 4401) { this.say('stopped', 'The key does not fit. Ask for a new invite.'); return; }
      this.tries = Math.min((this.tries || 0) + 1, 6); this.say('offline'); this.later('connect', 500 * 2 ** this.tries * (0.7 + Math.random() * 0.6), () => this.connect());
    };
    clearInterval(this.beat); this.beat = setInterval(() => { if (!alive()) return; if (Date.now() - this.heard > 70000) { ws.close(); if (ws.onclose) { const f = ws.onclose; ws.onclose = null; f({ code: 1006 }); } return; } if (Date.now() - this.heard > 25000 && ws.readyState === 1) ws.send(syncPack({ t: 'ping' })); this.prune(); }, 10000);
  }
  async receive(buf) {
    const { h, body } = syncUnpack(buf);
    if (h.t === 'u') {
      const r = this.rec(h.doc), data = await this.crypto.open(body, h.doc); await this.calm(r);
      Yjs.applyUpdate(r.doc, data, 'remote'); r.got = true; r.n++; if (r.id !== 'meta') { r.odd = true; if (this.status === 'live') this.straighten(400); } if (h.seq > this.seq) this.seq = h.seq; this.touch(r);
    } else if (h.t === 'ack') {
      if (h.seq > this.seq) this.seq = h.seq; const s = this.inflight.get(h.n); this.inflight.delete(h.n); if (!s) return; const r = s.r; r.n++;
      if (r.last === h.n && !r.pend.length) { r.dirty = false; this.touch(r); } if (r.n >= SYNC_SNAP) this.snapshot(r);
    } else if (h.t === 'reset') { this.seq = 0; for (const r of this.recs.values()) r.dirty = true; }
    else if (h.t === 'ready') {
      this.ready = true; this.tries = 0; this.inflight = new Map(); const c = this.config(); if (c && c.claim) { delete c.claim; this.setConfig(c); }
      this.say('busy'); await this.job(() => this.reconcile(true)); for (const r of this.recs.values()) if (r.dirty) this.push(r, syncState(r.doc));
      await this.out; if (this.ready) this.say('live'); this.straighten(1500); this.sendHere(true); this.later('backup', 5000, () => this.backup()); this.later('tidy', 90000, () => this.tidyUp().catch((x) => console.warn('Althas sync', x))); if (this.boss) this.boss.announce(this); else this.later('desk', 300, () => this.deskWork().catch((e) => console.error('Althas sync', e)));
    } else if (h.t === 'here') { const p = JSON.parse(new TextDecoder().decode(await this.crypto.open(body, 'here'))), fresh = !this.people.has(p.id); if (p.bye) this.people.delete(p.id); else this.people.set(p.id, { ...p, at: Date.now() }); if (fresh && !p.bye) this.sendHere(true); if (!this.boss && this.isMe(p)) this.later('twin', 1500, () => this.twin()); this.showCursors(); this.watchers.forEach((w) => w()); }
    else if (h.t === 'error') console.error('Althas sync: storage says', h.text);
  }
  // only while connected: in the middle of catching up, the notes are not complete yet
  straighten(ms) { this.later('odd', ms, () => { if (!this.ready || this.status !== 'live') return; for (const r of this.recs.values()) if (r.odd) { r.odd = false; try { syncTidy(r.doc); } catch (e) { console.error('Althas sync', e); } } }); }
  flush(r) { if (!r.pend.length) return; if (!this.ready) return; const u = r.pend.length === 1 ? r.pend[0] : Yjs.mergeUpdates(r.pend); r.pend = []; this.push(r, u); }
  push(r, u) {
    r.pend = r.pend.filter(() => false); const n = ++this.sentN; r.last = n; const ws = this.ws; this.inflight.set(n, { r });
    this.out = (this.out || Promise.resolve()).then(async () => { const d = await this.crypto.seal(u, r.id); if (this.ws === ws && ws && ws.readyState === 1) ws.send(syncPack({ t: 'u', doc: r.id, n }, d)); }).catch((e) => console.error('Althas sync', e)); return this.out;
  }
  snapshot(r) { r.n = 0; const upto = this.seq, u = syncState(r.doc), ws = this.ws; this.out = this.out.then(async () => { const d = await this.crypto.seal(u, r.id); if (this.ws === ws && ws && ws.readyState === 1) ws.send(syncPack({ t: 'snap', doc: r.id, upto }, d)); }).catch(console.error); }
  async web(path, method, body) { const r = await obsidian.requestUrl({ url: this.host + this.at(path), method: method || 'GET', body, contentType: body ? 'application/octet-stream' : undefined, headers: { Authorization: 'Bearer ' + this.crypto.token }, throw: false }); if (r.status !== 200) throw new Error('Storage answered ' + r.status); return r; }

  // ---------- how full the storage is ----------
  async usage() {
    if (!this.ready) throw new Error('Not connected right now.'); const ids = [...this.desk.keys()].filter((k) => /^(room|own):/.test(k)).map((k) => k.split(':')[1]), r = await obsidian.requestUrl({ url: this.host + '/usage?ids=' + ids.join(','), headers: { Authorization: 'Bearer ' + this.crypto.token }, throw: false }); if (r.status === 404) throw new Error('The storage is an older version and cannot tell yet.'); if (r.status !== 200) throw new Error('The storage did not answer.');
    const u = r.json, priv = u.rooms.reduce((a, x) => a + x.size, 0); return { total: u.size + priv, party: u.size, priv, rooms: u.rooms.length, notes: u.notes.b, files: u.files.b, pictures: u.files.n, biggest: Math.max(u.size, ...u.rooms.map((x) => x.size)) };
  }
  // once a day: pictures that were replaced or deleted everywhere
  async tidyUp() {
    if (!this.ready || this.theirs) return; const k = 'althas-tidy-' + (this.boss ? this.own0.id : 'party'), day = new Date().toISOString().slice(0, 10); if (this.app.loadLocalStorage(k) === day) return;
    const use = new Set(); for (const v of this.files.values()) if (!v.get('d') && v.get('h')) use.add(await this.crypto.name(v.get('h'))); let have; try { have = (await this.web('/files')).json; } catch (e) { return; } if (!this.ready || this.status !== 'live') return;
    await this.web('/files', 'POST', new TextEncoder().encode(JSON.stringify(have.filter((n) => !use.has(n)))).buffer); this.app.saveLocalStorage(k, day);
  }

  // ---------- the vault ----------
  async scanLocal() { // what changed on this computer while Obsidian was closed
    for (const id of Object.keys(this.known)) { const v = this.files.get(id); if (!v || v.get('d')) continue; const f = this.file(this.known[id]); if (f && v.get('k') === 't' && this.known[id] === this.pathOf(v)) await this.syncFile(id); }
  }
  createEntry(f, text, hash) {
    const id = syncB64(crypto.getRandomValues(new Uint8Array(12))), v = new Yjs.Map(); this.known[id] = f.path;
    if (text !== null) { const r = this.rec(id); r.doc.transact(() => { r.doc.getMap('m').set('v', 1); if (text) syncText(r.doc).insert(0, text); }, 'local'); this.based(r, syncState(r.doc)); if (this.ready) this.flush(r); }
    this.meta.doc.transact(() => { v.set('p', this.wire(f.path)); v.set('k', text !== null ? 't' : 'b'); if (hash) { v.set('h', hash); v.set('s', f.stat.size); } this.files.set(id, v); }, 'local'); this.touch(this.meta); return id;
  }
  isText(f) { return f.extension === 'md' && f.stat.size < 600 * 1024; }
  async reconcile(starting) {
    if (!this.ready) return; const V = this.app.vault;
    // two people made the same note at the same time: keep both
    for (const id of this.twins.slice()) {
      const v = this.files.get(id), p = this.pathOf(v), w = this.idOf(p), a = this.recs.get(id), b = this.recs.get(w); if (v.get('k') === 't' && !(a && a.got && b && b.got)) { this.later('reconcile', 2000, () => this.job(() => this.reconcile())); continue; }
      const same = v.get('k') === 't' ? !syncText(a.doc).length || syncText(a.doc).toString() === syncText(b.doc).toString() : v.get('h') === this.files.get(w).get('h');
      this.meta.doc.transact(() => { if (same) v.set('d', Date.now()); else v.set('p', this.wire(p.replace(/(\.[^./]*)?$/, ' (' + id.slice(0, 4) + ')$1'))); }, 'local'); if (this.known[id]) delete this.known[id];
    }
    const missing = []; if (starting) for (const id of Object.keys(this.known)) { const v = this.files.get(id); if (v && !v.get('d') && !this.file(this.known[id])) missing.push(id); }
    if (this.theirs) missing.forEach((id) => delete this.known[id]); else if (missing.length && missing.length <= 3) this.meta.doc.transact(() => missing.forEach((id) => { this.files.get(id).set('d', Date.now()); delete this.known[id]; }), 'local');
    else if (missing.length) { new Notice(missing.length + ' shared files were missing on this computer. They are being brought back, nothing was deleted for the others.', 12000); missing.forEach((id) => delete this.known[id]); }
    // gone for everyone: into this vault's own trash
    for (const [id, p] of Object.entries(this.known)) { const v = this.files.get(id); if (!v || !v.get('d')) continue; delete this.known[id]; const f = this.file(p); if (f && !this.idOf(p)) { try { if (v.get('k') === 't') await this.keep(p, await V.read(f), 'deleted'); await V.trash(f, false); } catch (e) { console.error(e); } } }
    const ids = [...this.index.entries()].map((x) => x[1]); let i = 0; const soon = [];
    for (const id of ids) {
      if (!this.on) return; const v = this.files.get(id), p = this.pathOf(v), old = this.known[id]; i++;
      if (!this.inside(p)) continue; // never write anywhere else
      if (this.status !== 'live' && i % 10 === 0) this.say(this.status, i + ' / ' + ids.length);
      if (old && old !== p && this.file(old) && !this.file(p)) { await this.folderFor(p); this.own.set(id, p); await V.rename(this.file(old), p).then(() => { this.known[id] = p; }, (e) => console.warn(e)); this.own.delete(id); this.touch(this.meta); }
      if (v.get('k') === 't') await this.syncFile(id); else soon.push(id);
    }
    // files nobody has yet
    for (const f of V.getFiles()) if (this.inside(f.path)) await this.addFile(f);
    let k = 0; for (const id of soon) { if (!this.on) return; if (++k % 5 === 0 && this.status !== 'live') this.say(this.status, 'pictures ' + k + ' / ' + soon.length); try { await this.syncBinary(id); } catch (e) { console.error('Althas sync', this.pathOf(this.files.get(id)), e); this.later('reconcile', 30000, () => this.job(() => this.reconcile())); } }
  }
  async folderFor(p) { const parts = p.split('/').slice(0, -1); for (let i = 1; i <= parts.length; i++) { const d = parts.slice(0, i).join('/'); if (!this.app.vault.getAbstractFileByPath(d)) await this.app.vault.createFolder(d).catch(() => {}); } }
  async addFile(f) {
    if (this.idAt(f.path) || this.idOf(f.path)) return; if (f.stat.size > SYNC_MAX) { if (!this.big.includes(f.path)) this.big.push(f.path); return; }
    if (this.isText(f)) { const t = await this.app.vault.read(f); if (!this.idAt(f.path) && !this.idOf(f.path) && this.file(f.path)) this.createEntry(f, t); return; }
    const h = await this.upload(f); if (h && !this.idOf(f.path)) { const id = this.createEntry(f, null, h); this.hashes[id] = { h, m: f.stat.mtime }; }
  }
  // Editors showing this note. Obsidian names the next note before its text has arrived, so only editors that finished loading count.
  views(path) { const out = []; this.app.workspace.iterateAllLeaves((l) => { const v = l.view, cm = v && v.editor && v.editor.cm; if (!cm || !v.file || v.file.path !== path || !v.getMode) return; if (v.getMode() !== 'source') { if (this.bound) this.bound.delete(cm); return; } if (this.loaded.get(cm) === v.file) out.push(cm); }); return out; }
  based(r, state, at) { r.base = state; r.baseAt = at || Date.now(); }
  onDisk(r, data) { for (let i = r.ring.length - 1; i >= 0; i--) if (r.ring[i].text === data && Date.now() - r.ring[i].at < 20000) { /* an echo of our own writing, not news */ this.based(r, r.ring[i].state, r.ring[i].at); this.touch(r); return true; } return false; }
  // Taking something back within a few seconds gives a text we have already seen. Written by a button or a checkbox in this app it is
  // still news, only a file that arrives late from outside (or from an editor saving behind) is an echo. So writes in the app are noted.
  watchWrites(p) {
    const V = this.app.vault, W = this.wrote = new Map(), pr = V.process, mo = V.modify, note = (f, t) => { if (f && this.on) W.set(f.path, { t, at: Date.now() }); };
    const editing = (f) => { let e = false; this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (v && v.file === f && v.getMode && v.getMode() === 'source') e = true; }); return e; };
    const np = function (f, fn, o) { return pr.call(V, f, (t) => { const n = fn(t); if (n !== t && !fn._sync) note(f, n); return n; }, o); }, nm = function (f, t, o) { if (!editing(f)) note(f, t); return mo.call(V, f, t, o); };
    V.process = np; V.modify = nm; p.register(() => { if (V.process === np) V.process = pr; if (V.modify === nm) V.modify = mo; });
  }
  isMine(path, data) { const w = this.wrote && this.wrote.get(path); if (!w || w.t !== data) return false; this.wrote.delete(path); return Date.now() - w.at < 20000; }
  // Brings text from this computer in. `base` is what the note looked like when we last touched it, so other people's newer lines survive.
  ingest(r, data) {
    const now = syncText(r.doc).toString(); if (data === now) { this.based(r, syncState(r.doc)); this.touch(r); return; } const own = this.isMine(this.disk(r.id), data); if (!own && this.onDisk(r, data)) return;
    if (!r.base) return data; this.merge(r, data, 'disk', own); return;
  }
  // `base` is always the state whose text is exactly what lies on the disk. New text from there is compared with it, never with a guess.
  // Only when two writes came faster than we could read, the state in between is looked up: the one `data` keeps the most of.
  nearest(r, data, since) {
    let best = null; const cost = (t) => fastDiff(t, data).reduce((n, d) => n + (d[0] === -1 ? d[1].length * 1e6 : d[0] ? d[1].length : 0), 0);
    if (r.base) { const d = new Yjs.Doc(); Yjs.applyUpdate(d, r.base); best = { state: r.base, c: cost(syncText(d).toString()) }; d.destroy(); }
    for (let i = r.ring.length - 1; i >= 0 && r.ring[i].at >= since && !(best && !best.c); i--) { const c = cost(r.ring[i].text); if (!best || c < best.c) best = { state: r.ring[i].state, c }; } return best && best.state;
  }
  merge(r, data, origin, own) {
    const from = new Yjs.Doc(); Yjs.applyUpdate(from, own ? r.base : this.nearest(r, data, Math.max(r.baseAt || Date.now(), Date.now() - 20000))); const news = syncApplyDiff(from, data, 'x'); if (news) { this.mark(r); this.based(r, syncState(from)); this.recall(r, data, r.base); r.ext = Date.now(); Yjs.applyUpdate(r.doc, r.base, origin); this.mark(r); this.touch(r); } from.destroy(); return news;
  }
  // Looks at the file of an open note. True if somebody else (another plugin, another program) wrote to it.
  fromDisk(r) {
    r.look = (r.look || Promise.resolve()).then(async () => { const f = this.file(this.disk(r.id)); if (!f || !this.on) return false; const d = await this.app.vault.read(f); if (d === syncText(r.doc).toString()) { this.based(r, syncState(r.doc)); this.touch(r); return false; } if (this.onDisk(r, d) || !r.base) return false; return this.merge(r, d, 'disk'); }).catch((e) => { console.warn('Althas sync', e); return false; }); return r.look;
  }
  async syncFile(id) {
    const v = this.files.get(id), r = this.recs.get(id), p = v && !v.get('d') && this.disk(id); if (!r || !r.got || !p || !this.inside(p)) return; const V = this.app.vault; let f = this.file(p);
    if (!f) { if (this.known[id] === p && !this.ready) return; await this.folderFor(p); const t = syncText(r.doc).toString(); f = await V.create(p, t).catch(() => null); if (!f) return; this.based(r, syncState(r.doc)); this.known[id] = p; this.recall(r, t, r.base); this.touch(r); return; }
    this.known[id] = p; const vs = this.views(p);
    if (vs.length) { await this.fromDisk(r); vs.forEach((cm) => { if (!this.held.has(cm)) this.bind(cm, r); }); return; }
    const d = await V.read(f); if (d === syncText(r.doc).toString()) { this.mark(r); const b = syncState(r.doc); if (!r.base || b.length !== r.base.length || b.some((x, i) => x !== r.base[i])) { this.based(r, b); this.touch(r); } else r.baseAt = Date.now(); return; }
    let lost = null, state = null, wrote = ''; const put = (data) => { lost = this.ingest(r, data) || null; state = syncState(r.doc); return (wrote = syncText(r.doc).toString()); }; put._sync = true; await V.process(f, put);
    this.based(r, state); this.recall(r, wrote, state); this.touch(r); if (lost && lost.trim()) await this.keep(p, lost, 'before sync');
  }
  async hash(data) { return syncHex(await crypto.subtle.digest('SHA-256', data)); }
  async upload(f) {
    const data = await this.app.vault.readBinary(f), h = await this.hash(data), name = await this.crypto.name(h), parts = Math.max(1, Math.ceil(data.byteLength / SYNC_PART)); if (Number((await this.web('/f/' + name)).text) === parts) return h;
    for (let i = 0; i < parts; i++) { const e = await this.crypto.seal(new Uint8Array(data.slice(i * SYNC_PART, (i + 1) * SYNC_PART)), name + i); await this.web('/f/' + name + '/' + i + '?of=' + parts, 'PUT', e.buffer); } return h;
  }
  async download(h) {
    const name = await this.crypto.name(h), n = Number((await this.web('/f/' + name)).text); if (!n) throw new Error('Picture has not been uploaded yet'); const ps = [];
    for (let i = 0; i < n; i++) ps.push(await this.crypto.open(new Uint8Array((await this.web('/f/' + name + '/' + i)).arrayBuffer), name + i)); const o = new Uint8Array(ps.reduce((a, x) => a + x.length, 0)); let k = 0; for (const x of ps) { o.set(x, k); k += x.length; }
    if (await this.hash(o) !== h) throw new Error('Damaged download'); return o.buffer;
  }
  async syncBinary(id) {
    const v = this.files.get(id); if (!v || v.get('d')) return; const p = this.disk(id), want = v.get('h'), V = this.app.vault, f = this.file(p), last = this.hashes[id];
    const done = (file) => { this.hashes[id] = { h: want, m: file.stat.mtime }; this.known[id] = p; this.touch(this.meta); };
    if (!f) { const d = await this.download(want); await this.folderFor(p); done(await V.createBinary(p, d)); return; }
    if (last && last.h === want && last.m === f.stat.mtime) return; const data = await V.readBinary(f), h = await this.hash(data); if (h === want) { done(f); return; }
    if (last && last.h === want) { const n = await this.upload(f); this.hashes[id] = { h: n, m: f.stat.mtime }; this.meta.doc.transact(() => { v.set('h', n); v.set('s', f.stat.size); }, 'local'); return; } // changed here
    const d = await this.download(want); if (!last || last.h !== h) await this.keep(p, data, 'before sync'); await V.modifyBinary(f, d); done(this.file(p));
  }

  // ---------- open editors ----------
  bind(cm, r) {
    this.bound = this.bound || new WeakMap(); if (this.bound.get(cm) === r && cm.state.doc.toString() === syncText(r.doc).toString()) return;
    if (this.bound.get(cm) !== r) { // the editor's text comes from the disk, plus what was typed in this moment. The disk itself stays `base`.
      const t = cm.state.doc.toString(), now = syncText(r.doc).toString(), born = this.born.get(cm); this.bound.set(cm, r); this.mark(r);
      if (t !== now && t !== born && !r.ring.some((x) => x.text === t)) {
        const old = r.ring.slice().reverse().find((x) => x.text === born);
        const state = old ? old.state : this.nearest(r, t, Date.now() - 20000);
        if (state) { const from = new Yjs.Doc(); Yjs.applyUpdate(from, state); syncApplyDiff(from, t, 'x'); Yjs.applyUpdate(r.doc, syncState(from), cm); from.destroy(); } else if (t.trim()) { console.warn('Althas sync: kept a copy of', this.disk(r.id)); this.keep(this.disk(r.id), t, 'before sync'); }
      }
    }
    this.paint(cm, r);
  }
  paint(cm, r) { const now = cm.state.doc.toString(), want = syncText(r.doc).toString(); this.mark(r); if (now === want) return; const ch = []; let i = 0; for (const [op, s] of fastDiff(now, want)) { if (op === 0) i += s.length; else if (op === -1) { ch.push({ from: i, to: i + s.length }); i += s.length; } else ch.push({ from: i, insert: s }); } cm.dispatch({ changes: ch, annotations: [this.remoteMark.of(true), this.cmState.Transaction.addToHistory.of(false)] }); }
  mark(r) { const text = syncText(r.doc).toString(), l = r.ring[r.ring.length - 1]; if (l && l.text === text) { l.at = Date.now(); return; } this.recall(r, text, syncState(r.doc)); }
  recall(r, text, state) { r.ring.push({ text, state, at: Date.now() }); if (r.ring.length > 120) r.ring.shift(); }
  viewOf(cm) { let hit = null; this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (!hit && v && v.editor && v.editor.cm === cm && v.file && v.getMode) hit = v; }); return hit; }
  whose(cm) { const v = this.viewOf(cm); return v && v.getMode() === 'source' && this.loaded.get(cm) === v.file ? v.file.path : null; }
  typed(cm, loaded) { // called for every change in any editor; `loaded` = Obsidian put in what another plugin wrote to the file
    if (!this.on || !this.index) return; const p = this.whose(cm); if (!p || !this.inside(p)) return; const id = this.idAt(p), r = id && this.recs.get(id); if (!r || !r.got) return; if (loaded && !(this.bound && this.bound.get(cm) === r)) this.born.set(cm, cm.state.doc.toString());
    if (this.held.has(cm)) return;
    if (this.bound && this.bound.get(cm) === r && loaded) {
      const put = cm.state.doc.toString(); this.held.add(cm); // wait a moment until we know what is really in the file
      this.fromDisk(r).then((ext) => {
        this.held.delete(cm); if (!this.on || this.bound.get(cm) !== r) return; const text = cm.state.doc.toString(), late = r.ext && Date.now() - r.ext < 2000;
        if (ext || late) { if (text !== put && syncCarry(r.doc, put, text, cm)) this.mark(r); } else if (syncApplyDiff(r.doc, text, cm)) this.mark(r); // properties edited by hand arrive like this
        this.paint(cm, r);
      }); return;
    }
    if (this.bound && this.bound.get(cm) === r) { if (syncApplyDiff(r.doc, cm.state.doc.toString(), cm)) this.mark(r); } else this.later('bind' + id, 50, () => this.job(() => this.syncFile(id)));
  }
  changed(r, origin) { // the text moved: show it in open editors, write it to the file otherwise
    const v = this.files && this.files.get(r.id); if (!v || v.get('d')) return; const p = this.disk(r.id), vs = this.views(p).filter((cm) => this.bound && this.bound.get(cm) === r);
    for (const cm of vs) if (cm !== origin && !this.held.has(cm)) { try { this.paint(cm, r); } catch (e) { console.error('Althas sync', e); this.later('bind' + r.id, 200, () => this.job(() => this.syncFile(r.id))); } }
    if (!vs.length || origin === 'remote') this.later('file' + r.id, vs.length ? 3000 : 250, () => this.job(() => this.syncFile(r.id)));
  }
  async calm(r) { const v = r.id !== 'meta' && this.files && this.files.get(r.id); if (!v) return; for (let i = 0; i < 40 && this.views(this.disk(r.id)).some((cm) => cm.composing); i++) await syncWait(120); } // do not disturb someone in the middle of an accent

  // ---------- who is here ----------
  sendHere(now) {
    this.later('here', now ? 30 : 500, async () => {
      if (!this.ready) return; const m = { id: this.me, name: this.plugin.settings.userName || 'Someone', color: SYNC_COLORS[[...(this.plugin.settings.userName || this.me)].reduce((a, c) => a + c.charCodeAt(0), 0) % SYNC_COLORS.length] };
      if (!this.boss) Object.assign(m, await this.badge()); const f = this.app.workspace.getActiveFile(); if (f && this.inside(f.path)) { const id = this.idAt(f.path), r = this.recs.get(id), cm = this.views(f.path)[0]; m.doc = id; if (cm && r && this.bound && this.bound.get(cm) === r) { const t = syncText(r.doc), s = cm.state.selection.main, rel = (i) => syncB64(Yjs.encodeRelativePosition(Yjs.createRelativePositionFromTypeIndex(t, Math.min(i, t.length)))); m.a = rel(s.anchor); m.h = rel(s.head); } }
      try { const ws = this.ws, d = await this.crypto.seal(new TextEncoder().encode(JSON.stringify(m)), 'here'); if (ws && ws.readyState === 1) ws.send(syncPack({ t: 'here' }, d)); } catch (e) { /* offline */ }
    });
  }
  prune() { let gone = false; for (const [k, p] of this.people) if (Date.now() - p.at > 100000) { this.people.delete(k); gone = true; } if (gone) { this.showCursors(); this.watchers.forEach((w) => w()); } if (Date.now() - (this.saidHere || 0) > 45000) { this.saidHere = Date.now(); this.sendHere(true); } }
  showCursors() {
    if (!this.setCursors || !this.on) return; this.app.workspace.iterateAllLeaves((l) => {
      const cm = l.view && l.view.editor && l.view.editor.cm, r = cm && this.bound && this.bound.get(cm); if (!r || !l.view.file) return;
      const list = []; for (const p of this.people.values()) if (p.doc === r.id && p.h && this.idAt(l.view.file.path) === r.id) { const at = (x) => { const a = Yjs.createAbsolutePositionFromRelativePosition(Yjs.decodeRelativePosition(syncUnb64(x)), r.doc); return a ? Math.min(a.index, cm.state.doc.length) : null; }; const h = at(p.h), a = at(p.a); if (h !== null && a !== null) list.push({ h, a, name: p.name, color: p.color }); }
      try { cm.dispatch({ effects: this.setCursors.of(list) }); } catch (e) { /* closing */ }
    });
  }
  editorParts() {
    let S, W; try { S = require('@codemirror/state'); W = require('@codemirror/view'); } catch (e) { return null; } const me = this; this.cmState = S; this.remoteMark = S.Annotation.define(); this.setCursors = S.StateEffect.define();
    class Flag extends W.WidgetType { constructor(n, c) { super(); this.n = n; this.c = c; } eq(o) { return o.n === this.n && o.c === this.c; } toDOM() { const s = document.createElement('span'); s.className = 'alx-cursor'; s.style.setProperty('--who', this.c); const l = document.createElement('span'); l.className = 'alx-name'; l.textContent = this.n; s.append(l); return s; } ignoreEvent() { return true; } }
    const field = S.StateField.define({
      create: () => W.Decoration.none,
      update(d, tr) {
        d = d.map(tr.changes);
        for (const e of tr.effects) if (e.is(me.setCursors)) {
          const rs = []; for (const p of e.value) { const a = Math.min(p.a, p.h), b = Math.max(p.a, p.h); if (b > a) rs.push(W.Decoration.mark({ class: 'alx-select', attributes: { style: '--who:' + p.color } }).range(a, b)); rs.push(W.Decoration.widget({ widget: new Flag(p.name, p.color), side: 1 }).range(p.h)); }
          d = W.Decoration.set(rs, true);
        }
        return d;
      },
      provide: (f) => W.EditorView.decorations.from(f),
    });
    const fresh = W.ViewPlugin.fromClass(class { constructor(view) { me.all().forEach((x) => x.fresh(view)); setTimeout(() => me.all().forEach((x) => x.opened(view)), 0); } update(u) { if (u.docChanged && !u.transactions.some((t) => t.annotation(me.remoteMark))) { const set = u.transactions.some((t) => t.isUserEvent('set')); me.all().forEach((x) => x.typed(u.view, set)); } if (u.selectionSet || u.docChanged) { for (const x of me.all()) if (x.on && x.ready && x.bound && x.bound.get(u.view)) x.sendHere(); } } });
    return [field, fresh];
  }
  giveBack() { this.later('back', 600, () => { new Notice('That note belongs to ' + this.root.split('/').pop() + '. It was put back.'); this.job(() => this.reconcile()); }); }
  eachView(fn) { this.app.workspace.iterateAllLeaves((l) => { const v = l.view; if (v && v.file && v.editor && v.editor.cm && v.getMode) fn(v); }); }
  fresh(cm) { const v = this.viewOf(cm); if (this.bound) this.bound.delete(cm); this.born.set(cm, cm.state.doc.toString()); if (v) this.loaded.set(cm, v.file); else this.loaded.delete(cm); } // runs at the moment the text is put in
  opened(cm) { if (!this.loaded.get(cm)) this.fresh(cm); if (!this.on || !this.index) return; const p = this.whose(cm); if (!p || !this.inside(p)) return; const id = this.idAt(p); if (id) this.job(() => this.syncFile(id)).then(() => this.showCursors()); }

  // ---------- safety copies, only on this computer ----------
  get safe() { return this.app.vault.configDir + '/althas-backup'; }
  async mk(dir) { const A = this.app.vault.adapter; let d = ''; for (const s of dir.split('/')) { d += (d ? '/' : '') + s; if (!(await A.exists(d))) await A.mkdir(d).catch(() => {}); } }
  async keep(path, data, why) { const d = new Date(), stamp = d.toISOString().slice(0, 19).replace('T', ' ').replace(/:/g, '-'), to = `${this.safe}/${why}/${stamp} ${path.split('/').pop()}`; await this.mk(this.safe + '/' + why); const A = this.app.vault.adapter; if (typeof data === 'string') await A.write(to, data); else await A.writeBinary(to, data); }
  async backup() {
    const A = this.app.vault.adapter, d0 = new Date(), day = new Date(d0 - d0.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), dir = this.safe + '/days/' + day, own = this.c.privateRoot(); if (await A.exists(dir + '/' + this.root)) return;
    for (const f of this.app.vault.getFiles()) if ((this.inside(f.path) || (!this.boss && own !== null && f.path.startsWith(own + '/'))) && ['md', 'canvas', 'base'].includes(f.extension)) { const to = dir + '/' + f.path; await this.mk(to.split('/').slice(0, -1).join('/')); await A.write(to, await this.app.vault.read(f)); }
    const days = (await A.list(this.safe + '/days')).folders.sort(); for (const old of days.slice(0, -7)) await A.rmdir(old, true).catch(() => {});
  }

  // ---------- private folders for the DM ----------
  // Every shared private folder is a room of its own with its own key. The key lies in the party's room, locked so that only the DM's computer can open it.
  isDm() { return /^(dm|gm)$/i.test((this.plugin.settings.userName || '').trim()); }
  dm() { return (this.desk && this.desk.get('dm')) || null; }
  meDm() { const c = this.config(), d = this.dm(); return !!(c && c.dm && d && d.pub === c.dm.pub); }
  async number(pub) { const h = await crypto.subtle.digest('SHA-256', syncUnb64(pub)), n = String(new DataView(h).getUint32(0) % 1e8).padStart(8, '0'); return n.slice(0, 4) + ' ' + n.slice(4); } // both see the same one
  myRoom() { return ((this.config() || {}).rooms || []).find((x) => x.mine); }
  tell(k, v) { this.meta.doc.transact(() => { if (v) this.desk.set(k, v); else this.desk.delete(k); }, 'local'); this.touch(this.meta); }
  async pairKey() { const k = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']); return { pub: syncB64(new Uint8Array(await crypto.subtle.exportKey('raw', k.publicKey))), key: await crypto.subtle.exportKey('jwk', k.privateKey) }; }
  async beDm() {
    const c = this.config(); c.dm = await this.pairKey(); await this.setConfig(c); this.tell('dm', { pub: c.dm.pub, at: Date.now() });
  }
  async lock(bits, a, b) { const x = new Uint8Array([...new Uint8Array(bits), ...a, ...b]); return crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', x), 'AES-GCM', false, ['encrypt', 'decrypt']); }
  async sealFor(pub, text) {
    const to = syncUnb64(pub), eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), e = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey)), their = await crypto.subtle.importKey('raw', to, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const key = await this.lock(await crypto.subtle.deriveBits({ name: 'ECDH', public: their }, eph.privateKey, 256), e, to), iv = crypto.getRandomValues(new Uint8Array(12)); return [syncB64(e), syncB64(iv), syncB64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text))))].join('.');
  }
  async openSealed(t, mine) {
    const [e, iv, d] = t.split('.').map(syncUnb64), me = mine || this.config().dm, k = await crypto.subtle.importKey('jwk', me.key, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']), eph = await crypto.subtle.importKey('raw', e, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, await this.lock(await crypto.subtle.deriveBits({ name: 'ECDH', public: eph }, k, 256), e, syncUnb64(me.pub)), d));
  }
  openRoom(x) { if (this.guests.has(x.id) || !this.on) return; const g = new Sync(this.plugin, this, x); g.me = this.me; g.cmState = this.cmState; g.remoteMark = this.remoteMark; g.setCursors = this.setCursors; this.guests.set(x.id, g); g.events(); g.start(); return g; }
  async shareMine() { // a player lets the DM in
    const d = this.dm(), folder = this.c.privateRoot(); if (!d) throw new Error('The DM has not joined yet.'); if (!folder) throw new Error('You have no private folder yet.');
    if ((await this.check(this.host)).althas < 2) throw new Error('The storage is still the old version. Update it first (Cloudflare does that by itself after a few minutes).');
    const old = this.myRoom(); if (old && !old.to) { const c = this.config(), g = this.guests.get(old.id); c.asked = true; c.rooms.find((y) => y.id === old.id).to = d.pub; await this.setConfig(c); if (g) { g.own0.to = d.pub; await this.announce(g); } else this.openRoom({ ...old, to: d.pub }); return; } // my computers already use it, now the DM gets the key too
    if (old) await this.closeMine(); const c = this.config(); c.asked = true; await this.setConfig(c); await this.newRoom(folder, d.pub);
  }
  async newRoom(folder, to) { const c = this.config(), x = { id: syncHex(crypto.getRandomValues(new Uint8Array(12))), secret: syncB64(crypto.getRandomValues(new Uint8Array(32))), folder, mine: true, claim: true, to: to || '' }; c.rooms = (c.rooms || []).concat(x); await this.setConfig(c); return this.openRoom(x); }
  async announce(g) {
    const x = g.own0; if (!x.mine || !this.desk || !this.ready || !g.ready) return; await this.pullMe(); if (this.guests.get(x.id) !== g) return;
    if (!x.to && !this.desk.has('own:' + x.id)) this.tell('own:' + x.id, 1); if (x.to && this.desk.has('own:' + x.id)) this.tell('own:' + x.id, null);
    if (x.to && !this.desk.has('room:' + x.id)) this.tell('room:' + x.id, { n: x.folder.split('/').pop(), to: x.to, k: await this.sealFor(x.to, x.secret) }); await this.tellMe(); this.watchers.forEach((w) => w());
  }
  async closeMine() { const x = this.myRoom(); if (!x) return; const g = this.guests.get(x.id); this.guests.delete(x.id); if (g) { await g.stop(); await g.web('/room', 'DELETE').catch(() => {}); } const c = this.config(); c.rooms = c.rooms.filter((y) => y.id !== x.id); await this.setConfig(c); this.tell('room:' + x.id, null); this.tell('own:' + x.id, null); }
  async unshare() { const x = this.myRoom(); if (!x) return; await this.closeMine(); if ((this.config() || {}).dev) await this.newRoom(x.folder, ''); this.watchers.forEach((w) => w()); } // the DM knows the old key, so my own computers move to a new one

  // ---------- the same person on several computers ----------
  // Only my computers know the key `dev.k`. With it they read one entry in the party's room that says where my private folder is right now.
  async devKey() { const k = this.config().dev.k; if (!this._dev || this._dev.k !== k) this._dev = { k, c: await SyncCrypto.make(k) }; return this._dev.c; }
  async devName() { const n = (await (await this.devKey()).name('me')).slice(0, 24); this._mark = n.slice(0, 12); return 'me:' + n; }
  plainMe() { const c = this.config(), x = this.myRoom(); return JSON.stringify({ r: x ? { id: x.id, secret: x.secret, to: x.to || '' } : null, dm: c.dm || null }); }
  async tellMe() {
    const c = this.config(); if (!c || !c.dev || !this.ready || !this.desk || !this.myRoom()) return; const t = this.plainMe(); if (t === c.dev.last) return; const k = await this.devName(), v = syncB64(await (await this.devKey()).seal(new TextEncoder().encode(t), 'me'));
    const d = this.config(); d.dev.last = t; d.dev.seen = v; await this.setConfig(d); this.tell(k, v);
  }
  async pullMe() { this.pulling = (this.pulling || Promise.resolve()).then(() => this.pullNow()).catch((e) => console.warn('Althas sync', e)); return this.pulling; }
  async pullNow() {
    let c = this.config(); if (!c || !c.dev || !this.desk) return; const v = this.desk.get(await this.devName()); if (!v || v === c.dev.seen) return; const t = new TextDecoder().decode(await (await this.devKey()).open(syncUnb64(v), 'me')), o = JSON.parse(t), cur = this.myRoom();
    if (o.r && cur && cur.id !== o.r.id) await this.closeMine(); c = this.config(); if (o.dm) c.dm = o.dm; c.dev.seen = v; c.dev.last = t; let x = null; c.rooms = c.rooms || [];
    if (o.r && cur && cur.id === o.r.id) { c.rooms.find((y) => y.id === o.r.id).to = o.r.to; const g = this.guests.get(o.r.id); if (g) g.own0.to = o.r.to; } else if (o.r) { x = { ...o.r, folder: this.c.privateRoot() || (cur && cur.folder) || c.dev.f, mine: true }; c.rooms.push(x); }
    await this.setConfig(c); if (x) { if (!this.app.vault.getAbstractFileByPath(x.folder)) await this.app.vault.createFolder(x.folder).catch(() => {}); this.openRoom(x); }
  }
  async deviceCode() {
    const folder = this.c.privateRoot(); if (folder === null) throw new Error('Your private folder is not there yet.'); if (!this.ready) throw new Error('For this you have to be connected.'); if ((await this.check(this.host)).althas < 2) throw new Error('The storage is still the old version. Update it first.');
    let c = this.config(); if (!c.dev) { c.dev = { k: syncB64(crypto.getRandomValues(new Uint8Array(32))) }; await this.setConfig(c); } if (!this.myRoom()) await this.newRoom(folder, '');
    for (let i = 0; ; i++) { const x = this.myRoom(), g = x && this.guests.get(x.id); if (g && g.status === 'live') { await this.announce(g); break; } if (i > 240) throw new Error('Your private folder is still being uploaded. Try again in a moment.'); await syncWait(250); }
    return this.invite() + '~' + syncB64(new TextEncoder().encode(JSON.stringify([this.config().dev.k, this.plugin.settings.userName || folder.split('/').pop(), folder.split('/').pop()])));
  }
  // this computer becomes another one of mine
  async adopt(dev, folder) {
    const s = this.plugin.settings, root = (folder || this.c.sharedRoot() || 'Shared').split('/').slice(0, -1).join('/'), now = this.c.privateRoot(), mine = now !== null && now.split('/').pop().toLowerCase() === dev.f.toLowerCase() ? now : this.c.join(root, dev.f); if (!this.app.vault.getAbstractFileByPath(mine)) await this.app.vault.createFolder(mine).catch(() => {}); s.userName = dev.n; s.privateFolder = mine; await this.plugin.saveSettings();
  }
  // Two computers with the same name find each other: each one says whether it is linked already, or gives a key under which it can be sent the device code.
  isMe(p) { return !!p.name && p.name.trim().toLowerCase() === String(this.plugin.settings.userName || '').trim().toLowerCase(); }
  async badge() { const c = this.config(); if (!c) return {}; if (c.dev) return { d: (await this.devName()).slice(3, 15) }; if (!this._pair) this._pair = await this.pairKey(); return { pub: this._pair.pub }; }
  async myOthers() { const mine = (await this.badge()).d, out = { linked: [], open: [], old: [], other: [] }; for (const p of this.people.values()) if (this.isMe(p)) (p.d ? (p.d === mine ? out.linked : out.other) : p.pub ? out.open : out.old).push(p); return out; }
  async twin() {
    if (!this.on || !this.ready || this.c.privateRoot() === null || !this.c.settled() || this.linking) { if (this.on && !this.linking && this.people.size) this.later('twin', 8000, () => this.twin()); return; } const t = await this.myOthers(); this.no = this.no || new Set(); this.watchers.forEach((w) => w());
    if (t.old.length && !this._toldOld) { this._toldOld = true; new Notice('You are on a second computer with an older Althas. Restart Obsidian there, then both can share your private folder.', 12000); }
    const p = t.open.find((x) => !this.no.has(x.pub)); if (p) { this.linking = new LinkModal(this, p); this.linking.open(); }
  }
  linkSlot(pub) { return crypto.subtle.digest('SHA-256', syncUnb64(pub)).then((h) => 'link:' + syncHex(h).slice(0, 24)); }
  async linkTo(p) { const code = await this.deviceCode(); this.tell(await this.linkSlot(p.pub), await this.sealFor(p.pub, code)); this.no.add(p.pub); this.sendHere(true); }
  async linkIn() { // my other computer sent me its device code
    if (!this._pair || (this.config() || {}).dev) return; const k = await this.linkSlot(this._pair.pub), v = this.desk.get(k); if (!v || this.asked === v) return; this.asked = v; let code; try { code = await this.openSealed(v, this._pair); } catch (e) { this.tell(k, null); return; }
    if (this.linking) this.linking.close(); this.linking = new LinkModal(this, { pub: this._pair.pub }, code, () => this.tell(k, null)); this.linking.open();
  }
  names() { const out = new Set(); for (const p of this.people.values()) out.add(this.isMe(p) ? (p.d && (this.config() || {}).dev && this._mark === p.d ? 'your other computer' : p.name + ' on another computer, not linked') : p.name); return [...out]; }
  get players() { return [...this.guests.values()].filter((g) => g.theirs && g.root); }
  hides(path) { return this.players.some((g) => path.startsWith(g.root + '/')); } // a player's notes never count as the DM's own
  deskWork() { this.desking = (this.desking || Promise.resolve()).then(() => this.deskNow()).catch((e) => console.error('Althas sync', e)); return this.desking; }
  async deskNow() {
    if (!this.on || !this.ready) return; await this.pullMe(); await this.linkIn(); if (this.isDm() && !this.dm()) await this.beDm();
    if (this.meDm()) {
      const have = (this.config().rooms || []).slice(), pub = this.config().dm.pub; let base = this.c.campaignRoot ? this.c.campaignRoot() || '' : '';
      for (const [k, v] of this.desk.entries()) {
        if (!k.startsWith('room:') || v.to !== pub || have.some((x) => x.id === k.slice(5))) continue;
        try { const id = k.slice(5), secret = await this.openSealed(v.k); let folder = this.c.join(base, 'Players/' + safeName(v.n)); if (have.some((x) => x.folder === folder) || this.app.vault.getAbstractFileByPath(folder)) folder += ' ' + id.slice(0, 4); if (!this.app.vault.getAbstractFileByPath(this.c.join(base, 'Players'))) await this.app.vault.createFolder(this.c.join(base, 'Players')).catch(() => {}); have.push({ id, secret, folder }); new Notice(v.n + ' shares the private folder with you. It is under Players.', 8000); } catch (e) { console.warn('Althas sync: a private folder could not be opened', e); }
      }
      for (const x of have.filter((y) => !y.mine && !this.desk.has('room:' + y.id))) { // taken back: our copy goes too
        const g = this.guests.get(x.id); this.guests.delete(x.id); if (g) await g.stop(); have.splice(have.indexOf(x), 1); const f = this.app.vault.getAbstractFileByPath(x.folder); if (f) await this.app.vault.trash(f, false).catch(console.error);
      }
      const c = this.config(); if (!c) return; c.rooms = have.map((x) => (c.rooms || []).find((y) => y.id === x.id) || x); await this.setConfig(c); for (const x of c.rooms) this.openRoom(x);
    }
    for (const g of [...this.guests.values()]) if (g.own0.mine && g.ready) await this.announce(g); await this.tellMe();
    this.watchers.forEach((w) => w()); this.offer();
  }
  offer() { // asked once, when there is a DM and a private folder
    const c = this.config(), d = this.dm(); if (!c || c.asked || !d || this.isDm() || this.meDm() || this.asking || (this.myRoom() || {}).to || this.c.privateRoot() === null || !this.c.settled()) return;
    const wish = this.plugin.settings.shareDm; // answered when the private area was made
    if (wish === false) { c.asked = true; this.setConfig(c); return; }
    if (wish === true) { this.asking = true; this.shareMine().then(() => new Notice('The DM can see your private area now, the other players cannot. To change it, click the cloud at the bottom right.', 10000)).catch((e) => { console.warn('Althas sync', e); this.later('desk', 60000, () => this.deskWork()); }).then(() => { this.asking = false; }); return; }
    this.asking = true; this.number(d.pub).then((n) => new ShareModal(this, n).open());
  }

  // ---------- events ----------
  events() {
    const p = this.plugin, V = this.app.vault, act = (f) => this.on && this.index && f instanceof TFile && this.inside(f.path);
    p.registerEvent(V.on('create', (f) => { if (act(f)) this.later('new' + f.path, 300, () => this.job(async () => { const g = this.file(f.path); if (!g || !this.ready) return; const id = this.idAt(g.path); if (!id) await this.addFile(g); else if (this.files.get(id).get('k') === 't') await this.syncFile(id); else await this.syncBinary(id); })); }));
    this.watchWrites(p);
    p.registerEvent(V.on('modify', (f) => { if (!act(f)) return; const id = this.idAt(f.path); if (!id) { if (this.ready) this.later('new' + f.path, 300, () => this.job(() => (this.file(f.path) ? this.addFile(f) : null))); return; } if (this.files.get(id).get('k') === 't') { const x = this.recs.get(id); if (x && this.views(f.path).some((cm) => this.bound && this.bound.get(cm) === x)) this.fromDisk(x); else this.later('mod' + id, 60, () => this.job(() => this.syncFile(id))); } else if (this.ready) this.later('mod' + id, 800, () => this.job(() => this.syncBinary(id))); }));
    p.registerEvent(V.on('rename', (f, old) => {
      if (!this.on || !this.index) return; const pre = old + '/', list = f instanceof TFile ? [[Object.keys(this.known).find((id) => this.known[id] === old) || this.idOf(old), f.path]] : Object.keys(this.known).filter((id) => this.known[id].startsWith(pre)).map((id) => [id, f.path + '/' + this.known[id].slice(pre.length)]);
      this.meta.doc.transact(() => { for (const [id, to] of list) { const v = id && this.files.get(id); if (!v || v.get('d')) continue; if (this.pathOf(v) === to || this.own.get(id) === to) { this.known[id] = to; continue; } if (this.inside(to)) { this.files.get(id).set('p', this.wire(to)); this.known[id] = to; } else { delete this.known[id]; if (this.theirs) this.giveBack(); else this.files.get(id).set('d', Date.now()); } } }, 'local');
      if (act(f) && !this.idAt(f.path)) this.later('new' + f.path, 300, () => this.job(() => (this.ready && this.file(f.path) ? this.addFile(this.file(f.path)) : null)));
    }));
    p.registerEvent(V.on('delete', (f) => { if (!act(f)) return; const id = this.idAt(f.path); if (id && this.known[id] && this.ready) this.later('del' + id, 400, () => { if (this.file(f.path)) return; delete this.known[id]; if (this.theirs) { this.giveBack(); return; } this.meta.doc.transact(() => this.files.get(id).set('d', Date.now()), 'local'); }); }));
    p.registerEvent(this.app.workspace.on('file-open', () => { if (this.online) this.sendHere(); }));
    p.registerEvent(this.app.workspace.on('layout-change', () => { if (this.on && this.index) this.later('layout', 400, () => { const f = this.app.workspace.getActiveFile(), id = f && this.inside(f.path) && this.idAt(f.path); if (id && this.files.get(id).get('k') === 't') this.job(() => this.syncFile(id)); }); }));
    p.registerDomEvent(window, 'online', () => { if (this.on && !this.ws) this.later('connect', 200, () => this.connect()); });
  }
  install() {
    const p = this.plugin; this.me = syncB64(crypto.getRandomValues(new Uint8Array(9)));
    const ext = this.editorParts(); if (ext) p.registerEditorExtension(ext); else return; this.events();
    p.registerEvent(this.app.workspace.on('quit', (t) => { if (this.on && t && t.addPromise) t.addPromise(this.stop()); }));
    p.register(() => { this.stop(); });
    if (p.registerObsidianProtocolHandler) p.registerObsidianProtocolHandler('althas-join', (q) => new SyncModal(this, q.i || '').open());
    p.addCommand({ id: 'sync', name: 'Sync with the party …', callback: () => new SyncModal(this).open() });
    const bar = p.addStatusBarItem(); bar.addClass('alx-bar', 'mod-clickable'); bar.onclick = () => new SyncModal(this).open();
    const LOOK = { live: ['cloud', 'Synced'], busy: ['refresh-cw', 'Syncing'], connecting: ['refresh-cw', 'Connecting'], offline: ['cloud-off', 'Offline, your notes are kept'], stopped: ['cloud-alert', 'Sync stopped'] };
    const draw = () => { const l = LOOK[this.status] || (this.c.sharedRoot() === null ? ['users', 'Join the party'] : null); bar.toggle(!!l); if (!l) return; bar.empty(); setIco(bar.createSpan({ cls: 'alx-ico' }), l[0]); const who = this.names(); bar.createSpan({ text: this.status === 'live' ? (who.length ? 'Synced with ' + who.join(', ') : l[1]) : l[1] + (this.status === 'busy' && this.detail ? ' ' + this.detail : '') }); bar.setAttribute('aria-label', this.detail || l[1]); };
    if (obsidian.Platform && obsidian.Platform.isMobile) this.mobile(LOOK);
    this.watchers.add(draw); this.app.workspace.onLayoutReady(() => { draw(); });
    this.app.workspace.onLayoutReady(() => setTimeout(async () => { if (!this.config()) { const c = await this.remember(); if (c) this.app.saveLocalStorage('althas-sync', c); } this.start(); }, 300));
  }
  // Phones and tablets have no status bar: a button to join, afterwards an icon in the menu
  mobile(LOOK) {
    const p = this.plugin; p.addRibbonIcon('cloud', 'Althas: sync with the party', () => new SyncModal(this).open()); let chip = null;
    const draw = () => { const l = this.config() ? ({ stopped: LOOK.stopped, offline: LOOK.offline })[this.status] : ['users', 'Join the party']; if (!l) { if (chip) chip.remove(); chip = null; return; } if (!chip) { chip = document.body.createDiv({ cls: 'alx-chip' }); chip.onclick = () => new SyncModal(this).open(); } chip.empty(); setIco(chip.createSpan({ cls: 'alx-ico' }), l[0]); chip.createSpan({ text: l[1] }); chip.toggleClass('is-cta', !this.config()); };
    this.watchers.add(draw); this.app.workspace.onLayoutReady(() => setTimeout(draw, 1200)); p.register(() => { if (chip) chip.remove(); });
  }
  invite() { const c = this.config(); return c ? c.host + '#' + c.secret : ''; }
  async check(host) { const r = await obsidian.requestUrl({ url: host + '/status', throw: false }); let j = null; try { j = r.json; } catch (e) { /* not ours */ } if (!j || !j.althas) throw new Error('No Althas storage answers at this address.'); return j; }
  async create(address, folder) { const host = address.trim().replace(/^(?!https?:)/, 'https://').replace(/[/#].*$/, (m) => (m.startsWith('//') ? m : '')).replace(/\/+$/, ''); const s = await this.check(host); if (s.taken) throw new Error('This storage already belongs to a party. Paste the invite instead.'); await this.stop(); await this.setConfig({ host, secret: syncB64(crypto.getRandomValues(new Uint8Array(32))), claim: true, folder: folder || undefined }); await this.start(); }
  async join(text, folder) { const i = parseInvite(text); if (!i) throw new Error('This is not a complete invite. Copy the whole line.'); await this.check(i.host); await this.stop(); if (i.dev) await this.adopt(i.dev, folder); await this.setConfig({ host: i.host, secret: i.secret, folder: folder || undefined, ...(i.dev ? { asked: true, dev: { k: i.dev.k, f: i.dev.f } } : {}) }); await this.start(); }
  // a computer that joined on its own before
  async merge2(text) { const i = parseInvite(text); if (!i || !i.dev) throw new Error('This is not a complete device code. Copy the whole line on your other computer.'); const c = this.config(); if (i.secret !== c.secret) throw new Error('This code belongs to another party.'); if (c.dev && c.dev.k === i.dev.k) throw new Error('This computer already belongs to you.'); await this.dropStarter(); await this.adopt(i.dev, c.folder); const c2 = this.config(); c2.asked = true; c2.dev = { k: i.dev.k, f: i.dev.f }; await this.setConfig(c2); this._dev = null; await this.deskWork(); this.sendHere(true); }
  // example notes that were made here by themselves and never touched must not come back on the other computer
  async dropStarter() {
    const C = this.c, sh = C.sharedRoot(), root = C.privateRoot(), V = this.app.vault; if (sh === null || root === null) return; const raw = new Set(); for (const f of V.getMarkdownFiles()) if (/\/Setup\/(Private|DM) Starter\//.test(f.path)) raw.add((await V.read(f)).trim());
    const list = []; for (const f of V.getMarkdownFiles()) if (f.path.startsWith(root + '/')) { const t = (await V.read(f)).trim(); if (t && raw.has(t)) list.push(f); } if (this.myRoom()) await this.closeMine(); for (const f of list) await V.trash(f, false).catch(() => {});
  }
  async leave() { await this.stop(); await this.setConfig(null); }
}

class SyncModal extends Modal {
  constructor(sync, invite) { super(sync.app); this.s = sync; this.given = invite || ''; }
  onOpen() { this.modalEl.addClass('alx-modal'); this.w = () => this.draw(); this.s.watchers.add(this.w); this.draw(); }
  onClose() { this.s.watchers.delete(this.w); }
  draw() {
    const s = this.s, on = !!s.config(), c = this.contentEl, sig = on ? s.status + s.detail + [...s.people.values()].map((p) => p.name).join() + (s.dm() ? s.dm().pub : '') + JSON.stringify(s.all().slice(1).map((g) => [g.root, g.status, g.detail])) + s.c.privateRoot() + [...s.people.values()].map((p) => p.d || '').join() + !!s.config().dev : 'new'; if (sig === this.sig) return; this.sig = sig; c.empty(); this.titleEl.setText('Sync with the party');
    if (!on) {
      c.createEl('p', { text: 'Only the shared folder is synced, live and encrypted. Your private folder stays on this computer, unless you share it with the DM.' }); let v = this.given;
      const err = createDiv({ cls: 'alx-err' }), run = (b, f) => async () => { err.setText(''); b.setDisabled(true); try { await f(); } catch (e) { err.setText(e.message || String(e)); } b.setDisabled(false); };
      new Setting(c).setName('Join').setDesc('Paste the invite you got, or the device code from your other computer.').addText((t) => { t.setPlaceholder('https://…#…').setValue(v).onChange((x) => { v = x; }); }).addButton((b) => b.setButtonText('Join').setCta().onClick(run(b, () => s.join(v))));
      let a = ''; const d = c.createEl('details'); d.createEl('summary', { text: 'I am setting it up for the party' }); new Setting(d).setName('Address of the storage').setDesc('For example althas-sync.name.workers.dev').addText((t) => t.onChange((x) => { a = x; })).addButton((b) => b.setButtonText('Start').onClick(run(b, () => s.create(a)))); c.append(err); return;
    }
    const names = s.names(); const T = { live: 'Everything is synced', busy: 'Syncing', connecting: 'Connecting', offline: 'Offline. Your notes are kept and sent later', stopped: 'Sync stopped', off: 'Off' };
    c.createEl('p', { cls: 'alx-state is-' + s.status, text: T[s.status] + (s.status === 'busy' && s.detail ? ': ' + s.detail : '') }); if (s.status === 'stopped') c.createEl('p', { cls: 'alx-err', text: s.detail }); c.createEl('p', { cls: 'alx-soft', text: names.length ? 'Here right now: ' + names.join(', ') : 'Nobody else is here right now.' });
    if (s.big.length) c.createEl('p', { cls: 'alx-soft', text: 'Too big to sync (over 25 MB): ' + s.big.map((x) => x.split('/').pop()).join(', ') });
    new Setting(c).setName('Invite').setDesc('Send it only to your party. Whoever has it can read and change the shared folder.').addButton((b) => b.setButtonText('Copy invite').setCta().onClick(async () => { await (window.activeWindow || window).navigator.clipboard.writeText(s.invite()); new Notice('Invite copied.'); }));
    if (s.status === 'stopped') new Setting(c).setName('Try again').addButton((b) => b.setButtonText('Connect').onClick(async () => { await s.stop(); await s.start(); }));
    this.privatePart(c); this.devicePart(c);
    new Setting(c).setName('Safety copies').setDesc('The last 7 days and everything that was replaced or deleted, only on this computer: ' + s.safe);
    new Setting(c).setName('Stop syncing here').setDesc('Your files stay where they are.').addButton((b) => b.setButtonText('Stop').onClick(async () => { await s.leave(); this.sig = ''; this.draw(); }));
  }
  devicePart(c) {
    const s = this.s; if (s.c.privateRoot() === null) return; const have = !!s.config().dev, set = new Setting(c).setName('My other computer').setDesc('To be yourself on a laptop and a PC, with the same private folder. Paste this code there instead of the invite. It opens your private folder, so keep it to yourself.'); const err = createDiv({ cls: 'alx-err' });
    const g = have && s.myRoom() && s.guests.get(s.myRoom().id), say = set.descEl.createDiv({ cls: 'alx-link' }); if (have) { const n = [...s.people.values()].filter((p) => s.isMe(p) && p.d === s._mark).length; say.setText('Linked' + (n ? ', and open there right now' : '') + '. Private folder: ' + (g ? T2[g.status] || g.status : 'coming') + (g && g.detail ? ' (' + g.detail + ')' : '')); } else if ([...s.people.values()].some((p) => s.isMe(p))) { say.addClass('is-off'); say.setText('Not linked yet: your private folders are two different ones.'); set.addButton((b) => b.setButtonText('Link now').setCta().onClick(() => { s.no = new Set(); this.close(); s.twin(); })); }
    set.addButton((b) => b.setButtonText('Copy device code').onClick(async () => { err.setText(''); b.setDisabled(true); b.setButtonText('One moment …'); try { const t = await s.deviceCode(); await (window.activeWindow || window).navigator.clipboard.writeText(t); new Notice('Device code copied. Only for your own computers.', 8000); } catch (e) { err.setText(e.message || String(e)); if (!err.isConnected) new Notice(e.message || String(e), 8000); } b.setDisabled(false); b.setButtonText('Copy device code'); }));
    if (!have) { let v = ''; const d = c.createEl('details'); d.createEl('summary', { text: 'I have a device code from my other computer' }); new Setting(d).setName('Device code').setDesc('The notes of the other computer win. What is only here is added, replaced notes are kept in the safety copies.').addText((t) => t.onChange((x) => { v = x; })).addButton((b) => b.setButtonText('Connect').onClick(async () => { err.setText(''); try { await s.merge2(v); new Notice('This computer is yours now, too.'); this.sig = ''; this.draw(); } catch (e) { err.setText(e.message || String(e)); } })); }
    c.append(err);
  }
  privatePart(c) {
    const s = this.s, d = s.dm(), mine = s.myRoom(), again = () => { this.sig = ''; this.draw(); }, go = (b, f) => async () => { b.setDisabled(true); try { await f(); } catch (e) { new Notice(e.message || String(e), 8000); } again(); };
    const num = (box) => { if (d) s.number(d.pub).then((n) => { box.createDiv({ cls: 'setting-item-description', text: (s.meDm() ? 'Your DM number: ' : 'Number of the DM: ') + n + '. Both of you must see the same one.' }); }); };
    if (s.meDm()) { const set = new Setting(c).setName('Private folders of the players').setDesc(s.players.length ? s.players.map((g) => g.root.split('/').pop() + (g.status === 'live' ? '' : ' (' + (g.detail || g.status) + ')')).join(', ') : 'Nobody shares one yet. Every player is asked once.'); num(set.infoEl); return; }
    if (s.isDm()) { new Setting(c).setName('You are not the DM on this computer').setDesc('Another computer is. If you changed computers, take over. The players then have to share again.').addButton((b) => b.setButtonText('Take over').onClick(go(b, async () => { await s.beDm(); await s.deskWork(); }))); return; }
    const root = s.c.privateRoot(); if (root === null) return; const set = new Setting(c).setName('Your private folder').infoEl.parentElement, info = set.querySelector('.setting-item-info'), desc = info.querySelector('.setting-item-description'), ctl = set.querySelector('.setting-item-control');
    const btn = (t, cta, f) => { const b = ctl.createEl('button', { text: t, cls: cta ? 'mod-cta' : '' }); b.onclick = go({ setDisabled: (x) => { b.disabled = x; } }, f); };
    if (!d) desc.setText(root + (s.config().dev ? ' is only on your own computers. ' : ' stays on this computer. ') + 'You can share it with the DM as soon as the DM has joined.');
    else if (mine && mine.to === d.pub) { const g = s.guests.get(mine.id); desc.setText(mine.folder + ' is shared with the DM, nobody else sees it.' + (g && g.status === 'stopped' ? ' ' + g.detail : '')); num(info); btn('Take back', false, () => s.unshare()); }
    else { desc.setText(mine && mine.to ? 'There is a new DM. Share ' + root + ' again?' : root + (s.config().dev ? ' is only on your own computers. ' : ' stays on this computer. ') + 'The DM can read and write there if you share it.'); num(info); btn('Share with the DM', true, () => s.shareMine()); }
  }
}

const T2 = { live: 'synced', busy: 'syncing', connecting: 'connecting', offline: 'offline', stopped: 'stopped', off: 'off' };
class LinkModal extends Modal {
  constructor(sync, p, code, done) { super(sync.app); this.s = sync; this.p = p; this.code = code; this.done = done; }
  async onOpen() {
    const s = this.s, c = this.contentEl, name = s.plugin.settings.userName, n = await s.number(this.p.pub), root = s.c.privateRoot(); this.modalEl.addClass('alx-modal'); this.titleEl.setText(this.code ? 'Use your private folder here?' : 'Is that you?');
    c.createEl('p', { text: this.code ? `Your other computer is sending its private folder. After that both are the same, whatever you write on one shows up on the other.` : `${name} is open on a second computer, too. If that is you, both can have the same private folder.` });
    c.createEl('p', { cls: 'alx-soft', text: this.code ? 'Where both have the same note, the one from the other computer stays. The one from here goes to the safety copies. Notes that are only here are added.' : (s.config().dev ? '' : `Press Yes on the computer that has your real notes. Is that the other one? Then press it there. `) + `The other computer gets everything in ${root}, so only say yes if it is yours.` });
    c.createEl('p', { cls: 'alx-soft', text: `Number: ${n}. It must be the same on both.` }); const err = c.createDiv({ cls: 'alx-err' });
    new Setting(c).addButton((b) => b.setButtonText(this.code ? 'No' : 'Not me, or later').onClick(() => this.close())).addButton((b) => b.setButtonText(this.code ? 'Yes, use it here' : 'Yes, send my folder there').setCta().onClick(async () => {
      b.setDisabled(true); b.setButtonText('One moment …'); try { if (this.code) { await s.merge2(this.code); new Notice('Linked. Your private folder is loading.', 8000); } else { await s.linkTo(this.p); new Notice('Sent. Now say yes on the other computer.', 10000); } this.close(); } catch (e) { console.error('Althas sync', e); err.setText(e.message || String(e)); b.setDisabled(false); b.setButtonText('Try again'); }
    }));
  }
  onClose() { this.contentEl.empty(); if (this.s.linking === this) this.s.linking = null; if (this.done) this.done(); else (this.s.no = this.s.no || new Set()).add(this.p.pub); this.s.watchers.forEach((w) => w()); }
}

class ShareModal extends Modal {
  constructor(sync, number) { super(sync.app); this.s = sync; this.n = number; }
  onOpen() {
    const s = this.s, c = this.contentEl; this.modalEl.addClass('alx-modal'); this.titleEl.setText('Share your private folder with the DM?');
    c.createEl('p', { text: 'The DM can then read ' + s.c.privateRoot() + ' live, and write there, for example to slip you a note. The other players see nothing of it.' });
    c.createEl('p', { cls: 'alx-soft', text: 'Number of the DM: ' + this.n + '. Ask the DM to read out the number in the Sync window, it must be the same.' });
    const no = async () => { const k = s.config(); k.asked = true; await s.setConfig(k); this.close(); };
    new Setting(c).addButton((b) => b.setButtonText('Keep it private').onClick(no)).addButton((b) => b.setButtonText('Share with the DM').setCta().then((x) => setTimeout(() => x.buttonEl.focus(), 30)).onClick(async () => { b.setDisabled(true); try { await s.shareMine(); new Notice('The DM can see your private folder now. You can take it back in the Sync window.', 8000); this.close(); } catch (e) { new Notice(e.message || String(e), 8000); b.setDisabled(false); } }));
  }
  onClose() { this.s.asking = false; }
}

// ===================== Althas forms: change a note without touching its properties. Also: quotes, own achievements, who carries what =====================
const noteNames = (E, ...types) => [...new Set(types.flatMap((t) => E.f.sharedOf(t)).filter((f) => !/^_?Example\b/.test(f.basename)).map((f) => f.basename))].sort((a, b) => a.localeCompare(b));
const pcNames = (E) => noteNames(E, 'pc'), nationNames = (E) => E.f.nations().map((f) => f.basename), sessNames = (E) => E.c.sessions().slice().reverse().map((s) => s.f.basename);
const SECRET = { k: 'secret', t: 'toggle', label: 'Keep it off the website' };
// k = property, s = section of the note, t = kind of field
const FORMS = {
  session: [{ k: 'summary', t: 'line', label: 'In one sentence', ph: 'We found the carriage. Clover was gone.' }, { s: /what happened|passiert/i, head: 'What happened', label: 'What happened', ph: 'One line per thing. Names of people and places become links.' },
    { row: [{ k: 'date', t: 'day', label: 'Played on' }, { k: 'fc-date', t: 'ingame', label: 'Day in Althas' }] }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, { k: 'npcs', t: 'pick', many: true, label: 'Who we met', from: (E) => noteNames(E, 'npc') }, { k: 'quests', t: 'pick', many: true, label: 'Quests', from: (E) => noteNames(E, 'quest') },
    { s: /^loot/i, head: 'Loot / gold', label: 'Loot and gold', rows: 2 }, { s: /hooks|open threads/i, head: 'Hooks & open threads', label: 'Open threads', rows: 2 }],
  item: [{ k: 'holder', t: 'pick', label: 'Who carries it', quick: pcNames, from: (E) => noteNames(E, 'pc', 'npc'), none: 'Nobody' }, { k: 'value', t: 'line', label: 'Worth', ph: '2 handfuls of gold' }, { s: /what we know/i, head: 'What we know about it', label: 'What we know about it', ph: 'One line per thing' }, { k: 'found_at', t: 'pick', label: 'Found at', from: (E) => noteNames(E, 'location') }, { k: 'found_in', t: 'pick', label: 'Found in', from: sessNames }, SECRET],
  npc: [{ k: 'role', t: 'line', label: 'Who is it', ph: 'Inquisitor from Hilltop' }, { row: [{ k: 'attitude', t: 'choice', label: 'Towards us', of: ['friendly', 'neutral', 'wary', 'hostile'] }, { k: 'status', t: 'choice', label: 'Status', of: ['alive', 'missing', 'captured', 'dead', 'unknown'] }] }, { s: /what the party knows/i, head: 'What the party knows', label: 'What we know', ph: 'One line per thing' }, { k: 'faction', t: 'pick', many: true, label: 'Belongs to', quick: nationNames, from: nationNames }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, SECRET],
  location: [{ k: 'kind', t: 'line', label: 'What is it', ph: 'Port town' }, { k: 'nation', t: 'pick', label: 'Nation', quick: nationNames, from: nationNames }, { k: 'visited', t: 'toggle', label: 'We have been there' }, { s: /what it is like/i, head: 'What it is like', label: 'What it is like', ph: 'One line per thing' }, SECRET],
  quest: [{ k: 'status', t: 'choice', label: 'Status', of: ['open', 'done', 'failed'] }, { s: /what we know/i, head: 'What we know', label: 'What we know', ph: 'One line per thing' }, { k: 'giver', t: 'pick', label: 'From whom', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'reward', t: 'line', label: 'Reward' }, { k: 'faction', t: 'pick', many: true, label: 'Nations', quick: nationNames, from: nationNames }, SECRET],
  event: [{ row: [{ k: 'fc-date', t: 'ingame', label: 'Starts' }, { k: 'fc-end', t: 'ingame', label: 'Ends' }] }, { k: 'importance', t: 'choice', label: 'Importance', of: ['low', 'medium', 'high'] }, { s: /what happened/i, head: 'What happened', label: 'What happened', ph: 'One line per thing' }, SECRET],
  favour: [{ k: 'direction', t: 'choice', label: 'Direction', of: ['they owe me', 'I owe them'] }, { k: 'who', t: 'pick', label: 'Who', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'size', t: 'choice', label: 'Size', of: ['small', 'big', 'life debt'] }, { s: /what happened/i, head: 'What happened', label: 'What happened' }, { k: 'redeemed', t: 'toggle', label: 'Settled' }],
  rumor: [{ k: 'source', t: 'pick', label: 'From whom', from: (E) => noteNames(E, 'npc', 'pc') }, { k: 'about', t: 'pick', many: true, label: 'About', from: (E) => noteNames(E, 'npc', 'nation', 'location', 'pc') }, { k: 'truth', t: 'choice', label: 'True?', of: ['unknown', 'true', 'partly', 'false'] }, { k: 'value', t: 'line', label: 'Worth (handfuls)' }],
  contact: [{ k: 'relationship', t: 'line', label: 'How we know each other' }, { k: 'attitude', t: 'choice', label: 'Mood', of: ['friendly', 'neutral', 'wary', 'hostile'] }, { k: 'debt', t: 'line', label: 'Debt', ph: 'owes me one' }, { k: 'location', t: 'pick', label: 'Where', from: (E) => noteNames(E, 'location') }, { k: 'faction', t: 'pick', many: true, label: 'Belongs to', quick: nationNames, from: nationNames }],
};
// ---------- sections of a note: "## Heading" and the bullets under it ----------
function secGet(text, re) {
  const L = text.split('\n'), i = L.findIndex((l) => /^##\s/.test(l) && re.test(l.replace(/^##\s+/, ''))); if (i < 0) return { at: -1, items: [], simple: true };
  let j = i + 1; while (j < L.length && !/^#{1,2}\s/.test(L[j])) j++; const body = L.slice(i + 1, j).filter((l) => l.trim());
  return { at: i, end: j, items: body.map((l) => l.replace(/^[-*]\s?/, '').trim()).filter(Boolean), simple: body.every((l) => /^[-*](\s|$)/.test(l) && !/^[-*]\s\[.\]\s/.test(l)) };
}
function secSet(text, re, head, items) {
  const s = secGet(text, re), list = items.length ? items.map((x) => '- ' + x) : ['- ']; if (s.at < 0) return items.length ? text.replace(/\s*$/, '') + `\n\n## ${head}\n${list.join('\n')}\n` : text;
  const L = text.split('\n'); L.splice(s.at + 1, s.end - s.at - 1, ...list, ...(s.end < L.length ? [''] : [])); return L.join('\n');
}
// "text" — Who ([[Session]])
function quoteParse(line) {
  const m = line.match(/^\s*[-*]\s+(.*\S)\s*$/); if (!m) return null; let t = m[1], sess = '', who = ''; const s = t.match(/\s*\(\s*\[\[([^\]|#]+)[^\]]*\]\]\s*\)\s*$/); if (s) { sess = s[1].trim(); t = t.slice(0, s.index); }
  const q = t.match(/^["“„»«](.*)["”“«»]\s*[.,]?\s*(?:[—–-]+\s*(.*))?$/) || t.match(/^(.*\S)\s+[—–]\s+(.{1,60})$/); if (q) { t = q[1]; who = plain(q[2] || ''); } return t.trim() ? { text: plain(t), who, sess, line } : null;
}
const quoteLine = (q) => `- "${q.text.replace(/\s+/g, ' ').trim()}"${q.who ? ' — ' + q.who : ''}${q.sess ? ` ([[${q.sess}]])` : ''}`;
const ACH_ICONS = ['trophy', 'flame', 'beer', 'skull', 'crown', 'heart', 'heart-crack', 'swords', 'shield', 'coins', 'gem', 'key-round', 'moon', 'feather', 'ghost', 'drama', 'dices', 'bomb', 'anchor', 'sailboat', 'cat', 'fish', 'egg', 'cake', 'music', 'megaphone', 'hand-metal', 'bed', 'lightbulb', 'star'];

// ---------- the pieces a form is made of; each returns a function that reads its value ----------
class FormModal extends Modal {
  constructor(app) { super(app); }
  box(p, label) { const w = h('div', 'ale-f', p); if (label) h('div', 'ale-l', w, label); return w; }
  line(p, label, v, ph) { const i = h('input', 'ale-in', this.box(p, label)); i.type = 'text'; i.value = v || ''; if (ph) i.placeholder = ph; return Object.assign(() => i.value.trim(), { el: i }); }
  area(p, label, v, ph, rows) { const i = h('textarea', 'ale-in', this.box(p, label)); i.value = v || ''; i.rows = rows || 3; if (ph) i.placeholder = ph; const grow = () => { i.style.height = 'auto'; i.style.height = Math.min(i.scrollHeight + 2, 320) + 'px'; }; i.addEventListener('input', grow); setTimeout(grow, 30); return Object.assign(() => i.value, { el: i }); }
  toggle(p, label, v) { const w = h('label', 'ale-f ale-check', p), i = h('input', '', w); i.type = 'checkbox'; i.checked = !!v; h('span', '', w, label); return Object.assign(() => i.checked, { el: i }); }
  choice(p, label, of, v) {
    const r = h('div', 'ale-chips', this.box(p, label)), all = v && !of.includes(v) ? [v, ...of] : of; let cur = v || ''; const draw = () => { r.innerHTML = ''; all.forEach((x) => { const b = h('button', 'ale-chip' + (x === cur ? ' is-on' : ''), r, x); b.type = 'button'; b.onclick = () => { cur = x; draw(); }; }); }; draw(); return () => cur;
  }
  day(p, label, v) { const i = h('input', 'ale-in', this.box(p, label)); i.type = 'date'; i.value = String(v || '').slice(0, 10); return Object.assign(() => i.value, { el: i }); }
  ingame(p, label, v) {
    const r = h('div', 'ale-ig', this.box(p, label)), k = dayIdx(v), y0 = k === null ? '' : Math.floor(k / 360), m0 = k === null ? 0 : Math.floor((k - y0 * 360) / 30), d = h('input', 'ale-in', r), m = h('select', 'dropdown', r), y = h('input', 'ale-in', r); d.type = y.type = 'number'; d.min = 1; d.max = 30; d.placeholder = 'Day'; y.placeholder = 'Year'; if (k !== null) d.value = k - y0 * 360 - m0 * 30 + 1; y.value = k === null ? String(this.year || '') : y0;
    MONTHS.forEach((n, i) => { const o = h('option', '', m, n); o.value = i + 1; }); m.value = m0 + 1; return () => { if (d.value === '') return ''; const D = Number(d.value), Y = Number(y.value); if (!(D >= 1 && D <= 30) || !Number.isInteger(D) || y.value === '' || !Number.isInteger(Y)) throw new Error('A day in Althas needs a number from 1 to 30 and a year.'); return `${Y}-${String(m.value).padStart(2, '0')}-${String(D).padStart(2, '0')}`; };
  }
  // names as chips: a few to tap, everything else by typing
  pick(p, label, o) {
    const w = this.box(p, label), r = h('div', 'ale-chips', w), names = o.names || [], quick = o.quick || (names.length <= 6 ? names : []); let cur = (o.value || []).slice(), other = quick.length === 0; const low = (x) => x.toLowerCase();
    const set = (x) => { if (!x) return; if (o.many) { if (!cur.some((c) => low(c) === low(x))) cur.push(x); } else cur = [x]; draw(); }, off = (x) => { cur = cur.filter((c) => c !== x); draw(); };
    const inp = h('input', 'ale-in', w), list = h('div', 'ale-sug', w); inp.type = 'text'; inp.placeholder = o.many ? 'Add a name' : 'Type a name'; let L = [], at = 0;
    const sug = () => { list.innerHTML = ''; const q = low(inp.value.trim()); L = document.activeElement === inp ? names.filter((n) => !cur.includes(n) && low(n).includes(q)).slice(0, 7) : []; at = Math.min(at, Math.max(0, L.length - 1)); L.forEach((n, i) => { const b = h('button', i === at && q ? 'is-at' : '', list, n); b.type = 'button'; b.onmousedown = (e) => { e.preventDefault(); inp.value = ''; at = 0; set(n); sug(); }; }); };
    const take = () => { const v = safeName(inp.value); if (!v) return; const hit = names.find((n) => low(n) === low(v)); inp.value = ''; at = 0; set(hit || v); sug(); };
    inp.oninput = () => { at = 0; sug(); }; inp.onfocus = sug; inp.onblur = () => { list.innerHTML = ''; take(); };
    inp.onkeydown = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + L.length) % (L.length || 1); sug(); } else if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); e.stopPropagation(); if (L.length) { const n = L[at]; inp.value = ''; at = 0; set(n); sug(); } else take(); } };
    const draw = () => {
      r.innerHTML = ''; const chip = (x, on, fn, cls) => { const b = h('button', 'ale-chip' + (on ? ' is-on' : '') + (cls || ''), r, x); b.type = 'button'; b.onclick = fn; return b; }; if (o.none) chip(o.none, !cur.length, () => { cur = []; draw(); });
      quick.forEach((x) => { const on = cur.includes(x); chip(x, on, () => (on ? off(x) : set(x))); }); cur.filter((x) => !quick.includes(x)).forEach((x) => { const b = chip(x, true, () => off(x), ' is-x'); b.title = 'Remove'; setIco(h('span', '', b), 'x'); });
      if (!other) chip('Other …', false, () => { other = true; draw(); inp.focus(); }, ' is-more'); r.style.display = r.childElementCount ? '' : 'none'; inp.style.display = other && (o.many || quick.length === 0 ? o.many || !cur.length : true) ? '' : 'none';
    };
    draw(); return () => { take(); return cur; };
  }
  foot(save, text, extra) {
    const c = this.contentEl, err = h('div', 'ale-err', c), row = h('div', 'ale-foot', c); (extra || []).forEach(([t, fn, cls]) => { const b = h('button', cls || '', row, t); b.type = 'button'; b.onclick = fn; }); h('span', 'ale-gap', row); const no = h('button', '', row, 'Cancel'), ok = h('button', 'mod-cta', row, text || 'Save'); no.onclick = () => { this.sure = true; this.close(); }; c.addEventListener('input', () => { this.typed = true; });
    const go = async () => { if (ok.disabled) return; ok.disabled = true; err.textContent = ''; try { if ((await save()) !== false) { this.sure = this.saved = true; this.close(); } } catch (e) { if (!(e instanceof Error) || e.name !== 'Error') console.error(e); err.textContent = e.message || 'That did not work.'; } ok.disabled = false; }; ok.onclick = go;
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey || e.target.tagName === 'INPUT')) { e.preventDefault(); go(); } });
  }
  // Esc or a click beside the window must not throw away what somebody has typed
  close() {
    if (!this.typed || this.sure || !this.contentEl.isConnected) { super.close(); return; } if (this.asking) return; this.asking = true;
    confirm(this.app, 'Close without saving?', 'What you typed here would be gone.', 'Close it').then((y) => { this.asking = false; if (y) { this.sure = true; this.close(); } });
  }
  onClose() { this.contentEl.innerHTML = ''; if (this.gone) this.gone(!!this.saved); }
}

class NoteModal extends FormModal {
  constructor(E, f, isNew) { super(E.app); this.E = E; this.f = f; this.isNew = isNew; }
  async onOpen() {
    const E = this.E, f = this.f, c = this.contentEl, text = await this.app.vault.read(f), fm = E.c.fm(f) || E.head(text), type = fm.type, K = TYPE_INFO[type] || { label: 'Note' }; this.modalEl.addClass('ale-modal'); this.titleEl.setText(K.label); this.year = (String(E.c.todayIngame()).match(/^(-?\d+)-/) || [])[1] || '';
    const sess = type === 'session', name0 = sess ? f.basename.replace(/^Session\s*\d+\s*(?:[–—-]\s*)?/i, '') : f.basename, name = this.line(c, sess ? 'Title of session ' + fm.session : 'Name', name0, sess ? 'The empty carriage' : ''); if (!this.isNew || !name0) setTimeout(() => { if (!name.el.value) name.el.focus(); }, 40);
    const get = [], add = (p, o) => {
      if (o.row) { const r = h('div', 'ale-row', p); o.row.forEach((x) => add(r, x)); return; }
      if (o.s) { const S = secGet(text, o.s); if (!S.simple) return; const g = this.area(p, o.label, S.items.join('\n'), o.ph, o.rows); get.push({ o, old: S.items, g: () => g().split('\n').map((x) => x.replace(/^\s*[-*]\s+/, '').trim()).filter(Boolean) }); return; }
      const v = fm[o.k]; let g; if (o.t === 'line') g = this.line(p, o.label, plain(v), o.ph); else if (o.t === 'toggle') g = this.toggle(p, o.label, v === true); else if (o.t === 'choice') g = this.choice(p, o.label, o.of, String(v === undefined || v === null ? '' : v).trim()); else if (o.t === 'day') g = this.day(p, o.label, v); else if (o.t === 'ingame') g = this.ingame(p, o.label, v);
      else g = this.pick(p, o.label, { many: o.many, none: o.none, names: o.from(E), quick: o.quick && o.quick(E), value: E.f.linkNames(v) });
      get.push({ o, g, old: o.t === 'pick' ? E.f.linkNames(v) : o.t === 'line' ? plain(v) : g() });
    };
    for (const o of FORMS[type]) add(c, o);
    this.foot(async () => {
      const n = safeName(name()); if (!n && !sess) throw new Error('It needs a name.'); const props = {}, secs = [], all = get.map((x) => [x, x.g()]);
      for (const [x, v] of all) { if (JSON.stringify(v) === JSON.stringify(x.old)) continue; if (x.o.s) secs.push([x.o, v.map((l) => (x.old.includes(l) ? l : this.plugin().tidy.link(l, 'notes')))]); else props[x.o.k] = x.o.t === 'pick' ? (x.o.many ? v.map((y) => `[[${y}]]`) : v.length ? (x.o.from(E).includes(v[0]) || this.app.metadataCache.getFirstLinkpathDest(v[0], f.path) ? `[[${v[0]}]]` : v[0]) : null) : v === '' ? null : v; }
      const num = String(fm.session).padStart(2, '0'), base = sess ? `Session ${num}${n ? ' – ' + n : ''}` : n, dir = f.parent && f.parent.path !== '/' ? f.parent.path : '', target = E.c.join(dir, base + '.md'); if (base !== f.basename && target.toLowerCase() !== f.path.toLowerCase() && this.app.vault.getAbstractFileByPath(target)) throw new Error(`There is already a note called "${base}".`);
      if (sess && 'summary' in props) { const R = secGet(text, /^recap/i); if (R.at >= 0 && R.simple && (!R.items.length || (R.items.length === 1 && plain(R.items[0]) === plain(fm.summary)))) secs.push([{ s: /^recap/i, head: 'Recap' }, props.summary ? [props.summary] : []]); }
      if (type === 'event' && base !== f.basename && 'fc-display-name' in fm) props['fc-display-name'] = base;
      if (secs.length || base !== f.basename) await this.app.vault.process(f, (t) => { for (const [o, v] of secs) t = secSet(t, o.s, o.head, v); const y = (t.match(/^---\n[\s\S]*?\n---\n?/) || [''])[0]; return y + t.slice(y.length).replace(/^(\s*# )(.+)$/m, (m, a, b) => (plain(b) === plain(f.basename) ? a + base : m)); });
      if (Object.keys(props).length) await this.app.fileManager.processFrontMatter(f, (x) => { for (const k in props) x[k] = props[k]; });
      const old = f.basename; if (base !== old) await this.app.fileManager.renameFile(f, target);
      if (sess && base !== old) { const A = E.c.files().find((x) => x.basename === 'Achievements'); if (A && (await this.app.vault.cachedRead(A)).includes(`[[${old}]]`)) await this.app.vault.process(A, (t) => t.split(`[[${old}]]`).join(`[[${base}]]`)); } // Obsidian does not follow links inside blocks
    }, this.isNew ? 'Done' : 'Save');
  }
  plugin() { return this.E.plugin; }
}

class QuoteModal extends FormModal {
  constructor(E, file, q) { super(E.app); this.E = E; this.file = file; this.q = q; }
  onOpen() {
    const E = this.E, c = this.contentEl, q = this.q; this.modalEl.addClass('ale-modal'); this.titleEl.setText(q ? 'Quote' : 'New quote'); const S = sessNames(E);
    const text = this.area(c, 'What was said', q ? q.text : '', 'Trust me, I know a guy.', 2); setTimeout(() => text.el.focus(), 40); const pcs = pcNames(E), who = this.pick(c, 'Who said it', { names: noteNames(E, 'pc', 'npc'), quick: pcs, value: q && q.who ? [q.who] : [] }), at = this.pick(c, 'When', { names: S, quick: S.slice(0, 2), value: q ? (q.sess ? [q.sess] : []) : S.slice(0, 1) });
    const write = async () => { const n = { text: text().replace(/^["“„\s]+|["”“\s]+$/g, ''), who: who()[0] || '', sess: at()[0] || '' }; if (!n.text) throw new Error('What was said?'); const line = quoteLine(n); await this.app.vault.process(this.file, (t) => { if (!q) return t.replace(/\n[-*]\s*$/, '').replace(/\s*$/, '\n') + line + '\n'; const L = t.split('\n'), i = L.indexOf(q.line); if (i < 0) throw new Error('Somebody changed this quote in the meantime. Please open it again.'); L[i] = line; return L.join('\n'); }); };
    this.foot(write, 'Save', q ? [['Delete', async () => { if (!(await confirm(this.app, 'Delete this quote?', '"' + q.text + '"', 'Delete'))) return; await this.app.vault.process(this.file, (t) => { const L = t.split('\n'), i = L.indexOf(q.line); if (i >= 0) L.splice(i, 1); return L.join('\n'); }); this.close(); }, 'mod-warning']] : []);
  }
}

class AchModal extends FormModal {
  constructor(E, file, a) { super(E.app); this.E = E; this.file = file; this.a = a; }
  onOpen() {
    const E = this.E, c = this.contentEl, a = this.a; this.modalEl.addClass('ale-modal'); this.titleEl.setText(a ? 'Achievement' : 'New achievement'); const S = sessNames(E);
    const name = this.line(c, 'Name', a && a.name, 'Not my circus'), desc = this.line(c, 'What for', a && a.what, 'Walk away from a fight that Morgo started'); if (!a) setTimeout(() => name.el.focus(), 40);
    let icon = (a && a.icon) || 'trophy'; const g = h('div', 'ale-icons', this.box(c, 'Icon')), draw = () => { g.innerHTML = ''; (ACH_ICONS.includes(icon) ? ACH_ICONS : [icon, ...ACH_ICONS]).forEach((x) => { const b = h('button', x === icon ? 'is-on' : '', g); b.type = 'button'; b.title = x; setIco(b, x); b.onclick = () => { icon = x; draw(); }; }); }; draw();
    const got = this.toggle(c, 'We have earned it', a && !!a.got), w = h('div', '', c), at = this.pick(w, 'When', { names: S, quick: S.slice(0, 2), value: a && a.got ? [plain(a.got)] : S.slice(0, 1) }), show = () => { w.style.display = got() ? '' : 'none'; }; got.el.onchange = show; show();
    const clean = (x) => x.replace(/\|/g, '/').replace(/\s+/g, ' ').trim(), change = (fn) => this.app.vault.process(this.file, (t) => { const L = t.split('\n'), i = L.findIndex((l) => /^```althas-achievements\s*$/.test(l)); if (i < 0) throw new Error('The achievements page has no althas-achievements block.'); let j = i + 1; while (j < L.length && !/^```/.test(L[j])) j++; const k = a ? L.indexOf(a.line, i) : -1; if (a && (k < 0 || k > j)) throw new Error('Somebody changed this one in the meantime. Please open it again.'); fn(L, k, j); return L.join('\n'); });
    this.foot(async () => { const n = clean(name()); if (!n) throw new Error('It needs a name.'); const s = got() ? at()[0] : '', line = `${n} | ${clean(desc())} | ${icon} | ${got() ? (s ? `[[${s}]]` : 'earned') : ''}`.trimEnd(); await change((L, k, j) => { if (a) L[k] = line; else L.splice(j, 0, line); }); }, 'Save', a ? [['Delete', async () => { if (!(await confirm(this.app, 'Delete this achievement?', a.name, 'Delete'))) return; await change((L, k) => L.splice(k, 1)); this.close(); }, 'mod-warning']] : []);
  }
}

class Edit {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.f = plugin.features; }
  head(text) { const y = (text.match(/^---\n([\s\S]*?)\n---/) || [])[1]; try { return (y && obsidian.parseYaml(y)) || {}; } catch (e) { return {}; } }
  can(type) { return Object.prototype.hasOwnProperty.call(FORMS, type || ''); }
  open(f, isNew, gone) { const m = new NoteModal(this, f, isNew); m.gone = gone; m.open(); }
  // the note is there but Obsidian has not read its properties yet
  async fresh(f, gone) { for (let i = 0; i < 30 && !this.c.fm(f); i++) await new Promise((r) => setTimeout(r, 60)); if (this.can((this.c.fm(f) || {}).type)) this.open(f, true, gone); }
  button(f, type, box) { if (!this.can(type)) return; const b = h('a', 'alt-edit-btn', box, '@pencil Edit'); b.title = 'Change this without the properties'; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); this.open(f); }; }
  async setHolder(f, v) { await this.app.fileManager.processFrontMatter(f, (x) => { x.holder = v ? `[[${v}]]` : null; }); }
  holderMenu(f, e) {
    e.preventDefault(); e.stopPropagation(); const m = new obsidian.Menu(), cur = plain((this.c.fm(f) || {}).holder); for (const n of pcNames(this)) m.addItem((i) => i.setTitle(n).setIcon('user').setChecked(n === cur).onClick(() => this.setHolder(f, n)));
    m.addItem((i) => i.setTitle('Nobody').setIcon('package').setChecked(!cur).onClick(() => this.setHolder(f, ''))); m.addSeparator(); m.addItem((i) => i.setTitle('Someone else, or change more …').setIcon('pencil').onClick(() => this.open(f))); m.showAtMouseEvent(e);
  }
  // a session without live notes
  async newSession() {
    const S = this.c.sessions(), last = S[S.length - 1], n = last ? last.n + 1 : 1, num = String(n).padStart(2, '0'), shared = this.c.sharedRoot(); if (shared === null) { new Notice('Shared folder not found'); return; } const dir = last && last.f.parent ? last.f.parent.path : this.c.join(shared, '01 Sessions'); await this.c.ensureFolder(dir); const base = `Session ${num}`;
    let t = `---\ntype: session\nsession: ${n}\nfc-calendar: Althas\nfc-date: ${this.c.todayIngame() || ''}\nfc-category: sessions\nfc-display-name: Session ${n}\ndate: ${today()}\nlocation:\nnpcs: []\nquests: []\nsummary:\ntags:\n  - session\n---\n# ${base}\n\n`; if (last) t += `> [!quote]- Previously on… [[${last.f.basename}]]\n` + (last.fm.summary ? `> **${last.fm.summary}**\n>\n` : '') + `> ![[${last.f.basename}#Hooks & open threads]]\n\n`;
    const f = await this.app.vault.create(this.c.uniquePath(dir, base), t + '## Recap\n- \n\n## What happened\n- \n\n## Loot / gold\n- \n\n## Hooks & open threads\n- \n'); const leaf = this.app.workspace.getLeaf(false), was = leaf.view && leaf.view.file; await leaf.openFile(f); const body = (x) => x.replace(/^---\n[\s\S]*?\n---\n/, ''), made = body(await this.app.vault.read(f));
    await this.fresh(f, async (saved) => { if (saved || this.app.vault.getAbstractFileByPath(f.path) !== f || body(await this.app.vault.read(f)) !== made) return; if (was && leaf.view.file === f) await leaf.openFile(was); await this.app.vault.trash(f, false); }); // cancelled: no empty session is left behind
  }
  quotesFile(ctx) { return (ctx && this.app.vault.getAbstractFileByPath(ctx.sourcePath)) || this.c.files().find((f) => f.basename === 'Quotes') || null; }
  addQuote() { const f = this.quotesFile(); if (f) new QuoteModal(this, f).open(); else new Notice('No note called "Quotes" found.'); }
  who(p, name) { const f = [...this.f.sharedOf('pc'), ...this.f.sharedOf('npc')].find((x) => x.basename.toLowerCase() === name.toLowerCase() || String((this.c.fm(x) || {}).character_name || '').toLowerCase() === name.toLowerCase()); if (f) this.f.face(p, f, 'is-xs'); else { const d = h('div', 'alf-face is-initials is-xs', p, this.f.initials(name)); d.style.setProperty('--h', hue(name)); } }
  quotesBlock(source, el, ctx) {
    const box = h('div', 'alz', el); let sig = '', only = '';
    const draw = async () => {
      const f = this.quotesFile(ctx); if (!f) return; const t = (await this.app.vault.cachedRead(f)).replace(/^---\n[\s\S]*?\n---\n?/, ''), Q = t.split('\n').map(quoteParse).filter(Boolean).reverse(), s = JSON.stringify([Q, only, [...this.f.sharedOf('pc'), ...this.f.sharedOf('npc')].map((x) => this.f.portraitOf(x))]); if (s === sig) return; sig = s; box.innerHTML = '';
      const count = new Map(); Q.forEach((q) => { if (q.who) count.set(q.who, (count.get(q.who) || 0) + 1); }); if (only && !count.has(only)) only = ''; const bar = h('div', 'alz-bar', box), add = h('button', 'alt-action is-primary', bar); setIco(add, 'plus'); h('span', '', add, 'Add a quote'); add.onclick = () => new QuoteModal(this, f).open();
      if (count.size > 1) [['', 'Everyone', Q.length], ...[...count].sort((a, b) => b[1] - a[1]).map(([n, k]) => [n, n, k])].forEach(([v, l, k]) => { const b = h('button', 'ale-chip' + (v === only ? ' is-on' : ''), bar, `${l} ${k}`); b.onclick = () => { only = v; draw(); }; });
      const g = h('div', 'alz-grid', box); Q.filter((q) => !only || q.who === only).forEach((q) => { const d = h('div', 'alz-card', g); h('div', 'alz-t', d, q.text); const b = h('div', 'alz-by', d); if (q.who) this.who(b, q.who); const n = h('div', '', b); if (q.who) h('b', '', n, q.who); if (q.sess) { const a = h('a', '', n, q.sess.split('/').pop()); a.onclick = (e) => { e.preventDefault(); e.stopPropagation(); this.f.go(q.sess, e); }; } const p = h('button', 'alz-edit', d, '@pencil'); p.title = 'Change'; p.onclick = () => new QuoteModal(this, f, q).open(); });
      if (!Q.length) h('div', 'all-empty', box, 'Nobody has said anything memorable yet.');
    };
    this.f.live(el, ctx, () => { draw().catch(console.error); });
  }
  install() {
    const p = this.plugin; p.registerMarkdownCodeBlockProcessor('althas-quotes', (s, el, ctx) => this.quotesBlock(s, el, ctx)); p.addCommand({ id: 'add-quote', name: 'Add a quote', callback: () => this.addQuote() }); p.addCommand({ id: 'new-session', name: 'Write a session (without live notes)', callback: () => this.newSession().catch(console.error) });
    p.addCommand({ id: 'edit-note', name: 'Change this note with a form', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = f && !this.c.isTemplate(f) && this.can((this.c.fm(f) || {}).type); if (!chk && ok) this.open(f); return !!ok; } });
  }
}

// ===================== Althas calendar: the next session as a Google invitation or as a calendar to subscribe to =====================
const icsText = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsFold = (l) => { const te = new TextEncoder(); let out = '', n = 0; for (const c of l) { const k = te.encode(c).length; if (n + k > 73) { out += '\r\n '; n = 1; } out += c; n += k; } return out; };
// wall clock in a time zone -> UTC
function zoneUtc(day, time, zone) {
  const [Y, M, D] = day.split('-').map(Number), [H, I] = time.split(':').map(Number), want = Date.UTC(Y, M - 1, D, H, I), at = (t) => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(t)).forEach((x) => { p[x.type] = Number(x.value); }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
  let t = want; for (let i = 0; i < 2; i++) t += want - at(t); return new Date(t);
}
const compact = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
class Cal {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; this.c = plugin.companion; this.cards = new Set(); }
  get sync() { return this.plugin.sync; }
  next() {
    const fm = this.c.fm(this.c.partyHome()) || {}, day = String(fm.next_session || '').slice(0, 10); if (!/^\d{4}-\d\d-\d\d$/.test(day)) return null; const time = /^\d\d:\d\d$/.test(fm.next_time || '') ? fm.next_time : '', S = this.c.sessions(), n = S.length ? S[S.length - 1].n + 1 : 1;
    return { day, time, hours: Number(fm.next_hours) || 4, place: String(fm.next_place || ''), zone: fm.next_zone || Intl.DateTimeFormat().resolvedOptions().timeZone, title: `Daggerheart: session ${n}`, about: fm.campaign ? String(fm.campaign) : '' };
  }
  span(e) { if (!e.time) { const d = new Date(e.day + 'T00:00:00Z'), z = new Date(d.getTime() + 864e5); return [compact(d).slice(0, 8), compact(z).slice(0, 8)]; } const a = zoneUtc(e.day, e.time, e.zone); return [compact(a), compact(new Date(a.getTime() + e.hours * 36e5))]; }
  google(e, guests) { const q = new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates: this.span(e).join('/') }); if (e.time) q.set('ctz', e.zone); if (e.about) q.set('details', e.about); if (e.place) q.set('location', e.place); if (guests.length) q.set('add', guests.join(',')); return 'https://calendar.google.com/calendar/render?' + q; }
  ics(e, id, stamp) {
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Althas//Obsidian//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Daggerheart', 'REFRESH-INTERVAL;VALUE=DURATION:PT2H', 'X-PUBLISHED-TTL:PT2H'];
    if (e) { const [a, b] = this.span(e), v = e.time ? '' : ';VALUE=DATE'; L.push('BEGIN:VEVENT', `UID:next-${id.slice(0, 16)}@althas`, 'DTSTAMP:' + stamp, 'LAST-MODIFIED:' + stamp, 'SEQUENCE:' + Math.floor(Date.UTC(+stamp.slice(0, 4), stamp.slice(4, 6) - 1, +stamp.slice(6, 8), +stamp.slice(9, 11), +stamp.slice(11, 13)) / 6e4 - 29e6), `DTSTART${v}:${a}`, `DTEND${v}:${b}`, 'SUMMARY:' + icsText(e.title)); if (e.about) L.push('DESCRIPTION:' + icsText(e.about)); if (e.place) L.push('LOCATION:' + icsText(e.place)); L.push('END:VEVENT'); }
    return L.concat('END:VCALENDAR', '').map(icsFold).join('\r\n');
  }
  get ready() { const s = this.sync; return !!(s && s.on && s.ready && s.desk && s.crypto); }
  get on() { return this.ready && !!this.sync.desk.get('cal'); }
  async id() { return (await this.sync.crypto.name('calendar')).slice(0, 40); }
  async address() { return `${this.sync.host}/cal/${await this.id()}.ics`; }
  async put(text) { const s = this.sync; try { await s.web(`/cal/${await this.id()}.ics`, 'PUT', new TextEncoder().encode(text).buffer); } catch (e) { throw new Error(/ 404$/.test(e.message) ? 'The storage is too old for this. Update it on Cloudflare first.' : 'The storage did not answer. Try again in a moment.'); } }
  async send(force) {
    if (!this.ready || (!force && !this.on)) return; const e = this.next(), h0 = JSON.stringify(e), was = this.sync.desk.get('cal'); if (!force && was && was.h === h0) return; await this.put(this.ics(e, await this.id(), compact(new Date()))); this.sync.tell('cal', { h: h0 });
  }
  async stop() { await this.put(''); this.sync.tell('cal', null); }
  // ---------- finding a date: the question lies in the party's room, every person has an answer of their own ----------
  poll() { const p = this.ready && this.sync.desk.get('poll'); if (!p || !Array.isArray(p.opts)) return null; const n = new Date(), day = new Date(n - n.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), opts = p.opts.filter((o) => o.day >= day); return opts.length ? { ...p, opts } : null; }
  get me() { return this.nameOf(this.plugin.settings.userName || ''); }
  // people may have written the player's name instead of the character's
  nameOf(n) { const low = (x) => String(x || '').trim().toLowerCase(), pc = this.plugin.features.sharedOf('pc').find((f) => low(f.basename) === low(n) || low(plain((this.c.fm(f) || {}).player)) === low(n)); return pc ? pc.basename : /^(dm|gm)$/i.test(String(n).trim()) ? 'DM' : String(n).trim(); }
  votes(p) { const R = new Map(); this.sync.desk.forEach((v, k) => { if (v && k.startsWith(`vote:${p.id}:`)) R.set(k.slice(6 + p.id.length), v); }); return R; }
  vote(p, opt, y) { const k = `vote:${p.id}:${this.me}`, v = { ...(this.sync.desk.get(k) || {}) }; if (v[opt] === y) delete v[opt]; else v[opt] = y; this.sync.tell(k, v); }
  clearPoll() { const D = this.sync.desk; [...D.keys()].filter((k) => k.startsWith('vote:')).forEach((k) => this.sync.tell(k, null)); this.sync.tell('poll', null); }
  ask(o) { this.clearPoll(); const id = Math.random().toString(36).slice(2, 9), p = { id, by: this.me, ...o }; this.sync.tell('poll', p); const v = {}; p.opts.forEach((x) => { v[x.id] = 1; }); this.sync.tell(`vote:${id}:${this.me}`, v); } // whoever suggests a day can make it
  optText(o) { return new Date(o.day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + (o.time ? ', ' + o.time : ''); }
  async take(p, o) { await this.c.setNextSession(o.day, { next_time: o.time || null, next_hours: o.time ? p.hours || 4 : null, next_place: p.place || null, next_zone: o.time ? p.zone : null }); this.clearPoll(); new Notice(`Next session: ${this.optText(o)}`); }
  // draws the open question and keeps it fresh; empty while nobody asks
  card(el, inModal) {
    const box = h('div', 'alk', el); let was = null;
    const draw = () => {
      const p = this.poll(), V = p ? this.votes(p) : null, st = JSON.stringify([p, V && [...V], this.me]); if (st === was) return; was = st; box.innerHTML = ''; box.style.display = p ? '' : 'none'; if (!p) return;
      const pcs = this.plugin.features.sharedOf('pc'), all = [...new Set([...pcs.map((f) => f.basename), 'DM', ...V.keys()])], mine = V.get(this.me) || {}, can = (o) => all.filter((n) => (V.get(n) || {})[o.id] === 1), cant = (o) => all.filter((n) => (V.get(n) || {})[o.id] === 0), best = Math.max(...p.opts.map((o) => can(o).length));
      const top = h('div', 'alk-top', box); setIco(top, 'calendar-search'); h('b', '', top, 'When can we play?'); h('span', 'alk-by', top, `${p.by} asks`); const x = h('button', 'alk-x', top, 'Close'); x.type = 'button'; x.title = 'Stop asking, without choosing a day'; x.onclick = async () => { if (await confirm(this.app, 'Stop asking?', 'The suggested days and all answers are removed for everybody.', 'Stop asking')) this.clearPoll(); };
      for (const o of p.opts) {
        const c = can(o), n = cant(o), r = h('div', 'alk-r' + (c.length === best && best > 1 ? ' is-best' : ''), box), w = h('div', 'alk-w', r); h('b', '', w, this.optText(o)); h('small', '', w, c.length === all.length ? 'Everybody can' : [c.length && 'Can: ' + c.join(', '), n.length && 'Can\'t: ' + n.join(', ')].filter(Boolean).join(' · ') || 'No answers yet');
        const bs = h('div', 'alk-b', r), b = (ic, y, l) => { const on = mine[o.id] === y, q = h('button', 'alk-v' + (on ? ' is-on' : '') + (y ? '' : ' is-no'), bs); q.type = 'button'; setIco(q, ic); q.title = l; q.setAttribute('aria-label', `${this.optText(o)}: ${l}`); q.setAttribute('aria-pressed', String(on)); q.onclick = (e) => { e.stopPropagation(); this.vote(p, o.id, y); draw(); }; };
        b('check', 1, 'I can'); b('x', 0, 'I can\'t'); const t = h('button', 'alk-t', bs, 'Take it'); t.type = 'button'; t.title = 'Make this the next session'; t.onclick = async (e) => { e.stopPropagation(); if (c.length < all.length && !(await confirm(this.app, `Play on ${this.optText(o)}?`, `${all.filter((q) => !c.includes(q)).join(', ')} cannot or did not answer yet.`, 'Take it'))) return; await this.take(p, o); if (inModal) inModal(); };
      }
      const open = all.filter((n) => !p.opts.some((o) => (V.get(n) || {})[o.id] !== undefined)); if (open.length) h('div', 'alk-open', box, 'No answer yet: ' + open.join(', '));
    };
    draw(); const w = () => { if (!box.isConnected && Date.now() - born > 8000) { this.cards.delete(w); return; } draw(); }, born = Date.now(); this.cards.add(w); return () => this.cards.delete(w);
  }
  // somebody asked: say it once
  changed() {
    this.cards.forEach((w) => w()); const p = this.poll(); if (!p || this.sync.status !== 'live' || !this.plugin.settings.userName) return; const seen = this.app.loadLocalStorage('althas-poll'); if (seen === p.id) return; this.app.saveLocalStorage('althas-poll', p.id); if (p.by === this.me || this.votes(p).has(this.me)) return;
    const n = new Notice(`${p.by} asks when you can play. Click to answer.`, 15000), e = n.noticeEl || n.messageEl; if (e) e.addEventListener('click', () => new NextModal(this).open());
  }
  later() { clearTimeout(this._t); this._t = setTimeout(() => this.send().catch((e) => console.warn('Althas calendar', e)), 3000 + Math.random() * 5000); }
  install() { const p = this.plugin; p.registerEvent(this.app.metadataCache.on('changed', (f) => { if (f.basename === 'Home (Party)' || (this.c.fm(f) || {}).type === 'session') this.later(); })); p.register(() => clearTimeout(this._t)); this.sync.watchers.add(() => { this.changed(); if (this.sync.status === 'live' && !this._once) { this._once = true; this.later(); } }); p.addCommand({ id: 'next-session', name: 'Next session: date and invitation', callback: () => new NextModal(this).open() }); p.addCommand({ id: 'find-date', name: 'Find a date for the next session', checkCallback: (chk) => { if (!chk && this.ready) (this.poll() ? new NextModal(this) : new AskModal(this)).open(); return this.ready; } }); }
}
class NextModal extends FormModal {
  constructor(cal) { super(cal.app); this.cal = cal; }
  onOpen() {
    const c = this.contentEl, C = this.cal, fm = C.c.fm(C.c.partyHome()) || {}; this.modalEl.addClass('ale-modal'); this.titleEl.setText('When do we play next?'); if (C.poll()) this.off = C.card(c, () => { this.sure = true; this.close(); });
    const r = h('div', 'ale-row', c), day = this.day(r, 'Day', fm.next_session), t = h('input', 'ale-in', this.box(r, 'From')), n = h('input', 'ale-in', this.box(r, 'Hours')); t.type = 'time'; t.value = fm.next_time || ''; n.type = 'number'; n.min = 1; n.max = 24; n.step = 0.5; n.value = Number(fm.next_hours) || 4; const place = this.line(c, 'Where', fm.next_place, 'At Paul\'s, or a link');
    const save = async () => { if (!day()) throw new Error('Pick a day first.'); await C.c.setNextSession(day(), { next_time: t.value || null, next_hours: t.value ? Number(n.value) || 4 : null, next_place: place() || null, next_zone: t.value ? Intl.DateTimeFormat().resolvedOptions().timeZone : null }); }, now = () => { const e = C.next() || { title: 'Daggerheart', about: String(fm.campaign || '') }; return Object.assign(e, { day: day(), time: t.value, hours: Number(n.value) || 4, place: place(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }); };
    const err = h('div', 'ale-err', c), run = (fn) => async () => { err.textContent = ''; try { await fn(); } catch (e) { err.textContent = e.message; } }, act = (p, ic, l, fn, cta) => { const b = h('button', 'alt-action' + (cta ? ' is-primary' : ''), p); b.type = 'button'; setIco(b, ic); h('span', '', b, l); b.onclick = run(fn); return b; };
    if (C.ready && !C.poll()) { const Q = h('div', 'alk-ask', c); h('span', '', Q, 'Not sure when yet?'); const b = h('button', 'alt-action', Q); b.type = 'button'; setIco(b, 'calendar-search'); h('span', '', b, 'Ask the others'); b.onclick = () => { this.sure = true; this.close(); new AskModal(C).open(); }; }
    const A = h('div', 'ale-part', c); h('h4', '', A, 'Invite everybody'); const mails = this.line(A, '', C.plugin.settings.guests || '', 'paul@…, jonas@…'); h('p', 'ale-soft', A, 'The e-mail addresses stay on this computer. Google Calendar opens with everything filled in, there you press Save and Send.');
    act(h('div', 'alt-actions', A), 'calendar-plus', 'Invite with Google Calendar', async () => { const G = mails().split(/[\s,;]+/).filter(Boolean), bad = G.find((x) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)); if (bad) throw new Error(`"${bad}" is not an e-mail address.`); await save(); C.plugin.settings.guests = G.join(', '); await C.plugin.saveSettings(); window.open(C.google(now(), G)); });
    const B = h('div', 'ale-part', c), sub = async () => {
      B.innerHTML = ''; h('h4', '', B, 'Or subscribe once'); if (!C.ready) { h('p', 'ale-soft', B, 'For this you have to be connected to the party (the cloud at the bottom right).'); return; }
      if (!C.on) { h('p', 'ale-soft', B, 'One address for the whole party. Whoever subscribes always has the next session in their calendar. Day, time and place are then readable for anybody who knows the address, the notes stay encrypted.'); act(h('div', 'alt-actions', B), 'rss', 'Make the address', async () => { if (day()) await save(); await syncWait(400); await C.send(true); await sub(); }); return; }
      const url = await C.address(), web = url.replace(/^https?:/, 'webcal:'); h('p', 'ale-soft', B, 'Everybody subscribes once. After that new dates arrive by themselves. Google looks for changes only a few times a day.'); const row = h('div', 'alt-actions', B);
      act(row, 'copy', 'Copy address', async () => { await (window.activeWindow || window).navigator.clipboard.writeText(url); new Notice('Address copied. Send it to the others.'); }, true); act(row, 'calendar-plus', 'Google', () => { window.open('https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(web)); }); act(row, 'calendar', 'Apple, Outlook', () => { window.open(web); }); const off = act(row, 'x', 'Turn off', async () => { await C.stop(); await sub(); }); off.classList.add('is-link');
    }; sub().catch(console.error);
    this.foot(save, 'Save', fm.next_session ? [['No date', async () => { await C.c.setNextSession(''); this.close(); }]] : []);
  }
  onClose() { if (this.off) this.off(); super.onClose(); }
}
class AskModal extends FormModal {
  constructor(cal) { super(cal.app); this.cal = cal; }
  onOpen() {
    const c = this.contentEl, C = this.cal, fm = C.c.fm(C.c.partyHome()) || {}, R = []; this.modalEl.addClass('ale-modal'); this.titleEl.setText('Suggest a few days'); h('p', 'ale-soft', c, 'Everybody sees them on the start page and taps what works. Then one of you takes a day, and it is set.');
    const list = h('div', 'alk-list', c), iso = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), add = (day) => {
      const r = h('div', 'alk-opt', list), d = h('input', 'ale-in', r), t = h('input', 'ale-in', r), x = h('button', 'alk-del', r), o = { d, t }; d.type = 'date'; d.value = day || ''; d.setAttribute('aria-label', 'Day'); t.type = 'time'; t.value = R.length ? R[R.length - 1].t.value : fm.next_time || ''; t.setAttribute('aria-label', 'From'); x.type = 'button'; setIco(x, 'x'); x.setAttribute('aria-label', 'Remove this day'); x.onclick = () => { R.splice(R.indexOf(o), 1); r.remove(); }; R.push(o); return d;
    };
    // the usual weekday, after the last known date
    const last = /^\d{4}-\d\d-\d\d/.test(fm.next_session || '') ? new Date(String(fm.next_session).slice(0, 10) + 'T00:00') : null, today = new Date(); today.setHours(0, 0, 0, 0); if (last) { const d = new Date(last); do d.setDate(d.getDate() + 7); while (d < today); for (let i = 0; i < 3; i++) { add(iso(d)); d.setDate(d.getDate() + 7); } } else { add(); add(); }
    const more = h('button', 'ale-chip is-more', c, 'Another day'); more.type = 'button'; more.onclick = () => { const L = R.length && R[R.length - 1].d.value, d = L ? new Date(L + 'T00:00') : null; if (d) d.setDate(d.getDate() + 1); add(d ? iso(d) : '').focus(); };
    const row = h('div', 'ale-row alk-more', c), n = h('input', 'ale-in', this.box(row, 'Hours')); n.type = 'number'; n.min = 1; n.max = 24; n.step = 0.5; n.value = Number(fm.next_hours) || 4; const place = this.line(row, 'Where', fm.next_place, 'At Paul\'s, or a link');
    this.foot(async () => {
      const seen = new Set(), O = R.filter((o) => o.d.value).map((o) => ({ day: o.d.value, time: o.t.value })).filter((o) => { const k = o.day + o.time; return seen.has(k) ? false : seen.add(k); }).sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time)); if (!O.length) throw new Error('Pick at least one day.'); if (O.some((o) => o.day < iso(today))) throw new Error('One of the days is already over.'); if (!C.ready) throw new Error('For this you have to be connected to the party.');
      if (C.poll() && !(await confirm(this.app, 'Ask again?', `${C.poll().by} is already asking. The days and answers so far would be replaced.`, 'Replace'))) return false;
      C.ask({ opts: O.map((o, i) => ({ id: 'o' + i, ...o })), hours: Number(n.value) || 4, place: place(), zone: Intl.DateTimeFormat().resolvedOptions().timeZone }); new Notice('Asked. The answers appear on the start page.');
    }, 'Ask the others');
  }
}

// ===================== Althas safety copies: look at an older version of a note and bring it back =====================
// Lines as people read them: cards of a canvas and stored entries of a map or board by their name, everything else as written
function safeLines(text, ext) {
  if (ext === 'canvas') { try { const c = JSON.parse(text || '{}'); return (c.nodes || []).map((n) => plain(n.label || n.text || String(n.file || '').split('/').pop() || 'Card').slice(0, 160)).concat((c.edges || []).length ? [`${c.edges.length} lines between cards`] : []); } catch (e) { return ['This canvas cannot be shown here.']; } }
  return String(text || '').split('\n').map((l) => { if (!/^\s*\{"/.test(l)) return l; try { const o = JSON.parse(l), n = o.label || o.name || o.title || o.text || o.q; return `Entry${typeof n === 'string' && n ? ': ' + plain(n).slice(0, 120) : ''}`; } catch (e) { return 'Entry'; } });
}
// now -> old: what comes back (+), what goes away (-), what stays (=)
function safeDiff(now, old) {
  let a = 0; while (a < now.length && a < old.length && now[a] === old[a]) a++; let z = 0; while (z < now.length - a && z < old.length - a && now[now.length - 1 - z] === old[old.length - 1 - z]) z++;
  const N = now.slice(a, now.length - z), O = old.slice(a, old.length - z), out = now.slice(0, a).map((l) => ['=', l]), n = N.length, m = O.length;
  if (n * m > 6e6) { N.forEach((l) => out.push(['-', l])); O.forEach((l) => out.push(['+', l])); } else {
    const T = new Uint16Array((n + 1) * (m + 1)), w = m + 1; for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i * w + j] = N[i] === O[j] ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    let i = 0, j = 0; while (i < n || j < m) { if (i < n && j < m && N[i] === O[j]) { out.push(['=', N[i]]); i++; j++; } else if (i < n && (j >= m || T[(i + 1) * w + j] >= T[i * w + j + 1])) out.push(['-', N[i++]]); else out.push(['+', O[j++]]); }
  }
  return out.concat(now.slice(now.length - z).map((l) => ['=', l]));
}
class Safe {
  constructor(plugin) { this.plugin = plugin; this.app = plugin.app; }
  get dir() { return this.plugin.sync.safe; }
  async list(d) { const A = this.app.vault.adapter; return (await A.exists(d)) ? A.list(d) : { files: [], folders: [] }; }
  // every daily copy: [{ day, files: Map(note path -> where the copy lies) }], newest first
  async days() {
    const R = []; for (const d of (await this.list(this.dir + '/days')).folders.sort().reverse()) { const files = new Map(), walk = async (p) => { const l = await this.list(p); l.files.forEach((f) => files.set(f.slice(d.length + 1), f)); for (const x of l.folders) await walk(x); }; await walk(d); R.push({ day: d.split('/').pop(), files }); } return R;
  }
  when(day) { const d = new Date(day + 'T00:00'), t = new Date(); t.setHours(0, 0, 0, 0); const n = Math.round((t - d) / 864e5); return n === 0 ? 'Start of today' : n === 1 ? 'Yesterday' : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  async versions(path) {
    const A = this.app.vault.adapter, name = path.split('/').pop(), V = [];
    for (const d of await this.days()) { const same = [...d.files.keys()].filter((p) => p.split('/').pop() === name), hit = d.files.has(path) ? path : same.length === 1 ? same[0] : null; if (hit) V.push({ label: this.when(d.day), at: new Date(d.day + 'T00:00').getTime(), file: d.files.get(hit) }); }
    for (const [why, say] of [['before restore', 'before bringing back'], ['before sync', 'before syncing']]) for (const f of (await this.list(`${this.dir}/${why}`)).files) {
      const m = f.split('/').pop().match(/^(\d{4}-\d\d-\d\d) (\d\d)-(\d\d)-(\d\d) (.+)$/); if (!m || m[5] !== name) continue; const t = new Date(`${m[1]}T${m[2]}:${m[3]}:${m[4]}Z`); V.push({ label: t.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ', ' + say, at: t.getTime(), file: f });
    }
    V.sort((x, y) => y.at - x.at); const out = []; for (const v of V.slice(0, 30)) { v.text = await A.read(v.file); out.push(v); } return out;
  }
  // notes that lie in a copy and nowhere else any more; a renamed or moved note is not gone
  async gone() {
    const have = new Set(this.app.vault.getFiles().map((f) => f.name)), G = new Map(); for (const d of await this.days()) for (const [p, file] of d.files) { if (have.has(p.split('/').pop()) || G.has(p)) continue; G.set(p, { path: p, day: d.day, file }); } return [...G.values()];
  }
  async back(path, text) {
    const V = this.app.vault, f = V.getAbstractFileByPath(path);
    if (f instanceof TFile) { await this.plugin.sync.keep(path, await V.read(f), 'before restore'); await V.process(f, () => text); return f; }
    const dir = path.split('/').slice(0, -1); for (let i = 1; i <= dir.length; i++) { const p = dir.slice(0, i).join('/'); if (!V.getAbstractFileByPath(p)) await V.createFolder(p).catch(() => {}); } return V.create(path, text);
  }
  can(f) { const s = this.plugin.sync, r = this.plugin.companion.privateRoot(); return f instanceof TFile && ['md', 'canvas'].includes(f.extension) && (s.inside(f.path) || (r !== null && f.path.startsWith(r + '/'))); }
  install() {
    const p = this.plugin; p.registerEvent(this.app.workspace.on('file-menu', (menu, f) => { if (this.can(f)) menu.addItem((i) => i.setTitle('Older versions').setIcon('history').setSection('info').onClick(() => new VersionsModal(this, f.path).open())); }));
    p.addCommand({ id: 'older-versions', name: 'Older versions of this note', checkCallback: (chk) => { const f = this.app.workspace.getActiveFile(), ok = this.can(f); if (!chk && ok) new VersionsModal(this, f.path).open(); return ok; } });
    p.addCommand({ id: 'deleted-notes', name: 'Bring back a deleted note', callback: () => new GoneModal(this).open() });
    p.registerInterval(window.setInterval(() => { const s = p.sync; if (s && s.on && s.status === 'live') s.backup().catch((e) => console.warn('Althas backup', e)); }, 36e5)); // Obsidian may stay open for days
  }
}
class VersionsModal extends Modal {
  constructor(safe, path, only) { super(safe.app); this.s = safe; this.path = path; this.only = only; }
  onOpen() { this.modalEl.addClass('ale-modal', 'als-modal'); this.titleEl.setText(this.path.split('/').pop().replace(/\.\w+$/, '')); h('p', 'ale-soft', this.contentEl, 'Looking …'); this.load().catch((e) => { console.error(e); this.contentEl.empty(); h('p', 'ale-soft', this.contentEl, 'The copies could not be read.'); }); }
  onClose() { this.contentEl.empty(); }
  async load() {
    const c = this.contentEl, S = this.s, V = this.app.vault, f = V.getAbstractFileByPath(this.path), now = f instanceof TFile ? await V.read(f) : null, L = []; let last = now;
    for (const v of await S.versions(this.path)) if (v.text !== now && v.text !== last) { L.push(v); last = v.text; }
    c.empty(); if (!L.length) { h('p', 'ale-soft', c, 'There is no older version that differs from this one. Copies are made once a day, on every computer that is connected, and kept for seven days.'); return; }
    let cur = L[0]; const chips = h('div', 'ale-chips', c), sum = h('p', 'ale-soft als-sum', c), pane = h('div', 'als-pane', c), ext = this.path.split('.').pop();
    const draw = () => {
      chips.innerHTML = ''; L.forEach((v) => { const b = h('button', 'ale-chip' + (v === cur ? ' is-on' : ''), chips, v.label); b.type = 'button'; b.onclick = () => { cur = v; draw(); }; });
      pane.innerHTML = ''; const old = safeLines(cur.text, ext); if (now === null) { sum.textContent = 'This note is deleted at the moment.'; old.forEach((l) => h('div', 'als-l', pane, l || ' ')); return; }
      const D = safeDiff(safeLines(now, ext), old), n = (k) => D.filter(([x, l]) => x === k && l.trim()).length, li = (k) => `${k} line${k === 1 ? '' : 's'}`, a = n('+'), z = n('-');
      sum.innerHTML = ''; h('span', 'als-in', sum, li(a) + (a === 1 ? ' comes back' : ' come back')); h('span', '', sum, ' · '); h('span', 'als-out', sum, li(z) + (z === 1 ? ' goes away' : ' go away'));
      const near = D.map((_, i) => D.slice(Math.max(0, i - 2), i + 3).some(([k]) => k !== '=')); let skip = 0; const gap = () => { if (skip) h('div', 'als-gap', pane, `${li(skip)} the same`); skip = 0; };
      D.forEach(([k, l], i) => { if (!near[i]) { skip++; return; } gap(); const r = h('div', 'als-l' + (k === '+' ? ' is-in' : k === '-' ? ' is-out' : ''), pane, l || ' '); if (k !== '=') r.setAttribute('aria-label', k === '+' ? 'Comes back' : 'Goes away'); }); gap();
    };
    draw(); const foot = h('div', 'ale-foot', c), cp = h('button', '', foot, 'Copy text'); cp.onclick = async () => { await (window.activeWindow || window).navigator.clipboard.writeText(cur.text); new Notice('Copied. Paste the part you need.'); }; h('span', 'ale-gap', foot); const no = h('button', '', foot, 'Cancel'), ok = h('button', 'mod-cta', foot, 'Bring it back'); no.onclick = () => this.close();
    ok.onclick = async () => { if (ok.disabled) return; ok.disabled = true; try { const nf = await S.back(this.path, cur.text); this.close(); if (now === null) await this.app.workspace.getLeaf(false).openFile(nf); new Notice(now === null ? 'The note is back.' : 'The older version is back. What was there before is kept under "Older versions".', 8000); } catch (e) { console.error(e); new Notice('That did not work. Nothing was changed.'); ok.disabled = false; } };
  }
}
class GoneModal extends Modal {
  constructor(safe) { super(safe.app); this.s = safe; }
  onOpen() { this.modalEl.addClass('ale-modal', 'als-modal'); this.titleEl.setText('Deleted notes'); const c = this.contentEl; h('p', 'ale-soft', c, 'Looking …'); this.s.gone().then((G) => { c.empty(); if (!G.length) { h('p', 'ale-soft', c, 'Nothing has been deleted in the last seven copies.'); return; } h('p', 'ale-soft', c, 'Click a note to read it and to bring it back.'); const l = h('div', 'als-list', c); G.forEach((g) => { const b = h('button', 'als-row', l), P = g.path.split('/'); b.type = 'button'; h('b', '', b, P.pop().replace(/\.md$/, '')); h('small', '', b, `${P.join(' / ')} · last seen: ${this.s.when(g.day).toLowerCase()}`); b.onclick = () => { this.close(); new VersionsModal(this.s, g.path).open(); }; }); }).catch((e) => { console.error(e); c.empty(); h('p', 'ale-soft', c, 'The copies could not be read.'); }); }
  onClose() { this.contentEl.empty(); }
}

// ===================== Althas settings =====================
const sizeText = (b) => (b >= 1e9 ? (b / 1e9).toFixed(2) + ' GB' : b >= 1e6 ? (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + ' MB' : Math.max(b ? 1 : 0, Math.round(b / 1e3)) + ' KB');
const FREE_SPACE = 5e9; // Cloudflare, free plan, all storages of the account together
class AlthasMapSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  hide() { if (this.w) this.plugin.sync.watchers.delete(this.w); this.w = null; this.containerEl.empty(); }
  display() {
    const p = this.plugin, s = p.settings, C = p.companion, S = p.sync, c = this.containerEl; if (this.w) S.watchers.delete(this.w); c.empty(); c.addClass('alo');
    const head = (t) => new Setting(c).setName(t).setHeading(), save = () => p.saveSettings(), cmd = (id) => { this.app.setting.close(); this.app.commands.executeCommandById(p.manifest.id + ':' + id); };
    const tog = (key, name, desc, after) => new Setting(c).setName(name).setDesc(desc).addToggle((t) => t.setValue(s[key] !== false).onChange(async (v) => { s[key] = v; await save(); if (after) after(v); }));
    const open = (n) => { const f = C.files().find((x) => x.basename === n); if (f) { this.app.setting.close(); C.open(f.path); } else new Notice(`No note called "${n}" found.`); };

    // version and updates
    const up = new Setting(c).setName('Althas ' + p.manifest.version).setDesc('Looking for updates …'); up.settingEl.addClass('alo-top'); let found = null, btn;
    const look = async () => { btn.setDisabled(true); up.setDesc('Looking for updates …'); try { found = await p.checkUpdate('ask'); up.setDesc(found ? `Version ${found.version} is out.` : 'You have the newest version.'); btn.setButtonText(found ? 'Update to ' + found.version : 'Check again'); if (found) btn.setCta(); } catch (e) { found = null; up.setDesc(e.message); btn.setButtonText('Try again'); } btn.setDisabled(false); };
    up.addButton((b) => { btn = b; b.setButtonText('Check again').onClick(async () => { if (!found) return look(); b.setDisabled(true); b.setButtonText('Installing …'); try { await found.install(); } catch (e) { up.setDesc(e.message); b.setDisabled(false); b.setButtonText('Try again'); } }); }); look();
    const news = h('details', 'alo-news', c); h('summary', '', news, 'What is new'); const nb = h('div', '', news); news.addEventListener('toggle', async () => { if (!news.open || nb.childElementCount) return; nb.textContent = 'Loading …'; try { const t = (await obsidian.requestUrl({ url: 'https://raw.githubusercontent.com/echoisablub/althas-obsidian/main/CHANGELOG.md?t=' + Date.now(), throw: true })).text, parts = t.split(/^## /m).slice(1, 7); nb.innerHTML = ''; for (const x of parts) { const [v, ...L] = x.trim().split('\n'); h('b', '', nb, v); const u = h('ul', '', nb); L.filter((l) => /^- /.test(l)).forEach((l) => h('li', '', u, l.slice(2))); } } catch (e) { nb.innerHTML = ''; nb.append('Could not be loaded. Are you online?'); } });

    head('You');
    new Setting(c).setName('Your name').setDesc('Your character, or DM. The others see it on the map and next to your cursor.').addText((t) => t.setPlaceholder('e.g. Pulke').setValue(s.userName).onChange(async (v) => { s.userName = v.trim(); await save(); }));
    new Setting(c).setName('My colours').setDesc('Only for you, on this computer.').addButton((b) => b.setButtonText('Choose').onClick(() => new SchemeModal(this.app, p.scheme).open()));
    new Setting(c).setName('Private folder').setDesc('Found by itself: ' + (C.privateRoot() || 'none yet') + '. Only fill this in if it is the wrong one.').addText((t) => t.setPlaceholder('e.g. Pulke').setValue(s.privateFolder || '').onChange(async (v) => { s.privateFolder = v.trim(); await save(); }));

    head('Party');
    const st = new Setting(c).setName('Sync').addButton((b) => b.setButtonText('Open').setCta().onClick(() => new SyncModal(S).open())), T = { live: 'Everything is synced', busy: 'Syncing', connecting: 'Connecting', offline: 'Offline. Your notes are kept and sent later', stopped: 'Stopped', off: 'Not connected. Press Open and paste your invite' };
    const store = new Setting(c).setName('Storage'), bar = h('div', 'alo-bar', store.infoEl), fill = h('i', '', bar), more = h('div', 'setting-item-description', store.infoEl); bar.style.display = 'none'; let asked = false;
    const full = async () => {
      if (asked) return; asked = true; store.setDesc('Asking …'); more.textContent = ''; try {
        const u = await S.usage(), q = u.total / FREE_SPACE; store.setDesc(`${sizeText(u.total)} of ${sizeText(FREE_SPACE)} used (${q < 0.01 ? 'less than 1' : Math.round(q * 100)} %)`); bar.style.display = ''; fill.style.width = Math.max(0.6, Math.min(100, q * 100)) + '%'; bar.toggleClass('is-high', q > 0.7); bar.toggleClass('is-full', q > 0.9);
        more.textContent = `Notes ${sizeText(u.notes)} · ${u.pictures} pictures and files ${sizeText(u.files)}` + (u.rooms ? ` · ${u.rooms} private folder${u.rooms > 1 ? 's' : ''} ${sizeText(u.priv)}` : '') + (q > 0.7 ? '. It is getting full: big pictures and PDFs take the most room.' : u.biggest > 8e8 ? '. One folder alone is close to 1 GB, that may be the limit for a single one.' : '');
      } catch (e) { store.setDesc(e.message); bar.style.display = 'none'; }
    };
    store.addExtraButton((b) => b.setIcon('refresh-cw').setTooltip('Look again').onClick(() => { asked = false; full(); })).addButton((b) => b.setButtonText('Cloudflare').setTooltip('For whoever set it up: use per day and all details').onClick(() => window.open('https://dash.cloudflare.com/?to=/:account/workers/durable-objects')));
    new Setting(c).setName('Safety copies').setDesc('Once a day on this computer, for seven days. Older versions of a note are in its menu (three dots at the top right).').addButton((b) => b.setButtonText('Deleted notes').onClick(() => new GoneModal(p.safe).open()));
    const draw = () => { const who = S.on ? S.names() : []; st.setDesc((T[S.status] || T.off) + (S.status === 'live' ? (who.length ? ', together with ' + who.join(', ') : '. Nobody else is here right now') : '') + '.'); store.settingEl.toggle(!!S.config()); if (S.status === 'live') full(); else if (!asked) store.setDesc('Shows up as soon as you are connected.'); }; this.w = draw; S.watchers.add(draw); draw();
    const N = p.cal.next(); new Setting(c).setName('Next session').setDesc((N ? new Date(N.day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + (N.time ? ', ' + N.time : '') : 'No date yet') + '. Invitations and the calendar to subscribe to are in here, too.').addButton((b) => b.setButtonText(N ? 'Change' : 'Set').onClick(() => new NextModal(p.cal).open()));

    head('Look');
    tog('headers', 'Pretty note headers', 'Picture, badges and links at the top of people, places, sessions, quests …', () => { document.querySelectorAll('.alt-header').forEach((e) => e.remove()); C.applyHeaders(false); });
    tog('moods', 'Nation moods', 'Notes take the colour of their nation, with a little snow, sparks or leaves on the picture.');
    tog('readPages', 'Open finished pages for reading', 'Home pages, map, cards and sheets open in reading view. The pencil at the top right switches to editing.');
    tog('tidy', 'Slim sidebar', 'Only home, live notes, quick note and new on the left. The three dots bring everything back.', () => p.tidy.ribbon());
    tog('fog', 'Fog on the map', 'Hides places nobody has been to yet. Only changes your own view.');
    tog('showLabels', 'Names on the map', 'Shows the labels next to the markers.');

    head('Done for you');
    tog('askNewNotes', 'Ask what a new note is', 'Click a link to a note that does not exist yet, choose person, place, quest …, and it lands in the right folder.');
    tog('autoProps', 'Fill in properties', 'Sessions get their people, places and quests from the links in the text. People get first and last seen, places get visited.');
    tog('autoRelations', 'New people on the relations canvas', 'They appear next to their nation.');
    tog('autoPrivate', 'Make my private area', 'If you have no private folder yet, it is made with your name.');

    head('Website');
    if (C.canPublish()) new Setting(c).setName('Publish now').setDesc(s.lastPublish ? 'Last time: ' + new Date(s.lastPublish).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Not published from this computer yet.').addButton((b) => b.setButtonText('Publish').onClick(() => { this.app.setting.close(); C.publishWebsite(true).catch(console.error); }));
    tog('autoPublishFlags', 'Put new world notes on the website', 'People, places, nations, events, lore, quests and loot from Shared, unless they are kept off the website. Sessions, secrets and private folders never.');
    if (C.canPublish()) tog('autoPublish', 'Publish by itself', 'Every 20 minutes and after a session, if something changed.');

    head('Help');
    new Setting(c).setName('Guide').setDesc('How everything works, and all buttons and shortcuts.').addButton((b) => b.setButtonText('Open').onClick(() => open('README – Setup')));
    new Setting(c).setName('Something does not work?').setDesc('Copies version and status, without names, notes or keys. Send it along with a screenshot.').addButton((b) => b.setButtonText('Copy details').onClick(async () => {
      const cfg = S.config(), P = this.app.plugins, L = [`Althas ${p.manifest.version}`, `Obsidian ${obsidian.apiVersion || '?'}, ${obsidian.Platform && obsidian.Platform.isMacOS ? 'Mac' : obsidian.Platform && obsidian.Platform.isWin ? 'Windows' : obsidian.Platform && obsidian.Platform.isMobile ? 'mobile' : 'other'}`, `Sync: ${S.status}${S.detail ? ' (' + S.detail + ')' : ''}${cfg ? '' : ', no party'}`, `Shared folder: ${C.sharedRoot() === null ? 'missing' : 'found'}, private folder: ${C.privateRoot() === null ? 'missing' : 'found'}, ready: ${C.settled()}`, `Notes: ${this.app.vault.getMarkdownFiles().length}, too big to sync: ${S.big.length}`, `Plugins: ${[...(P.enabledPlugins || [])].map((x) => x + ' ' + ((P.manifests[x] || {}).version || '')).join(', ')}`];
      await (window.activeWindow || window).navigator.clipboard.writeText(L.join('\n')); new Notice('Copied.');
    }));
  }
}

module.exports = AlthasMapPlugin;
module.exports._test = { secGet, secSet, quoteParse, quoteLine, zoneUtc, Cal, parseData, serialize, writeBlock, ensureDefaults, MapView, fmtDate, Companion, FinishModal, DateModal, KindModal, Features, More, Table, Lists, Frame, Web, Persona, Mood, Scheme, Tidy, Briefs, QuickModal, Sync, SyncModal, ShareModal, parseInvite, syncApplyDiff, syncLines, syncTidy, syncText, Yjs, addUnder, ttsTile, ttsObj, ttsBanner, ttsScribe, ttsLetter, ttsImage, TTS_BASE, LUA_LETTER, LUA_SCRIBE, CHAR_ICONS, PosterModal, SellModal };
