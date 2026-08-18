!function(){try{var e="u">typeof window?window:"u">typeof global?global:"u">typeof globalThis?globalThis:"u">typeof self?self:{};e.SENTRY_RELEASE={id:"98c427b6ccb3a9a24acc41c92dd9ff6de11d524e"};var t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="79036231-d10b-42a7-98fb-e5bfe9094f0e",e._sentryDebugIdIdentifier="sentry-dbid-79036231-d10b-42a7-98fb-e5bfe9094f0e")}catch{}}(),(globalThis.webpackChunk_twitter_responsive_web=globalThis.webpackChunk_twitter_responsive_web||[]).push([[3848],{902792(e,t,r){"use strict";let n,a;r.d(t,{cK:()=>eO,Q3:()=>aQ,oO:()=>a2,TR:()=>a3,EH:()=>a5,Kh:()=>es,CT:()=>x,tT:()=>ei,qQ:()=>H,fA:()=>M,Fo:()=>eu,c_:()=>a9});var o,i,l,d,s,c,u,f,m,g,p,h,b,$,v=r(665723),y=r(722155);let w=["div","span","button","input","textarea","select","a","p","img","video","dialog","table","tbody","colgroup","col","td","tr","option","fieldset","form","label","legend","h2","br","style","svg","circle","rect","text"],j=new Proxy({},{get(e,t){if("symbol"==typeof t)return;let r=e[t];if(r)return r;if(w.includes(t))return r=(0,y.forwardRef)(({className:e,...r},n)=>(0,y.createElement)(t,{...r,ref:n,className:`jf-element ${e||""}`.trim()})),e[t]=r,r;throw Error(`Tag '${t}' is not allowlisted. Allowed tags: ${w.join(", ")}`)}}),x={create_passkey:12,get_castle_token:11,load_timeline:3,open_account:8,open_email:7,open_legacy_sign_in_flow:9,passkey_login:10,peek_user_profile_picture_from_address_book:4,prelude_sdk_fetch:13,public_key_auth:6,remove_account_from_recent:5,save_credentials:1,two_factor_auth:14,video_prefetch:2},_=()=>BigInt(Math.floor(1e8*Math.random())),k=(e,t,r=_())=>{let n,a=e,o=t,i=(e,t=Date.now())=>{o&&t<o||(a=e,o=t,n?.dispatchEvent(new Event("set")))};return{id:r,get value(){return a},set:i,update:e=>i(e(a)),subscribe:e=>{n=n??new EventTarget;let t=()=>e(a);return n.addEventListener("set",t),()=>n?.removeEventListener("set",t)}}},C=(e,t)=>{let[r,n]=e;switch(r){case 0:case 4:return n.id.toString();case 2:case 3:case 1:return`${t??n.id}${n.key}`;case 5:return`${t??n.id}toint`;case 6:return`${t??n.id}tostr`;case 7:return`${t??n.id}${n.key}field`;case 8:return`${t??n.id}${n.key}error`;case 9:return`${t??n.id}status`;case 10:return`${t??n.id}url`;case 11:return`${t??n.id}values`;default:throw Error(`refKey: unknown atom ref kind ${String(r)}`)}},S=e=>N(e)<<16>>16,N=e=>0|A(E(e)),U=(e,t)=>F.hashWithSeed(e,t??0n),E=e=>new TextEncoder().encode(e),A=(n=(e,t)=>(65535&e)*t+(((e>>>16)*t&65535)<<16),a=(e,t)=>e<<t|e>>>32-t,(e,t=0)=>{var r;let o,i=e.length,l=i%4,d=i-l,s=t||0,c=0,u=0;for(u=0;u<d;u+=4)c=a(c=n(c=255&e[u]|(255&e[u+1])<<8|(255&e[u+2])<<16|(255&e[u+3])<<24,0xcc9e2d51),15),s^=c=n(c,0x1b873593),s=n(s=a(s,13),5)+0xe6546b64;return c=0,l>=3&&(c^=(255&e[u+2])<<16),l>=2&&(c^=(255&e[u+1])<<8),l>=1&&(c^=255&e[u],c=a(c=n(c,0xcc9e2d51),15),s^=c=n(c,0x1b873593)),s^=i,o=r=s,o^=o>>>16,o=n(o,0x85ebca6b),o^=o>>>13,o=n(o,0xc2b2ae35),(s=o^=o>>>16)>>>0}),F={MASK_64:0xffffffffffffffffn,k0:BigInt("0xc3a5c85c97cb3127"),k1:BigInt("0xb492b66fbe98f273"),k2:BigInt("0x9ae16a3b2f90404f"),rotr64(e,t){let r=BigInt(e),n=BigInt(t);return(r>>n|r<<64n-n)&this.MASK_64},shiftmix(e){let t=BigInt(e);return(t^t>>47n)&this.MASK_64},fetch64:(e,t)=>new DataView(new Uint8Array(e).buffer).getBigUint64(t,!0),fetch32:(e,t)=>BigInt(new DataView(new Uint8Array(e).buffer).getUint32(t,!0)),hashLen16(e,t){return this.hash128To64(BigInt(e),BigInt(t))&this.MASK_64},hashLen16Mul(e,t,r){let n=BigInt(e),a=BigInt(t),o=BigInt(r),i=(n^a)*o&this.MASK_64,l=(a^(i=(i^i>>47n)&this.MASK_64))*o&this.MASK_64;return(l=(l=(l^l>>47n)&this.MASK_64)*o&this.MASK_64)&this.MASK_64},hash128To64(e,t){return this.hashLen16Mul(BigInt(e),BigInt(t),BigInt("0x9ddfea08eb382d69"))&this.MASK_64},hashLen0To16(e){let t=BigInt(e.length),r=new TextEncoder().encode(e);if(t>=8n){let n=this.k2+2n*t&this.MASK_64,a=this.fetch64(r,0)+this.k2&this.MASK_64,o=this.fetch64(r,e.length-8),i=this.rotr64(o,37n)*n+a&this.MASK_64,l=(this.rotr64(a,25n)+o)*n&this.MASK_64;return this.hashLen16Mul(i,l,n)&this.MASK_64}if(t>=4n){let n=this.k2+2n*t&this.MASK_64,a=this.fetch32(r,0);return this.hashLen16Mul(t+(a<<3n)&this.MASK_64,this.fetch32(r,e.length-4),n)&this.MASK_64}if(t>0n){let r=BigInt(e.charCodeAt(0)),n=BigInt(e.charCodeAt(Number(t>>1n))),a=BigInt(e.charCodeAt(Number(t-1n))),o=r+(n<<8n)&this.MASK_64,i=t+(a<<2n)&this.MASK_64;return this.shiftmix(o*this.k2^i*this.k0)*this.k2&this.MASK_64}return this.k2&this.MASK_64},hashLen17To32(e){let t=BigInt(e.length),r=new TextEncoder().encode(e),n=this.k2+2n*t&this.MASK_64,a=this.fetch64(r,0)*this.k1&this.MASK_64,o=this.fetch64(r,8),i=this.fetch64(r,e.length-8)*n&this.MASK_64,l=this.fetch64(r,e.length-16)*this.k2&this.MASK_64;return this.hashLen16Mul(this.rotr64(a+o,43n)+this.rotr64(i,30n)+l&this.MASK_64,a+this.rotr64(o+this.k2,18n)+i&this.MASK_64,n)&this.MASK_64},hashLen33To64(e){let t=BigInt(e.length),r=new TextEncoder().encode(e),n=this.k2+2n*t&this.MASK_64,a=this.fetch64(r,0)*this.k2&this.MASK_64,o=this.fetch64(r,8),i=this.fetch64(r,e.length-24),l=this.fetch64(r,e.length-32),d=this.fetch64(r,16)*this.k2&this.MASK_64,s=9n*this.fetch64(r,24)&this.MASK_64,c=this.fetch64(r,e.length-8),u=this.fetch64(r,e.length-16)*n&this.MASK_64,f=this.rotr64(a+c,43n)+(this.rotr64(o,30n)+i)*9n&this.MASK_64,m=(a+c^l)+s+1n&this.MASK_64,g=this.swapBytes64((f+m)*n)+u&this.MASK_64,p=this.rotr64(d+s,42n)+i&this.MASK_64,h=(this.swapBytes64((m+g)*n)+c)*n&this.MASK_64,b=d+s+i&this.MASK_64,$=this.swapBytes64((p+b)*n+h)+o&this.MASK_64;return(this.shiftmix((b+$)*n+l+u)*n&this.MASK_64)+p&this.MASK_64},weakHashLen32WithSeedsHelper(e,t,r,n,a,o){let i=BigInt(e),l=BigInt(t),d=BigInt(r),s=BigInt(n),c=BigInt(a),u=BigInt(o),f=c+i&this.MASK_64,m=this.rotr64(u+f+s&this.MASK_64,21n),g=f;return f=(f=f+l&this.MASK_64)+d&this.MASK_64,m=m+this.rotr64(f,44n)&this.MASK_64,{first:f+s&this.MASK_64,second:m+g&this.MASK_64}},weakHashLen32WithSeeds(e,t,r,n){return this.weakHashLen32WithSeedsHelper(this.fetch64(e,t),this.fetch64(e,t+8),this.fetch64(e,t+16),this.fetch64(e,t+24),BigInt(r),BigInt(n))},hash(e){let t=new TextEncoder().encode(e);if(e.length<=32)if(e.length<=16)return this.hashLen0To16(e);else return this.hashLen17To32(e);if(e.length<=64)return this.hashLen33To64(e);let r=BigInt(e.length),n=this.fetch64(t,e.length-40),a=this.fetch64(t,e.length-16)+this.fetch64(t,e.length-56)&this.MASK_64,o=this.hashLen16(this.fetch64(t,e.length-48)+r&this.MASK_64,this.fetch64(t,e.length-24)),i=this.weakHashLen32WithSeeds(t,e.length-64,r,o),l=this.weakHashLen32WithSeeds(t,e.length-32,a+this.k1&this.MASK_64,n);n=n*this.k1+this.fetch64(t,0)&this.MASK_64,r=r-1n&~63n;let d=0;for(;n=this.rotr64(n+a+i.first+this.fetch64(t,d+8)&this.MASK_64,37n)*this.k1&this.MASK_64,a=this.rotr64(a+i.second+this.fetch64(t,d+48)&this.MASK_64,42n)*this.k1&this.MASK_64,n=(n^l.second)&this.MASK_64,a=a+i.first+this.fetch64(t,d+40)&this.MASK_64,o=this.rotr64(o+l.first&this.MASK_64,33n)*this.k1&this.MASK_64,i=this.weakHashLen32WithSeeds(t,d,i.second*this.k1&this.MASK_64,n+l.first&this.MASK_64),l=this.weakHashLen32WithSeeds(t,d+32,o+l.second&this.MASK_64,a+this.fetch64(t,d+16)&this.MASK_64),[o,n]=[n,o],d+=64,0n!==(r-=64n););return this.hashLen16(this.hashLen16(i.first,l.first)+this.shiftmix(a)*this.k1+o&this.MASK_64,this.hashLen16(i.second,l.second)+n&this.MASK_64)&this.MASK_64},hashWithSeed(e,t){return this.hashWithSeeds(e,this.k2,BigInt(t))&this.MASK_64},hashWithSeeds(e,t,r){return this.hashLen16(this.hash(e)-BigInt(t)&this.MASK_64,BigInt(r))&this.MASK_64},swapBytes64(e){let t=BigInt(e),r=new DataView(new ArrayBuffer(8));return r.setBigUint64(0,t,!0),r.getBigUint64(0,!1)&this.MASK_64}};function M(e,t={}){let r,n,a,o,i,l,d,s,c;return I((r=new Map,n=[],a=[],o={},i={addToast:()=>{},removeToast:()=>{}},l=e=>{if(e&&(18===e[0]||31===e[0]))return r.get(e[1]?.ref[1].id)},d=(e,t,n)=>{let[a,o]=e;switch(a){case 0:case 4:{let e=k(t,n,o.id);return r.set(o.id,e),e}case 2:{var i,d;let e,a,s=l(t);if(!s){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let c=(i=o.key,d=o.id,e=()=>{if(s.value?.[0]===13)return[13,void 0];let e=s.value?.[1]?.get(i);return void 0===e?[13,void 0]:[0,e]},a=e=>{if(!e||0!==e[0])return;let t=new Map(s.value?.[1]);t.set(i,e[1]),s.set([17,t])},{id:d||s.id,get value(){return e()},subscribe:t=>s.subscribe(()=>t(e())),set:a,update:t=>a(t(e()))});return r.set(o.id,c),c}case 3:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t,r)=>{if(e.value?.[0]!==11&&e.value?.[0]!==13)throw Error("Not a url");let n=()=>{if(e.value?.[0]===13)return[13,void 0];let r=e.value?.[1];r.startsWith("https")||(r=`https://example.com/${r}`);let n=new URL(r).searchParams.get(t);return null===n?void 0:[0,n]},a=r=>{if(!r||0!==r[0]||e.value?.[0]===13)return;let n=e.value?.[1];n.startsWith("https")||(n=`https://example.com/${n}`);let a=new URL(n);a.searchParams.set(t,r[1]),e.set([11,a.toString().replace("https://example.com/","")])};return{id:r||e.id,get value(){return n()},subscribe:t=>e.subscribe(()=>t(n())),set:a,update:e=>a(e(n()))}})(e,o.key,o.id);return r.set(o.id,a),a}case 1:{let e=k([16,new Map],n,o.id);return r.set(o.id,e),e}case 5:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t)=>{if(e.value&&e.value?.[0]!==0&&e.value?.[0]!==13)throw Error("Not a str");let r=()=>{if(e.value?.[0]===13)return[13,void 0];let t=Number.parseInt(e.value?.[1]);return void 0===t?[13,void 0]:[1,t]},n=t=>{t&&(1===t[0]?e.set([0,t[1].toString()]):0===t[0]&&e.set([0,t[1]]))};return{id:t||e.id,get value(){return r()},subscribe:t=>e.subscribe(()=>t(r())),set:n,update:e=>n(e(r()))}})(e,o.id);return r.set(o.id,a),a}case 6:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t)=>{if(e.value&&e.value?.[0]!==1&&e.value?.[0]!==13)throw Error("Not a int");let r=()=>{if(e.value?.[0]===13)return[13,void 0];let t=e.value?.[1];return void 0===t?[13,void 0]:[0,t.toString()]},n=t=>{t&&(1===t[0]?e.set([1,t[1]]):0===t[0]&&e.set([1,Number.parseInt(t[1])]))};return{id:t||e.id,get value(){return r()},subscribe:t=>e.subscribe(()=>t(r())),set:n,update:e=>n(e(r()))}})(e,o.id);return r.set(o.id,a),a}case 7:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t,r)=>{if(e.value&&e.value?.[0]!==30&&e.value?.[0]!==13)throw Error("Not a form");let n=()=>{if(e.value?.[0]===13)return[13,void 0];let r=e.value?.[1];return void 0===r?[13,void 0]:[0,r[1].get(t)??""]},a=r=>{if(!r||0!==r[0])return;let n=e.value?.[1];n[1].set(t,r[1]),e.set([30,[n[0],n[1],n[2],n[3],n[4]]])};return{id:r||e.id,get value(){return n()},subscribe:t=>e.subscribe(()=>t(n())),set:a,update:e=>a(e(n()))}})(e,o.key,o.id);return r.set(o.id,a),a}case 8:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t,r)=>{if(e.value&&e.value?.[0]!==30&&e.value?.[0]!==13)throw Error("Not a form");let n=()=>{if(e.value?.[0]===13)return[13,void 0];let r=e.value?.[1];return void 0===r?[13,void 0]:[0,r[2].get(t)??""]},a=r=>{if(!r||0!==r[0])return;let n=e.value?.[1];n[2].set(t,r[1]),e.set([30,[n[0],n[1],n[2],n[3],n[4]]])};return{id:r||e.id,get value(){return n()},subscribe:t=>e.subscribe(()=>t(n())),set:a,update:e=>a(e(n()))}})(e,o.key,o.id);return r.set(o.id,a),a}case 9:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t)=>{if(e.value&&e.value?.[0]!==30&&e.value?.[0]!==13)throw Error("Not a form");let r=()=>{if(e.value?.[0]===13)return[13,void 0];let t=e.value?.[1];return void 0===t?[13,void 0]:[1,t[4]]},n=t=>{if(!t||1!==t[0])return;let r=e.value?.[1];e.set([30,[r[0],r[1],r[2],r[3],t[1]]])};return{id:t||e.id,get value(){return r()},subscribe:t=>e.subscribe(()=>t(r())),set:n,update:e=>n(e(r()))}})(e,o.id);return r.set(o.id,a),a}case 10:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t)=>{if(e.value&&e.value?.[0]!==30&&e.value?.[0]!==13)throw Error("Not a form");let r=()=>{let t=e.value?.[1];return void 0===t?[13,void 0]:[0,t[0]]},n=t=>{if(!t||0!==t[0])return;let r=e.value?.[1];e.set([30,[t[1],r[1],r[2],r[3],r[4]]])};return{id:t||e.id,get value(){return r()},subscribe:t=>e.subscribe(()=>t(r())),set:n,update:e=>n(e(r()))}})(e,o.id);return r.set(o.id,a),a}case 11:{let e=l(t);if(!e){let e=k(void 0,n,o.id);return r.set(o.id,e),e}let a=((e,t)=>{if(e.value&&e.value?.[0]!==30&&e.value?.[0]!==13)throw Error("Not a form");let r=()=>{let t=e.value?.[1];return void 0===t?[13,void 0]:[17,t[1]]},n=t=>{if(!t||17!==t[0])return;let r=e.value?.[1];e.set([30,[r[0],t[1],r[2],r[3],r[4]]])};return{id:t||e.id,get value(){return r()},subscribe:t=>e.subscribe(()=>t(r())),set:n,update:e=>n(e(r()))}})(e,o.id);return r.set(o.id,a),a}default:throw Error(`createAtom: unknown atom ref kind ${String(a)}`)}},{id:e,atoms:{getOrCreate:(e,t,r,n)=>{let a=s(e);return a?(n&&(void 0!==a.value||null!==a.value)||a.set(t,r),a):d(e,t,r)},get:s=e=>{let[t,n]=e;if(!n.id)return;let a=r.get(n.id);if(a)switch(t){case 0:case 4:case 2:case 3:case 5:case 6:case 7:case 8:case 9:case 10:case 11:return a;default:return}}},net:{httpPOST:async(e,t)=>({ok:(await fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(t.entries()))})).ok,data:void 0}),httpGet:async e=>({ok:(await fetch(e,{method:"GET",headers:{"Content-Type":"application/json"}})).ok,data:void 0})},preview:(c=new Map,{for:e=>{let t=c.get(e);return t&&(c.delete(e),c.set(e,t)),t||null},setFor:(e,t)=>{c.has(e)&&c.delete(e),c.set(e,t),c.size>50&&c.delete(c.keys().next().value||"")}}),hooks:void 0,analytics:void 0,history:{push(e){location.href=e},replace(e){location.href=e},goBack:e=>{e?.backLocation?location.href=e.backLocation:history.back()}},ui:void 0,scribeQueue:n,systemActions:{},addToScribeQueue:e=>{n.push(e)},getScribeQueue:()=>n,clearScribeQueue:()=>{n.length=0},addCover:e=>{a.push(e)},removeCover:()=>{if(a.length<=0)return!1;let e=a.pop();return e&&e(),!0},addComponentOverride:e=>{let t={};for(let[r,n]of Object.entries(e))t[S(r)]=n;Object.assign(o,t)},getComponentOverride:()=>o,addToast:e=>{i.addToast(e)},removeToast:()=>{i.removeToast()},setAddToToastQueue:e=>{i.addToast=e},setRemoveFromToastQueue:e=>{i.removeToast=e}}),t)}let I=(e,t)=>{let r={...e};for(let[e,n]of Object.entries(t))r[e]=n&&"object"==typeof n?I(r[e],n):n??r[e];return r};function T(e,t){return t.atom(e)?.value}let P=(e,t)=>{if(e===t)return!0;if(null==e||null==t)return!1;if(Array.isArray(e)&&Array.isArray(t))return e.length===t.length&&e.every((e,r)=>P(e,t[r]));if("object"==typeof e&&"object"==typeof t){let r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(r=>P(e[r],t[r]))}return!1},R=(e,t,r)=>{let n=T(e,t)?.[1];return"string"==typeof n&&r(n)},D=(e,t,r)=>{let n=T(e,t)?.[1];return"number"==typeof n&&r(n)},O=new Map;function B(e,t){let r=O.get(e);r||(r=new Set,O.set(e,r)),r.add(t)}function L(e,t){let r=O.get(e);r&&(r.delete(t),0===r.size&&O.delete(e))}function z(e){let t=new Map,r=O.get(e);if(!r)return t;for(let e of r){let{name:r,error:n}=e();n&&t.set(r,n)}return t}let X=new Map;function K(e,t){let r=X.get(e);r||(r=new Set,X.set(e,r)),r.add(t)}function G(e,t){let r=X.get(e);r&&(r.delete(t),0===r.size&&X.delete(e))}function W(e,t){return!(2!==t[4]&&4!==t[4]||void 0===e||t[2].has("__$anyFieldErrors")||function(e,t){let r=X.get(e);if(!r||0===r.size)return!1;for(let e of r){let r=t.get(e);if(null==r||""===r)return!0}return!1}(e,t[1]))&&!(z(e).size>0)&&(t[4]=0,!0)}let Y=new Set(["message","__$anyFieldErrors"]),H=(e,t=0)=>{let r=t=>e?.props?.get(S(t)),n=t=>e?.dom?.prop(r(t)),a=t=>{let r=e?.props?.get(S(t)),n=e?.dom?.prop(r);return e&&e.dom?q(n,e.dom):void 0},o=(t,r)=>{let n=e?.props?.get(S(t)),a=e?.dom?.prop(n);a?.[0]===18&&e?.dom?.atom(a[1].ref)?.set(r)},i=t=>{let r=n(t);if(r&&(18===r[0]||31===r[0]))return e?.dom?.atom(r[1].ref)?.id};return{ref:e=>r(e),rawProp:e=>n(e),str:e=>a(e),setStr:(e,t)=>o(e,[0,t]),int:e=>a(e),setInt:(e,t)=>o(e,[1,t]),f32:e=>a(e),setF32:(e,t)=>o(e,[5,t]),bool:e=>a(e),setBool:(e,t)=>o(e,[6,t]),richtext:e=>a(e),url:e=>a(e),date:e=>a(e),element:e=>a(e),elements:e=>a(e),id:e=>a(e),enum:e=>a(e),rawEnum:e=>a(e),strDict:e=>a(e),setStrDict:(e,t)=>o(e,[17,new Map(Object.entries(t))]),action:e=>a(e),mods:()=>a("mod")??[],strList:e=>a(e),setStrLit:(e,t)=>o(e,[26,t]),intList:e=>a(e),setIntLit:(e,t)=>o(e,[27,t]),f32List:e=>a(e),setF32Lit:(e,t)=>o(e,[28,t]),boolList:e=>a(e),setBoolLit:(e,t)=>o(e,[29,t]),form:e=>a(e),setForm:(e,t)=>{let r=a(e),n="function"==typeof t?t(r):t,l=0;for(let e of n[2].keys())!Y.has(e)&&l++;l>0?(n[2].set("__$anyFieldErrors","true"),n[4]=3):(n[2].delete("__$anyFieldErrors"),W(i(e),n)),o(e,[30,[n[0],new Map(n[1]),new Map(n[2]),n[3],n[4]]])},formAtomId:e=>i(e),subscribe:t=>{var r;let n,a=e?.props?Array.from(e.props.values()):[];return r=e?.dom?.allAtoms(a)||[],n=r.filter(e=>void 0!==e).map(e=>e.subscribe(()=>t(r.map(e=>e?.value)))),()=>n.forEach(e=>e())},set:o}},q=(e,t)=>{if(null==e)return;let[r,n]=e;switch(r){case 7:return t?.el(n);case 8:return n.map(e=>t?.el(e)).filter(Boolean);case 31:case 18:return q(t?.atom(n.ref)?.value,t||{el:()=>void 0,atom:()=>void 0,prop:()=>void 0,runAction:()=>void 0,allAtoms:()=>[]});case 14:return new Date(1e3*Number(n));case 19:return()=>t.runAction(n);case 17:return Object.fromEntries(n.entries());case 22:return function e(t,r){let[n,a]=t;switch(n){case 0:{let{ref:e}=a;return void 0===T(e,r)}case 1:{let{ref:e,value:t}=a;return P(T(e,r),r.prop(t))}case 2:{let{ref:e,value:t}=a;return!P(T(e,r),r.prop(t))}case 3:{let{ref:e,value:t}=a,n=T(e,r);return t.some(e=>P(n,r.prop(e)))}case 4:{let{ref:e,value:t}=a,n=T(e,r);return t.every(e=>!P(n,r.prop(e)))}case 5:return D(a.ref,r,e=>e>Number(q(r.prop(a.value),r)));case 6:return D(a.ref,r,e=>e>=Number(q(r.prop(a.value),r)));case 7:return D(a.ref,r,e=>e<Number(q(r.prop(a.value),r)));case 8:return D(a.ref,r,e=>e<=Number(q(r.prop(a.value),r)));case 9:return R(a.ref,r,e=>e.startsWith(a.value));case 10:return R(a.ref,r,e=>e.endsWith(a.value));case 11:return R(a.ref,r,e=>e.includes(a.value));case 12:return a.every(t=>e(t,r));case 13:return a.some(t=>e(t,r));case 14:return!e(a,r);case 15:{let{ref:e}=a,t=T(e,r);return void 0!==t&&13!==t[0]}default:return!1}}(n,t)}return n},V=(e,t)=>{let r=q(e,t);return"string"==typeof r?r:void 0},J=(e,t)=>{if(!t)return[void 0,void 0];let[r]=t;return 18===r||31===r?Z(e,t)??[void 0,void 0]:[void 0,q(t,e)]},Z=(e,t)=>{if(!t)return;let[r,n]=t;if(18!==r&&31!==r)return;let a=e.atom(n.ref),o=a&&a.value?q(a.value,e):void 0;if(a&&o)return[a,o]},Q="Something went wrong, please try again.";function ee(e,t,r={}){e.runtime.reportError?.(Error(t),{source:"submitForm",unexpectedUserFacing:!0,...r})}function et(e,t){return e.runtime.strings?.genericError??t}let er=(e,t,r=e=>e)=>{e?.update(e=>{let n=e?.[1];return n[4]=t,[30,n=r(n)??n]})};async function en(e,t,r){let[n,a]=J(e,t)??[];if(a)try{var o;let[t,i,l,d,s]=a;if(2===s||1===s)return;if(n){let e=z(n.id);if(e.size>0)return void n.update(t=>{let r=t?.[1];for(let[t,n]of e)r[2].set(t,n);r[2].set("__$anyFieldErrors","true"),r[4]=3;let n=e.keys().next().value;return n&&(r[3]=n),[30,r]})}if(a[2]?.has("__$anyFieldErrors"))return;let c=r??t;if("string"!=typeof c||0===c.length)return;let u=function(e){let t=(e.split(/[?#]/,1)[0]??e).split("/");for(let e=t.length-1;e>=0;e--){let r=t[e];if(r)return r}}(c);er(n,1,e=>(e[2].delete("message"),e));let f=await e.runtime.net.httpPOST(c,new Map(i??[]));if(!f.ok||(o=f.data,null==o||!(o.byteLength>0))){let t=f.ok?"empty_body":"http_not_ok";"http_not_ok"===t&&f.reported||ee(e,`jetfuel submitForm failed: ${t}`,{reason:t,jfAction:u}),er(n,3,t=>(t[2].set("message",et(e,"Something went wrong, please try again!")),t));return}let m=el(e.runtime,new Uint8Array(f.data)).root.value;if(!m){ee(e,"jetfuel submitForm failed: empty_root",{reason:"empty_root",jfAction:u,byteLength:f.data.byteLength}),er(n,3,t=>(t[2].set("message",et(e,"Something went wrong, please try again?")),t));return}if(m?.type===S("ActionResponder")){let t=H(m),r=t.action("next"),a=t.strDict("errors"),o=Object.entries(a??{});if(o.length>0){let t=a?.message;"string"==typeof t&&t.trim()&&ee(e,"jetfuel submitForm failed: action_responder_form_message",{reason:"action_responder_form_message",jfAction:u,errorFields:o.map(([e])=>e),formMessage:t.trim()}),n?.update(e=>{let t=e?.[1];return t[2]=new Map([...t[2]??new Map,...new Map(Object.entries(a??{}))]),t[4]=3,[30,t]})}else er(n,0);r&&r();return}ee(e,"jetfuel submitForm failed: non_action_responder_root",{reason:"non_action_responder_root",jfAction:u}),er(n,3,t=>(t[2].set("message",et(e,Q)),t))}catch(t){e.runtime.reportError?.(t,{source:"submitForm",unexpectedUserFacing:!0,reason:"thrown"}),er(n,3,t=>(t[2].set("message",et(e,Q)),t))}}async function ea(e,t){let[r,n]=e;switch(r){case 0:!function(e,t){let[r,n]=e,a=Number(new Date),o=(e,r)=>{let n=t.atom(e);n&&void 0!==n.value&&!1!==r(n.value)&&n.set(r(n.value),a)};switch(r){case 0:t.atom(n)?.set(void 0,a);break;case 1:{let e,[r,o]=n;if(0===r[0]||4===r[0])e=t.runtime.atoms.getOrCreate(r,t.prop(o),a,!1);else{let n;e=t.runtime.atoms.getOrCreate(r,(n=r[1].root,t.prop(n)),a,!1)}e.set(t.prop(o),a);break}case 2:{let[e,t]=n;o(e,e=>(1===e[0]||5===e[0])&&[e[0],e[1]+t]);break}case 3:{let[e,t]=n;o(e,e=>0===e[0]&&[e[0],e[1]+t]);break}case 6:{let[e,t]=n;o(e,e=>6===e[0]&&[e[0],!e[1]])}}}(n,t);break;case 2:for(let e of n)await ea(e,t);break;case 3:{let{url:e,body:r,complete:a,error:o,optimistic:i}=n,l=V(t.prop(e),t),d=q(t.prop(r),t),s=new Map(Object.entries(d??{}));l&&d&&(i&&await ea(i,t),t.runtime.net.httpPOST(l,s).then(e=>{if(e.data&&(t.session().onChunk(new Uint8Array(e.data)),t.root.value)){let e=H(t.root.value).action("next");e&&e()}e.ok?a&&ea(a,t):o&&ea(o,t)}))}break;case 6:{let[e,r]=n;switch(e){case 1:case 0:{let{url:e,replace:n,preview:a}=r,o=V(t.prop(e),t);if(!o)break;let i="/i/jf"+o,l=a?q(t.prop(a),t):void 0;l&&t.runtime.preview.setFor(o,l),i&&(n?t.runtime.history.replace(i):t.runtime.history.push(i));break}case 9:{let{url:e,replace:n}=r,a=V(t.prop(e),t),o=a?a.includes("__escape_jf__=1")?a.replace("__escape_jf__=1",""):"/i/jf"+a:void 0;o&&(n?location.replace(o):location.href=o);break}case 3:t.runtime.history.goBack();break;case 2:t.runtime.removeCover()||t.runtime.history.goBack();break;case 8:{let{url:e}=r,n=V(t.prop(e),t),a="https://x.com",o="https://twitter.com";if(n)if(n.startsWith("twitter://jf/")){let e=n.slice(10);t.runtime.history.push(`/i/${e}`)}else if(n.startsWith(o)){let e=n.slice(o.length);t.runtime.history.push(e)}else if(n.startsWith(a)){let e=n.slice(a.length);t.runtime.history.push(e)}else window&&(window.location.href=n);break}case 4:t.runtime.history.goBack({backLocation:"/"});break;case 6:window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"});break;case 5:window.scrollTo({top:0,behavior:"smooth"})}}break;case 7:window.location.reload();break;case 11:{let{type:e,ref:r}=n,a=q(t.prop(r),t);try{await t.runtime.systemActions[e]?.(a)}catch(r){t.runtime.reportError?.(r,{source:"systemAction",systemActionType:e})}}break;case 1:case 13:break;case 5:{let{ref:e,type:r}=n,a=q(t.prop(e),t);if(null==a)return;2===r&&t.runtime.addToast(a);break}case 21:{let{ref:e}=n,r=q(t.prop(e),t);if(null==r)return;t.runtime.addToast(r);break}case 10:{let{action:e,ref:r}=n,a=q(t.prop(r),t);if(!a||"object"!=typeof a||Array.isArray(a))break;let o={action:e,...a};t.runtime.analytics?.scribe?.(o);break}case 8:case 9:case 4:if("object"==typeof n&&"action"in n){let{action:e}=n;ea(e,t)}break;case 15:{let{ref:e,to:r}=n;en(t,t.prop(e),V(t.prop(r),t))}break;case 16:{let{ref:e,fields:r}=n,[a]=J(t,t.prop(e));if(!a)break;a.update(e=>{let t=e?.[1];return r.forEach(e=>{t[1].delete(e),t[2].delete(e)}),t[4]=0,[30,t]})}break;case 17:{let{ref:e}=n,[r]=J(t,t.prop(e));if(!r)break;let a=z(r.id);r.update(e=>{let t=e?.[1];for(let e of t[2].keys())"message"!==e&&"__$anyFieldErrors"!==e&&t[2].delete(e);for(let[e,r]of a)t[2].set(e,r);if(a.size>0){t[2].set("__$anyFieldErrors","true"),t[4]=3;let e=a.keys().next().value;e&&(t[3]=e)}else t[2].delete("__$anyFieldErrors");return[30,t]})}break;case 18:{let{ref:e,field:r}=n,[a]=J(t,t.prop(e));if(!a)break;a.update(e=>{let t=e?.[1];return t[3]=r,[30,t]})}break;case 12:{let{action:e,delaySeconds:r}=n;setTimeout(()=>{ea(e,t)},1e3*r)}}}Uint8Array.fromBase64??=(e,t)=>new Uint8Array(atob(t?.alphabet==="base64url"?e.replace(/-/g,"+").replace(/_/g,"/"):e).split("").map(e=>e.charCodeAt(0)));let eo=(e,t)=>{let[r,n]=e;if(0===r||4===r)return e;let a=U(C(e,t??0n));return[r,{...n,id:a}]};function ei(e){let t={},r={},n=new Map,a=k(void 0),o=(e,t,r=0)=>{if(0===e[0]||4===e[0])return e[1].id;if(r>20)return 0n;let n=t[e[1].root];if(!n)return U(C(e,0n));let[a,i]=n;return 18!==a&&31!==a?U(C(e,0n)):U(C(e,o(i.ref,t,r+1)))},i=(e,t)=>{if(0===e[0]||4===e[0])return;let r=t[e[1].root];if(!r)return;let[n,a]=r;if(18===n||31===n)return o(a.ref,t)},l=(e,t)=>{if(0===e[0]||4===e[0])return e;let r=i(e,t);return eo(e,r)},d=(t,a,o)=>{let i=[],d=e=>{let[t,n]=e;switch(t){case 13:case 12:n.forEach(d);break;case 14:d(n);break;default:{let e=l(n.ref,r);e&&i.push(e)}}},[s,c]=a;switch(s){case 31:case 18:{let e=l(c.ref,r);e&&i.push(e);break}case 22:d(c)}for(let t of i)0!==t[0]&&4!==t[0]&&22===s&&e.atoms.getOrCreate(t,r[t[1].root],o,!1);i.length&&n.set(t,i)};function s(n,a,o){for(let[e,r]of n.entries())r.dom=m,t[e]=r;let l=(e=>{let t={};for(let r=0;r<e.length;r++){let n=e[r];n&&(t[r]=n)}for(let e in t){let r=t[e];if(!r)continue;let[n,a]=r;if(18===n||31===n){let e=a.ref;if(0!==e[0]&&4!==e[0]){let r=i(e,t);a.ref=eo(e,r)}}if(22===n){let e=r=>{let[n,a]=r;switch(n){case 13:case 12:a.forEach(e);break;case 14:e(a);break;default:{let e=a.ref;if(0!==e[0]&&4!==e[0]){let r=i(e,t);a.ref=eo(e,r)}}}};e(a)}if(19===n){let e=r=>{let[n,a]=r;if(2===n)a.forEach(e);else if(1===n)e(a.action),a.cancel&&e(a.cancel);else if(4===n)e(a.action);else if(12===n)e(a.action);else if(3===n)a.complete&&e(a.complete),a.error&&e(a.error),a.optimistic&&e(a.optimistic);else if(0===n){let[e,r]=a;if(1===e||2===e||3===e||4===e||5===e||6===e||7===e||8===e){let e=Array.isArray(r)?r[0]:r;if(e&&0!==e[0]&&4!==e[0]){let n=i(e,t),o=eo(e,n);Array.isArray(r)?r[0]=o:a[1]=o}}else if(0===e&&0!==r[0]&&4!==r[0]){let e=i(r,t),n=eo(r,e);a[1]=n}}};e(a)}}return t})(a);r={...r,...l};let s={},c={},u;for(let e in l){let t=l[e];if(!t||18!==t[0]&&31!==t[0])continue;let r=18===t[0]&&"is_default"in t[1]&&t[1].is_default,n=t[1];if(0!==n.ref[0]&&4!==n.ref[0])if(2===n.ref[0]||7===n.ref[0]||8===n.ref[0]||9===n.ref[0]||10===n.ref[0]||3===n.ref[0]){let e,t=l[n.ref[1].root];if(!t)continue;let[a,o]=t;if(18!==a&&31!==a)continue;let i=0===o.ref[0]?"prop_ref"in o?o.prop_ref:void 0:o.ref[1].root;if(void 0===i)continue;let d=l[i];if(!d)continue;17===d[0]&&2===n.ref[0]&&(e=l[n.ref[1].root]),30===d[0]&&7===n.ref[0]&&(e=l[n.ref[1].root]),30===d[0]&&8===n.ref[0]&&(e=l[n.ref[1].root]),30===d[0]&&9===n.ref[0]&&(e=l[n.ref[1].root]),11===d[0]&&3===n.ref[0]&&(e=l[n.ref[1].root]),c[C(o.ref,u)]=[o.ref,d,r],void 0!==e&&(s[C(n.ref,u)]=[n.ref,e,r])}else{let e=l[n.ref[1].root];if(!e)continue;let[t,a]=e;if(18!==t&&31!==t)continue;let o=0===a.ref[0]?"prop_ref"in a?a.prop_ref:void 0:a.ref[1].root;if(void 0===o)continue;let i=l[o];if(!i)continue;c[C(a.ref,u)]=[a.ref,i,r];let d=l[n.ref[1].root];if(!d)continue;s[C(n.ref,u)]=[n.ref,d,r]}else{let e="prop_ref"in n?l[n.prop_ref]:void 0;if(!e)continue;s[C(n.ref,u)]=[n.ref,e,r]}}for(let e in c)delete s[e];for(let[,[t,r,n]]of Object.entries(c).concat(Object.entries(s)))e.atoms.getOrCreate(t,r,o,n);for(let e in r){let t=r[e];t&&d(Number(e),t,o)}}function c(e){a.set(t[e])}function u(t){return e.atoms.get(t)}let f=function(){let e,t,r,n,a,o,i=(e=e=>e.uint(),t=e=>e.u8(),r=e=>e.bool(),n=(e,t)=>r=>[e(r),t(r)],a=t=>r=>Array(e(r)).fill(0).map(()=>t(r)),o=function(e){let[t,r,n,a,o,i,l,d,s,c,u,f,m,g,p,h,b,$,v]=e,y=t({type:l,props:a(l,n),children:o(n),id:i(s),extend:i(n)}),w=g({0:f(0,t({id:s})),4:f(4,t({id:s,root:n})),1:f(1,t({key:l,root:n})),2:f(2,t({key:m,root:n})),3:f(3,t({key:m,root:n})),5:f(5,t({root:n})),6:f(6,t({root:n})),7:f(7,t({key:m,root:n})),8:f(8,t({key:m,root:n})),9:f(9,t({root:n})),10:f(10,t({root:n})),11:f(11,t({root:n}))}),j=t({ref:w,prop_ref:n,is_default:u}),x=t({ref:w}),_=g({0:f(0,w),1:f(1,p(w,n)),2:f(2,p(w,l)),3:f(3,p(w,m)),4:f(4,h(w,n,i(l))),5:f(5,p(w,n)),6:f(6,p(w,i(p(n,n)))),7:f(7,p(w,n)),8:f(8,p(w,n))}),k=g({0:f(0,t({url:n,preview:i(n),replace:u})),9:f(9,t({url:n,preview:i(n),replace:u})),1:f(1,t({url:n,body:i(n),preview:i(n),replace:u})),2:v([2]),8:f(8,t({url:n})),3:v([3]),4:v([4]),5:v([5]),6:v([6]),7:f(7,t({id:n}))}),C=g(e=>({0:f(0,_),1:f(1,t({ref:n,action:e,cancel:i(e)})),2:f(2,o(e)),3:f(3,t({url:n,body:n,complete:i(e),error:i(e),optimistic:i(e)})),4:f(4,t({action:e,intensity:l})),5:f(5,t({ref:n,type:r})),21:f(21,t({ref:n,duration:l,animation:u})),19:f(19,t({ref:n,type:r,allowsRotation:u})),20:f(20,t({ref:n,overlay:n,mode:m})),6:f(6,k),7:f(7,t({type:r,id:i(s)})),8:f(8,m),9:f(9,t({urls:o(m),priority:r})),10:f(10,t({action:m,ref:n})),11:f(11,t({type:r,ref:n})),12:f(12,t({action:e,delaySeconds:l})),13:f(13,t({data:m,secret:m,knownDeviceToken:m})),14:f(14,t({text:m,dismissText:i(m)})),15:f(15,t({ref:n,to:n})),16:f(16,t({ref:n,fields:o(m)})),17:f(17,t({ref:n,using:n})),18:f(18,t({ref:n,field:m}))})),S=g(e=>({0:f(0,t({ref:w})),15:f(15,t({ref:w})),1:f(1,t({ref:w,value:n})),2:f(2,t({ref:w,value:n})),3:f(3,t({ref:w,value:o(n)})),4:f(4,t({ref:w,value:o(n)})),5:f(5,t({ref:w,value:n})),6:f(6,t({ref:w,value:n})),7:f(7,t({ref:w,value:n})),8:f(8,t({ref:w,value:n})),9:f(9,t({ref:w,value:m})),10:f(10,t({ref:w,value:m})),11:f(11,t({ref:w,value:m})),12:f(12,p(e,e)),13:f(13,p(e,e)),14:f(14,e)})),N=o(o(d)),U=o(h(r,m,i(m))),E=$(m,a(m,m),a(m,m),m,r),A=g({0:f(0,m),1:f(1,d),3:f(3,N),25:f(25,o(p(N,S))),4:f(4,s),5:f(5,c),6:f(6,u),7:f(7,n),8:f(8,o(n)),10:f(10,n),11:f(11,m),12:f(12,U),14:f(14,s),15:f(15,n),16:f(16,a(l,n)),17:f(17,a(m,m)),18:f(18,j),31:f(31,x),19:f(19,C),21:f(21,o(n)),22:f(22,S),24:f(24,o(n)),26:f(26,o(m)),27:f(27,o(d)),28:f(28,o(c)),29:f(29,o(u)),30:f(30,E),13:f(13,v(void 0))}),F=t({els:o(y),props:o(A),ts:d}),M=t({ref:n,t:i(d)});return g({0:f(0,F),1:f(1,M),2:f(2,C)})}([e=>t=>{let r={};for(let n in e)r[n]=e[n](t);return r},t,e,(e,t)=>r=>new Map(a(n(e,t))(r)),a,e=>t=>r(t)?e(t):null,e=>e.i16(),e=>e.i32(),e=>e.i64(),e=>e.f64(),r,(e,t)=>r=>[e,t(r)],e=>e.str(),e=>{let r={},n=e=>r[t(e)](e);return Object.assign(r,"function"==typeof e?e(n):e),n},n,(e,t,r)=>n=>[e(n),t(n),r(n)],(e,t,r,n)=>a=>[e(a),t(a),r(a),n(a)],(e,t,r,n,a)=>o=>[e(o),t(o),r(o),n(o),a(o)],e=>t=>e]),{decodeMessage:e=>o(e)}),l=new Uint8Array(0),d=e=>{let[t,r]=e;switch(t){case 0:s(r.els,r.props,r.ts);break;case 1:c(r.ref)}};return{onChunk:e=>{let t="string"==typeof e?Uint8Array.fromBase64(e):e;for(l=new Uint8Array([...l,...t]);l.length>4;){let e=new DataView(l.buffer).getUint32(0,!0);if(l.length<e+4)break;let t=l.slice(4,4+e);l=l.slice(4+e),d(i.decodeMessage(function(e){let t=new DataView(e),r=0,n=()=>t.getUint8(r++),a=()=>{let e,t=0,r=0;do e=n(),t+=r<28?(127&e)<<r:(127&e)*2**r,r+=7;while(128&e)return t};return{u8:n,i16:()=>{let e=t.getInt16(r,!0);return r+=2,e},i32:()=>{let e=t.getInt32(r,!0);return r+=4,e},i64:()=>{let e=t.getBigInt64(r,!0);return r+=8,e},f64:()=>{let e=t.getFloat64(r,!0);return r+=8,e},str:()=>{let e=a(),n=new TextDecoder().decode(t.buffer.slice(r,r+e));return r+=e,n},bool:()=>!!n(),uint:a}}(t.buffer)))}}}},m={allAtoms:e=>Array.from(new Set(e.flatMap(e=>n.get(e)))).filter(e=>e).map(e=>u(e)),atom:u,el:e=>t[e],ingest:s,prop:e=>void 0===e?void 0:r[e],ready:c,get root(){return a},runAction:e=>ea(e,m),runtime:e,session:()=>f()};return m}function el(e,t){let r=ei(e);return r.session().onChunk(t),r}let ed=(0,y.createContext)({Runtime:M(""),Analytics:null}),es=({children:e,runtime:t,analytics:r})=>{let n=(0,y.useMemo)(()=>({Runtime:t,Analytics:r}),[t,r]);return(0,v.jsx)(ed.Provider,{value:n,children:e})},ec=()=>(0,y.useContext)(ed),eu=()=>(0,y.useContext)(ed),ef={black:{"":"rgba(0, 0, 0, var(--jbgo))"},white:{"":"rgba(255, 255, 255, var(--jbgo))"},slate:{"":"rgba(100, 116, 139, var(--jbgo))",100:"rgba(241, 245, 249, var(--jbgo))",200:"rgba(226, 232, 240, var(--jbgo))",300:"rgba(203, 213, 225, var(--jbgo))",400:"rgba(148, 163, 184, var(--jbgo))",50:"rgba(248, 250, 252, var(--jbgo))",500:"rgba(100, 116, 139, var(--jbgo))",600:"rgba(71, 85, 105, var(--jbgo))",700:"rgba(51, 65, 85, var(--jbgo))",800:"rgba(30, 41, 59, var(--jbgo))",900:"rgba(15, 23, 42, var(--jbgo))",950:"rgba(2, 6, 23, var(--jbgo))"},gray:{"":"gray",100:"rgba(243, 244, 246, var(--jbgo))",200:"rgba(229, 231, 235, var(--jbgo))",300:"rgba(209, 213, 219, var(--jbgo))",400:"rgba(156, 163, 175, var(--jbgo))",50:"rgba(249, 250, 251, var(--jbgo))",500:"rgba(107, 114, 128, var(--jbgo))",600:"rgba(75, 85, 99, var(--jbgo))",700:"rgba(55, 65, 81, var(--jbgo))",800:"rgba(31, 41, 55, var(--jbgo))",900:"rgba(17, 24, 39, var(--jbgo))",950:"rgba(3, 7, 18, var(--jbgo))"},zinc:{"":"rgba(39, 39, 42, var(--jbgo))",100:"rgba(244, 244, 245, var(--jbgo))",200:"rgba(228, 228, 231, var(--jbgo))",300:"rgba(212, 212, 216, var(--jbgo))",400:"rgba(161, 161, 170, var(--jbgo))",50:"rgba(250, 250, 250, var(--jbgo))",500:"rgba(113, 113, 122, var(--jbgo))",600:"rgba(82, 82, 91, var(--jbgo))",700:"rgba(63, 63, 70, var(--jbgo))",800:"rgba(39, 39, 42, var(--jbgo))",900:"rgba(24, 24, 27, var(--jbgo))",950:"rgba(9, 9, 11, var(--jbgo))"},neutral:{"":"rgba(115, 115, 115, var(--jbgo))",100:"rgba(245, 245, 245, var(--jbgo))",200:"rgba(229, 229, 229, var(--jbgo))",300:"rgba(212, 212, 212, var(--jbgo))",400:"rgba(163, 163, 163, var(--jbgo))",50:"rgba(250, 250, 250, var(--jbgo))",500:"rgba(115, 115, 115, var(--jbgo))",600:"rgba(82, 82, 82, var(--jbgo))",700:"rgba(64, 64, 64, var(--jbgo))",800:"rgba(38, 38, 38, var(--jbgo))",900:"rgba(23, 23, 23, var(--jbgo))",950:"rgba(10, 10, 10, var(--jbgo))"},stone:{"":"rgba(41, 37, 36, var(--jbgo))",100:"rgba(245, 245, 244, var(--jbgo))",200:"rgba(231, 229, 228, var(--jbgo))",300:"rgba(214, 211, 209, var(--jbgo))",400:"rgba(168, 162, 158, var(--jbgo))",50:"rgba(250, 250, 249, var(--jbgo))",500:"rgba(120, 113, 108, var(--jbgo))",600:"rgba(87, 83, 78, var(--jbgo))",700:"rgba(68, 64, 60, var(--jbgo))",800:"rgba(41, 37, 36, var(--jbgo))",900:"rgba(28, 25, 23, var(--jbgo))",950:"rgba(12, 10, 9, var(--jbgo))"},red:{"":"red",100:"rgba(254, 226, 226, var(--jbgo))",200:"rgba(254, 202, 202, var(--jbgo))",300:"rgba(252, 165, 165, var(--jbgo))",400:"rgba(248, 113, 113, var(--jbgo))",50:"rgba(254, 242, 242, var(--jbgo))",500:"rgba(239, 68, 68, var(--jbgo))",600:"rgba(220, 38, 38, var(--jbgo))",700:"rgba(185, 28, 28, var(--jbgo))",800:"rgba(153, 27, 27, var(--jbgo))",900:"rgba(127, 29, 29, var(--jbgo))",950:"rgba(69, 10, 10, var(--jbgo))"},orange:{"":"orange",100:"rgba(255, 237, 213, var(--jbgo))",200:"rgba(254, 215, 170, var(--jbgo))",300:"rgba(253, 186, 116, var(--jbgo))",400:"rgba(251, 146, 60, var(--jbgo))",50:"rgba(255, 247, 237, var(--jbgo))",500:"rgba(249, 115, 22, var(--jbgo))",600:"rgba(234, 88, 12, var(--jbgo))",700:"rgba(194, 65, 12, var(--jbgo))",800:"rgba(154, 52, 18, var(--jbgo))",900:"rgba(124, 45, 18, var(--jbgo))",950:"rgba(67, 20, 7, var(--jbgo))"},amber:{"":"rgba(120, 53, 15, var(--jbgo))",100:"rgba(254, 243, 199, var(--jbgo))",200:"rgba(253, 230, 138, var(--jbgo))",300:"rgba(252, 211, 77, var(--jbgo))",400:"rgba(251, 191, 36, var(--jbgo))",50:"rgba(255, 251, 235, var(--jbgo))",500:"rgba(245, 158, 11, var(--jbgo))",600:"rgba(217, 119, 6, var(--jbgo))",700:"rgba(180, 83, 9, var(--jbgo))",800:"rgba(146, 64, 14, var(--jbgo))",900:"rgba(120, 53, 15, var(--jbgo))",950:"rgba(69, 26, 3, var(--jbgo))"},yellow:{"":"yellow",100:"rgba(254, 249, 195, var(--jbgo))",200:"rgba(254, 240, 138, var(--jbgo))",300:"rgba(253, 224, 71, var(--jbgo))",400:"rgba(250, 204, 21, var(--jbgo))",50:"rgba(254, 252, 232, var(--jbgo))",500:"rgba(234, 179, 8, var(--jbgo))",600:"rgba(202, 138, 4, var(--jbgo))",700:"rgba(161, 98, 7, var(--jbgo))",800:"rgba(133, 77, 14, var(--jbgo))",900:"rgba(113, 63, 18, var(--jbgo))",950:"rgba(66, 32, 6, var(--jbgo))"},lime:{"":"rgba(163, 230, 53, var(--jbgo))",100:"rgba(236, 252, 203, var(--jbgo))",200:"rgba(217, 249, 157, var(--jbgo))",300:"rgba(190, 242, 100, var(--jbgo))",400:"rgba(163, 230, 53, var(--jbgo))",50:"rgba(247, 254, 231, var(--jbgo))",500:"rgba(132, 204, 22, var(--jbgo))",600:"rgba(101, 163, 13, var(--jbgo))",700:"rgba(77, 124, 15, var(--jbgo))",800:"rgba(63, 98, 18, var(--jbgo))",900:"rgba(54, 83, 20, var(--jbgo))",950:"rgba(26, 46, 5, var(--jbgo))"},green:{"":"green",100:"rgba(220, 252, 231, var(--jbgo))",200:"rgba(187, 247, 208, var(--jbgo))",300:"rgba(134, 239, 172, var(--jbgo))",400:"rgba(74, 222, 128, var(--jbgo))",50:"rgba(240, 253, 244, var(--jbgo))",500:"rgba(34, 197, 94, var(--jbgo))",600:"rgba(22, 163, 74, var(--jbgo))",700:"rgba(21, 128, 61, var(--jbgo))",800:"rgba(22, 101, 52, var(--jbgo))",900:"rgba(20, 83, 45, var(--jbgo))",950:"rgba(5, 46, 22, var(--jbgo))"},emerald:{"":"rgba(16, 185, 129, var(--jbgo))",100:"rgba(209, 250, 229, var(--jbgo))",200:"rgba(167, 243, 208, var(--jbgo))",300:"rgba(110, 231, 183, var(--jbgo))",400:"rgba(52, 211, 153, var(--jbgo))",50:"rgba(236, 253, 245, var(--jbgo))",500:"rgba(16, 185, 129, var(--jbgo))",600:"rgba(5, 150, 105, var(--jbgo))",700:"rgba(4, 120, 87, var(--jbgo))",800:"rgba(6, 95, 70, var(--jbgo))",900:"rgba(6, 78, 59, var(--jbgo))",950:"rgba(2, 44, 34, var(--jbgo))"},teal:{"":"teal",100:"rgba(204, 251, 241, var(--jbgo))",200:"rgba(153, 246, 228, var(--jbgo))",300:"rgba(94, 234, 212, var(--jbgo))",400:"rgba(45, 212, 191, var(--jbgo))",50:"rgba(240, 253, 250, var(--jbgo))",500:"rgba(20, 184, 166, var(--jbgo))",600:"rgba(13, 148, 136, var(--jbgo))",700:"rgba(15, 118, 110, var(--jbgo))",800:"rgba(17, 94, 89, var(--jbgo))",900:"rgba(19, 78, 74, var(--jbgo))",950:"rgba(4, 47, 46, var(--jbgo))"},cyan:{"":"cyan",100:"rgba(207, 250, 254, var(--jbgo))",200:"rgba(165, 243, 252, var(--jbgo))",300:"rgba(103, 232, 249, var(--jbgo))",400:"rgba(34, 211, 238, var(--jbgo))",50:"rgba(236, 254, 255, var(--jbgo))",500:"rgba(6, 182, 212, var(--jbgo))",600:"rgba(8, 145, 178, var(--jbgo))",700:"rgba(14, 116, 144, var(--jbgo))",800:"rgba(21, 94, 117, var(--jbgo))",900:"rgba(22, 78, 99, var(--jbgo))",950:"rgba(8, 51, 68, var(--jbgo))"},sky:{"":"rgba(56, 189, 248, var(--jbgo))",100:"rgba(224, 242, 254, var(--jbgo))",200:"rgba(186, 230, 253, var(--jbgo))",300:"rgba(125, 211, 252, var(--jbgo))",400:"rgba(56, 189, 248, var(--jbgo))",50:"rgba(240, 249, 255, var(--jbgo))",500:"rgba(14, 165, 233, var(--jbgo))",600:"rgba(2, 132, 199, var(--jbgo))",700:"rgba(3, 105, 161, var(--jbgo))",800:"rgba(7, 89, 133, var(--jbgo))",900:"rgba(12, 74, 110, var(--jbgo))",950:"rgba(8, 47, 73, var(--jbgo))"},blue:{"":"blue",100:"rgba(219, 234, 254, var(--jbgo))",200:"rgba(191, 219, 254, var(--jbgo))",300:"rgba(147, 197, 253, var(--jbgo))",400:"rgba(96, 165, 250, var(--jbgo))",50:"rgba(239, 246, 255, var(--jbgo))",500:"rgba(59, 130, 246, var(--jbgo))",600:"rgba(37, 99, 235, var(--jbgo))",700:"rgba(29, 78, 216, var(--jbgo))",800:"rgba(30, 64, 175, var(--jbgo))",900:"rgba(30, 58, 138, var(--jbgo))",950:"rgba(23, 37, 84, var(--jbgo))"},indigo:{"":"indigo",100:"rgba(224, 231, 255, var(--jbgo))",200:"rgba(199, 210, 254, var(--jbgo))",300:"rgba(165, 180, 252, var(--jbgo))",400:"rgba(129, 140, 248, var(--jbgo))",50:"rgba(238, 242, 255, var(--jbgo))",500:"rgba(99, 102, 241, var(--jbgo))",600:"rgba(79, 70, 229, var(--jbgo))",700:"rgba(67, 56, 202, var(--jbgo))",800:"rgba(55, 48, 163, var(--jbgo))",900:"rgba(49, 46, 129, var(--jbgo))",950:"rgba(30, 27, 75, var(--jbgo))"},violet:{"":"rgba(76, 29, 149, var(--jbgo))",100:"rgba(237, 233, 254, var(--jbgo))",200:"rgba(221, 214, 254, var(--jbgo))",300:"rgba(196, 181, 253, var(--jbgo))",400:"rgba(167, 139, 250, var(--jbgo))",50:"rgba(245, 243, 255, var(--jbgo))",500:"rgba(139, 92, 246, var(--jbgo))",600:"rgba(124, 58, 237, var(--jbgo))",700:"rgba(109, 40, 217, var(--jbgo))",800:"rgba(91, 33, 182, var(--jbgo))",900:"rgba(76, 29, 149, var(--jbgo))",950:"rgba(46, 16, 101, var(--jbgo))"},purple:{"":"purple",100:"rgba(243, 232, 255, var(--jbgo))",200:"rgba(233, 213, 255, var(--jbgo))",300:"rgba(216, 180, 254, var(--jbgo))",400:"rgba(192, 132, 252, var(--jbgo))",50:"rgba(250, 245, 255, var(--jbgo))",500:"rgba(168, 85, 247, var(--jbgo))",600:"rgba(147, 51, 234, var(--jbgo))",700:"rgba(126, 34, 206, var(--jbgo))",800:"rgba(107, 33, 168, var(--jbgo))",900:"rgba(88, 28, 135, var(--jbgo))",950:"rgba(59, 7, 100, var(--jbgo))"},fuchsia:{"":"rgba(232, 121, 249, var(--jbgo))",100:"rgba(250, 232, 255, var(--jbgo))",200:"rgba(245, 208, 254, var(--jbgo))",300:"rgba(240, 171, 252, var(--jbgo))",400:"rgba(232, 121, 249, var(--jbgo))",50:"rgba(253, 244, 255, var(--jbgo))",500:"rgba(217, 70, 239, var(--jbgo))",600:"rgba(192, 38, 211, var(--jbgo))",700:"rgba(162, 28, 175, var(--jbgo))",800:"rgba(134, 25, 143, var(--jbgo))",900:"rgba(112, 26, 117, var(--jbgo))",950:"rgba(74, 4, 78, var(--jbgo))"},pink:{"":"pink",100:"rgba(252, 231, 243, var(--jbgo))",200:"rgba(251, 207, 232, var(--jbgo))",300:"rgba(249, 168, 212, var(--jbgo))",400:"rgba(244, 114, 182, var(--jbgo))",50:"rgba(253, 242, 248, var(--jbgo))",500:"rgba(236, 72, 153, var(--jbgo))",600:"rgba(219, 39, 119, var(--jbgo))",700:"rgba(190, 24, 93, var(--jbgo))",800:"rgba(157, 23, 77, var(--jbgo))",900:"rgba(131, 24, 67, var(--jbgo))",950:"rgba(80, 7, 36, var(--jbgo))"},rose:{"":"rgba(159, 18, 57, var(--jbgo))",100:"rgba(255, 228, 230, var(--jbgo))",200:"rgba(254, 205, 211, var(--jbgo))",300:"rgba(253, 164, 175, var(--jbgo))",400:"rgba(251, 113, 133, var(--jbgo))",50:"rgba(255, 241, 242, var(--jbgo))",500:"rgba(244, 63, 94, var(--jbgo))",600:"rgba(225, 29, 72, var(--jbgo))",700:"rgba(190, 18, 60, var(--jbgo))",800:"rgba(159, 18, 57, var(--jbgo))",900:"rgba(136, 19, 55, var(--jbgo))",950:"rgba(76, 5, 25, var(--jbgo))"},"x-bg-dim":{"":"rgba(21, 32, 43, var(--jbgo))"},"x-bg-dark":{"":"rgba(0, 0, 0, var(--jbgo))"},"x-bg-light":{"":"rgba(255, 255, 255, var(--jbgo))"},"x-neutral":{"000":"rgba(242, 242, 242, var(--jbgo))","050":"rgba(235, 235, 235, var(--jbgo))",100:"rgba(217, 217, 217, var(--jbgo))",1e3:"rgba(20, 20, 20, var(--jbgo))",1100:"rgba(13, 13, 13, var(--jbgo))",200:"rgba(204, 204, 204, var(--jbgo))",300:"rgba(178, 178, 178, var(--jbgo))",400:"rgba(153, 153, 153, var(--jbgo))",500:"rgba(128, 128, 128, var(--jbgo))",600:"rgba(102, 102, 102, var(--jbgo))",700:"rgba(77, 77, 77, var(--jbgo))",800:"rgba(51, 51, 51, var(--jbgo))",900:"rgba(38, 38, 38, var(--jbgo))"}},em=new Map,eg=(()=>{let e=new Map,t=e=>`${e}px`,r=e=>`${100*e}%`,n=["px",0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,9,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,52,56,60,64,68,72,76,80,84,88,96,108,120],a=[1,2,3,4,6,8,12],o=0,i=(t,r)=>{let n=N(t.replace(".0",""));em.set(n,o++),e.set(n,r)};for(let e of n){let r="px"===e?1:4*e;i(`m-${e}`,e=>e.margin=t(r)),i(`mt-${e}`,e=>e["margin-top"]=t(r)),i(`mr-${e}`,e=>e["margin-right"]=t(r)),i(`ml-${e}`,e=>e["margin-left"]=t(r)),i(`mb-${e}`,e=>e["margin-bottom"]=t(r)),i(`mx-${e}`,e=>e["margin-left"]=e["margin-right"]=t(r)),i(`my-${e}`,e=>e["margin-top"]=e["margin-bottom"]=t(r)),i(`ms-${e}`,e=>e["margin-inline-start"]=t(r)),i(`me-${e}`,e=>e["margin-inline-end"]=t(r)),i(`-m-${e}`,e=>e.margin=t(-r)),i(`-mt-${e}`,e=>e["margin-top"]=t(-r)),i(`-mr-${e}`,e=>e["margin-right"]=t(-r)),i(`-ml-${e}`,e=>e["margin-left"]=t(-r)),i(`-mb-${e}`,e=>e["margin-bottom"]=t(-r)),i(`-mx-${e}`,e=>e["margin-left"]=e["margin-right"]=t(-r)),i(`-my-${e}`,e=>e["margin-top"]=e["margin-bottom"]=t(-r)),i(`-ms-${e}`,e=>e["margin-inline-start"]=t(-r)),i(`-me-${e}`,e=>e["margin-inline-end"]=t(-r)),i(`p-${e}`,e=>e.padding=t(r)),i(`pt-${e}`,e=>e["padding-top"]=t(r)),i(`pr-${e}`,e=>e["padding-right"]=t(r)),i(`pl-${e}`,e=>e["padding-left"]=t(r)),i(`pb-${e}`,e=>e["padding-bottom"]=t(r)),i(`px-${e}`,e=>e["padding-left"]=e["padding-right"]=t(r)),i(`py-${e}`,e=>e["padding-top"]=e["padding-bottom"]=t(r)),i(`ps-${e}`,e=>e["padding-inline-start"]=t(r)),i(`pe-${e}`,e=>e["padding-inline-end"]=t(r)),i(`w-${e}`,e=>e.width=e["min-width"]=t(r)),i(`w-min-${e}`,e=>e["min-width"]=t(r)),i(`w-max-${e}`,e=>e["max-width"]=t(r)),i("w-max-full",e=>e["max-width"]="100%"),i("w-min-full",e=>e["min-width"]="100%"),i(`h-${e}`,e=>e.height=t(r)),i(`h-min-${e}`,e=>e["min-height"]=t(r)),i(`h-max-${e}`,e=>e["max-height"]=t(r)),i("h-max-full",e=>e["max-height"]="100%"),i("h-min-full",e=>e["min-height"]="100%"),i(`gap-${e}`,e=>e.gap=t(r))}for(let e of(i("h-full",e=>e.height=r(1)),i("w-full",e=>e.width=r(1)),i("w-fit",e=>e.width="fit-content"),a))for(let t=1;t<e;t++)i(`w-${t}/${e}`,n=>n.width=r(t/e)),i(`h-${t}/${e}`,n=>n.height=r(t/e));for(let e=0;e<105;e+=5)i(`opacity-${e}`,t=>t.opacity=`${e/100}`),i(`bg-opacity-${e}`,t=>t["--jbgo"]=`${e/100}`),i(`border-opacity-${e}`,t=>t["--jbo"]=`${e/100}`),i(`text-opacity-${e}`,t=>t["--jtxo"]=`${e/100}`);for(let e of[["-none",0],["-xs",.5],["-sm",1],["",2],["-md",2],["-lg",3],["-xl",4],["-2xl",5],["-3xl",6]]){let[r,n]=e;i(`border${r}`,e=>e["border-width"]=t(n)),i(`border-t${r}`,e=>e["border-top-width"]=t(n)),i(`border-b${r}`,e=>e["border-bottom-width"]=t(n)),i(`border-l${r}`,e=>e["border-left-width"]=t(n)),i(`border-r${r}`,e=>e["border-right-width"]=t(n))}for(let e of[["bold",700],["semibold",600],["medium",500],["normal",400],["black",900],["light",300]])i(`font-${e[0]}`,t=>t["font-weight"]=`${e[1]}`);for(let e of(i("text-2xs",e=>{e["--jf-text-size"]=e["font-size"]=t(11),e["--jf-line-height"]=e["line-height"]="1.5"}),i("text-xs",e=>{e["--jf-text-size"]=e["font-size"]=t(12),e["--jf-line-height"]=e["line-height"]="1.5"}),i("text-sm",e=>{e["--jf-text-size"]=e["font-size"]=t(14),e["--jf-line-height"]=e["line-height"]="1.5"}),[["base",15],["lg",17],["xl",20],["2xl",23],["3xl",26],["4xl",31],["5xl",34]])){let[r,n]=e;i(`text-${r}`,e=>e["--jf-text-size"]=e["font-size"]=t(n))}for(let e of(i("underline",e=>e["text-decoration-line"]="underline"),i("no-underline",e=>e["text-decoration-line"]="none"),i("italic",e=>e["font-style"]="italic"),i("not-italic",e=>e["font-style"]="normal"),i("line-through",e=>e["text-decoration-line"]="line-through"),i("font-sans",e=>e["font-family"]="ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'"),i("font-serif",e=>e["font-family"]="ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif"),i("font-mono",e=>e["font-family"]="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"),["left","center","right","start","end"]))i(`text-${e}`,t=>t["text-align"]=e);for(let e of(i("whitespace-normal",e=>e["white-space"]="normal"),i("whitespace-nowrap",e=>e["white-space"]="nowrap"),i("whitespace-pre",e=>e["white-space"]="pre"),i("whitespace-pre-line",e=>e["white-space"]="pre-line"),i("whitespace-pre-wrap",e=>e["white-space"]="pre-wrap"),i("whitespace-break-spaces",e=>e["white-space"]="break-spaces"),[["tighter",-.05],["tight",-.025],["normal",0],["wide",.025],["wider",.05],["widest",.1]])){let[t,r]=e;i(`tracking-${t}`,e=>e["letter-spacing"]=`${r}`)}for(let e of[["none",1],["tight",1.25],["snug",1.375],["normal",1.5],["relaxed",1.625],["loose",2]]){let[t,r]=e;i(`leading-${t}`,e=>e["line-height"]=`${r}`)}for(let e of[["3",12],["4",16],["5",20],["6",24],["7",28],["8",32],["9",36],["10",40]]){let[r,n]=e;i(`leading-${r}`,e=>e["line-height"]=t(n))}for(let e of(i("text-box-trim",e=>{e["text-box-trim"]="trim-both",e["text-box-edge"]="cap alphabetic"}),[["-none",0],["-xs",2],["-sm",4],["-md",6],["",8],["-lg",12],["-xl",16],["-2xl",24],["-3xl",36],["-full",9999]])){let[r,n]=e;i(`rounded${r}`,e=>e["border-radius"]=t(n)),i(`rounded-t${r}`,e=>e["border-top-left-radius"]=e["border-top-right-radius"]=t(n)),i(`rounded-b${r}`,e=>e["border-bottom-left-radius"]=e["border-bottom-right-radius"]=t(n)),i(`rounded-l${r}`,e=>e["border-top-left-radius"]=e["border-bottom-left-radius"]=t(n)),i(`rounded-r${r}`,e=>e["border-top-right-radius"]=e["border-bottom-right-radius"]=t(n)),i(`rounded-tr${r}`,e=>e["border-top-right-radius"]=t(n)),i(`rounded-br${r}`,e=>e["border-bottom-right-radius"]=t(n)),i(`rounded-bl${r}`,e=>e["border-bottom-left-radius"]=t(n)),i(`rounded-tl${r}`,e=>e["border-top-left-radius"]=t(n))}for(let e of["text","bg","border"])for(let t in ef){let r=ef[t];for(let n in r){let a=`${e}-${""===n?t:`${t}-${n}`}`;switch(e){case"text":i(a,e=>e["--jf-text-color"]=e.color=`${r[n]?.replace("--jbgo","--jtxo")}`);break;case"bg":i(a,e=>e["--jf-bg-color"]=e["background-color"]=`${r[n]}`);break;case"border":i(a,e=>e["--jf-border-color"]=e["border-color"]=`${r[n]?.replace("--jbgo","--jbo")}`)}}}for(let e of(i("hidden",e=>e.display="none"),i("bg-transparent",e=>e["background-color"]="transparent"),i("border-transparent",e=>e["border-color"]="transparent"),["none","auto"]))i(`pointer-events-${e}`,t=>t["pointer-events"]=e);for(let e of["none","text","auto"])i(`select-${e}`,t=>t["user-select"]=e);for(let[e,t]of[["static","static"],["fixed","fixed"],["absolute","absolute"],["relative","relative"],["sticky","sticky"]])i(e,e=>e.position=t);for(let e of n){let r="px"===e?1:4*e;i(`top-${e}`,e=>e.top=t(r)),i(`right-${e}`,e=>e.right=t(r)),i(`bottom-${e}`,e=>e.bottom=t(r)),i(`left-${e}`,e=>e.left=t(r)),i(`inset-${e}`,e=>e.inset=t(r)),i(`inset-x-${e}`,e=>e.left=e.right=t(r)),i(`inset-y-${e}`,e=>e.top=e.bottom=t(r)),i(`-top-${e}`,e=>e.top=t(-r)),i(`-right-${e}`,e=>e.right=t(-r)),i(`-bottom-${e}`,e=>e.bottom=t(-r)),i(`-left-${e}`,e=>e.left=t(-r)),i(`-inset-${e}`,e=>e.inset=t(-r)),i(`-inset-x-${e}`,e=>e.left=e.right=t(-r)),i(`-inset-y-${e}`,e=>e.top=e.bottom=t(-r))}for(let e of(i("top-full",e=>e.top=r(1)),i("right-full",e=>e.right=r(1)),i("bottom-full",e=>e.bottom=r(1)),i("left-full",e=>e.left=r(1)),i("inset-full",e=>e.inset=r(1)),i("top-auto",e=>e.top="auto"),i("right-auto",e=>e.right="auto"),i("bottom-auto",e=>e.bottom="auto"),i("left-auto",e=>e.left="auto"),i("inset-auto",e=>e.inset="auto"),a))for(let t=1;t<e;t++)i(`top-${t}/${e}`,n=>n.top=r(t/e)),i(`right-${t}/${e}`,n=>n.right=r(t/e)),i(`bottom-${t}/${e}`,n=>n.bottom=r(t/e)),i(`left-${t}/${e}`,n=>n.left=r(t/e)),i(`inset-${t}/${e}`,n=>n.inset=r(t/e));for(let e=1;e<=30;e++)i(`z-${e}`,t=>t["z-index"]=`${e}`);for(let e of(i("flex",e=>e.display="flex"),[["row","row"],["row-reverse","row-reverse"],["col","column"],["col-reverse","column-reverse"]]))i(`flex-${e[0]}`,t=>t["flex-direction"]=e[1]);for(let e of[["start","flex-start"],["end","flex-end"],["center","center"],["between","space-between"],["around","space-around"],["evenly","space-evenly"]])i(`justify-${e[0]}`,t=>t["justify-content"]=e[1]),i(`content-${e[0]}`,t=>t["align-content"]=e[1]);for(let e of[["start","flex-start"],["end","flex-end"],["center","center"],["stretch","stretch"]])i(`items-${e[0]}`,t=>t["align-items"]=e[1]),i(`self-${e[0]}`,t=>t["align-self"]=e[1]);for(let e of["nowarp","wrap","wrap-reverse"])i(`flex-${e}`,t=>t["flex-wrap"]=e);for(let e of[["1-auto","1 1 auto"],["initial","0 1 auto"]])i(`flex-${e[0]}`,t=>t.flex=e[1]);for(let e of(i("flex-1",e=>e.flex=1),["","-x","-y"]))i(`overflow${e}-clip`,t=>t[`overflow${e}`]="clip"),i(`overflow${e}-hidden`,t=>t[`overflow${e}`]="hidden"),i(`overflow${e}-visible`,t=>t[`overflow${e}`]="visible"),i(`overflow${e}-scroll`,t=>t[`overflow${e}`]="scroll"),i(`overflow${e}-auto`,t=>t[`overflow${e}`]="auto");for(let e of[["","1"],["-0","0"]])i(`grow${e[0]}`,t=>t["flex-grow"]=e[1]),i(`shrink${e[0]}`,t=>t["flex-shrink"]=e[1]);for(let e of(i("bg-gradient-to-t",e=>{e["background-image"]="linear-gradient(to top, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-tr",e=>{e["background-image"]="linear-gradient(to right top, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-r",e=>{e["background-image"]="linear-gradient(to right, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-br",e=>{e["background-image"]="linear-gradient(to right bottom, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-b",e=>{e["background-image"]="linear-gradient(to bottom, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-bl",e=>{e["background-image"]="linear-gradient(to left bottom, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-l",e=>{e["background-image"]="linear-gradient(to left, var(--bg-gradient-from), var(--bg-gradient-to))"}),i("bg-gradient-to-tl",e=>{e["background-image"]="linear-gradient(to left top, var(--bg-gradient-from), var(--bg-gradient-to))"}),["from","to"]))for(let t in ef){let r=ef[t];for(let n in r){let a=`${e}-${""===n?t:`${t}-${n}`}`;switch(e){case"from":i(a,e=>e["--bg-gradient-from"]=`${r[n]}`);break;case"to":i(a,e=>e["--bg-gradient-to"]=`${r[n]}`)}}}for(let e of(i("break-normal",e=>{e["overflow-wrap"]="normal",e["word-break"]="normal"}),i("break-words",e=>e["overflow-wrap"]="break-word"),i("break-all",e=>e["word-break"]="break-all"),i("break-keep",e=>e["word-break"]="keep-all"),i("transition-all",e=>e["transition-property"]="all"),i("transition-colors",e=>e["transition-property"]="background-color, color"),i("transition-opacity",e=>e["transition-property"]="opacity"),i("transition-shadow",e=>e["transition-property"]="box-shadow"),i("transition-transform",e=>e["transition-property"]="transform"),[0,50,75,100,150,200,300,500,700,1e3,1500,2e3,3e3,4e3,5e3]))i(`duration-${e}`,t=>t["transition-duration"]=`${e}ms`);i("ease-linear",e=>e["transition-timing-function"]="linear"),i("ease-in",e=>e["transition-timing-function"]="ease-in"),i("ease-out",e=>e["transition-timing-function"]="ease-out"),i("ease-in-out",e=>e["transition-timing-function"]="ease-in-out");for(let e=0;e<=150;e+=5)i(`scale-${e}`,t=>{t["--jf-scale"]=e/100,t.transform=`scale(${e/100})`}),i(`scale-x-${e}`,t=>t.transform=`scaleX(${e/100})`),i(`scale-y-${e}`,t=>t.transform=`scaleY(${e/100})`);for(let e of(i("outline-none",e=>e["outline-style"]="none"),i("transform-none",e=>e.transform="none"),[0,1,2,3,6,12,45,90,180]))i(`rotate-${e}`,t=>t.transform=`rotate(${e}deg)`),i(`-rotate-${e}`,t=>t.transform=`rotate(-${e}deg)`);for(let e of[0,1,2,3,6,12])i(`skew-x-${e}`,t=>t.transform=`skewX(${e}deg)`),i(`-skew-x-${e}`,t=>t.transform=`skewX(-${e}deg)`),i(`skew-y-${e}`,t=>t.transform=`skewY(${e}deg)`),i(`-skew-y-${e}`,t=>t.transform=`skewY(-${e}deg)`);for(let e of["x","y"])i(`translate-${e}-px`,r=>r.transform=`translate${e.toUpperCase()}(${t(1)})`),i(`-translate-${e}-px`,r=>r.transform=`translate${e.toUpperCase()}(${t(-1)})`);for(let e of n.filter(e=>"number"==typeof e)){let r=4*e;for(let n of["x","y"])i(`translate-${n}-${e}`,e=>e.transform=`translate${n.toUpperCase()}(${t(r)})`),i(`-translate-${n}-${e}`,e=>e.transform=`translate${n.toUpperCase()}(${t(-r)})`)}for(let[e,t]of[["center","center"],["top","top"],["top-right","top right"],["right","right"],["bottom-right","bottom right"],["bottom","bottom"],["bottom-left","bottom left"],["left","left"],["top-left","top left"]])i(`origin-${e}`,e=>e["transform-origin"]=t);for(let[e,t]of[["-none",null],["-xs","2px"],["-sm","4px"],["","8px"],["-md","12px"],["-lg","16px"],["-xl","24px"],["-2xl","40px"],["-3xl","64px"]])i(`blur${e}`,e=>e.filter=t?`blur(${t})`:"");return i("shadow-none",e=>e["box-shadow"]="none"),i("shadow-sm",e=>e["box-shadow"]="0 1px 2px 0 rgba(0, 0, 0, 0.05)"),i("shadow",e=>e["box-shadow"]="0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)"),i("shadow-md",e=>e["box-shadow"]="0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)"),i("shadow-lg",e=>e["box-shadow"]="0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)"),i("shadow-xl",e=>e["box-shadow"]="0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)"),i("shadow-2xl",e=>e["box-shadow"]="0 25px 50px -12px rgba(0, 0, 0, 0.25)"),i("shadow-inner",e=>e["box-shadow"]="inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)"),i("animate-none",e=>e.animation="none"),i("animate-spin",e=>e.animation="jf-spin 1s linear infinite"),i("animate-ping",e=>e.animation="jf-ping 1s cubic-bezier(0, 0, 0.2, 1) infinite"),i("animate-pulse",e=>e.animation="jf-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"),i("animate-bounce",e=>e.animation="jf-bounce 1s infinite"),e})(),ep={11:"dark",12:"light",13:"dim"},eh={1:"hover",2:"focus",3:"active",4:":selected",5:"disabled",6:"invalid",7:"required",76:":placeholder",100:"active"},eb={2:"focus",3:"active",4:":selected",5:"disabled",6:"invalid",7:"required"},e$={33:"dark:hover",34:"light:hover",35:"dim:hover"},ev={43:"xs:light",44:"xs:dark",45:"xs:dim",46:"sm:light",47:"sm:dark",48:"sm:dim",49:"md:light",50:"md:dark",51:"md:dim",52:"lg:light",53:"lg:dark",54:"lg:dim",55:"xl:light",56:"xl:dark",57:"xl:dim",58:"2xl:light",59:"2xl:dark",60:"2xl:dim",61:"max-sm:light",62:"max-sm:dark",63:"max-sm:dim",64:"max-md:light",65:"max-md:dark",66:"max-md:dim",67:"max-lg:light",68:"max-lg:dark",69:"max-lg:dim",70:"max-xl:light",71:"max-xl:dark",72:"max-xl:dim",73:"max-2xl:light",74:"max-2xl:dark",75:"max-2xl:dim"},ey={28:"@media only screen and (min-width: 600px)",29:"@media only screen and (min-width: 768px)",30:"@media only screen and (min-width: 992px)",31:"@media only screen and (min-width: 1200px)",32:"@media only screen and (min-width: 1536px)",37:"@media only screen and (max-width: 599px)",38:"@media only screen and (max-width: 599px)",39:"@media only screen and (max-width: 767px)",40:"@media only screen and (max-width: 991px)",41:"@media only screen and (max-width: 1199px)",42:"@media only screen and (max-width: 1535px)"},ew={14:"portrait",15:"landscape"},ej=e=>Object.entries(e).map(([e,t])=>`${e}:${t}`).join(";"),ex="-40lbxk0",e_=([e,t])=>{let r={};if(eg.get(t)?.(r),0===e)return`.jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}}`;if(e in ep)return`[data-theme="${ep[e]}"] .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}}`;if(17===e)return`[dir="rtl"] .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}}`;if(18===e)return`[dir="ltr"] .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}}`;if(16===e)return`@media (prefers-contrast: high) { .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}} }`;if(e in ew)return`@media (orientation: ${ew[e]}) { .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}} }`;if(e in eh){let n=[],a=ej(r),o=`${t.toString(36)}${e}`;if(e in eb)switch(e){case 2:n.push(`.jetfuel-style-root .j${ex}.j${o}:focus-within{${a}}`);break;case 6:n.push(`.jetfuel-style-root .j${ex}.j${o}[data-error]{${a}}`);break;default:n.push(`.jetfuel-style-root .j${ex}.j${o}:has(input:${eb[e]},textarea:${eb[e]},select:${eb[e]}){${a}}`)}return n.push(`.jetfuel-style-root .j${o}:${eh[e]}{${a}}`),n.join(`
`)}if(e in e$){let[n,a]=e$[e]?.split(":")??[];return n&&a?`[data-theme="${n}"] .jetfuel-style-root .j${t.toString(36)}${e}:${a}{${ej(r)}}`:""}if(e in ev){let[n,a]=ev[e]?.split(":")??[];if(!n||!a)return"";let o={"2xl":"min-width: 1536px",lg:"min-width: 992px","max-2xl":"max-width: 1535px","max-lg":"max-width: 991px","max-md":"max-width: 767px","max-sm":"max-width: 599px","max-xl":"max-width: 1199px",md:"min-width: 768px",sm:"min-width: 600px",xl:"min-width: 1200px",xs:"min-width: 0px"}[n];return o?`@media (${o}) { [data-theme="${a}"] .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}} }`:""}return e in ey?`${ey[e]} { .jetfuel-style-root .j${t.toString(36)}${e}{${ej(r)}}}`:""},ek=null,eC=[],eS=new Map,eN=new Set;function eU(e,t){return e[0]!==t[0]?e[0]-t[0]:(em.get(e[1])??Number.MAX_SAFE_INTEGER)-(em.get(t[1])??Number.MAX_SAFE_INTEGER)}let eE=new Set,eA=new Set;function eF(e){let t=!1;for(let[r,n]of e){let e=`${r}:${n}`;eA.has(e)||(eE.add(e),t=!0)}t&&queueMicrotask(()=>{if(!eE.size)return;let e=document.createElement("style"),t=[];for(let e of eE){let r=e.indexOf(":"),n=e.slice(0,r),a=e.slice(r+1),o=`${n}${a}`.replace(/[^a-zA-Z0-9]/g,"");t.push(`.jetfuel-style-root .${o}.${o} { ${n}: ${a}; }`),eA.add(e)}e.innerText=t.join(""),document.head.appendChild(e),eE.clear()})}function eM(e,t){return(function(e){let t=[];for(let r of e.children){let n=e.dom.el(r);void 0!==n&&t.push(n)}return t})(e).map((e,r)=>t?t(e,r):(0,v.jsx)(aQ,{el:e},e?.id||`child-${r}`))}let eI={ar:"ar_SA","ar-x-fm":"ar_SA",ca:"ca_ES",cs:"cs_CZ",da:"da_DK",de:"de_DE",el:"el_GR","en-gb":"en_GB",es:"es_ES",fi:"fi_FI",fr:"fr_FR",he:"he_IL",hi:"hi_IN",hr:"hr_HR",hu:"hu_HU",id:"id_ID",it:"it_IT",ja:"ja_JP",ko:"ko_KR",msa:"ms_MY",nl:"nl_NL",no:"no_NO",pl:"pl_PL",pt:"pt_BR",ro:"ro_RO",ru:"ru_RU",sk:"sk_SK",sv:"sv_SE",th:"th_TH",tr:"tr_TR",uk:"uk_UA",vi:"vi_VN","zh-cn":"zh_CN","zh-tw":"zh_TW"};function eT(){let e=document.querySelector('meta[property="csp-nonce"]')?.getAttribute("content");return e||document.getElementById("nonce-csp")?.nonce||void 0}let eP="com.twitter.twitter.siwa",eR=(0,y.createContext)(void 0);function eD(e){let t=(0,y.useRef)(e);return(0,y.useEffect)(()=>{t.current=e},[e]),(0,y.useCallback)((...e)=>t.current(...e),[])}let eO=(0,y.createContext)({canSubmit:!1,change:(e,t)=>{},errors:{},setErrors:()=>{},setFocus:()=>{},submissionKey:void 0,submissionResult:void 0,submissionStatus:"pending",submit:()=>{},validationStatus:"pending",values:{}}),eB=[0,2,4,6,9];(0,y.createContext)({groupKeys:new Set,active:new Set,register:e=>{}});let eL=e=>{switch(e){case 2:return"email";case 3:case 7:return"numeric";case 5:return"tel";case 6:return"url";default:return"text"}},ez=e=>{switch(e){case 2:return"email";case 7:return"one-time-code";case 5:return"tel";case 6:return"url";case 11:return"name";case 0:case 9:return"on";case 4:return"username";case 1:return"new-password";case 14:return"current-password";default:return"off"}},eX=e=>{switch(e){case 14:case 1:return"password";case 2:return"email";case 3:return"number";case 5:return"tel";case 6:return"url";case 8:return"hidden";case 10:return"date";default:return"text"}},eK=(0,y.createContext)(null);function eG({p:e,el:t}){let r=ec(),n=e.action("next"),a=e.strDict("errors"),{setErrors:o}=(0,y.useContext)(eO),i=eD(()=>{n&&n(),a&&o(a);let e=eM(t),i=r.Runtime.addToast;if(e&&e.length>0&&i&&e[0]){let e=t?.children&&t.children.length>0?t.children[0]:void 0,r=void 0===e?null:t?.dom?.el(e);r&&i(r)}}),l=(0,y.useRef)(!1);return(0,y.useEffect)(()=>{l.current||(l.current=!0,i())},[i]),null}function eW(e,t){let r;return function(...n){clearTimeout(r),r=setTimeout(()=>e.apply(this,n),t)}}let eY=0;function eH(e){let t=(e.split(/[?#]/,1)[0]??e).split("/");for(let e=t.length-1;e>=0;e--){let r=t[e];if(r)return r}}let eq=(e,t)=>{switch(e){case 10:if(!/^\d{4}-\d{2}-\d{2}$/.test(t))return"Invalid Date";return t;case 4:return t.startsWith("@")?t:`@${t}`;default:return t}},eV=(e,t)=>4===e?t.replace("@",""):t,eJ={name:"United States",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},eZ=[{name:"Afghanistan",dial_code:"+93",pattern:"### ### ####",limit:12},{name:"Albania",dial_code:"+355",pattern:"### ### ###",limit:11},{name:"Algeria",dial_code:"+213",pattern:"### ## ## ##",limit:12},{name:"Andorra",dial_code:"+376",pattern:"### ###",limit:7},{name:"Angola",dial_code:"+244",pattern:"### ### ###",limit:11},{name:"Antigua and Barbuda",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Argentina",dial_code:"+54",pattern:"##########",limit:10},{name:"Armenia",dial_code:"+374",pattern:"## ######",limit:9},{name:"Australia",dial_code:"+61",pattern:"#### ### ###",limit:12},{name:"Austria",dial_code:"+43",pattern:"#### ####",limit:9},{name:"Azerbaijan",dial_code:"+994",pattern:"## ### ## ##",limit:11},{name:"Bahamas",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Bahrain",dial_code:"+973",pattern:"#### ####",limit:9},{name:"Bangladesh",dial_code:"+880",pattern:"####-#######",limit:12},{name:"Barbados",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Belarus",dial_code:"+375",pattern:"## ###-##-##",limit:12},{name:"Belgium",dial_code:"+32",pattern:"### ## ## ##",limit:12},{name:"Belize",dial_code:"+501",pattern:"#### ####",limit:9},{name:"Benin",dial_code:"+229",pattern:"## ## ## ##",limit:11},{name:"Bhutan",dial_code:"+975",pattern:"##-###-###",limit:10},{name:"Bolivia",dial_code:"+591",pattern:"###-###-###",limit:12},{name:"Bosnia and Herzegovina",dial_code:"+387",pattern:"## ### ###",limit:10},{name:"Botswana",dial_code:"+267",pattern:"### ### ###",limit:11},{name:"Brazil",dial_code:"+55",pattern:"(##) ####-####",limit:14},{name:"Brunei",dial_code:"+673",pattern:"#### ####",limit:9},{name:"Bulgaria",dial_code:"+359",pattern:"### ### ###",limit:11},{name:"Burkina Faso",dial_code:"+226",pattern:"## ## ## ##",limit:11},{name:"Burundi",dial_code:"+257",pattern:"## ## ## ##",limit:11},{name:"Cabo Verde",dial_code:"+238",pattern:"### ### ###",limit:11},{name:"Cambodia",dial_code:"+855",pattern:"##-###-####",limit:11},{name:"Cameroon",dial_code:"+237",pattern:"### ### ###",limit:11},{name:"Canada",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Central African Republic",dial_code:"+236",pattern:"## ### ###",limit:10},{name:"Chad",dial_code:"+235",pattern:"## ## ## ##",limit:11},{name:"Chile",dial_code:"+56",pattern:"##-####-####",limit:13},{name:"China",dial_code:"+86",pattern:"### #### ####",limit:12},{name:"Colombia",dial_code:"+57",pattern:"### ### ####",limit:12},{name:"Comoros",dial_code:"+269",pattern:"## ## ## ##",limit:11},{name:"Congo (Brazzaville)",dial_code:"+242",pattern:"### ### ###",limit:11},{name:"Costa Rica",dial_code:"+506",pattern:"####-####",limit:9},{name:"Croatia",dial_code:"+385",pattern:"##-####-####",limit:12},{name:"Cuba",dial_code:"+53",pattern:"###-###-####",limit:12},{name:"Cyprus",dial_code:"+357",pattern:"### ### ###",limit:11},{name:"Czechia",dial_code:"+420",pattern:"### ### ###",limit:11},{name:"Democratic Republic of the Congo",dial_code:"+243",pattern:"### ### ###",limit:11},{name:"Denmark",dial_code:"+45",pattern:"## ## ## ##",limit:9},{name:"Djibouti",dial_code:"+253",pattern:"## ## ## ##",limit:10},{name:"Dominica",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Dominican Republic",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Ecuador",dial_code:"+593",pattern:"##-###-####",limit:12},{name:"Egypt",dial_code:"+20",pattern:"## ### ####",limit:11},{name:"El Salvador",dial_code:"+503",pattern:"####-####",limit:9},{name:"Equatorial Guinea",dial_code:"+240",pattern:"### ### ###",limit:11},{name:"Eritrea",dial_code:"+291",pattern:"### ### ###",limit:11},{name:"Estonia",dial_code:"+372",pattern:"#### ####",limit:9},{name:"Eswatini",dial_code:"+268",pattern:"### ### ###",limit:11},{name:"Ethiopia",dial_code:"+251",pattern:"###-###-####",limit:12},{name:"Fiji",dial_code:"+679",pattern:"### ###",limit:9},{name:"Finland",dial_code:"+358",pattern:"### ## ###",limit:10},{name:"France",dial_code:"+33",pattern:"## ## ## ##",limit:9},{name:"Gabon",dial_code:"+241",pattern:"## ## ## ##",limit:10},{name:"Gambia",dial_code:"+220",pattern:"### ### ###",limit:11},{name:"Georgia",dial_code:"+995",pattern:"### ## ## ##",limit:12},{name:"Germany",dial_code:"+49",pattern:"#### ########",limit:14},{name:"Ghana",dial_code:"+233",pattern:"### ### ###",limit:11},{name:"Greece",dial_code:"+30",pattern:"### ### ####",limit:12},{name:"Grenada",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Guatemala",dial_code:"+502",pattern:"####-####",limit:9},{name:"Guinea",dial_code:"+224",pattern:"### ### ###",limit:11},{name:"Guinea-Bissau",dial_code:"+245",pattern:"### ### ###",limit:11},{name:"Guyana",dial_code:"+592",pattern:"###-###-###",limit:12},{name:"Haiti",dial_code:"+509",pattern:"###-###-####",limit:12},{name:"Honduras",dial_code:"+504",pattern:"####-####",limit:9},{name:"Hungary",dial_code:"+36",pattern:"##-###-####",limit:11},{name:"Iceland",dial_code:"+354",pattern:"### ####",limit:10},{name:"India",dial_code:"+91",pattern:"#####-#####",limit:11},{name:"Indonesia",dial_code:"+62",pattern:"###-###-####",limit:12},{name:"Iran",dial_code:"+98",pattern:"#### ### ####",limit:13},{name:"Iraq",dial_code:"+964",pattern:"###-###-####",limit:12},{name:"Ireland",dial_code:"+353",pattern:"### ### ####",limit:12},{name:"Israel",dial_code:"+972",pattern:"##-#####-###",limit:12},{name:"Italy",dial_code:"+39",pattern:"### #### ####",limit:13},{name:"Jamaica",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Japan",dial_code:"+81",pattern:"##-####-####",limit:13},{name:"Jordan",dial_code:"+962",pattern:"### #######",limit:11},{name:"Kazakhstan",dial_code:"+7",pattern:"### ### ####",limit:12},{name:"Kenya",dial_code:"+254",pattern:"### ### ###",limit:11},{name:"Kiribati",dial_code:"+686",pattern:"### ####",limit:10},{name:"Kuwait",dial_code:"+965",pattern:"#### ####",limit:9},{name:"Kyrgyzstan",dial_code:"+996",pattern:"### ### ###",limit:11},{name:"Laos",dial_code:"+856",pattern:"##-####-####",limit:13},{name:"Latvia",dial_code:"+371",pattern:"##### ###",limit:9},{name:"Lebanon",dial_code:"+961",pattern:"##-###-###",limit:11},{name:"Lesotho",dial_code:"+266",pattern:"### ### ###",limit:11},{name:"Liberia",dial_code:"+231",pattern:"###-###-####",limit:12},{name:"Libya",dial_code:"+218",pattern:"###-###-###",limit:11},{name:"Liechtenstein",dial_code:"+423",pattern:"### ####",limit:10},{name:"Lithuania",dial_code:"+370",pattern:"###-###-###",limit:11},{name:"Luxembourg",dial_code:"+352",pattern:"### ### ###",limit:11},{name:"Madagascar",dial_code:"+261",pattern:"##-###-####",limit:11},{name:"Malawi",dial_code:"+265",pattern:"###-###-###",limit:11},{name:"Malaysia",dial_code:"+60",pattern:"###-#######",limit:11},{name:"Maldives",dial_code:"+960",pattern:"###-###",limit:9},{name:"Mali",dial_code:"+223",pattern:"##-##-##-##",limit:11},{name:"Malta",dial_code:"+356",pattern:"#### ####",limit:9},{name:"Marshall Islands",dial_code:"+692",pattern:"###-####",limit:10},{name:"Mauritania",dial_code:"+222",pattern:"##-##-##-##",limit:11},{name:"Mauritius",dial_code:"+230",pattern:"#### ####",limit:9},{name:"Mexico",dial_code:"+52",pattern:"## #### ####",limit:12},{name:"Micronesia",dial_code:"+691",pattern:"###-####",limit:10},{name:"Moldova",dial_code:"+373",pattern:"##-###-###",limit:11},{name:"Monaco",dial_code:"+377",pattern:"### ### ###",limit:11},{name:"Mongolia",dial_code:"+976",pattern:"###-###-###",limit:11},{name:"Montenegro",dial_code:"+382",pattern:"##-###-###",limit:11},{name:"Morocco",dial_code:"+212",pattern:"##-###-####",limit:12},{name:"Mozambique",dial_code:"+258",pattern:"##-###-###",limit:11},{name:"Myanmar",dial_code:"+95",pattern:"##-###-####",limit:12},{name:"Namibia",dial_code:"+264",pattern:"###-####",limit:10},{name:"Nauru",dial_code:"+674",pattern:"###-###",limit:9},{name:"Nepal",dial_code:"+977",pattern:"##-####-####",limit:13},{name:"Netherlands",dial_code:"+31",pattern:"##-####-####",limit:12},{name:"New Zealand",dial_code:"+64",pattern:"##-###-####",limit:12},{name:"Nicaragua",dial_code:"+505",pattern:"####-####",limit:9},{name:"Niger",dial_code:"+227",pattern:"##-##-##-##",limit:11},{name:"Nigeria",dial_code:"+234",pattern:"###-###-####",limit:12},{name:"North Korea",dial_code:"+850",pattern:"##-####-####",limit:13},{name:"North Macedonia",dial_code:"+389",pattern:"##-###-####",limit:12},{name:"Norway",dial_code:"+47",pattern:"### ## ###",limit:11},{name:"Oman",dial_code:"+968",pattern:"###-####",limit:10},{name:"Pakistan",dial_code:"+92",pattern:"####-#######",limit:12},{name:"Palau",dial_code:"+680",pattern:"###-####",limit:10},{name:"Palestine",dial_code:"+970",pattern:"##-###-####",limit:12},{name:"Panama",dial_code:"+507",pattern:"####-####",limit:9},{name:"Papua New Guinea",dial_code:"+675",pattern:"###-####",limit:10},{name:"Paraguay",dial_code:"+595",pattern:"###-###-###",limit:12},{name:"Peru",dial_code:"+51",pattern:"##-###-####",limit:12},{name:"Philippines",dial_code:"+63",pattern:"###-###-####",limit:12},{name:"Poland",dial_code:"+48",pattern:"###-###-###",limit:12},{name:"Portugal",dial_code:"+351",pattern:"####-####",limit:9},{name:"Qatar",dial_code:"+974",pattern:"#### ####",limit:9},{name:"Romania",dial_code:"+40",pattern:"###-###-###",limit:11},{name:"Russia",dial_code:"+7",pattern:"###-###-##-##",limit:12},{name:"Rwanda",dial_code:"+250",pattern:"###-###-###",limit:11},{name:"Saint Kitts and Nevis",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Saint Lucia",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Saint Vincent and the Grenadines",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Samoa",dial_code:"+685",pattern:"###-####",limit:10},{name:"San Marino",dial_code:"+378",pattern:"###-######",limit:12},{name:"Sao Tome and Principe",dial_code:"+239",pattern:"###-###-###",limit:11},{name:"Saudi Arabia",dial_code:"+966",pattern:"###-####-####",limit:13},{name:"Senegal",dial_code:"+221",pattern:"##-###-####",limit:12},{name:"Serbia",dial_code:"+381",pattern:"##-###-####",limit:12},{name:"Seychelles",dial_code:"+248",pattern:"###-####",limit:10},{name:"Sierra Leone",dial_code:"+232",pattern:"##-###-####",limit:12},{name:"Singapore",dial_code:"+65",pattern:"####-####",limit:9},{name:"Slovakia",dial_code:"+421",pattern:"###-###-###",limit:11},{name:"Slovenia",dial_code:"+386",pattern:"##-###-###",limit:11},{name:"Solomon Islands",dial_code:"+677",pattern:"###-####",limit:10},{name:"Somalia",dial_code:"+252",pattern:"###-###-###",limit:11},{name:"South Africa",dial_code:"+27",pattern:"##-###-####",limit:12},{name:"South Korea",dial_code:"+82",pattern:"##-####-####",limit:13},{name:"South Sudan",dial_code:"+211",pattern:"###-###-###",limit:11},{name:"Spain",dial_code:"+34",pattern:"###-###-###",limit:12},{name:"Sri Lanka",dial_code:"+94",pattern:"##-####-####",limit:13},{name:"Sudan",dial_code:"+249",pattern:"###-###-###",limit:11},{name:"Suriname",dial_code:"+597",pattern:"###-###-###",limit:12},{name:"Sweden",dial_code:"+46",pattern:"###-###-####",limit:12},{name:"Switzerland",dial_code:"+41",pattern:"##-###-##-##",limit:12},{name:"Syria",dial_code:"+963",pattern:"###-###-####",limit:12},{name:"Taiwan",dial_code:"+886",pattern:"###-####-####",limit:13},{name:"Tajikistan",dial_code:"+992",pattern:"##-###-####",limit:12},{name:"Tanzania",dial_code:"+255",pattern:"###-###-###",limit:11},{name:"Thailand",dial_code:"+66",pattern:"##-###-####",limit:12},{name:"Timor-Leste",dial_code:"+670",pattern:"###-####",limit:10},{name:"Togo",dial_code:"+228",pattern:"##-##-##-##",limit:11},{name:"Tonga",dial_code:"+676",pattern:"###-####",limit:10},{name:"Trinidad and Tobago",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Tunisia",dial_code:"+216",pattern:"##-###-###",limit:11},{name:"Turkey",dial_code:"+90",pattern:"###-###-####",limit:12},{name:"Turkmenistan",dial_code:"+993",pattern:"##-###-####",limit:12},{name:"Tuvalu",dial_code:"+688",pattern:"###-###",limit:9},{name:"Uganda",dial_code:"+256",pattern:"###-###-###",limit:11},{name:"Ukraine",dial_code:"+380",pattern:"##-###-##-##",limit:12},{name:"United Arab Emirates",dial_code:"+971",pattern:"##-###-####",limit:12},{name:"United Kingdom",dial_code:"+44",pattern:"#### ### ####",limit:13},{name:"United States",dial_code:"+1",pattern:"(XXX) XXX-XXXX",limit:14},{name:"Uruguay",dial_code:"+598",pattern:"###-###-###",limit:12},{name:"Uzbekistan",dial_code:"+998",pattern:"##-###-####",limit:12},{name:"Vanuatu",dial_code:"+678",pattern:"###-####",limit:10},{name:"Vatican City",dial_code:"+379",pattern:"###-###",limit:9},{name:"Venezuela",dial_code:"+58",pattern:"###-###-####",limit:12},{name:"Vietnam",dial_code:"+84",pattern:"###-####-####",limit:13},{name:"Yemen",dial_code:"+967",pattern:"###-###-###",limit:11},{name:"Zambia",dial_code:"+260",pattern:"###-###-###",limit:11},{name:"Zimbabwe",dial_code:"+263",pattern:"###-###-###",limit:1}];var eQ=r(239603),e0=r(211023);function e1(e){let t=(0,y.useRef)(e);return(0,y.useEffect)(()=>{t.current=e},[e]),t}function e2({size:e=12,mods:t=""}){return(0,v.jsx)(j.div,{className:`flex w-full items-center justify-center ${t}`,children:(0,v.jsx)(j.div,{className:"animate-spin motion-reduce:animate-none",style:{width:`${e}px`,height:`${e}px`},children:(0,v.jsxs)(j.svg,{height:"100%",viewBox:"0 0 32 32",width:"100%",role:"img","aria-label":"Loading spinner",children:[(0,v.jsx)(j.circle,{className:"stroke-primary opacity-20",cx:"16",cy:"16",fill:"none",r:"14",strokeWidth:"4"}),(0,v.jsx)(j.circle,{className:"stroke-primary",cx:"16",cy:"16",fill:"none",r:"14",strokeDasharray:"80",strokeDashoffset:60,strokeWidth:"4"})]})})})}let e3=new Map;function e4(e,t="en"){let r=e?.trim(),n=r?.toLowerCase(),a=r&&"auto"!==n&&"*"!==n?r:"u">typeof navigator&&navigator.language||t;try{return Intl.getCanonicalLocales(a),a}catch{return t}}let e5={valueMissing:"Please fill out this field",badInput:"Please enter a valid value"};function e9(e,t){return"valueMissing"===e&&t?.validity.valueMissing&&!t.validity.customError&&t.validationMessage?t.validationMessage:e5[e]}function e6(e,t){let r="";for(let n=0;n<e.length;n++){let a=e.charAt(n);t.test(a)&&(r+=a)}return r}let e8=new Set(["text","search","url","tel","password"]),e7=["January","February","March","April","May","June","July","August","September","October","November","December"];function te(e,t){var r;if(!e)return 31;if(t){let r;return r=Number(e),new Date(Number(t),r,0).getDate()}return 2===(r=Number(e))?28:4===r||6===r||9===r||11===r?30:31}function tt(e,t){let r=!!e,[n,a]=(0,y.useState)(r?t:null),[o,i]=(0,y.useState)(r);return r!==o&&(i(r),a(r?t:null)),n}function tr(e){return(0,v.jsx)(j.div,{children:"AuthCodeInput"})}let tn=e=>{if(!e)return{month:"",day:"",year:""};let t=new Date(e);return{month:String(t.getUTCMonth()+1),day:String(t.getUTCDate()),year:String(t.getUTCFullYear())}};function ta({p:e,mods:t}){let r=e.str("name")??"",n=e.bool("autofocus")??!1,a=e.bool("required")??!1,o=e.form("form")?.[1]?.get(r)??"",i=e.bool("withLabel")??!1,l=e.form("form")?.[2]?.get(r),d=e.str("placeholder")??"Day|Month|Year",s=ti(e.str("locale")),c=e.enum("validateOn")??0,u=(0,y.useRef)(null),f=(0,y.useRef)(null),m=e.form("form")?.[3]??"",g=(0,y.useRef)("");(0,y.useEffect)(function(){if(m!==r){g.current===r&&(g.current="");return}if(g.current===r||(g.current=r,f.current?.contains(document.activeElement)))return;let e=f.current?.querySelector("select");e?.focus()},[m,r]);let p=tt(l,o),[h,b]=(0,y.useState)(o),[$,w]=(0,y.useState)(()=>tn(o));o!==h&&(b(o),w(tn(o)));let x=e1($);(0,y.useEffect)(()=>()=>{u.current&&(clearTimeout(u.current),u.current=null)},[]);let _=e.formAtomId("form"),k=e1(r),C=e1(a),S=eD(function(){let e=k.current,t=x.current,r=""!==t.month&&""!==t.day&&""!==t.year,n=""===t.month&&""===t.day&&""===t.year;return(!C.current||r)&&(C.current||n||r)?{name:e,error:void 0}:{name:e,error:"RequiredInputMissingError"}});(0,y.useEffect)(function(){if(_)return B(_,S),function(){L(_,S)}},[_,S]),(0,y.useEffect)(function(){if(_&&a)return K(_,r),function(){G(_,r)}},[_,a,r]);let N=new Date().getFullYear(),U=Array.from({length:100},(e,t)=>N-t),E=Array.from({length:te($.month,$.year)},(e,t)=>t+1),A=e=>{if(e.target.closest("select"))return;let t=e.currentTarget.querySelector("select");if(!t)return;if(t.focus(),"function"==typeof t.showPicker)try{t.showPicker();return}catch{}let r=new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,view:window});t.dispatchEvent(r)},F=(t,n)=>{let o=""!==t.month&&""!==t.day&&""!==t.year,i=""===t.month&&""===t.day&&""===t.year,l=(!a||o)&&(a||i||o)?void 0:"RequiredInputMissingError",d=n<=c,s=o?new Date(Date.UTC(Number(t.year),Number(t.month)-1,Number(t.day))).toISOString():"";e.setForm("form",e=>{let t=new Map(e[1]??[]),n=new Map(e[2]??[]);return t.set(r,s),l?d&&n.set(r,l):n.delete(r),e[1]=t,e[2]=n,e})},M=e=>t=>{let r=t.currentTarget.value,n={...$,[e]:r};if(("month"===e||"year"===e)&&n.month&&n.day){let e=te(n.month,n.year);Number(n.day)>e&&(n={...n,day:String(e)})}w(n),F(n,2)},I=()=>{u.current&&(clearTimeout(u.current),u.current=null),(e.form("form")?.[3]??"")!==r&&e.setForm("form",e=>(e[3]=r,e))},T=e=>{let t=e.relatedTarget??document.activeElement;if(t&&f.current?.contains(t)||(u.current&&(clearTimeout(u.current),u.current=null),l&&p===o))return;let r=()=>{u.current=null,F(x.current,1)};if(1===c){u.current=setTimeout(r,1e3);return}r()},P=()=>{F($,0)},R=function(e){let t=e4(e||navigator.language||"en"),r=e3.get(t);if(void 0!==r)return r;let n=new Intl.DateTimeFormat(t,{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(new Date),a="";n.forEach(e=>{"day"===e.type&&(a+="D"),"month"===e.type&&(a+="M"),"year"===e.type&&(a+="Y")});let o=a;return e3.set(t,o),o}(s||void 0),[D,O,z]=d.split("|"),X={M:O??"Month",D:D??"Day",Y:z??"Year"},W=tl(s||void 0),Y=`jf-date-${r}-error`,H={"aria-invalid":!!l||void 0,"aria-describedby":l?Y:void 0},q=l&&(0,v.jsx)(j.span,{id:Y,className:"jf-sr-only",role:"alert",children:l});if(i){let e={M:(0,v.jsx)(j.label,{onClick:A,htmlFor:`jf-date-${r}-month`,className:`jf-float-wrapper jf-date-float jf-date-part--month ${t}`,"data-has-value":!0,"data-error":l?"":void 0,children:(0,v.jsxs)(j.div,{className:"jf-float-label-container",children:[(0,v.jsx)(j.span,{className:"jf-float-label",children:X.M}),(0,v.jsx)(j.span,{className:"jf-float-label-placholder",children:X.M}),(0,v.jsxs)(j.select,{id:`jf-date-${r}-month`,name:`${r}-month`,autoFocus:n,value:$.month,onChange:M("month"),onFocus:I,onBlur:T,onInvalid:P,className:"jf-float-select",required:a,...H,children:[(0,v.jsx)(j.option,{value:"",disabled:!0,hidden:!0}),W.map((e,t)=>(0,v.jsx)(j.option,{value:String(t+1),children:e},e))]})]})},"M"),D:(0,v.jsx)(j.label,{onClick:A,htmlFor:`jf-date-${r}-day`,className:`jf-float-wrapper jf-date-float jf-date-part--day ${t}`,"data-has-value":!0,"data-error":l?"":void 0,children:(0,v.jsxs)(j.div,{className:"jf-float-label-container",children:[(0,v.jsx)(j.span,{className:"jf-float-label",children:X.D}),(0,v.jsx)(j.span,{className:"jf-float-label-placholder",children:X.D}),(0,v.jsxs)(j.select,{id:`jf-date-${r}-day`,name:`${r}-day`,value:$.day,onChange:M("day"),onFocus:I,onBlur:T,onInvalid:P,className:"jf-float-select",required:a,...H,children:[(0,v.jsx)(j.option,{value:"",disabled:!0,hidden:!0}),E.map(e=>(0,v.jsx)(j.option,{value:String(e),children:e},e))]})]})},"D"),Y:(0,v.jsx)(j.label,{onClick:A,htmlFor:`jf-date-${r}-year`,className:`jf-float-wrapper jf-date-float jf-date-part--year ${t}`,"data-has-value":!0,"data-error":l?"":void 0,children:(0,v.jsxs)(j.div,{className:"jf-float-label-container",children:[(0,v.jsx)(j.span,{className:"jf-float-label",children:X.Y}),(0,v.jsx)(j.span,{className:"jf-float-label-placholder",children:X.Y}),(0,v.jsxs)(j.select,{id:`jf-date-${r}-year`,name:`${r}-year`,value:$.year,onChange:M("year"),onFocus:I,onBlur:T,onInvalid:P,className:"jf-float-select",required:a,...H,children:[(0,v.jsx)(j.option,{value:"",disabled:!0,hidden:!0}),U.map(e=>(0,v.jsx)(j.option,{value:String(e),children:e},e))]})]})},"Y")};return(0,v.jsxs)(j.fieldset,{className:"jf-fieldset-reset",ref:f,children:[(0,v.jsx)(j.legend,{className:"jf-sr-only",children:"Date"}),(0,v.jsx)(j.div,{className:"jf-date-input-wrapper",children:R.split("").map(t=>e[t])}),q]})}let V={M:(0,v.jsxs)(j.select,{name:`${r}-month`,"aria-label":X.M,autoFocus:n,value:$.month,onChange:M("month"),onFocus:I,onBlur:T,onInvalid:P,className:`jf-date-select jf-date-part--month ${t}`,required:a,...H,children:[(0,v.jsx)(j.option,{value:"",children:"Month"}),e7.map((e,t)=>(0,v.jsx)(j.option,{value:String(t+1),children:e},e))]},"M"),D:(0,v.jsxs)(j.select,{name:`${r}-day`,"aria-label":X.D,value:$.day,onChange:M("day"),onFocus:I,onBlur:T,onInvalid:P,className:`jf-date-select jf-date-part--day ${t}`,required:a,...H,children:[(0,v.jsx)(j.option,{value:"",children:"Day"}),E.map(e=>(0,v.jsx)(j.option,{value:String(e),children:e},e))]},"D"),Y:(0,v.jsxs)(j.select,{name:`${r}-year`,"aria-label":X.Y,value:$.year,onChange:M("year"),onFocus:I,onBlur:T,onInvalid:P,className:`jf-date-select jf-date-part--year ${t}`,required:a,...H,children:[(0,v.jsx)(j.option,{value:"",children:"Year"}),U.map(e=>(0,v.jsx)(j.option,{value:String(e),children:e},e))]},"Y")};return(0,v.jsxs)(j.fieldset,{className:"jf-fieldset-reset",ref:f,children:[(0,v.jsx)(j.legend,{className:"jf-sr-only",children:"Date"}),(0,v.jsx)(j.div,{className:"jf-date-input-wrapper",children:R.split("").map(e=>V[e])}),q]})}let to={position:"absolute",top:0,left:0,width:"100%",height:"100%",opacity:0,pointerEvents:"none"},ti=e=>e4(e||((globalThis?.document?.cookie||"").match(/lang=([a-zA-Z-]+)/g)?.[0]||"").split("=")[1]||globalThis?.navigator?.language||"en-US"),tl=(e=ti())=>{let t=new Intl.DateTimeFormat(e,{month:"long",timeZone:"UTC"});return[...Array(12).keys()].map(e=>t.format(new Date(Date.UTC(2e3,e,1))))},td=/\D/g,ts="x-2fa-bridge",tc=new Set(["READY","INIT","CHALLENGE","RESULT","ERROR","CANCEL","HEARTBEAT","ABORT"]),tu=new Set(["NOT_ALLOWED","TIMEOUT","INVALID_STATE","UNSUPPORTED","UNKNOWN"]);function tf(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function tm(e){return"string"==typeof e&&e.length>0}function tg(e,t){let r={source:ts,protocol_version:1,request_id:t.request_id,type:e};return"payload"in t&&void 0!==t.payload&&(r.payload=t.payload),r}function tp(e){}function th(){return"u"<typeof window?null:window.PublicKeyCredential??null}function tb(e){let t=e.replace(/-/g,"+").replace(/_/g,"/"),r=t.length%4;r>0&&(t=t.padEnd(t.length+(4-r),"="));let n=atob(t),a=new Uint8Array(n.length);for(let e=0;e<n.length;e+=1)a[e]=n.charCodeAt(e);return a.buffer}function t$(e){if("object"!=typeof e||null===e||"string"!=typeof e.id||"string"!=typeof e.type)return null;let t={id:tb(e.id),type:e.type};return Array.isArray(e.transports)&&(t.transports=e.transports),t}function tv(e){return null!==e}async function ty(){let e=th();if(!e)return!1;if("function"==typeof e.getClientCapabilities)try{let t=await e.getClientCapabilities();if(void 0!==t.conditionalGet)return t.conditionalGet}catch{}if("function"==typeof e.isConditionalMediationAvailable)try{return await e.isConditionalMediationAvailable()}catch{}return!1}async function tw(e,t,r){return!1===e?null:0===t?"create"!==e.kind?null:await navigator.credentials.create({publicKey:e.options,signal:r}):"request"!==e.kind?null:await navigator.credentials.get({publicKey:e.options,mediation:2===t?"conditional":void 0,signal:r})}function tj(e){let t="";for(let r of new Uint8Array(e))t+=String.fromCharCode(r);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function tx(e){return e instanceof Error||"object"==typeof e&&null!==e&&"string"==typeof e.name?e.name:""}function t_({popup:e,bridgeOrigin:t,rawChallenge:r,requestId:n,challengeAction:a,onSuccess:o,onError:i,onCancel:l,timeoutMs:d=6e4}){let s=(0,y.useRef)(e),c=(0,y.useRef)(t),u=(0,y.useRef)("AWAITING_READY"),f=(0,y.useRef)(!1),m=(0,y.useRef)(null),g=(0,y.useRef)(null),p=(0,y.useRef)(null),h=(0,y.useMemo)(function(){try{let e=JSON.parse(r),t=e&&"object"==typeof e&&"publicKeyCredentialRequestOptions"in e?e.publicKeyCredentialRequestOptions:e;if(!t||"object"!=typeof t)return null;let n=t.allowCredentials;if(!Array.isArray(n)||0===n.length)return null;let a=new Set;for(let e of n)e&&"object"==typeof e&&"string"==typeof e.id&&a.add(e.id);return 0===a.size?null:a}catch{return null}},[r]),b=(0,y.useMemo)(function(){try{return JSON.parse(r)}catch(e){return tp("Bridge could not parse rawChallenge JSON",e),null}},[r]),$=eD(o),v=eD(i),w=eD(l),j=eD(function(e){let t=s.current;!t||t.closed||t.postMessage(e,c.current)}),x=eD(function(e){if(e&&!e.closed)try{e.close()}catch{}}),_=eD(function(){x(s.current)}),k=eD(function(){null!==m.current&&(clearTimeout(m.current),m.current=null),null!==g.current&&(clearInterval(g.current),g.current=null),null!==p.current&&(clearTimeout(p.current),p.current=null)}),C=eD(function(){f.current=!0,u.current="TERMINATED",k(),_()}),S=eD(function(e){f.current||(C(),$(e))}),N=eD(function(e,t){f.current||(C(),v(e,t))}),U=eD(function(){f.current||(C(),w())});return(0,y.useEffect)(function(){function e(e){if(f.current||e.origin!==c.current||!e.source||e.source!==s.current)return;let t=function(e){if(!tf(e)||e.source!==ts||1!==e.protocol_version||!tm(e.request_id)||"string"!=typeof e.type||!tc.has(e.type))return null;switch(e.type){case"READY":if(!tf(e.payload)||"boolean"!=typeof e.payload.supported)return null;return e;case"INIT":if(!tf(e.payload)||!tm(e.payload.parent_origin))return null;return e;case"CHALLENGE":if(!tf(e.payload)||"verification"!==e.payload.action&&"enrollment"!==e.payload.action||!("challenge"in e.payload))return null;return e;case"RESULT":if(!tf(e.payload)||!tm(e.payload.credential))return null;return e;case"ERROR":if(!tf(e.payload)||"string"!=typeof e.payload.code||!tu.has(e.payload.code)||void 0!==e.payload.message&&"string"!=typeof e.payload.message)return null;return e;case"CANCEL":case"HEARTBEAT":case"ABORT":return e;default:return null}}(e.data);if(t&&t.request_id===n)switch(t.type){case"READY":if("AWAITING_READY"!==u.current)return;if(!t.payload.supported)return void N("UNSUPPORTED");if(null===b)return void N("INVALID_STATE","unparseable challenge JSON");j(tg("INIT",{request_id:n,payload:{parent_origin:window.location.origin}})),j(tg("CHALLENGE",{request_id:n,payload:{action:a,challenge:b}})),u.current="AWAITING_RESULT";return;case"RESULT":{if("AWAITING_RESULT"!==u.current)return;let e=t.payload.credential,r=function(e){try{let t=JSON.parse(e);if(t&&"object"==typeof t&&"string"==typeof t.id){let e=t.id;return e.length>0?e:null}return null}catch{return null}}(e);if(!r)return void N("INVALID_STATE","malformed RESULT credential");if(null!==h&&!h.has(r))return void N("INVALID_STATE","credential id not in allowCredentials");S(e);return}case"ERROR":N(t.payload.code,t.payload.message);return;case"CANCEL":U();return;default:return}}return window.addEventListener("message",e),function(){window.removeEventListener("message",e)}},[n,b,a,h,j,N,U,S]),(0,y.useEffect)(function(){return m.current=setTimeout(function(){m.current=null,f.current||(j(tg("ABORT",{request_id:n})),N("TIMEOUT"))},d),function(){null!==m.current&&(clearTimeout(m.current),m.current=null)}},[d,n,j,N]),(0,y.useEffect)(function(){return g.current=setInterval(function(){if(f.current)return;let e=s.current;e&&e.closed&&(clearInterval(g.current),g.current=null,p.current=setTimeout(function(){f.current||N("POPUP_CLOSED")},0))},500),function(){null!==g.current&&(clearInterval(g.current),g.current=null),null!==p.current&&(clearTimeout(p.current),p.current=null)}},[N]),(0,y.useEffect)(function(){let e=s.current,t=!0;return queueMicrotask(function(){t=!1}),function(){t||(f.current||("AWAITING_RESULT"===u.current&&e&&!e.closed&&j(tg("ABORT",{request_id:n})),f.current=!0),k(),x(e))}},[n,j,k,x]),null}let tk=null,tC=1,tS=1,tN=!1;function tU(e){tk?.id===e&&(tk=null)}function tE(e,t){return tk?.id===e&&tk.ownerId===t}function tA(e){let t=tx(e);return"NotAllowedError"===t||"AbortError"===t}let tF={version:4,country_calling_codes:{1:["US","AG","AI","AS","BB","BM","BS","CA","DM","DO","GD","GU","JM","KN","KY","LC","MP","MS","PR","SX","TC","TT","VC","VG","VI"],7:["RU","KZ"],20:["EG"],27:["ZA"],30:["GR"],31:["NL"],32:["BE"],33:["FR"],34:["ES"],36:["HU"],39:["IT","VA"],40:["RO"],41:["CH"],43:["AT"],44:["GB","GG","IM","JE"],45:["DK"],46:["SE"],47:["NO","SJ"],48:["PL"],49:["DE"],51:["PE"],52:["MX"],53:["CU"],54:["AR"],55:["BR"],56:["CL"],57:["CO"],58:["VE"],60:["MY"],61:["AU","CC","CX"],62:["ID"],63:["PH"],64:["NZ"],65:["SG"],66:["TH"],81:["JP"],82:["KR"],84:["VN"],86:["CN"],90:["TR"],91:["IN"],92:["PK"],93:["AF"],94:["LK"],95:["MM"],98:["IR"],211:["SS"],212:["MA","EH"],213:["DZ"],216:["TN"],218:["LY"],220:["GM"],221:["SN"],222:["MR"],223:["ML"],224:["GN"],225:["CI"],226:["BF"],227:["NE"],228:["TG"],229:["BJ"],230:["MU"],231:["LR"],232:["SL"],233:["GH"],234:["NG"],235:["TD"],236:["CF"],237:["CM"],238:["CV"],239:["ST"],240:["GQ"],241:["GA"],242:["CG"],243:["CD"],244:["AO"],245:["GW"],246:["IO"],247:["AC"],248:["SC"],249:["SD"],250:["RW"],251:["ET"],252:["SO"],253:["DJ"],254:["KE"],255:["TZ"],256:["UG"],257:["BI"],258:["MZ"],260:["ZM"],261:["MG"],262:["RE","YT"],263:["ZW"],264:["NA"],265:["MW"],266:["LS"],267:["BW"],268:["SZ"],269:["KM"],290:["SH","TA"],291:["ER"],297:["AW"],298:["FO"],299:["GL"],350:["GI"],351:["PT"],352:["LU"],353:["IE"],354:["IS"],355:["AL"],356:["MT"],357:["CY"],358:["FI","AX"],359:["BG"],370:["LT"],371:["LV"],372:["EE"],373:["MD"],374:["AM"],375:["BY"],376:["AD"],377:["MC"],378:["SM"],380:["UA"],381:["RS"],382:["ME"],383:["XK"],385:["HR"],386:["SI"],387:["BA"],389:["MK"],420:["CZ"],421:["SK"],423:["LI"],500:["FK"],501:["BZ"],502:["GT"],503:["SV"],504:["HN"],505:["NI"],506:["CR"],507:["PA"],508:["PM"],509:["HT"],590:["GP","BL","MF"],591:["BO"],592:["GY"],593:["EC"],594:["GF"],595:["PY"],596:["MQ"],597:["SR"],598:["UY"],599:["CW","BQ"],670:["TL"],672:["NF"],673:["BN"],674:["NR"],675:["PG"],676:["TO"],677:["SB"],678:["VU"],679:["FJ"],680:["PW"],681:["WF"],682:["CK"],683:["NU"],685:["WS"],686:["KI"],687:["NC"],688:["TV"],689:["PF"],690:["TK"],691:["FM"],692:["MH"],850:["KP"],852:["HK"],853:["MO"],855:["KH"],856:["LA"],880:["BD"],886:["TW"],960:["MV"],961:["LB"],962:["JO"],963:["SY"],964:["IQ"],965:["KW"],966:["SA"],967:["YE"],968:["OM"],970:["PS"],971:["AE"],972:["IL"],973:["BH"],974:["QA"],975:["BT"],976:["MN"],977:["NP"],992:["TJ"],993:["TM"],994:["AZ"],995:["GE"],996:["KG"],998:["UZ"]},countries:{AC:["247","00","(?:[01589]\\d|[2-467])\\d{4}",[5,6]],AD:["376","00","(?:1|6\\d)\\d{7}|[135-9]\\d{5}",[6,8,9],[["(\\d{3})(\\d{3})","$1 $2",["[135-9]"]],["(\\d{4})(\\d{4})","$1 $2",["1"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["6"]]]],AE:["971","00","(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}",[5,6,7,8,9,10,11,12],[["(\\d{3})(\\d{2,9})","$1 $2",["60|8"]],["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["[236]|[479][2-8]"],"0$1"],["(\\d{3})(\\d)(\\d{5})","$1 $2 $3",["[479]"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["5"],"0$1"]],"0"],AF:["93","00","[2-7]\\d{8}",[9],[["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[2-7]"],"0$1"]],"0"],AG:["1","011","(?:268|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([457]\\d{6})$|1","268$1",0,"268"],AI:["1","011","(?:264|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2457]\\d{6})$|1","264$1",0,"264"],AL:["355","00","(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}",[6,7,8,9],[["(\\d{3})(\\d{3,4})","$1 $2",["80|9"],"0$1"],["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["4[2-6]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[2358][2-5]|4"],"0$1"],["(\\d{3})(\\d{5})","$1 $2",["[23578]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["6"],"0$1"]],"0"],AM:["374","00","(?:[1-489]\\d|55|60|77)\\d{6}",[8],[["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["[89]0"],"0 $1"],["(\\d{3})(\\d{5})","$1 $2",["2|3[12]"],"(0$1)"],["(\\d{2})(\\d{6})","$1 $2",["1|47"],"(0$1)"],["(\\d{2})(\\d{6})","$1 $2",["[3-9]"],"0$1"]],"0"],AO:["244","00","[29]\\d{8}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[29]"]]]],AR:["54","00","(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}",[10,11],[["(\\d{4})(\\d{2})(\\d{4})","$1 $2-$3",["2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9])","2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8]))|2(?:2[24-9]|3[1-59]|47)","2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5[56][46]|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]","2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|58|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|54(?:4|5[13-7]|6[89])|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:454|85[56])[46]|3(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"],"0$1",1],["(\\d{2})(\\d{4})(\\d{4})","$1 $2-$3",["1"],"0$1",1],["(\\d{3})(\\d{3})(\\d{4})","$1-$2-$3",["[68]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2-$3",["[23]"],"0$1",1],["(\\d)(\\d{4})(\\d{2})(\\d{4})","$2 15-$3-$4",["9(?:2[2-469]|3[3-578])","9(?:2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9]))","9(?:2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8])))|92(?:2[24-9]|3[1-59]|47)","9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5(?:[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]","9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|5(?:4(?:4|5[13-7]|6[89])|[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"],"0$1",0,"$1 $2 $3-$4"],["(\\d)(\\d{2})(\\d{4})(\\d{4})","$2 15-$3-$4",["91"],"0$1",0,"$1 $2 $3-$4"],["(\\d{3})(\\d{3})(\\d{5})","$1-$2-$3",["8"],"0$1"],["(\\d)(\\d{3})(\\d{3})(\\d{4})","$2 15-$3-$4",["9"],"0$1",0,"$1 $2 $3-$4"]],"0",0,"0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?","9$1"],AS:["1","011","(?:[58]\\d\\d|684|900)\\d{7}",[10],0,"1",0,"([267]\\d{6})$|1","684$1",0,"684"],AT:["43","00","1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}",[4,5,6,7,8,9,10,11,12,13],[["(\\d)(\\d{3,12})","$1 $2",["1(?:11|[2-9])"],"0$1"],["(\\d{3})(\\d{2})","$1 $2",["517"],"0$1"],["(\\d{2})(\\d{3,5})","$1 $2",["5[079]"],"0$1"],["(\\d{3})(\\d{3,10})","$1 $2",["(?:31|4)6|51|6(?:48|5[0-3579]|[6-9])|7(?:20|32|8)|[89]","(?:31|4)6|51|6(?:485|5[0-3579]|[6-9])|7(?:20|32|8)|[89]"],"0$1"],["(\\d{4})(\\d{3,9})","$1 $2",["[2-467]|5[2-6]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["5"],"0$1"],["(\\d{2})(\\d{4})(\\d{4,7})","$1 $2 $3",["5"],"0$1"]],"0"],AU:["61","001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011","1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}",[5,6,7,8,9,10,12],[["(\\d{2})(\\d{3,4})","$1 $2",["16"],"0$1"],["(\\d{2})(\\d{3})(\\d{2,4})","$1 $2 $3",["16"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["14|4"],"0$1"],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["[2378]"],"(0$1)"],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1(?:30|[89])"]]],"0",0,"(183[12])|0",0,0,0,[["(?:(?:241|349)0\\d\\d|8(?:51(?:0(?:0[03-9]|[12479]\\d|3[2-9]|5[0-8]|6[1-9]|8[0-7])|1(?:[0235689]\\d|1[0-69]|4[0-589]|7[0-47-9])|2(?:0[0-79]|[18][13579]|2[14-9]|3[0-46-9]|[4-6]\\d|7[89]|9[0-4])|[34]\\d\\d)|91(?:(?:[0-58]\\d|6[0135-9])\\d|7(?:0[0-24-9]|[1-9]\\d)|9(?:[0-46-9]\\d|5[0-79]))))\\d{3}|(?:2(?:[0-26-9]\\d|3[0-8]|4[02-9]|5[0135-9])|3(?:[0-3589]\\d|4[0-578]|6[1-9]|7[0-35-9])|7(?:[013-57-9]\\d|2[0-8])|8(?:55|6[0-8]|[78]\\d|9[02-9]))\\d{6}",[9]],["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}",[9]],["180(?:0\\d{3}|2)\\d{3}",[7,10]],["190[0-26]\\d{6}",[10]],0,0,0,["163\\d{2,6}",[5,6,7,8,9]],["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}",[9]],["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}",[6,8,10,12]]],"0011"],AW:["297","00","(?:[25-79]\\d\\d|800)\\d{4}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[25-9]"]]]],AX:["358","00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))","2\\d{4,9}|35\\d{4,5}|(?:60\\d\\d|800)\\d{4,6}|7\\d{5,11}|(?:[14]\\d|3[0-46-9]|50)\\d{4,8}",[5,6,7,8,9,10,11,12],0,"0",0,0,0,0,"18",0,"00"],AZ:["994","00","365\\d{6}|(?:[124579]\\d|60|88)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["90"],"0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["1[28]|2|365|46","1[28]|2|365[45]|46","1[28]|2|365(?:4|5[02])|46"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[13-9]"],"0$1"]],"0"],BA:["387","00","6\\d{8}|(?:[35689]\\d|49|70)\\d{6}",[8,9],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["6[1-3]|[7-9]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2-$3",["[3-5]|6[56]"],"0$1"],["(\\d{2})(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3 $4",["6"],"0$1"]],"0"],BB:["1","011","(?:246|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","246$1",0,"246"],BD:["880","00","[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}",[6,7,8,9,10],[["(\\d{2})(\\d{4,6})","$1-$2",["31[5-8]|[459]1"],"0$1"],["(\\d{3})(\\d{3,7})","$1-$2",["3(?:[67]|8[013-9])|4(?:6[168]|7|[89][18])|5(?:6[128]|9)|6(?:[15]|28|4[14])|7[2-589]|8(?:0[014-9]|[12])|9[358]|(?:3[2-5]|4[235]|5[2-578]|6[0389]|76|8[3-7]|9[24])1|(?:44|66)[01346-9]"],"0$1"],["(\\d{4})(\\d{3,6})","$1-$2",["[13-9]|2[23]"],"0$1"],["(\\d)(\\d{7,8})","$1-$2",["2"],"0$1"]],"0"],BE:["32","00","4\\d{8}|[1-9]\\d{7}",[8,9],[["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["(?:80|9)0"],"0$1"],["(\\d)(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[239]|4[23]"],"0$1"],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[15-8]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["4"],"0$1"]],"0"],BF:["226","00","[024-7]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[024-7]"]]]],BG:["359","00","00800\\d{7}|[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}",[6,7,8,9,12],[["(\\d)(\\d)(\\d{2})(\\d{2})","$1 $2 $3 $4",["2"],"0$1"],["(\\d{3})(\\d{4})","$1 $2",["43[1-6]|70[1-9]"],"0$1"],["(\\d)(\\d{3})(\\d{3,4})","$1 $2 $3",["2"],"0$1"],["(\\d{2})(\\d{3})(\\d{2,3})","$1 $2 $3",["[356]|4[124-7]|7[1-9]|8[1-6]|9[1-7]"],"0$1"],["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["(?:70|8)0"],"0$1"],["(\\d{3})(\\d{3})(\\d{2})","$1 $2 $3",["43[1-7]|7"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[48]|9[08]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["9"],"0$1"]],"0"],BH:["973","00","[136-9]\\d{7}",[8],[["(\\d{4})(\\d{4})","$1 $2",["[13679]|8[02-4679]"]]]],BI:["257","00","(?:[267]\\d|31)\\d{6}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2367]"]]]],BJ:["229","00","(?:01\\d|8)\\d{7}",[8,10],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["0"]]]],BL:["590","00","7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",[9],0,"0",0,0,0,0,0,[["(?:59(?:0(?:2[7-9]|3[3-7]|5[12]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],["80[0-5]\\d{6}"],["8[129]\\d{7}"],0,0,0,0,["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]]],BM:["1","011","(?:441|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","441$1",0,"441"],BN:["673","00","[2-578]\\d{6}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[2-578]"]]]],BO:["591","00(?:1\\d)?","(?:[2-7]\\d\\d|8001)\\d{5}",[8,9],[["(\\d)(\\d{7})","$1 $2",["[23]|4[46]|50"]],["(\\d{8})","$1",["[5-7]"]],["(\\d{3})(\\d{2})(\\d{4})","$1 $2 $3",["8"]]],"0",0,"0(1\\d)?"],BQ:["599","00","(?:[34]1|7\\d)\\d{5}",[7],0,0,0,0,0,0,"[347]"],BR:["55","00(?:1[245]|2[1-35]|31|4[13]|[56]5|99)","[1-467]\\d{9,10}|55[0-46-9]\\d{8}|[34]\\d{7}|55\\d{7,8}|(?:5[0-46-9]|[89]\\d)\\d{7,9}",[8,9,10,11],[["(\\d{4})(\\d{4})","$1-$2",["300|4(?:0[02]|37|86)","300|4(?:0(?:0|20)|370|864)"]],["(\\d{3})(\\d{2,3})(\\d{4})","$1 $2 $3",["(?:[358]|90)0"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1 $2-$3",["(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])[2-57]"],"($1)"],["(\\d{2})(\\d{5})(\\d{4})","$1 $2-$3",["[16][1-9]|[2-57-9]"],"($1)"]],"0",0,"(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?","$2"],BS:["1","011","(?:242|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([3-8]\\d{6})$|1","242$1",0,"242"],BT:["975","00","[178]\\d{7}|[2-8]\\d{6}",[7,8],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["[2-6]|7[246]|8[2-4]"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["1[67]|[78]"]]]],BW:["267","00","(?:0800|(?:[37]|800)\\d)\\d{6}|(?:[2-6]\\d|90)\\d{5}",[7,8,10],[["(\\d{2})(\\d{5})","$1 $2",["90"]],["(\\d{3})(\\d{4})","$1 $2",["[24-6]|3[15-9]"]],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[37]"]],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["0"]],["(\\d{3})(\\d{4})(\\d{3})","$1 $2 $3",["8"]]]],BY:["375","810","(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}",[6,7,8,9,10,11],[["(\\d{3})(\\d{3})","$1 $2",["800"],"8 $1"],["(\\d{3})(\\d{2})(\\d{2,4})","$1 $2 $3",["800"],"8 $1"],["(\\d{4})(\\d{2})(\\d{3})","$1 $2-$3",["1(?:5[169]|6[3-5]|7[179])|2(?:1[35]|2[34]|3[3-5])","1(?:5[169]|6(?:3[1-3]|4|5[125])|7(?:1[3-9]|7[0-24-6]|9[2-7]))|2(?:1[35]|2[34]|3[3-5])"],"8 0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2-$3-$4",["1(?:[56]|7[467])|2[1-3]"],"8 0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2-$3-$4",["[1-4]"],"8 0$1"],["(\\d{3})(\\d{3,4})(\\d{4})","$1 $2 $3",["[89]"],"8 $1"]],"8",0,"0|80?",0,0,0,0,"8~10"],BZ:["501","00","(?:0800\\d|[2-8])\\d{6}",[7,11],[["(\\d{3})(\\d{4})","$1-$2",["[2-8]"]],["(\\d)(\\d{3})(\\d{4})(\\d{3})","$1-$2-$3-$4",["0"]]]],CA:["1","011","[2-9]\\d{9}|3\\d{6}",[7,10],0,"1",0,0,0,0,0,[["(?:2(?:04|[23]6|[48]9|5[07]|63)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\\d{6}",[10]],["",[10]],["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}",[10]],["900[2-9]\\d{6}",[10]],["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|(?:5(?:2[125-9]|3[23]|44|66|77|88)|6(?:22|33))[2-9]\\d{6}",[10]],0,["310\\d{4}",[7]],0,["600[2-9]\\d{6}",[10]]]],CC:["61","001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011","1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",[6,7,8,9,10,12],0,"0",0,"([59]\\d{7})$|0","8$1",0,0,[["8(?:51(?:0(?:02|31|60|89)|1(?:18|76)|223)|91(?:0(?:1[0-2]|29)|1(?:[28]2|50|79)|2(?:10|64)|3(?:[06]8|22)|4[29]8|62\\d|70[23]|959))\\d{3}",[9]],["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}",[9]],["180(?:0\\d{3}|2)\\d{3}",[7,10]],["190[0-26]\\d{6}",[10]],0,0,0,0,["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}",[9]],["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}",[6,8,10,12]]],"0011"],CD:["243","00","(?:(?:[189]|5\\d)\\d|2)\\d{7}|[1-68]\\d{6}",[7,8,9,10],[["(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3",["88"],"0$1"],["(\\d{2})(\\d{5})","$1 $2",["[1-6]"],"0$1"],["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["2"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["1"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[89]"],"0$1"],["(\\d{2})(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3 $4",["5"],"0$1"]],"0"],CF:["236","00","8776\\d{4}|(?:[27]\\d|61)\\d{6}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[26-8]"]]]],CG:["242","00","222\\d{6}|(?:0\\d|80)\\d{7}",[9],[["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["8"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[02]"]]]],CH:["41","00","8\\d{11}|[2-9]\\d{8}",[9,12],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["8[047]|90"],"0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2-79]|81"],"0$1"],["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["8"],"0$1"]],"0"],CI:["225","00","[02]\\d{9}",[10],[["(\\d{2})(\\d{2})(\\d)(\\d{5})","$1 $2 $3 $4",["2"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3 $4",["0"]]]],CK:["682","00","[2-578]\\d{4}",[5],[["(\\d{2})(\\d{3})","$1 $2",["[2-578]"]]]],CL:["56","(?:0|1(?:1[0-69]|2[02-5]|5[13-58]|69|7[0167]|8[018]))0","12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}",[9,10,11],[["(\\d{5})(\\d{4})","$1 $2",["219","2196"],"($1)"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["60|809"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["44"]],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["2[1-36]"],"($1)"],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["9(?:10|[2-9])"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["3[2-5]|[47]|5[1-3578]|6[13-57]|8(?:0[1-8]|[1-9])"],"($1)"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["60|8"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["1"]],["(\\d{3})(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3 $4",["60"]]]],CM:["237","00","[26]\\d{8}|88\\d{6,7}",[8,9],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["88"]],["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["[26]|88"]]]],CN:["86","00|1(?:[12]\\d|79)\\d\\d00","(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}",[7,8,9,10,11,12],[["(\\d{2})(\\d{5,6})","$1 $2",["(?:10|2[0-57-9])[19]|3(?:[157]|35|49|9[1-68])|4(?:1[124-9]|2[179]|6[47-9]|7|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:07|1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3|4[13]|5[1-5]|7[0-79]|9[0-35-9])|(?:4[35]|59|85)[1-9]","(?:10|2[0-57-9])(?:1[02]|9[56])|8078|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))1","10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|80781|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))12","10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|807812|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123","10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:078|1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123"],"0$1"],["(\\d{3})(\\d{5,6})","$1 $2",["3(?:[157]|35|49|9[1-68])|4(?:[17]|2[179]|6[47-9]|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]|4[13]|5[1-5])|(?:4[35]|59|85)[1-9]","(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))[19]","85[23](?:10|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:10|9[56])","85[23](?:100|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:100|9[56])"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["(?:4|80)0"]],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["10|2(?:[02-57-9]|1[1-9])","10|2(?:[02-57-9]|1[1-9])","10[0-79]|2(?:[02-57-9]|1[1-79])|(?:10|21)8(?:0[1-9]|[1-9])"],"0$1",1],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["3(?:[3-59]|7[02-68])|4(?:[26-8]|3[3-9]|5[2-9])|5(?:3[03-9]|[468]|7[028]|9[2-46-9])|6|7(?:[0-247]|3[04-9]|5[0-4689]|6[2368])|8(?:[1-358]|9[1-7])|9(?:[013479]|5[1-5])|(?:[34]1|55|79|87)[02-9]"],"0$1",1],["(\\d{3})(\\d{7,8})","$1 $2",["9"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["80"],"0$1",1],["(\\d{3})(\\d{4})(\\d{4})","$1 $2 $3",["[3-578]"],"0$1",1],["(\\d{3})(\\d{4})(\\d{4})","$1 $2 $3",["1[3-9]"]],["(\\d{2})(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3 $4",["[12]"],"0$1",1]],"0",0,"(1(?:[12]\\d|79)\\d\\d)|0",0,0,0,0,"00"],CO:["57","00(?:4(?:[14]4|56)|[579])","(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}",[8,10,11],[["(\\d{4})(\\d{4})","$1 $2",["46"]],["(\\d{3})(\\d{7})","$1 $2",["6|90"],"($1)"],["(\\d{3})(\\d{7})","$1 $2",["3[0-357]|9[14]"]],["(\\d)(\\d{3})(\\d{7})","$1-$2-$3",["1"],"0$1",0,"$1 $2 $3"]],"0",0,"0([3579]|4(?:[14]4|56))?"],CR:["506","00","(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}",[8,10],[["(\\d{4})(\\d{4})","$1 $2",["[2-7]|8[3-9]"]],["(\\d{3})(\\d{3})(\\d{4})","$1-$2-$3",["[89]"]]],0,0,"(19(?:0[0-2468]|1[09]|20|66|77|99))"],CU:["53","119","(?:[2-7]|8\\d\\d)\\d{7}|[2-47]\\d{6}|[34]\\d{5}",[6,7,8,10],[["(\\d{2})(\\d{4,6})","$1 $2",["2[1-4]|[34]"],"(0$1)"],["(\\d)(\\d{6,7})","$1 $2",["7"],"(0$1)"],["(\\d)(\\d{7})","$1 $2",["[56]"],"0$1"],["(\\d{3})(\\d{7})","$1 $2",["8"],"0$1"]],"0"],CV:["238","0","(?:[2-59]\\d\\d|800)\\d{4}",[7],[["(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3",["[2-589]"]]]],CW:["599","00","(?:[34]1|60|(?:7|9\\d)\\d)\\d{5}",[7,8],[["(\\d{3})(\\d{4})","$1 $2",["[3467]"]],["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["9[4-8]"]]],0,0,0,0,0,"[69]"],CX:["61","001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011","1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}",[6,7,8,9,10,12],0,"0",0,"([59]\\d{7})$|0","8$1",0,0,[["8(?:51(?:0(?:01|30|59|88)|1(?:17|46|75)|2(?:22|35))|91(?:00[6-9]|1(?:[28]1|49|78)|2(?:09|63)|3(?:12|26|75)|4(?:56|97)|64\\d|7(?:0[01]|1[0-2])|958))\\d{3}",[9]],["4(?:79[01]|83[0-36-9]|95[0-3])\\d{5}|4(?:[0-36]\\d|4[047-9]|[58][0-24-9]|7[02-8]|9[0-47-9])\\d{6}",[9]],["180(?:0\\d{3}|2)\\d{3}",[7,10]],["190[0-26]\\d{6}",[10]],0,0,0,0,["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}",[9]],["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}",[6,8,10,12]]],"0011"],CY:["357","00","(?:[279]\\d|[58]0)\\d{6}",[8],[["(\\d{2})(\\d{6})","$1 $2",["[257-9]"]]]],CZ:["420","00","(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}",[9,10,11,12],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[2-8]|9[015-7]"]],["(\\d{2})(\\d{3})(\\d{3})(\\d{2})","$1 $2 $3 $4",["96"]],["(\\d{2})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["9"]],["(\\d{3})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["9"]]]],DE:["49","00","[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}",[4,5,6,7,8,9,10,11,12,13,14,15],[["(\\d{2})(\\d{3,13})","$1 $2",["3[02]|40|[68]9"],"0$1"],["(\\d{3})(\\d{3,12})","$1 $2",["2(?:0[1-389]|1[124]|2[18]|3[14])|3(?:[35-9][15]|4[015])|906|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1","2(?:0[1-389]|12[0-8])|3(?:[35-9][15]|4[015])|906|2(?:[13][14]|2[18])|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1"],"0$1"],["(\\d{4})(\\d{2,11})","$1 $2",["[24-6]|3(?:[3569][02-46-9]|4[2-4679]|7[2-467]|8[2-46-8])|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]","[24-6]|3(?:3(?:0[1-467]|2[127-9]|3[124578]|7[1257-9]|8[1256]|9[145])|4(?:2[135]|4[13578]|9[1346])|5(?:0[14]|2[1-3589]|6[1-4]|7[13468]|8[13568])|6(?:2[1-489]|3[124-6]|6[13]|7[12579]|8[1-356]|9[135])|7(?:2[1-7]|4[145]|6[1-5]|7[1-4])|8(?:21|3[1468]|6|7[1467]|8[136])|9(?:0[12479]|2[1358]|4[134679]|6[1-9]|7[136]|8[147]|9[1468]))|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]|3[68]4[1347]|3(?:47|60)[1356]|3(?:3[46]|46|5[49])[1246]|3[4579]3[1357]"],"0$1"],["(\\d{3})(\\d{4})","$1 $2",["138"],"0$1"],["(\\d{5})(\\d{2,10})","$1 $2",["3"],"0$1"],["(\\d{3})(\\d{5,11})","$1 $2",["181"],"0$1"],["(\\d{3})(\\d)(\\d{4,10})","$1 $2 $3",["1(?:3|80)|9"],"0$1"],["(\\d{3})(\\d{7,8})","$1 $2",["1[67]"],"0$1"],["(\\d{3})(\\d{7,12})","$1 $2",["8"],"0$1"],["(\\d{5})(\\d{6})","$1 $2",["185","1850","18500"],"0$1"],["(\\d{3})(\\d{4})(\\d{4})","$1 $2 $3",["7"],"0$1"],["(\\d{4})(\\d{7})","$1 $2",["18[68]"],"0$1"],["(\\d{4})(\\d{7})","$1 $2",["15[1279]"],"0$1"],["(\\d{5})(\\d{6})","$1 $2",["15[03568]","15(?:[0568]|3[13])"],"0$1"],["(\\d{3})(\\d{8})","$1 $2",["18"],"0$1"],["(\\d{3})(\\d{2})(\\d{7,8})","$1 $2 $3",["1(?:6[023]|7)"],"0$1"],["(\\d{4})(\\d{2})(\\d{7})","$1 $2 $3",["15[279]"],"0$1"],["(\\d{3})(\\d{2})(\\d{8})","$1 $2 $3",["15"],"0$1"]],"0"],DJ:["253","00","(?:2\\d|77)\\d{6}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[27]"]]]],DK:["45","00","[2-9]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2-9]"]]]],DM:["1","011","(?:[58]\\d\\d|767|900)\\d{7}",[10],0,"1",0,"([2-7]\\d{6})$|1","767$1",0,"767"],DO:["1","011","(?:[58]\\d\\d|900)\\d{7}",[10],0,"1",0,0,0,0,"8001|8[024]9"],DZ:["213","00","(?:[1-4]|[5-79]\\d|80)\\d{7}",[8,9],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[1-4]"],"0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["9"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[5-8]"],"0$1"]],"0"],EC:["593","00","1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}",[8,9,10,11],[["(\\d)(\\d{3})(\\d{4})","$1 $2-$3",["[2-7]"],"(0$1)",0,"$1-$2-$3"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["9"],"0$1"],["(\\d{4})(\\d{3})(\\d{3,4})","$1 $2 $3",["1"]]],"0"],EE:["372","00","8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}",[7,8,10],[["(\\d{3})(\\d{4})","$1 $2",["[369]|4[3-8]|5(?:[0-2]|5[0-478]|6[45])|7[1-9]|88","[369]|4[3-8]|5(?:[02]|1(?:[0-8]|95)|5[0-478]|6(?:4[0-4]|5[1-589]))|7[1-9]|88"]],["(\\d{4})(\\d{3,4})","$1 $2",["[45]|8(?:00|[1-49])","[45]|8(?:00[1-9]|[1-49])"]],["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["7"]],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["8"]]]],EG:["20","00","[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}",[8,9,10],[["(\\d)(\\d{7,8})","$1 $2",["[23]"],"0$1"],["(\\d{2})(\\d{6,7})","$1 $2",["1[35]|[4-6]|8[2468]|9[235-7]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[89]"],"0$1"],["(\\d{2})(\\d{8})","$1 $2",["1"],"0$1"]],"0"],EH:["212","00","[5-8]\\d{8}",[9],0,"0",0,0,0,0,0,[["528[89]\\d{5}"],["(?:6(?:[0-79]\\d|8[0-247-9])|7(?:[016-8]\\d|2[0-8]|3[01]|5[0-5]))\\d{6}"],["80[0-7]\\d{6}"],["89\\d{7}"],0,0,0,0,["(?:592(?:4[0-2]|93)|80[89]\\d\\d)\\d{4}"]]],ER:["291","00","[178]\\d{6}",[7],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["[178]"],"0$1"]],"0"],ES:["34","00","(?:400|[5-9]\\d\\d)\\d{6}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[89]00"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[4-9]"]]]],ET:["251","00","(?:11|[2-57-9]\\d)\\d{7}",[9],[["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[1-57-9]"],"0$1"]],"0"],FI:["358","00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))","[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}",[5,6,7,8,9,10,11,12],[["(\\d{5})","$1",["20[2-59]"],"0$1"],["(\\d{3})(\\d{3,7})","$1 $2",["(?:[1-3]0|[68])0|70[07-9]"],"0$1"],["(\\d{2})(\\d{4,8})","$1 $2",["[14]|2[09]|50|7[135]"],"0$1"],["(\\d{2})(\\d{6,10})","$1 $2",["7"],"0$1"],["(\\d)(\\d{4,9})","$1 $2",["(?:19|[2568])[1-8]|3(?:0[1-9]|[1-9])|9"],"0$1"]],"0",0,0,0,0,"1[03-79]|[2-9]",0,"00"],FJ:["679","0(?:0|52)","45\\d{5}|(?:0800\\d|[235-9])\\d{6}",[7,11],[["(\\d{3})(\\d{4})","$1 $2",["[235-9]|45"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["0"]]],0,0,0,0,0,0,0,"00"],FK:["500","00","[2-7]\\d{4}",[5]],FM:["691","00","(?:[39]\\d\\d|820)\\d{4}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[389]"]]]],FO:["298","00","[2-9]\\d{5}",[6],[["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["[2-9]"]]],0,0,"(10(?:01|[12]0|88))"],FR:["33","00","[1-9]\\d{8}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"],"0 $1"],["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["[1-79]"],"0$1"]],"0"],GA:["241","00","(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}",[7,8],[["(\\d)(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2-7]"],"0$1"],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["0"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["11|[67]"],"0$1"]],0,0,"0(11\\d{6}|60\\d{6}|61\\d{6}|6[256]\\d{6}|7[467]\\d{6})","$1"],GB:["44","00","[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}",[7,9,10],[["(\\d{3})(\\d{4})","$1 $2",["800","8001","80011","800111","8001111"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3",["845","8454","84546","845464"],"0$1"],["(\\d{3})(\\d{6})","$1 $2",["800"],"0$1"],["(\\d{5})(\\d{4,5})","$1 $2",["1(?:38|5[23]|69|76|94)","1(?:(?:38|69)7|5(?:24|39)|768|946)","1(?:3873|5(?:242|39[4-6])|(?:697|768)[347]|9467)"],"0$1"],["(\\d{4})(\\d{5,6})","$1 $2",["1(?:[2-69][02-9]|[78])"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["[25]|7(?:0|6[02-9])","[25]|7(?:0|6(?:[03-9]|2[356]))"],"0$1"],["(\\d{4})(\\d{6})","$1 $2",["7"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[1389]"],"0$1"]],"0",0,"0|180020",0,0,0,[["(?:1(?:1(?:3(?:[0-58]\\d\\d|73[0-5])|4(?:(?:[0-5]\\d|70)\\d|69[7-9])|(?:(?:5[0-26-9]|[78][0-49])\\d|6(?:[0-4]\\d|5[01]))\\d)|(?:2(?:(?:0[024-9]|2[3-9]|3[3-79]|4[1-689]|[58][02-9]|6[0-47-9]|7[013-9]|9\\d)\\d|1(?:[0-7]\\d|8[0-3]))|(?:3(?:0\\d|1[0-8]|[25][02-9]|3[02-579]|[468][0-46-9]|7[1-35-79]|9[2-578])|4(?:0[03-9]|[137]\\d|[28][02-57-9]|4[02-69]|5[0-8]|[69][0-79])|5(?:0[1-35-9]|[16]\\d|2[024-9]|3[015689]|4[02-9]|5[03-9]|7[0-35-9]|8[0-468]|9[0-57-9])|6(?:0[034689]|1\\d|2[0-35689]|[38][013-9]|4[1-467]|5[0-69]|6[13-9]|7[0-8]|9[0-24578])|7(?:0[0246-9]|2\\d|3[0236-8]|4[03-9]|5[0-46-9]|6[013-9]|7[0-35-9]|8[024-9]|9[02-9])|8(?:0[35-9]|2[1-57-9]|3[02-578]|4[0-578]|5[124-9]|6[2-69]|7\\d|8[02-9]|9[02569])|9(?:0[02-589]|[18]\\d|2[02-689]|3[1-57-9]|4[2-9]|5[0-579]|6[2-47-9]|7[0-24578]|9[2-57]))\\d)\\d)|2(?:0[013478]|3[0189]|4[017]|8[0-46-9]|9[0-2])\\d{3})\\d{4}|1(?:2(?:0(?:46[1-4]|87[2-9])|545[1-79]|76(?:2\\d|3[1-8]|6[1-6])|9(?:7(?:2[0-4]|3[2-5])|8(?:2[2-8]|7[0-47-9]|8[3-5])))|3(?:6(?:38[2-5]|47[23])|8(?:47[04-9]|64[0157-9]))|4(?:044[1-7]|20(?:2[23]|8\\d)|6(?:0(?:30|5[2-57]|6[1-8]|7[2-8])|140)|8(?:052|87[1-3]))|5(?:2(?:4(?:3[2-79]|6\\d)|76\\d)|6(?:26[06-9]|686))|6(?:06(?:4\\d|7[4-79])|295[5-7]|35[34]\\d|47(?:24|61)|59(?:5[08]|6[67]|74)|9(?:55[0-4]|77[23]))|7(?:26(?:6[13-9]|7[0-7])|(?:442|688)\\d|50(?:2[0-3]|[3-68]2|76))|8(?:27[56]\\d|37(?:5[2-5]|8[239])|843[2-58])|9(?:0(?:0(?:6[1-8]|85)|52\\d)|3583|4(?:66[1-8]|9(?:2[01]|81))|63(?:23|3[1-4])|9561))\\d{3}",[9,10]],["7(?:457[0-57-9]|700[01]|911[028])\\d{5}|7(?:[1-3]\\d\\d|4(?:[0-46-9]\\d|5[0-689])|5(?:0[0-8]|[13-9]\\d|2[0-35-9])|7(?:0[1-9]|[1-7]\\d|8[02-9]|9[0-689])|8(?:[014-9]\\d|[23][0-8])|9(?:[024-9]\\d|1[02-9]|3[0-689]))\\d{6}",[10]],["80[08]\\d{7}|800\\d{6}|8001111"],["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[2-49]))\\d{7}|845464\\d",[7,10]],["70\\d{8}",[10]],0,["(?:3[0347]|55)\\d{8}",[10]],["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}",[10]],["56\\d{8}",[10]]],0," x"],GD:["1","011","(?:473|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","473$1",0,"473"],GE:["995","00","(?:[3-57]\\d\\d|800)\\d{6}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["70"],"0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["32"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[57]"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[348]"],"0$1"]],"0"],GF:["594","00","(?:694\\d|7093)\\d{5}|(?:59|[89]\\d)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[5-7]|80[6-9]|9[47]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[89]"],"0$1"]],"0"],GG:["44","00","(?:1481|[357-9]\\d{3})\\d{6}|8\\d{6}(?:\\d{2})?",[7,9,10],0,"0",0,"([25-9]\\d{5})$|0|180020","1481$1",0,0,[["1481[25-9]\\d{5}",[10]],["7(?:(?:781|839)\\d|911[17])\\d{5}",[10]],["80[08]\\d{7}|800\\d{6}|8001111"],["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[0-3]))\\d{7}|845464\\d",[7,10]],["70\\d{8}",[10]],0,["(?:3[0347]|55)\\d{8}",[10]],["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}",[10]],["56\\d{8}",[10]]]],GH:["233","00","[235]\\d{8}|800\\d{5,6}",[8,9],[["(\\d{3})(\\d{5})","$1 $2",["8"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[2358]"],"0$1"]],"0"],GI:["350","00","(?:[25]\\d|60)\\d{6}",[8],[["(\\d{3})(\\d{5})","$1 $2",["2"]]]],GL:["299","00","(?:19|[2-689]\\d|70)\\d{4}",[6],[["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["19|[2-9]"]]]],GM:["220","00","[2-9]\\d{6}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[2-9]"]]]],GN:["224","00","722\\d{6}|(?:3|6\\d)\\d{7}",[8,9],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["3"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[67]"]]]],GP:["590","00","7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[5-79]|80[6-9]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"],"0$1"]],"0",0,0,0,0,0,[["(?:59(?:0(?:0[1-68]|[14][0-24-9]|2[0-68]|3[1-9]|5[3-579]|[68][0-689]|7[08]|9\\d)|87\\d)|80[6-9]\\d\\d)\\d{4}"],["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],["80[0-5]\\d{6}"],["8[129]\\d{7}"],0,0,0,0,["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]]],GQ:["240","00","222\\d{6}|(?:3\\d|55|[89]0)\\d{7}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[235]"]],["(\\d{3})(\\d{6})","$1 $2",["[89]"]]]],GR:["30","00","5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}",[10,11,12],[["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["21|7"]],["(\\d{4})(\\d{6})","$1 $2",["2(?:2|3[2-57-9]|4[2-469]|5[2-59]|6[2-9]|7[2-69]|8[2-49])|5"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[2689]"]],["(\\d{3})(\\d{3,4})(\\d{5})","$1 $2 $3",["8"]]]],GT:["502","00","80\\d{6}|(?:1\\d{3}|[2-7])\\d{7}",[8,11],[["(\\d{4})(\\d{4})","$1 $2",["[2-8]"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["1"]]]],GU:["1","011","(?:[58]\\d\\d|671|900)\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","671$1",0,"671"],GW:["245","00","[49]\\d{8}|4\\d{6}",[7,9],[["(\\d{3})(\\d{4})","$1 $2",["40"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[49]"]]]],GY:["592","001","(?:[2-8]\\d{3}|9008)\\d{3}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[2-9]"]]]],HK:["852","00(?:30|5[09]|[126-9]?)","8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}",[5,6,7,8,9,11],[["(\\d{3})(\\d{2,5})","$1 $2",["900","9003"]],["(\\d{4})(\\d{4})","$1 $2",["[2-7]|8[1-4]|9(?:0[1-9]|[1-8])"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["8"]],["(\\d{3})(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3 $4",["9"]]],0,0,0,0,0,0,0,"00"],HN:["504","00","8\\d{10}|[237-9]\\d{7}",[8,11],[["(\\d{4})(\\d{4})","$1-$2",["[237-9]"]]]],HR:["385","00","[2-69]\\d{8}|80\\d{5,7}|[1-79]\\d{7}|6\\d{6}",[7,8,9],[["(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3",["6[01]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2,3})","$1 $2 $3",["8"],"0$1"],["(\\d)(\\d{4})(\\d{3})","$1 $2 $3",["1"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["6|7[245]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["9"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[2-57]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["8"],"0$1"]],"0"],HT:["509","00","[2-589]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["[2-589]"]]]],HU:["36","00","[235-7]\\d{8}|[1-9]\\d{7}",[8,9],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["1"],"(06 $1)"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[27][2-9]|3[2-7]|4[24-9]|5[2-79]|6|8[2-57-9]|9[2-69]"],"(06 $1)"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[2-9]"],"06 $1"]],"06"],ID:["62","00[89]","00[1-9]\\d{9,14}|(?:[1-36]|8\\d{5})\\d{6}|00\\d{9}|[1-9]\\d{8,10}|[2-9]\\d{7}",[7,8,9,10,11,12,13,14,15,16,17],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["15"]],["(\\d{2})(\\d{5,9})","$1 $2",["2[124]|[36]1"],"(0$1)"],["(\\d{3})(\\d{5,7})","$1 $2",["800"],"0$1"],["(\\d{3})(\\d{5,8})","$1 $2",["[2-79]"],"(0$1)"],["(\\d{3})(\\d{3,4})(\\d{3})","$1-$2-$3",["8[1-35-9]"],"0$1"],["(\\d{3})(\\d{6,8})","$1 $2",["1"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["804"],"0$1"],["(\\d{3})(\\d)(\\d{3})(\\d{3})","$1 $2 $3 $4",["80"],"0$1"],["(\\d{3})(\\d{4})(\\d{4,5})","$1-$2-$3",["8"],"0$1"]],"0"],IE:["353","00","(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}",[7,8,9,10],[["(\\d{2})(\\d{5})","$1 $2",["2[24-9]|47|58|6[237-9]|9[35-9]"],"(0$1)"],["(\\d{3})(\\d{5})","$1 $2",["[45]0"],"(0$1)"],["(\\d)(\\d{3,4})(\\d{4})","$1 $2 $3",["1"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[2569]|4[1-69]|7[14]"],"(0$1)"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["70"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["81"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[78]"],"0$1"],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1"]],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["4"],"(0$1)"],["(\\d{2})(\\d)(\\d{3})(\\d{4})","$1 $2 $3 $4",["8"],"0$1"]],"0"],IL:["972","0(?:0|1[2-9])","1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}",[7,8,9,10,11,12],[["(\\d{4})(\\d{3})","$1-$2",["125"]],["(\\d{4})(\\d{2})(\\d{2})","$1-$2-$3",["121"]],["(\\d)(\\d{3})(\\d{4})","$1-$2-$3",["[2-489]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3",["[57]"],"0$1"],["(\\d{4})(\\d{3})(\\d{3})","$1-$2-$3",["12"]],["(\\d{4})(\\d{6})","$1-$2",["159"]],["(\\d)(\\d{3})(\\d{3})(\\d{3})","$1-$2-$3-$4",["1[7-9]"]],["(\\d{3})(\\d{1,2})(\\d{3})(\\d{4})","$1-$2 $3-$4",["15"]]],"0"],IM:["44","00","1624\\d{6}|(?:[3578]\\d|90)\\d{8}",[10],0,"0",0,"([25-8]\\d{5})$|0|180020","1624$1",0,"74576|(?:16|7[56])24"],IN:["91","00","(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}",[8,9,10,11,12,13],[["(\\d{8})","$1",["5(?:0|2[23]|3[03]|[67]1|88)","5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|888)","5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|8888)"],0,1],["(\\d{4})(\\d{4,5})","$1 $2",["180","1800"],0,1],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["140"],0,1],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["11|2[02]|33|4[04]|79[1-7]|80[2-46]","11|2[02]|33|4[04]|79(?:[1-6]|7[19])|80(?:[2-4]|6[0-589])","11|2[02]|33|4[04]|79(?:[124-6]|3(?:[02-9]|1[0-24-9])|7(?:1|9[1-6]))|80(?:[2-4]|6[0-589])"],"0$1",1],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["1(?:2[0-249]|3[0-25]|4[145]|[68]|7[1257])|2(?:1[257]|3[013]|4[01]|5[0137]|6[0158]|78|8[1568])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|5[12]|[78]1)|6(?:12|[2-4]1|5[17]|6[13]|80)|7(?:12|3[134]|61|88)|8(?:16|2[014]|3[126]|6[136]|7[078]|8[34]|91)|(?:43|59|75)[15]|(?:1[59]|29|67)[14]","1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|674|7(?:(?:3[34]|5[15])[2-6]|61[346]|88[0-8])|8(?:70[2-6]|84[235-7]|91[3-7])|(?:1(?:29|60|8[06])|261|552|6(?:12|[2-47]1|5[17]|6[13]|80)|7(?:12|31)|8(?:16|2[014]|3[126]|6[136]|7[78]|83))[2-7]","1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|6(?:12(?:[2-6]|7[0-8])|74[2-7])|7(?:3171|5[15][2-6]|61[346]|88(?:[2-7]|82))|8(?:70[2-6]|84(?:[2356]|7[19])|91(?:[3-6]|7[19]))|73[134][2-6]|8(?:16|2[014]|3[126]|6[136]|7[78]|83)(?:[2-6]|7[19])|(?:1(?:29|60|8[06])|261|552|6(?:[2-4]1|5[17]|6[13]|7(?:1|4[0189])|80)|7(?:12|88[01]))[2-7]"],"0$1",1],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2[2457-9]|3[2-5]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1[013-9]|3[129]|5[29]|6[02-5]|70)|807","1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2(?:[2457]|84|95)|3(?:[2-4]|55)|4[235-7]|5[2-689]|6[24578]|7(?:[23569]|8[0-57-9])|8[1-6])|7(?:1(?:[013-8]|9[6-9])|3(?:17|2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4|5[0-367])|70[13-7])|807[19]","1(?:[2-479]|5(?:[0236-9]|5[013-9]))|[2-5]|6(?:2(?:84|95)|355|8(?:28[235-7]|3))|73179|807(?:1|9[1-3])|(?:1552|6(?:(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578])\\d|7(?:[23569]\\d|8[0-57-9])|8(?:[14-6]\\d|2[0-79]))|7(?:1(?:[013-8]\\d|9[6-9])|3(?:2[0-49]|9[2-57])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\\d|5[0-367])|70[13-7]))[2-7]"],"0$1",1],["(\\d{5})(\\d{5})","$1 $2",["16|[6-9]"],"0$1",1],["(\\d{4})(\\d{2,4})(\\d{4})","$1 $2 $3",["18[06]","18[06]0"],0,1],["(\\d{4})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["18"],0,1]],"0"],IO:["246","00","3\\d{6}",[7],[["(\\d{3})(\\d{4})","$1 $2",["3"]]]],IQ:["964","00","(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}",[8,9,10],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["1"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[2-6]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["7"],"0$1"]],"0"],IR:["98","00","[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}",[4,5,6,7,10],[["(\\d{4,5})","$1",["96"],"0$1"],["(\\d{2})(\\d{4,5})","$1 $2",["(?:1[137]|2[13-68]|3[1458]|4[145]|5[1468]|6[16]|7[1467]|8[13467])[12689]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["9"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["[1-8]"],"0$1"]],"0"],IS:["354","00|1(?:0(?:01|[12]0)|100)","(?:38\\d|[4-9])\\d{6}",[7,9],[["(\\d{3})(\\d{4})","$1 $2",["[4-9]"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["3"]]],0,0,0,0,0,0,0,"00"],IT:["39","00","0\\d{5,11}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?",[6,7,8,9,10,11,12],[["(\\d{2})(\\d{4,6})","$1 $2",["0[26]"]],["(\\d{3})(\\d{3,6})","$1 $2",["0[13-57-9][0159]|8(?:03|4[17]|9[2-5])","0[13-57-9][0159]|8(?:03|4[17]|9(?:2|3[04]|[45][0-4]))"]],["(\\d{4})(\\d{2,6})","$1 $2",["0(?:[13-579][2-46-8]|8[236-8])"]],["(\\d{4})(\\d{4})","$1 $2",["894"]],["(\\d{2})(\\d{3,4})(\\d{4})","$1 $2 $3",["0[26]|5"]],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["1(?:44|[679])|[378]|43"]],["(\\d{3})(\\d{3,4})(\\d{4})","$1 $2 $3",["0[13-57-9][0159]|14"]],["(\\d{2})(\\d{4})(\\d{5})","$1 $2 $3",["0[26]"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["0"]],["(\\d{3})(\\d{4})(\\d{4,5})","$1 $2 $3",["[03]"]]],0,0,0,0,0,0,[["0(?:669[0-79]\\d{1,6}|831\\d{2,8})|0(?:1(?:[0159]\\d|[27][1-5]|31|4[1-4]|6[1356]|8[2-57])|2\\d\\d|3(?:[0159]\\d|2[1-4]|3[12]|[48][1-6]|6[2-59]|7[1-7])|4(?:[0159]\\d|[23][1-9]|4[245]|6[1-5]|7[1-4]|81)|5(?:[0159]\\d|2[1-5]|3[2-6]|4[1-79]|6[4-6]|7[1-578]|8[3-8])|6(?:[0-57-9]\\d|6[0-8])|7(?:[0159]\\d|2[12]|3[1-7]|4[2-46]|6[13569]|7[13-6]|8[1-59])|8(?:[0159]\\d|2[3-578]|3[2356]|[6-8][1-5])|9(?:[0159]\\d|[238][1-5]|4[12]|6[1-8]|7[1-6]))\\d{2,7}"],["3[2-9]\\d{7,8}|(?:31|43)\\d{8}",[9,10]],["80(?:0\\d{3}|3)\\d{3}",[6,9]],["(?:0878\\d{3}|89(?:2\\d|3[04]|4(?:[0-4]|[5-9]\\d\\d)|5[0-4]))\\d\\d|(?:1(?:44|6[346])|89(?:38|5[5-9]|9))\\d{6}",[6,8,9,10]],["1(?:78\\d|99)\\d{6}",[9,10]],["3[2-8]\\d{9,10}",[11,12]],0,0,["55\\d{8}",[10]],["84(?:[08]\\d{3}|[17])\\d{3}",[6,9]]]],JE:["44","00","1534\\d{6}|(?:[3578]\\d|90)\\d{8}",[10],0,"0",0,"([0-24-8]\\d{5})$|0|180020","1534$1",0,0,[["1534[0-24-8]\\d{5}"],["7(?:(?:(?:50|82)9|937)\\d|7(?:00[378]|97\\d))\\d{5}"],["80(?:07(?:35|81)|8901)\\d{4}"],["(?:8(?:4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|90(?:066[59]|1810|71(?:07|55)))\\d{4}"],["701511\\d{4}"],0,["(?:3(?:0(?:07(?:35|81)|8901)|3\\d{4}|4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|55\\d{4})\\d{4}"],["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}"],["56\\d{8}"]]],JM:["1","011","(?:[58]\\d\\d|658|900)\\d{7}",[10],0,"1",0,0,0,0,"658|876"],JO:["962","00","(?:(?:[2689]|7\\d)\\d|32|427|53)\\d{6}",[8,9],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["[2356]|87"],"(0$1)"],["(\\d{3})(\\d{5,6})","$1 $2",["[89]"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["70"],"0$1"],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["[47]"],"0$1"]],"0"],JP:["81","010","00[1-9]\\d{6,14}|[25-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}",[8,9,10,11,12,13,14,15,16,17],[["(\\d{3})(\\d{3})(\\d{3})","$1-$2-$3",["(?:12|57|99)0"],"0$1"],["(\\d{4})(\\d)(\\d{4})","$1-$2-$3",["1(?:26|3[79]|4[56]|5[4-68]|6[3-5])|499|5(?:76|97)|746|8(?:3[89]|47|51)|9(?:80|9[16])","1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:76|97)9|7468|8(?:3(?:8[7-9]|96)|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]","1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3",["60"],"0$1"],["(\\d)(\\d{4})(\\d{4})","$1-$2-$3",["3|4(?:2[09]|7[01])|6[1-9]","3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3",["1(?:1|5[45]|77|88|9[69])|2(?:2[1-37]|3[0-269]|4[59]|5|6[24]|7[1-358]|8[1369]|9[0-38])|4(?:[28][1-9]|3[0-57]|[45]|6[248]|7[2-579]|9[29])|5(?:2|3[0459]|4[0-369]|5[29]|8[02389]|9[0-389])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9[2-6])|8(?:2[124589]|3[26-9]|49|51|6|7[0-468]|8[68]|9[019])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9[1-489])","1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2(?:[127]|3[014-9])|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9[19])|62|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|8[1-9]|9[29])|5(?:2|3(?:[045]|9[0-8])|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0-2469])|3(?:[29]|60)|49|51|6(?:[0-24]|36|5[0-3589]|7[23]|9[01459])|7[0-468]|8[68])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3[34]|4[0178]))|(?:264|837)[016-9]|2(?:57|93)[015-9]|(?:25[0468]|422|838)[01]|(?:47[59]|59[89]|8(?:6[68]|9))[019]","1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"],"0$1"],["(\\d{3})(\\d{2})(\\d{4})","$1-$2-$3",["[14]|[289][2-9]|5[3-9]|7[2-4679]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1-$2-$3",["800"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1-$2-$3",["[25-9]"],"0$1"]],"0",0,"(000[2569]\\d{4,6})$|(?:(?:003768)0?)|0","$1"],KE:["254","000","(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}",[7,8,9,10],[["(\\d{2})(\\d{5,7})","$1 $2",["[24-6]"],"0$1"],["(\\d{3})(\\d{6})","$1 $2",["[17]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["[89]"],"0$1"]],"0"],KG:["996","00","8\\d{9}|[235-9]\\d{8}",[9,10],[["(\\d{4})(\\d{5})","$1 $2",["3(?:1[346]|[24-79])"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[235-79]|88"],"0$1"],["(\\d{3})(\\d{3})(\\d)(\\d{2,3})","$1 $2 $3 $4",["8"],"0$1"]],"0"],KH:["855","00[14-9]","1\\d{9}|[1-9]\\d{7,8}",[8,9,10],[["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[1-9]"],"0$1"],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1"]]],"0"],KI:["686","00","(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}",[5,8],0,"0"],KM:["269","00","[3478]\\d{6}",[7],[["(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3",["[3478]"]]]],KN:["1","011","(?:[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-7]\\d{6})$|1","869$1",0,"869"],KP:["850","00|99","85\\d{6}|(?:19\\d|[2-7])\\d{7}",[8,10],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["8"],"0$1"],["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["[2-7]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["1"],"0$1"]],"0"],KR:["82","00(?:[125689]|3(?:[46]5|91)|7(?:00|27|3|55|6[126]))","00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}",[5,6,8,9,10,11,12,13,14],[["(\\d{2})(\\d{3,4})","$1-$2",["(?:3[1-3]|[46][1-4]|5[1-5])1"],"0$1"],["(\\d{4})(\\d{4})","$1-$2",["1"]],["(\\d)(\\d{3,4})(\\d{4})","$1-$2-$3",["2"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1-$2-$3",["[36]0|8"],"0$1"],["(\\d{2})(\\d{3,4})(\\d{4})","$1-$2-$3",["[1346]|5[1-5]"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1-$2-$3",["[57]"],"0$1"],["(\\d{2})(\\d{5})(\\d{4})","$1-$2-$3",["5"],"0$1"]],"0",0,"0(8(?:[1-46-8]|5\\d\\d))?"],KW:["965","00","18\\d{5}|(?:[2569]\\d|41)\\d{6}",[7,8],[["(\\d{4})(\\d{3,4})","$1 $2",["[169]|2(?:[235]|4[1-35-9])|52"]],["(\\d{3})(\\d{5})","$1 $2",["[245]"]]]],KY:["1","011","(?:345|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","345$1",0,"345"],KZ:["7","810","8\\d{13}|[78]\\d{9}",[10,14],0,"8",0,0,0,0,"7",0,"8~10"],LA:["856","00","[23]\\d{9}|3\\d{8}|(?:[235-8]\\d|41)\\d{6}",[8,9,10],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["2[13]|3[14]|[4-8]"],"0$1"],["(\\d{2})(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3 $4",["3"],"0$1"],["(\\d{2})(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3 $4",["[23]"],"0$1"]],"0"],LB:["961","00","[27-9]\\d{7}|[13-9]\\d{6}",[7,8],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["[13-69]|7(?:[2-57]|62|8[0-6]|9[04-9])|8[02-9]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[27-9]"]]],"0"],LC:["1","011","(?:[58]\\d\\d|758|900)\\d{7}",[10],0,"1",0,"([2-8]\\d{6})$|1","758$1",0,"758"],LI:["423","00","[68]\\d{8}|(?:[2378]\\d|90)\\d{5}",[7,9],[["(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3",["[2379]|8(?:0[09]|7)","[2379]|8(?:0(?:02|9)|7)"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["8"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["69"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["6"]]],"0",0,"(1001)|0"],LK:["94","00","[1-9]\\d{8}",[9],[["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["7"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[1-689]"],"0$1"]],"0"],LR:["231","00","(?:[2457]\\d|33|88)\\d{7}|(?:2\\d|[4-6])\\d{6}",[7,8,9],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["4[67]|[56]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["2"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[2-578]"],"0$1"]],"0"],LS:["266","00","(?:[256]\\d\\d|800)\\d{5}",[8],[["(\\d{4})(\\d{4})","$1 $2",["[2568]"]]]],LT:["370","00","(?:[3469]\\d|52|[78]0)\\d{6}",[8],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["52[0-7]"],"(0-$1)",1],["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["[7-9]"],"0 $1",1],["(\\d{2})(\\d{6})","$1 $2",["37|4(?:[15]|6[1-8])"],"(0-$1)",1],["(\\d{3})(\\d{5})","$1 $2",["[3-6]"],"(0-$1)",1]],"0",0,"[08]"],LU:["352","00","35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}",[4,5,6,7,8,9,10,11],[["(\\d{2})(\\d{3})","$1 $2",["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]],["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]],["(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3",["20[2-689]"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})","$1 $2 $3 $4",["20"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{1,5})","$1 $2 $3 $4",["[3-57]|8[13-9]|9(?:0[89]|[2-579])|(?:2|80)[2-9]"]],["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["80[01]|90[015]"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3 $4",["20"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["6"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})","$1 $2 $3 $4 $5",["20"]]],0,0,"(15(?:0[06]|1[12]|[35]5|4[04]|6[26]|77|88|99)\\d)"],LV:["371","00","(?:[268]\\d|78|90)\\d{6}",[8],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[2679]|8[01]"]]]],LY:["218","00","[2-9]\\d{8}",[9],[["(\\d{2})(\\d{7})","$1-$2",["[2-9]"],"0$1"]],"0"],MA:["212","00","[5-8]\\d{8}",[9],[["(\\d{4})(\\d{5})","$1-$2",["892"],"0$1"],["(\\d{2})(\\d{7})","$1-$2",["8(?:0[0-7]|9)"],"0$1"],["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["[5-8]"],"0$1"]],"0",0,0,0,0,"[5-8]"],MC:["377","00","(?:[3489]|[67]\\d)\\d{7}",[8,9],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["4"],"0$1"],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[389]"]],["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4 $5",["[67]"],"0$1"]],"0"],MD:["373","00","(?:[235-7]\\d|[89]0)\\d{6}",[8],[["(\\d{3})(\\d{5})","$1 $2",["[89]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["22|3"],"0$1"],["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["[25-7]"],"0$1"]],"0"],ME:["382","00","(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}",[8,9],[["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[2-9]"],"0$1"]],"0"],MF:["590","00","7090\\d{5}|(?:[56]9|[89]\\d)\\d{7}",[9],0,"0",0,0,0,0,0,[["(?:59(?:0(?:0[079]|[14]3|[27][79]|3[03-7]|5[0-268]|87)|87\\d)|80[6-9]\\d\\d)\\d{4}"],["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5]))|7090[0-4])\\d{4}"],["80[0-5]\\d{6}"],["8[129]\\d{7}"],0,0,0,0,["9(?:(?:39[5-7]|76[018])\\d|475[0-6])\\d{4}"]]],MG:["261","00","[23]\\d{8}",[9],[["(\\d{2})(\\d{2})(\\d{3})(\\d{2})","$1 $2 $3 $4",["[23]"],"0$1"]],"0",0,"([24-9]\\d{6})$|0","20$1"],MH:["692","011","329\\d{4}|(?:[256]\\d|45)\\d{5}",[7],[["(\\d{3})(\\d{4})","$1-$2",["[2-6]"]]],"1"],MK:["389","00","[2-578]\\d{7}",[8],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["2|34[47]|4(?:[37]7|5[47]|64)"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[347]"],"0$1"],["(\\d{3})(\\d)(\\d{2})(\\d{2})","$1 $2 $3 $4",["[58]"],"0$1"]],"0"],ML:["223","00","[24-9]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[24-9]"]]]],MM:["95","00","1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}",[6,7,8,9,10],[["(\\d)(\\d{2})(\\d{3})","$1 $2 $3",["16|2"],"0$1"],["(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3",["4(?:[2-46]|5[3-5])|5|6(?:[1-689]|7[235-7])|7(?:[0-4]|5[2-7])|8[1-5]|(?:60|86)[23]"],"0$1"],["(\\d)(\\d{3})(\\d{3,4})","$1 $2 $3",["[12]|452|678|86","[12]|452|6788|86"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[4-7]|8[1-35]"],"0$1"],["(\\d)(\\d{3})(\\d{4,6})","$1 $2 $3",["9(?:2[0-4]|[35-9]|4[137-9])"],"0$1"],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["2"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["8"],"0$1"],["(\\d)(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["92"],"0$1"],["(\\d)(\\d{5})(\\d{4})","$1 $2 $3",["9"],"0$1"]],"0"],MN:["976","001","[12]\\d{7,9}|[5-9]\\d{7}",[8,9,10],[["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["11|2[16]"],"0$1"],["(\\d{4})(\\d{4})","$1 $2",["[5-9]"]],["(\\d{3})(\\d{5,6})","$1 $2",["[12]2[1-3]"],"0$1"],["(\\d{4})(\\d{5,6})","$1 $2",["[12](?:27|3[2-8]|4[2-68]|5[1-4689])","[12](?:27|3[2-8]|4[2-68]|5[1-4689])[0-3]"],"0$1"],["(\\d{5})(\\d{4,5})","$1 $2",["[12]"],"0$1"]],"0"],MO:["853","00","0800\\d{3}|(?:28|[68]\\d)\\d{6}",[7,8],[["(\\d{4})(\\d{3})","$1 $2",["0"]],["(\\d{4})(\\d{4})","$1 $2",["[268]"]]]],MP:["1","011","[58]\\d{9}|(?:67|90)0\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","670$1",0,"670"],MQ:["596","00","7091\\d{5}|(?:[56]9|[89]\\d)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[5-79]|8(?:0[6-9]|[36])"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"],"0$1"]],"0"],MR:["222","00","(?:[2-4]\\d\\d|800)\\d{5}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2-48]"]]]],MS:["1","011","(?:[58]\\d\\d|664|900)\\d{7}",[10],0,"1",0,"([34]\\d{6})$|1","664$1",0,"664"],MT:["356","00","3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}",[8],[["(\\d{4})(\\d{4})","$1 $2",["[2357-9]"]]]],MU:["230","0(?:0|[24-7]0|3[03])","(?:[57]|8\\d\\d)\\d{7}|[2-468]\\d{6}",[7,8,10],[["(\\d{3})(\\d{4})","$1 $2",["[2-46]|8[013]"]],["(\\d{4})(\\d{4})","$1 $2",["[57]"]],["(\\d{5})(\\d{5})","$1 $2",["8"]]],0,0,0,0,0,0,0,"020"],MV:["960","0(?:0|19)","(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}",[7,10],[["(\\d{3})(\\d{4})","$1-$2",["[34679]"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[89]"]]],0,0,0,0,0,0,0,"00"],MW:["265","00","(?:[1289]\\d|31|77)\\d{7}|1\\d{6}",[7,9],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["1[2-9]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[1-37-9]"],"0$1"]],"0"],MX:["52","0[09]","[2-9]\\d{9}",[10],[["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["33|5[56]|81"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[2-9]"]]],0,0,0,0,0,0,0,"00"],MY:["60","00","1\\d{8,9}|(?:3\\d|[4-9])\\d{7}",[8,9,10],[["(\\d)(\\d{3})(\\d{4})","$1-$2 $3",["[4-79]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1-$2 $3",["1(?:[02469]|[378][1-9]|53)|8","1(?:[02469]|[37][1-9]|53|8(?:[1-46-9]|5[7-9]))|8"],"0$1"],["(\\d)(\\d{4})(\\d{4})","$1-$2 $3",["3"],"0$1"],["(\\d)(\\d{3})(\\d{2})(\\d{4})","$1-$2-$3-$4",["1(?:[367]|80)"]],["(\\d{3})(\\d{3})(\\d{4})","$1-$2 $3",["15"],"0$1"],["(\\d{2})(\\d{4})(\\d{4})","$1-$2 $3",["1"],"0$1"]],"0"],MZ:["258","00","(?:2|8\\d)\\d{7}",[8,9],[["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["2|8[2-9]"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["8"]]]],NA:["264","00","[68]\\d{7,8}",[8,9],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["88"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["6"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["87"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["8"],"0$1"]],"0"],NC:["687","00","(?:050|[2-57-9]\\d\\d)\\d{3}",[6],[["(\\d{2})(\\d{2})(\\d{2})","$1.$2.$3",["[02-57-9]"]]]],NE:["227","00","[027-9]\\d{7}",[8],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["08"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[089]|2[013]|7[0467]"]]]],NF:["672","00","[13]\\d{5}",[6],[["(\\d{2})(\\d{4})","$1 $2",["1[0-3]"]],["(\\d)(\\d{5})","$1 $2",["[13]"]]],0,0,"([0-258]\\d{4})$","3$1"],NG:["234","009","(?:20|9\\d)\\d{8}|[78]\\d{9,13}",[10,11,12,13,14],[["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["[7-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["20[129]"],"0$1"],["(\\d{4})(\\d{2})(\\d{4})","$1 $2 $3",["2"],"0$1"],["(\\d{3})(\\d{4})(\\d{4,5})","$1 $2 $3",["[78]"],"0$1"],["(\\d{3})(\\d{5})(\\d{5,6})","$1 $2 $3",["[78]"],"0$1"]],"0"],NI:["505","00","(?:1800|[25-8]\\d{3})\\d{4}",[8],[["(\\d{4})(\\d{4})","$1 $2",["[125-8]"]]]],NL:["31","00","(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}",[5,6,7,8,9,10,11],[["(\\d{3})(\\d{4,7})","$1 $2",["[89]0"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["66"],"0$1"],["(\\d)(\\d{8})","$1 $2",["6"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["1[16-8]|2[259]|3[124]|4[17-9]|5[124679]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[1-578]|91"],"0$1"],["(\\d{3})(\\d{3})(\\d{5})","$1 $2 $3",["9"],"0$1"]],"0"],NO:["47","00","(?:0|[2-9]\\d{3})\\d{4}",[5,8],[["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["8"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[2-79]"]]],0,0,0,0,0,"[02-689]|7[0-8]"],NP:["977","00","(?:1\\d|9)\\d{9}|[1-9]\\d{7}",[8,10,11],[["(\\d)(\\d{7})","$1-$2",["1[2-6]"],"0$1"],["(\\d{2})(\\d{6})","$1-$2",["1[01]|[2-8]|9(?:[1-59]|[67][2-6])"],"0$1"],["(\\d{3})(\\d{7})","$1-$2",["9"]]],"0"],NR:["674","00","(?:222|444|(?:55|8\\d)\\d|666|777|999)\\d{4}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[24-9]"]]]],NU:["683","00","(?:[4-7]|888\\d)\\d{3}",[4,7],[["(\\d{3})(\\d{4})","$1 $2",["8"]]]],NZ:["64","0(?:0|161)","[1289]\\d{9}|50\\d{5}(?:\\d{2,3})?|[27-9]\\d{7,8}|(?:[34]\\d|6[0-35-9])\\d{6}|8\\d{4,6}",[5,6,7,8,9,10],[["(\\d{2})(\\d{3,8})","$1 $2",["8[1-79]"],"0$1"],["(\\d{3})(\\d{2})(\\d{2,3})","$1 $2 $3",["50[036-8]|8|90","50(?:[0367]|88)|8|90"],"0$1"],["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["24|[346]|7[2-57-9]|9[2-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["2(?:10|74)|[589]"],"0$1"],["(\\d{2})(\\d{3,4})(\\d{4})","$1 $2 $3",["1|2[028]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,5})","$1 $2 $3",["2(?:[169]|7[0-35-9])|7"],"0$1"]],"0",0,0,0,0,0,0,"00"],OM:["968","00","(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}",[7,8,9],[["(\\d{3})(\\d{4,6})","$1 $2",["[58]"]],["(\\d{2})(\\d{6})","$1 $2",["2"]],["(\\d{4})(\\d{4})","$1 $2",["[179]"]]]],PA:["507","00","(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}",[7,8,10,11],[["(\\d{3})(\\d{4})","$1-$2",["[1-57-9]"]],["(\\d{4})(\\d{4})","$1-$2",["[68]"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["8"]]]],PE:["51","00|19(?:1[124]|77|90)00","(?:[14-8]|9\\d)\\d{7}",[8,9],[["(\\d{3})(\\d{5})","$1 $2",["80"],"(0$1)"],["(\\d)(\\d{7})","$1 $2",["1"],"(0$1)"],["(\\d{2})(\\d{6})","$1 $2",["[4-8]"],"(0$1)"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["9"]]],"0",0,0,0,0,0,0,"00"," Anexo "],PF:["689","00","4\\d{5}(?:\\d{2})?|8\\d{7,8}",[6,8,9],[["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["44"]],["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["4|8[7-9]"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"]]]],PG:["675","00|140[1-3]","(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}",[7,8],[["(\\d{3})(\\d{4})","$1 $2",["18|[2-69]|85"]],["(\\d{4})(\\d{4})","$1 $2",["[78]"]]],0,0,0,0,0,0,0,"00"],PH:["63","00","(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}",[6,8,9,10,11,12,13],[["(\\d)(\\d{5})","$1 $2",["2"],"(0$1)"],["(\\d{4})(\\d{4,6})","$1 $2",["3(?:23|39|46)|4(?:2[3-6]|[35]9|4[26]|76)|544|88[245]|(?:52|64|86)2","3(?:230|397|461)|4(?:2(?:35|[46]4|51)|396|4(?:22|63)|59[347]|76[15])|5(?:221|446)|642[23]|8(?:622|8(?:[24]2|5[13]))"],"(0$1)"],["(\\d{5})(\\d{4})","$1 $2",["346|4(?:27|9[35])|883","3469|4(?:279|9(?:30|56))|8834"],"(0$1)"],["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["2"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[3-7]|8[2-8]"],"(0$1)"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["[89]"],"0$1"],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["1"]],["(\\d{4})(\\d{1,2})(\\d{3})(\\d{4})","$1 $2 $3 $4",["1"]]],"0"],PK:["92","00","122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}",[8,9,10,11,12],[["(\\d{3})(\\d{3})(\\d{2,7})","$1 $2 $3",["[89]0"],"0$1"],["(\\d{4})(\\d{5})","$1 $2",["1"]],["(\\d{3})(\\d{6,7})","$1 $2",["2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:2[2-8]|3[27-9]|4[2-6]|6[3569]|9[25-8])","9(?:2[3-8]|98)|(?:2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:22|3[27-9]|4[2-6]|6[3569]|9[25-7]))[2-9]"],"(0$1)"],["(\\d{2})(\\d{7,8})","$1 $2",["(?:2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91)[2-9]"],"(0$1)"],["(\\d{5})(\\d{5})","$1 $2",["58"],"(0$1)"],["(\\d{3})(\\d{7})","$1 $2",["3"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91"],"(0$1)"],["(\\d{3})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["[24-9]"],"(0$1)"]],"0"],PL:["48","00","(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}",[6,7,8,9,10],[["(\\d{5})","$1",["19"]],["(\\d{3})(\\d{3})","$1 $2",["11|20|64"]],["(\\d{2})(\\d{2})(\\d{3})","$1 $2 $3",["30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])1","30|(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])19"]],["(\\d{3})(\\d{2})(\\d{2,3})","$1 $2 $3",["64"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["21|39|45|5[0137]|6[0469]|7[02389]|8(?:0[14]|8)"]],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["1[2-8]|[2-7]|8[1-79]|9[145]"]],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["8"]]]],PM:["508","00","[78]\\d{8}|[2-9]\\d{5}",[6,9],[["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["[2-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["7"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"],"0$1"]],"0"],PR:["1","011","(?:[589]\\d\\d|787)\\d{7}",[10],0,"1",0,0,0,0,"787|939"],PS:["970","00","[2489]2\\d{6}|(?:1\\d|5)\\d{8}",[8,9,10],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["[2489]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["5"],"0$1"],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1"]]],"0"],PT:["351","00","1693\\d{5}|(?:[26-9]\\d|30)\\d{7}",[9],[["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["2[12]"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["16|[236-9]"]]]],PW:["680","01[12]","(?:[24-8]\\d\\d|345|900)\\d{4}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[2-9]"]]]],PY:["595","00","[36-8]\\d{5,8}|4\\d{6,8}|59\\d{6}|9\\d{5,10}|(?:2\\d|5[0-8])\\d{6,7}",[6,7,8,9,10,11],[["(\\d{3})(\\d{3,6})","$1 $2",["[2-9]0"],"0$1"],["(\\d{2})(\\d{5})","$1 $2",["3[289]|4[246-8]|61|7[1-3]|8[1-36]"],"(0$1)"],["(\\d{3})(\\d{4,5})","$1 $2",["2[279]|3[13-5]|4[359]|5|6(?:[34]|7[1-46-8])|7[46-8]|85"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["2[14-68]|3[26-9]|4[1246-8]|6(?:1|75)|7[1-35]|8[1-36]"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["87"]],["(\\d{3})(\\d{6})","$1 $2",["9(?:[5-79]|8[1-7])"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[2-8]"],"0$1"],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["9"]]],"0"],QA:["974","00","800\\d{4}|(?:2|800)\\d{6}|(?:0080|[3-7])\\d{7}",[7,8,9,11],[["(\\d{3})(\\d{4})","$1 $2",["2[136]|8"]],["(\\d{4})(\\d{4})","$1 $2",["[3-7]"]]]],RE:["262","00","709\\d{6}|(?:26|[689]\\d)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[26-9]"],"0$1"]],"0",0,0,0,0,0,[["2631[0-6]\\d{4}|26(?:2\\d|30|88)\\d{5}"],["(?:69(?:2\\d\\d|3(?:[06][0-6]|1[0-3]|2[0-2]|3[0-39]|4\\d|5[0-5]|7[0-37]|8[0-8]|9[0-479]))|7092[0-3])\\d{4}"],["80\\d{7}"],["89[1-37-9]\\d{6}"],0,0,0,0,["9(?:399[0-3]|479[0-6]|76(?:2[278]|3[0-37]))\\d{4}"],["8(?:1[019]|2[0156]|84|90)\\d{6}"]]],RO:["40","00","(?:[236-8]\\d|90)\\d{7}|[23]\\d{5}",[6,9],[["(\\d{3})(\\d{3})","$1 $2",["2[3-6]","2[3-6]\\d9"],"0$1"],["(\\d{2})(\\d{4})","$1 $2",["219|31"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[23]1"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[236-9]"],"0$1"]],"0",0,0,0,0,0,0,0," int "],RS:["381","00","38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}",[6,7,8,9,10,11,12],[["(\\d{3})(\\d{3,9})","$1 $2",["(?:2[389]|39)0|[7-9]"],"0$1"],["(\\d{2})(\\d{5,10})","$1 $2",["[1-36]"],"0$1"]],"0"],RU:["7","810","8\\d{13}|[347-9]\\d{9}",[10,14],[["(\\d{4})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["7(?:1[0-8]|2[1-9])","7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:1[23]|[2-9]2))","7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:13[03-69]|62[013-9]))|72[1-57-9]2"],"8 ($1)",1],["(\\d{5})(\\d)(\\d{2})(\\d{2})","$1 $2 $3 $4",["7(?:1[0-68]|2[1-9])","7(?:1(?:[06][3-6]|[18]|2[35]|[3-5][3-5])|2(?:[13][3-5]|[24-689]|7[457]))","7(?:1(?:0(?:[356]|4[023])|[18]|2(?:3[013-9]|5)|3[45]|43[013-79]|5(?:3[1-8]|4[1-7]|5)|6(?:3[0-35-9]|[4-6]))|2(?:1(?:3[178]|[45])|[24-689]|3[35]|7[457]))|7(?:14|23)4[0-8]|71(?:33|45)[1-79]"],"8 ($1)",1],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["7"],"8 ($1)",1],["(\\d{3})(\\d{3})(\\d{2})(\\d{2})","$1 $2-$3-$4",["[349]|8(?:[02-7]|1[1-8])"],"8 ($1)",1],["(\\d{4})(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3 $4",["8"],"8 ($1)"]],"8",0,0,0,0,"[3489]",0,"8~10"],RW:["250","00","(?:06|[27]\\d\\d|[89]00)\\d{6}",[8,9],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["0"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["2"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[7-9]"],"0$1"]],"0"],SA:["966","00","(?:[15]\\d|800|92)\\d{7}",[9,10],[["(\\d{4})(\\d{5})","$1 $2",["9"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["1"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["5"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["8"]]],"0"],SB:["677","0[01]","[6-9]\\d{6}|[1-6]\\d{4}",[5,7],[["(\\d{2})(\\d{5})","$1 $2",["6[89]|7|8[4-9]|9(?:[1-8]|9[0-8])"]]]],SC:["248","010|0[0-2]","(?:[2489]\\d|64)\\d{5}",[7],[["(\\d)(\\d{3})(\\d{3})","$1 $2 $3",["[246]|9[57]"]]],0,0,0,0,0,0,0,"00"],SD:["249","00","[19]\\d{8}",[9],[["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[19]"],"0$1"]],"0"],SE:["46","00","(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}",[6,7,8,9,10,12],[["(\\d{2})(\\d{2,3})(\\d{2})","$1-$2 $3",["20"],"0$1",0,"$1 $2 $3"],["(\\d{3})(\\d{4})","$1-$2",["9(?:00|39|44|9)"],"0$1",0,"$1 $2"],["(\\d{2})(\\d{3})(\\d{2})","$1-$2 $3",["[12][136]|3[356]|4[0246]|6[03]|90[1-9]"],"0$1",0,"$1 $2 $3"],["(\\d)(\\d{2,3})(\\d{2})(\\d{2})","$1-$2 $3 $4",["8"],"0$1",0,"$1 $2 $3 $4"],["(\\d{3})(\\d{2,3})(\\d{2})","$1-$2 $3",["1[2457]|2(?:[247-9]|5[0138])|3[0247-9]|4[1357-9]|5[0-35-9]|6(?:[125689]|4[02-57]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],"0$1",0,"$1 $2 $3"],["(\\d{3})(\\d{2,3})(\\d{3})","$1-$2 $3",["9(?:00|39|44)"],"0$1",0,"$1 $2 $3"],["(\\d{2})(\\d{2,3})(\\d{2})(\\d{2})","$1-$2 $3 $4",["1[13689]|2[0136]|3[1356]|4[0246]|54|6[03]|90[1-9]"],"0$1",0,"$1 $2 $3 $4"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1-$2 $3 $4",["10|7"],"0$1",0,"$1 $2 $3 $4"],["(\\d)(\\d{3})(\\d{3})(\\d{2})","$1-$2 $3 $4",["8"],"0$1",0,"$1 $2 $3 $4"],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1-$2 $3 $4",["[13-5]|2(?:[247-9]|5[0138])|6(?:[124-689]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"],"0$1",0,"$1 $2 $3 $4"],["(\\d{3})(\\d{2})(\\d{2})(\\d{3})","$1-$2 $3 $4",["9"],"0$1",0,"$1 $2 $3 $4"],["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1-$2 $3 $4 $5",["[26]"],"0$1",0,"$1 $2 $3 $4 $5"]],"0"],SG:["65","0[0-3]\\d","(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}",[8,10,11],[["(\\d{4})(\\d{4})","$1 $2",["[369]|8(?:0[1-9]|[1-9])"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["8"]],["(\\d{4})(\\d{4})(\\d{3})","$1 $2 $3",["7"]],["(\\d{4})(\\d{3})(\\d{4})","$1 $2 $3",["1"]]]],SH:["290","00","(?:[256]\\d|8)\\d{3}",[4,5],0,0,0,0,0,0,"[256]"],SI:["386","00|10(?:22|66|88|99)","[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}",[5,6,7,8],[["(\\d{2})(\\d{3,6})","$1 $2",["8[09]|9"],"0$1"],["(\\d{3})(\\d{5})","$1 $2",["59|8"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[37][01]|4[013]|51|6"],"0$1"],["(\\d)(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[1-57]"],"(0$1)"]],"0",0,0,0,0,0,0,"00"],SJ:["47","00","0\\d{4}|(?:[489]\\d|79)\\d{6}",[5,8],0,0,0,0,0,0,"79"],SK:["421","00","[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}",[6,7,9],[["(\\d)(\\d{2})(\\d{3,4})","$1 $2 $3",["21"],"0$1"],["(\\d{2})(\\d{2})(\\d{2,3})","$1 $2 $3",["[3-5][1-8]1","[3-5][1-8]1[67]"],"0$1"],["(\\d)(\\d{3})(\\d{3})(\\d{2})","$1 $2 $3 $4",["2"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[689]"],"0$1"],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[3-5]"],"0$1"]],"0"],SL:["232","00","(?:[237-9]\\d|66)\\d{6}",[8],[["(\\d{2})(\\d{6})","$1 $2",["[236-9]"],"(0$1)"]],"0"],SM:["378","00","(?:0549|[5-7]\\d)\\d{6}",[8,10],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[5-7]"]],["(\\d{4})(\\d{6})","$1 $2",["0"]]],0,0,"([89]\\d{5})$","0549$1"],SN:["221","00","(?:[378]\\d|93)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"]],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[379]"]]]],SO:["252","00","[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}",[6,7,8,9],[["(\\d{2})(\\d{4})","$1 $2",["8[125]"]],["(\\d{6})","$1",["[134]"]],["(\\d)(\\d{6})","$1 $2",["[15]|2[0-79]|3[0-46-8]|4[0-7]"]],["(\\d{2})(\\d{5,7})","$1 $2",["1|28|9[2-9]"]],["(\\d)(\\d{7})","$1 $2",["[267]|904"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[346-9]"]]],"0"],SR:["597","00","(?:[2-5]|[6-9]\\d)\\d{5}",[6,7],[["(\\d{2})(\\d{2})(\\d{2})","$1-$2-$3",["56"]],["(\\d{3})(\\d{3})","$1-$2",["[2-5]"]],["(\\d{3})(\\d{4})","$1-$2",["[6-9]"]]]],SS:["211","00","[19]\\d{8}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[19]"],"0$1"]],"0"],ST:["239","00","(?:22|9\\d)\\d{5}",[7],[["(\\d{3})(\\d{4})","$1 $2",["[29]"]]]],SV:["503","00","[25-7]\\d{7}|(?:80\\d|900)\\d{4}(?:\\d{4})?",[7,8,11],[["(\\d{3})(\\d{4})","$1 $2",["[89]"]],["(\\d{4})(\\d{4})","$1 $2",["[25-7]"]],["(\\d{3})(\\d{4})(\\d{4})","$1 $2 $3",["[89]"]]]],SX:["1","011","7215\\d{6}|(?:[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"(5\\d{6})$|1","721$1",0,"721"],SY:["963","00","[1-359]\\d{8}|[1-5]\\d{7}",[8,9],[["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[1-4]|5[1-3]"],"0$1",1],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[59]"],"0$1",1]],"0"],SZ:["268","00","0800\\d{4}|(?:[237]\\d|900)\\d{6}",[8,9],[["(\\d{4})(\\d{4})","$1 $2",["[0237]"]],["(\\d{5})(\\d{4})","$1 $2",["9"]]]],TA:["290","00","8\\d{3}",[4],0,0,0,0,0,0,"8"],TC:["1","011","(?:[58]\\d\\d|649|900)\\d{7}",[10],0,"1",0,"([2-479]\\d{6})$|1","649$1",0,"649"],TD:["235","00|16","(?:22|[3689]\\d|77)\\d{6}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[236-9]"]]],0,0,0,0,0,0,0,"00"],TG:["228","00","[279]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[279]"]]]],TH:["66","00[1-9]","(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}",[8,9,10,13],[["(\\d)(\\d{3})(\\d{4})","$1 $2 $3",["2"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[13-9]"],"0$1"],["(\\d{4})(\\d{3})(\\d{3})","$1 $2 $3",["1"]]],"0"],TJ:["992","810","(?:[0-57-9]\\d|66)\\d{7}",[9],[["(\\d{6})(\\d)(\\d{2})","$1 $2 $3",["331","3317"]],["(\\d{3})(\\d{2})(\\d{4})","$1 $2 $3",["44[02-479]|[34]7"]],["(\\d{4})(\\d)(\\d{4})","$1 $2 $3",["3(?:[1245]|3[12])"]],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["\\d"]]],0,0,0,0,0,0,0,"8~10"],TK:["690","00","[2-47]\\d{3,6}",[4,5,6,7]],TL:["670","00","7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}",[7,8],[["(\\d{3})(\\d{4})","$1 $2",["[2-489]|70"]],["(\\d{4})(\\d{4})","$1 $2",["7"]]]],TM:["993","810","[1-7]\\d{7}",[8],[["(\\d{2})(\\d{2})(\\d{2})(\\d{2})","$1 $2-$3-$4",["12"],"(8 $1)"],["(\\d{3})(\\d)(\\d{2})(\\d{2})","$1 $2-$3-$4",["[1-5]"],"(8 $1)"],["(\\d{2})(\\d{6})","$1 $2",["[67]"],"8 $1"]],"8",0,0,0,0,0,0,"8~10"],TN:["216","00","[2-57-9]\\d{7}",[8],[["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[2-57-9]"]]]],TO:["676","00","(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}",[5,7],[["(\\d{2})(\\d{3})","$1-$2",["[2-4]|50|6[09]|7[0-24-69]|8[05]"]],["(\\d{4})(\\d{3})","$1 $2",["0"]],["(\\d{3})(\\d{4})","$1 $2",["[5-9]"]]]],TR:["90","00","4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}",[7,10,12,13],[["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["512|8[01589]|90"],"0$1",1],["(\\d{3})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["5[0-79]"],"0$1",1],["(\\d{3})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[24][1-8]|3[1-9]"],"(0$1)",1],["(\\d{3})(\\d{3})(\\d{6,7})","$1 $2 $3",["80"],"0$1",1]],"0"],TT:["1","011","(?:[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-46-8]\\d{6})$|1","868$1",0,"868"],TV:["688","00","(?:2|7\\d\\d|90)\\d{4}",[5,6,7],[["(\\d{2})(\\d{3})","$1 $2",["2"]],["(\\d{2})(\\d{4})","$1 $2",["90"]],["(\\d{2})(\\d{5})","$1 $2",["7"]]]],TW:["886","0(?:0[25-79]|19)","[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}",[7,8,9,10,11],[["(\\d{2})(\\d)(\\d{4})","$1 $2 $3",["202"],"0$1"],["(\\d{3})(\\d{5})","$1 $2",["826"],"0$1"],["(\\d{3})(\\d{2})(\\d{3})","$1 $2 $3",["83"],"0$1"],["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["82"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["[25]0|37|49|8[09]"],"0$1"],["(\\d)(\\d{3,4})(\\d{4})","$1 $2 $3",["[23568]|4(?:0[02-48]|[1-478])|7[1-9]","[23568]|4(?:0[2-48]|[1-478])|(?:400|7)[1-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[49]"],"0$1"],["(\\d{2})(\\d{4})(\\d{4,5})","$1 $2 $3",["7"],"0$1"]],"0",0,0,0,0,0,0,0,"#"],TZ:["255","00[056]","(?:[25-8]\\d|41|90)\\d{7}",[9],[["(\\d{3})(\\d{2})(\\d{4})","$1 $2 $3",["[89]"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[24]"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["5"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[67]"],"0$1"]],"0"],UA:["380","00","[89]\\d{9}|[3-9]\\d{8}",[9,10],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["6[12][29]|(?:3[1-8]|4[136-8]|5[12457]|6[49])2|(?:56|65)[24]","6[12][29]|(?:35|4[1378]|5[12457]|6[49])2|(?:56|65)[24]|(?:3[1-46-8]|46)2[013-9]"],"0$1"],["(\\d{4})(\\d{5})","$1 $2",["3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6[0135689]|7[4-6])|6(?:[12][3-7]|[459])","3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6(?:[015689]|3[02389])|7[4-6])|6(?:[12][3-7]|[459])"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[3-7]|89|9[1-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["[89]"],"0$1"]],"0",0,0,0,0,0,0,"0~0"],UG:["256","00[057]","800\\d{6}|(?:[29]0|[347]\\d)\\d{7}",[9],[["(\\d{4})(\\d{5})","$1 $2",["202","2024"],"0$1"],["(\\d{3})(\\d{6})","$1 $2",["[27-9]|4(?:6[45]|[7-9])"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["[34]"],"0$1"]],"0"],US:["1","011","[2-9]\\d{9}|3\\d{6}",[10],[["(\\d{3})(\\d{4})","$1-$2",["310"],0,1],["(\\d{3})(\\d{3})(\\d{4})","($1) $2-$3",["[2-9]"],0,1,"$1-$2-$3"]],"1",0,0,0,0,0,[["(?:472[2-47-9]|983[2-57-9])\\d{6}|(?:2(?:0[1-35-9]|1[02-9]|2[03-57-9]|3[1459]|4[08]|5[1-46]|6[0279]|7[02469]|8[13])|3(?:0[1-57-9]|1[02-9]|2[013-79]|3[0-24679]|4[167]|5[0-3]|6[01349]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[0589]|8[04])|5(?:0[1-57-9]|1[0235-8]|20|3[0149]|4[01]|5[179]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|3[016]|4[0156]|5[01679]|6[0-279]|78|8[0-269])|7(?:0[1-46-8]|1[2-9]|2[04-8]|3[0-2478]|4[0378]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[0168]|3[0-2589]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-3589]|8[04-69]))[2-9]\\d{6}"],[""],["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}"],["900[2-9]\\d{6}"],["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|5(?:00|2[125-9]|3[23]|44|66|77|88)[2-9]\\d{6}"]]],UY:["598","0(?:0|1[3-9]\\d)","0004\\d{2,9}|[1249]\\d{7}|2\\d{3,4}|(?:[49]\\d|80)\\d{5}",[4,5,6,7,8,9,10,11,12,13],[["(\\d{4,5})","$1",["21"]],["(\\d{3})(\\d{3,4})","$1 $2",["0"]],["(\\d{3})(\\d{4})","$1 $2",["[49]0|8"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["9"],"0$1"],["(\\d{4})(\\d{4})","$1 $2",["[124]"]],["(\\d{3})(\\d{3})(\\d{2,4})","$1 $2 $3",["0"]],["(\\d{3})(\\d{3})(\\d{3})(\\d{2,4})","$1 $2 $3 $4",["0"]]],"0",0,0,0,0,0,0,"00"," int. "],UZ:["998","00","(?:20|33|[5-9]\\d)\\d{7}",[9],[["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["[235-9]"]]]],VA:["39","00","0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}",[6,7,8,9,10,11,12],0,0,0,0,0,0,"06698"],VC:["1","011","(?:[58]\\d\\d|784|900)\\d{7}",[10],0,"1",0,"([2-7]\\d{6})$|1","784$1",0,"784"],VE:["58","00","[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}",[10],[["(\\d{3})(\\d{7})","$1-$2",["[24-689]"],"0$1"]],"0"],VG:["1","011","(?:284|[58]\\d\\d|900)\\d{7}",[10],0,"1",0,"([2-578]\\d{6})$|1","284$1",0,"284"],VI:["1","011","[58]\\d{9}|(?:34|90)0\\d{7}",[10],0,"1",0,"([2-9]\\d{6})$|1","340$1",0,"340"],VN:["84","00","[12]\\d{9}|[135-9]\\d{8}|[16]\\d{6,7}|7\\d{6}",[7,8,9,10],[["(\\d{4})(\\d{4,6})","$1 $2",["1(?:2[02]|[89])"],0,1],["(\\d{2})(\\d{3})(\\d{2})(\\d{2})","$1 $2 $3 $4",["1[26]|6"],"0$1",1],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[357-9]"],"0$1",1],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["2[48]"],"0$1",1],["(\\d{3})(\\d{4})(\\d{3})","$1 $2 $3",["2"],"0$1",1]],"0"],VU:["678","00","[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}",[5,7],[["(\\d{3})(\\d{4})","$1 $2",["[57-9]"]]]],WF:["681","00","(?:40|72|8\\d{4})\\d{4}|[89]\\d{5}",[6,9],[["(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3",["[47-9]"]],["(\\d{3})(\\d{2})(\\d{2})(\\d{2})","$1 $2 $3 $4",["8"]]]],WS:["685","0","(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}",[5,6,7,10],[["(\\d{5})","$1",["[2-5]|6[1-9]"]],["(\\d{3})(\\d{3,7})","$1 $2",["[68]"]],["(\\d{2})(\\d{5})","$1 $2",["7"]]]],XK:["383","00","2\\d{7,8}|3\\d{7,11}|(?:4\\d\\d|[89]00)\\d{5}",[8,9,10,11,12],[["(\\d{3})(\\d{5})","$1 $2",["[89]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3})","$1 $2 $3",["[2-4]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["2|39"],"0$1"],["(\\d{2})(\\d{7,10})","$1 $2",["3"],"0$1"]],"0"],YE:["967","00","(?:1|7\\d)\\d{7}|[1-7]\\d{6}",[7,8,9],[["(\\d)(\\d{3})(\\d{3,4})","$1 $2 $3",["[1-6]|7(?:[24-6]|8[0-7])"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["7"],"0$1"]],"0"],YT:["262","00","(?:639\\d|7093)\\d{5}|(?:26|80|9\\d)\\d{7}",[9],0,"0",0,0,0,0,0,[["26(?:89\\d|9(?:0[0-467]|15|5[0-4]|6\\d|[78]0))\\d{4}"],["(?:639(?:0[0-79]|1[019]|[267]\\d|3[09]|40|5[05-9]|9[04-79])|7093[5-7])\\d{4}"],["80\\d{7}"],0,0,0,0,0,["9(?:(?:39|47)8[01]|769\\d)\\d{4}"]]],ZA:["27","00","[1-79]\\d{8}|8\\d{4,9}",[5,6,7,8,9,10],[["(\\d{2})(\\d{3,4})","$1 $2",["8[1-4]"],"0$1"],["(\\d{2})(\\d{3})(\\d{2,3})","$1 $2 $3",["8[1-4]"],"0$1"],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["860"],"0$1"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["[1-9]"],"0$1"],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["8"],"0$1"]],"0"],ZM:["260","00","800\\d{6}|(?:21|[579]\\d|63)\\d{7}",[9],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[28]"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["[579]"],"0$1"]],"0"],ZW:["263","00","2(?:[0-57-9]\\d{6,8}|6[0-24-9]\\d{6,7})|[38]\\d{9}|[35-8]\\d{8}|[3-6]\\d{7}|[1-689]\\d{6}|[1-3569]\\d{5}|[1356]\\d{4}",[5,6,7,8,9,10],[["(\\d{3})(\\d{3,5})","$1 $2",["2(?:0[45]|2[278]|[49]8)|3(?:[09]8|17)|6(?:[29]8|37|75)|[23][78]|(?:33|5[15]|6[68])[78]"],"0$1"],["(\\d)(\\d{3})(\\d{2,4})","$1 $2 $3",["[49]"],"0$1"],["(\\d{3})(\\d{4})","$1 $2",["80"],"0$1"],["(\\d{2})(\\d{7})","$1 $2",["24|8[13-59]|(?:2[05-79]|39|5[45]|6[15-8])2","2(?:02[014]|4|[56]20|[79]2)|392|5(?:42|525)|6(?:[16-8]21|52[013])|8[13-59]"],"(0$1)"],["(\\d{2})(\\d{3})(\\d{4})","$1 $2 $3",["7"],"0$1"],["(\\d{3})(\\d{3})(\\d{3,4})","$1 $2 $3",["2(?:1[39]|2[0157]|[378]|[56][14])|3(?:12|29)","2(?:1[39]|2[0157]|[378]|[56][14])|3(?:123|29)"],"0$1"],["(\\d{4})(\\d{6})","$1 $2",["8"],"0$1"],["(\\d{2})(\\d{3,5})","$1 $2",["1|2(?:0[0-36-9]|12|29|[56])|3(?:1[0-689]|[24-6])|5(?:[0236-9]|1[2-4])|6(?:[013-59]|7[0-46-9])|(?:33|55|6[68])[0-69]|(?:29|3[09]|62)[0-79]"],"0$1"],["(\\d{2})(\\d{3})(\\d{3,4})","$1 $2 $3",["29[013-9]|39|54"],"0$1"],["(\\d{4})(\\d{3,5})","$1 $2",["(?:25|54)8","258|5483"],"0$1"]],"0"]},nonGeographic:{800:["800",0,"(?:00|[1-9]\\d)\\d{6}",[8],[["(\\d{4})(\\d{4})","$1 $2",["\\d"]]],0,0,0,0,0,0,[0,0,["(?:00|[1-9]\\d)\\d{6}"]]],808:["808",0,"[1-9]\\d{7}",[8],[["(\\d{4})(\\d{4})","$1 $2",["[1-9]"]]],0,0,0,0,0,0,[0,0,0,0,0,0,0,0,0,["[1-9]\\d{7}"]]],870:["870",0,"7\\d{11}|[235-7]\\d{8}",[9,12],[["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["[235-7]"]]],0,0,0,0,0,0,[0,["(?:[356]|774[45])\\d{8}|7[6-8]\\d{7}"],0,0,0,0,0,0,["2\\d{8}",[9]]]],878:["878",0,"10\\d{10}",[12],[["(\\d{2})(\\d{5})(\\d{5})","$1 $2 $3",["1"]]],0,0,0,0,0,0,[0,0,0,0,0,0,0,0,["10\\d{10}"]]],881:["881",0,"6\\d{9}|[0-36-9]\\d{8}",[9,10],[["(\\d)(\\d{3})(\\d{5})","$1 $2 $3",["[0-37-9]"]],["(\\d)(\\d{3})(\\d{5,6})","$1 $2 $3",["6"]]],0,0,0,0,0,0,[0,["6\\d{9}|[0-36-9]\\d{8}"]]],882:["882",0,"[13]\\d{6}(?:\\d{2,5})?|[19]\\d{7}|(?:[25]\\d\\d|4)\\d{7}(?:\\d{2})?",[7,8,9,10,11,12],[["(\\d{2})(\\d{5})","$1 $2",["16|342"]],["(\\d{2})(\\d{6})","$1 $2",["49"]],["(\\d{2})(\\d{2})(\\d{4})","$1 $2 $3",["1[36]|9"]],["(\\d{2})(\\d{4})(\\d{3})","$1 $2 $3",["3[23]"]],["(\\d{2})(\\d{3,4})(\\d{4})","$1 $2 $3",["16"]],["(\\d{2})(\\d{4})(\\d{4})","$1 $2 $3",["10|23|3(?:[15]|4[57])|4|5[12]"]],["(\\d{3})(\\d{4})(\\d{4})","$1 $2 $3",["34"]],["(\\d{2})(\\d{4,5})(\\d{5})","$1 $2 $3",["[1-35]"]]],0,0,0,0,0,0,[0,["342\\d{4}|(?:337|49)\\d{6}|(?:3(?:2|47|7\\d{3})|5(?:0\\d{3}|2[0-2]))\\d{7}",[7,8,9,10,12]],0,0,0,["348[57]\\d{7}",[11]],0,0,["1(?:3(?:0[0347]|[13][0139]|2[035]|4[013568]|6[0459]|7[06]|8[15-8]|9[0689])\\d{4}|6\\d{5,10})|(?:345\\d|9[89])\\d{6}|(?:10|2(?:3|85\\d)|3(?:[15]|[69]\\d\\d)|4[15-8]|51)\\d{8}"]]],883:["883",0,"(?:[1-4]\\d|51)\\d{6,10}",[8,9,10,11,12],[["(\\d{3})(\\d{3})(\\d{2,8})","$1 $2 $3",["[14]|2[24-689]|3[02-689]|51[24-9]"]],["(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3",["510"]],["(\\d{3})(\\d{3})(\\d{4})","$1 $2 $3",["21"]],["(\\d{4})(\\d{4})(\\d{4})","$1 $2 $3",["51[13]"]],["(\\d{3})(\\d{3})(\\d{3})(\\d{3})","$1 $2 $3 $4",["[235]"]]],0,0,0,0,0,0,[0,0,0,0,0,0,0,0,["(?:2(?:00\\d\\d|10)|(?:370[1-9]|51\\d0)\\d)\\d{7}|51(?:00\\d{5}|[24-9]0\\d{4,7})|(?:1[0-79]|2[24-689]|3[02-689]|4[0-4])0\\d{5,9}"]]],888:["888",0,"\\d{11}",[11],[["(\\d{3})(\\d{3})(\\d{5})","$1 $2 $3"]],0,0,0,0,0,0,[0,0,0,0,0,0,["\\d{11}"]]],979:["979",0,"[1359]\\d{8}",[9],[["(\\d)(\\d{4})(\\d{4})","$1 $2 $3",["[1359]"]]],0,0,0,0,0,0,[0,0,0,["[1359]\\d{8}"]]]}};function tM(e,t){e=e.split("-"),t=t.split("-");for(var r=e[0].split("."),n=t[0].split("."),a=0;a<3;a++){var o=Number(r[a]),i=Number(n[a]);if(o>i)return 1;if(i>o)return -1;if(!isNaN(o)&&isNaN(i))return 1;if(isNaN(o)&&!isNaN(i))return -1}return e[1]&&t[1]?e[1]>t[1]?1:e[1]<t[1]?-1:0:!e[1]&&t[1]?1:e[1]&&!t[1]?-1:0}Object.defineProperty(tM,"name",{value:"default",configurable:!0});var tI={}.constructor;function tT(e){return null!=e&&e.constructor===tI}var tP=/^\d+$/;function tR(e){return(tR="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function tD(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}function tO(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=tR(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=tR(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==tR(t)?t:t+""}(n.key),n)}}function tB(e,t,r){return t&&tO(e.prototype,t),r&&tO(e,r),Object.defineProperty(e,"prototype",{writable:!1}),e}var tL=" ext. ",tz=tB(function e(t){tD(this,e),tH(t),this.metadata=t,tJ.call(this,t)},[{key:"getCountries",value:function(){return Object.keys(this.metadata.countries).filter(function(e){return"001"!==e})}},{key:"getCountryMetadata",value:function(e){return this.metadata.countries[e]}},{key:"nonGeographic",value:function(){if(!this.v1&&!this.v2&&!this.v3)return this.metadata.nonGeographic||this.metadata.nonGeographical}},{key:"hasCountry",value:function(e){return void 0!==this.getCountryMetadata(e)}},{key:"hasCallingCode",value:function(e){if(this.getCountryCodesForCallingCode(e))return!0;if(this.nonGeographic()){if(this.nonGeographic()[e])return!0}else{var t=this.countryCallingCodes()[e];if(t&&1===t.length&&"001"===t[0])return!0}}},{key:"isNonGeographicCallingCode",value:function(e){return this.nonGeographic()?!!this.nonGeographic()[e]:!this.getCountryCodesForCallingCode(e)}},{key:"country",value:function(e){return this.selectNumberingPlan(e)}},{key:"selectNumberingPlan",value:function(e,t){e&&(tP.test(e)?n=e:r=e);if(t&&(n=t),r&&"001"!==r){var r,n,a=this.getCountryMetadata(r);if(!a)throw Error("Unknown country: ".concat(r));this.numberingPlan=new tX(a,this)}else if(n){if(!this.hasCallingCode(n))throw Error("Unknown calling code: ".concat(n));this.numberingPlan=new tX(this.getNumberingPlanMetadata(n),this)}else this.numberingPlan=void 0;return this}},{key:"getCountryCodesForCallingCode",value:function(e){var t=this.countryCallingCodes()[e];if(t){if(1===t.length&&3===t[0].length)return;return t}}},{key:"getCountryCodeForCallingCode",value:function(e){var t=this.getCountryCodesForCallingCode(e);if(t)return t[0]}},{key:"getNumberingPlanMetadata",value:function(e){var t=this.getCountryCodeForCallingCode(e);if(t)return this.getCountryMetadata(t);if(this.nonGeographic()){var r=this.nonGeographic()[e];if(r)return r}else{var n=this.countryCallingCodes()[e];if(n&&1===n.length&&"001"===n[0])return this.metadata.countries["001"]}}},{key:"countryCallingCode",value:function(){return this.numberingPlan.callingCode()}},{key:"IDDPrefix",value:function(){return this.numberingPlan.IDDPrefix()}},{key:"defaultIDDPrefix",value:function(){return this.numberingPlan.defaultIDDPrefix()}},{key:"nationalNumberPattern",value:function(){return this.numberingPlan.nationalNumberPattern()}},{key:"possibleLengths",value:function(){return this.numberingPlan.possibleLengths()}},{key:"formats",value:function(){return this.numberingPlan.formats()}},{key:"nationalPrefixForParsing",value:function(){return this.numberingPlan.nationalPrefixForParsing()}},{key:"nationalPrefixTransformRule",value:function(){return this.numberingPlan.nationalPrefixTransformRule()}},{key:"leadingDigits",value:function(){return this.numberingPlan.leadingDigits()}},{key:"hasTypes",value:function(){return this.numberingPlan.hasTypes()}},{key:"type",value:function(e){return this.numberingPlan.type(e)}},{key:"ext",value:function(){return this.numberingPlan.ext()}},{key:"countryCallingCodes",value:function(){return this.v1?this.metadata.country_phone_code_to_countries:this.metadata.country_calling_codes}},{key:"chooseCountryByCountryCallingCode",value:function(e){return this.selectNumberingPlan(e)}},{key:"hasSelectedNumberingPlan",value:function(){return void 0!==this.numberingPlan}}]),tX=tB(function e(t,r){tD(this,e),this.globalMetadataObject=r,this.metadata=t,tJ.call(this,r.metadata)},[{key:"callingCode",value:function(){return this.metadata[0]}},{key:"_getDefaultCountryMetadataForThisCallingCode",value:function(){return this.globalMetadataObject.getNumberingPlanMetadata(this.callingCode())}},{key:"getDefaultCountryMetadataForRegion",value:function(){return this._getDefaultCountryMetadataForThisCallingCode()}},{key:"IDDPrefix",value:function(){if(!this.v1&&!this.v2)return this.metadata[1]}},{key:"defaultIDDPrefix",value:function(){if(!this.v1&&!this.v2)return this.metadata[12]}},{key:"nationalNumberPattern",value:function(){return this.v1||this.v2?this.metadata[1]:this.metadata[2]}},{key:"possibleLengths",value:function(){if(!this.v1)return this.metadata[this.v2?2:3]}},{key:"_getFormats",value:function(e){return e[this.v1?2:this.v2?3:4]}},{key:"formats",value:function(){var e=this;return(this._getFormats(this.metadata)||this._getFormats(this._getDefaultCountryMetadataForThisCallingCode())||[]).map(function(t){return new tK(t,e)})}},{key:"nationalPrefix",value:function(){return this.metadata[this.v1?3:this.v2?4:5]}},{key:"_getNationalPrefixFormattingRule",value:function(e){return e[this.v1?4:this.v2?5:6]}},{key:"nationalPrefixFormattingRule",value:function(){return this._getNationalPrefixFormattingRule(this.metadata)||this._getNationalPrefixFormattingRule(this._getDefaultCountryMetadataForThisCallingCode())}},{key:"_nationalPrefixForParsing",value:function(){return this.metadata[this.v1?5:this.v2?6:7]}},{key:"nationalPrefixForParsing",value:function(){return this._nationalPrefixForParsing()||this.nationalPrefix()}},{key:"nationalPrefixTransformRule",value:function(){return this.metadata[this.v1?6:this.v2?7:8]}},{key:"_getNationalPrefixIsOptionalWhenFormatting",value:function(){return!!this.metadata[this.v1?7:this.v2?8:9]}},{key:"nationalPrefixIsOptionalWhenFormattingInNationalFormat",value:function(){return this._getNationalPrefixIsOptionalWhenFormatting(this.metadata)||this._getNationalPrefixIsOptionalWhenFormatting(this._getDefaultCountryMetadataForThisCallingCode())}},{key:"leadingDigits",value:function(){return this.metadata[this.v1?8:this.v2?9:10]}},{key:"types",value:function(){return this.metadata[this.v1?9:this.v2?10:11]}},{key:"hasTypes",value:function(){return(!this.types()||0!==this.types().length)&&!!this.types()}},{key:"type",value:function(e){if(this.hasTypes()&&tY(this.types(),e))return new tW(tY(this.types(),e),this)}},{key:"ext",value:function(){return this.v1||this.v2?tL:this.metadata[13]||tL}}]),tK=tB(function e(t,r){tD(this,e),this._format=t,this.metadata=r},[{key:"pattern",value:function(){return this._format[0]}},{key:"format",value:function(){return this._format[1]}},{key:"leadingDigitsPatterns",value:function(){return this._format[2]||[]}},{key:"nationalPrefixFormattingRule",value:function(){return this._format[3]||this.metadata.nationalPrefixFormattingRule()}},{key:"nationalPrefixIsOptionalWhenFormattingInNationalFormat",value:function(){return!!this._format[4]||this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat()}},{key:"nationalPrefixIsMandatoryWhenFormattingInNationalFormat",value:function(){return this.usesNationalPrefix()&&!this.nationalPrefixIsOptionalWhenFormattingInNationalFormat()}},{key:"usesNationalPrefix",value:function(){return!(!this.nationalPrefixFormattingRule()||tG.test(this.nationalPrefixFormattingRule()))}},{key:"internationalFormat",value:function(){return this._format[5]||this.format()}}]),tG=/^\(?\$1\)?$/,tW=tB(function e(t,r){tD(this,e),this.type=t,this.metadata=r},[{key:"pattern",value:function(){return this.metadata.v1?this.type:this.type[0]}},{key:"possibleLengths",value:function(){if(!this.metadata.v1)return this.type[1]||this.metadata.possibleLengths()}}]);function tY(e,t){switch(t){case"FIXED_LINE":return e[0];case"MOBILE":return e[1];case"TOLL_FREE":return e[2];case"PREMIUM_RATE":return e[3];case"PERSONAL_NUMBER":return e[4];case"VOICEMAIL":return e[5];case"UAN":return e[6];case"PAGER":return e[7];case"VOIP":return e[8];case"SHARED_COST":return e[9]}}function tH(e){if(!e)throw Error("[libphonenumber-js] `metadata` argument not passed. Check your arguments.");if(!tT(e)||!tT(e.countries))throw Error("[libphonenumber-js] `metadata` argument was passed but it's not a valid metadata. Must be an object having `.countries` child object property. Got ".concat(tT(e)?"an object of shape: { "+Object.keys(e).join(", ")+" }":"a "+tq(e)+": "+e,"."))}var tq=function(e){return tR(e)};function tV(e,t){var r=new tz(t);if(r.hasCountry(e))return r.selectNumberingPlan(e).countryCallingCode();throw Error("Unknown country: ".concat(e))}function tJ(e){var t=e.version;"number"==typeof t?(this.v1=1===t,this.v2=2===t,this.v3=3===t,this.v4=4===t):t?-1===tM(t,"1.2.0")?this.v2=!0:-1===tM(t,"1.7.35")?this.v3=!0:this.v4=!0:this.v1=!0}function tZ(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function tQ(e,t,r){return function e(t,r,n,a){n&&(a=new tz(a.metadata)).selectNumberingPlan(n);var o=a.type(r),i=o&&o.possibleLengths()||a.possibleLengths();if(!i)return"IS_POSSIBLE";if("FIXED_LINE_OR_MOBILE"===r){if(!a.type("FIXED_LINE"))return e(t,"MOBILE",n,a);var l=a.type("MOBILE");l&&(i=function(e,t){for(var r,n=e.slice(),a=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return tZ(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?tZ(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(t);!(r=a()).done;){var o=r.value;0>e.indexOf(o)&&n.push(o)}return n.sort(function(e,t){return e-t})}(i,l.possibleLengths()))}else if(r&&!o)return"INVALID_LENGTH";var d=t.length,s=i[0];return s===d?"IS_POSSIBLE":s>d?"TOO_SHORT":i[i.length-1]<d?"TOO_LONG":i.indexOf(d,1)>=0?"IS_POSSIBLE":"INVALID_LENGTH"}(e,void 0,t,r)}function t0(e,t){return"IS_POSSIBLE"===tQ(e,void 0,t)}function t1(e,t){return e=e||"",RegExp("^(?:"+t+")$").test(e)}function t2(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var t3=["MOBILE","PREMIUM_RATE","TOLL_FREE","SHARED_COST","VOIP","PERSONAL_NUMBER","PAGER","UAN","VOICEMAIL"];function t4(e,t,r){if(t=t||{},e.country||e.countryCallingCode){var n=new tz(r);n.selectNumberingPlan(e.country||e.countryCallingCode);var a=t.v2?e.nationalNumber:e.phone;if(t1(a,n.nationalNumberPattern())){if(t5(a,"FIXED_LINE",n))return n.type("MOBILE")&&""===n.type("MOBILE").pattern()||!n.type("MOBILE")||t5(a,"MOBILE",n)?"FIXED_LINE_OR_MOBILE":"FIXED_LINE";for(var o,i=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return t2(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?t2(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(t3);!(o=i()).done;){var l=o.value;if(t5(a,l,n))return l}}}}function t5(e,t,r){var n=r.type(t);return!(!n||!n.pattern()||n.possibleLengths()&&0>n.possibleLengths().indexOf(e.length))&&t1(e,n.pattern())}var t9=/^[A-Z]{2}$/,t6="0-9０-９٠-٩۰-۹",t8="".concat("-‐-―−ー－").concat("／/").concat("．.").concat("  ­​⁠　").concat("()（）［］\\[\\]").concat("~⁓∼～"),t7="+＋",re=RegExp("(["+t6+"])");function rt(e,t,r,n){if(t){var a=new tz(n);a.selectNumberingPlan(t||r);var o=new RegExp(a.IDDPrefix());if(0===e.search(o)){var i=(e=e.slice(e.match(o)[0].length)).match(re);if(!i||null==i[1]||!(i[1].length>0)||"0"!==i[1])return e}}}function rr(e,t){if(e&&t.numberingPlan.nationalPrefixForParsing()){var r=RegExp("^(?:"+t.numberingPlan.nationalPrefixForParsing()+")"),n=r.exec(e);if(n){var a,o,i,l=n.length-1,d=l>0&&n[l];if(t.nationalPrefixTransformRule()&&d)a=e.replace(r,t.nationalPrefixTransformRule()),l>1&&(o=n[1]);else{var s=n[0];a=e.slice(s.length),d&&(o=n[1])}if(d){var c=e.indexOf(n[1]);e.slice(0,c)===t.numberingPlan.nationalPrefix()&&(i=t.numberingPlan.nationalPrefix())}else i=n[0];return{nationalNumber:a,nationalPrefix:i,carrierCode:o}}}return{nationalNumber:e}}function rn(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function ra(e,t,r){for(var n,a=new tz(r),o=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return rn(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?rn(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(t);!(n=o()).done;){var i=n.value;if(a.selectNumberingPlan(i),a.leadingDigits()){if(e&&0===e.search(a.leadingDigits()))return i}else if(t4({phone:e,country:i},void 0,a.metadata))return i}}function ro(e,t){var r=t.nationalNumber,n=t.metadata,a=n.getCountryCodesForCallingCode(e);if(a)return 1===a.length?a[0]:ra(r,a,n.metadata)}function ri(e,t,r){var n,a,o,i=rr(e,r),l=i.carrierCode,d=i.nationalNumber;if(d!==e){if(n=e,a=d,!(!t1(n,(o=r).nationalNumberPattern())||t1(a,o.nationalNumberPattern()))||r.numberingPlan.possibleLengths()&&(t||(t=ro(r.numberingPlan.callingCode(),{nationalNumber:d,metadata:r})),!function(e,t,r){switch(tQ(e,t,r)){case"TOO_SHORT":case"INVALID_LENGTH":return!1;default:return!0}}(d,t,r)))return{nationalNumber:e}}return{nationalNumber:d,carrierCode:l}}function rl(e,t,r,n,a){if(!(t||r||n))return{number:e};var o=t||r?tV(t||r,a):n;if(0===e.indexOf(o)){var i=new tz(a);i.selectNumberingPlan(t||r||n);var l=e.slice(o.length),d=ri(l,void 0,i).nationalNumber,s=ri(e,void 0,i).nationalNumber;if(!t1(s,i.nationalNumberPattern())&&t1(d,i.nationalNumberPattern())||"TOO_LONG"===tQ(s,void 0,i))return{countryCallingCode:o,number:l}}return{number:e}}function rd(e,t,r,n,a){if(!e)return{};if("+"!==e[0]){var o,i=rt(e,t||r,n,a);if(i&&i!==e)o=!0,e="+"+i;else{if(t||r||n){var l=rl(e,t,r,n,a),d=l.countryCallingCode,s=l.number;if(d)return{countryCallingCodeSource:"FROM_NUMBER_WITHOUT_PLUS_SIGN",countryCallingCode:d,number:s}}return{number:e}}}if("0"===e[1])return{};for(var c=new tz(a),u=2;u-1<=3&&u<=e.length;){var f=e.slice(1,u);if(c.hasCallingCode(f))return c.selectNumberingPlan(f),{countryCallingCodeSource:o?"FROM_NUMBER_WITH_IDD":"FROM_NUMBER_WITH_PLUS_SIGN",countryCallingCode:f,number:e.slice(u)};u++}return{}}function rs(e){return e.replace(RegExp("[".concat(t8,"]+"),"g")," ").trim()}var rc=/(\$\d)/;function ru(e,t,r){var n=r.useInternationalFormat,a=r.withNationalPrefix;r.carrierCode,r.metadata;var o=e.replace(new RegExp(t.pattern()),n?t.internationalFormat():a&&t.nationalPrefixFormattingRule()?t.format().replace(rc,t.nationalPrefixFormattingRule()):t.format());return n?rs(o):o}var rf=/^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/,rm={formatExtension:function(e,t,r){return"".concat(e).concat(r.ext()).concat(t)}};function rg(e,t,r,n,a){var o=function(e,t){for(var r=e,n=0;n<r.length;){if(function(e){if(e.leadingDigitsPatterns().length>0){var r=e.leadingDigitsPatterns()[e.leadingDigitsPatterns().length-1];if(0!==t.search(r))return!1}return t1(t,e.pattern())}(r[n]))return r[n];n++}}(n.formats(),e);return o?ru(e,o,{useInternationalFormat:"INTERNATIONAL"===r,withNationalPrefix:!o.nationalPrefixIsOptionalWhenFormattingInNationalFormat()||!a||!1!==a.nationalPrefix,carrierCode:t,metadata:n}):e}function rp(e){return(rp="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function rh(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function rb(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?rh(Object(r),!0).forEach(function(t){var n,a,o;n=e,a=t,o=r[t],(a=r$(a))in n?Object.defineProperty(n,a,{value:o,enumerable:!0,configurable:!0,writable:!0}):n[a]=o}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):rh(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}function r$(e){var t=function(e,t){if("object"!=rp(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rp(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rp(t)?t:t+""}var rv=(o=function e(t,r,n){if(!(this instanceof e))throw TypeError("Cannot call a class as a function");if(!t)throw TypeError("First argument is required");if("string"!=typeof t)throw TypeError("First argument must be a string");if("+"===t[0]&&!r)throw TypeError("`metadata` argument not passed");if(tT(r)&&tT(r.countries)){n=r;var a=t;if(!ry.test(a))throw Error('Invalid `number` argument passed: must consist of a "+" followed by digits');var o=rd(a,void 0,void 0,void 0,n),i=o.countryCallingCode;if(r=o.number,t=i,!r)throw Error("Invalid `number` argument passed: too short")}if(!r)throw TypeError("`nationalNumber` argument is required");if("string"!=typeof r)throw TypeError("`nationalNumber` argument must be a string");tH(n);var l=function(e,t){var r,n,a=new tz(t);return t9.test(e)?(r=e,a.selectNumberingPlan(r),n=a.countryCallingCode()):n=e,{country:r,callingCode:n}}(t,n),d=l.country,s=l.callingCode;this.country=d,this.countryCallingCode=s,this.nationalNumber=r,this.number="+"+this.countryCallingCode+this.nationalNumber,this.getMetadata=function(){return n}},i=[{key:"setExt",value:function(e){this.ext=e}},{key:"getPossibleCountries",value:function(){var e,t,r,n;return this.country?[this.country]:(e=this.countryCallingCode,t=this.nationalNumber,(n=new tz(r=this.getMetadata()).getCountryCodesForCallingCode(e))?n.filter(function(e){var n,a,o;return n=t,a=e,(o=new tz(r)).selectNumberingPlan(a),o.numberingPlan.possibleLengths().indexOf(n.length)>=0}):[])}},{key:"isPossible",value:function(){return function(e,t,r){void 0===t&&(t={});var n=new tz(r);if(t.v2){if(!e.countryCallingCode)throw Error("Invalid phone number object passed");n.selectNumberingPlan(e.country||e.countryCallingCode)}else{if(!e.phone)return!1;if(e.country){if(!n.hasCountry(e.country))throw Error("Unknown country: ".concat(e.country));n.selectNumberingPlan(e.country)}else{if(!e.countryCallingCode)throw Error("Invalid phone number object passed");n.selectNumberingPlan(e.countryCallingCode)}}if(n.possibleLengths())return t0(e.phone||e.nationalNumber,n);if(e.countryCallingCode&&n.isNonGeographicCallingCode(e.countryCallingCode))return!0;throw Error('Missing "possibleLengths" in metadata. Perhaps the metadata has been generated before v1.0.18.')}(this,{v2:!0},this.getMetadata())}},{key:"isValid",value:function(){var e,t,r;return e={v2:!0},t=this.getMetadata(),e=e||{},((r=new tz(t)).selectNumberingPlan(this.country||this.countryCallingCode),r.hasTypes())?void 0!==t4(this,e,r.metadata):t1(e.v2?this.nationalNumber:this.phone,r.nationalNumberPattern())}},{key:"isNonGeographic",value:function(){return new tz(this.getMetadata()).isNonGeographicCallingCode(this.countryCallingCode)}},{key:"isEqual",value:function(e){return this.number===e.number&&this.ext===e.ext}},{key:"getType",value:function(){return t4(this,{v2:!0},this.getMetadata())}},{key:"format",value:function(e,t){return function(e,t,r,n){r=r?function(){for(var e=1,t=arguments.length,r=Array(t),n=0;n<t;n++)r[n]=arguments[n];for(;e<r.length;){if(r[e])for(var a in r[e])r[0][a]=r[e][a];e++}return r[0]}({},rm,r):rm;var a,o=new tz(n);if(e.country&&"001"!==e.country){if(!o.hasCountry(e.country))throw Error("Unknown country: ".concat(e.country));o.selectNumberingPlan(e.country)}else{if(!e.countryCallingCode)return e.phone||"";o.selectNumberingPlan(e.countryCallingCode)}var i=o.countryCallingCode(),l=r.v2?e.nationalNumber:e.phone;switch(t){case"NATIONAL":if(!l)return"";return u=a=rg(l,e.carrierCode,"NATIONAL",o,r),f=e.ext,m=o,g=r.formatExtension,f?g(u,f,m):u;case"INTERNATIONAL":if(!l)return"+".concat(i);return a=rg(l,null,"INTERNATIONAL",o,r),p=a="+".concat(i," ").concat(a),h=e.ext,b=o,$=r.formatExtension,h?$(p,h,b):p;case"E.164":return"+".concat(i).concat(l);case"RFC3966":var d={number:"+".concat(i).concat(l),ext:e.ext},s=d.number,c=d.ext;if(!s)return"";if("+"!==s[0])throw Error('"formatRFC3966()" expects "number" to be in E.164 format.');return"tel:".concat(s).concat(c?";ext="+c:"");case"IDD":if(!r.fromCountry)return;var u,f,m,g,p,h,b,$,v,y,w,j,x=function(e,t,r,n,a){if(tV(n,a.metadata)===r){var o,i,l=rg(e,t,"NATIONAL",a);return"1"===r?r+" "+l:l}var d=(o=void 0,((i=new tz(a.metadata)).selectNumberingPlan(n||o),i.defaultIDDPrefix())?i.defaultIDDPrefix():rf.test(i.IDDPrefix())?i.IDDPrefix():void 0);if(d)return"".concat(d," ").concat(r," ").concat(rg(e,null,"INTERNATIONAL",a))}(l,e.carrierCode,i,r.fromCountry,o);if(!x)return;return v=x,y=e.ext,w=o,j=r.formatExtension,y?j(v,y,w):v;default:throw Error('Unknown "format" argument passed to "formatNumber()": "'.concat(t,'"'))}}(this,e,t?rb(rb({},t),{},{v2:!0}):{v2:!0},this.getMetadata())}},{key:"formatNational",value:function(e){return this.format("NATIONAL",e)}},{key:"formatInternational",value:function(e){return this.format("INTERNATIONAL",e)}},{key:"getURI",value:function(e){return this.format("RFC3966",e)}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,r$(n.key),n)}}(o.prototype,i),Object.defineProperty(o,"prototype",{writable:!1}),o),ry=/^\+\d+$/;function rw(e){return(rw="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}var rj=(l=function e(t){var r=t.onCountryChange,n=t.onCallingCodeChange;if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.onCountryChange=r,this.onCallingCodeChange=n},d=[{key:"reset",value:function(e){var t=e.country,r=e.callingCode;this.international=!1,this.missingPlus=!1,this.IDDPrefix=void 0,this.callingCode=void 0,this.digits="",this.resetNationalSignificantNumber(),this.initCountryAndCallingCode(t,r)}},{key:"resetNationalSignificantNumber",value:function(){this.nationalSignificantNumber=this.getNationalDigits(),this.nationalSignificantNumberIsModified=!1,this.nationalPrefix=void 0,this.carrierCode=void 0,this.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix=void 0}},{key:"update",value:function(e){for(var t=0,r=Object.keys(e);t<r.length;t++){var n=r[t];this[n]=e[n]}}},{key:"initCountryAndCallingCode",value:function(e,t){this.setCountry(e),this.setCallingCode(t)}},{key:"setCountry",value:function(e){this.country=e,this.onCountryChange(e)}},{key:"setCallingCode",value:function(e){this.callingCode=e,this.onCallingCodeChange(e,this.country)}},{key:"startInternationalNumber",value:function(e,t){this.international=!0,this.initCountryAndCallingCode(e,t)}},{key:"appendDigits",value:function(e){this.digits+=e}},{key:"appendNationalSignificantNumberDigits",value:function(e){this.nationalSignificantNumber+=e}},{key:"getNationalDigits",value:function(){return this.international?this.digits.slice((this.IDDPrefix?this.IDDPrefix.length:0)+(this.callingCode?this.callingCode.length:0)):this.digits}},{key:"getDigitsWithoutInternationalPrefix",value:function(){return this.international&&this.IDDPrefix?this.digits.slice(this.IDDPrefix.length):this.digits}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=rw(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rw(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rw(t)?t:t+""}(n.key),n)}}(l.prototype,d),Object.defineProperty(l,"prototype",{writable:!1}),l);function rx(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var r_=/x/;function rk(e,t){if(t<1)return"";for(var r="";t>1;)1&t&&(r+=e),t>>=1,e+=e;return r+e}function rC(e,t){return")"===e[t]&&t++,function(e){for(var t=[],r=0;r<e.length;)"("===e[r]?t.push(r):")"===e[r]&&t.pop(),r++;var n=0,a="";t.push(e.length);for(var o=0;o<t.length;o++){var i=t[o];a+=e.slice(n,i),n=i+1}return a}(e.slice(0,t))}function rS(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var rN={0:"0",1:"1",2:"2",3:"3",4:"4",5:"5",6:"6",7:"7",8:"8",9:"9","０":"0","１":"1","２":"2","３":"3","４":"4","５":"5","６":"6","７":"7","８":"8","９":"9","٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9","۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9"};function rU(e){for(var t,r="",n=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return rS(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?rS(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(e.split(""));!(t=n()).done;){var a=rN[t.value];a&&(r+=a)}return r}function rE(e,t,r){var n,a,o=r.metadata,i=r.useNationalPrefixFormattingRule,l=r.getSeparatorAfterNationalPrefix,d=ru(e.nationalSignificantNumber,t,{carrierCode:e.carrierCode,useInternationalFormat:e.international,withNationalPrefix:i,metadata:o});if(!i&&(e.nationalPrefix?d=e.nationalPrefix+l(t)+d:e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix&&(d=e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix+" "+d)),n=d,a=e,rU(n)===a.getNationalDigits())return d}function rA(e){return(rA="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}var rF=(s=function e(){if(!(this instanceof e))throw TypeError("Cannot call a class as a function")},c=[{key:"parse",value:function(e){if(this.context=[{or:!0,instructions:[]}],this.parsePattern(e),1!==this.context.length)throw Error("Non-finalized contexts left when pattern parse ended");var t=this.context[0],r=t.branches,n=t.instructions;if(r)return{op:"|",args:r.concat([rT(n)])};if(0===n.length)throw Error("Pattern is required");return 1===n.length?n[0]:n}},{key:"startContext",value:function(e){this.context.push(e)}},{key:"endContext",value:function(){this.context.pop()}},{key:"getContext",value:function(){return this.context[this.context.length-1]}},{key:"parsePattern",value:function(e){if(!e)throw Error("Pattern is required");var t=e.match(rI);if(!t){if(rM.test(e))throw Error("Illegal characters found in a pattern: ".concat(e));this.getContext().instructions=this.getContext().instructions.concat(e.split(""));return}var r=t[1],n=e.slice(0,t.index),a=e.slice(t.index+r.length);switch(r){case"(?:":n&&this.parsePattern(n),this.startContext({or:!0,instructions:[],branches:[]});break;case")":if(!this.getContext().or)throw Error('")" operator must be preceded by "(?:" operator');if(n&&this.parsePattern(n),0===this.getContext().instructions.length)throw Error('No instructions found after "|" operator in an "or" group');var o=this.getContext().branches;o.push(rT(this.getContext().instructions)),this.endContext(),this.getContext().instructions.push({op:"|",args:o});break;case"|":if(!this.getContext().or)throw Error('"|" operator can only be used inside "or" groups');if(n&&this.parsePattern(n),!this.getContext().branches)if(1===this.context.length)this.getContext().branches=[];else throw Error('"branches" not found in an "or" group context');this.getContext().branches.push(rT(this.getContext().instructions)),this.getContext().instructions=[];break;case"[":n&&this.parsePattern(n),this.startContext({oneOfSet:!0});break;case"]":if(!this.getContext().oneOfSet)throw Error('"]" operator must be preceded by "[" operator');this.endContext(),this.getContext().instructions.push({op:"[]",args:function(e){for(var t=[],r=0;r<e.length;){if("-"===e[r]){if(0===r||r===e.length-1)throw Error("Couldn't parse a one-of set pattern: ".concat(e));for(var n=e[r-1].charCodeAt(0)+1,a=e[r+1].charCodeAt(0)-1,o=n;o<=a;)t.push(String.fromCharCode(o)),o++}else t.push(e[r]);r++}return t}(n)});break;default:throw Error("Unknown operator: ".concat(r))}a&&this.parsePattern(a)}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=rA(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rA(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rA(t)?t:t+""}(n.key),n)}}(s.prototype,c),Object.defineProperty(s,"prototype",{writable:!1}),s),rM=/[\(\)\[\]\?\:\|]/,rI=RegExp("(\\||\\(\\?\\:|\\)|\\[|\\])");function rT(e){return 1===e.length?e[0]:e}function rP(e,t){var r="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(r)return(r=r.call(e)).next.bind(r);if(Array.isArray(e)||(r=function(e){if(e){if("string"==typeof e)return rR(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?rR(e,void 0):void 0}}(e))||t&&e&&"number"==typeof e.length){r&&(e=r);var n=0;return function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function rR(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function rD(e){return(rD="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}var rO=(u=function e(t){if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.matchTree=new rF().parse(t)},f=[{key:"match",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=t.allowOverflow;if(!e)throw Error("String is required");var n=function e(t,r,n){if("string"==typeof r){var a=t.join("");return 0===r.indexOf(a)?t.length===r.length?{match:!0,matchedChars:t}:{partialMatch:!0}:0===a.indexOf(r)?n&&t.length>r.length?{overflow:!0}:{match:!0,matchedChars:t.slice(0,r.length)}:void 0}if(Array.isArray(r)){for(var o=t.slice(),i=0;i<r.length;){var l=e(o,r[i],n&&i===r.length-1);if(!l)return;if(l.overflow)return l;if(l.match){if(0===(o=o.slice(l.matchedChars.length)).length)if(i===r.length-1)return{match:!0,matchedChars:t};else return{partialMatch:!0}}else if(l.partialMatch)return{partialMatch:!0};else throw Error(`Unsupported match result:
`.concat(JSON.stringify(l,null,2)));i++}return n?{overflow:!0}:{match:!0,matchedChars:t.slice(0,t.length-o.length)}}switch(r.op){case"|":for(var d,s,c=rP(r.args);!(s=c()).done;){var u=e(t,s.value,n);if(u)if(u.overflow)return u;else if(u.match)return{match:!0,matchedChars:u.matchedChars};else if(u.partialMatch)d=!0;else throw Error(`Unsupported match result:
`.concat(JSON.stringify(u,null,2)))}if(d)return{partialMatch:!0};return;case"[]":for(var f,m=rP(r.args);!(f=m()).done;){var g=f.value;if(t[0]===g){if(1===t.length)return{match:!0,matchedChars:t};if(n)return{overflow:!0};return{match:!0,matchedChars:[g]}}}return;default:throw Error("Unsupported instruction tree: ".concat(r))}}(e.split(""),this.matchTree,!0);if(n&&n.match&&delete n.matchedChars,!n||!n.overflow||r)return n}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=rD(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rD(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rD(t)?t:t+""}(n.key),n)}}(u.prototype,f),Object.defineProperty(u,"prototype",{writable:!1}),u);function rB(e){return(rB="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function rL(e,t){var r="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(r)return(r=r.call(e)).next.bind(r);if(Array.isArray(e)||(r=function(e){if(e){if("string"==typeof e)return rz(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?rz(e,void 0):void 0}}(e))||t&&e&&"number"==typeof e.length){r&&(e=r);var n=0;return function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function rz(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var rX=rk("9",15),rK=/[- ]/,rG=RegExp("["+t8+"]*\\$1["+t8+"]*(\\$\\d["+t8+"]*)*$"),rW=(m=function e(t){t.state;var r=t.metadata;if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.metadata=r,this.resetFormat()},g=[{key:"resetFormat",value:function(){this.chosenFormat=void 0,this.template=void 0,this.nationalNumberTemplate=void 0,this.populatedNationalNumberTemplate=void 0,this.populatedNationalNumberTemplatePosition=-1}},{key:"reset",value:function(e,t){this.resetFormat(),e?(this.isNANP="1"===e.callingCode(),this.matchingFormats=e.formats(),t.nationalSignificantNumber&&this.narrowDownMatchingFormats(t)):(this.isNANP=void 0,this.matchingFormats=[])}},{key:"format",value:function(e,t){var r=this;if("IS_POSSIBLE"===tQ(t.nationalSignificantNumber,void 0,this.metadata))for(var n,a=rL(this.matchingFormats);!(n=a()).done;){var o=n.value,i=function(e,t,r){var n=r.metadata,a=r.shouldTryNationalPrefixFormattingRule,o=r.getSeparatorAfterNationalPrefix;if(new RegExp("^(?:".concat(t.pattern(),")$")).test(e.nationalSignificantNumber))return function(e,t,r){var n=r.metadata,a=r.shouldTryNationalPrefixFormattingRule,o=r.getSeparatorAfterNationalPrefix;if(e.nationalSignificantNumber,e.international,e.nationalPrefix,e.carrierCode,a(t)){var i=rE(e,t,{useNationalPrefixFormattingRule:!0,getSeparatorAfterNationalPrefix:o,metadata:n});if(i)return i}return rE(e,t,{useNationalPrefixFormattingRule:!1,getSeparatorAfterNationalPrefix:o,metadata:n})}(e,t,{metadata:n,shouldTryNationalPrefixFormattingRule:a,getSeparatorAfterNationalPrefix:o})}(t,o,{metadata:this.metadata,shouldTryNationalPrefixFormattingRule:function(e){return r.shouldTryNationalPrefixFormattingRule(e,{international:t.international,nationalPrefix:t.nationalPrefix})},getSeparatorAfterNationalPrefix:function(e){return r.getSeparatorAfterNationalPrefix(e)}});if(i)return this.resetFormat(),this.chosenFormat=o,this.setNationalNumberTemplate(i.replace(/\d/g,"x"),t),this.populatedNationalNumberTemplate=i,this.populatedNationalNumberTemplatePosition=this.template.lastIndexOf("x"),i}return this.formatNationalNumberWithNextDigits(e,t)}},{key:"formatNationalNumberWithNextDigits",value:function(e,t){var r=this.chosenFormat,n=this.chooseFormat(t);if(n)if(n===r)return this.formatNextNationalNumberDigits(e);else return this.formatNextNationalNumberDigits(t.getNationalDigits())}},{key:"narrowDownMatchingFormats",value:function(e){var t=this,r=e.nationalSignificantNumber,n=e.nationalPrefix,a=e.international,o=r.length-3;o<0&&(o=0),this.matchingFormats=this.matchingFormats.filter(function(e){return t.formatSuits(e,a,n)&&t.formatMatches(e,r,o)}),this.chosenFormat&&-1===this.matchingFormats.indexOf(this.chosenFormat)&&this.resetFormat()}},{key:"formatSuits",value:function(e,t,r){return!(r&&!e.usesNationalPrefix()&&!e.nationalPrefixIsOptionalWhenFormattingInNationalFormat()||!t&&!r&&e.nationalPrefixIsMandatoryWhenFormattingInNationalFormat())}},{key:"formatMatches",value:function(e,t,r){var n=e.leadingDigitsPatterns().length;if(0===n)return!0;r=Math.min(r,n-1);var a=e.leadingDigitsPatterns()[r];if(t.length<3)try{return void 0!==new rO(a).match(t,{allowOverflow:!0})}catch(e){return!0}return new RegExp("^(".concat(a,")")).test(t)}},{key:"getFormatFormat",value:function(e,t){return t?e.internationalFormat():e.format()}},{key:"chooseFormat",value:function(e){for(var t,r,n,a=this,o=rL(this.matchingFormats.slice());!(n=o()).done&&0!==(t=n.value,r=a.chosenFormat===t?0:rG.test(a.getFormatFormat(t,e.international))?a.createTemplateForFormat(t,e)?(a.chosenFormat=t,0):(a.matchingFormats=a.matchingFormats.filter(function(e){return e!==t}),1):1);)if(1===r)continue;return this.chosenFormat||this.resetFormat(),this.chosenFormat}},{key:"createTemplateForFormat",value:function(e,t){if(!(e.pattern().indexOf("|")>=0)){var r=this.getTemplateForFormat(e,t);if(r)return this.setNationalNumberTemplate(r,t),!0}}},{key:"getSeparatorAfterNationalPrefix",value:function(e){return this.isNANP||e&&e.nationalPrefixFormattingRule()&&rK.test(e.nationalPrefixFormattingRule())?" ":""}},{key:"getInternationalPrefixBeforeCountryCallingCode",value:function(e,t){var r=e.IDDPrefix,n=e.missingPlus;return r?t&&!1===t.spacing?r:r+" ":n?"":"+"}},{key:"getTemplate",value:function(e){if(this.template){for(var t=-1,r=0,n=e.international?this.getInternationalPrefixBeforeCountryCallingCode(e,{spacing:!1}):"";r<n.length+e.getDigitsWithoutInternationalPrefix().length;)t=this.template.indexOf("x",t+1),r++;return rC(this.template,t+1)}}},{key:"setNationalNumberTemplate",value:function(e,t){this.nationalNumberTemplate=e,this.populatedNationalNumberTemplate=e,this.populatedNationalNumberTemplatePosition=-1,t.international?this.template=this.getInternationalPrefixBeforeCountryCallingCode(t).replace(/[\d\+]/g,"x")+rk("x",t.callingCode.length)+" "+e:this.template=e}},{key:"getTemplateForFormat",value:function(e,t){var r,n=t.nationalSignificantNumber,a=t.international,o=t.nationalPrefix,i=t.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix,l=e.pattern();l=l.replace(/\[([^\[\]])*\]/g,"\\d").replace(/\d(?=[^,}][^,}])/g,"\\d");var d=rX.match(l)[0];if(!(n.length>d.length)){var s=RegExp("^"+l+"$"),c=n.replace(/\d/g,"9");s.test(c)&&(d=c);var u=this.getFormatFormat(e,a);if(this.shouldTryNationalPrefixFormattingRule(e,{international:a,nationalPrefix:o})){var f=u.replace(rc,e.nationalPrefixFormattingRule());if(rU(e.nationalPrefixFormattingRule())===(o||"")+rU("$1")&&(u=f,r=!0,o))for(var m=o.length;m>0;)u=u.replace(/\d/,"x"),m--}var g=d.replace(new RegExp(l),u).replace(/9/g,"x");return!r&&(i?g=rk("x",i.length)+" "+g:o&&(g=rk("x",o.length)+this.getSeparatorAfterNationalPrefix(e)+g)),a&&(g=rs(g)),g}}},{key:"formatNextNationalNumberDigits",value:function(e){var t=function(e,t,r){for(var n,a=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return rx(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?rx(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(r.split(""));!(n=a()).done;){var o=n.value;if(0>e.slice(t+1).search(r_))return;t=e.search(r_),e=e.replace(r_,o)}return[e,t]}(this.populatedNationalNumberTemplate,this.populatedNationalNumberTemplatePosition,e);return t?(this.populatedNationalNumberTemplate=t[0],this.populatedNationalNumberTemplatePosition=t[1],rC(this.populatedNationalNumberTemplate,this.populatedNationalNumberTemplatePosition+1)):void this.resetFormat()}},{key:"shouldTryNationalPrefixFormattingRule",value:function(e,t){var r=t.international,n=t.nationalPrefix;if(e.nationalPrefixFormattingRule()){var a=e.usesNationalPrefix();if(a&&n||!a&&!r)return!0}}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=rB(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rB(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rB(t)?t:t+""}(n.key),n)}}(m.prototype,g),Object.defineProperty(m,"prototype",{writable:!1}),m);function rY(e){return(rY="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function rH(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var r=null==e?null:"u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=r){var n,a,o,i,l=[],d=!0,s=!1;try{if(o=(r=r.call(e)).next,0===t){if(Object(r)!==r)return;d=!1}else for(;!(d=(n=o.call(r)).done)&&(l.push(n.value),l.length!==t);d=!0);}catch(e){s=!0,a=e}finally{try{if(!d&&null!=r.return&&(i=r.return(),Object(i)!==i))return}finally{if(s)throw a}}return l}}(e,t)||function(e,t){if(e){if("string"==typeof e)return rq(e,t);var r=({}).toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?rq(e,t):void 0}}(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function rq(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var rV=RegExp("^["+t8+t6+"]+$","i"),rJ="(?:["+t7+"]["+t8+t6+"]*|["+t8+t6+"]+)",rZ=RegExp("[^"+t8+t6+"]+.*$"),rQ=/[^\d\[\]]/,r0=(p=function e(t){var r=t.defaultCountry,n=t.defaultCallingCode,a=t.metadata,o=t.onNationalSignificantNumberChange;if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.defaultCountry=r,this.defaultCallingCode=n,this.metadata=a,this.onNationalSignificantNumberChange=o},h=[{key:"input",value:function(e,t){var r,n,a,o,i,l=rH((a=(n=rH("+"===(r=function(e){var t,r=e.search(rJ);if(!(r<0))return"+"===(e=e.slice(r))[0]&&(t=!0,e=e.slice(1)),e=e.replace(rZ,""),t&&(e="+"+e),e}(e)||"")[0]?[r.slice(1),!0]:[r],2))[0],o=n[1],rV.test(a)||(a=""),[a,o]),2),d=l[0],s=l[1],c=rU(d);return s&&!t.digits&&(t.startInternationalNumber(void 0,void 0),c||(i=!0)),c&&this.inputDigits(c,t),{digits:c,justLeadingPlus:i}}},{key:"inputDigits",value:function(e,t){var r=t.digits,n=r.length<3&&r.length+e.length>=3;if(t.appendDigits(e),n&&this.extractIddPrefix(t),this.isWaitingForCountryCallingCode(t)){if(!this.extractCountryCallingCode(t))return}else t.appendNationalSignificantNumberDigits(e);t.international||this.hasExtractedNationalSignificantNumber||this.extractNationalSignificantNumber(t.getNationalDigits(),function(e){return t.update(e)})}},{key:"isWaitingForCountryCallingCode",value:function(e){var t=e.international,r=e.callingCode;return t&&!r}},{key:"extractCountryCallingCode",value:function(e){var t=rd("+"+e.getDigitsWithoutInternationalPrefix(),e.country,this.defaultCountry,this.defaultCallingCode,this.metadata.metadata),r=t.countryCallingCode,n=t.number;if(r)return e.setCallingCode(r),e.update({nationalSignificantNumber:n}),!0}},{key:"reset",value:function(e){if(e){this.hasSelectedNumberingPlan=!0;var t=e._nationalPrefixForParsing();this.couldPossiblyExtractAnotherNationalSignificantNumber=t&&rQ.test(t)}else this.hasSelectedNumberingPlan=void 0,this.couldPossiblyExtractAnotherNationalSignificantNumber=void 0}},{key:"extractNationalSignificantNumber",value:function(e,t){if(this.hasSelectedNumberingPlan){var r=rr(e,this.metadata),n=r.nationalPrefix,a=r.nationalNumber,o=r.carrierCode;if(a!==e)return this.onExtractedNationalNumber(n,o,a,e,t),!0}}},{key:"extractAnotherNationalSignificantNumber",value:function(e,t,r){if(!this.hasExtractedNationalSignificantNumber)return this.extractNationalSignificantNumber(e,r);if(this.couldPossiblyExtractAnotherNationalSignificantNumber){var n=rr(e,this.metadata),a=n.nationalPrefix,o=n.nationalNumber,i=n.carrierCode;if(o!==t)return this.onExtractedNationalNumber(a,i,o,e,r),!0}}},{key:"onExtractedNationalNumber",value:function(e,t,r,n,a){var o,i=!1,l=n.lastIndexOf(r);if(l<0||l!==n.length-r.length)i=!0;else{var d=n.slice(0,l);d&&d!==e&&(o=d)}a({nationalPrefix:e,carrierCode:t,nationalSignificantNumber:r,nationalSignificantNumberIsModified:i,prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix:o}),this.hasExtractedNationalSignificantNumber=!0,this.onNationalSignificantNumberChange()}},{key:"reExtractNationalSignificantNumber",value:function(e){return!!this.extractAnotherNationalSignificantNumber(e.getNationalDigits(),e.nationalSignificantNumber,function(t){return e.update(t)})||(this.extractIddPrefix(e)||this.fixMissingPlus(e)?(this.extractCallingCodeAndNationalSignificantNumber(e),!0):void 0)}},{key:"extractIddPrefix",value:function(e){var t=e.international,r=e.IDDPrefix,n=e.digits;if(e.nationalSignificantNumber,!t&&!r){var a=rt(n,this.defaultCountry,this.defaultCallingCode,this.metadata.metadata);if(void 0!==a&&a!==n)return e.update({IDDPrefix:n.slice(0,n.length-a.length)}),this.startInternationalNumber(e,{country:void 0,callingCode:void 0}),!0}}},{key:"fixMissingPlus",value:function(e){if(!e.international){var t=rl(e.digits,e.country,this.defaultCountry,this.defaultCallingCode,this.metadata.metadata).countryCallingCode;if(t)return e.update({missingPlus:!0}),this.startInternationalNumber(e,{country:e.country,callingCode:t}),!0}}},{key:"startInternationalNumber",value:function(e,t){var r=t.country,n=t.callingCode;e.startInternationalNumber(r,n),e.nationalSignificantNumber&&(e.resetNationalSignificantNumber(),this.onNationalSignificantNumberChange(),this.hasExtractedNationalSignificantNumber=void 0)}},{key:"extractCallingCodeAndNationalSignificantNumber",value:function(e){this.extractCountryCallingCode(e)&&this.extractNationalSignificantNumber(e.getNationalDigits(),function(t){return e.update(t)})}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=rY(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=rY(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==rY(t)?t:t+""}(n.key),n)}}(p.prototype,h),Object.defineProperty(p,"prototype",{writable:!1}),p);function r1(e){return(r1="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function r2(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}var r3=(b=function e(t,r){if(!(this instanceof e))throw TypeError("Cannot call a class as a function");this.metadata=new tz(r);var n,a=function(e){if(Array.isArray(e))return e}(n=this.getCountryAndCallingCode(t))||function(e){var t=null==e?null:"u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var r,n,a,o,i=[],l=!0,d=!1;try{a=(t=t.call(e)).next,!1;for(;!(l=(r=a.call(t)).done)&&(i.push(r.value),2!==i.length);l=!0);}catch(e){d=!0,n=e}finally{try{if(!l&&null!=t.return&&(o=t.return(),Object(o)!==o))return}finally{if(d)throw n}}return i}}(n)||function(e){if(e){if("string"==typeof e)return r2(e,2);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?r2(e,2):void 0}}(n)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(),o=a[0],i=a[1];this.defaultCountry=o,this.defaultCallingCode=i,this.reset()},$=[{key:"getCountryAndCallingCode",value:function(e){var t,r;return e&&(tT(e)?(t=e.defaultCountry,r=e.defaultCallingCode):t=e),t&&!this.metadata.hasCountry(t)&&(t=void 0),[t,r]}},{key:"input",value:function(e){var t=this.parser.input(e,this.state),r=t.digits;if(t.justLeadingPlus)this.formattedOutput="+";else if(r){if(this.determineTheCountryIfNeeded(),this.state.nationalSignificantNumber&&this.formatter.narrowDownMatchingFormats(this.state),this.metadata.hasSelectedNumberingPlan()&&(n=this.formatter.format(r,this.state)),void 0===n&&this.parser.reExtractNationalSignificantNumber(this.state)){this.determineTheCountryIfNeeded();var n,a=this.state.getNationalDigits();a&&(n=this.formatter.format(a,this.state))}this.formattedOutput=n?this.getFullNumber(n):this.getNonFormattedNumber()}return this.formattedOutput}},{key:"reset",value:function(){var e=this;return this.state=new rj({onCountryChange:function(t){e.country=t},onCallingCodeChange:function(t,r){e.metadata.selectNumberingPlan(r||t),e.formatter.reset(e.metadata.numberingPlan,e.state),e.parser.reset(e.metadata.numberingPlan)}}),this.formatter=new rW({state:this.state,metadata:this.metadata}),this.parser=new r0({defaultCountry:this.defaultCountry,defaultCallingCode:this.defaultCallingCode,metadata:this.metadata,state:this.state,onNationalSignificantNumberChange:function(){e.determineTheCountryIfNeeded(),e.formatter.reset(e.metadata.numberingPlan,e.state)}}),this.state.reset({country:this.defaultCountry,callingCode:this.defaultCallingCode}),this.formattedOutput="",this}},{key:"isInternational",value:function(){return this.state.international}},{key:"getCallingCode",value:function(){if(this.isInternational())return this.state.callingCode}},{key:"getCountryCallingCode",value:function(){return this.getCallingCode()}},{key:"getCountry",value:function(){if(this.state.digits)return this._getCountry()}},{key:"_getCountry",value:function(){var e=this.state.country;return e}},{key:"determineTheCountryIfNeeded",value:function(){(!this.state.country||this.isCountryCallingCodeAmbiguous())&&this.determineTheCountry()}},{key:"getFullNumber",value:function(e){var t=this;if(this.isInternational()){var r=function(e){return t.formatter.getInternationalPrefixBeforeCountryCallingCode(t.state,{spacing:!!e})+e},n=this.state.callingCode;return r(n?e?"".concat(n," ").concat(e):n:"".concat(this.state.getDigitsWithoutInternationalPrefix()))}return e}},{key:"getNonFormattedNationalNumberWithPrefix",value:function(){var e=this.state,t=e.nationalSignificantNumber,r=e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix,n=e.nationalPrefix,a=t,o=r||n;return o&&(a=o+a),a}},{key:"getNonFormattedNumber",value:function(){var e=this.state.nationalSignificantNumberIsModified;return this.getFullNumber(e?this.state.getNationalDigits():this.getNonFormattedNationalNumberWithPrefix())}},{key:"getNonFormattedTemplate",value:function(){var e=this.getNonFormattedNumber();if(e)return e.replace(/[\+\d]/g,"x")}},{key:"isCountryCallingCodeAmbiguous",value:function(){var e=this.state.callingCode,t=this.metadata.getCountryCodesForCallingCode(e);return t&&t.length>1}},{key:"determineTheCountry",value:function(){var e=ro(this.isInternational()?this.state.callingCode:this.defaultCallingCode,{nationalNumber:this.state.nationalSignificantNumber,metadata:this.metadata});e!==this.state.country&&(this.state.setCountry(e),e&&this.metadata.selectNumberingPlan(e))}},{key:"getNumberValue",value:function(){var e=this.state,t=e.digits,r=e.callingCode,n=e.country,a=e.nationalSignificantNumber;if(t){if(this.isInternational())if(r)return"+"+r+a;else return"+"+t;else if(n||r)return"+"+(n?this.metadata.countryCallingCode():r)+a}}},{key:"getNumber",value:function(){var e=this.state,t=e.nationalSignificantNumber,r=e.carrierCode,n=e.callingCode;if(t){var a=this._getCountry();if(a||n){if(a&&a===this.defaultCountry){var o=function(e,t,r){var n=r.getCountryCodesForCallingCode(e);if(n.length>1)return ra(t,n,r.metadata)}(this.metadata.numberingPlan.callingCode(),t,this.metadata);o&&(a=o)}var i=new rv(a||n,t,this.metadata.metadata);return r&&(i.carrierCode=r),i}}}},{key:"isPossible",value:function(){var e=this.getNumber();return!!e&&e.isPossible()}},{key:"isValid",value:function(){var e=this.getNumber();return!!e&&e.isValid()}},{key:"validateLength",value:function(){var e=this.state,t=e.digits,r=e.nationalSignificantNumber;if(!t)return"NOT_A_NUMBER";if(!this.metadata.numberingPlan)return"INVALID_COUNTRY";if(!r)return"TOO_SHORT";var n=tQ(r,void 0,this.metadata);if("IS_POSSIBLE"!==n)return n}},{key:"getNationalNumber",value:function(){return this.state.nationalSignificantNumber}},{key:"getChars",value:function(){return(this.state.international?"+":"")+this.state.digits}},{key:"getTemplate",value:function(){return this.formatter.getTemplate(this.state)||this.getNonFormattedTemplate()||""}}],function(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,function(e){var t=function(e,t){if("object"!=r1(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=r1(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==r1(t)?t:t+""}(n.key),n)}}(b.prototype,$),Object.defineProperty(b,"prototype",{writable:!1}),b);function r4(e){return r3.call(this,e,tF)}function r5(e){return(r5="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}r4.prototype=Object.create(r3.prototype,{}),r4.prototype.constructor=r4;function r9(e){var t="function"==typeof Map?new Map:void 0;return(r9=function(e){if(null===e||!function(e){try{return -1!==Function.toString.call(e).indexOf("[native code]")}catch{return"function"==typeof e}}(e))return e;if("function"!=typeof e)throw TypeError("Super expression must either be null or a function");if(void 0!==t){if(t.has(e))return t.get(e);t.set(e,r)}function r(){return function(e,t,r){if(r6())return Reflect.construct.apply(null,arguments);var n=[null];n.push.apply(n,t);var a=new(e.bind.apply(e,n));return r&&r8(a,r.prototype),a}(e,arguments,r7(this).constructor)}return r.prototype=Object.create(e.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),r8(r,e)})(e)}function r6(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(r6=function(){return!!e})()}function r8(e,t){return(r8=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function r7(e){return(r7=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}var ne=function(e){function t(e){var r,n,a;if(!(this instanceof t))throw TypeError("Cannot call a class as a function");return n=t,a=[e],n=r7(n),Object.setPrototypeOf(r=function(e,t){if(t&&("object"==r5(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");var r=e;if(void 0===r)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return r}(this,r6()?Reflect.construct(n,a||[],r7(this).constructor):n.apply(this,a)),t.prototype),r.name=r.constructor.name,r}if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");return t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&r8(t,e),Object.defineProperty(t,"prototype",{writable:!1}),t}(r9(Error)),nt=function(e){return"([".concat(t6,"]{1,").concat(e,"})")};function nr(e){var t="[  \\t,]*",r="[:\\.．]?[  \\t,-]*",n="[  \\t]*";return";ext="+nt("20")+"|"+(t+"(?:e?xt(?:ensi(?:ó?|ó))?n?|ｅ?ｘｔｎ?|доб|anexo)"+r+nt("20"))+"#?|"+(t+"(?:[xｘ#＃~～]|int|ｉｎｔ)"+r+nt("9"))+"#?|"+("[- ]+"+nt("6"))+"#|"+(n+"(?:,{2}|;)"+r+nt("15"))+"#?|"+(n+"(?:,)+"+r+nt("9"))+"#?"}var nn="["+t7+"]{0,1}(?:["+t8+"]*["+t6+"]){3,}["+t8+t6+"]*",na=RegExp("^["+t7+"]{0,1}(?:["+t8+"]*["+t6+"]){1,2}$","i"),no=RegExp("^["+t6+"]{2}$|^"+(nn+"(?:"+nr())+")?$","i"),ni=RegExp("(?:"+nr()+")$","i");function nl(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function nd(e){for(var t,r="",n=function(e){var t="u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(t)return(t=t.call(e)).next.bind(t);if(Array.isArray(e)||(t=function(e){if(e){if("string"==typeof e)return nl(e,void 0);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?nl(e,void 0):void 0}}(e))){t&&(e=t);var r=0;return function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(e.split(""));!(t=n()).done;){var a=t.value;r+=function(e,t){if("+"===e){if(t)return;return"+"}return rN[e]}(a,r)||""}return r}var ns="(["+t6+"]|[\\-\\.\\(\\)]?)",nc=RegExp("^\\+"+ns+"*["+t6+"]"+ns+"*$","g"),nu=RegExp("^("+("["+t6+"]+((\\-)*[")+t6+"])*\\.)*[a-zA-Z]+((\\-)*["+t6+"])*\\.?$","g"),nf="tel:",nm=";phone-context=",ng=RegExp("["+t7+t6+"]"),np=RegExp("[^"+t6+"#]+$");function nh(e){return(nh="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function nb(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function n$(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?nb(Object(r),!0).forEach(function(t){var n,a,o;n=e,a=t,o=r[t],(a=function(e){var t=function(e,t){if("object"!=nh(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=nh(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==nh(t)?t:t+""}(a))in n?Object.defineProperty(n,a,{value:o,enumerable:!0,configurable:!0,writable:!0}):n[a]=o}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):nb(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}function nv(e){return(nv="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function ny(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),r.push.apply(r,n)}return r}function nw(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,n=Array(t);r<t;r++)n[r]=e[r];return n}function nj(){var e=function(e){var t,r,n,a,o=function(e){if(Array.isArray(e))return e}(t=Array.prototype.slice.call(e))||function(e){var t=null==e?null:"u">typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=t){var r,n,a,o,i=[],l=!0,d=!1;try{a=(t=t.call(e)).next,!1;for(;!(l=(r=a.call(t)).done)&&(i.push(r.value),4!==i.length);l=!0);}catch(e){d=!0,n=e}finally{try{if(!l&&null!=t.return&&(o=t.return(),Object(o)!==o))return}finally{if(d)throw n}}return i}}(t)||function(e){if(e){if("string"==typeof e)return nw(e,4);var t=({}).toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?nw(e,4):void 0}}(t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(),i=o[0],l=o[1],d=o[2],s=o[3];if("string"==typeof i)r=i;else throw TypeError("A text for parsing must be a string.");if(l&&"string"!=typeof l)if(tT(l))d?(n=l,a=d):a=l;else throw Error("Invalid second argument: ".concat(l));else s?(n=d,a=s):(n=void 0,a=d),l&&(n=function(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?ny(Object(r),!0).forEach(function(t){var n,a,o;n=e,a=t,o=r[t],(a=function(e){var t=function(e,t){if("object"!=nv(e)||!e)return e;var r=e[Symbol.toPrimitive];if(void 0!==r){var n=r.call(e,t||"default");if("object"!=nv(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==nv(t)?t:t+""}(a))in n?Object.defineProperty(n,a,{value:o,enumerable:!0,configurable:!0,writable:!0}):n[a]=o}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):ny(Object(r)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))})}return e}({defaultCountry:l},n));return{text:r,options:n,metadata:a}}(arguments),t=e.text,r=e.options,n=e.metadata;return function(e,t,r){t=t||{};var n,a,o,i,l=new tz(r);if(t.defaultCountry&&!l.hasCountry(t.defaultCountry)){if(t.v2)throw new ne("INVALID_COUNTRY");throw Error("Unknown country: ".concat(t.defaultCountry))}var d=function(e,t,r){var n=function(e,t){var r=t.extractFormattedPhoneNumber,n=function(e){var t=e.indexOf(nm);if(t<0)return null;var r=t+nm.length;if(r>=e.length)return"";var n=e.indexOf(";",r);return n>=0?e.substring(r,n):e.substring(r)}(e);if(!(null===n||0!==n.length&&(nc.test(n)||nu.test(n))))throw new ne("NOT_A_NUMBER");if(null===n)a=r(e)||"";else{a="","+"===n.charAt(0)&&(a+=n);var a,o,i=e.indexOf(nf);o=i>=0?i+nf.length:0;var l=e.indexOf(nm);a+=e.substring(o,l)}var d=a.indexOf(";isub=");if(d>0&&(a=a.substring(0,d)),""!==a)return a}(e,{extractFormattedPhoneNumber:function(e){if(e){if(e.length>250){if(t)throw new ne("TOO_LONG");return}if(!1===r)return e;var n=e.search(ng);return n<0?void 0:e.slice(n).replace(np,"")}}});if(!n)return{};if(!(n.length>=2&&no.test(n)))return na.test(n)?{error:"TOO_SHORT"}:{};var a=function(e){var t=e.search(ni);if(t<0)return{};for(var r=e.slice(0,t),n=e.match(ni),a=1;a<n.length;){if(n[a])return{number:r,ext:n[a]};a++}}(n);return a.ext?a:{number:n}}(e,t.v2,t.extract),s=d.number,c=d.ext,u=d.error;if(!s){if(t.v2){if("TOO_SHORT"===u)throw new ne("TOO_SHORT");throw new ne("NOT_A_NUMBER")}return{}}var f=function(e,t,r,n){var a,o=rd(nd(e),void 0,t,r,n.metadata),i=o.countryCallingCodeSource,l=o.countryCallingCode,d=o.number;if(l)n.selectNumberingPlan(l);else{if(!d||!t&&!r)return{};t?(a=t,n.selectNumberingPlan(t),l=n.numberingPlan.callingCode()):(n.selectNumberingPlan(r),l=r)}if(!d)return{countryCallingCodeSource:i,countryCallingCode:l};var s=ri(nd(d),void 0,n),c=s.nationalNumber,u=s.carrierCode,f=ro(l,{nationalNumber:c,metadata:n});return f&&(a=f,"001"===f||n.selectNumberingPlan(a)),{country:a,countryCallingCode:l,countryCallingCodeSource:i,nationalNumber:c,carrierCode:u}}(s,t.defaultCountry,t.defaultCallingCode,l),m=f.country,g=f.nationalNumber,p=f.countryCallingCode,h=f.countryCallingCodeSource,b=f.carrierCode;if(!l.hasSelectedNumberingPlan()){if(t.v2)throw new ne("INVALID_COUNTRY");return{}}if(!g||g.length<2){if(t.v2)throw new ne("TOO_SHORT");return{}}if(g.length>17){if(t.v2)throw new ne("TOO_LONG");return{}}if(t.v2){var $=new rv(p,g,l.metadata);return m&&($.country=m),b&&($.carrierCode=b),c&&($.ext=c),$.__countryCallingCodeSource=h,$}var v=(t.extended?!!l.hasSelectedNumberingPlan():!!m)&&t1(g,l.nationalNumberPattern());return t.extended?{country:m,countryCallingCode:p,carrierCode:b,valid:v,possible:!!v||!!(!0===t.extended&&l.possibleLengths()&&t0(g,l)),phone:g,ext:c}:v?(n=m,a=g,o=c,i={country:n,phone:a},o&&(i.ext=o),i):{}}(t,n$(n$({},r),{},{v2:!0}),n)}function nx(){return function(e,t){var r=Array.prototype.slice.call(t);return r.push(tF),e.apply(this,r)}(nj,arguments)}var n_=r(241744);let nk=/\D/g,nC={AU:"Australia",CA:"Canada",FI:"Finland",GB:"United Kingdom",GP:"Guadeloupe",IT:"Italy",KZ:"Kazakhstan",MA:"Morocco",NO:"Norway",RE:"Réunion",RU:"Russia",US:"United States",YT:"Mayotte"},nS=Object.freeze([{code:"+1",name:"United States",flag:"🇺🇸"},{code:"+93",name:"Afghanistan",flag:"🇦🇫"},{code:"+355",name:"Albania",flag:"🇦🇱"},{code:"+213",name:"Algeria",flag:"🇩🇿"},{code:"+1684",name:"American Samoa",flag:"🇦🇸"},{code:"+376",name:"Andorra",flag:"🇦🇩"},{code:"+244",name:"Angola",flag:"🇦🇴"},{code:"+1264",name:"Anguilla",flag:"🇦🇮"},{code:"+672",name:"Antarctica",flag:"🇦🇶"},{code:"+1268",name:"Antigua and Barbuda",flag:"🇦🇬"},{code:"+54",name:"Argentina",flag:"🇦🇷"},{code:"+374",name:"Armenia",flag:"🇦🇲"},{code:"+297",name:"Aruba",flag:"🇦🇼"},{code:"+61",name:"Australia",flag:"🇦🇺"},{code:"+43",name:"Austria",flag:"🇦🇹"},{code:"+994",name:"Azerbaijan",flag:"🇦🇿"},{code:"+1242",name:"Bahamas",flag:"🇧🇸"},{code:"+973",name:"Bahrain",flag:"🇧🇭"},{code:"+880",name:"Bangladesh",flag:"🇧🇩"},{code:"+1246",name:"Barbados",flag:"🇧🇧"},{code:"+375",name:"Belarus",flag:"🇧🇾"},{code:"+32",name:"Belgium",flag:"🇧🇪"},{code:"+501",name:"Belize",flag:"🇧🇿"},{code:"+229",name:"Benin",flag:"🇧🇯"},{code:"+1441",name:"Bermuda",flag:"🇧🇲"},{code:"+975",name:"Bhutan",flag:"🇧🇹"},{code:"+591",name:"Bolivia",flag:"🇧🇴"},{code:"+387",name:"Bosnia and Herzegovina",flag:"🇧🇦"},{code:"+267",name:"Botswana",flag:"🇧🇼"},{code:"+55",name:"Brazil",flag:"🇧🇷"},{code:"+673",name:"Brunei",flag:"🇧🇳"},{code:"+359",name:"Bulgaria",flag:"🇧🇬"},{code:"+226",name:"Burkina Faso",flag:"🇧🇫"},{code:"+257",name:"Burundi",flag:"🇧🇮"},{code:"+855",name:"Cambodia",flag:"🇰🇭"},{code:"+237",name:"Cameroon",flag:"🇨🇲"},{code:"+1",name:"Canada",flag:"🇨🇦"},{code:"+238",name:"Cape Verde",flag:"🇨🇻"},{code:"+1345",name:"Cayman Islands",flag:"🇰🇾"},{code:"+236",name:"Central African Republic",flag:"🇨🇫"},{code:"+235",name:"Chad",flag:"🇹🇩"},{code:"+56",name:"Chile",flag:"🇨🇱"},{code:"+86",name:"China",flag:"🇨🇳"},{code:"+57",name:"Colombia",flag:"🇨🇴"},{code:"+269",name:"Comoros",flag:"🇰🇲"},{code:"+242",name:"Congo",flag:"🇨🇬"},{code:"+682",name:"Cook Islands",flag:"🇨🇰"},{code:"+506",name:"Costa Rica",flag:"🇨🇷"},{code:"+385",name:"Croatia",flag:"🇭🇷"},{code:"+53",name:"Cuba",flag:"🇨🇺"},{code:"+357",name:"Cyprus",flag:"🇨🇾"},{code:"+420",name:"Czech Republic",flag:"🇨🇿"},{code:"+45",name:"Denmark",flag:"🇩🇰"},{code:"+253",name:"Djibouti",flag:"🇩🇯"},{code:"+1767",name:"Dominica",flag:"🇩🇲"},{code:"+1809",name:"Dominican Republic",flag:"🇩🇴"},{code:"+593",name:"Ecuador",flag:"🇪🇨"},{code:"+20",name:"Egypt",flag:"🇪🇬"},{code:"+503",name:"El Salvador",flag:"🇸🇻"},{code:"+240",name:"Equatorial Guinea",flag:"🇬🇶"},{code:"+291",name:"Eritrea",flag:"🇪🇷"},{code:"+372",name:"Estonia",flag:"🇪🇪"},{code:"+251",name:"Ethiopia",flag:"🇪🇹"},{code:"+500",name:"Falkland Islands",flag:"🇫🇰"},{code:"+298",name:"Faroe Islands",flag:"🇫🇴"},{code:"+679",name:"Fiji",flag:"🇫🇯"},{code:"+358",name:"Finland",flag:"🇫🇮"},{code:"+33",name:"France",flag:"🇫🇷"},{code:"+594",name:"French Guiana",flag:"🇬🇫"},{code:"+689",name:"French Polynesia",flag:"🇵🇫"},{code:"+241",name:"Gabon",flag:"🇬🇦"},{code:"+220",name:"Gambia",flag:"🇬🇲"},{code:"+995",name:"Georgia",flag:"🇬🇪"},{code:"+49",name:"Germany",flag:"🇩🇪"},{code:"+233",name:"Ghana",flag:"🇬🇭"},{code:"+350",name:"Gibraltar",flag:"🇬🇮"},{code:"+30",name:"Greece",flag:"🇬🇷"},{code:"+299",name:"Greenland",flag:"🇬🇱"},{code:"+1473",name:"Grenada",flag:"🇬🇩"},{code:"+590",name:"Guadeloupe",flag:"🇬🇵"},{code:"+1671",name:"Guam",flag:"🇬🇺"},{code:"+502",name:"Guatemala",flag:"🇬🇹"},{code:"+224",name:"Guinea",flag:"🇬🇳"},{code:"+245",name:"Guinea-Bissau",flag:"🇬🇼"},{code:"+592",name:"Guyana",flag:"🇬🇾"},{code:"+509",name:"Haiti",flag:"🇭🇹"},{code:"+504",name:"Honduras",flag:"🇭🇳"},{code:"+852",name:"Hong Kong",flag:"🇭🇰"},{code:"+36",name:"Hungary",flag:"🇭🇺"},{code:"+354",name:"Iceland",flag:"🇮🇸"},{code:"+91",name:"India",flag:"🇮🇳"},{code:"+62",name:"Indonesia",flag:"🇮🇩"},{code:"+98",name:"Iran",flag:"🇮🇷"},{code:"+964",name:"Iraq",flag:"🇮🇶"},{code:"+353",name:"Ireland",flag:"🇮🇪"},{code:"+972",name:"Israel",flag:"🇮🇱"},{code:"+39",name:"Italy",flag:"🇮🇹"},{code:"+1876",name:"Jamaica",flag:"🇯🇲"},{code:"+81",name:"Japan",flag:"🇯🇵"},{code:"+962",name:"Jordan",flag:"🇯🇴"},{code:"+7",name:"Kazakhstan",flag:"🇰🇿"},{code:"+254",name:"Kenya",flag:"🇰🇪"},{code:"+686",name:"Kiribati",flag:"🇰🇮"},{code:"+383",name:"Kosovo",flag:"🇽🇰"},{code:"+965",name:"Kuwait",flag:"🇰🇼"},{code:"+996",name:"Kyrgyzstan",flag:"🇰🇬"},{code:"+856",name:"Laos",flag:"🇱🇦"},{code:"+371",name:"Latvia",flag:"🇱🇻"},{code:"+961",name:"Lebanon",flag:"🇱🇧"},{code:"+266",name:"Lesotho",flag:"🇱🇸"},{code:"+231",name:"Liberia",flag:"🇱🇷"},{code:"+218",name:"Libya",flag:"🇱🇾"},{code:"+423",name:"Liechtenstein",flag:"🇱🇮"},{code:"+370",name:"Lithuania",flag:"🇱🇹"},{code:"+352",name:"Luxembourg",flag:"🇱🇺"},{code:"+853",name:"Macau",flag:"🇲🇴"},{code:"+389",name:"Macedonia",flag:"🇲🇰"},{code:"+261",name:"Madagascar",flag:"🇲🇬"},{code:"+265",name:"Malawi",flag:"🇲🇼"},{code:"+60",name:"Malaysia",flag:"🇲🇾"},{code:"+960",name:"Maldives",flag:"🇲🇻"},{code:"+223",name:"Mali",flag:"🇲🇱"},{code:"+356",name:"Malta",flag:"🇲🇹"},{code:"+692",name:"Marshall Islands",flag:"🇲🇭"},{code:"+596",name:"Martinique",flag:"🇲🇶"},{code:"+222",name:"Mauritania",flag:"🇲🇷"},{code:"+230",name:"Mauritius",flag:"🇲🇺"},{code:"+262",name:"Mayotte",flag:"🇾🇹"},{code:"+52",name:"Mexico",flag:"🇲🇽"},{code:"+691",name:"Micronesia",flag:"🇫🇲"},{code:"+373",name:"Moldova",flag:"🇲🇩"},{code:"+377",name:"Monaco",flag:"🇲🇨"},{code:"+976",name:"Mongolia",flag:"🇲🇳"},{code:"+382",name:"Montenegro",flag:"🇲🇪"},{code:"+1664",name:"Montserrat",flag:"🇲🇸"},{code:"+212",name:"Morocco",flag:"🇲🇦"},{code:"+258",name:"Mozambique",flag:"🇲🇿"},{code:"+95",name:"Myanmar",flag:"🇲🇲"},{code:"+264",name:"Namibia",flag:"🇳🇦"},{code:"+674",name:"Nauru",flag:"🇳🇷"},{code:"+977",name:"Nepal",flag:"🇳🇵"},{code:"+31",name:"Netherlands",flag:"🇳🇱"},{code:"+687",name:"New Caledonia",flag:"🇳🇨"},{code:"+64",name:"New Zealand",flag:"🇳🇿"},{code:"+505",name:"Nicaragua",flag:"🇳🇮"},{code:"+227",name:"Niger",flag:"🇳🇪"},{code:"+234",name:"Nigeria",flag:"🇳🇬"},{code:"+683",name:"Niue",flag:"🇳🇺"},{code:"+850",name:"North Korea",flag:"🇰🇵"},{code:"+47",name:"Norway",flag:"🇳🇴"},{code:"+968",name:"Oman",flag:"🇴🇲"},{code:"+92",name:"Pakistan",flag:"🇵🇰"},{code:"+680",name:"Palau",flag:"🇵🇼"},{code:"+970",name:"Palestine",flag:"🇵🇸"},{code:"+507",name:"Panama",flag:"🇵🇦"},{code:"+675",name:"Papua New Guinea",flag:"🇵🇬"},{code:"+595",name:"Paraguay",flag:"🇵🇾"},{code:"+51",name:"Peru",flag:"🇵🇪"},{code:"+63",name:"Philippines",flag:"🇵🇭"},{code:"+48",name:"Poland",flag:"🇵🇱"},{code:"+351",name:"Portugal",flag:"🇵🇹"},{code:"+1787",name:"Puerto Rico",flag:"🇵🇷"},{code:"+974",name:"Qatar",flag:"🇶🇦"},{code:"+262",name:"Réunion",flag:"🇷🇪"},{code:"+40",name:"Romania",flag:"🇷🇴"},{code:"+7",name:"Russia",flag:"🇷🇺"},{code:"+250",name:"Rwanda",flag:"🇷🇼"},{code:"+1869",name:"Saint Kitts and Nevis",flag:"🇰🇳"},{code:"+1758",name:"Saint Lucia",flag:"🇱🇨"},{code:"+508",name:"Saint Pierre and Miquelon",flag:"🇵🇲"},{code:"+1784",name:"Saint Vincent and the Grenadines",flag:"🇻🇨"},{code:"+685",name:"Samoa",flag:"🇼🇸"},{code:"+378",name:"San Marino",flag:"🇸🇲"},{code:"+239",name:"São Tomé and Príncipe",flag:"🇸🇹"},{code:"+966",name:"Saudi Arabia",flag:"🇸🇦"},{code:"+221",name:"Senegal",flag:"🇸🇳"},{code:"+381",name:"Serbia",flag:"🇷🇸"},{code:"+248",name:"Seychelles",flag:"🇸🇨"},{code:"+232",name:"Sierra Leone",flag:"🇸🇱"},{code:"+65",name:"Singapore",flag:"🇸🇬"},{code:"+421",name:"Slovakia",flag:"🇸🇰"},{code:"+386",name:"Slovenia",flag:"🇸🇮"},{code:"+677",name:"Solomon Islands",flag:"🇸🇧"},{code:"+252",name:"Somalia",flag:"🇸🇴"},{code:"+27",name:"South Africa",flag:"🇿🇦"},{code:"+82",name:"South Korea",flag:"🇰🇷"},{code:"+211",name:"South Sudan",flag:"🇸🇸"},{code:"+34",name:"Spain",flag:"🇪🇸"},{code:"+94",name:"Sri Lanka",flag:"🇱🇰"},{code:"+249",name:"Sudan",flag:"🇸🇩"},{code:"+597",name:"Suriname",flag:"🇸🇷"},{code:"+268",name:"Swaziland",flag:"🇸🇿"},{code:"+46",name:"Sweden",flag:"🇸🇪"},{code:"+41",name:"Switzerland",flag:"🇨🇭"},{code:"+963",name:"Syria",flag:"🇸🇾"},{code:"+886",name:"Taiwan",flag:"🇹🇼"},{code:"+992",name:"Tajikistan",flag:"🇹🇯"},{code:"+255",name:"Tanzania",flag:"🇹🇿"},{code:"+66",name:"Thailand",flag:"🇹🇭"},{code:"+228",name:"Togo",flag:"🇹🇬"},{code:"+690",name:"Tokelau",flag:"🇹🇰"},{code:"+676",name:"Tonga",flag:"🇹🇴"},{code:"+1868",name:"Trinidad and Tobago",flag:"🇹🇹"},{code:"+216",name:"Tunisia",flag:"🇹🇳"},{code:"+90",name:"Turkey",flag:"🇹🇷"},{code:"+993",name:"Turkmenistan",flag:"🇹🇲"},{code:"+1649",name:"Turks and Caicos Islands",flag:"🇹🇨"},{code:"+688",name:"Tuvalu",flag:"🇹🇻"},{code:"+256",name:"Uganda",flag:"🇺🇬"},{code:"+380",name:"Ukraine",flag:"🇺🇦"},{code:"+971",name:"United Arab Emirates",flag:"🇦🇪"},{code:"+44",name:"United Kingdom",flag:"🇬🇧"},{code:"+598",name:"Uruguay",flag:"🇺🇾"},{code:"+998",name:"Uzbekistan",flag:"🇺🇿"},{code:"+678",name:"Vanuatu",flag:"🇻🇺"},{code:"+379",name:"Vatican City",flag:"🇻🇦"},{code:"+58",name:"Venezuela",flag:"🇻🇪"},{code:"+84",name:"Vietnam",flag:"🇻🇳"},{code:"+1340",name:"Virgin Islands (US)",flag:"🇻🇮"},{code:"+681",name:"Wallis and Futuna",flag:"🇼🇫"},{code:"+967",name:"Yemen",flag:"🇾🇪"},{code:"+260",name:"Zambia",flag:"🇿🇲"},{code:"+263",name:"Zimbabwe",flag:"🇿🇼"}]);function nN(e,t){let r=e.trim();if(!r)return"";let n=r.replace(/\D/g,""),a=r.startsWith("+");if(!n)return a?"+":"";let o=new r4().input(a?`+${n}`:`${t}${n}`);return a?o.startsWith("+")?o:`+${o}`:o.startsWith(t)?o.slice(t.length).trimStart():o}let nU=(e,t,r)=>{let n=e.trim(),a=n.replace(/\D/g,"");if(r&&""===a)return"valueMissing";if(""!==a)try{let e=n.startsWith("+")?`+${a}`:`${t}${a}`,r=nx(e);if(!r||!r.isValid())return"badInput"}catch{return"badInput"}};function nE({code:e}){return(0,v.jsx)(j.span,{className:"jf-phone-country-code",children:(0,v.jsx)(j.span,{dir:"ltr",children:e})})}let nA=null;async function nF(e){if(!nA){let{dispatchSignals:e}=await r.e(15146).then(r.bind(r,604592));nA=e}return nA(e)}function nM(e){let t=e.url("src")??"",r=e.form("form"),n=e.strList("onlyFields"),a="";if(r){let e=r[1],t=[];for(let[r,a]of e)(0===n.length||n.includes(r))&&t.push([r,a]);a=JSON.stringify(t.slice().toSorted(([e],[t])=>e.localeCompare(t)))}return{src:t,fieldsJson:a,cacheKey:`${t}\0${a}`}}var nI=r(89275);let nT="49625052041-kgt0hghf445lmcmhijv46b715m2mpbct.apps.googleusercontent.com";function nP(e,t,r){let[n,a]=(0,y.useState)(null);return(0,y.useLayoutEffect)(()=>{a(function(e){if(!e)return null;let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let e=t.nextNode();e;e=t.nextNode()){let t=e.textContent?.trim();if(t)return t}return null}(e.current))},[e]),t.str("label")??n??function(e){switch(e){case"signin_with":return"Sign in with Google";case"signup_with":return"Sign up with Google";default:return"Continue with Google"}}(r)}function nR({hitRef:e,chromeRef:t,label:r,mods:n,style:a,children:o}){return(0,v.jsxs)(j.div,{className:"jf-gsi-shell relative w-full",style:a,children:[(0,v.jsxs)(j.div,{"aria-hidden":!0,className:`jf-gsi-face pointer-events-none relative flex h-10 items-center justify-center overflow-hidden rounded-full border ${n}`,children:[(0,v.jsxs)(j.span,{className:"flex items-center justify-center gap-2 font-medium",children:[(0,v.jsx)(nI.A,{"aria-hidden":!0}),r]}),(0,v.jsx)(j.div,{ref:t,className:"hidden",children:o})]}),(0,v.jsx)(j.div,{ref:e,className:"jf-gsi-hit absolute z-10 opacity-0"})]})}let nD=new Map,nO=e=>{if(nD.has(e))return nD.get(e);let t=new Promise((t,r)=>{if(document.querySelector(`script[src="${e}"]`))return void t();let n=document.createElement("script");n.src=e,n.async=!0,n.defer=!0;let a=eT();a&&(n.nonce=a),n.onload=()=>t(),n.onerror=()=>r(Error(`Failed to load ${e}`)),document.head.appendChild(n)});return nD.set(e,t),t},nB=e=>JSON.stringify(e??{}),nL={0:{create:({viewRef:e,onResponse:t,onError:r,locale:n,text:a})=>{let o=!1,i=!1;return{setup:()=>{let l,d=!1,s=()=>{if(!d){let r;if(!window.google?.accounts?.id){l=window.setTimeout(s,100);return}window.google&&!window.google.isInitialized&&(window.google.accounts.id.initialize({client_id:nT,callback:t}),window.google.isInitialized=!0),o=!0,(r=e?.current)&&o&&!i&&!(r.childElementCount>0)&&window.google?.accounts.id.renderButton(r,{theme:"outline",size:"large",shape:"pill",locale:n??"en",logo_alignment:"center",text:a??"continue_with",type:"standard"})}},c=()=>{try{s()}catch(e){r(e)}};return window.google?.accounts?.id?c():nO("https://accounts.google.com/gsi/client").then(c).catch(r),()=>{d=!0,o=!1,i=!0,void 0!==l&&window.clearTimeout(l)}},mapResponse:nB}},defaultConfig:{locale:"en",text:"continue_with"}},1:{create:({onResponse:e,onError:t,scope:r,redirectURI:n})=>({setup:()=>{let e,a=!1,o=()=>{if(!a){if(!window.AppleID?.auth){e=window.setTimeout(o,100);return}window.AppleID&&!window.AppleID.isInitialized&&(window.AppleID.auth.init({clientId:eP,scope:r??"name email",redirectURI:n??window.location.origin,usePopup:!0}),window.AppleID.isInitialized=!0)}},i=()=>{try{o()}catch(e){t(e)}};return window.AppleID?.auth?i():nO("https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js").then(i).catch(t),()=>{a=!0,void 0!==e&&window.clearTimeout(e)}},start:async()=>{try{if(!window.AppleID?.auth)throw Error("Apple Sign-In not ready");let t=await window.AppleID.auth.signIn();e(t)}catch(e){t(e)}},mapResponse:nB}),defaultConfig:{scope:"name email"}}},nz={0:"center",1:"top",2:"baseline",3:"bottom"},nX={0:"start",1:"middle",2:"end"},nK=(0,y.createContext)({vAlign:"center"}),nG=(0,y.createContext)({frozenCols:null});function nW({runtime:e,feedSrc:t,onBottomCursor:r,onLoadComplete:n}){let[a,o]=(0,y.useState)(!0),[i,l]=(0,y.useState)(null),[d,s]=(0,y.useState)(null),c=(0,y.useRef)({});return((0,y.useEffect)(()=>{if(c.current[t])return;c.current[t]=!0;let a=ei(e);!async function(){o(!0);let i=a.session(),d=await e.net.httpGet(t);if(d?.data&&i.onChunk(new Uint8Array(d.data)),!a.root.value){l(Error("DOM not available")),o(!1),n();return}s(a.root.value),a.root.value&&r(H(a.root.value).str("cursor:bottom")||""),o(!1),n()}()},[t,r,n,e]),a)?(0,v.jsx)(e2,{size:20}):i?(0,v.jsx)(j.p,{style:{color:"red"},children:i.message}):(0,v.jsx)(j.div,{className:"contents",children:!d||a||i?null:eM(d)})}var nY=r(749153),nH=r(373416);function nq(e,t){return(0,v.jsx)(j.div,{children:(0,v.jsx)(aQ,{el:e})},e.id||`list-item-${t}`)}let nV=new Map,nJ=new Map,nZ=(0,y.memo)(function({el:e}){return(0,v.jsx)(j.div,{className:"content-visibility-auto",children:(0,v.jsx)(aQ,{el:e})})}),nQ=(e,t)=>(0,v.jsx)(nZ,{el:e},e.id??t);function n0({el:e,p:t,mods:r}){let n=t.element("header"),a=t.element("footer"),o=t.enum("headerBehavior"),i=t.action("on:appear");return(0,y.useEffect)(()=>{i&&i()},[]),(0,v.jsxs)(j.div,{className:`w-full ${r}`,children:[n&&(0===o?(0,v.jsx)(j.div,{className:"sticky top-0 z-10",children:(0,v.jsx)(aQ,{el:n})}):(0,v.jsx)(aQ,{el:n})),eM(e),a&&(0,v.jsx)(aQ,{el:a})]})}let n1=new Map,n2=e=>e?.type===S("ActionResponder");function n3({url:e,placeholder:t,refreshIntervalSeconds:r=0}){var n;let a=ec(),[o,i]=(0,y.useState)(!0),[l,d]=(0,y.useState)(null),[s,c]=(0,y.useState)(null),[u]=(0,y.useState)(e),[f,m]=(0,y.useState)(!1),g=a?.Runtime??null,p=(0,y.useMemo)(()=>g?ei(g):null,[g]),[h,b]=(0,y.useState)(e);e!==h&&(b(e),i(!0),d(null));let $=e1(e),w=g?g.preview.for(h):void 0,x=async(e,t=!1)=>{if(p&&g)try{let r=p.session(),n=n1.get(e);if(n&&!t){let t=function(e){let t=atob(e),r=new Uint8Array(t.length);for(let e=0;e<t.length;e++)r[e]=t.charCodeAt(e);return r.buffer}(n);r.onChunk(new Uint8Array(t)),$.current===e&&(n2(p.root.value)||c(p.root.value),i(!1))}if(e.includes("#")&&w){$.current===e&&(m(!0),i(!1));return}let a=await g.net.httpGet(e),o=a.data,l=null!=o&&o.byteLength>0;if(l&&$.current===e){if(r.onChunk(new Uint8Array(o)),n2(p.root.value))m(!0);else n1.set(e,btoa(Array.from(new Uint8Array(o)).map(e=>String.fromCharCode(e)).join(""))),c(p.root.value),m(!1);i(!1)}else if(!l&&$.current===e&&!n){i(!1);let t=Error("jetfuel DomRenderer empty response");a.reported||g.reportError?.(t,{source:"domRenderer",path:e.split(/[?#]/)[0],unexpectedUserFacing:!0,reason:"empty_response"}),d(t)}}catch(t){if($.current!==e)return;i(!1),g.reportError?.(t,{source:"domRenderer",path:e.split(/[?#]/)[0]}),d(t instanceof Error?t:Error(String(t)))}};if((0,y.useEffect)(()=>{if(!e||!g)return;let t=!1;if(Promise.resolve().then(()=>{t||x(e,!1)}),r>0){let n=setInterval(()=>{x(e,!0)},1e3*r);return()=>{t=!0,clearInterval(n)}}return()=>{t=!0}},[e,r]),!a||!g)return(0,v.jsx)("div",{children:"Runtime not available"});if(f&&w)return(0,v.jsx)(aQ,{el:w});if(o)return w?(0,v.jsx)(aQ,{el:w}):t&&h===u?t:(0,v.jsx)("div",{className:"flex h-full w-full items-center justify-center p-4",children:(0,v.jsx)(e2,{size:20})});return l?(0,v.jsxs)(j.div,{className:"bg-background flex flex-col items-center",children:[(0,v.jsx)(j.p,{className:"text-text p-4 text-center",children:(n=l)instanceof Error&&n.message.startsWith("ApiError:")&&n.message.includes("404")?"Page not found":"Something went wrong"}),(0,v.jsx)(j.a,{href:"/",className:"light:bg-black light:text-white dim:bg-white dim:text-black rounded-full px-4 py-2 text-center dark:bg-white dark:text-black",children:"Home"})]}):s?(0,v.jsx)(aQ,{el:s}):(0,v.jsx)(j.div,{})}let n4={0:"up",1:"down"};function n5(e,t){return(0,v.jsx)(j.div,{className:"pointer-events-none relative col-start-1 row-start-1 h-full w-full",children:(0,v.jsx)(aQ,{el:e})},t)}let n9="twitter://jf/",n6="https://x.com",n8="https://twitter.com";function n7(e){return e.startsWith(n9)||e.startsWith(n8)||e.startsWith(n6)}function ae(e){if(e.startsWith(n9)){let t=e.slice(10);return`/i/${t}`}if(e.startsWith(n8))return e.slice(n8.length);if(e.startsWith(n6)){let t=e.slice(n6.length);return t.startsWith("/")?t:`/${t}`}return e}function at({showModal:e,setShowModal:t,children:r,fullScreen:n,disableAnimation:a}){let o=(0,y.useRef)(null),i=ec().Runtime,[l,d]=(0,y.useState)(!1),[s,c]=(0,y.useState)(e);e!==s&&(c(e),e?d(!1):a||d(!0)),(0,y.useLayoutEffect)(()=>{let r=o.current;if(r){if(e&&!r.open){i.addCover(()=>t(!1)),r.showModal();return}if(!e&&r.open){if(a){r.close(),i.removeCover();return}let e=setTimeout(()=>{r.close(),i.removeCover(),d(!1)},150);return()=>clearTimeout(e)}}},[e,a,i.addCover,i.removeCover,t]),(0,y.useEffect)(()=>{let e=o.current;return()=>{e?.open&&(e.close(),i.removeCover())}},[i]);let u=l?"closed":e?"open":void 0;return(0,v.jsx)(j.dialog,{ref:o,"data-state":u,"data-jf-modal":a?void 0:"content",onClose:()=>{l||t(!1)},onClick:e=>{e.target===o.current&&(e.stopPropagation(),t(!1))},className:` ${e||l?"flex flex-col items-center justify-center":"hidden"} lg:min-w-none fixed m-auto h-screen w-screen rounded-[0.2em] border-none p-0 ${n?"max-h-screen max-w-screen":""} z-1 bg-transparent backdrop:bg-[rgba(180,180,182,0.5)] md:max-w-[600px] lg:focus:outline-none dark:backdrop:bg-[rgba(255,255,255,0.08)]`,children:(0,v.jsx)(j.div,{onClick:e=>e.stopPropagation(),className:"contents h-full w-full flex-col items-center p-4 text-center",children:r})})}let ar=(e,t)=>{let r=e.getBoundingClientRect();(r.left+r.right)/2<window.innerWidth/2?(t.style.left="0px",t.style.right=""):(t.style.left="",t.style.right="0px"),r.bottom+t.offsetHeight<document.documentElement.scrollHeight?(t.style.top=`${e.offsetHeight}px`,t.style.bottom=""):(t.style.top="",t.style.bottom=`${e.offsetHeight}px`)};function an(e,t,r){return Math.max(Math.min(e,Number.isNaN(r)?0:r),Number.isNaN(t)?0:t)}function aa(e){(0,y.useEffect)(e,[])}let ao=(0,y.createContext)({navigateStory:()=>{},navigateElement:()=>{},storyPagerState:{stories:[],activeStory:0},initializeStories:()=>{},initializeStoryElements:()=>{},onClose:()=>{},horizontalDragFraction:0,setHorizontalDragFraction:()=>{},navigateStoryWithTransition:()=>{}}),ai=({children:e,onClose:t})=>{let[r,n]=(0,y.useState)({stories:[],activeStory:0}),[a,o]=(0,y.useState)(0),i=(0,y.useCallback)(()=>{t?.()},[t]),l=(0,y.useCallback)((e,t)=>{let r=[];for(let n=0;n<e;n++)r.push({index:n,elements:[],activeElement:t??0});n(e=>({...e,stories:r}))},[]),d=(0,y.useCallback)((e,t)=>{n(r=>{let n=r.stories[t];if(!n)throw Error(`Story did not exist with id: ${t}`);let a=[];for(let t=0;t<e;t++)a.push({index:t});let o={...n,elements:a},i=[...r.stories];return i[t]=o,{...r,stories:i}})},[]),s=(0,y.useCallback)(e=>{n(t=>({...t,activeStory:an(t.activeStory+e,0,t.stories.length-1)}))},[]),c=(0,y.useCallback)(e=>{n(t=>{let r=[...t.stories],n=t.activeStory,a=r[n];if(!a)return t;let o=a.activeElement+e,i=a.elements.length-1;if(o>i)return s(1),t;if(o<0)return s(-1),t;let l=an(o,0,i);return r[n]={...a,activeElement:l},{...t,stories:r}})},[s]),u=(0,y.useCallback)(e=>{let t=r.activeStory+e;t<0||t>r.stories.length-1||(o(-1*e),setTimeout(()=>{s(e),o(.001)},140))},[s,r.activeStory,r.stories.length]);return(0,v.jsx)(ao.Provider,{value:{navigateStory:s,navigateElement:c,storyPagerState:r,initializeStories:l,initializeStoryElements:d,onClose:i,horizontalDragFraction:a,setHorizontalDragFraction:o,navigateStoryWithTransition:u},children:e})};function al(){let e=(0,y.useContext)(ao);if(void 0===e)throw Error("useStoryPagerContext was used outside of its provider StoryPagerContextProvider");return e}let ad=({isActive:e,isComplete:t})=>{let{currentTimeMs:r,durationMs:n}=a9(),a=0;t?a=100:e&&(a=100*Math.max(0,Math.min(1,(r||0)/(n||1))));let o={width:`${a}%`};return(0,v.jsx)(j.div,{className:"rounded-md h-1 grow bg-gray-500 overflow-hidden",children:(0,v.jsx)(j.div,{className:"h-1 bg-white w-0",style:o})})};var as=r(632181),ac=r(32677);let au=768,af=1024,am=1280,ag=({icon:e,onClick:t,onPointerDown:r,className:n="",...a})=>(0,v.jsx)(j.button,{className:n,onClick:e=>{e.stopPropagation(),t(e)},onPointerDown:e=>{e.stopPropagation(),r(e.nativeEvent)},onPointerMove:e=>{e.stopPropagation()},onPointerUp:e=>{e.stopPropagation()},type:"button",...a,children:e}),ap=({children:e,initialIndex:t})=>{let{horizontalDragFraction:r,initializeStories:n,navigateElement:a,navigateStoryWithTransition:o,setHorizontalDragFraction:i,storyPagerState:l}=al(),d="ontouchstart"in window||navigator.maxTouchPoints>0,s=(0,y.useRef)(null),c=l.stories?.[l.activeStory],[u,f]=(0,y.useState)(0),[m,g]=(0,y.useState)(!1),[p,h,b]=(e=>{let[t,r]=(0,y.useState)("u"<typeof window?0:window.innerWidth);return(0,y.useEffect)(()=>{let e=()=>r(window.innerWidth);return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]),(0,y.useMemo)(()=>e({windowWidth:t}),[t,e])})(({windowWidth:e})=>[e>au,e>af,e>am]);(0,y.useLayoutEffect)(()=>{let e=s.current;if(!e)return;function t(){let e=s.current?.getBoundingClientRect().width;null!=e&&f(t=>t===e?t:e)}t();let r=new ResizeObserver(t);return r.observe(e),()=>{r.disconnect()}},[p,h,b]);let $=!p,w=(90*r).toFixed(1),x=(100*r).toFixed(1),_=0===r||1===r||-1===r?"transform 140ms ease-in":"none",k=(0,y.useMemo)(()=>({transition:_,transform:`translateZ(-${u/2}px) rotate3d(0,1,0,${w}deg)`}),[w,_,u]),C=(0,y.useMemo)(()=>({transition:_,transform:`translateX(${x}%)`}),[_,x]),S=(0,y.useMemo)(()=>$?{transform:`translateZ(${u/2}px)`}:{transform:"translateX(0%)"},[$,u]),N=(0,y.useMemo)(()=>$?{transform:`rotate3d(0,1,0,-90deg) translateZ(${u/2}px)`}:{transform:"translateX(-100%)"},[$,u]),U=(0,y.useMemo)(()=>$?{transform:`rotate3d(0,1,0,90deg) translateZ(${u/2}px)`}:{transform:"translateX(100%)"},[$,u]),E=(0,y.useCallback)(e=>{let t=0===l.activeStory?.1:1;i(an(e,l.activeStory===l.stories.length-1?-.1:-1,t))},[i,l.activeStory,l.stories.length]),A=(0,y.useCallback)(e=>{let t=l.stories[l.activeStory];if(!t)return;let r=s.current?.getBoundingClientRect(),n=r?.width??u,i=r?.left??0;e.clientX-i>n/2?t.activeElement===t.elements.length-1?o(1):a(1):0===t.activeElement?o(-1):a(-1)},[u,a,o,l.activeStory,l.stories]),[F,M,I]=(({direction:e,handleFraction:t,handleSwipe:r,handleTap:n,swipeItemLength:a,swipeDistanceThreshold:o=a/20,swipeTimeThreshold:i=150})=>{let l=(0,y.useRef)(0),d=(0,y.useRef)(0),s=(0,y.useRef)(0),[c,u]=(0,y.useState)(!1),f=(0,y.useCallback)(t=>"horizontal"===e?t.clientX:t.clientY,[e]);return[(0,y.useCallback)(e=>{l.current||(l.current=Date.now(),d.current=f(e),u(!0))},[f]),(0,y.useCallback)(e=>{if(!l.current)return;s.current=f(e);let r=(s.current-d.current)/a;t?.(r)},[f,t,a]),(0,y.useCallback)(e=>{if(s.current=f(e),!l.current)return;let a=Date.now()-l.current>i,c=s.current-d.current,m=Math.abs(c)>o;t?.(0),l.current=0,u(!1),a||m?r?.(c<0?1:-1):n?.(e)},[f,t,r,n,o,i]),c]})({direction:"horizontal",swipeItemLength:u,handleFraction:E,handleTap:A,handleSwipe:o}),T=(0,y.useCallback)(e=>{s.current?.setPointerCapture(e.pointerId),F(e.nativeEvent)},[F]),P=(0,y.useCallback)(()=>{g(!m)},[m]),R=(0,y.useCallback)(e=>{e.stopPropagation()},[]);aa(()=>{l.stories.length||n(e?.length||0,t??0)});let D="";p?D="h-[600px] max-h-[600px] min-h-[600px]":h?D="h-[680px] max-h-[680px] min-h-[680px]":b&&(D="h-[800px] max-h-[800px] min-h-[800px]");let O=(0,y.useMemo)(()=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(ag,{icon:(0,v.jsx)(nY.A,{style:{color:"white"}}),onClick:A,onPointerDown:R,className:"absolute top-1/2 left-4 -translate-y-1/2 bg-black/70 w-8 h-8 z-50 p-2 rounded-full"}),(0,v.jsx)(ag,{icon:(0,v.jsx)(nH.A,{style:{color:"white"}}),onClick:A,onPointerDown:R,className:"absolute top-1/2 right-4 -translate-y-1/2 bg-black/70 w-8 h-8 z-50 p-2 rounded-full"})]}),[R,A]),B=(0,y.useMemo)(()=>(0,v.jsx)(ag,{icon:m?(0,v.jsx)(ac.A,{}):(0,v.jsx)(as.A,{}),onClick:P,onPointerDown:R,className:"absolute bottom-4 right-4 bg-black/70 w-8 h-8 z-50 p-2 rounded-full"}),[P,R,m]);if(e&&c){let t=e[l.activeStory],r=e[l.activeStory-1],n=e[l.activeStory+1];return(0,v.jsx)(j.div,{onPointerDown:T,onPointerMove:e=>M(e.nativeEvent),onPointerUp:e=>I(e.nativeEvent),ref:s,className:`
          h-full w-full touch-none overflow-hidden select-none
          ${p?"w-full flex flex-col justify-center bg-black":""}
          ${D}
        `,children:(0,v.jsx)(j.div,{className:$?"h-full w-full":"",style:$?{perspective:"800px"}:{},children:(0,v.jsxs)(j.div,{className:"h-full w-full flex",style:{transformStyle:"preserve-3d",...$?k:C},children:[(0,v.jsxs)(j.div,{className:`absolute h-full w-full z-50 ${D}`,style:N,children:[r&&!d&&O,r&&B,(0,v.jsx)(a5,{isFocused:!1,children:r})]}),(0,v.jsxs)(j.div,{className:`h-full w-full z-50 ${D}`,style:S,children:[!d&&O,B,(0,v.jsx)(a5,{isFocused:!0,isMuted:m,children:t})]}),(0,v.jsxs)(j.div,{className:`absolute h-full w-full z-50 ${D}`,style:U,children:[n&&!d&&O,n&&B,(0,v.jsx)(a5,{isFocused:!1,children:n})]})]})})})}return null};var ah=r(29338);let ab="jf:ta:";function a$({p:e}){let t=(0,y.useRef)(!1),r=eD(()=>{let r=e.action("action"),n=e.action("on:complete"),a=e.action("on:error"),o=e.id("nonce");if(null==o||null==r)return;let i=o.toString();if("1"!==(0,ah.Gq)(ab+i)){t.current=!0,(0,ah.SO)(ab+i,"1");try{r(),n?.()}catch{a?.()}}});return(0,y.useEffect)(()=>{t.current||r()},[r]),null}let av="u"<typeof navigator?"en-US":navigator.language;function ay(){let{Runtime:e}=ec();return e?.locale||av}let aw={0:"full",1:"long",2:"medium",3:"short",4:void 0};function aj(e){if(void 0!==e)return aw[e]}function ax(e,t){if(void 0!==e&&5!==e){if(0===e)return"numeric";if(1===e)return"2-digit";if("month"===t){if(2===e)return"short";if(3===e)return"long";if(4===e)return"narrow"}return"numeric"}}var a_=r(54914),ak=r(415334);let aC=["accessibility_alt","accessibility_circle","account","account_nft","accounts_stroke","activity","alerts","align_center","align_left","align_right","alt_compose","alt_compose_pip","alt_compose_plus","alt_pill_stroke","arrow_360_rotate","arrow_down","arrow_down_circle_fill","arrow_down_circle_stroke","arrow_left","arrow_right","arrow_right_circle_fill","arrow_up","arrow_up_circle","arrow_up_circle_fill","arrow_up_circle_stroke","arrow_up_left","arrow_up_right","at","at_bold","at_off","audio","background_bar_circle_nomargin","background_bar_nomargin","balloon","balloon_stroke","bar_chart","bar_chart_bold","bar_chart_horizontal","bar_chart_horizontal_stroke","bee","birdwatch","birdwatch_fill","birdwatch_flag","birdwatch_flag_stroke","bluetooth","book","book_stroke_off","book_stroke_on","bookmark","bookmark_close_stroke","bookmark_collections_stroke","bookmark_folders_plus_stroke","bookmark_plus_stroke","bookmark_stroke","bot","briefcase","briefcase_stroke","browser_chrome","browser_safari","bulleted_list","calendar","camera","camera_flash","camera_flash_off","camera_flip","camera_live_stroke","camera_plus","camera_plus_stroke","camera_stroke","camera_video","camera_video_stroke","camera_video_stroke_off","cards","cart","caution","caution_stroke","chat_bubble_checkmark_stroke","chat_bubble_plus_stroke","chat_bubble_star_stroke","chat_bubble_strikethrough_stroke","chat_bubble_stroke","checkall","checkmark","checkmark_circle","checkmark_circle_fill","checkmark_circle_fill_white","checkmark_square_fill","chevron_down","chevron_down_nomargin","chevron_left","chevron_right","chevron_thick_down","chevron_up","chevron_up_nomargin","circle","circle_fill_nomargin","clip_stroke","clock","clock_circle_fill","clone","close","close_circle","close_circle_fill","close_circle_fill_white","close_nomargin","closedcaptioning","closedcaptioning_none","closedcaptioning_stroke","cloud_fill","cloud_off","cloud_stroke","code","collaboration","collaboration_stroke","collections","colorpicker","colorpicker_off","colorpicker_on","column_stroke","communities","communities_arrow_stroke","communities_plus_stroke","communities_stroke","compose","compose_dm","compose_lists","compose_spaces","connect_arrows","creditcard_back","crop_corner_nomargin","crop_original","crop_square","crop_wide","deck_stroke","deepvoice","device_airplay","device_laptop","device_notification","device_phone","device_tablet","device_tv","device_unknown","devtool_bug_nomargin","devtool_wrench_nomargin","document","drafts","drawer","drawer_on","error_circle","error_circle_fill","error_circle_fill_white","error_circle_fill_white_tint","exiting","eye","eye_off","fast_forward","feather","feedback","feedback_close_stroke","feedback_stroke","filter","filter_fill","fire","fire_circle_fill","fire_stroke","fire_tint_gradient","flag","flag_fill","flask","flask_stroke","follow","follow_arrow_left_fill","follow_arrow_left_stroke","follow_arrows","follow_close_stroke","follow_plus","following","following_stroke","foursquare_nomargin","frown_circle","frown_circle_fill","gaming","gif_compose","gif_compose_off","gif_pill","gif_pill_stroke","giphy_nomargin","glasses","globe","globe_stroke","google","google_color","government_flag","grok","grok_fun","grok_new_chat","grok_normal_mode_with_text","grok_stroke","hash","hash_stroke","heart","heart_bold","heart_broken_stroke","heart_burst","heart_circle_fill","heart_disabled_stroke","heart_plus","heart_plus_stroke","heart_stroke","heart_stroke_bold","help_circle","help_circle_fill","highlights","history","home","home_stroke","illustration_safety_attention_increase","illustration_safety_mute","illustration_safety_mute_conversation","illustration_safety_mute_words","immersive_pause","immersive_play","incoming_stroke","increasing_background","information_circle","information_circle_fill","key_stroke","layers_stroke","lightbulb_stroke_off","lightbulb_stroke_on","lightning","lightning_circle_fill","lightning_stroke","link","lists","lists_stroke","live","live_photo_on","location","location_current","location_stroke","lock","lock_stroke","lock_unlocked","logo_apple","logo_google_g_color","logo_small_bandcamp","logo_small_bitcoin","logo_small_cashapp","logo_small_chipper","logo_small_ethereum","logo_small_flutterwave","logo_small_gofundme","logo_small_kakaopay","logo_small_paga","logo_small_patreon","logo_small_paypal","logo_small_paytm","logo_small_picpay","logo_small_razorpay","logo_small_venmo","logo_small_wealthsimple","logo_youtube","media_cast_connected","media_cast_connecting_1","media_cast_connecting_2","media_cast_connecting_3","media_cast_disconnected","media_collapse","media_dock","media_expand","media_playback_speed","media_selection_nomargin","media_slowmotion","media_tab","media_tab_stroke","medium_camera_live_stroke","medium_camera_stroke","medium_news_stroke","medium_photo_stroke","medium_plus","medium_trashcan_stroke","megaphone","menu","messages","messages_arrow_left_stroke","messages_stroke","microphone","microphone_handheld","microphone_stroke","microphone_stroke_off","microsoft_nomargin","minus","minus_circle","minus_circle_fill","moderation","moderation_plus","moderator","moderator_close","moderator_plus","moderator_stroke","money","money_stroke","more","more_circle","mouse_click_circle_fill","news","news_stroke","no","no_off","notifications","notifications_follow","notifications_following","notifications_highlight","notifications_milestone","notifications_off","notifications_recommendation","notifications_safety","notifications_security_alert","notifications_security_unknown","notifications_spaces","notifications_stroke","number_1","number_2","number_3","outgoing","paintbrush_box","paintbrush_stroke","papago","pause","pencil","pencil_stroke","people","people_crowd","people_crowd_stroke","people_group","people_group_stroke","people_stroke","people_stroke_off","periscope","periscope_viewers_nomargin","person","person_checkmark","person_checkmark_stroke","person_circle_fill","person_heart","person_heart_stroke","person_stroke","phone","phone_stroke","photo","photo_crop","photo_enhance","photo_error","photo_load","photo_load_4k","photo_person_stroke","photo_rotate","photo_stroke","pin","pin_stroke","pin_stroke_off","placeholder_live_nomargin","play","play_circle","play_circle_fill","play_circle_white","play_error","plus","plus_circle","plus_circle_fill","profanity","promote_mode","promoted_circle","promoted_pill","promoted_pill_stroke","qr_code","qr_code_scanner","quickshare","quickshare_stroke","quill","quote_stroke","rating_half_nomargin","rating_nomargin","reload","reply","reply_alt","reply_alt_stroke","reply_off","reply_stroke","reply_stroke_bold","retweet","retweet_bold","retweet_off","retweet_stroke","retweet_stroke_bold","rewind","riffsy_nomargin","rocket_stroke","safety","safety_mode","safety_mode_stroke","schedule","scrub_bar_nomargin","scrub_playhead_nomargin","search","search_nomargin","search_person_stroke","search_stroke","settings","settings_stroke","share","share_stroke","share_stroke_bold","shooting_star_circle_fill","shop_module","shopping","shopping_clock","shopping_clock_stroke","shopping_stroke","skip","skip_forward","skip_rewind","smile_circle","smile_circle_fill","smile_people","smile_people_close","smile_rating_1_circle","smile_rating_1_circle_fill_white","smile_rating_2_circle","smile_rating_2_circle_fill_white","smile_rating_3_circle","smile_rating_3_circle_fill_white","smile_rating_4_circle","smile_rating_4_circle_fill_white","smile_rating_5_circle","smile_rating_5_circle_fill_white","sort_arrow_down","sort_arrow_down_stroke","sort_arrow_up","sort_arrow_up_stroke","sort_arrows","sound","sound_fill","sound_off","spaces","spaces_stroke","sparkle","sparkle_stroke","spatial","speaker","speaker_off","square_stroke","ssp_display_ad_avatar","stadium","stagelight","star_rising","star_stroke","station","sticker","sticker_accessories","sticker_activity","sticker_featured","sticker_flags","sticker_food","sticker_nature","sticker_objects","sticker_people","sticker_recent","sticker_symbols","sticker_travel","sticker_words","stop","stop_circle","sunglasses","superfollow","superfollow_stroke","text_bold","text_medium","text_regular","text_size","text_size_decrease","text_size_increase","thumbs_down","thumbs_down_fill","thumbs_down_thick","thumbs_up","thumbs_up_fill","thumbs_up_thick","ticket_stroke","timeline_stroke","topics","topics_close_stroke","topics_stroke","transparency_off","transparency_on","trashcan","trashcan_stroke","trashcan_stroke_bottom_nomargin","trashcan_stroke_top_nomargin","twitter","undo","undo_tweet_demo_dim","undo_tweet_demo_light","undo_tweet_demo_light_out","verified","verified_gold","verified_gray","verified_stroke","video_collapse","video_expand","voice","xpremium","xpremium_stroke","yelp_nomargin","birdwatch_icon_writing","award","browser_globe","cookies","chart_line","heart_broken","incoming","gift_stroke","mask","megaphone_stroke","payments","payments_stroke","radar_stroke","rocket","safety_fill","timeline_alt_stroke","twitter_coin_icon","twitter_coin_stroke","verified_blue","xai","xai_stroke","xai_grok","xai_grok_stroke","xai_grok_tab","xai_grok_tab_stroke","YELP_RATING_0_0_nomargin","YELP_RATING_1_0_nomargin","YELP_RATING_1_5_nomargin","YELP_RATING_2_0_nomargin","YELP_RATING_2_5_nomargin","YELP_RATING_3_0_nomargin","YELP_RATING_3_5_nomargin","YELP_RATING_4_0_nomargin","YELP_RATING_4_5_nomargin","YELP_RATING_5_0_nomargin","chat","chat_stroke","grok_deepsearch","media_tab_v2_stroke","vine","reserved_555","map","ball","envelope_fill","grok_logo","email_stroke","topic_anime","topic_basketball","topic_biz_finance","topic_comedy","topic_crypto","topic_entertainment","topic_fashion_beauty","topic_food","topic_football","topic_gaming","topic_health","topic_lifestyle","topic_memes","topic_movies_tv","topic_music","topic_news","topic_politics","topic_pop_culture","topic_soccer","topic_sports","topic_technology","topic_travel","topic_baseball","topic_celebrity","topic_dance","topic_pets","topic_science","topic_shopping","topic_stocks","error_triangle","2fa_history","2fa_locked","2fa_passkeys","2fa_smartphone","logo_google_play_store","topic_ai","topic_business","topic_default","topic_megaphone","faceid","logo_whatsapp","logo_telegram","logo_viber","logo_zalo"],aS=new Map([["superfollow","IconSuperfollows"],["superfollow_stroke","IconSuperfollowsStroke"],["2fa_history","Icon2FaHistory"],["2fa_locked","Icon2FaLocked"],["2fa_passkeys","Icon2FaPasskeys"],["2fa_smartphone","Icon2FaSmartphone"]]),aN=aC.reduce((e,t)=>{let r=a_[aS.get(t)??`Icon${(e=>{let[t,...r]=e.split("_");return t?.toLowerCase()+r.map(e=>e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()).join("")})(t).replace(/^(.)/,e=>e.toUpperCase())}`];return r&&(e[t]=r),e},{});function aU(){}function aE({element:e,isHovered:t,y:r,x:n}){let[a,o]=(0,y.useState)(!1),[i,l]=(0,y.useState)(t),[d,s]=(0,y.useState)(t?{x:n,y:r}:null);return t!==i&&(l(t),s(t?{x:n,y:r}:null)),(t||a)&&(0,v.jsx)(j.div,{style:{left:`${d?.x??n}px`,top:`${d?.y??r}px`,position:"fixed"},onMouseEnter:()=>{o(!0)},onMouseLeave:()=>{o(!1)},children:e})}function aA({element:e,isActive:t,y:r,x:n,setIsActive:a}){let o=(0,y.useRef)(null);(0,y.useEffect)(()=>{function e(e){o.current&&!o.current.contains(e.target)&&a(!1)}return t&&document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},[t,a]);let[i,l]=(0,y.useState)(t),[d,s]=(0,y.useState)(t?{x:n,y:r}:null);return t!==i&&(l(t),s(t?{x:n,y:r}:null)),t&&(0,v.jsx)(j.div,{ref:o,style:{left:`${d?.x??n}px`,top:`${d?.y??r}px`,position:"fixed"},children:e})}let aF=["line-clamp-1","line-clamp-2","line-clamp-3","line-clamp-4","line-clamp-5","line-clamp-6"];function aM(e){return null!=e&&0<e&&e<=aF.length?`${aF[e-1]} overflow-hidden`:""}let aI="https://x.com",aT="https://twitter.com";function aP(e,t){let r=e.id||`rich-text-2-item-${t}`;return e.type===S("RichText2")||e.type===S("RichText.Icon")||e.type===S("RichText.Time")||e.type===S("RichText.Text")?(0,v.jsx)(aQ,{el:e},r):(0,v.jsx)(j.span,{className:"inline-flex",children:(0,v.jsx)(aQ,{el:e})},r)}function aR(e){let t=ay();return(0,y.useMemo)(()=>{let r;switch(e){case"date":r={dateStyle:"medium"};break;case"time":r={timeStyle:"short"};break;case"prettyDate":r={dateStyle:"long"};break;case"dateWithoutYear":r={month:"short",day:"numeric"}}return new Intl.DateTimeFormat(t,r)},[e,t])}function aD(){let e=ay();return(0,y.useMemo)(()=>"u">typeof Intl&&"function"==typeof Intl.RelativeTimeFormat?new Intl.RelativeTimeFormat(e,{numeric:"always"}):null,[e])}let aO=({format:e,mods:t,time:r})=>{let[n,a]=(0,y.useState)(()=>Date.now());(0,y.useEffect)(()=>{let e=setInterval(()=>{a(Date.now())},1e3);return()=>clearInterval(e)},[]);let o=r.getTime()-n;if(o<=0)return(0,v.jsx)(j.div,{className:t,children:"0"});let i=Math.floor(o/1e3),l=Math.floor(i/60),d=Math.floor(l/60),s=Math.floor(d/24),c=Math.floor(s/30),u=Math.floor(s/365),f="";switch(e){case 5:default:f=`${i%60}`;break;case 6:f=`${l%60}`;break;case 7:f=`${d%24}`;break;case 8:f=`${s%30}`;break;case 9:f=`${c%12}`;break;case 10:f=`${u}`;break;case 11:f=[u>0?`${u}y`:"",s%365>0?`${s%365}d`:"",d%24>0?`${d%24}h`:"",l%60>0?`${l%60}m`:"",i%60>0?`${i%60}s`:""].join(" ").trim()}return(0,v.jsx)(v.Fragment,{children:(0,v.jsx)(j.div,{className:t,children:f})})},aB=({format:e,mods:t,time:r})=>{let[n,a]=(0,y.useState)(()=>Date.now());(0,y.useEffect)(()=>{let e=setInterval(()=>{a(Date.now())},1e3);return()=>clearInterval(e)},[]);let o=r.getTime()-n;if(o<=0)return(0,v.jsx)(j.div,{className:t,children:"00"});let i=Math.floor(o/1e3),l=Math.floor(i/60),d=Math.floor(l/60),s=Math.floor(d/24),c=Math.floor(s/30),u=Math.floor(s/365),f=e=>e.toString().padStart(2,"0"),m="";switch(e){case 5:default:m=f(i%60);break;case 6:m=f(l%60);break;case 7:m=f(d%24);break;case 8:m=f(s%30);break;case 9:m=f(c%12);break;case 10:m=f(u);break;case 11:m=[u>0?`${f(u)}y`:"",s%365>0?`${f(s%365)}d`:"",d%24>0?`${f(d%24)}h`:"",l%60>0?`${f(l%60)}m`:"",i%60>0?`${f(i%60)}s`:""].join(" ").trim()}return(0,v.jsx)(j.div,{className:t,children:m})},aL={ActionResponder:function(e){let{submissionKey:t}=(0,y.useContext)(eO);return(0,y.createElement)(eG,{...e,key:t})},AdaptiveView:aY,Button:function({el:e,p:t,mods:r}){let n=t.action("on:press"),a=t.strDict("scribe:press"),o=t.action("on:longpress"),i=t.strDict("scribe:longpress"),l=t.bool("disabled")??!1,d=t.action("on:hoverstart"),s=t.action("on:hoverend"),c=t.enum("type"),u=aJ(),f=ec()?.Analytics,m=(0,y.useRef)(null),g=(0,y.useRef)(!1),p=(0,y.useRef)(null),h=null!=n||null!=o,b=()=>{if(a){let e=aZ("click",{...u,...a});f?.scribe(e)}n&&n()};return(0,y.useEffect)(()=>{p.current&&(p.current.addEventListener("mousedown",e=>{e.stopImmediatePropagation(),e.preventDefault(),h&&e.stopImmediatePropagation(),g.current=!1,clearTimeout(m.current??0),m.current=window.setTimeout(()=>{g.current=!0,m.current=null},500)}),p.current.addEventListener("mouseup",e=>{e.stopImmediatePropagation(),e.preventDefault();if(h&&e.stopPropagation(),!l)if(g.current){if(i){let e=aZ("longpress",{...u,...i});f?.scribe(e)}o&&o()}else b()}))},[]),(0,v.jsx)(j.button,{className:r,ref:p,type:1===c?"submit":"button",disabled:l,onKeyDown:e=>{h&&e.stopPropagation(),l||("Space"===e.code||"Enter"===e.code)&&b()},onMouseEnter:()=>{d&&d()},onMouseLeave:()=>{s&&s()},children:eM(e)})},ContextMenu:aY,Countdown:function({p:e,mods:t}){let r=e.date("time")??new Date,n=e.enum("unit")??0,a=e.bool("animate")??!0,[o,i]=(0,y.useState)(()=>Date.now()),l=ay(),d=(0,y.useMemo)(()=>new Intl.NumberFormat(l),[l]),s=(0,y.useCallback)(e=>d.format(e),[d]),c=(0,y.useCallback)((e,t)=>new Intl.NumberFormat(l,{style:"unit",unit:t,unitDisplay:"narrow"}).format(e),[l]);(0,y.useEffect)(()=>{if(!a||r.getTime()<=Date.now())return;let e=setInterval(()=>i(Date.now()),function(e){switch(e){case 0:default:return 1e3;case 1:return 5e3;case 2:case 3:case 4:case 5:case 6:return 6e4}}(n));return()=>clearInterval(e)},[a,r,n]);let u=(0,y.useMemo)(()=>{let e,t,a,i,l,d,u,f,m=r.getTime();if(m-o<=0)return s(0);let g=(t=Math.floor((e=Math.max(0,m-o)/1e3)/604800),a=Math.floor(e/0x1e187e0),i=Math.floor((e-=365.25*a*86400)/2630016),l=Math.floor((e-=30.44*i*86400)/86400),d=Math.floor((e-=24*l*3600)/3600),u=Math.floor((e-=3600*d)/60),f=Math.floor(e-=60*u),{years:a,months:i,weeks:t,days:l,hours:d,minutes:u,seconds:f});switch(n){case 0:return s(g.seconds);case 1:return s(g.minutes);case 2:return s(g.hours);case 3:return s(g.days);case 4:return s(g.weeks);case 5:return s(g.months);case 6:return s(g.years);case 7:{let e=[g.years?c(g.years,"year"):"",g.months?c(g.months,"month"):"",g.days?c(g.days,"day"):"",g.hours?c(g.hours,"hour"):"",g.minutes?c(g.minutes,"minute"):"",g.seconds?c(g.seconds,"second"):""].filter(Boolean);return e.length?e.join(" "):s(0)}default:return s(0)}},[r,o,n,s,c]);return(0,v.jsx)(j.div,{className:t,children:u})},Cover:function({el:e,p:t,mods:r}){let[n,a]=(0,y.useState)(!1),[o,i]=(0,y.useState)(!1),l=t.element("cover");return n&&!o&&i(!0),(0,y.useEffect)(()=>{if(n)return;let e=setTimeout(()=>i(!1),150);return()=>clearTimeout(e)},[n]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.button,{className:r,onClick:e=>{e.stopPropagation(),a(!0)},type:"button",children:eM(e)}),l&&o&&(0,v.jsx)(at,{showModal:n,setShowModal:a,fullScreen:!0,children:(0,v.jsx)(aQ,{el:l})})]})},DateTime:function({p:e,mods:t}){let r=e.date("time"),n=e.enum("dateStyle")??void 0,a=e.enum("timeStyle")??void 0,o=e.enum("year")??void 0,i=e.enum("month")??void 0,l=e.enum("day")??void 0,d=e.enum("hour")??void 0,s=e.enum("minute")??void 0,c=e.enum("second")??void 0,u=e.bool?e.bool("hour12")??void 0:void 0,f=e.str?e.str("timeZone")??void 0:void 0,m=e.str?e.str("locale")??new Intl.DateTimeFormat().resolvedOptions().locale:void 0,g=void 0!==o||void 0!==i||void 0!==l||void 0!==d||void 0!==s||void 0!==c||void 0!==u,p=(0,y.useMemo)(()=>{if(g){let e={year:ax(o,"year"),month:ax(i,"month"),day:ax(l,"day"),hour:ax(d,"hour"),minute:ax(s,"minute"),second:ax(c,"second"),hour12:u,timeZone:f};return new Intl.DateTimeFormat(m,e)}{let e={dateStyle:aj(n),timeStyle:aj(a),timeZone:f,hour12:u};return new Intl.DateTimeFormat(m,e)}},[g,o,i,l,d,s,c,u,f,m,n,a]),h=(0,y.useMemo)(()=>r?p.format(r):"",[p,r]);return r?(0,v.jsx)(j.div,{className:t,children:h}):(0,v.jsx)(j.div,{className:t})},DebugProps:aY,Divider:aH,Ellipse:aH,Feed:function({p:e,mods:t,el:r}){let[n,a]=(0,y.useState)(["init"]),[o,i]=(0,y.useState)(!1),[l,d]=(0,y.useState)(null),s=(0,y.useRef)(null),c=(0,y.useRef)(null),u=e?.url?.("src")??"";(0,y.useEffect)(()=>{let e=c.current;if(!e)return;let t=new IntersectionObserver(e=>{e[0]?.isIntersecting&&!o&&l&&(i(!0),a(e=>[...e,l]))},{rootMargin:"200px"});return t.observe(e),()=>{t.disconnect()}},[l,o]);let f=e=>{d(e)},m=()=>{i(!1)};return(0,v.jsxs)(j.div,{ref:s,className:t,children:[n.map(e=>""===e?null:(0,v.jsx)(nW,{runtime:r.dom.runtime,feedSrc:`${u.startsWith("/")?"":"/"}${u}${"init"===e?"":`&cursor=${e}`}`,onBottomCursor:f,onLoadComplete:m},e)),(0,v.jsx)(j.div,{ref:c,style:{height:"10px",width:"100%"}})]})},"Feed.Item":aY,FeedPage:function(e){return(0,v.jsx)(aG,{...e,desc:"not for render - sth went wrong"})},FocusImage:aW,ForEach:function({el:e,mods:t,p:r}){let n=(r.strList("items")??[]).map((t,r)=>{let n=`${t}-${r}`;return(0,v.jsx)(eR.Provider,{value:t,children:(0,v.jsx)(j.div,{children:eM(e)})},n)});return(0,v.jsx)(j.div,{className:`flex ${t}`,children:n})},Form:function({el:e,p:t,mods:r}){let n=ec(),a=t.url("action")??"",o=t.strDict("errors"),i=t.url("validation"),l=t.str("submissionStatus")??"pending",[d,s]=(0,y.useState)(()=>Object.fromEntries(Object.entries(t.strDict("values")??{}))),[c,u]=(0,y.useState)(),[f,m]=(0,y.useState)(),[g,p]=(0,y.useState)(i?"ongoing":"pending"),h=eD(e=>{t.setStrDict("errors",e)}),b=eD(e=>{t.setStr("focus",e)}),$=eD(e=>{t.setStrDict("values",Object.fromEntries(Object.entries(e).filter(([e,t])=>null!=t)))}),w=eD(e=>{t.setStr("submissionStatus",e),t.setBool("submitting","ongoing"===e)}),x=e=>{p(e),t.setBool("validating","ongoing"===e)},_=eD(async()=>{if("ongoing"!==l&&a){w("ongoing"),m((eY+=1).toString(36)),u(void 0);let t=e.dom.runtime??n?.Runtime;if(t)try{if(!Object.entries(d))return void w("error");let e=Object.fromEntries(Object.entries(d)),{ok:r,data:n,reported:o}=await t.net.httpPOST(a,new Map(Object.entries(e))),i=null!=n&&n.byteLength>0;if(r&&i){let e=el(t,new Uint8Array(n));u(e.root.value),w("success")}else{let e=r?"empty_body":"http_not_ok";"http_not_ok"===e&&o||t.reportError?.(Error(`jetfuel Form submit failed: ${e}`),{source:"form",unexpectedUserFacing:!0,reason:e,jfAction:eH(a)}),w("error")}}catch(e){t.reportError?.(e,{source:"form",unexpectedUserFacing:!0,reason:"thrown",jfAction:eH(a)}),w("error")}}}),k=eD((e,t)=>{void 0===t?s(t=>{let{[e]:r,...n}=t;return n}):s(r=>({...r,[e]:t})),w("pending"),x("pending"),u(void 0)}),C=(0,y.useRef)(d);(0,y.useLayoutEffect)(()=>{C.current=d},[d]);let S=eD((t,r)=>{x("ongoing");let a=e.dom.runtime??n?.Runtime;if(a){let e=Object.fromEntries(Object.entries(t).filter(([e,t])=>void 0!==t));a.net.httpPOST(r,new Map(Object.entries(e))).then(({ok:e,data:r})=>{if(C.current===t)if(e&&r){let e=JSON.parse(new TextDecoder().decode(r));0===Object.keys(e).length?(h({}),x("success")):(h(e),x("failure"))}else h({}),x("success")}).catch(()=>{x("error")})}}),N=(0,y.useMemo)(()=>eW(S,500),[S]);(0,y.useEffect)(()=>{i&&N(d,i)},[N,d,i]);let U=(0,y.useMemo)(()=>i?"success"===g:!!a&&("pending"===l||"error"===l),[l,g,i,a]);return(0,y.useEffect)(()=>{$(d)},[d,$]),(0,v.jsxs)(eO.Provider,{value:{canSubmit:U,change:k,errors:o,setErrors:h,setFocus:b,submissionKey:f,submissionResult:c,submissionStatus:l,submit:_,validationStatus:g,values:d},children:[(0,v.jsx)(j.div,{className:r,children:eM(e)}),c&&(0,v.jsx)(aQ,{el:c})]})},"Form.AsYouType":aW,"Form.Group":aY,"Form.Group.Reset":aY,"Form.GroupCounter":aW,"Form.Reset":aY,"Form.Result":aH,"Form.Selection":function({mods:e}){let t=(0,y.useContext)(eK);return t?(0,v.jsx)(j.div,{className:e,children:t.active&&(0,v.jsx)(aQ,{el:t.active})}):null},"Form.Submit":function({el:e,mods:t}){let{canSubmit:r,submit:n}=(0,y.useContext)(eO),a=(0,y.useCallback)(e=>{e.stopPropagation(),r&&n&&n()},[r,n]);return(0,v.jsx)(j.button,{type:"submit",disabled:!r,onClick:a,className:t,children:eM(e)})},Form2:function({p:e,el:t,mods:r}){let[n,a]=(0,y.useState)(!1),o=e.form("state"),i=o?`${o[4]}|${Array.from(o[1].entries()).map(([e,t])=>`${e}=${t}`).join("&")}`:"",l=eD(function(){let[r]=J(t.dom,e.rawProp("state")??void 0);(e=>{if(!e)return;let t=e.value;if(t?.[0]!==30)return;let r=t[1];(2===r[4]||4===r[4])&&W(e.id,r)&&e.set([30,r])})(r)});(0,y.useEffect)(function(){l()},[i,l]);let d=async r=>{r.preventDefault();let o=e.rawProp("state"),i=e.form("state");if(o&&i&&1!==i[4]&&!n){a(!0);try{await en(t.dom,o,i[0])}finally{a(!1)}}};return(0,v.jsx)(j.form,{className:`flex flex-col ${r}`,onSubmit:d,children:eM(t)})},GlassMorphicView:aW,Grid:function({p:e,el:t,mods:r}){let n=e.int("gapH")??2,a=e.int("gapV")??2,o=e.int("frozenCols")??null,i=eM(t),l=(0,y.useMemo)(()=>{if(!i)return 12;let e=0;return i.forEach(t=>{let r=eM(t.props.el),n=0;r.forEach(e=>{let t=H(e.props.el).int("columns")??1;n+=t}),e=Math.max(e,n)}),e||12},[i]);return(0,v.jsx)(nG.Provider,{value:{frozenCols:o},children:(0,v.jsx)(j.div,{className:`${r} ${null===o?"":"overflow-x-auto"}`,children:(0,v.jsxs)(j.table,{style:{borderSpacing:`${n}px ${a}px`},className:"relative w-full border-separate",children:[(0,v.jsx)(j.colgroup,{children:[...Array(l)].map((e,t)=>(0,v.jsx)(j.col,{width:`${100/l}%`},`grid-col-${t}-${l}`))}),(0,v.jsx)(j.tbody,{children:eM(t)})]})})})},"Grid.Cell":function({p:e,el:t,mods:r}){let n=e.int("columns")??1,a=e.enum("align")??0,{vAlign:o}=(0,y.useContext)(nK),{frozenCols:i}=(0,y.useContext)(nG),l=(0,y.useRef)(null);return(0,y.useLayoutEffect)(()=>{if(!l.current)return;let e=l.current.cellIndex;if(void 0!==e&&null!==i&&e<i){l.current.style.position="sticky";let e=l.current.getBoundingClientRect().left-(l.current.offsetParent?.getBoundingClientRect().left??0);l.current.style.left=`${e}px`}},[i]),(0,v.jsx)(j.td,{ref:l,colSpan:n,className:`${function(e){switch(e){case"top":return"align-top";case"center":return"align-middle";case"baseline":return"align-baseline";case"bottom":return"align-bottom";default:return""}}(o)} ${function(e){switch(e){case"start":return"text-start";case"middle":return"text-center";case"end":return"text-end";default:return""}}(nX[a])} ${null===i?"":"whitespace-nowrap"} ${r}`,children:eM(t)})},"Grid.Row":function({p:e,el:t,mods:r}){let n=e.enum("align")??0;return(0,v.jsx)(nK.Provider,{value:{vAlign:nz[n]},children:(0,v.jsx)(j.tr,{className:`align-${n} ${r}`,children:eM(t)})})},HScroller:function({el:e,p:t,mods:r}){let n=t.int("gap")??2,a=t.int("initialPos")??0,o=function(e){let t=[];for(let r of e.children){let n=e.dom.el(r);void 0!==n&&t.push(n)}return t}(e),i=(0,y.useRef)(null),[l,d]=(0,y.useState)(0),[s,c]=(0,y.useState)({scrollWidth:0,clientWidth:0}),[u,f]=(0,y.useState)(!1),m=(0,y.useCallback)(()=>{let e=i.current;e&&c({scrollWidth:e.scrollWidth,clientWidth:e.clientWidth})},[]);(0,y.useEffect)(()=>{m()},[m,o.length]);let g=(0,y.useCallback)((e,t="smooth")=>{if(i.current){let r=Math.max(0,Math.min(e.offsetLeft-i.current.clientWidth/2+e.offsetWidth/2,i.current.scrollWidth-i.current.clientWidth));i.current.scrollTo({left:r,behavior:t})}},[]),p=(0,y.useCallback)(e=>{g(e,"smooth")},[g]),h=(0,y.useRef)(a);(0,y.useEffect)(()=>{h.current=a},[a]),(0,y.useEffect)(()=>{if(i.current&&h.current>0&&h.current<o.length){let e=i.current.children[h.current];e&&g(e,"auto")}},[o.length,g]);let b=s.clientWidth>0&&l<=s.scrollWidth-s.clientWidth-2,$=e=>{p(e.currentTarget)};return(0,v.jsxs)(j.div,{className:`relative ${r}`,onMouseEnter:()=>{m(),f(!0)},onMouseLeave:()=>{f(!1)},children:[(0,v.jsx)(j.div,{className:`absolute top-1/2 left-2 z-10 flex h-full -translate-y-1/2 flex-col justify-center overflow-hidden rounded-full transition-opacity duration-300 ${u&&0!==l?"pointer-events-auto opacity-40 hover:opacity-100":"pointer-events-none opacity-0"}`,children:(0,v.jsx)(j.button,{onClick:()=>{if(i.current){let e=Math.max(0,i.current.scrollLeft-i.current.clientWidth);i.current.scrollTo({left:e,behavior:"smooth"})}},className:"flex aspect-square h-full max-h-8 items-center justify-center rounded-full bg-black text-white focus:outline-none",type:"button",children:(0,v.jsx)(nY.A,{className:"jf-element w-1\\/2 h-1\\/2"})})}),(0,v.jsx)(j.div,{ref:i,className:"flex w-full flex-row flex-nowrap overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",onScroll:()=>{i.current&&(d(i.current.scrollLeft),m())},style:{gap:`${n}px`,scrollbarWidth:"none"},children:o.map((e,t)=>(0,v.jsx)(j.div,{className:"cursor-pointer whitespace-nowrap",onClick:$,children:(0,v.jsx)(aQ,{el:e})},e.id?.toString()||`hscroller-item-${t}`))}),(0,v.jsx)(j.div,{className:`absolute top-1/2 right-2 z-10 flex h-full -translate-y-1/2 flex-col justify-center overflow-hidden rounded-full transition-opacity duration-300 ${u&&b?"pointer-events-auto opacity-40 hover:opacity-100":"pointer-events-none opacity-0"}`,children:(0,v.jsx)(j.button,{onClick:()=>{if(i.current){let e=Math.min(i.current.scrollWidth-i.current.clientWidth-2,i.current.scrollLeft+i.current.clientWidth);i.current.scrollTo({left:e,behavior:"smooth"})}},className:"flex aspect-square h-full max-h-8 items-center justify-center rounded-full bg-black text-white focus:outline-none",type:"button",children:(0,v.jsx)(nH.A,{className:"jf-element w-1\\/2 h-1\\/2"})})})]})},HStack:aH,Icon:function({p:e,mods:t}){let r=e.enum("key")??-1,n=(-1===r?void 0:aC[r])??"",a=e.int("size")??24,o=aN[n]??ak.A;return(0,v.jsx)(j.span,{className:t,children:(0,v.jsx)(o,{width:a,height:a})})},If:function({el:e,p:t}){let r=t.bool("cond")??!1,n=t.element("else")??null,a=n?(0,v.jsx)(aQ,{el:n}):null;return r?eM(e):a},Image:function({p:e,mods:t}){let r=e.str("src")??"",n=e.bool("fill")??!0,a=e.str("alt")??"",o=e.f32("ar"),i=e.bool("lazy_loading")??!1,l=e.bool("async_decoding")??!1,d=`block ${n?"object-cover":""} ${t}`.trim(),s=null!=o&&o>0?{aspectRatio:`${o} auto`}:void 0;return(0,v.jsx)(j.img,{src:r,alt:a,style:s,...i&&{loading:"lazy"},...l&&{decoding:"async"},className:d})},Input:function({p:e,mods:t}){let r=e.str("name")??"",n=e.str("label")??"",a=e.str("value")??"",o=e.bool("autofocus")??!1,i=e.enum("type")??0,{change:l,setFocus:d,values:s}=(0,y.useContext)(eO),c=9===i,u=(0,y.useCallback)(e=>{10===i?l(r,e.currentTarget.value):l(r,eV(i,e.currentTarget.value))},[r,l,i]);(0,y.useEffect)(()=>{a&&l(r,a)},[r,a,l]);let f=(0,y.useCallback)(()=>{d(r)},[r,d]),m=(0,y.useCallback)(()=>{d("")},[d]),g=eL(i),p=s[r]??a,h=eX(i),b=eq(i,p);return c?(0,v.jsx)(j.textarea,{autoFocus:o,name:r,onBlur:m,className:`p-2 placeholder:text-gray-500 ${t}`,onChange:u,onFocus:f,placeholder:n,value:p}):(0,v.jsx)(j.input,{type:h,autoFocus:o,inputMode:g,name:r,onBlur:m,className:`p-2 placeholder:text-gray-500 ${t}`,onChange:u,onFocus:f,placeholder:n,value:b})},"Input.AsYouType":function({p:e,mods:t}){let r=e.str("value")??"",n=e.str("placeholder")??"",a=e.bool("autofocus")??!1,o=e.int("debounceMs")??-1,[i,l]=(0,y.useState)(r);return(0,y.useEffect)(()=>{o<0?e.setStr("value",i):setTimeout(()=>{e.setStr("value",i)},o)},[i]),(0,v.jsx)(j.input,{type:"text",autoFocus:a,inputMode:"text",name:"inputAsYouType",className:`p-2 placeholder:text-gray-500 ${t}`,onChange:e=>{l(e.currentTarget.value)},placeholder:n,value:i})},"Input.Checkbox":function({p:e,el:t,mods:r}){let n=e.str("name")??"",a=e.bool("initial")?"true":void 0,o=e.element("selected")??null,i=e.bool("submit")??!1,{change:l,submit:d,values:s}=(0,y.useContext)(eO),c="true"===s[n];(0,y.useEffect)(()=>{a&&l(n,a)},[n,a,l]);let u=c?o&&(0,v.jsx)(aQ,{el:o}):eM(t);return(0,v.jsx)(j.button,{type:"button",onClick:e=>{e.preventDefault(),l(n,c?void 0:"true"),i&&d()},className:r,children:u})},"Input.Code":function({p:e,el:t,mods:r}){let n=e.str("name")??"",a=e.int("length")??6,o=e.bool("autofocus")??!1,i=e.bool("autosubmit")??!1,{change:l,submit:d,values:s}=(0,y.useContext)(eO),c=s[n]??"",u=(0,y.useCallback)(t=>{l(n,t),e.setStrDict("code",Object(Array.from(t)))},[l,n,e]),f=(0,y.useMemo)(()=>Array.from({length:a}).map(()=>(0,y.createRef)()),[a]);(0,y.useEffect)(()=>{c.length===a&&i?d():f[c.length]?.current?.focus()},[i,c,f,a,d]);let m=(0,y.useCallback)((e,t)=>{let r=e.currentTarget.value;u(c.slice(0,t)+r+c.slice(t+1))},[c,u]),g=e=>{"Backspace"===e.key&&(u(c.slice(0,c.length-1)),e.preventDefault())},[p,h]=(0,y.useState)(0),[b,$]=(0,y.useState)(10),[w,x]=(0,y.useState)(10),[_,k]=(0,y.useState)(0),C=(0,y.useRef)(null);return(0,y.useEffect)(()=>{setTimeout(()=>{let e=C.current,t=e?.firstElementChild,r=t?.firstElementChild,n=r?.nextElementSibling;if(e&&t&&r&&n){let t=e.getBoundingClientRect(),a=r.getBoundingClientRect();h(n.getBoundingClientRect().left-a.right),$(a.width),x(t.width),k(a.left-t.left)}},100)},[]),(0,v.jsxs)(j.div,{className:`relative ${r}`,ref:C,children:[eM(t),(0,v.jsx)(j.div,{className:"absolute top-0 right-0 bottom-0 left-0 flex flex-row",style:{gap:p,width:w,paddingLeft:_},children:Array.from({length:a}).map((e,t)=>(0,v.jsx)(j.input,{maxLength:a,inputMode:"numeric",onChange:e=>m(e,t),autoFocus:o&&0===t,onKeyDown:g,ref:f[t],value:c[t]??"",className:"caret-text min-w-0 bg-transparent text-center text-transparent outline-none",style:{width:b}},t))})]})},"Input.Multiline":function({p:e,mods:t}){let r=e.str("name")??"",n=e.str("label")??"",a=e.str("value")??"",o=e.bool("autofocus")??!1,i=e.enum("type")??0,{change:l,setFocus:d,values:s}=(0,y.useContext)(eO),c=(0,y.useCallback)(e=>{l(r,eV(i,e.currentTarget.value))},[r,l,i]);(0,y.useEffect)(()=>{a&&l(r,a)},[r,a,l]);let u=(0,y.useCallback)(()=>{d(r)},[r,d]),f=(0,y.useCallback)(()=>{d("")},[d]),m=s[r]??a,g=eX(i),p=eL(i),h=eq(i,m);return eB.includes(i)?(0,v.jsx)(j.textarea,{autoFocus:o,name:r,onBlur:f,className:`field-sizing-content w-full p-2 placeholder:text-gray-500 ${t}`,onChange:c,onFocus:u,placeholder:n,value:h,rows:1}):(0,v.jsx)(j.input,{type:g,autoFocus:o,inputMode:p,name:r,onBlur:f,className:`bg-transparent p-2 placeholder:text-gray-500 ${t}`,onChange:c,onFocus:u,placeholder:n,value:h})},"Input.Option":function({p:e,el:t,mods:r}){let n=e.str("value")??"",a=e.element("active"),o=e.element("selected")??null,i=(0,y.useContext)(eK),l=i?.value===n,d=(0,y.useCallback)(()=>{i&&(l?i.select(void 0,null):i.select(n,a))},[i,n,a,l]),s=(0,y.useMemo)(()=>eM(t),[t]),c=(0,y.useMemo)(()=>o&&(0,v.jsx)(aQ,{el:o}),[o]);return(0,v.jsx)(j.button,{onClick:d,type:"button",className:r,children:l?c:s})},"Input.Phone":function({p:e,mods:t}){let r=e.str("name")??"",n=e.str("placeholder")??"",a=e.str("countryCode")??"+1",o=e.strList("allowedCountryCodes"),i=e.bool("countryCodePickerDisabled")??!1,l=e.bool("autofocus")??!1,{change:d,values:s}=(0,y.useContext)(eO),[c,u]=(0,y.useState)(()=>s[r]?s[r].replace(a,""):""),f=(0,y.useCallback)(e=>{u(e.target.value)},[]),[m,g]=(0,y.useState)(()=>eZ.find(e=>e.dial_code===a)??eJ),p=(0,y.useMemo)(()=>((e,t)=>{let r=e.replace(/\D/g,""),n="",a=0;for(let e of t){if(a>=r.length)break;"#"===e||"X"===e?(n+=r[a],a++):n+=e}return n})(c,m.pattern),[m.pattern,c]),h=(0,y.useMemo)(()=>eZ.filter(e=>o.includes(e.dial_code)),[o]),b=(0,y.useCallback)(e=>{let t=h.find(t=>t.name===e.currentTarget.value);t&&g(t)},[h]);return(0,y.useEffect)(()=>{d(r,m.dial_code+c.replace(/\D/g,""))},[d,m,r,c]),(0,v.jsxs)(j.div,{className:`flex flex-row items-center gap-1 ${t}`,children:[(0,v.jsxs)(j.div,{className:"relative items-end",children:[(0,v.jsx)(j.div,{className:`pe-2 text-blue-500 ${i?"text-text":""}`,children:m.dial_code}),(0,v.jsx)(j.select,{disabled:i,onChange:b,value:m.name,className:"absolute top-0 left-0 h-full w-full opacity-0",children:h.map(e=>(0,v.jsxs)(j.option,{value:e.name,children:[e.name,"(",e.dial_code,")"]},e.name))})]}),(0,v.jsx)(j.input,{autoFocus:l,inputMode:"tel",maxLength:m.limit,name:r,onChange:f,placeholder:n||m.pattern,className:"grow bg-transparent",value:p})]})},"Input.Reset":aY,"Input.Select":function({p:e,el:t}){let r=e.str("name")??"",n=e.bool("submit")??!1,[a,o]=(0,y.useState)(null),{submit:i,values:l,change:d}=(0,y.useContext)(eO),s=l[r],c=(0,y.useCallback)((e,t)=>{d(r,e),o(t),n&&setTimeout(()=>{i()},100)},[i,n,d,r]);return(0,v.jsx)(eK.Provider,{value:{value:s,active:a,select:c},children:eM(t)})},Input2:function({p:e,mods:t,el:r}){let n=e.str("name")??"",a=e.enum("type")??0,o=e.str("regex"),i=(0,y.useMemo)(()=>{if(!o)return null;try{return RegExp(`^(?:${o})$`)}catch{return null}},[o]),l=e.str("autocomplete"),d=e.bool("autofocus")??!1,s=e.bool("required")??!1,c=e.int("maxLength")??0,u=e.int("minLength")??0,f=e.str("placeholder")??"",m=e.bool("disabled")??!1,g=e.form("form")?.[1]?.get(n)??"",p=e.action("asYouType"),h=e.int("asYouTypeDebounceMs")??300,b=e.bool("withLabel")??!1,$=e.str("linkedPasswordField"),w=e.enum("validateOn")??0,x=e.form("form")?.[2]?.get(n),[_,k]=(0,y.useState)(!1),[C,S]=(0,y.useState)(!1),N=tt(x,g),[U,E]=(0,y.useState)(!1),A=(0,y.useRef)(null),F=e1(h),M=(0,y.useRef)(0),I=(0,y.useRef)(null),T=(0,y.useRef)(g),P=(0,y.useRef)(null),R=(0,y.useRef)(!0),D=(0,y.useRef)(null),O=(0,y.useRef)(null),z=(0,y.useRef)(null),X=e.form("form")?.[3]??"",W=(0,y.useRef)("");(0,y.useEffect)(function(){if(X!==n){W.current===n&&(W.current="");return}W.current===n||(W.current=n,O.current?.contains(document.activeElement)||z.current?.focus())},[X,n]);let Y=eD(function(){A.current&&(clearTimeout(A.current),A.current=null)}),H=eD(function(){if(!p)return;let e=M.current+1;M.current=e,I.current=e,E(!0);try{p()}finally{R.current&&I.current===e&&(I.current=null,E(!1))}}),q=eD(function(e){if(!p)return void Y();if(e===P.current)return;P.current=e,Y();let t=F.current;t<=0?H():A.current=setTimeout(function(){A.current=null,H()},t)});(0,y.useEffect)(function(){let e=T.current;T.current=g,p&&e!==g&&g!==P.current&&q(g)},[g,p,q]),(0,y.useEffect)(function(){P.current=null,Y()},[n,Y]),(0,y.useEffect)(function(){return()=>{R.current=!1,Y(),D.current&&(clearTimeout(D.current),D.current=null)}},[Y]);let V=e.formAtomId("form"),J=e1(n),Z=eD(function(){let e=J.current,t=z.current??O.current?.querySelector("input, textarea");return t?(t.checkValidity(),{name:e,error:t.validity.valid?void 0:t.validationMessage}):{name:e,error:void 0}});function Q(e){O.current=e}(0,y.useEffect)(function(){if(V)return B(V,Z),function(){L(V,Z)}},[V,Z]),(0,y.useEffect)(function(){if(V&&s)return K(V,n),function(){G(V,n)}},[V,s,n]);let ee=(t,r,n)=>{var a,o,i;a=t.value,o=t.validity.valid?void 0:t.validationMessage,i=n<=w,e.setForm("form",e=>(e[1].set(r,a),o?i&&e[2].set(r,o):e[2].delete(r),e))};function et(t){D.current&&(clearTimeout(D.current),D.current=null),(e.form("form")?.[3]??"")!==n&&e.setForm("form",e=>(e[3]=n,e))}function er(e){let t=e.relatedTarget??document.activeElement;if(t&&O.current?.contains(t)||(D.current&&(clearTimeout(D.current),D.current=null),x&&N===g))return;let r=()=>{D.current=null,z.current&&ee(z.current,n,1)};if(1===w){D.current=setTimeout(r,1e3);return}r()}let en=e=>{z.current=e.currentTarget,S(!0)},ea=e=>{z.current=e.currentTarget,S(!1)},eo=t=>{z.current=t.currentTarget;let r=t.currentTarget.value;if(i&&r){let e=e6(r,i);if(e!==r){let n=t.currentTarget,a="TEXTAREA"===n.tagName||e8.has(n.type),o=a?n.selectionStart??r.length:r.length,l=o-e6(r.slice(0,o),i).length,d=o-l;r=e,n.value=e,a&&n.setSelectionRange(d,d)}}r!==T.current&&q(r),ee(t.currentTarget,n,2),$&&""===r&&e.setForm("form",e=>(e[1].set($,""),e[2].delete($),e))},ei=e=>{ee(e.currentTarget,n,0)},el=9===a?j.textarea:j.input,ed=`jf-input-${n}-error`,es=`jf-input-${n}`;switch(a){case 0:case 12:case 2:case 5:case 6:case 11:case 3:case 14:case 1:case 9:case 4:{let r=""!==g,i={"aria-invalid":!!x||void 0,"aria-describedby":x?ed:void 0},h=x&&(0,v.jsx)(j.span,{id:ed,className:"jf-sr-only",role:"alert",children:x}),y=(14===a||1===a)&&(0,v.jsx)(j.button,{type:"button","aria-label":_?"Hide password":"Show password",onMouseDown:e=>{e.preventDefault()},onClick:()=>k(e=>!e),className:"jf-password-toggle absolute top-1/2 -translate-y-1/2 text-gray-500 focus:outline-none",children:_?(0,v.jsx)(e0.A,{className:"size-4 text-gray-500"}):(0,v.jsx)(eQ.A,{className:"size-4 text-gray-500"})}),w=$&&(0,v.jsx)(j.input,{type:"password",name:$,value:e.form("form")?.[1]?.get($)??"",style:to,inert:!0,onChange:e=>ee(e.currentTarget,$,2),onBlur:e=>ee(e.currentTarget,$,1),disabled:m});if(f&&b)return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.label,{htmlFor:es,className:`jf-float-wrapper ${t}`,"data-has-value":r?"":void 0,"data-error":x?"":void 0,onFocus:et,onBlur:er,ref:Q,children:(0,v.jsxs)(j.div,{className:"jf-float-label-container","aria-busy":U||void 0,children:[(0,v.jsx)(j.span,{className:"jf-float-label",children:f}),(0,v.jsx)(j.span,{className:"jf-float-label-placholder",children:f}),(0,v.jsx)(el,{type:_?"text":eX(a),autoFocus:d,autoComplete:l??ez(a),inputMode:eL(a),id:es,name:n,className:`jf-float-input${9===a?" jf-textarea-reset":""}`,onFocus:en,onInput:eo,onBlur:ea,onInvalid:ei,value:g??"",required:s,pattern:o||void 0,minLength:u||void 0,maxLength:c||void 0,disabled:m,...i}),C&&c>0&&(0,v.jsxs)(j.span,{className:"jf-float-counter","aria-live":"polite","aria-atomic":"true",children:[g.length," / ",c]}),U&&(0,v.jsx)(j.div,{className:"pointer-events-none absolute top-2 right-2",children:(0,v.jsx)(e2,{size:20})}),y,w]})}),h]});return(0,v.jsxs)(j.div,{className:"jf-input-wrapper","data-has-value":r?"":void 0,"data-error":x?"":void 0,onFocus:et,onBlur:er,ref:Q,"aria-busy":U||void 0,children:[(0,v.jsx)(el,{type:_?"text":eX(a),autoFocus:d,autoComplete:l??ez(a),inputMode:eL(a),name:n,className:`jf-input ${p?"jf-input-as-you-type":""} ${9===a?"jf-textarea-reset":""} ${t}`,onFocus:en,onInput:eo,onBlur:ea,onInvalid:ei,placeholder:f,"aria-label":f||void 0,value:g??"",required:s,pattern:o||void 0,minLength:u||void 0,maxLength:c||void 0,disabled:m,...i}),U&&(0,v.jsx)(j.div,{className:"pointer-events-none absolute top-2 right-2",children:(0,v.jsx)(e2,{size:20})}),y,w,h]})}case 7:return(0,v.jsx)(tr,{p:e,mods:t,el:r});case 8:return(0,v.jsx)(j.input,{type:"hidden",name:n,value:g??"",disabled:m});case 13:case 10:return(0,v.jsx)(ta,{p:e,mods:t,el:r});default:return null}},"Input2.Code":function({p:e,mods:t}){let r=e.str("name")??"",n=e.bool("autofocus")??!1,a=e.action("onInputCompletion"),o=e.form("form"),i=e.bool("required")??!1,l=e.int("length")??6,d=e.bool("disabled")??!1,s=o?.[1]?.get(r)??"",[c,u]=(0,y.useState)(""),[f,m]=(0,y.useState)(!1),[g,p]=(0,y.useState)(0),h=(0,y.useRef)(null),b=(0,y.useRef)(null),$=(0,y.useRef)([]),w=(0,y.useRef)(!1),x=(0,y.useRef)(!1),_=(0,y.useRef)(!1),k=(0,y.useRef)(0),C=o?.[3]??"",S=(0,y.useRef)("");(0,y.useEffect)(function(){if(C!==r){S.current===r&&(S.current="");return}S.current===r||(S.current=r,b.current?.contains(document.activeElement)||h.current?.focus())},[C,r]);let N=eD(function(){x.current=!1,k.current=0,u(""),p(0);let t=e.form("form");if(!t)return;let[n,a,o]=t;a.set(r,""),o.delete(r),e.setForm("form",e=>(e[1]=a,e[2]=o,e))});(0,y.useEffect)(function(){N()},[N]),(0,y.useEffect)(function(){if("u">typeof window)return window.addEventListener("pageshow",e),function(){window.removeEventListener("pageshow",e)};function e(e){e.persisted&&N()}},[N]);let U=e.formAtomId("form"),E=e1(r),A=e1(i),F=e1(l),M=eD(function(){let t=E.current,r=e.form("form")?.[1]?.get(t)??"";return A.current&&r.length<F.current?{name:t,error:e9("valueMissing",h.current)}:{name:t,error:void 0}});(0,y.useEffect)(function(){if(U)return B(U,M),function(){L(U,M)}},[U,M]),(0,y.useEffect)(()=>{if(!w.current){w.current=!0;return}if(s===c)return;k.current=Math.min(s.length,l);let e=!1;return Promise.resolve().then(()=>{e||u(s.slice(0,l))}),()=>{e=!0}},[s,l]);let I=eD(function(){let e=h.current;e&&p(e.selectionStart??e.value.length)});function T(t){let n=t.value.replace(td,"").slice(0,l);x.current=!0,u(n),p(Math.min(t.selectionStart??n.length,n.length)),function(t){let n=e.form("form");if(!n)return;let o=k.current;k.current=t.length;let[d,s,c]=n;s.set(r,t),i&&""===t&&x.current?c.set(r,e9("valueMissing",h.current)):c.delete(r),e.setForm("form",e=>(e[1]=s,e[2]=c,e)),o<l&&t.length===l&&a&&a()}(n)}let P=o?.[2]?.get(r),R=f?Math.min(g,l-1):-1,D=f&&g===c.length&&c.length<l?c.length:-1;return(0,v.jsxs)(j.fieldset,{className:"jf-fieldset-reset",children:[(0,v.jsx)(j.legend,{className:"jf-sr-only",children:"Verification code"}),(0,v.jsxs)(j.div,{className:"jf-code-input-wrapper",ref:b,children:[Array.from({length:l}).map((e,r)=>(0,v.jsxs)(j.div,{ref:e=>{$.current[r]=e},"aria-hidden":!0,"aria-invalid":!!P||void 0,className:`jf-code-input jf-code-box ${r===R?"jf-code-box-active":""} ${t}`,children:[c[r]??"",r===D?(0,v.jsx)(j.span,{className:"jf-code-caret"}):null]},r)),(0,v.jsx)(j.input,{ref:h,className:"jf-code-input-field",type:"text",inputMode:"numeric",autoComplete:"one-time-code",autoFocus:n,maxLength:l,required:i,disabled:d,"aria-label":"Verification code","aria-invalid":!!P||void 0,value:c,onChange:function(e){let t=e.target,r=e.nativeEvent;if(_.current||r.isComposing){x.current=!0,u(t.value),p(t.selectionStart??t.value.length);return}T(t)},onCompositionStart:function(){_.current=!0},onCompositionEnd:function(e){_.current=!1,T(e.currentTarget)},onFocus:function(){m(!0),I(),(e.form("form")?.[3]??"")!==r&&e.setForm("form",e=>(e[3]=r,e))},onBlur:function(){m(!1)},onClick:function(e){let t=e.clientX,r=$.current,n=c.length;for(let e=0;e<l;e++){let a=r[e]?.getBoundingClientRect();if(a&&t<=a.right){n=e;break}}n=Math.min(n,c.length),h.current?.setSelectionRange(n,n),p(n)},onSelect:I,onKeyUp:I})]})]})},"Input2.Passkey":function({el:e,p:t,mods:r}){let n=ec().Runtime,a=t.str("name")??"",o=t.enum("mode")??1,i=t.enum("trigger")??0,l=t.action("onInputCompletion"),d=t.action("onCancel"),s=t.action("onError"),c=2===o?0:i,u=t.element("loading"),f=t.element("success"),m=t.element("error"),g=t.str("challenge"),p=null!==t.form("form"),h=t.strDict("webRemotePopupAuth"),[b,$]=(0,y.useState)("idle"),[w,x]=(0,y.useState)(null),_=(0,y.useMemo)(function(){if(!g)return!1;try{let e=JSON.parse(g);if(0===o)return function(e){let t;if("object"!=typeof e||null===e)return!1;if("publicKeyCredentialCreationOptions"in e&&e.publicKeyCredentialCreationOptions)t=e.publicKeyCredentialCreationOptions;else{if(!("challenge"in e)||!("rp"in e)||!("user"in e)||!("pubKeyCredParams"in e))return!1;t=e}if("object"!=typeof t||null===t)return!1;let r=t,n=r.rp,a=r.user;if("string"!=typeof r.challenge||!n||"string"!=typeof n.name||!a||"string"!=typeof a.id||"string"!=typeof a.name||"string"!=typeof a.displayName||!Array.isArray(r.pubKeyCredParams)||0===r.pubKeyCredParams.length)return!1;let o=th();if(o?.parseCreationOptionsFromJSON)return{kind:"create",options:o.parseCreationOptionsFromJSON(t)};let i=Array.isArray(r.excludeCredentials)?r.excludeCredentials.map(t$).filter(tv):void 0;return{kind:"create",options:{...t,challenge:tb(r.challenge),user:{...a,id:tb(a.id)},excludeCredentials:i}}}(e);return function(e){let t;if("object"!=typeof e||null===e)return!1;if("publicKeyCredentialRequestOptions"in e&&e.publicKeyCredentialRequestOptions)t=e.publicKeyCredentialRequestOptions;else{if(!("challenge"in e))return!1;t=e}if("object"!=typeof t||null===t)return!1;let r=t;if("string"!=typeof r.challenge||"string"!=typeof r.rpId)return!1;let n=th();if(n?.parseRequestOptionsFromJSON)return{kind:"request",options:n.parseRequestOptionsFromJSON(t)};let a=Array.isArray(r.allowCredentials)?r.allowCredentials.map(t$).filter(tv):void 0;return{kind:"request",options:{...t,challenge:tb(r.challenge),allowCredentials:a}}}(e)}catch(e){return tp("Failed to parse challenge JSON",e),!1}},[g,o]),k=`${o}:${a}:${g??""}`,[C]=(0,y.useState)(function(){let e=tS;return tS+=1,e}),S=(0,y.useRef)(null),N=(0,y.useRef)({name:a,mode:o,hasForm:p,challengeContent:_,requestSignature:k,webRemotePopupAuth:h,runtime:n,props:t});(0,y.useEffect)(()=>{N.current={name:a,mode:o,hasForm:p,challengeContent:_,requestSignature:k,webRemotePopupAuth:h,runtime:n,props:t}});let U=eD(function(){l?.()}),E=eD(function(){d?.()}),A=eD(function(){s?.()}),F=eD(function(){let e=S.current;null===e||(tE(e,C)&&(tk?.controller.abort(),tk=null),S.current=null,$("idle"))}),M=eD(function(){let e=N.current.webRemotePopupAuth;if(!e)return null;let t=N.current.challengeContent;if(!t||"request"!==t.kind)return null;let r=t.options.rpId;if(!tm(r)||!e)return null;let n=e[r];if(!tm(n))return null;let a=function(e){let t;try{t=new URL(e)}catch{return null}return"https:"===t.protocol||"http:"===t.protocol&&("localhost"===t.hostname||t.hostname.endsWith(".localhost"))?t.origin:null}(n);return a?{bridgeUrl:n,bridgeOrigin:a}:null}),I=eD(function(){let e=S.current;null!==e&&(tU(e),S.current=null),x(null)}),T=eD(function(e){N.current.hasForm&&N.current.props.setForm("form",function(t){return t[1].set(N.current.name,e),t}),$("success"),I(),tN=!0,U()}),P=eD(function(e,t){$(1===c||tN?"idle":"error"),I(),A()}),R=eD(function(){$(1===c||tN?"idle":"error"),I(),E()}),D=eD(function(){var e,t;let r=N.current.mode,n=N.current.challengeContent,a=N.current.hasForm;if(!a||!1===n){if(2===r)return;$("error"),A();return}if(t=r,!th()||"u"<typeof navigator||(0===t?"function"!=typeof navigator.credentials?.create:"function"!=typeof navigator.credentials?.get)){if(2===r)return;$("error"),A();return}let o={ownerId:C,mode:r,priority:function(e){switch(e){case 2:default:return 0;case 1:return 1;case 0:return 2}}(r),signature:N.current.requestSignature};if(tk&&(tk.ownerId===o.ownerId?tk.signature===o.signature:tk.signature===o.signature||!(o.priority>=tk.priority)))return;let i=tC;tC+=1;let l=new AbortController;S.current=i,e={...o,id:i,controller:l},tk?.controller.abort(),tk=e,$("waiting"),x(null);let d=!1;!async function(){function e(){return S.current===i}function t(){return!!(l.signal.aborted||!tE(i,C))&&(2!==r&&e()&&$("idle"),!0)}try{if(2===r){let r=await ty();if(t())return;if(!r){e()&&$("idle");return}}let n=await tw(N.current.challengeContent,r,l.signal);if(t())return;if(!n){if(2===r){e()&&$("idle");return}throw Error("No credential received")}let a=0===r?function(e){if("function"!=typeof e.toJSON)throw Error("Input2Passkey: PublicKeyCredential.toJSON is unavailable");let t=e.toJSON();return delete t.rawId,JSON.stringify(t)}(n):function(e){let t=e.response;if(!t)throw Error("Input2Passkey: assertion is missing a response");let r="function"==typeof e.toJSON?e.toJSON():{id:e.id,type:e.type,authenticatorAttachment:e.authenticatorAttachment??void 0,response:{clientDataJSON:tj(t.clientDataJSON),authenticatorData:tj(t.authenticatorData),signature:tj(t.signature),userHandle:t.userHandle?tj(t.userHandle):""},clientExtensionResults:"function"==typeof e.getClientExtensionResults?e.getClientExtensionResults():{}};return!r?.response||"object"!=typeof r.response||"userHandle"in r.response||(r.response.userHandle=""),"rawId"in r&&delete r.rawId,JSON.stringify(r)}(n);if(t()||!e())return;N.current.props.setForm("form",function(e){return e[1].set(N.current.name,a),e}),$("success"),tN=!0,U()}catch(n){if(t())return;if(2===r){e()&&$("idle"),tA(n)||A();return}if(1===r&&"SecurityError"===tx(n)&&e()){let e=M();if(e){let t;try{t=function(){if("u">typeof crypto){if("function"==typeof crypto.randomUUID)return crypto.randomUUID();if("function"==typeof crypto.getRandomValues){let e=new Uint8Array(16);crypto.getRandomValues(e);let t="";for(let r of e)t+=r.toString(16).padStart(2,"0");return t}}throw Error("[jf:Input2.Passkey] No CSPRNG available; cannot generate bridge request id")}()}catch(e){$("error"),A();return}let r=e.bridgeUrl.indexOf("#"),n=-1===r?e.bridgeUrl:e.bridgeUrl.slice(0,r),a=`${n}#req_id=${encodeURIComponent(t)}`,o=window.open(a,"_blank","popup,width=400,height=500");if(!o){$("error"),A();return}d=!0,x({...e,popup:o,requestId:t}),$("popup-bridge");return}}$(1===c||tN?"idle":"error"),tA(n)?E():A()}finally{!d&&(tU(i),e()&&(S.current=null))}}()});(0,y.useEffect)(function(){if(0===c){if(function(e){if(!e)return!1;if(3===e[4])return!0;let t=e[2]?.get("message");return"string"==typeof t&&t.trim().length>0}(N.current.props.form("form")))return void!function(e,t,r={}){let n=`jetfuel Input2.Passkey: ${t}`;e.reportError?.(Error(n),{source:"Input2.Passkey",reason:t,...r})}(N.current.runtime,"auto_skipped_form_error",{mode:N.current.mode});tN||D()}},[c,p,k,D]),(0,y.useEffect)(function(){return function(){F()}},[F]);let O=eD(function(e){e.preventDefault(),e.stopPropagation(),D()}),B=1===c||0===c&&tN;if(2===o)return null;if("popup-bridge"===b&&w)return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(t_,{popup:w.popup,bridgeOrigin:w.bridgeOrigin,rawChallenge:g??"",requestId:w.requestId,challengeAction:"verification",onSuccess:T,onError:P,onCancel:R}),u?(0,v.jsx)(j.div,{className:`jf-passkey-input-wrapper ${r}`,children:(0,v.jsx)(aQ,{el:u})}):null]});let L=(e.children?.length??0)>0;return"waiting"===b&&u?(0,v.jsx)(j.div,{className:`jf-passkey-input-wrapper ${r}`,children:(0,v.jsx)(aQ,{el:u})}):"success"===b&&f?(0,v.jsx)(j.div,{className:`jf-passkey-input-wrapper ${r}`,children:(0,v.jsx)(aQ,{el:f})}):"error"===b&&m&&!tN?(0,v.jsx)(j.div,{className:`jf-passkey-input-wrapper ${r}`,children:(0,v.jsx)(aQ,{el:m})}):B?(0,v.jsx)(j.button,{className:`jf-passkey-input-trigger ${r}`,disabled:"waiting"===b,onClick:O,type:"button",children:"waiting"===b?(0,v.jsx)(e2,{size:20}):L?eM(e):(0,v.jsx)(j.span,{children:function(e){switch(e){case 0:return"Create passkey";case 2:return"Use passkey";default:return"Continue with passkey"}}(o)})}):"waiting"===b?(0,v.jsx)(j.div,{className:`jf-passkey-input-wrapper ${r}`,children:(0,v.jsx)(j.div,{className:"jf-passkey-input-wrapper-default",children:(0,v.jsx)(e2,{size:20})})}):null},"Input2.Phone":function({p:e,mods:t}){let r=e.str("name")??"",n=e.str("placeholder")??"",a=e.str("countryCode")??"+1",o=e.bool("autofocus")??!1,i=e.bool("required")??!1,l=e.strList("allowedCountryCodes")??[],d=e.bool("countryCodePickerDisabled")??!1,s=e.action("onEnter"),c=e.enum("validateOn")??0,u=l.length>0?nS.filter(e=>l.includes(e.code)):nS,f=e.form("form")?.[1]?.get(r)??"",m=e.form("form")?.[2]?.get(r),g=(0,y.useRef)(null),p=(0,y.useRef)(null),h=(0,y.useRef)(null),b=(0,y.useRef)(null),$=e.form("form")?.[3]??"",w=(0,y.useRef)("");(0,y.useEffect)(function(){if($!==r){w.current===r&&(w.current="");return}w.current===r||(w.current=r,h.current?.contains(document.activeElement)||p.current?.focus())},[$,r]);let x=nS.find(e=>e.code===a)??nS[0],[_,k]=(0,y.useState)(""),[C,S]=(0,y.useState)(""),[N,U]=(0,y.useState)(x),[E,A]=(0,y.useState)(!1),[F,M]=(0,y.useState)(""),[I,T]=(0,y.useState)(-1),P=(0,y.useRef)([]),R=(0,y.useRef)(null),D=(0,y.useRef)(C),O=(0,y.useRef)(N),z=(0,y.useRef)(!1);(0,y.useEffect)(()=>{D.current=C},[C]),(0,y.useEffect)(()=>{O.current=N},[N]),(0,y.useEffect)(()=>()=>{b.current&&(clearTimeout(b.current),b.current=null)},[]);let X=e.formAtomId("form"),K=e1(r),G=e1(i),W=eD(function(){let e=K.current,t=nU(D.current,O.current.code,G.current);return{name:e,error:t?e9(t,p.current):void 0}});(0,y.useEffect)(function(){if(X)return B(X,W),function(){L(X,W)}},[X,W]);let[Y,H]=(0,y.useState)(null);if(f!==Y)if(H(f),f){let e=u.find(e=>f.startsWith(e.code));if(e){U(e);let t=f.substring(e.code.length).trim();k(t),S(nN(t,e.code))}else k(f),S(f)}else U(u.find(e=>e.code===a)??x),k(""),S("");let q=eD(function(e){let t=e?.restoreFocus??!0;A(!1),M(""),T(-1),t&&R.current?.focus()});(0,y.useEffect)(()=>{let e=e=>{g.current&&!g.current.contains(e.target)&&q({restoreFocus:!1})};return E&&document.addEventListener("mousedown",e),()=>{document.removeEventListener("mousedown",e)}},[E,q]);let V=(t,n,a,o)=>{let l=t.trim(),d=l.replace(/\D/g,""),s=""===d?"":l.startsWith("+")?`+${d}`:`${n}${d}`;H(s);let u=nU(t,n,i),f=a<=c,m=o??p.current;m?.setCustomValidity(f&&"badInput"===u?e9("badInput"):"");let g=u?e9(u,m):void 0;e.setForm("form",e=>(e[1].set(r,s),g?f&&e[2].set(r,g):e[2].delete(r),e))},J=e=>{U(e),A(!1),M(""),T(-1),S(nN(_,e.code)),V(_,e.code,2,p.current??void 0),p.current?.focus()},Z=u.filter(e=>e.name.toLowerCase().includes(F.toLowerCase())||e.code.includes(F));(0,y.useEffect)(function(){if(!E||I<0)return},[I,E]);let Q=`jf-phone-country-listbox-${r}`,ee=I>=0&&I<Z.length?`jf-phone-country-option-${r}-${I}`:void 0;return(0,v.jsxs)(j.label,{className:`jf-phone-input-wrapper ${t}`,"data-error":m?"":void 0,htmlFor:`jf-phone-input-${r}`,onFocus:()=>{b.current&&(clearTimeout(b.current),b.current=null),(e.form("form")?.[3]??"")!==r&&e.setForm("form",e=>(e[3]=r,e))},onBlur:e=>{let t=e.relatedTarget??document.activeElement;if(t&&h.current?.contains(t))return;b.current&&(clearTimeout(b.current),b.current=null);let r=()=>{b.current=null,V(p.current?.value??D.current,O.current.code,1,p.current??void 0)};if(1===c){b.current=setTimeout(r,1e3);return}r()},ref:h,children:[(0,v.jsxs)(j.div,{className:"jf-phone-country-picker",ref:g,children:[(0,v.jsxs)(j.button,{type:"button",ref:R,className:"jf-phone-country-button","aria-label":`Select country, currently ${N.name} ${N.code}`,"aria-haspopup":"listbox","aria-controls":E?Q:void 0,"aria-expanded":E,onClick:()=>{if(d)return;if(E)return void q({restoreFocus:!1});let e=Z.findIndex(e=>e.code===N.code);A(!0),T(e>=0?e:0)},disabled:d,children:[(0,v.jsx)(j.span,{"aria-hidden":"true",children:N.flag}),(0,v.jsx)(nE,{code:N.code}),!d&&(0,v.jsx)(j.svg,{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:(0,v.jsx)("path",{d:"M3 4.5L6 7.5L9 4.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]}),E&&(0,v.jsxs)(j.div,{className:"jf-phone-dropdown",onKeyDown:e=>{switch(e.key){case"Escape":e.preventDefault(),q();break;case"ArrowDown":e.preventDefault(),T(I<Z.length-1?I+1:0);break;case"ArrowUp":e.preventDefault(),T(I>0?I-1:Z.length-1);break;case"Home":e.preventDefault(),T(0);break;case"End":e.preventDefault(),T(Z.length-1);break;case"Enter":{e.preventDefault();let t=Z[I];t&&J(t);break}case"Tab":q({restoreFocus:!1})}},children:[(0,v.jsxs)(j.div,{className:"jf-phone-dropdown-search",children:[(0,v.jsx)(n_.A,{className:"jf-phone-search-icon",width:20,height:20,"aria-hidden":"true"}),(0,v.jsx)(j.input,{type:"text",className:"jf-phone-search-input",placeholder:"Search","aria-label":"Search countries",value:F,onChange:e=>{M(e.currentTarget.value),T(-1)},autoFocus:!0})]}),(0,v.jsxs)(j.div,{id:Q,className:"jf-phone-dropdown-list",role:"listbox","aria-activedescendant":ee,children:[Z.map((e,t)=>(0,v.jsxs)(j.button,{type:"button",id:`jf-phone-country-option-${r}-${t}`,role:"option","aria-selected":e.code===N.code,tabIndex:-1,className:`jf-phone-dropdown-item${t===I?" jf-phone-dropdown-item--highlighted":""}`,ref:e=>{P.current[t]=e},onMouseEnter:()=>T(t),onClick:()=>J(e),children:[(0,v.jsx)(j.span,{"aria-hidden":"true",children:e.flag}),(0,v.jsx)(j.span,{className:"jf-phone-country-name",children:e.name}),(0,v.jsx)(nE,{code:e.code})]},`${e.code}-${e.name}`)),0===Z.length&&(0,v.jsx)(j.div,{className:"jf-phone-dropdown-empty",children:"No countries found"})]})]})]}),(0,v.jsx)(j.div,{className:"jf-phone-input-separator"}),(0,v.jsx)(j.input,{ref:p,type:"tel",autoFocus:o,inputMode:"tel",id:`jf-phone-input-${r}`,name:r,autoComplete:"tel",className:"jf-phone-input",onPaste:()=>{z.current=!0},onInput:e=>{let t=e.currentTarget.value,r=e.nativeEvent.inputType,n=z.current||"insertReplacementText"===r||!r;z.current=!1;let a=function(e,t){if(!e.startsWith("+"))return null;let r=e.slice(1).replace(nk,"");if(0===r.length)return null;for(let n=Math.min(r.length,4);n>=1;n--){let a=`+${r.slice(0,n)}`;if(0===r.slice(n).length)continue;let o=t.find(e=>e.code===a);if(o){let t=0;for(let r=1;r<e.length;r++){let a=e[r];if(!a)break;if(/\d/.test(a)&&(t+=1)===n)return{country:o,remaining:e.slice(r+1)}}return{country:o,remaining:""}}}return null}(t,u);if(a){U(a.country),k(a.remaining),S(nN(a.remaining,a.country.code)),V(a.remaining,a.country.code,2,e.currentTarget);return}if(n&&!t.startsWith("+")){let r=function(e,t,r){let n=e.replace(nk,"");if(n.length<7)return null;function a(e){try{let r=nx(`+${e}`);if(!r?.isValid())return null;let n=`+${r.countryCallingCode}`,a=r.country?nC[r.country]:null,o=a?t.find(e=>e.code===n&&e.name===a)??t.find(e=>e.code===n):t.find(e=>e.code===n);if(!o)return null;return{country:o,nationalNumber:r.nationalNumber}}catch{return null}}let o=a(n);return o||(r?a(r.replace(nk,"")+n):null)}(t,u,N.code);if(r){U(r.country),k(r.nationalNumber),S(nN(r.nationalNumber,r.country.code)),V(r.nationalNumber,r.country.code,2,e.currentTarget);return}}k(t),S(nN(t,N.code)),V(t,N.code,2,e.currentTarget)},onKeyDown:e=>{"Enter"===e.key&&s&&s()},onInvalid:e=>{V(e.currentTarget.value,N.code,0,e.currentTarget)},placeholder:n,"aria-label":n||"Phone number","aria-invalid":!!m||void 0,value:C,required:i})]})},"Input2.PreludeToken":function({p:e,mods:t}){let r=e.str("name")??"",n=e.str("sdkKey")??"",a=e.str("refreshNonce"),o=Math.max(0,e.int("ttlMs")??0),i=Math.max(0,e.int("retryCount")??0),l=Math.max(0,e.int("retryDelayMs")??500),d=e.action("onInputCompletion"),s=e.action("onError"),c=e.form("form")?.[1]?.get(r)??"",u=e1(r),f=e1(n),m=JSON.stringify([r,n,a??null??""]),g=(0,y.useRef)(m),p=e1(o),h=e1(i),b=e1(l),$=(0,y.useRef)(0),w=(0,y.useRef)(null),x=(0,y.useRef)(null),_=(0,y.useRef)(null),k=(0,y.useRef)(null),C=(0,y.useRef)(!0),S=eD(function(){d?.()}),N=eD(function(){s?.()}),U=eD(function(){_.current&&(clearTimeout(_.current),_.current=null)}),E=eD(function(){k.current&&(clearTimeout(k.current),k.current=null)}),A=eD(function(){x.current=null;let t=u.current;t&&e.setForm("form",function(e){return e[1].set(t,""),e})}),F=eD(function(e,t){return!C.current||$.current!==e||g.current!==t});function M(e){w.current?.id===e&&(w.current=null)}async function I(t,r,n){try{let n=await nF(f.current);if(F(t,r))return;if(!n)throw Error("Input2PreludeToken: Empty token");let a=Date.now();x.current={key:r,issuedAt:a},e.setForm("form",function(e){return e[1].set(u.current,n),e}),function(e,t){U();let r=p.current;if(!r)return;let n=Math.max(0,r-(Date.now()-t));0===n?T("ttl"):_.current=setTimeout(function(){C.current&&x.current?.key===e&&T("ttl")},n)}(r,a),S(),M(t)}catch{if(F(t,r))return;if(n<h.current){var a;return void(k.current=setTimeout(function(){k.current=null,I(t,r,n+1)},(a=b.current,a*2**n)))}N(),M(t)}}let T=eD(function(e){if(!u.current||!f.current){E(),U(),A();return}E(),U(),A();let t=$.current+1;$.current=t;let r=g.current;w.current={id:t,key:r},I(t,r,0)});return(0,y.useEffect)(function(){g.current=m,T("mount")},[m,T]),(0,y.useEffect)(function(){if("u">typeof window)return window.addEventListener("pageshow",e),function(){window.removeEventListener("pageshow",e)};function e(e){e.persisted&&T("pageshow")}},[T]),(0,y.useEffect)(function(){return function(){C.current=!1,E(),U(),w.current=null}},[E,U]),(0,v.jsx)(j.input,{type:"hidden",name:r,value:c??"",className:t})},"Input2.RemoteAsYouType":function({p:e,el:t}){let r=ec(),n=t?.dom?.runtime??r?.Runtime??null,[a,o]=(0,y.useState)(!1),[i,l]=(0,y.useState)(null),d=(0,y.useRef)(""),s=(0,y.useRef)(0),c=(0,y.useRef)(null),u=(0,y.useRef)(!0),f=(0,y.useCallback)(function(){null!=c.current&&(clearTimeout(c.current),c.current=null)},[]),m=eD(function(){if(!n)return;let{src:t,fieldsJson:r,cacheKey:a}=nM(e);if(!t||a===d.current)return;let i=++s.current;d.current=a,o(!0);let c=new Map(JSON.parse(r));n.net.httpPOST(t,c).then(function(e){if(u.current&&i===s.current){if(e.data){let t=ei(n);t.session().onChunk(new Uint8Array(e.data)),t.root.value&&l(t.root.value)}o(!1)}},function(e){u.current&&i===s.current&&o(!1)})}),g=eD(function(){let t=e.int("debounceMs")??100;c.current,f(),c.current=setTimeout(function(){c.current=null,m()},t)}),{cacheKey:p}=nM(e),h=function(e){let t=e.form("form");if(!t)return!1;let r=e.int("minChars")??2,n=e.strList("onlyFields"),a=t[1];return(n.length>0?n:[...a.keys()]).some(e=>(a.get(e)??"").length>=r)}(e);return((0,y.useEffect)(function(){if(n){if(!h){f(),d.current="";let e=!1;return Promise.resolve().then(()=>{e||(l(null),o(!1))}),()=>{e=!0}}p===d.current||g()}},[p,h,n,f,g]),(0,y.useEffect)(function(){return function(){u.current=!1,f()}},[f]),r&&n)?a&&!i?e.element("loading")?(0,v.jsx)(aQ,{el:e.element("loading")}):(0,v.jsx)(j.div,{className:"flex h-full w-full items-center justify-center p-4",children:(0,v.jsx)(e2,{size:20})}):i?(0,v.jsx)(aQ,{el:i}):null:null},"Input2.SSO":function({p:e,mods:t,el:r}){let n=e.str("name")??"",a=e.enum("provider")??0,o=e.action("onInputCompletion"),i=e.action("onCancel"),l=e.bool("disabled")??!1,d=null==a?null:nL[a],s=d?.defaultConfig??{},c=e.strDict("providerConfig")??{},u={...s,...c},f=JSON.stringify(Object.entries(u).filter(([,e])=>void 0!==e).toSorted(([e],[t])=>e.localeCompare(t))),m=l?{opacity:.5,pointerEvents:"none"}:void 0,g=(0,y.useRef)(null),p=(0,y.useRef)(null),h=nP(p,e,u.text??"continue_with"),b=(0,y.useRef)(null),$=eD(()=>{i?.()}),w=eD(t=>{let r=b.current;if(!r)return void $();try{let a=r.mapResponse(t);e.setForm("form",e=>(e[1].set(n,a),e)),o?.()}catch{$()}}),x=eD(e=>{$()});(0,y.useEffect)(()=>{if(null==a||!d)return void $();let e=d.create({viewRef:0===a?g:void 0,onResponse:w,onError:x,...u});b.current=e;let t=e.setup();return()=>{t(),b.current=null}},[a,f,d,w,x,$]);let _=(0,y.useCallback)(()=>{l||b.current?.start?.()},[l]);return null!=a&&d?0===a?(0,v.jsx)(nR,{hitRef:g,chromeRef:p,label:h,mods:t,style:m,children:eM(r)}):(0,v.jsx)(j.button,{className:t,type:"button",onClick:_,style:m,children:eM(r)}):null},Item:function({mods:e}){let t=(0,y.useContext)(eR);return(0,v.jsx)(j.span,{className:e,children:t})},Label:aW,Link:function({el:e,p:t,mods:r}){let{Runtime:n}=ec(),a=t.strDict("scribe:press"),o=aJ(),i=ec()?.Analytics,l=t.url("url")??"",d=(0,y.useMemo)(()=>n7(l),[l]),s=(0,y.useCallback)(e=>{if(e.stopPropagation(),a){let e=aZ("click",{...o,...a});i?.scribe(e)}if(d){e.preventDefault();let t=ae(l);n.history.push(t)}},[i,o,a,l,n,d]),c=!d;return(0,v.jsx)(j.a,{onClick:s,className:`flex ${r} cursor-pointer`,href:l,target:c?"_blank":void 0,rel:c?"noopener noreferrer":void 0,children:eM(e)})},List:function({el:e,mods:t}){return(0,v.jsx)(j.div,{className:` ${t}`,children:eM(e,nq)})},List2:function({el:e,p:t,mods:r}){let n=t.str("cursor:top"),a=t.str("cursor:bottom"),[o,i]=(0,y.useState)(()=>new Set([a||"init"])),[l,d]=(0,y.useState)(!1),[s,c]=(0,y.useState)(a||"init"),[u,f]=(0,y.useState)(n||null),[m,g]=(0,y.useState)({}),[p,h]=(0,y.useState)(0),b=(0,y.useRef)(null),$=(0,y.useRef)(null),w=(0,y.useRef)(null),x=t.url("feed"),_=e1(x),k=t.element("header"),C=t.element("footer"),[S,N]=(0,y.useState)(x),[U,E]=(0,y.useState)(a),[A,F]=(0,y.useState)(n);if(x!==S||a!==U||n!==A){N(x),E(a),F(n);let e=x?nV.get(x):null;if(e)g(e.feedItems),i(e.pages),c(e.bottomCursor),f(e.topCursor),h(e=>e+1);else{let e=a||"init";c(e),f(n||null),i(new Set([e])),g({}),d(!1),h(0)}}return(0,y.useEffect)(()=>{if(!_.current||!e.dom.runtime||l||!s||!o.has(s))return;let t=x?nV.get(x):null;t?.feedItems[s]||(async()=>{let t=_.current,r=`${t}${"init"===s?"":`&cursor=${s}`}`;try{d(!0);let n=e.dom.runtime;if(!n)return;let a=ei(n),i=a.session(),l=await n.net.httpGet(r);if(l.data&&i.onChunk(new Uint8Array(l.data)),_.current!==t)return;if(a.root.value){let e=H(a.root.value).str("cursor:bottom")||"",r=H(a.root.value).str("cursor:top")||"";if(c(e),r&&f(r),g(e=>({...e,[s]:a.root.value})),t){let n={...nV.get(t)?.feedItems,[s]:a.root.value};nV.set(t,{feedItems:n,pages:new Set(o),bottomCursor:e,topCursor:r})}}}catch{}finally{d(!1)}})()},[o]),(0,y.useEffect)(()=>()=>{x&&window.scrollY>0&&nJ.set(x,window.scrollY)},[x]),(0,y.useEffect)(()=>{let e=()=>{x&&window.scrollY>0&&nJ.set(x,window.scrollY)};return window.addEventListener("scroll",e,{passive:!0}),()=>{window.removeEventListener("scroll",e)}},[x]),(0,y.useEffect)(()=>{let e=x?nJ.get(x):null;e&&e>300&&setTimeout(()=>{e&&e>300&&window.scrollTo({top:e})},0)},[x,m]),(0,y.useEffect)(()=>{let e=$.current;if(!e)return;let t=new IntersectionObserver(e=>{e[0]?.isIntersecting&&!l&&s&&!o.has(s)&&i(e=>new Set([...e,s]))},{rootMargin:"200px"});return t.observe(e),()=>{t.disconnect()}},[s,l,o]),(0,y.useEffect)(()=>{let e=w.current;if(!e)return;let t=new IntersectionObserver(e=>{e[0]?.isIntersecting&&!l&&u&&o.has(u)},{rootMargin:"200px"});return t.observe(e),()=>{t.disconnect()}},[u,l,o]),(0,v.jsxs)(j.div,{ref:b,className:r,children:[k&&(0,v.jsx)(aQ,{el:k}),(0,v.jsx)(j.div,{className:"list-static-items",children:eM(e,nQ)}),(0,v.jsx)(j.div,{className:"list-feed-items",children:Array.from(o).map(e=>{let t=m[e];return t?(0,v.jsx)(j.div,{className:"feed-page",children:eM(t,nQ)},`${e}-${p}`):(0,v.jsx)(j.div,{},e)})}),l&&(0,v.jsx)(j.div,{className:"p-4",children:(0,v.jsx)(e2,{size:20})}),C&&(0,v.jsx)(aQ,{el:C}),(0,v.jsx)(j.div,{ref:$,style:{height:"10px",width:"100%"}})]})},LoadingProgress:function({p:e,mods:t}){let r=e.int("duration")??3,n=e.action("completion")??aU,[a,o]=(0,y.useState)(0),i=(0,y.useRef)(null),l=(0,y.useRef)(null),d=(0,y.useRef)(!1);return(0,y.useEffect)(()=>{let e=1e3*r,t=r=>{null===i.current&&(i.current=r);let a=Math.min((r-i.current)/e,1);o(a),a<1?l.current=requestAnimationFrame(t):d.current||(d.current=!0,n())};return l.current=requestAnimationFrame(t),()=>{null!==l.current&&cancelAnimationFrame(l.current)}},[r,n]),(0,v.jsx)(j.div,{className:`jf-loading-progress ${t}`,children:(0,v.jsx)(j.div,{className:"jf-loading-progress-bar",style:{transform:`scaleX(${a})`}})})},Markdown:aW,Menu:aW,Nav:function({el:e,p:t,mods:r}){let n=ec(),a=n?.Runtime,o=t.str("to")??"",i=o.startsWith("/")?o.slice(1):o,l=t.strDict("scribe:press"),d=aJ(),s=n?.Analytics,c=(0,y.useRef)(null),u=(0,y.useCallback)(()=>{if(l){let e=aZ("click",{...d,...l});s?.scribe(e)}i&&a&&(":back"===i?a.history.goBack():":dismiss"===i?a.removeCover():a.history.push(`/i/jf/${i}`))},[s,d,l,i,a]),f=(0,y.useCallback)(e=>{e.stopImmediatePropagation()},[]),m=(0,y.useCallback)(e=>{e.stopPropagation(),u()},[u]);return((0,y.useEffect)(()=>{let e=c.current;if(!e)return;let t=e=>{e.stopImmediatePropagation(),e.preventDefault(),f(e)},r=e=>{e.stopImmediatePropagation(),e.preventDefault(),m(e)};return e.addEventListener("mousedown",t),e.addEventListener("mouseup",r),()=>{e.removeEventListener("mousedown",t),e.removeEventListener("mouseup",r)}},[f,m]),n&&a)?(0,v.jsx)(j.button,{ref:c,className:`flex ${r}`,type:"button",tabIndex:0,onKeyDown:e=>{e.stopPropagation(),("Space"===e.code||"Enter"===e.code)&&u()},children:eM(e)}):(0,v.jsx)(j.div,{className:r,children:"Can't find runtime"})},Overlay:aY,Page:n0,"Page.Section":n0,Pager:function({p:e,el:t,mods:r}){let n=e.int("activePage")??0,a=function(e){let t=[];for(let r of e.children){let n=e.dom.el(r);void 0!==n&&t.push(n)}return t}(t);return a?(0,v.jsx)(j.div,{className:r,children:a[n]&&(0,v.jsx)(aQ,{el:a[n]})}):null},ParticleChaos:aW,Popover:function({el:e,p:t,mods:r}){let n=ec(),a=n?.Runtime,o=t.element("popover"),i=t.bool("blurBackground")??!0,l=(0,y.useRef)(null),d=(0,y.useRef)(null);(0,y.useEffect)(()=>{let e=()=>{l?.current&&d?.current&&ar(l.current,d.current)},t=eW(e,250);return e(),window.addEventListener("resize",t),()=>{window.removeEventListener("resize",t)}},[]);let[s,c]=(0,y.useState)(!1);(0,y.useEffect)(()=>{if(!l.current)return;let e=l.current.closest(".content-visibility-auto");if(e){let t=s?"visible":"auto";e.style.setProperty("--popover-active",t)}},[s]);let u=(0,y.useCallback)(e=>{e.stopPropagation(),!a||l?.current&&d?.current&&(ar(l.current,d.current),c(!s),a.addCover(()=>{e.stopPropagation(),c(!1)}))},[a,s]),f=(0,y.useCallback)(()=>{a?.removeCover()},[a]);return n&&a?(0,v.jsxs)(v.Fragment,{children:[s&&(0,v.jsx)(j.div,{className:"fixed top-0 left-0 z-10 h-screen w-screen",onClick:f}),(0,v.jsxs)(j.div,{className:"relative",children:[(0,v.jsx)(j.button,{ref:l,type:"button",onClick:u,className:`flex flex-col ${r} h-full w-full`,children:eM(e)}),o&&(0,v.jsx)(j.div,{ref:d,className:`absolute z-10 min-w-max rounded-xl drop-shadow-lg ${i?"backdrop-blur-2xl":"bg-transparent"} ${s?"":"invisible"}`,children:(0,v.jsx)(aQ,{el:o})})]})]}):(0,v.jsx)(j.div,{children:"Runtime not available"})},Rect:aH,RelativeTime:function({p:e,mods:t}){let r=e.date("time")??new Date,n=e.enum("relativeStyle")??1,a=e.enum("relativeNumeric")??1,o=e.enum("relativeUnit"),i=!e.bool||(e.bool("animate")??!0),l=e.str?e.str("locale")??void 0:void 0,[d,s]=(0,y.useState)(()=>Date.now());(0,y.useEffect)(()=>{if(!i)return;let e=0;if((e=void 0===o?36e5>Math.abs(r.getTime()-d)?6e4:3e5:function(e){switch(e){case 0:return 1e3;case 1:return 5e3;case 2:default:return 6e4;case 3:return 18e5;case 4:return 108e5;case 5:return 432e5;case 6:return 864e5}}(o??0))<=0)return;let t=setInterval(()=>s(Date.now()),e);return()=>clearInterval(t)},[i,o,r,d]);let c=(0,y.useMemo)(()=>{let e=0===n?"long":2===n?"narrow":"short";try{return new Intl.RelativeTimeFormat(l,{style:e,numeric:0===a?"always":"auto"})}catch{return null}},[n,a,l]),u=(0,y.useMemo)(()=>{let e,t=r.getTime()-d;if(3===n){let e;return(e=Math.abs(t))<6e4?`${Math.max(0,Math.floor(e/1e3))}s`:e<36e5?`${Math.floor(e/6e4)}m`:e<864e5?`${Math.floor(e/36e5)}h`:e<6048e5?`${Math.floor(e/864e5)}d`:e<2630016e3?`${Math.floor(e/6048e5)}w`:e<315576e5?`${Math.floor(e/2630016e3)}mo`:`${Math.floor(e/315576e5)}y`}if(!c)return"";if(void 0!==o){let e=Math.floor(t/function(e){switch(e){case 0:default:return 1e3;case 1:return 6e4;case 2:return 36e5;case 3:return 864e5;case 4:return 6048e5;case 5:return 2630016e3;case 6:return 315576e5}}(o??0)),r=0===o?"second":1===o?"minute":2===o?"hour":3===o?"day":4===o?"week":5===o?"month":"year";return c.format(e,r)}let a=(e=Math.abs(t))<6e4?{unit:"second",value:Math.floor(t/1e3)}:e<36e5?{unit:"minute",value:Math.floor(t/6e4)}:e<864e5?{unit:"hour",value:Math.floor(t/36e5)}:e<6048e5?{unit:"day",value:Math.floor(t/864e5)}:e<2630016e3?{unit:"week",value:Math.floor(t/6048e5)}:e<315576e5?{unit:"month",value:Math.floor(t/2630016e3)}:{unit:"year",value:Math.floor(t/315576e5)};return c.format(a.value,a.unit)},[c,n,o,r,d]);return(0,v.jsx)(j.div,{className:t,children:u})},Remote:function({p:e,el:t}){let r=e.url("src")??"",n=e.int("autoRefreshSeconds")??0,a=eM(t);return(0,v.jsx)(n3,{url:r,refreshIntervalSeconds:n,...a.length>0?{placeholder:a}:{}})},RichText:function({p:e,mods:t}){let r=e.richtext("text")??[],n=e.int("maxLines"),a=e.bool("showMore"),o=(0,y.useRef)(null),[i,l]=(0,y.useState)(),d=ec(),s=d?.Runtime,c=(0,y.useMemo)(()=>s?.history,[s]),u=(0,y.useCallback)((e,t,r,n)=>{if(e.preventDefault(),e.stopPropagation(),!c)return;let a=t;if(!a&&r&&n)switch(r){case 2:a=`${aT}/hashtag/${n.replace("#","")}`;break;case 3:a=`${aT}/${n.replace("@","")}`;break;case 4:a=`${aT}/search?q=${encodeURIComponent(n)}`}if(a)if(a.startsWith("twitter://jf/")){let e=a.slice(10);c.push(`/i/${e}`)}else if(a.startsWith(aT)){let e=a.slice(aT.length);c.push(e)}else if(a.startsWith(aI)){let e=a.slice(aI.length);c.push(e)}else"u">typeof window&&(window.location.href=a)},[c]),f=(0,y.useCallback)(()=>{o.current&&l(o.current.scrollHeight>o.current.clientHeight)},[l]);if((0,y.useEffect)(()=>(f(),window.addEventListener("resize",f),()=>{window.removeEventListener("resize",f)}),[f]),!d||!s)return(0,v.jsx)(j.div,{className:t,children:"Can't find runtime"});let m=!1===i?"":aM(n);return(0,v.jsxs)(j.div,{className:`flex flex-col overflow-hidden ${t}`,children:[(0,v.jsx)(j.div,{ref:o,className:`flex-col overflow-hidden ${m}`,children:r.map((e,t)=>{if(0===e[0])return(0,v.jsx)(j.span,{children:e[1]},`${t} - ${e[0]}`);if(1===e[0]&&e[2])return(0,v.jsx)(j.span,{className:"cursor-pointer text-sky-500 hover:underline",onClick:t=>u(t,e[2]||""),children:e[1]},`${t} - ${e[0]}`);if(2===e[0])return(0,v.jsx)(j.span,{className:"cursor-pointer text-blue-500 hover:underline",onClick:t=>u(t,"",e[0],e[1]),children:e[1]},`${t} - ${e[0]}`);if(3===e[0])return(0,v.jsx)(j.span,{className:"cursor-pointer text-blue-500 hover:underline",onClick:t=>u(t,"",e[0],e[1]),children:e[1]},`${t} - ${e[0]}`);if(4===e[0])return(0,v.jsx)(j.span,{className:"cursor-pointer text-blue-500 hover:underline",onClick:t=>u(t,"",e[0],e[1]),children:e[1]},`${t} - ${e[0]}`);else if(5===e[0])return(0,v.jsx)(j.span,{className:"font-bold",children:e[1]},`${t} - ${e[0]}`);else if(6===e[0])return(0,v.jsx)(j.span,{className:"italic",children:e[1]},`${t} - ${e[0]}`);else if(255===e[0])return(0,v.jsx)(j.br,{},`${t} - ${e[0]}`);else return(0,v.jsx)(j.span,{children:e[1]},`${t} - ${e[0]}`)})}),i&&a&&(0,v.jsx)(j.button,{type:"button",className:"w-fit text-[rgb(29,155,240)] hover:underline",onClick:()=>{l(!1)},children:"Show more"})]})},"RichText.Icon":function({p:e,mods:t}){let r=e.enum("key")??-1,n=(-1===r?void 0:aC[r])??"",a=e.int("size")??24,o=e.element("hover")??null,i=e.element("tooltip")??null,l=e.url("link")??"",[d,s]=(0,y.useState)(!1),[c,u]=(0,y.useState)(!1),[f,m]=(0,y.useState)(0),[g,p]=(0,y.useState)(0),h=ec();if(!h||!h.Runtime)return(0,v.jsx)(j.div,{className:t,children:"Can't find runtime"});let{Runtime:b}=h,$="https://x.com",w="https://twitter.com",x=aN[n]??ak.A;return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.span,{className:t,onMouseEnter:e=>{s(!0),m(e.clientY),p(e.clientX)},onMouseMove:e=>{m(e.clientY),p(e.clientX)},onMouseLeave:()=>{s(!1)},onClick:e=>{if(u(!c),e.preventDefault(),e.stopPropagation(),l)if(l.startsWith("twitter://jf/")){let e=l.slice(10);b.history.push(`/i/${e}`)}else if(l.startsWith(w)){let e=l.slice(w.length);b.history.push(e)}else if(l.startsWith($)){let e=l.slice($.length);b.history.push(e)}else window&&(window.location.href=l)},children:(0,v.jsx)(x,{width:a,height:a,className:"inline-block"})}),o&&(0,v.jsx)(aE,{element:(0,v.jsx)(aQ,{el:o}),isHovered:d,y:f,x:g}),i&&(0,v.jsx)(aA,{element:(0,v.jsx)(aQ,{el:i}),isActive:c,y:f,x:g,setIsActive:u})]})},"RichText.Text":function({mods:e,p:t}){let r=ec(),n=t.str("t")??"",a=t.element("hover")??null,o=t.element("tooltip")??null,i=t.url("link")??"",l=t.action("action")??null,d=(0,y.useMemo)(()=>n7(i),[i]),[s,c]=(0,y.useState)(!1),[u,f]=(0,y.useState)(!1),[m,g]=(0,y.useState)(0),[p,h]=(0,y.useState)(0),b=e=>{a&&(f(!0),g(e.clientY),h(e.clientX))},$=e=>{a&&(g(e.clientY),h(e.clientX))},w=()=>{a&&f(!1)};if(!r||!r.Runtime)return(0,v.jsx)(j.div,{className:e,children:"Can't find runtime"});let{Runtime:x}=r,_=e=>{if(c(!s),e.stopPropagation(),l&&l(),i&&d){e.preventDefault();let t=ae(i);x.history.push(t)}},k=i&&!d;return(0,v.jsxs)(v.Fragment,{children:[a&&(0,v.jsx)(aE,{element:(0,v.jsx)(aQ,{el:a}),isHovered:u,y:m,x:p}),o&&(0,v.jsx)(aA,{element:(0,v.jsx)(aQ,{el:o}),isActive:s,y:m,x:p,setIsActive:c}),i?(0,v.jsx)(j.a,{className:e,style:l?{cursor:"pointer"}:void 0,onMouseEnter:b,onMouseMove:$,onMouseLeave:w,onClick:_,href:i,target:k?"_blank":void 0,rel:k?"noopener noreferrer":void 0,children:n}):(0,v.jsx)(j.span,{className:e,style:l||i?{cursor:"pointer"}:void 0,onMouseEnter:b,onMouseMove:$,onMouseLeave:w,onClick:_,children:n})]})},"RichText.Time":function({p:e,mods:t}){let r=ay(),n=aR("date"),a=aR("time"),o=aR("prettyDate"),i=aR("dateWithoutYear"),l=aD(),d=e.date("t")??new Date,s=e.enum("format")??0,c=e.element("hover")??null,u=e.element("tooltip")??null,f=e.url("link")??"",m=e.str("customFormat")??"",[g,p]=(0,y.useState)(!1),[h,b]=(0,y.useState)(0),[$,w]=(0,y.useState)(0),[x,_]=(0,y.useState)(!1),k=0===s,[C,S]=(0,y.useState)(()=>Date.now());(0,y.useEffect)(()=>{if(!k)return;let e=setInterval(()=>S(Date.now()),6e4);return()=>clearInterval(e)},[k]);let N=ec();if(!N||!N.Runtime)return(0,v.jsx)(j.div,{className:t,children:"Can't find runtime"});let{Runtime:U}=N,E="https://x.com",A="https://twitter.com";if(5===s||6===s||7===s||8===s||9===s||10===s||11===s)return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(aO,{format:s,mods:t,time:d}),c&&(0,v.jsx)(aE,{element:(0,v.jsx)(aQ,{el:c}),isHovered:g,y:h,x:$})]});let F=(C-d.getTime())/1e3,M=Math.abs(F),I=F<0,T=I?1:-1,P=(()=>{switch(s){case 2:return n.format(d);case 1:return a.format(d);case 3:return o.format(d);case 0:return(()=>{if(l){if(M<60){let e=Math.floor(M);return l.format(T*e,"second")}if(M<3600){let e=Math.floor(M/60);return l.format(T*e,"minute")}if(M<86400){let e=Math.floor(M/3600);return l.format(T*e,"hour")}if(M<259200){let e=Math.floor(M/3600/24);return l.format(T*e,"day")}}else{let e=I?"in ":"",t=I?"":" ago";if(M<60)return"now";if(M<3600){let r=Math.floor(M/60);return`${e}${r}m${t}`}if(M<86400){let r=Math.floor(M/3600);return`${e}${r}h${t}`}if(M<259200){let r=Math.floor(M/3600/24);return`${e}${r}d${t}`}}return d.getFullYear()===new Date().getFullYear()?i.format(d):n.format(d)})();case 12:if(!m)return n.format(d);let e=(e,t)=>e.toString().padStart(t,"0"),t={YYYY:d.getFullYear().toString(),YY:d.getFullYear().toString().slice(-2),MMMM:d.toLocaleString(r,{month:"long"}),MMM:d.toLocaleString(r,{month:"short"}),MM:e(d.getMonth()+1,2),DD:e(d.getDate(),2),dddd:d.toLocaleString(r,{weekday:"long"}),ddd:d.toLocaleString(r,{weekday:"short"}),HH:e(d.getHours(),2),mm:e(d.getMinutes(),2),ss:e(d.getSeconds(),2)},c=m;for(let[e,r]of Object.entries(t))c=c.replace(e,r);return c;default:return""}})();return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.span,{className:t,onMouseEnter:e=>{p(!0),b(e.clientY),w(e.clientX)},onMouseMove:e=>{b(e.clientY),w(e.clientX)},onMouseLeave:()=>{p(!1)},onClick:e=>{if(_(!x),e.preventDefault(),e.stopPropagation(),f)if(f.startsWith("twitter://jf/")){let e=f.slice(10);U.history.push(`/i/${e}`)}else if(f.startsWith(A)){let e=f.slice(A.length);U.history.push(e)}else if(f.startsWith(E)){let e=f.slice(E.length);U.history.push(e)}else window&&(window.location.href=f)},children:P}),c&&(0,v.jsx)(aE,{element:(0,v.jsx)(aQ,{el:c}),isHovered:g,y:h,x:$}),u&&(0,v.jsx)(aA,{element:(0,v.jsx)(aQ,{el:u}),isActive:x,y:h,x:$,setIsActive:_})]})},RichText2:function({el:e,mods:t,p:r}){let n=r.int("maxLines"),a=r.bool("rtl")??!1;return(0,v.jsx)(j.div,{dir:a?"rtl":"",className:`inline-flex ${t}`,children:(0,v.jsx)(j.p,{className:`max-w-full ${aM(n)}`,children:eM(e,aP)})})},ShareLink:function({p:e,el:t,mods:r}){let n=e.url("url")??"",a=e.enum("target"),o=e.bool("dismissOnClick")??!1,i=e.action("on:press"),l=ec(),d=l?.Runtime,s=e.strDict("scribe:press"),c=aJ(),u=l?.Analytics,f=(0,y.useCallback)(e=>{if(!s)return;let t=aZ(e,{...c,...s});u?.scribe(t)},[s,c,u]),m=(0,y.useCallback)(e=>{try{navigator.share&&(navigator.share({url:e}),f("share"))}catch{f("share_error")}},[f]),g=(0,y.useCallback)(e=>{if(e.preventDefault(),e.stopPropagation(),d){switch(a){case 0:f("share_via_tweet"),d.history.push({state:{text:n},pathname:"/compose/post"});break;case 7:f("share_via_dm"),d.history.push({state:{text:n},pathname:"/messages/compose"});break;case 8:default:m(n);break;case 9:f("copy_link"),navigator.clipboard.writeText(n)}i&&i(),o&&d.removeCover()}},[d,a,n,f,m,o,i]);return l&&d?(0,v.jsx)(j.div,{className:`flex cursor-pointer ${r}`,onClick:e=>g(e),children:eM(t)}):(0,v.jsx)(j.div,{className:r,children:"Can't find runtime"})},Sheet:function({el:e,p:t,mods:r}){let[n,a]=(0,y.useState)(!1),o=(0,y.useRef)(null),i=t.element("content");return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.button,{ref:o,className:r,onClick:e=>{e.stopPropagation(),a(!0),o.current?.focus()},type:"button",children:eM(e)}),i&&(0,v.jsx)(at,{showModal:n,setShowModal:a,children:(0,v.jsx)(aQ,{el:i})})]})},SignupArkoseSecurityChallenge:aq,Space:aH,Spinner:function({p:e,mods:t}){let r=e.int("size")??12;return(0,v.jsx)(e2,{size:r,mods:t})},StoryPager:({el:e,p:t})=>{let r=eM(e),n=t.int("initialIndex")??0;return(0,v.jsx)(ai,{children:(0,v.jsx)(j.div,{className:"h-full w-full flex justify-center items-center",children:(0,v.jsx)(ap,{initialIndex:n,children:r})})})},"StoryPager.Element":function({el:e,mods:t}){return(0,v.jsx)(j.div,{className:`flex w-full h-full ${t}`,children:eM(e)})},"StoryPager.Story":({el:e,p:t})=>{let r=t.int("index")??0,n=eM(e),{initializeStoryElements:a,navigateElement:o,navigateStoryWithTransition:i,storyPagerState:l}=al(),d=l.stories[r],{setTracksFinished:s,tracksFinished:c}=a9();(0,y.useEffect)(()=>{if(c){let e=l.stories[l.activeStory];e&&(e.activeElement===e.elements.length-1?i(1):o(1),s?.(!1))}},[o,i,s,l.activeStory,l.stories,c]),aa(()=>{a(n?.length||0,r)});let u=n[d?.activeElement??0],f=n[(d?.activeElement??0)+1];return n&&d?(0,v.jsxs)(j.div,{className:"h-full w-full",children:[(0,v.jsx)(j.div,{className:"z-101 absolute top-0 h-8 flex flex-row gap-1 items-center justify-center py-2 px-4 w-full",children:n.map((e,t)=>(0,v.jsx)(ad,{isActive:t===d?.activeElement,isComplete:t<d?.activeElement},t))}),u,(0,v.jsx)(a5,{isFocused:!1,children:f})]}):null},Text:function({p:e,mods:t}){let r=e.str("t"),n=e.int("numberOfLines"),a=function(e){switch(e){case 0:case 2:default:return"";case 1:return"jf-truncate-start";case 3:return"jf-truncate-end"}}(e.enum("truncate")??0),o=a?"":aM(n);return(0,v.jsx)(j.div,{className:`text-text ${t}`,children:(0,v.jsx)(j.p,{className:`${o}${a}`,children:r})})},TiledView:aW,Time:function({p:e,mods:t}){let r=e.date("time")??new Date,n=e.enum("format")??0,a=e.str("customFormat")??"",o=ay(),i=aR("date"),l=aR("time"),d=aR("prettyDate"),s=aR("dateWithoutYear"),c=aD(),u=5===n||6===n||7===n||8===n||9===n||10===n||11===n,f=0===n,[m,g]=(0,y.useState)(()=>Date.now());if((0,y.useEffect)(()=>{if(!f)return;let e=setInterval(()=>g(Date.now()),6e4);return()=>clearInterval(e)},[f]),u)return(0,v.jsx)(aB,{format:n,mods:t,time:r});let p=(m-r.getTime())/1e3,h=(()=>{switch(n){case 2:return i.format(r);case 1:return l.format(r);case 3:return d.format(r);case 0:if(c){if(60>Math.abs(p))return c.format(-Math.floor(p),"second");if(3600>Math.abs(p))return c.format(-Math.floor(p/60),"minute");if(86400>Math.abs(p))return c.format(-Math.floor(p/3600),"hour");if(259200>Math.abs(p))return c.format(-Math.floor(p/3600/24),"day")}else{if(p<120)return"1m";if(p<3600)return`${Math.floor(p/60)}m`;if(p<86400)return`${Math.floor(p/3600)}h`;if(p<259200)return`${Math.floor(p/3600/24)}d`}return r.getFullYear()===new Date().getFullYear()?s.format(r):i.format(r);case 12:if(!a)return i.format(r);let e=(e,t)=>e.toString().padStart(t,"0"),t={YYYY:r.getFullYear().toString(),YY:r.getFullYear().toString().slice(-2),MMMM:r.toLocaleString(o,{month:"long"}),MMM:r.toLocaleString(o,{month:"short"}),MM:e(r.getMonth()+1,2),DD:e(r.getDate(),2),dddd:r.toLocaleString(o,{weekday:"long"}),ddd:r.toLocaleString(o,{weekday:"short"}),HH:e(r.getHours(),2),mm:e(r.getMinutes(),2),ss:e(r.getSeconds(),2)},u=a;for(let[e,r]of Object.entries(t))u=u.replace(e,r);return u;default:return""}})();return(0,v.jsx)(j.div,{className:t,children:h})},Timer:function({el:e,p:t}){var r,n;let a,o=t.f32("everySeconds")??1;return r=t.action("action")??aU,n=1e3*o,a=(0,y.useRef)(r),(0,y.useEffect)(()=>{a.current=r},[r]),(0,y.useEffect)(()=>{let e=setInterval(()=>{a.current()},n);return()=>clearInterval(e)},[n]),eM(e)},Toggle:function({p:e,mods:t}){let r=e.action("toggleOnAction"),n=e.action("toggleOffAction"),a=e.bool("isOn")??!1,o=e.bool("disabled")??!1,[i,l]=(0,y.useState)(a),[d,s]=(0,y.useState)(a);a!==d&&(s(a),l(a));let c=()=>{if(o)return;let e=!i;l(e),e&&r?r():!e&&n&&n()};return(0,v.jsx)(j.button,{type:"button",role:"switch","aria-checked":i,disabled:o,onClick:c,onKeyDown:e=>{o||("Space"===e.code||"Enter"===e.code)&&(e.preventDefault(),c())},className:`jf-toggle ${i?"jf-toggle--on":"jf-toggle--off"} ${o?"jf-toggle--disabled":""} ${t}`,children:(0,v.jsx)(j.span,{className:"jf-toggle__track",children:(0,v.jsx)(j.span,{className:"jf-toggle__thumb"})})})},TournamentBracket:aW,TriggerAction:function(e){let t=e.p.id("nonce");return(0,y.createElement)(a$,{...e,key:t?.toString()})},Video:function({p:e,mods:t}){let r=e.str("src")??"",n=(0,y.useRef)(null);return(0,y.useEffect)(()=>{let e=n.current;if(!e)return;let t=new IntersectionObserver(t=>{let r=t[0];r&&(r.isIntersecting?e.play().catch(e=>void 0):e.pause())},{threshold:.5});return t.observe(e),()=>{t.disconnect()}},[]),(0,v.jsx)(j.video,{ref:n,src:r,muted:!0,loop:!0,className:`${t} block w-full`})},View:function({el:e,mods:t}){return(0,v.jsx)(j.div,{className:`flex ${t}`,children:eM(e)})},VScroller:function({el:e,mods:t}){let r=(0,y.useRef)(null),[n,a]=(0,y.useState)({hasOverflow:!1,atTop:!0,atBottom:!0}),o=(0,y.useCallback)(()=>{let e=r.current;if(!e)return;let t=e.scrollHeight>e.clientHeight+6;a({hasOverflow:t,atTop:e.scrollTop<12,atBottom:e.scrollHeight-e.scrollTop<=e.clientHeight+18})},[]);return(0,y.useEffect)(()=>{let e=r.current;if(!e)return;o(),e.addEventListener("scroll",o,{passive:!0});let t=new ResizeObserver(o),n=new MutationObserver(o);return t.observe(e),n.observe(e,{childList:!0,subtree:!0}),()=>{e.removeEventListener("scroll",o),t.disconnect(),n.disconnect()}},[o]),(0,v.jsx)(j.div,{className:`jf-vscroller ${n.hasOverflow?"has-overflow":""} ${n.atTop?"at-top":""} ${n.atBottom?"at-bottom":""} ${t}`,ref:r,children:eM(e)})},"VScroller.CanScrollIndicator":function({el:e,p:t,mods:r}){let n=n4[t.enum("direction")??0];return(0,v.jsx)(j.div,{className:`jf-can-scroll-indicator jf-scroll-indicator-${n} ${r}`,children:eM(e)})},VStack:aH,"x.com.AppleSignInButton":function({p:e,mods:t,el:r}){let[n,a]=(0,y.useState)(null),o=e.url("url"),i=e.str("scope")??"name email",l=e.str("redirectURI")??window.location.origin;(0,y.useEffect)(()=>{let e=()=>{window.AppleID?.auth?window.AppleID&&!window.AppleID.isInitialized&&(window.AppleID.auth.init({clientId:eP,scope:i,redirectURI:l,usePopup:!0}),window.AppleID.isInitialized=!0):setTimeout(e,100)};e()},[i,l]);let d=async()=>{try{let e=window.AppleID?.auth;if(!e)throw Error("AppleSignInButton: SDK not loaded");let t=await e.signIn();if(o)try{let e=await r.dom.runtime.net.httpPOST(o,new Map([["id_token",t.authorization.id_token??""],["code",t.authorization.code??""],["user",JSON.stringify(t.user??{})]]));if(e.data){let t=ei(r.dom.runtime);t.session().onChunk(new Uint8Array(e.data)),t.root.value&&a(t.root.value)}}catch(e){}}catch(e){}};return(0,y.useEffect)(()=>{var e;if(window.AppleID?.auth)return;let t=document.createElement("script");e=r.dom.runtime.locale,t.src=`https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/${(e&&eI[e])??"en_US"}/appleid.auth.js`,t.async=!0,t.defer=!0;let n=eT();n&&(t.nonce=n),t.onload=()=>{},t.onerror=()=>{},document.head.appendChild(t)},[]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(j.button,{className:t,type:"button",onClick:d,children:eM(r)}),n&&(0,v.jsx)(aQ,{el:n})]})},"x.com.Broadcast":aW,"x.com.GenericURT":aq,"x.com.GoogleSignInButton":function({p:e,mods:t,el:r}){let n=(0,y.useRef)(null),[a,o]=(0,y.useState)(null),i=e.str("locale")??r.dom.runtime.locale??"en",l=e.str("text")??"signin_with",d=e.url("url"),s=(0,y.useRef)(null),c=nP(s,e,l),u=eD(async e=>{if(d)try{let t=r.dom.runtime,n=await t.net.httpPOST(d,new Map([["token",e.credential??""]]));if(n.data){let e=ei(t);e.session().onChunk(new Uint8Array(n.data)),e.root.value&&o(e.root.value)}}catch{}});return(0,y.useEffect)(()=>{let e,t=!1,r=()=>{if(!t){let a,o;if(!window.google?.accounts?.id){e=setTimeout(r,100);return}a=n.current,o=window.google?.accounts?.id,!a||!o||t||(window.google&&!window.google.isInitialized&&(o.initialize({client_id:nT,callback:e=>{u(e)}}),window.google.isInitialized=!0),a.childElementCount>0||o.renderButton(a,{theme:"outline",size:"large",shape:"pill",locale:i,logo_alignment:"center",text:l,type:"standard"}))}};return r(),()=>{t=!0,void 0!==e&&clearTimeout(e)}},[i,l,u]),(0,y.useEffect)(()=>{if(window.google?.accounts)return;let e=document.createElement("script");e.src="https://accounts.google.com/gsi/client",e.async=!0,e.defer=!0;let t=eT();t&&(e.nonce=t),e.onload=()=>{},e.onerror=()=>{},document.head.appendChild(e)},[]),(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(nR,{hitRef:n,chromeRef:s,label:c,mods:t,children:eM(r)}),a&&(0,v.jsx)(aQ,{el:a})]})},"x.com.ImmersiveVideo":aW,"x.com.QRCode":aq,"x.com.Video":aq,"x.com.WebView":aW,XClipAppStoreOverlay:aY,Zoomable:aW,ZStack:function({el:e,mods:t}){return(0,v.jsx)(j.div,{className:`flex ${t}`,children:(0,v.jsx)(j.div,{className:"grid h-full w-full grid-cols-1 grid-rows-1",children:eM(e,n5)})})}},az=new Map(Object.entries(aL).map(([e,t])=>[S(e),t])),aX=new Map(Object.entries(aL).map(([e])=>[S(e),e])),aK=e=>e?az.get(e.type)??aW:aW;function aG({el:e,desc:t="not found - fix it"}){return(0,v.jsxs)("h3",{children:["[",aX.get(e?.type??0)??e?.type??"unknown","]:",t]})}function aW(e){return(0,v.jsx)(aG,{...e})}function aY(e){return(0,v.jsx)(aG,{...e})}function aH(e){return(0,v.jsx)(aG,{...e,desc:"deprecated - remove it"})}function aq(e){return(0,v.jsx)(aG,{...e,desc:"should be in web - implement it."})}let aV=(0,y.createContext)({}),aJ=()=>(0,y.useContext)(aV),aZ=(e,t)=>({action:e,...t});function aQ({el:e}){var t;let r=ec(),n=r?.Analytics,a=r?.Runtime,o=aJ()||{},i=(0,y.useMemo)(()=>{if(!a)return null;let t=a.getComponentOverride();return 24045===e.type||-22153===e.type?aK(e):t[e.type]?t[e.type]:aK(e)},[e,a]),[l,d]=(0,y.useState)(0),[s,c]=(0,y.useState)(!1),u=(0,y.useRef)(null),f=(0,y.useMemo)(()=>H(e,l),[e,l]),m=(0,y.useCallback)(()=>{d(e=>e+1)},[]);(0,y.useEffect)(()=>{let e=f.subscribe(m);return()=>{"function"==typeof e&&e()}},[f,m]);let g=(f.strDict?f.strDict("scribe:context"):null)||{},p=!!f.bool&&(f.bool("scribe:appear")??f.bool("scribe:visibility")??!1),h=!!f.bool&&(f.bool("scribe:linger")??!1);(0,y.useEffect)(()=>{if("u">typeof IntersectionObserver&&h&&u.current&&a){let e=-1,t=new IntersectionObserver(r=>{let n=r[0]?.isIntersecting;n&&-1===e?e=Date.now():!n&&u.current&&-1!==e&&(Date.now()-e>2e3?(a.addToScribeQueue&&a.addToScribeQueue(o),c(!0)):e=-1),!n&&s&&u.current&&t.unobserve(u.current)},{threshold:.5});return t.observe(u.current),()=>{u.current&&t.unobserve(u.current)}}return()=>{}},[h,s,o,a]);let b=(0,y.useMemo)(()=>g?{...o,...g}:o,[o,g]);(0,y.useEffect)(()=>{p&&n&&n.scribe(aZ("show",b))},[p,n,b]);let $=f.str("style:aspectRatio"),w="";$&&(eF([["aspect-ratio",$]]),w=`aspect-ratio${$}`.replace(/[^a-zA-Z0-9]/g,""));let j=f.int("style:fontSize"),x="";j&&(eF([["font-size",`${j}px`]]),x=`font-size${j}px`.replace(/[^a-zA-Z0-9]/g,""));let _=(Array.isArray(t=f.mods())?t.map(e=>{let[t,...r]=e;return void 0!==t&&function(e,t){let r=!1;for(let n of t){let t=`${e}:${n}`;eS.has(t)||eN.has(t)||(eN.add(t),r=!0)}r&&queueMicrotask(()=>{if(eN.size){for(let e of eN){let t=e.indexOf(":"),r=Number.parseInt(e.slice(0,t)),n=Number.parseInt(e.slice(t+1)),a=e_([r,n]);eC.push([r,n]),eS.set(e,a)}eN.clear(),eC.sort(eU),ek||((ek=document.createElement("style")).setAttribute("jf-mods","true"),document.head.appendChild(ek)),ek.textContent=eC.map(e=>eS.get(`${e[0]}:${e[1]}`)).join(`
`)}})}(t,r),r.map(e=>`j${e.toString(36)}${t}`).join(" ")}).join(" "):"")+(w?` ${w}`:"")+(x?` ${x}`:"");return r&&a&&i?(0,v.jsx)(aV.Provider,{value:b,children:(0,y.createElement)(i,{el:e,mods:_,p:f})}):(0,v.jsx)("div",{children:"Runtime not found"})}function a0(){let[e,t]=(0,y.useState)([]),r=ec();if(!r||!r.Runtime)return null;let{Runtime:n}=r,a=()=>{t(e=>e.slice(1))};return n.setAddToToastQueue(e=>{t(t=>[...t,e]),setTimeout(()=>{a()},4e3)}),n.setRemoveFromToastQueue(a),(0,v.jsxs)(j.div,{style:{alignItems:"center",animation:"slideUp 0.3s ease-out",bottom:"1rem",display:"flex",flexDirection:"column",flexShrink:1,left:"50%",marginTop:"1rem",position:"fixed",transform:"translateX(-50%)",zIndex:1e3},children:[e.slice(-3).map((e,t)=>(0,v.jsx)(j.div,{style:{animation:"fadeIn 0.3s ease-in",marginBottom:"0.5rem"},children:(0,v.jsx)(aQ,{el:e})},`${e.id}-${t}`)),(0,v.jsx)(j.style,{children:`
          @keyframes slideUp {
            from {
              bottom: 0;
              opacity: 0;
            }
            to {
              bottom: 1rem;
              opacity: 1;
            }
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          @keyframes slideDown {
            from {
              bottom: 1rem;
              opacity: 1;
            }
            to {
              bottom: 0;
              opacity: 0;
            }
          }
          @keyframes fadeOut {
            from {
              opacity: 1;
            }
            to {
              opacity: 0;
            }
          }
        `})]})}function a1({children:e,className:t="",...r}){return(0,v.jsx)(j.div,{className:`jetfuel-style-root h-full w-full ${t}`,...r,children:e})}function a2({jfPath:e,analytics:t,className:r,placeholder:n,style:a}){let o=(0,y.useRef)(void 0),i=ec().Runtime,l=(0,y.useCallback)(()=>{try{let e=i.getScribeQueue()||[];t?.scribe&&e.length&&(t.scribe({action:"linger"},{items:JSON.stringify(e)}),i.clearScribeQueue())}catch(e){}},[i,t]);return(0,y.useEffect)(()=>(l(),o.current=setInterval(l,1e3),()=>{clearInterval(o.current)}),[l]),(0,v.jsxs)(a1,{className:r,style:a,children:[(0,v.jsx)(n3,{url:e,placeholder:n}),(0,v.jsx)(a0,{})]})}function a3({payload:e,runtime:t}){let r=(0,y.useMemo)(()=>{let r=ei(t);return r.session().onChunk(new Uint8Array(function(e){let t=atob(e),r=new Uint8Array(t.length);for(let e=0;e<t.length;e++)r[e]=t.charCodeAt(e);return r.buffer}(e))),r.root.value},[t,e]);return r?(0,v.jsx)(a1,{children:(0,v.jsx)(aQ,{el:r})}):(0,v.jsx)("div",{})}let a4=(0,y.createContext)({}),a5=({children:e,isFocused:t,isMuted:r})=>{let[n,a]=(0,y.useState)(0),[o,i]=(0,y.useState)(0),[l,d]=(0,y.useState)(!1),s=(0,y.useCallback)(e=>{e!==l&&d(e)},[l]);return(0,v.jsx)(a4.Provider,{value:{currentTimeMs:n,setCurrentTimeMs:a,durationMs:o,setDurationMs:i,tracksFinished:l,setTracksFinished:s,isFocused:t,isMuted:r},children:e})};function a9(){return(0,y.useContext)(a4)||{}}},894435(e,t,r){(t=r(304672)(!1)).push([e.id,`/* default values for the css variables used inside */
.jetfuel-style-root {
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-gradient-from-position: ;
  --tw-gradient-to-position: ;
  --tw-blur: ;
  --tw-brightness: ;
  --tw-contrast: ;
  --tw-grayscale: ;
  --tw-hue-rotate: ;
  --tw-invert: ;
  --tw-saturate: ;
  --tw-sepia: ;
  --tw-drop-shadow: ;
  --tw-backdrop-blur: ;
  --tw-backdrop-brightness: ;
  --tw-backdrop-contrast: ;
  --tw-backdrop-grayscale: ;
  --tw-backdrop-hue-rotate: ;
  --tw-backdrop-invert: ;
  --tw-backdrop-opacity: ;
  --tw-backdrop-saturate: ;
  --tw-backdrop-sepia: ;
  font-family:
    TwitterChirp,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Helvetica,
    Arial,
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Noto Color Emoji',
    'Twemoji Mozilla',
    sans-serif;
}

.jf-element,
.jf-element::before,
.jf-element::after {
  box-sizing: border-box;
  border-width: 0;
  border-style: solid;
  border-color: hsl(var(--color-gray-200));
}

/*
  1. Remove the margin in all browsers.
  2. Inherit line-height from \`html\` so users can set them as a class directly on the \`html\` element.
  */

.jf-element {
  margin: 0;
  line-height: inherit;
}

/*
  1. Add the correct height in Firefox.
  2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
  3. Ensure horizontal rules are visible by default.
  */

hr.jf-element {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
}

/*
  Add the correct text decoration in Chrome, Edge, and Safari.
  */

abbr.jf-element:where([title]) {
  -webkit-text-decoration: underline dotted;
  text-decoration: underline dotted;
}

/*
  Remove the default font size and weight for headings.
  */

h1.jf-element,
h2.jf-element,
h3.jf-element,
h4.jf-element,
h5.jf-element,
h6.jf-element {
  font-size: inherit;
  font-weight: inherit;
}

/*
  Reset links to optimize for opt-in styling instead of opt-out.
  */

a.jf-element {
  color: inherit;
  text-decoration: inherit;
}

/*
  Add the correct font weight in Edge and Safari.
  */
b.jf-element,
strong.jf-element {
  font-weight: bolder;
}

/*
  1. Use the user's configured \`mono\` font-family by default.
  2. Use the user's configured \`mono\` font-feature-settings by default.
  3. Use the user's configured \`mono\` font-variation-settings by default.
  4. Correct the odd \`em\` font sizing in all browsers.
  */

code.jf-element,
kbd.jf-element,
samp.jf-element,
pre.jf-element {
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono',
    'Courier New', monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
}

/*
  Add the correct font size in all browsers.
  */

small.jf-element {
  font-size: 80%;
}

/*
  Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
  */

sub.jf-element,
sup.jf-element {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}
sub.jf-element {
  bottom: -0.25em;
}

sup.jf-element {
  top: -0.5em;
}

/*
  1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
  2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
  3. Remove gaps between table borders by default.
  */

table.jf-element {
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
  1. Change the font styles in all browsers.
  2. Remove the margin in Firefox and Safari.
  3. Remove default padding in all browsers.
  */

button.jf-element,
input.jf-element,
optgroup.jf-element,
select.jf-element,
textarea.jf-element {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/* Opt-in background reset for Input2 textareas — avoids changing old Input.Multiline sizing */
textarea.jf-element.jf-textarea-reset {
  background: none;
}

/*
  Remove the inheritance of text transform in Edge and Firefox.
  */

button.jf-element,
select.jf-element {
  text-transform: none;
}

/*
  1. Correct the inability to style clickable types in iOS and Safari.
  2. Remove default button styles.
  */

button.jf-element,
input.jf-element:where([type='button']),
input.jf-element:where([type='reset']),
input.jf-element:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
  Use the modern Firefox focus style for all focusable elements.
  */

.jf-element:-moz-focusring {
  outline: auto;
}

/*
  Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
  */

.jf-element:-moz-ui-invalid {
  box-shadow: none;
}

/*
  Add the correct vertical alignment in Chrome and Firefox.
  */

progress.jf-element {
  vertical-align: baseline;
}

/*
  Correct the cursor style of increment and decrement buttons in Safari.
  */

.jf-element::-webkit-inner-spin-button,
.jf-element::-webkit-outer-spin-button {
  height: auto;
}

/*
  1. Correct the odd appearance in Chrome and Safari.
  2. Correct the outline style in Safari.
  */

.jf-element[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
  Remove the inner padding in Chrome and Safari on macOS.
  */

.jf-element::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
  1. Correct the inability to style clickable types in iOS and Safari.
  2. Change font properties to \`inherit\` in Safari.
  */

.jf-element::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
  Add the correct display in Chrome and Safari.
  */

summary.jf-element {
  display: list-item;
}

/*
  Removes the default spacing and border for appropriate elements.
  */

blockquote.jf-element,
dl.jf-element,
dd.jf-element,
h1.jf-element,
h2.jf-element,
h3.jf-element,
h4.jf-element,
h5.jf-element,
h6.jf-element,
hr.jf-element,
figure.jf-element,
p.jf-element,
pre.jf-element {
  margin: 0;
}

fieldset.jf-element {
  margin: 0;
  padding: 0;
}

legend.jf-element {
  padding: 0;
}

ol.jf-element,
ul.jf-element,
menu.jf-element {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
  Reset default styling for dialogs.
  */

dialog.jf-element {
  padding: 0;
}

/* Safari-specific: Prevent focus outlines on page elements during/after modal interactions */
@supports (-webkit-appearance: none) {
  /* Hide focus outlines on all non-interactive elements */
  div:focus,
  span:focus,
  p:focus,
  section:focus,
  article:focus,
  main:focus,
  aside:focus,
  nav:focus,
  header:focus,
  footer:focus,
  h1:focus,
  h2:focus,
  h3:focus,
  h4:focus,
  h5:focus,
  h6:focus {
    outline: none !important;
    -webkit-focus-ring-color: transparent !important;
  }

  /* Also hide on elements that might accidentally get focus */
  .content-visibility-auto:focus,
  [contenteditable]:focus,
  [tabindex]:not([tabindex='-1']):not(button):not(input):not(textarea):not(
      select
    ):not(a):focus {
    outline: none !important;
    -webkit-focus-ring-color: transparent !important;
  }
}

/*
  Prevent resizing textareas horizontally by default.
  */

textarea.jf-element {
  resize: vertical;
}

/*
  1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
  2. Set the default placeholder color to the user's configured gray 400 color.
  */

input.jf-element::-moz-placeholder,
textarea.jf-element::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: hsl(var(--color-gray-400));
  /* 2 */
}

input.jf-element::placeholder,
textarea.jf-element::placeholder {
  opacity: 1;
  /* 1 */
  color: hsl(var(--color-gray-400));
  /* 2 */
}
/*
  Set the default cursor for buttons.
  */

button.jf-element,
.jf-element[role='button'] {
  cursor: pointer;
}

/*
  Make sure disabled buttons don't get the pointer cursor.
  */

.jf-element:disabled {
  cursor: default;
}

/*
  1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
  2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
     This can trigger a poorly considered lint error in some tools but is included by design.
  */

img.jf-element,
svg.jf-element,
video.jf-element,
canvas.jf-element,
audio.jf-element,
iframe.jf-element,
embed.jf-element,
object.jf-element {
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
  Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
  */

img.jf-element,
video.jf-element {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

.jf-element[hidden]:where(:not([hidden='until-found'])) {
  display: none;
}

/* use theme coming from how view body[data-theme] or the theme container defined inside*/
.jetfuel-style-root,
[data-theme='light'] .jetfuel-style-root,
.jf-element[data-theme='light'] {
  /* app */
  --color-background: 0 0% 100%;
  --color-text: 210 25% 8%;
  --color-drop-shadow: 101 119 134;
  /* palette */
  --color-blue-100: 192 100% 87%;
  --color-blue-200: 196 100% 80%;
  --color-gray-100: 197 16% 91%;
  --color-gray-200: 201 23% 85%;
  --color-gray-300: 201 23% 78%;
  --color-gray-400: 203 23% 69%;
  --color-gray-500: 205 20% 59%;
  --color-green-500: 142 76% 36%;
  --color-red-500: 0 84% 60%;
  --color-blue-500: 204 88% 53%;
}

[data-theme='dark'] .jetfuel-style-root,
.jf-element[data-theme='dark'] {
  /* app */
  --color-background: 0 0% 0%;
  --color-text: 200 7% 91%;
  --color-drop-shadow: 255 255 255;
  /* palette */
  --color-blue-100: 192 100% 87%;
  --color-blue-200: 196 100% 80%;
  --color-gray-100: 197 16% 91%;
  --color-gray-200: 201 23% 85%;
  --color-gray-300: 201 23% 78%;
  --color-gray-400: 203 23% 69%;
  --color-gray-500: 205 20% 59%;
  --color-green-500: 142 76% 36%;
  --color-red-500: 0 84% 60%;
  --color-blue-500: 204 88% 53%;
}

[data-theme='dim'] .jetfuel-style-root,
.jf-element[data-theme='dim'] {
  /* app */
  --color-background: 210 34% 13%;
  --color-text: 180 14% 97%;
  --color-drop-shadow: 136 153 166;
  /* palette */
  --color-blue-100: 192 100% 87%;
  --color-blue-200: 196 100% 80%;
  --color-gray-100: 197 16% 91%;
  --color-gray-200: 201 23% 85%;
  --color-gray-300: 201 23% 78%;
  --color-gray-400: 203 23% 69%;
  --color-gray-500: 205 20% 59%;
  --color-green-500: 142 76% 36%;
  --color-red-500: 0 84% 60%;
  --color-blue-500: 204 88% 53%;
}

.jf-element:-moz-focusring {
  outline: unset;
}

input.jf-element::-moz-placeholder,
textarea.jf-element::-moz-placeholder {
  color: unset;
}

input.jf-element::placeholder,
textarea.jf-element::placeholder {
  color: unset;
}

.jf-element.container {
  width: 100%;
}

@media (min-width: 640px) {
  .jf-element.container {
    max-width: 640px;
  }
}

@media (min-width: 768px) {
  .jf-element.container {
    max-width: 768px;
  }
}

@media (min-width: 1024px) {
  .jf-element.container {
    max-width: 1024px;
  }
}

@media (min-width: 1280px) {
  .jf-element.container {
    max-width: 1280px;
  }
}

@media (min-width: 1536px) {
  .jf-element.container {
    max-width: 1536px;
  }
}

.jf-element.aspect-square {
  aspect-ratio: 1 / 1;
}

.jf-element.pointer-events-none {
  pointer-events: none;
}

.jf-element.pointer-events-auto {
  pointer-events: auto;
}

.jf-element.visible {
  visibility: visible;
}

.jf-element.invisible {
  visibility: hidden;
}

.jf-element.static {
  position: static;
}

.jf-element.fixed {
  position: fixed;
}

.jf-element.absolute {
  position: absolute;
}

.jf-element.relative {
  position: relative;
}

.jf-element.sticky {
  position: sticky;
}

.jf-element.bottom-0 {
  bottom: 0px;
}

.jf-element.bottom-4 {
  bottom: 16px;
}

.jf-element.left-0 {
  left: 0px;
}

.jf-element.left-1\\/2 {
  left: 50%;
}

.jf-element.left-2 {
  left: 8px;
}

.jf-element.left-4 {
  left: 16px;
}

.jf-element.right-0 {
  right: 0px;
}

.jf-element.right-2 {
  right: 8px;
}

.jf-element.right-4 {
  right: 16px;
}

.jf-element.top-0 {
  top: 0px;
}

.jf-element.top-1\\/2 {
  top: 50%;
}

.jf-element.z-0 {
  z-index: 0;
}

.jf-element.z-10 {
  z-index: 10;
}

.jf-element.z-50 {
  z-index: 50;
}

.jf-element.z-\\[101\\] {
  z-index: 101;
}

.jf-element.z-\\[1\\] {
  z-index: 1;
}

.jf-element.col-span-3 {
  grid-column: span 3 / span 3;
}

.jf-element.col-start-1 {
  grid-column-start: 1;
}

.jf-element.row-start-1 {
  grid-row-start: 1;
}

.jf-element.m-0 {
  margin: 0px;
}

.jf-element.m-auto {
  margin: auto;
}

.jf-element.mx-10 {
  margin-left: 40px;
  margin-right: 40px;
}

.jf-element.my-8 {
  margin-top: 32px;
  margin-bottom: 32px;
}

.jf-element.mr-2 {
  margin-right: 8px;
}

.jf-element.line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}

.jf-element.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.jf-element.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.jf-element.line-clamp-4 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}

.jf-element.line-clamp-5 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
}

.jf-element.line-clamp-6 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 6;
}

.jf-element.block {
  display: block;
}

.jf-element.inline-block {
  display: inline-block;
}

.jf-element.flex {
  display: flex;
}

.jf-element.inline-flex {
  display: inline-flex;
}

.jf-element.table {
  display: table;
}

.jf-element.grid {
  display: grid;
}

.jf-element.contents {
  display: contents;
}

.jf-element.hidden {
  display: none;
}

.jf-element.h-1 {
  height: 4px;
}

.jf-element.h-1\\/2 {
  height: 50%;
}

.jf-element.h-10 {
  height: 40px;
}

.jf-element.h-12 {
  height: 48px;
}

.jf-element.h-16 {
  height: 64px;
}

.jf-element.h-20 {
  height: 80px;
}

.jf-element.h-28 {
  height: 112px;
}

.jf-element.h-40 {
  height: 160px;
}

.jf-element.h-6 {
  height: 24px;
}

.jf-element.h-60 {
  height: 240px;
}

.jf-element.h-8 {
  height: 32px;
}

.jf-element.h-80 {
  height: 320px;
}

.jf-element.h-\\[600px\\] {
  height: 600px;
}

.jf-element.h-\\[680px\\] {
  height: 680px;
}

.jf-element.h-\\[800px\\] {
  height: 800px;
}

.jf-element.h-auto {
  height: auto;
}

.jf-element.h-full {
  height: 100%;
}

.jf-element.h-screen {
  height: 100vh;
}

.jf-element.max-h-\\[600px\\] {
  max-height: 600px;
}

.jf-element.max-h-\\[680px\\] {
  max-height: 680px;
}

.jf-element.max-h-\\[800px\\] {
  max-height: 800px;
}

.jf-element.max-h-full {
  max-height: 100%;
}

.jf-element.max-h-screen {
  max-height: 100vh;
}

.jf-element.max-h-8 {
  max-height: 32px;
}

.jf-element.min-h-\\[600px\\] {
  min-height: 600px;
}

.jf-element.min-h-\\[680px\\] {
  min-height: 680px;
}

.jf-element.min-h-\\[800px\\] {
  min-height: 800px;
}

.jf-element.w-0 {
  width: 0px;
}

.jf-element.w-10 {
  width: 40px;
}

.jf-element.w-14 {
  width: 56px;
}

.jf-element.w-20 {
  width: 80px;
}

.jf-element.w-40 {
  width: 160px;
}

.jf-element.w-6 {
  width: 24px;
}

.jf-element.w-60 {
  width: 240px;
}

.jf-element.w-8 {
  width: 32px;
}

.jf-element.w-80 {
  width: 320px;
}

.jf-element.w-auto {
  width: auto;
}

.jf-element.w-fit {
  width: -moz-fit-content;
  width: fit-content;
}

.jf-element.w-full {
  width: 100%;
}

.jf-element.w-screen {
  width: 100vw;
}

.jf-element.h-screen {
  height: 100vh;
}

.jf-element.min-w-0 {
  min-width: 0px;
}

.jf-element.min-w-max {
  min-width: -moz-max-content;
  min-width: max-content;
}

.jf-element.max-w-\\[600px\\] {
  max-width: 600px;
}

.jf-element.max-w-full {
  max-width: 100%;
}

.jf-element.max-w-screen {
  max-width: 100vw;
}

.jf-element.flex-1 {
  flex: 1 1 0%;
}

.jf-element.flex-shrink {
  flex-shrink: 1;
}

.jf-element.shrink {
  flex-shrink: 1;
}

.jf-element.flex-grow {
  flex-grow: 1;
}

.jf-element.grow {
  flex-grow: 1;
}

.jf-element.border-separate {
  border-collapse: separate;
}

.jf-element.-translate-x-1\\/2 {
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.jf-element.-translate-y-1\\/2 {
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.jf-element.-translate-y-1\\/4 {
  --tw-translate-y: -25%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.jf-element.transform {
  transform: translate(var(--tw-translate-x), var(--tw-translate-y))
    rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
    scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.jf-element.transform-none {
  transform: none;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }

  50% {
    transform: none;
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

.jf-element.animate-bounce {
  animation: bounce 1s infinite;
}

.jf-element.animate-none {
  animation: none;
}

@keyframes ping {
  75%,
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

.jf-element.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}

.jf-element.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.jf-element.animate-spin {
  animation: spin 1s linear infinite;
}

.jf-element.cursor-pointer {
  cursor: pointer;
}

.jf-element.touch-none {
  touch-action: none;
}

.jf-element.select-none {
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

.jf-element.resize {
  resize: both;
}

.jf-element.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.jf-element.grid-cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.jf-element.grid-cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.jf-element.grid-rows-1 {
  grid-template-rows: repeat(1, minmax(0, 1fr));
}

.jf-element.flex-row {
  flex-direction: row;
}

.jf-element.flex-col {
  flex-direction: column;
}

.jf-element.flex-wrap {
  flex-wrap: wrap;
}

.jf-element.flex-nowrap {
  flex-wrap: nowrap;
}

.jf-element.content-center {
  align-content: center;
}

.jf-element.items-start {
  align-items: flex-start;
}

.jf-element.items-end {
  align-items: flex-end;
}

.jf-element.items-center {
  align-items: center;
}

.jf-element.justify-start {
  justify-content: flex-start;
}

.jf-element.justify-end {
  justify-content: flex-end;
}

.jf-element.justify-center {
  justify-content: center;
}

.jf-element.justify-between {
  justify-content: space-between;
}

.jf-element.gap-1 {
  gap: 4px;
}

.jf-element.gap-2 {
  gap: 8px;
}

.jf-element.gap-4 {
  gap: 16px;
}

.jf-element.gap-8 {
  gap: 32px;
}

.jf-element.overflow-auto {
  overflow: auto;
}

.jf-element.overflow-hidden {
  overflow: hidden;
}

.jf-element.overflow-clip {
  overflow: clip;
}

.jf-element.overflow-visible {
  overflow: visible;
}

.jf-element.overflow-scroll {
  overflow: scroll;
}

.jf-element.overflow-x-auto {
  overflow-x: auto;
}

.jf-element.overflow-y-hidden {
  overflow-y: hidden;
}

.jf-element.whitespace-normal {
  white-space: normal;
}

.jf-element.whitespace-nowrap {
  white-space: nowrap;
}

.jf-element.whitespace-pre {
  white-space: pre;
}

.jf-element.whitespace-pre-line {
  white-space: pre-line;
}

.jf-element.whitespace-pre-wrap {
  white-space: pre-wrap;
}

.jf-element.whitespace-break-spaces {
  white-space: break-spaces;
}

.jf-element.break-normal {
  overflow-wrap: normal;
  word-break: normal;
}

.jf-element.break-words {
  overflow-wrap: break-word;
}

.jf-element.break-all {
  word-break: break-all;
}

.jf-element.break-keep {
  word-break: keep-all;
}

.jf-element.rounded {
  border-radius: 0.25rem;
}

.jf-element.rounded-\\[0\\.2em\\] {
  border-radius: 0.2em;
}

.jf-element.rounded-full {
  border-radius: 9999px;
}

.jf-element.rounded-lg {
  border-radius: 0.5rem;
}

.jf-element.rounded-md {
  border-radius: 0.375rem;
}

.jf-element.rounded-xl {
  border-radius: 0.75rem;
}

.jf-element.rounded-b {
  border-bottom-right-radius: 0.25rem;
  border-bottom-left-radius: 0.25rem;
}

.jf-element.rounded-l {
  border-top-left-radius: 0.25rem;
  border-bottom-left-radius: 0.25rem;
}

.jf-element.rounded-r {
  border-top-right-radius: 0.25rem;
  border-bottom-right-radius: 0.25rem;
}

.jf-element.rounded-t {
  border-top-left-radius: 0.25rem;
  border-top-right-radius: 0.25rem;
}

.jf-element.rounded-bl {
  border-bottom-left-radius: 0.25rem;
}

.jf-element.rounded-br {
  border-bottom-right-radius: 0.25rem;
}

.jf-element.rounded-tl {
  border-top-left-radius: 0.25rem;
}

.jf-element.rounded-tr {
  border-top-right-radius: 0.25rem;
}

.jf-element.border {
  border-width: 1px;
}

.jf-element.border-b {
  border-bottom-width: 1px;
}

.jf-element.border-l {
  border-left-width: 1px;
}

.jf-element.border-r {
  border-right-width: 1px;
}

.jf-element.border-t {
  border-top-width: 1px;
}

.jf-element.border-none {
  border-style: none;
}

.jf-element.border-black {
  --tw-border-opacity: 1;
  border-color: rgb(0 0 0 / var(--tw-border-opacity, 1));
}

.jf-element.border-gray-100 {
  border-color: hsl(var(--color-gray-100));
}

.jf-element.border-gray-300 {
  border-color: hsl(var(--color-gray-300));
}

.jf-element.border-gray-500 {
  border-color: hsl(var(--color-gray-500));
}

.jf-element.border-neutral-950 {
  --tw-border-opacity: 1;
  border-color: rgb(10 10 10 / var(--tw-border-opacity, 1));
}

.jf-element.border-transparent {
  border-color: transparent;
}

.jf-element.border-opacity-30 {
  --tw-border-opacity: 0.3;
}

.jf-element.border-opacity-60 {
  --tw-border-opacity: 0.6;
}

.jf-element.bg-background {
  background-color: hsl(var(--color-background));
}

.jf-element.bg-black {
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-black\\/70 {
  background-color: rgb(0 0 0 / 0.7);
}

.jf-element.bg-blue-100 {
  background-color: hsl(var(--color-blue-100));
}

.jf-element.bg-blue-200 {
  background-color: hsl(var(--color-blue-200));
}

.jf-element.bg-blue-500 {
  background-color: hsl(var(--color-blue-500));
}

.jf-element.bg-cyan-50 {
  --tw-bg-opacity: 1;
  background-color: rgb(236 254 255 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-gray-500 {
  background-color: hsl(var(--color-gray-500));
}

.jf-element.bg-green-500 {
  background-color: hsl(var(--color-green-500));
}

.jf-element.bg-lime-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(132 204 22 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-red-500 {
  background-color: hsl(var(--color-red-500));
}

.jf-element.bg-transparent {
  background-color: transparent;
}

.jf-element.bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-opacity-50 {
  --tw-bg-opacity: 0.5;
}

.jf-element.bg-gradient-to-b {
  background-image: linear-gradient(to bottom, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-bl {
  background-image: linear-gradient(to bottom left, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-l {
  background-image: linear-gradient(to left, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-r {
  background-image: linear-gradient(to right, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-t {
  background-image: linear-gradient(to top, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-tl {
  background-image: linear-gradient(to top left, var(--tw-gradient-stops));
}

.jf-element.bg-gradient-to-tr {
  background-image: linear-gradient(to top right, var(--tw-gradient-stops));
}

.jf-element.from-red-500 {
  --tw-gradient-from: hsl(var(--color-red-500)) var(--tw-gradient-from-position);
  --tw-gradient-to: hsl(var(--color-red-500) / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.jf-element.to-green-500 {
  --tw-gradient-to: hsl(var(--color-green-500)) var(--tw-gradient-to-position);
}

.jf-element.bg-origin-border {
  background-origin: border-box;
}

.jf-element.stroke-primary {
  stroke: hsl(var(--color-blue-500));
}

.jf-element.object-cover {
  -o-object-fit: cover;
  object-fit: cover;
}

.jf-element.p-0 {
  padding: 0px;
}

.jf-element.p-2 {
  padding: 8px;
}

.jf-element.p-3 {
  padding: 12px;
}

.jf-element.p-4 {
  padding: 16px;
}

.jf-element.px-2 {
  padding-left: 8px;
  padding-right: 8px;
}

.jf-element.px-3 {
  padding-left: 12px;
  padding-right: 12px;
}

.jf-element.px-4 {
  padding-left: 16px;
  padding-right: 16px;
}

.jf-element.py-1 {
  padding-top: 4px;
  padding-bottom: 4px;
}

.jf-element.py-2 {
  padding-top: 8px;
  padding-bottom: 8px;
}

.jf-element.py-4 {
  padding-top: 16px;
  padding-bottom: 16px;
}

.jf-element.pe-2 {
  padding-inline-end: 8px;
}

.jf-element.text-center {
  text-align: center;
}

.jf-element.text-start {
  text-align: start;
}

.jf-element.text-end {
  text-align: end;
}

.jf-element.align-baseline {
  vertical-align: baseline;
}

.jf-element.align-top {
  vertical-align: top;
}

.jf-element.align-middle {
  vertical-align: middle;
}

.jf-element.align-bottom {
  vertical-align: bottom;
}

.jf-element.font-bold {
  font-weight: 700;
}

.jf-element.font-semibold {
  font-weight: 600;
}

.jf-element.font-medium {
  font-weight: 500;
}

.jf-element.italic {
  font-style: italic;
}

.jf-element.not-italic {
  font-style: normal;
}

.jf-element.text-\\[rgb\\(29\\2c 155\\2c 240\\)\\] {
  --tw-text-opacity: 1;
  color: rgb(29 155 240 / var(--tw-text-opacity, 1));
}

.jf-element.text-black {
  --tw-text-opacity: 1;
  color: rgb(0 0 0 / var(--tw-text-opacity, 1));
}

.jf-element.text-blue-500 {
  color: hsl(var(--color-blue-500));
}

.jf-element.text-sky-500 {
  --tw-text-opacity: 1;
  color: rgb(14 165 233 / var(--tw-text-opacity, 1));
}

.jf-element.text-text {
  color: hsl(var(--color-text));
}

.jf-truncate-end {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.jf-truncate-start {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  direction: rtl;
  unicode-bidi: plaintext;
}

.jf-element.text-transparent {
  color: transparent;
}

.jf-element.text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.jf-element.underline {
  text-decoration-line: underline;
}

.jf-element.line-through {
  text-decoration-line: line-through;
}

.jf-element.no-underline {
  text-decoration-line: none;
}

.jf-element.caret-text {
  caret-color: hsl(var(--color-text));
}

.jf-element.opacity-0 {
  opacity: 0;
}

.jf-element.opacity-20 {
  opacity: 0.2;
}

.jf-element.opacity-40 {
  opacity: 0.4;
}

.jf-element.opacity-50 {
  opacity: 0.5;
}

.jf-element.outline-none {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.jf-element.blur {
  --tw-blur: blur(8px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.blur-lg {
  --tw-blur: blur(16px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.blur-md {
  --tw-blur: blur(12px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.blur-none {
  --tw-blur: ;
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.blur-sm {
  --tw-blur: blur(4px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.drop-shadow-lg {
  --tw-drop-shadow: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04))
    drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast)
    var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate)
    var(--tw-sepia) var(--tw-drop-shadow);
}

.jf-element.backdrop-blur-2xl {
  --tw-backdrop-blur: blur(40px);
  -webkit-backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness)
    var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale)
    var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert)
    var(--tw-backdrop-opacity) var(--tw-backdrop-saturate)
    var(--tw-backdrop-sepia);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness)
    var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale)
    var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert)
    var(--tw-backdrop-opacity) var(--tw-backdrop-saturate)
    var(--tw-backdrop-sepia);
}

.jf-element.transition {
  transition-property:
    color,
    background-color,
    border-color,
    text-decoration-color,
    fill,
    stroke,
    opacity,
    box-shadow,
    transform,
    filter,
    -webkit-backdrop-filter;
  transition-property:
    color, background-color, border-color, text-decoration-color, fill, stroke,
    opacity, box-shadow, transform, filter, backdrop-filter;
  transition-property:
    color,
    background-color,
    border-color,
    text-decoration-color,
    fill,
    stroke,
    opacity,
    box-shadow,
    transform,
    filter,
    backdrop-filter,
    -webkit-backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.transition-colors {
  transition-property:
    color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.transition-shadow {
  transition-property: box-shadow;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.transition-transform {
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.jf-element.duration-300 {
  transition-duration: 300ms;
}

.jf-element.ease-in {
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}

.jf-element.ease-in-out {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.jf-element.ease-linear {
  transition-timing-function: linear;
}

.jf-element.ease-out {
  transition-timing-function: cubic-bezier(0, 0, 0.2, 1);
}

.jf-element.bg-background {
  --tw-bg-base: hsl(var(--color-background));
}

.jf-element.bg-black {
  --tw-bg-opacity: 1;
  --tw-bg-base: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-black\\/70 {
  --tw-bg-base: rgb(0 0 0 / 0.7);
}

.jf-element.bg-blue-100 {
  --tw-bg-base: hsl(var(--color-blue-100));
}

.jf-element.bg-blue-200 {
  --tw-bg-base: hsl(var(--color-blue-200));
}

.jf-element.bg-blue-500 {
  --tw-bg-base: hsl(var(--color-blue-500));
}

.jf-element.bg-cyan-50 {
  --tw-bg-opacity: 1;
  --tw-bg-base: rgb(236 254 255 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-gray-500 {
  --tw-bg-base: hsl(var(--color-gray-500));
}

.jf-element.bg-green-500 {
  --tw-bg-base: hsl(var(--color-green-500));
}

.jf-element.bg-lime-500 {
  --tw-bg-opacity: 1;
  --tw-bg-base: rgb(132 204 22 / var(--tw-bg-opacity, 1));
}

.jf-element.bg-red-500 {
  --tw-bg-base: hsl(var(--color-red-500));
}

.jf-element.bg-transparent {
  --tw-bg-base: transparent;
}

.jf-element.bg-white {
  --tw-bg-opacity: 1;
  --tw-bg-base: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

@keyframes enter {
  from {
    opacity: var(--tw-enter-opacity, 1);
    transform: translate3d(
        var(--tw-enter-translate-x, 0),
        var(--tw-enter-translate-y, 0),
        0
      )
      scale3d(
        var(--tw-enter-scale, 1),
        var(--tw-enter-scale, 1),
        var(--tw-enter-scale, 1)
      )
      rotate(var(--tw-enter-rotate, 0));
  }
}

@keyframes exit {
  to {
    opacity: var(--tw-exit-opacity, 1);
    transform: translate3d(
        var(--tw-exit-translate-x, 0),
        var(--tw-exit-translate-y, 0),
        0
      )
      scale3d(
        var(--tw-exit-scale, 1),
        var(--tw-exit-scale, 1),
        var(--tw-exit-scale, 1)
      )
      rotate(var(--tw-exit-rotate, 0));
  }
}

.jf-element.duration-300 {
  animation-duration: 300ms;
}

.jf-element.ease-in {
  animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
}

.jf-element.ease-in-out {
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.jf-element.ease-linear {
  animation-timing-function: linear;
}

.jf-element.ease-out {
  animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
}

.jf-element.pause {
  animation-play-state: paused;
}

/* For IE, Edge and Firefox */

/* https://v3.tailwindcss.com/docs/drop-shadow */

/* need to update when we upgrade to tailwind v4 */

.jf-element.drop-shadow-lg {
  filter: drop-shadow(0 10px 8px rgb(var(--color-drop-shadow) / 0.04))
    drop-shadow(0 4px 3px rgb(var(--color-drop-shadow) / 0.1));
}

.jf-element.field-sizing-content {
  field-sizing: content;
}

.jf-element.content-visibility-auto {
  --popover-active: auto;
  content-visibility: var(--popover-active);
}

.jf-element.\\[-ms-overflow-style\\:none\\] {
  -ms-overflow-style: none;
}

.jf-element.\\[-webkit-overflow-scrolling\\:touch\\] {
  -webkit-overflow-scrolling: touch;
}

.jf-element.\\[scrollbar-width\\:none\\] {
  scrollbar-width: none;
}

@layer jetfuel {
  @keyframes jf-spin {
    from {
      transform: rotate(0deg);
    }

    to {
      transform: rotate(360deg);
    }
  }

  @keyframes jf-ping {
    75%,
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }

  @keyframes jf-pulse {
    0%,
    100% {
      opacity: 1;
    }

    50% {
      opacity: 0.5;
    }
  }

  @keyframes jf-bounce {
    0%,
    100% {
      transform: translateY(-25%);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }

    50% {
      transform: translateY(0);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
  }
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.190dbce4.latin.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212,
    U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.7a1fb2af.latin-ext.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.8586a4fa.cyrillic.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.37db33e8.cyrillic-ext.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.db93f25a.greek.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.86079c60.vietnamese.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1,
    U+01AF-01B0, U+0300-0301, U+0303, U+0309, U+0323, U+0329, U+1EA0-1EF9,
    U+20AB;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Light.e1b18df5.symbols.woff2)
    format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+02C7, U+02D8-02D9, U+02DB, U+02DD, U+0302, U+0306-0307, U+030A-030C,
    U+0312, U+031B, U+0326-0328, U+0E3F, U+2070, U+2074-207E, U+2080-208E,
    U+2100, U+2105, U+2117, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190,
    U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B4, U+21BB, U+21C4-21C5, U+2202,
    U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260,
    U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25CA-25CB, U+25CF, U+2776-277E,
    U+2E18, U+E000, U+EA00, U+F8FF, U+FB01-FB02, U+1F503;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.c88864db.latin.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212,
    U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.f429be5b.latin-ext.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.65cb29f6.cyrillic.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.4829677c.cyrillic-ext.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.1d1116eb.greek.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.ecc151b4.vietnamese.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1,
    U+01AF-01B0, U+0300-0301, U+0303, U+0309, U+0323, U+0329, U+1EA0-1EF9,
    U+20AB;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Regular.2f9f11dc.symbols.woff2)
    format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+02C7, U+02D8-02D9, U+02DB, U+02DD, U+0302, U+0306-0307, U+030A-030C,
    U+0312, U+031B, U+0326-0328, U+0E3F, U+2070, U+2074-207E, U+2080-208E,
    U+2100, U+2105, U+2117, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190,
    U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B4, U+21BB, U+21C4-21C5, U+2202,
    U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260,
    U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25CA-25CB, U+25CF, U+2776-277E,
    U+2E18, U+E000, U+EA00, U+F8FF, U+FB01-FB02, U+1F503;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.ca6d679a.latin.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212,
    U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.31f2e29b.latin-ext.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.05acadb2.cyrillic.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.4f233ddb.cyrillic-ext.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.638bf110.greek.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.9e9ec1b5.vietnamese.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1,
    U+01AF-01B0, U+0300-0301, U+0303, U+0309, U+0323, U+0329, U+1EA0-1EF9,
    U+20AB;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Medium.79fef6b2.symbols.woff2)
    format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+02C7, U+02D8-02D9, U+02DB, U+02DD, U+0302, U+0306-0307, U+030A-030C,
    U+0312, U+031B, U+0326-0328, U+0E3F, U+2070, U+2074-207E, U+2080-208E,
    U+2100, U+2105, U+2117, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190,
    U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B4, U+21BB, U+21C4-21C5, U+2202,
    U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260,
    U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25CA-25CB, U+25CF, U+2776-277E,
    U+2E18, U+E000, U+EA00, U+F8FF, U+FB01-FB02, U+1F503;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.d8ac01b2.latin.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212,
    U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.068b0200.latin-ext.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.e91f44bd.cyrillic.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.cbf2bee8.cyrillic-ext.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.d9f61649.greek.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.4e5772bb.vietnamese.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1,
    U+01AF-01B0, U+0300-0301, U+0303, U+0309, U+0323, U+0329, U+1EA0-1EF9,
    U+20AB;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Bold.10701e14.symbols.woff2)
    format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+02C7, U+02D8-02D9, U+02DB, U+02DD, U+0302, U+0306-0307, U+030A-030C,
    U+0312, U+031B, U+0326-0328, U+0E3F, U+2070, U+2074-207E, U+2080-208E,
    U+2100, U+2105, U+2117, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190,
    U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B4, U+21BB, U+21C4-21C5, U+2202,
    U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260,
    U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25CA-25CB, U+25CF, U+2776-277E,
    U+2E18, U+E000, U+EA00, U+F8FF, U+FB01-FB02, U+1F503;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.a10373f5.latin.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
    U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212,
    U+2215, U+FEFF, U+FFFD;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.8a607715.latin-ext.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020,
    U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.af75cb13.cyrillic.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.ad6144dc.cyrillic-ext.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.8d4b2d6d.greek.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.6f386e86.vietnamese.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1,
    U+01AF-01B0, U+0300-0301, U+0303, U+0309, U+0323, U+0329, U+1EA0-1EF9,
    U+20AB;
}

@font-face {
  font-family: TwitterChirp;
  src: url(https://abs.twimg.com/fonts/subset/Chirp-Heavy.cb869e71.symbols.woff2)
    format('woff2');
  font-weight: 800;
  font-style: normal;
  font-display: swap;
  unicode-range:
    U+02C7, U+02D8-02D9, U+02DB, U+02DD, U+0302, U+0306-0307, U+030A-030C,
    U+0312, U+031B, U+0326-0328, U+0E3F, U+2070, U+2074-207E, U+2080-208E,
    U+2100, U+2105, U+2117, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2190,
    U+2192, U+2194-2199, U+21A9-21AA, U+21B0-21B4, U+21BB, U+21C4-21C5, U+2202,
    U+2205-2206, U+220F, U+2211, U+221A, U+221E, U+222B, U+2248, U+2260,
    U+2264-2265, U+2460-2468, U+24EA, U+24FF, U+25CA-25CB, U+25CF, U+2776-277E,
    U+2E18, U+E000, U+EA00, U+F8FF, U+FB01-FB02, U+1F503;
}

:root {
  --jbgo: 1;
  --jbo: 1;
  --jtxo: 1;
  --bg-gradient-from: transparent;
  --bg-gradient-to: transparent;
}

.jf-element.placeholder\\:text-gray-500::-moz-placeholder {
  color: hsl(var(--color-gray-500));
}

.jf-element.placeholder\\:text-gray-500::placeholder {
  color: hsl(var(--color-gray-500));
}

.jf-element.backdrop\\:bg-black\\/30::backdrop {
  background-color: rgb(0 0 0 / 0.3);
  --tw-bg-base: rgb(0 0 0 / 0.3);
}

.jf-element.backdrop\\:bg-gray-500\\/30::backdrop {
  background-color: hsl(var(--color-gray-500) / 0.3);
  --tw-bg-base: hsl(var(--color-gray-500) / 0.3);
}

.jf-element.invalid\\:bg-zinc-500:invalid {
  --tw-bg-opacity: 1;
  background-color: rgb(113 113 122 / var(--tw-bg-opacity, 1));
}

.jf-element.invalid\\:text-zinc-300:invalid {
  --tw-text-opacity: 1;
  color: rgb(212 212 216 / var(--tw-text-opacity, 1));
}

.jf-element.invalid\\:bg-zinc-500:invalid {
  --tw-bg-opacity: 1;
  --tw-bg-base: rgb(113 113 122 / var(--tw-bg-opacity, 1));
}

.jf-element.hover\\:underline:hover {
  text-decoration-line: underline;
}

.jf-element.hover\\:opacity-100:hover {
  opacity: 1;
}

.jf-element.group:hover .group-hover\\:opacity-40 {
  opacity: 0.4;
}

.jf-element.group:hover .group-hover\\:pointer-events-auto {
  pointer-events: auto;
}

.jf-element.group:hover .hover\\:opacity-100:hover {
  opacity: 1;
}

.jf-element.focus\\:outline-none:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .jf-element.motion-reduce\\:animate-none {
    animation: none;
  }
}

@media (min-width: 600px) {
  .jf-element.md\\:flex {
    display: flex;
  }
  .jf-element.md\\:max-w-\\[600px\\] {
    max-width: 600px;
  }
}

@media (min-width: 768px) {
  .jf-element.lg\\:left-1\\/2 {
    left: 50%;
  }

  .jf-element.lg\\:top-1\\/2 {
    top: 50%;
  }

  .jf-element.lg\\:w-full {
    width: 100%;
  }

  .jf-element.lg\\:max-w-\\[600px\\] {
    max-width: 600px;
  }

  .jf-element.lg\\:-translate-x-1\\/2 {
    --tw-translate-x: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y))
      rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
      scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  .jf-element.lg\\:-translate-y-1\\/2 {
    --tw-translate-y: -50%;
    transform: translate(var(--tw-translate-x), var(--tw-translate-y))
      rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y))
      scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
  }

  .jf-element.lg\\:focus\\:outline-none:focus {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
}

.jf-element.dark\\:border-white:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-border-opacity: 1;
  border-color: rgb(255 255 255 / var(--tw-border-opacity, 1));
}

.jf-element.dark\\:bg-gradient-to-b:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  background-image: linear-gradient(to bottom, var(--tw-gradient-stops));
}

.jf-element.dark\\:from-white:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-gradient-from: #fff var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.jf-element.dark\\:to-zinc-300:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-gradient-to: #d4d4d8 var(--tw-gradient-to-position);
}

.jf-element.dark\\:text-white:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.jf-element.dark\\:text-zinc-800:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-text-opacity: 1;
  color: rgb(39 39 42 / var(--tw-text-opacity, 1));
}

.jf-element.dark\\:hover\\:border:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  border-width: 1px;
}

.jf-element.dark\\:hover\\:border-stone-300:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-border-opacity: 1;
  border-color: rgb(214 211 209 / var(--tw-border-opacity, 1));
}

.jf-element.dark\\:hover\\:border-opacity-100:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-border-opacity: 1;
}

.jf-element.dark\\:hover\\:bg-gradient-to-b:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  background-image: linear-gradient(to bottom, var(--tw-gradient-stops));
}

.jf-element.dark\\:hover\\:from-white:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-gradient-from: #fff var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.jf-element.dark\\:hover\\:to-white:hover:where(
    html:not([data-theme='light']),
    html:not([data-theme='light']) *
  ) {
  --tw-gradient-to: #fff var(--tw-gradient-to-position);
}

.jf-element.\\[\\&\\:\\:-webkit-scrollbar\\]\\:hidden::-webkit-scrollbar {
  display: none;
}

[data-theme='light'] .jf-element.light\\:bg-black {
  --tw-bg-opacity: 1;
  background-color: rgb(0 0 0 / var(--tw-bg-opacity, 1));
}

[data-theme='light'] .jf-element.light\\:text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

[data-theme='dark'] .jf-element.dark\\:bg-white,
[data-theme='dim'] .jf-element.dim\\:bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

[data-theme='dark'] .jf-element.dark\\:text-black,
[data-theme='dim'] .jf-element.dim\\:text-black {
  --tw-text-opacity: 1;
  color: rgb(0 0 0 / var(--tw-text-opacity, 1));
}

/* ============================================================
   Form2 component styles (ported from x-web-updates)
   ============================================================ */

/* Webkit (Chrome, Safari, Edge) */
.jetfuel-style-root ::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.jetfuel-style-root ::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 4px;
}

.jetfuel-style-root ::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root ::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.4);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root ::-webkit-scrollbar-thumb:active {
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root ::-webkit-scrollbar-corner {
  background: transparent;
}

/* Dark mode scrollbar */
.jetfuel-style-root *[data-theme='dark'] ::-webkit-scrollbar-thumb,
.jetfuel-style-root *[data-theme='dim'] ::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root *[data-theme='dark'] ::-webkit-scrollbar-thumb:hover,
.jetfuel-style-root *[data-theme='dim'] ::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root *[data-theme='dark'] ::-webkit-scrollbar-thumb:active,
.jetfuel-style-root *[data-theme='dim'] ::-webkit-scrollbar-thumb:active {
  background: rgba(255, 255, 255, 0.5);
  border: 2px solid transparent;
  background-clip: padding-box;
}

.jetfuel-style-root .jf-input-wrapper {
  display: flex;
  flex: 1;
  flex-direction: row;
  position: relative;
}

.jetfuel-style-root .jf-input {
  flex: 1;
  background: transparent;
  outline: none;
}

.jetfuel-style-root .jf-input::placeholder {
  opacity: 0.5;
}

/* Phone Input Component */
.jetfuel-style-root .jf-phone-input-wrapper {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  align-items: stretch;
  position: relative;
}

.jetfuel-style-root .jf-phone-country-picker {
  position: relative;
  border-inline-end: none;
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}

.jetfuel-style-root .jf-phone-country-button {
  display: flex;
  align-items: center;
  gap: 4px;
  border-inline-end: none;
  color: hsl(var(--foreground));
  font-family: inherit;
  font-size: inherit;
  outline: none;
  cursor: pointer;
  white-space: nowrap;
}

.jetfuel-style-root .jf-phone-input-separator {
  position: absolute;
  top: 0;
  height: 100%;
  width: var(--border-width);
  background-color: var(--border);
}

.jetfuel-style-root .jf-phone-country-button:disabled {
  opacity: 0.5;
  cursor: default;
}

.jetfuel-style-root .jf-phone-country-button:focus {
  z-index: 1;
  outline: auto var(--jf-border-color, #1d9bf0);
  outline-offset: 4px;
}

.jetfuel-style-root .jf-phone-country-name {
  flex: 1;
  text-align: start;
  font-size: 14px;
}

.jetfuel-style-root .jf-phone-country-code {
  flex: 1;
  margin-inline-start: 0.4rem;
  text-align: end;
  font-size: 14px;
}

.jetfuel-style-root .jf-phone-dropdown {
  --background: #ffffff;
  --border: #e0e0e0;
}

[data-theme='dark'] .jf-phone-dropdown {
  --background: #1f2937;
  --border: #374151;
  --foreground: #ffffff;
}

.jetfuel-style-root .jf-phone-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  inset-inline-start: 0;
  min-width: 320px;
  max-height: 400px;
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  z-index: 50;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.jetfuel-style-root .jf-phone-input-phone {
  background: transparent;
}

.jetfuel-style-root .jf-phone-dropdown-search {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid var(--border);
  background-color: var(--background);
}

.jetfuel-style-root .jf-phone-search-icon {
  color: hsl(var(--color-gray-500));
  flex-shrink: 0;
}

.jetfuel-style-root .jf-phone-search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-size: 14px;
  padding: 0;
}

.jetfuel-style-root .jf-phone-search-input::placeholder {
  color: var(--color-gray-500);
}

.jetfuel-style-root .jf-phone-dropdown-list {
  overflow-y: auto;
  max-height: 340px;
  background-color: var(--background);
}

.jetfuel-style-root .jf-phone-dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: none;
  background-color: var(--background);
  color: var(--foreground);
  font-family: inherit;
  cursor: pointer;
  width: 100%;
  text-align: start;
  transition: background-color 0.15s ease;
}

.jetfuel-style-root .jf-phone-dropdown-item:hover,
.jetfuel-style-root .jf-phone-dropdown-item--highlighted {
  background-color: var(--accent);
}

.jetfuel-style-root .jf-phone-dropdown-empty {
  padding: 24px;
  text-align: center;
  color: hsl(var(--color-gray-500));
  font-size: 14px;
}

.jetfuel-style-root .jf-phone-input {
  flex-grow: 1;
  min-width: 0;
  font-family: inherit;
  font-size: inherit;
  outline: none;
  background: transparent;
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}

.jetfuel-style-root .jf-phone-input::placeholder {
  opacity: 0.5;
}

.jetfuel-style-root .jf-phone-input::-moz-placeholder {
  opacity: 0.5;
}

/* Date Input Component */
.jetfuel-style-root .jf-date-input-wrapper {
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: stretch;
}

.jetfuel-style-root .jf-date-select {
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: inherit;
  font-size: inherit;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23536471' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  padding-right: 32px;
}

.jetfuel-style-root .jf-date-part--month {
  flex: 2;
}

.jetfuel-style-root .jf-date-part--day,
.jetfuel-style-root .jf-date-part--year {
  flex: 1;
}

.jetfuel-style-root .jf-date-select:focus {
  border-color: #1d9bf0;
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.jetfuel-style-root .jf-date-select:disabled {
  opacity: 0.5;
  cursor: default;
}

.jetfuel-style-root [dir='rtl'] .jf-date-input-wrapper {
  flex-direction: row-reverse;
}

.jetfuel-style-root [dir='rtl'] .jf-date-select {
  background-position: left 8px center;
  padding-right: 8px;
  padding-left: 32px;
}

/* Code Input Styles */

.jetfuel-style-root .jf-overflow-y-scroll {
  overflow-y: scroll;
}

/* Code Input Styles */
.jetfuel-style-root .jf-code-input-wrapper {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  position: relative;
}

.jetfuel-style-root .jf-code-input {
  text-align: center;
  cursor: text;
  outline: none;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.jetfuel-style-root .jf-code-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  -webkit-user-select: none;
  user-select: none;
}

/* Mirrors the \`focus:border-blue-500\` mod the boxes carried as inputs: the
   active box's border turns blue. The \`.jf-code-input\` border-color transition
   keeps the same animated feel the focused input had. */
.jetfuel-style-root .jf-code-box-active {
  border-color: hsl(var(--color-blue-500));
}

.jetfuel-style-root .jf-code-caret {
  width: 2px;
  height: 1.25em;
  background-color: currentColor;
  border-radius: 1px;
  animation: jf-code-caret-blink 1s infinite;
}

@keyframes jf-code-caret-blink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

/* Single transparent capture input overlaying the boxes. WebKit fills exactly
   one \`one-time-code\` field, so the SMS code lands atomically here. */
.jetfuel-style-root .jf-code-input-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: transparent;
  caret-color: transparent;
  outline: none;
  text-align: center;
  cursor: text;
  /* 16px keeps iOS from zooming the viewport on focus. */
  font-size: 16px;
  -webkit-appearance: none;
  appearance: none;
}

.jetfuel-style-root .jf-code-input-field:disabled {
  cursor: not-allowed;
}

.jetfuel-style-root .jf-code-input-field::selection {
  background: transparent;
}

/* LoadingProgress component */
.jetfuel-style-root .jf-loading-progress {
  position: relative;
  width: 100%;
  height: 4px;
  background-color: rgba(29, 155, 240, 0.2);
  border-radius: 2px;
  overflow: hidden;
}

.jetfuel-style-root .jf-loading-progress-bar {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #1d9bf0;
  border-radius: 2px;
  transform-origin: left;
  transition: transform 16ms linear;
}

/* Toggle Switch Component */
.jetfuel-style-root .jf-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}

.jetfuel-style-root .jf-toggle:focus-visible .jf-toggle__track {
  box-shadow: 0 0 0 3px rgba(29, 155, 240, 0.3);
}

.jetfuel-style-root .jf-toggle__track {
  position: relative;
  width: 50px;
  height: 28px;
  border-radius: 9999px;
  background-color: #536471;
  transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.jetfuel-style-root .jf-toggle--on .jf-toggle__track {
  background-color: #1d9bf0;
}

.jetfuel-style-root .jf-toggle__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background-color: #ffffff;
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.15),
    0 1px 2px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.jetfuel-style-root .jf-toggle--on .jf-toggle__thumb {
  transform: translateX(22px);
}

.jetfuel-style-root .jf-toggle--disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.jetfuel-style-root .jf-toggle--disabled .jf-toggle__track {
  background-color: #9e9e9e;
}

/* Toggle hover effects */
.jetfuel-style-root
  .jf-toggle:not(.jf-toggle--disabled):hover
  .jf-toggle__track {
  background-color: #4a5c6a;
}

.jetfuel-style-root
  .jf-toggle--on:not(.jf-toggle--disabled):hover
  .jf-toggle__track {
  background-color: #1a8cd8;
}

/* Toggle active/press effects */
.jetfuel-style-root
  .jf-toggle:not(.jf-toggle--disabled):active
  .jf-toggle__thumb {
  transform: scale(0.95);
}

.jetfuel-style-root
  .jf-toggle--on:not(.jf-toggle--disabled):active
  .jf-toggle__thumb {
  transform: translateX(22px) scale(0.95);
}

/* Dark mode toggle styles */
.jetfuel-style-root *[data-theme='dark'] .jf-toggle__track,
.jetfuel-style-root *[data-theme='dim'] .jf-toggle__track {
  background-color: #6e767d;
}

.jetfuel-style-root *[data-theme='dark'] .jf-toggle--on .jf-toggle__track,
.jetfuel-style-root *[data-theme='dim'] .jf-toggle--on .jf-toggle__track {
  background-color: #1d9bf0;
}

.jetfuel-style-root
  *[data-theme='dark']
  .jf-toggle:not(.jf-toggle--disabled):hover
  .jf-toggle__track,
.jetfuel-style-root
  *[data-theme='dim']
  .jf-toggle:not(.jf-toggle--disabled):hover
  .jf-toggle__track {
  background-color: #8b949e;
}

.jetfuel-style-root
  *[data-theme='dark']
  .jf-toggle--on:not(.jf-toggle--disabled):hover
  .jf-toggle__track,
.jetfuel-style-root
  *[data-theme='dim']
  .jf-toggle--on:not(.jf-toggle--disabled):hover
  .jf-toggle__track {
  background-color: #1a8cd8;
}

.jetfuel-style-root *[data-theme='dark'] .jf-toggle--disabled .jf-toggle__track,
.jetfuel-style-root *[data-theme='dim'] .jf-toggle--disabled .jf-toggle__track {
  background-color: #4a5568;
}

/* ===== Floating Label Input ===== */

.jetfuel-style-root :where(.jf-float-wrapper) {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  width: 100%;
  cursor: text;
  transition: border-color 150ms ease;
}

/* Focus border */
.jetfuel-style-root .jf-float-wrapper:focus-within {
  border-color: var(--jf-border-color, #1d9bf0);
}

/* Error border (overrides focus) */
.jetfuel-style-root .jf-float-wrapper[data-error],
.jetfuel-style-root .jf-phone-input-wrapper[data-error] {
  border-color: var(--jf-border-color, #f4212e);
}

.jetfuel-style-root .jf-float-label-container {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.jetfuel-style-root .jf-password-toggle {
  position: absolute;
  inset-inline-end: 8px;
}

/* ---- Label ---- */
.jetfuel-style-root .jf-float-label {
  top: 0;
  left: 0;
  position: absolute;
  transform-origin: left top;
  font-size: 0.75rem;
  line-height: 1.5;
  opacity: 0.5;
  pointer-events: none;
  transition:
    transform 150ms cubic-bezier(0.4, 0, 0.2, 1),
    color 150ms ease,
    opacity 150ms ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(100% - 16px);
  transform: translateY(calc(50%)) scale(1.333);
}

.jetfuel-style-root .jf-float-label-placholder {
  font-size: 0.75rem;
  line-height: 1.5;
  visibility: hidden;
  margin-bottom: 4px;
}

/* Float up when focused OR has value */

.jetfuel-style-root
  .jf-float-wrapper:is(
    :focus-within,
    [data-has-value],
    :has(input:-webkit-autofill),
    :has(input:autofill)
  )
  .jf-float-label {
  transform: translateY(0) scale(1);
}

.jetfuel-style-root input.jf-element:autofill,
.jetfuel-style-root textarea.jf-element:autofill,
.jetfuel-style-root select.jf-element:autofill,
.jetfuel-style-root input.jf-element:-webkit-autofill,
.jetfuel-style-root textarea.jf-element:-webkit-autofill,
.jetfuel-style-root select.jf-element:-webkit-autofill,
.jetfuel-style-root input.jf-element:-webkit-autofill:hover,
.jetfuel-style-root textarea.jf-element:-webkit-autofill:hover,
.jetfuel-style-root select.jf-element:-webkit-autofill:hover,
.jetfuel-style-root input.jf-element:-webkit-autofill:focus,
.jetfuel-style-root textarea.jf-element:-webkit-autofill:focus,
.jetfuel-style-root select.jf-element:-webkit-autofill:focus {
  color: var(--jf-text-color, inherit) !important;
  -webkit-text-fill-color: var(--jf-text-color, inherit) !important;
  font-size: var(--jf-text-size, inherit) !important;
  background-color: var(--jf-bg-color, inherit) !important;
  -webkit-box-shadow: 0 0 0 1000px var(--jf-bg-color, inherit) inset !important;
  box-shadow: 0 0 0 1000px var(--jf-bg-color, inherit) inset !important;
  line-height: var(--jf-line-height, inherit) !important;
}

/* Blue label on focus */
.jetfuel-style-root .jf-float-wrapper:focus-within .jf-float-label {
  color: #1d9bf0;
  color: var(--jf-border-color);
  opacity: 1;
}

/* Red label on error (overrides blue) */
.jetfuel-style-root .jf-float-wrapper[data-error] .jf-float-label {
  color: var(--jf-border-color, #f4212e);
  opacity: 1;
}

/* ---- Inner input/textarea ---- */
.jetfuel-style-root .jf-float-input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
}

.jetfuel-style-root .jf-float-input::placeholder {
  color: transparent;
  margin-top: 8px;
  margin-bottom: 8px;
}

/* Show placeholder only when focused and no value */
.jetfuel-style-root
  .jf-float-wrapper:focus-within:not([data-has-value])
  .jf-float-input::placeholder {
  color: var(--jf-border-color, hsl(var(--muted-foreground)));
}

/* ---- Counter (e.g. "0 / 50") ---- */
.jetfuel-style-root .jf-float-counter {
  position: absolute;
  right: 8px;
  top: 4px;
  font-size: 0.75rem;
  line-height: 1;
  color: var(--jf-border-color, hsl(var(--muted-foreground)));
  pointer-events: none;
}

/* ---- Error message below ---- */
.jetfuel-style-root .jf-float-error {
  font-size: 0.8125rem;
  line-height: 1;
  color: var(--jf-border-color, #f4212e);
  padding: 4px 8px 0;
}

/* ---- Date select inside float wrapper ---- */
.jetfuel-style-root .jf-float-select {
  border: none;
  outline: none;
  background: transparent;
  font-size: 1rem;
  line-height: 1.5;
  width: 100%;
  padding: 0;
  cursor: pointer;
  appearance: none;
}

/* Hide the default "Month"/"Day"/"Year" placeholder text color when no value */
.jetfuel-style-root .jf-float-select:invalid {
  color: transparent;
}

.jetfuel-style-root .jf-float-wrapper[data-has-value] .jf-float-select,
.jetfuel-style-root .jf-float-wrapper:focus-within .jf-float-select {
  color: hsl(var(--foreground));
}

/* ---- Date float variant (smaller wrapper) ---- */
.jetfuel-style-root .jf-date-float {
  position: relative;
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2715%27%20height%3D%279%27%20viewBox%3D%270%200%2015%209%27%20fill%3D%27none%27%3E%3Cpath%20d%3D%27M0%201.18333L1.17833%200L7.0475%205.875L12.9167%200L14.095%201.18333L7.0475%208.225L0%201.18333Z%27%20fill%3D%27%23000000%27/%3E%3C/svg%3E');
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 15px 9px;
  cursor: pointer;
}

[data-theme='dark'] .jetfuel-style-root .jf-date-float {
  background-image: url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2715%27%20height%3D%279%27%20viewBox%3D%270%200%2015%209%27%20fill%3D%27none%27%3E%3Cpath%20d%3D%27M0%201.18333L1.17833%200L7.0475%205.875L12.9167%200L14.095%201.18333L7.0475%208.225L0%201.18333Z%27%20fill%3D%27%23ffffff%27/%3E%3C/svg%3E');
}

.jetfuel-style-root [dir='rtl'] .jf-date-float {
  background-position: left 12px center;
}

/* ---- Phone float variant (split control) ---- */
.jetfuel-style-root .jf-phone-float {
  flex-direction: row;
  align-items: stretch;
  min-height: 48px;
  padding: 0;
  overflow: hidden;
}

/* No floating label for phone – it's a split control */
.jetfuel-style-root .jf-phone-float .jf-float-label {
  display: none;
}

/* Left section: flag + country code */
.jetfuel-style-root .jf-phone-split-left {
  display: flex;
  align-items: center;
  padding: 0 12px;
  border-right: 1px solid hsl(var(--nested-border, var(--border)));
  flex-shrink: 0;
  gap: 4px;
  cursor: pointer;
  user-select: none;
  position: relative;
}

.jetfuel-style-root .jf-phone-split-left:hover {
  background-color: hsl(var(--muted));
}

/* Right section: phone input */
.jetfuel-style-root .jf-phone-split-right {
  flex: 1;
  display: flex;
  align-items: center;
  min-width: 0;
}

.jetfuel-style-root .jf-phone-split-right input {
  border: none;
  outline: none;
  background: transparent;
  color: hsl(var(--foreground));
  font-size: 1rem;
  line-height: 1.5;
  width: 100%;
  padding: 12px;
}

.jetfuel-style-root .jf-phone-split-right input::placeholder {
  color: hsl(var(--muted-foreground));
}

/* ---- RTL support ---- */
[dir='rtl'] .jf-float-label {
  left: auto;
  transform-origin: right top;
}

[dir='rtl'] .jf-float-counter {
  right: auto;
  left: 8px;
}

/* Reset fieldset styling — used as a semantic wrapper around grouped inputs.
   Flex/grid layout is placed on a child div instead, since browsers don't
   fully support display:flex on fieldset elements. */
.jetfuel-style-root .jf-fieldset-reset {
  border: none;
  margin: 0;
  padding: 0;
  min-inline-size: 0;
}

/* Screen reader only — visually hidden but accessible */
.jetfuel-style-root .jf-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* VScroller + canScrollIndicator */

.jf-vscroller {
  position: relative;
  overflow-y: scroll;
  scrollbar-gutter: stable both-edges;
  /* Apple-native thin overlay scrollbar */
  scrollbar-width: thin;
  scrollbar-color: rgba(170, 170, 170, 0.5) transparent;
  -webkit-overflow-scrolling: touch;
}

/* Chrome/Safari/Edge scrollbar */
.jf-vscroller::-webkit-scrollbar {
  width: 8px;
}
.jf-vscroller::-webkit-scrollbar-track {
  background: transparent;
  margin-top: 12px; /* ← THIS is what makes the thumb start lower */
  margin-bottom: 12px; /* ← and stops it before the bottom */
}

.jf-vscroller::-webkit-scrollbar-thumb {
  background-color: rgba(170, 170, 170, 0.45);
  border-radius: 20px;
}
.jf-vscroller::-webkit-scrollbar-thumb:hover {
  background-color: rgba(200, 200, 200, 0.8);
}

.jf-can-scroll-indicator {
  opacity: 0;
}

/* Show fades only when needed */
.jf-vscroller.has-overflow:not(.at-top)
  + .jf-can-scroll-indicator.jf-scroll-indicator-up,
.jf-vscroller.has-overflow:not(.at-bottom)
  + .jf-can-scroll-indicator.jf-scroll-indicator-down {
  opacity: 1;
}

@keyframes jf-modal-enter {
  from {
    opacity: 0;
    transform: scale3d(0.92, 0.92, 1);
  }
  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
}
@keyframes jf-modal-exit {
  from {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
  to {
    opacity: 0;
    transform: scale3d(0.92, 0.92, 1);
  }
}
@keyframes jf-modal-mask-enter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes jf-modal-mask-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
[data-jf-modal='content'][data-state='open'] {
  animation: jf-modal-enter 150ms cubic-bezier(0.25, 0.1, 0.25, 1) both;
}
[data-jf-modal='content'][data-state='closed'] {
  animation: jf-modal-exit 150ms cubic-bezier(0.25, 0.1, 0.25, 1) both;
}
[data-jf-modal='content'][data-state='open']::backdrop {
  animation: jf-modal-mask-enter 150ms ease-out both;
}
[data-jf-modal='content'][data-state='closed']::backdrop {
  animation: jf-modal-mask-exit 150ms ease-out both;
}

/*
 * Invisible GSI hit layer for the native overlay pill.
 * Pattern: apps/web/src/components/google-sign-in-button.tsx
 * (\`absolute inset-0 opacity-0 **:size-full!\`). Forces the iframe and
 * Google's wrapper to fill the shell so the click target covers the face.
 * z-index keeps the hit above the paint-only face; the hit is a sibling of
 * the scaled face (not a child) so the iframe is never CSS-transformed.
 */
.jf-element.jf-gsi-hit {
  inset: 0;
  overflow: hidden;
  z-index: 10;
}
.jf-element.jf-gsi-hit,
.jf-element.jf-gsi-hit * {
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
}

/*
 * Native face of the overlay pill. Always Google-brand white (not
 * theme-inverted). Width pre-shrinks by --jf-scale so scale-* hosts lay
 * out at column/scale and paint at column width after transform.
 *
 * width/min-width are !important because payload \`w-*\` mods inject
 * \`.jetfuel-style-root .j…\` rules at runtime — equal specificity, later in
 * the cascade — and set BOTH properties (mods.ts \`w-\${i}\`), which re-breaks
 * the scale overshoot the pre-shrink exists to fix. The parent column owns
 * the face's size; mods still style everything else.
 *
 * pointer-events: none — paint only; clicks go to the sibling hit layer.
 */
.jf-element.jf-gsi-face {
  width: calc(100% / var(--jf-scale, 1)) !important;
  min-width: auto !important;
  background-color: #ffffff;
  border-color: #dadce0;
  color: #3c4043;
  font-size: 14px;
  pointer-events: none;
}
.jf-element.jf-gsi-face svg {
  width: 22px;
  height: 22px;
  pointer-events: none;
}
`,""]),e.exports=t}}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/jetfuel.4440552a.js.map