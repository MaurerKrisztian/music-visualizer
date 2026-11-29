(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();function Lh(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var f0={exports:{}},ts={},d0={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fr=Symbol.for("react.element"),Nh=Symbol.for("react.portal"),Dh=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),Fh=Symbol.for("react.profiler"),Ih=Symbol.for("react.provider"),Hh=Symbol.for("react.context"),Oh=Symbol.for("react.forward_ref"),Uh=Symbol.for("react.suspense"),qh=Symbol.for("react.memo"),$h=Symbol.for("react.lazy"),zc=Symbol.iterator;function Vh(e){return e===null||typeof e!="object"?null:(e=zc&&e[zc]||e["@@iterator"],typeof e=="function"?e:null)}var h0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},p0=Object.assign,m0={};function Do(e,t,n){this.props=e,this.context=t,this.refs=m0,this.updater=n||h0}Do.prototype.isReactComponent={};Do.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Do.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function g0(){}g0.prototype=Do.prototype;function Ci(e,t,n){this.props=e,this.context=t,this.refs=m0,this.updater=n||h0}var Ti=Ci.prototype=new g0;Ti.constructor=Ci;p0(Ti,Do.prototype);Ti.isPureReactComponent=!0;var Lc=Array.isArray,v0=Object.prototype.hasOwnProperty,Ei={current:null},x0={key:!0,ref:!0,__self:!0,__source:!0};function y0(e,t,n){var o,r={},a=null,s=null;if(t!=null)for(o in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)v0.call(t,o)&&!x0.hasOwnProperty(o)&&(r[o]=t[o]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var u=Array(l),f=0;f<l;f++)u[f]=arguments[f+2];r.children=u}if(e&&e.defaultProps)for(o in l=e.defaultProps,l)r[o]===void 0&&(r[o]=l[o]);return{$$typeof:Fr,type:e,key:a,ref:s,props:r,_owner:Ei.current}}function Wh(e,t){return{$$typeof:Fr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ri(e){return typeof e=="object"&&e!==null&&e.$$typeof===Fr}function Kh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Nc=/\/+/g;function Es(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Kh(""+e.key):t.toString(36)}function ga(e,t,n,o,r){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Fr:case Nh:s=!0}}if(s)return s=e,r=r(s),e=o===""?"."+Es(s,0):o,Lc(r)?(n="",e!=null&&(n=e.replace(Nc,"$&/")+"/"),ga(r,t,n,"",function(f){return f})):r!=null&&(Ri(r)&&(r=Wh(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Nc,"$&/")+"/")+e)),t.push(r)),1;if(s=0,o=o===""?".":o+":",Lc(e))for(var l=0;l<e.length;l++){a=e[l];var u=o+Es(a,l);s+=ga(a,t,n,u,r)}else if(u=Vh(e),typeof u=="function")for(e=u.call(e),l=0;!(a=e.next()).done;)a=a.value,u=o+Es(a,l++),s+=ga(a,t,n,u,r);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Yr(e,t,n){if(e==null)return e;var o=[],r=0;return ga(e,o,"","",function(a){return t.call(n,a,r++)}),o}function Gh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var We={current:null},va={transition:null},Xh={ReactCurrentDispatcher:We,ReactCurrentBatchConfig:va,ReactCurrentOwner:Ei};J.Children={map:Yr,forEach:function(e,t,n){Yr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Yr(e,function(){t++}),t},toArray:function(e){return Yr(e,function(t){return t})||[]},only:function(e){if(!Ri(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Component=Do;J.Fragment=Dh;J.Profiler=Fh;J.PureComponent=Ci;J.StrictMode=_h;J.Suspense=Uh;J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xh;J.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=p0({},e.props),r=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=Ei.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in t)v0.call(t,u)&&!x0.hasOwnProperty(u)&&(o[u]=t[u]===void 0&&l!==void 0?l[u]:t[u])}var u=arguments.length-2;if(u===1)o.children=n;else if(1<u){l=Array(u);for(var f=0;f<u;f++)l[f]=arguments[f+2];o.children=l}return{$$typeof:Fr,type:e.type,key:r,ref:a,props:o,_owner:s}};J.createContext=function(e){return e={$$typeof:Hh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ih,_context:e},e.Consumer=e};J.createElement=y0;J.createFactory=function(e){var t=y0.bind(null,e);return t.type=e,t};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:Oh,render:e}};J.isValidElement=Ri;J.lazy=function(e){return{$$typeof:$h,_payload:{_status:-1,_result:e},_init:Gh}};J.memo=function(e,t){return{$$typeof:qh,type:e,compare:t===void 0?null:t}};J.startTransition=function(e){var t=va.transition;va.transition={};try{e()}finally{va.transition=t}};J.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};J.useCallback=function(e,t){return We.current.useCallback(e,t)};J.useContext=function(e){return We.current.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e){return We.current.useDeferredValue(e)};J.useEffect=function(e,t){return We.current.useEffect(e,t)};J.useId=function(){return We.current.useId()};J.useImperativeHandle=function(e,t,n){return We.current.useImperativeHandle(e,t,n)};J.useInsertionEffect=function(e,t){return We.current.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return We.current.useLayoutEffect(e,t)};J.useMemo=function(e,t){return We.current.useMemo(e,t)};J.useReducer=function(e,t,n){return We.current.useReducer(e,t,n)};J.useRef=function(e){return We.current.useRef(e)};J.useState=function(e){return We.current.useState(e)};J.useSyncExternalStore=function(e,t,n){return We.current.useSyncExternalStore(e,t,n)};J.useTransition=function(){return We.current.useTransition()};J.version="18.2.0";d0.exports=J;var q=d0.exports;const Yh=Lh(q);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qh=q,Zh=Symbol.for("react.element"),Jh=Symbol.for("react.fragment"),ep=Object.prototype.hasOwnProperty,tp=Qh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,np={key:!0,ref:!0,__self:!0,__source:!0};function k0(e,t,n){var o,r={},a=null,s=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(o in t)ep.call(t,o)&&!np.hasOwnProperty(o)&&(r[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps,t)r[o]===void 0&&(r[o]=t[o]);return{$$typeof:Zh,type:e,key:a,ref:s,props:r,_owner:tp.current}}ts.Fragment=Jh;ts.jsx=k0;ts.jsxs=k0;f0.exports=ts;var i=f0.exports,w0={exports:{}},lt={},b0={exports:{}},S0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(B,L){var O=B.length;B.push(L);e:for(;0<O;){var X=O-1>>>1,$=B[X];if(0<r($,L))B[X]=L,B[O]=$,O=X;else break e}}function n(B){return B.length===0?null:B[0]}function o(B){if(B.length===0)return null;var L=B[0],O=B.pop();if(O!==L){B[0]=O;e:for(var X=0,$=B.length,E=$>>>1;X<E;){var F=2*(X+1)-1,U=B[F],N=F+1,se=B[N];if(0>r(U,O))N<$&&0>r(se,U)?(B[X]=se,B[N]=O,X=N):(B[X]=U,B[F]=O,X=F);else if(N<$&&0>r(se,O))B[X]=se,B[N]=O,X=N;else break e}}return L}function r(B,L){var O=B.sortIndex-L.sortIndex;return O!==0?O:B.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,l=s.now();e.unstable_now=function(){return s.now()-l}}var u=[],f=[],d=1,h=null,m=3,x=!1,y=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(B){for(var L=n(f);L!==null;){if(L.callback===null)o(f);else if(L.startTime<=B)o(f),L.sortIndex=L.expirationTime,t(u,L);else break;L=n(f)}}function g(B){if(M=!1,p(B),!y)if(n(u)!==null)y=!0,G(w);else{var L=n(f);L!==null&&_(g,L.startTime-B)}}function w(B,L){y=!1,M&&(M=!1,v(b),b=-1),x=!0;var O=m;try{for(p(L),h=n(u);h!==null&&(!(h.expirationTime>L)||B&&!z());){var X=h.callback;if(typeof X=="function"){h.callback=null,m=h.priorityLevel;var $=X(h.expirationTime<=L);L=e.unstable_now(),typeof $=="function"?h.callback=$:h===n(u)&&o(u),p(L)}else o(u);h=n(u)}if(h!==null)var E=!0;else{var F=n(f);F!==null&&_(g,F.startTime-L),E=!1}return E}finally{h=null,m=O,x=!1}}var k=!1,C=null,b=-1,A=5,T=-1;function z(){return!(e.unstable_now()-T<A)}function j(){if(C!==null){var B=e.unstable_now();T=B;var L=!0;try{L=C(!0,B)}finally{L?D():(k=!1,C=null)}}else k=!1}var D;if(typeof c=="function")D=function(){c(j)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,W=V.port2;V.port1.onmessage=j,D=function(){W.postMessage(null)}}else D=function(){S(j,0)};function G(B){C=B,k||(k=!0,D())}function _(B,L){b=S(function(){B(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(B){B.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,G(w))},e.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<B?Math.floor(1e3/B):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(B){switch(m){case 1:case 2:case 3:var L=3;break;default:L=m}var O=m;m=L;try{return B()}finally{m=O}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(B,L){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var O=m;m=B;try{return L()}finally{m=O}},e.unstable_scheduleCallback=function(B,L,O){var X=e.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?X+O:X):O=X,B){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=O+$,B={id:d++,callback:L,priorityLevel:B,startTime:O,expirationTime:$,sortIndex:-1},O>X?(B.sortIndex=O,t(f,B),n(u)===null&&B===n(f)&&(M?(v(b),b=-1):M=!0,_(g,O-X))):(B.sortIndex=$,t(u,B),y||x||(y=!0,G(w))),B},e.unstable_shouldYield=z,e.unstable_wrapCallback=function(B){var L=m;return function(){var O=m;m=L;try{return B.apply(this,arguments)}finally{m=O}}}})(S0);b0.exports=S0;var op=b0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M0=q,st=op;function P(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var C0=new Set,kr={};function qn(e,t){So(e,t),So(e+"Capture",t)}function So(e,t){for(kr[e]=t,e=0;e<t.length;e++)C0.add(t[e])}var Ot=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vl=Object.prototype.hasOwnProperty,rp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Dc={},_c={};function ap(e){return vl.call(_c,e)?!0:vl.call(Dc,e)?!1:rp.test(e)?_c[e]=!0:(Dc[e]=!0,!1)}function sp(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function lp(e,t,n,o){if(t===null||typeof t>"u"||sp(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ke(e,t,n,o,r,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var ze={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ze[e]=new Ke(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ze[t]=new Ke(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ze[e]=new Ke(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ze[e]=new Ke(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ze[e]=new Ke(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ze[e]=new Ke(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ze[e]=new Ke(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ze[e]=new Ke(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ze[e]=new Ke(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ai=/[\-:]([a-z])/g;function Bi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ai,Bi);ze[t]=new Ke(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ai,Bi);ze[t]=new Ke(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ai,Bi);ze[t]=new Ke(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ze[e]=new Ke(e,1,!1,e.toLowerCase(),null,!1,!1)});ze.xlinkHref=new Ke("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ze[e]=new Ke(e,1,!1,e.toLowerCase(),null,!0,!0)});function ji(e,t,n,o){var r=ze.hasOwnProperty(t)?ze[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(lp(t,n,r,o)&&(n=null),o||r===null?ap(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,o=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var Wt=M0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qr=Symbol.for("react.element"),eo=Symbol.for("react.portal"),to=Symbol.for("react.fragment"),Pi=Symbol.for("react.strict_mode"),xl=Symbol.for("react.profiler"),T0=Symbol.for("react.provider"),E0=Symbol.for("react.context"),zi=Symbol.for("react.forward_ref"),yl=Symbol.for("react.suspense"),kl=Symbol.for("react.suspense_list"),Li=Symbol.for("react.memo"),en=Symbol.for("react.lazy"),R0=Symbol.for("react.offscreen"),Fc=Symbol.iterator;function Wo(e){return e===null||typeof e!="object"?null:(e=Fc&&e[Fc]||e["@@iterator"],typeof e=="function"?e:null)}var he=Object.assign,Rs;function or(e){if(Rs===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Rs=t&&t[1]||""}return`
`+Rs+e}var As=!1;function Bs(e,t){if(!e||As)return"";As=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var o=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){o=f}e.call(t.prototype)}else{try{throw Error()}catch(f){o=f}e()}}catch(f){if(f&&o&&typeof f.stack=="string"){for(var r=f.stack.split(`
`),a=o.stack.split(`
`),s=r.length-1,l=a.length-1;1<=s&&0<=l&&r[s]!==a[l];)l--;for(;1<=s&&0<=l;s--,l--)if(r[s]!==a[l]){if(s!==1||l!==1)do if(s--,l--,0>l||r[s]!==a[l]){var u=`
`+r[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=l);break}}}finally{As=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?or(e):""}function ip(e){switch(e.tag){case 5:return or(e.type);case 16:return or("Lazy");case 13:return or("Suspense");case 19:return or("SuspenseList");case 0:case 2:case 15:return e=Bs(e.type,!1),e;case 11:return e=Bs(e.type.render,!1),e;case 1:return e=Bs(e.type,!0),e;default:return""}}function wl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case to:return"Fragment";case eo:return"Portal";case xl:return"Profiler";case Pi:return"StrictMode";case yl:return"Suspense";case kl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case E0:return(e.displayName||"Context")+".Consumer";case T0:return(e._context.displayName||"Context")+".Provider";case zi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Li:return t=e.displayName||null,t!==null?t:wl(e.type)||"Memo";case en:t=e._payload,e=e._init;try{return wl(e(t))}catch{}}return null}function cp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return wl(t);case 8:return t===Pi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function vn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function A0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function up(e){var t=A0(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){o=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(s){o=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zr(e){e._valueTracker||(e._valueTracker=up(e))}function B0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=A0(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Ra(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function bl(e,t){var n=t.checked;return he({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ic(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=vn(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function j0(e,t){t=t.checked,t!=null&&ji(e,"checked",t,!1)}function Sl(e,t){j0(e,t);var n=vn(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ml(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ml(e,t.type,vn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Hc(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ml(e,t,n){(t!=="number"||Ra(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var rr=Array.isArray;function go(e,t,n,o){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&o&&(e[n].defaultSelected=!0)}else{for(n=""+vn(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Cl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(P(91));return he({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Oc(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(P(92));if(rr(n)){if(1<n.length)throw Error(P(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:vn(n)}}function P0(e,t){var n=vn(t.value),o=vn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function Uc(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function z0(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Tl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?z0(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Jr,L0=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Jr=Jr||document.createElement("div"),Jr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Jr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function wr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var cr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fp=["Webkit","ms","Moz","O"];Object.keys(cr).forEach(function(e){fp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),cr[t]=cr[e]})});function N0(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||cr.hasOwnProperty(e)&&cr[e]?(""+t).trim():t+"px"}function D0(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,r=N0(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,r):e[n]=r}}var dp=he({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function El(e,t){if(t){if(dp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(P(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(P(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(P(61))}if(t.style!=null&&typeof t.style!="object")throw Error(P(62))}}function Rl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Al=null;function Ni(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bl=null,vo=null,xo=null;function qc(e){if(e=Or(e)){if(typeof Bl!="function")throw Error(P(280));var t=e.stateNode;t&&(t=ss(t),Bl(e.stateNode,e.type,t))}}function _0(e){vo?xo?xo.push(e):xo=[e]:vo=e}function F0(){if(vo){var e=vo,t=xo;if(xo=vo=null,qc(e),t)for(e=0;e<t.length;e++)qc(t[e])}}function I0(e,t){return e(t)}function H0(){}var js=!1;function O0(e,t,n){if(js)return e(t,n);js=!0;try{return I0(e,t,n)}finally{js=!1,(vo!==null||xo!==null)&&(H0(),F0())}}function br(e,t){var n=e.stateNode;if(n===null)return null;var o=ss(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(P(231,t,typeof n));return n}var jl=!1;if(Ot)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){jl=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{jl=!1}function hp(e,t,n,o,r,a,s,l,u){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(d){this.onError(d)}}var ur=!1,Aa=null,Ba=!1,Pl=null,pp={onError:function(e){ur=!0,Aa=e}};function mp(e,t,n,o,r,a,s,l,u){ur=!1,Aa=null,hp.apply(pp,arguments)}function gp(e,t,n,o,r,a,s,l,u){if(mp.apply(this,arguments),ur){if(ur){var f=Aa;ur=!1,Aa=null}else throw Error(P(198));Ba||(Ba=!0,Pl=f)}}function $n(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function U0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function $c(e){if($n(e)!==e)throw Error(P(188))}function vp(e){var t=e.alternate;if(!t){if(t=$n(e),t===null)throw Error(P(188));return t!==e?null:e}for(var n=e,o=t;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(o=r.return,o!==null){n=o;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return $c(r),e;if(a===o)return $c(r),t;a=a.sibling}throw Error(P(188))}if(n.return!==o.return)n=r,o=a;else{for(var s=!1,l=r.child;l;){if(l===n){s=!0,n=r,o=a;break}if(l===o){s=!0,o=r,n=a;break}l=l.sibling}if(!s){for(l=a.child;l;){if(l===n){s=!0,n=a,o=r;break}if(l===o){s=!0,o=a,n=r;break}l=l.sibling}if(!s)throw Error(P(189))}}if(n.alternate!==o)throw Error(P(190))}if(n.tag!==3)throw Error(P(188));return n.stateNode.current===n?e:t}function q0(e){return e=vp(e),e!==null?$0(e):null}function $0(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=$0(e);if(t!==null)return t;e=e.sibling}return null}var V0=st.unstable_scheduleCallback,Vc=st.unstable_cancelCallback,xp=st.unstable_shouldYield,yp=st.unstable_requestPaint,xe=st.unstable_now,kp=st.unstable_getCurrentPriorityLevel,Di=st.unstable_ImmediatePriority,W0=st.unstable_UserBlockingPriority,ja=st.unstable_NormalPriority,wp=st.unstable_LowPriority,K0=st.unstable_IdlePriority,ns=null,jt=null;function bp(e){if(jt&&typeof jt.onCommitFiberRoot=="function")try{jt.onCommitFiberRoot(ns,e,void 0,(e.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:Cp,Sp=Math.log,Mp=Math.LN2;function Cp(e){return e>>>=0,e===0?32:31-(Sp(e)/Mp|0)|0}var ea=64,ta=4194304;function ar(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Pa(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,r=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~r;l!==0?o=ar(l):(a&=s,a!==0&&(o=ar(a)))}else s=n&~r,s!==0?o=ar(s):a!==0&&(o=ar(a));if(o===0)return 0;if(t!==0&&t!==o&&!(t&r)&&(r=o&-o,a=t&-t,r>=a||r===16&&(a&4194240)!==0))return t;if(o&4&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-bt(t),r=1<<n,o|=e[n],t&=~r;return o}function Tp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ep(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-bt(a),l=1<<s,u=r[s];u===-1?(!(l&n)||l&o)&&(r[s]=Tp(l,t)):u<=t&&(e.expiredLanes|=l),a&=~l}}function zl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function G0(){var e=ea;return ea<<=1,!(ea&4194240)&&(ea=64),e}function Ps(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ir(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-bt(t),e[t]=n}function Rp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-bt(n),a=1<<r;t[r]=0,o[r]=-1,e[r]=-1,n&=~a}}function _i(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-bt(n),r=1<<o;r&t|e[o]&t&&(e[o]|=t),n&=~r}}var ae=0;function X0(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Y0,Fi,Q0,Z0,J0,Ll=!1,na=[],ln=null,cn=null,un=null,Sr=new Map,Mr=new Map,on=[],Ap="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wc(e,t){switch(e){case"focusin":case"focusout":ln=null;break;case"dragenter":case"dragleave":cn=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":Sr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mr.delete(t.pointerId)}}function Go(e,t,n,o,r,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:a,targetContainers:[r]},t!==null&&(t=Or(t),t!==null&&Fi(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Bp(e,t,n,o,r){switch(t){case"focusin":return ln=Go(ln,e,t,n,o,r),!0;case"dragenter":return cn=Go(cn,e,t,n,o,r),!0;case"mouseover":return un=Go(un,e,t,n,o,r),!0;case"pointerover":var a=r.pointerId;return Sr.set(a,Go(Sr.get(a)||null,e,t,n,o,r)),!0;case"gotpointercapture":return a=r.pointerId,Mr.set(a,Go(Mr.get(a)||null,e,t,n,o,r)),!0}return!1}function ef(e){var t=jn(e.target);if(t!==null){var n=$n(t);if(n!==null){if(t=n.tag,t===13){if(t=U0(n),t!==null){e.blockedOn=t,J0(e.priority,function(){Q0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function xa(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Nl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);Al=o,n.target.dispatchEvent(o),Al=null}else return t=Or(n),t!==null&&Fi(t),e.blockedOn=n,!1;t.shift()}return!0}function Kc(e,t,n){xa(e)&&n.delete(t)}function jp(){Ll=!1,ln!==null&&xa(ln)&&(ln=null),cn!==null&&xa(cn)&&(cn=null),un!==null&&xa(un)&&(un=null),Sr.forEach(Kc),Mr.forEach(Kc)}function Xo(e,t){e.blockedOn===t&&(e.blockedOn=null,Ll||(Ll=!0,st.unstable_scheduleCallback(st.unstable_NormalPriority,jp)))}function Cr(e){function t(r){return Xo(r,e)}if(0<na.length){Xo(na[0],e);for(var n=1;n<na.length;n++){var o=na[n];o.blockedOn===e&&(o.blockedOn=null)}}for(ln!==null&&Xo(ln,e),cn!==null&&Xo(cn,e),un!==null&&Xo(un,e),Sr.forEach(t),Mr.forEach(t),n=0;n<on.length;n++)o=on[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<on.length&&(n=on[0],n.blockedOn===null);)ef(n),n.blockedOn===null&&on.shift()}var yo=Wt.ReactCurrentBatchConfig,za=!0;function Pp(e,t,n,o){var r=ae,a=yo.transition;yo.transition=null;try{ae=1,Ii(e,t,n,o)}finally{ae=r,yo.transition=a}}function zp(e,t,n,o){var r=ae,a=yo.transition;yo.transition=null;try{ae=4,Ii(e,t,n,o)}finally{ae=r,yo.transition=a}}function Ii(e,t,n,o){if(za){var r=Nl(e,t,n,o);if(r===null)Us(e,t,o,La,n),Wc(e,o);else if(Bp(r,e,t,n,o))o.stopPropagation();else if(Wc(e,o),t&4&&-1<Ap.indexOf(e)){for(;r!==null;){var a=Or(r);if(a!==null&&Y0(a),a=Nl(e,t,n,o),a===null&&Us(e,t,o,La,n),a===r)break;r=a}r!==null&&o.stopPropagation()}else Us(e,t,o,null,n)}}var La=null;function Nl(e,t,n,o){if(La=null,e=Ni(o),e=jn(e),e!==null)if(t=$n(e),t===null)e=null;else if(n=t.tag,n===13){if(e=U0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return La=e,null}function tf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kp()){case Di:return 1;case W0:return 4;case ja:case wp:return 16;case K0:return 536870912;default:return 16}default:return 16}}var an=null,Hi=null,ya=null;function nf(){if(ya)return ya;var e,t=Hi,n=t.length,o,r="value"in an?an.value:an.textContent,a=r.length;for(e=0;e<n&&t[e]===r[e];e++);var s=n-e;for(o=1;o<=s&&t[n-o]===r[a-o];o++);return ya=r.slice(e,1<o?1-o:void 0)}function ka(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function oa(){return!0}function Gc(){return!1}function it(e){function t(n,o,r,a,s){this._reactName=n,this._targetInst=r,this.type=o,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?oa:Gc,this.isPropagationStopped=Gc,this}return he(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=oa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=oa)},persist:function(){},isPersistent:oa}),t}var _o={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oi=it(_o),Hr=he({},_o,{view:0,detail:0}),Lp=it(Hr),zs,Ls,Yo,os=he({},Hr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ui,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yo&&(Yo&&e.type==="mousemove"?(zs=e.screenX-Yo.screenX,Ls=e.screenY-Yo.screenY):Ls=zs=0,Yo=e),zs)},movementY:function(e){return"movementY"in e?e.movementY:Ls}}),Xc=it(os),Np=he({},os,{dataTransfer:0}),Dp=it(Np),_p=he({},Hr,{relatedTarget:0}),Ns=it(_p),Fp=he({},_o,{animationName:0,elapsedTime:0,pseudoElement:0}),Ip=it(Fp),Hp=he({},_o,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Op=it(Hp),Up=he({},_o,{data:0}),Yc=it(Up),qp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$p={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vp[e])?!!t[e]:!1}function Ui(){return Wp}var Kp=he({},Hr,{key:function(e){if(e.key){var t=qp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ka(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$p[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ui,charCode:function(e){return e.type==="keypress"?ka(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ka(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gp=it(Kp),Xp=he({},os,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qc=it(Xp),Yp=he({},Hr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ui}),Qp=it(Yp),Zp=he({},_o,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jp=it(Zp),em=he({},os,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),tm=it(em),nm=[9,13,27,32],qi=Ot&&"CompositionEvent"in window,fr=null;Ot&&"documentMode"in document&&(fr=document.documentMode);var om=Ot&&"TextEvent"in window&&!fr,of=Ot&&(!qi||fr&&8<fr&&11>=fr),Zc=" ",Jc=!1;function rf(e,t){switch(e){case"keyup":return nm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function af(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var no=!1;function rm(e,t){switch(e){case"compositionend":return af(t);case"keypress":return t.which!==32?null:(Jc=!0,Zc);case"textInput":return e=t.data,e===Zc&&Jc?null:e;default:return null}}function am(e,t){if(no)return e==="compositionend"||!qi&&rf(e,t)?(e=nf(),ya=Hi=an=null,no=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return of&&t.locale!=="ko"?null:t.data;default:return null}}var sm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function eu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!sm[e.type]:t==="textarea"}function sf(e,t,n,o){_0(o),t=Na(t,"onChange"),0<t.length&&(n=new Oi("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var dr=null,Tr=null;function lm(e){xf(e,0)}function rs(e){var t=ao(e);if(B0(t))return e}function im(e,t){if(e==="change")return t}var lf=!1;if(Ot){var Ds;if(Ot){var _s="oninput"in document;if(!_s){var tu=document.createElement("div");tu.setAttribute("oninput","return;"),_s=typeof tu.oninput=="function"}Ds=_s}else Ds=!1;lf=Ds&&(!document.documentMode||9<document.documentMode)}function nu(){dr&&(dr.detachEvent("onpropertychange",cf),Tr=dr=null)}function cf(e){if(e.propertyName==="value"&&rs(Tr)){var t=[];sf(t,Tr,e,Ni(e)),O0(lm,t)}}function cm(e,t,n){e==="focusin"?(nu(),dr=t,Tr=n,dr.attachEvent("onpropertychange",cf)):e==="focusout"&&nu()}function um(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rs(Tr)}function fm(e,t){if(e==="click")return rs(t)}function dm(e,t){if(e==="input"||e==="change")return rs(t)}function hm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mt=typeof Object.is=="function"?Object.is:hm;function Er(e,t){if(Mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var r=n[o];if(!vl.call(t,r)||!Mt(e[r],t[r]))return!1}return!0}function ou(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ru(e,t){var n=ou(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ou(n)}}function uf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?uf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ff(){for(var e=window,t=Ra();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ra(e.document)}return t}function $i(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function pm(e){var t=ff(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&uf(n.ownerDocument.documentElement,n)){if(o!==null&&$i(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,a=Math.min(o.start,r);o=o.end===void 0?a:Math.min(o.end,r),!e.extend&&a>o&&(r=o,o=a,a=r),r=ru(n,a);var s=ru(n,o);r&&s&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),a>o?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var mm=Ot&&"documentMode"in document&&11>=document.documentMode,oo=null,Dl=null,hr=null,_l=!1;function au(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_l||oo==null||oo!==Ra(o)||(o=oo,"selectionStart"in o&&$i(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),hr&&Er(hr,o)||(hr=o,o=Na(Dl,"onSelect"),0<o.length&&(t=new Oi("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=oo)))}function ra(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ro={animationend:ra("Animation","AnimationEnd"),animationiteration:ra("Animation","AnimationIteration"),animationstart:ra("Animation","AnimationStart"),transitionend:ra("Transition","TransitionEnd")},Fs={},df={};Ot&&(df=document.createElement("div").style,"AnimationEvent"in window||(delete ro.animationend.animation,delete ro.animationiteration.animation,delete ro.animationstart.animation),"TransitionEvent"in window||delete ro.transitionend.transition);function as(e){if(Fs[e])return Fs[e];if(!ro[e])return e;var t=ro[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in df)return Fs[e]=t[n];return e}var hf=as("animationend"),pf=as("animationiteration"),mf=as("animationstart"),gf=as("transitionend"),vf=new Map,su="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wn(e,t){vf.set(e,t),qn(t,[e])}for(var Is=0;Is<su.length;Is++){var Hs=su[Is],gm=Hs.toLowerCase(),vm=Hs[0].toUpperCase()+Hs.slice(1);wn(gm,"on"+vm)}wn(hf,"onAnimationEnd");wn(pf,"onAnimationIteration");wn(mf,"onAnimationStart");wn("dblclick","onDoubleClick");wn("focusin","onFocus");wn("focusout","onBlur");wn(gf,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xm=new Set("cancel close invalid load scroll toggle".split(" ").concat(sr));function lu(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,gp(o,t,void 0,e),e.currentTarget=null}function xf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],r=o.event;o=o.listeners;e:{var a=void 0;if(t)for(var s=o.length-1;0<=s;s--){var l=o[s],u=l.instance,f=l.currentTarget;if(l=l.listener,u!==a&&r.isPropagationStopped())break e;lu(r,l,f),a=u}else for(s=0;s<o.length;s++){if(l=o[s],u=l.instance,f=l.currentTarget,l=l.listener,u!==a&&r.isPropagationStopped())break e;lu(r,l,f),a=u}}}if(Ba)throw e=Pl,Ba=!1,Pl=null,e}function ie(e,t){var n=t[Ul];n===void 0&&(n=t[Ul]=new Set);var o=e+"__bubble";n.has(o)||(yf(t,e,2,!1),n.add(o))}function Os(e,t,n){var o=0;t&&(o|=4),yf(n,e,o,t)}var aa="_reactListening"+Math.random().toString(36).slice(2);function Rr(e){if(!e[aa]){e[aa]=!0,C0.forEach(function(n){n!=="selectionchange"&&(xm.has(n)||Os(n,!1,e),Os(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[aa]||(t[aa]=!0,Os("selectionchange",!1,t))}}function yf(e,t,n,o){switch(tf(t)){case 1:var r=Pp;break;case 4:r=zp;break;default:r=Ii}n=r.bind(null,t,n,e),r=void 0,!jl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Us(e,t,n,o,r){var a=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var l=o.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(s===4)for(s=o.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===r||u.nodeType===8&&u.parentNode===r))return;s=s.return}for(;l!==null;){if(s=jn(l),s===null)return;if(u=s.tag,u===5||u===6){o=a=s;continue e}l=l.parentNode}}o=o.return}O0(function(){var f=a,d=Ni(n),h=[];e:{var m=vf.get(e);if(m!==void 0){var x=Oi,y=e;switch(e){case"keypress":if(ka(n)===0)break e;case"keydown":case"keyup":x=Gp;break;case"focusin":y="focus",x=Ns;break;case"focusout":y="blur",x=Ns;break;case"beforeblur":case"afterblur":x=Ns;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=Xc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=Dp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=Qp;break;case hf:case pf:case mf:x=Ip;break;case gf:x=Jp;break;case"scroll":x=Lp;break;case"wheel":x=tm;break;case"copy":case"cut":case"paste":x=Op;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Qc}var M=(t&4)!==0,S=!M&&e==="scroll",v=M?m!==null?m+"Capture":null:m;M=[];for(var c=f,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,v!==null&&(g=br(c,v),g!=null&&M.push(Ar(c,g,p)))),S)break;c=c.return}0<M.length&&(m=new x(m,y,null,n,d),h.push({event:m,listeners:M}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&n!==Al&&(y=n.relatedTarget||n.fromElement)&&(jn(y)||y[Ut]))break e;if((x||m)&&(m=d.window===d?d:(m=d.ownerDocument)?m.defaultView||m.parentWindow:window,x?(y=n.relatedTarget||n.toElement,x=f,y=y?jn(y):null,y!==null&&(S=$n(y),y!==S||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=f),x!==y)){if(M=Xc,g="onMouseLeave",v="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(M=Qc,g="onPointerLeave",v="onPointerEnter",c="pointer"),S=x==null?m:ao(x),p=y==null?m:ao(y),m=new M(g,c+"leave",x,n,d),m.target=S,m.relatedTarget=p,g=null,jn(d)===f&&(M=new M(v,c+"enter",y,n,d),M.target=p,M.relatedTarget=S,g=M),S=g,x&&y)t:{for(M=x,v=y,c=0,p=M;p;p=Gn(p))c++;for(p=0,g=v;g;g=Gn(g))p++;for(;0<c-p;)M=Gn(M),c--;for(;0<p-c;)v=Gn(v),p--;for(;c--;){if(M===v||v!==null&&M===v.alternate)break t;M=Gn(M),v=Gn(v)}M=null}else M=null;x!==null&&iu(h,m,x,M,!1),y!==null&&S!==null&&iu(h,S,y,M,!0)}}e:{if(m=f?ao(f):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var w=im;else if(eu(m))if(lf)w=dm;else{w=um;var k=cm}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(w=fm);if(w&&(w=w(e,f))){sf(h,w,n,d);break e}k&&k(e,m,f),e==="focusout"&&(k=m._wrapperState)&&k.controlled&&m.type==="number"&&Ml(m,"number",m.value)}switch(k=f?ao(f):window,e){case"focusin":(eu(k)||k.contentEditable==="true")&&(oo=k,Dl=f,hr=null);break;case"focusout":hr=Dl=oo=null;break;case"mousedown":_l=!0;break;case"contextmenu":case"mouseup":case"dragend":_l=!1,au(h,n,d);break;case"selectionchange":if(mm)break;case"keydown":case"keyup":au(h,n,d)}var C;if(qi)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else no?rf(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(of&&n.locale!=="ko"&&(no||b!=="onCompositionStart"?b==="onCompositionEnd"&&no&&(C=nf()):(an=d,Hi="value"in an?an.value:an.textContent,no=!0)),k=Na(f,b),0<k.length&&(b=new Yc(b,e,null,n,d),h.push({event:b,listeners:k}),C?b.data=C:(C=af(n),C!==null&&(b.data=C)))),(C=om?rm(e,n):am(e,n))&&(f=Na(f,"onBeforeInput"),0<f.length&&(d=new Yc("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:f}),d.data=C))}xf(h,t)})}function Ar(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Na(e,t){for(var n=t+"Capture",o=[];e!==null;){var r=e,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=br(e,n),a!=null&&o.unshift(Ar(e,a,r)),a=br(e,t),a!=null&&o.push(Ar(e,a,r))),e=e.return}return o}function Gn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function iu(e,t,n,o,r){for(var a=t._reactName,s=[];n!==null&&n!==o;){var l=n,u=l.alternate,f=l.stateNode;if(u!==null&&u===o)break;l.tag===5&&f!==null&&(l=f,r?(u=br(n,a),u!=null&&s.unshift(Ar(n,u,l))):r||(u=br(n,a),u!=null&&s.push(Ar(n,u,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var ym=/\r\n?/g,km=/\u0000|\uFFFD/g;function cu(e){return(typeof e=="string"?e:""+e).replace(ym,`
`).replace(km,"")}function sa(e,t,n){if(t=cu(t),cu(e)!==t&&n)throw Error(P(425))}function Da(){}var Fl=null,Il=null;function Hl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ol=typeof setTimeout=="function"?setTimeout:void 0,wm=typeof clearTimeout=="function"?clearTimeout:void 0,uu=typeof Promise=="function"?Promise:void 0,bm=typeof queueMicrotask=="function"?queueMicrotask:typeof uu<"u"?function(e){return uu.resolve(null).then(e).catch(Sm)}:Ol;function Sm(e){setTimeout(function(){throw e})}function qs(e,t){var n=t,o=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(o===0){e.removeChild(r),Cr(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=r}while(n);Cr(t)}function fn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function fu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Fo=Math.random().toString(36).slice(2),At="__reactFiber$"+Fo,Br="__reactProps$"+Fo,Ut="__reactContainer$"+Fo,Ul="__reactEvents$"+Fo,Mm="__reactListeners$"+Fo,Cm="__reactHandles$"+Fo;function jn(e){var t=e[At];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ut]||n[At]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fu(e);e!==null;){if(n=e[At])return n;e=fu(e)}return t}e=n,n=e.parentNode}return null}function Or(e){return e=e[At]||e[Ut],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ao(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(P(33))}function ss(e){return e[Br]||null}var ql=[],so=-1;function bn(e){return{current:e}}function ce(e){0>so||(e.current=ql[so],ql[so]=null,so--)}function le(e,t){so++,ql[so]=e.current,e.current=t}var xn={},He=bn(xn),Ze=bn(!1),Fn=xn;function Mo(e,t){var n=e.type.contextTypes;if(!n)return xn;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=t[a];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Je(e){return e=e.childContextTypes,e!=null}function _a(){ce(Ze),ce(He)}function du(e,t,n){if(He.current!==xn)throw Error(P(168));le(He,t),le(Ze,n)}function kf(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(P(108,cp(e)||"Unknown",r));return he({},n,o)}function Fa(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xn,Fn=He.current,le(He,e),le(Ze,Ze.current),!0}function hu(e,t,n){var o=e.stateNode;if(!o)throw Error(P(169));n?(e=kf(e,t,Fn),o.__reactInternalMemoizedMergedChildContext=e,ce(Ze),ce(He),le(He,e)):ce(Ze),le(Ze,n)}var _t=null,ls=!1,$s=!1;function wf(e){_t===null?_t=[e]:_t.push(e)}function Tm(e){ls=!0,wf(e)}function Sn(){if(!$s&&_t!==null){$s=!0;var e=0,t=ae;try{var n=_t;for(ae=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}_t=null,ls=!1}catch(r){throw _t!==null&&(_t=_t.slice(e+1)),V0(Di,Sn),r}finally{ae=t,$s=!1}}return null}var lo=[],io=0,Ia=null,Ha=0,ct=[],ut=0,In=null,Ft=1,It="";function An(e,t){lo[io++]=Ha,lo[io++]=Ia,Ia=e,Ha=t}function bf(e,t,n){ct[ut++]=Ft,ct[ut++]=It,ct[ut++]=In,In=e;var o=Ft;e=It;var r=32-bt(o)-1;o&=~(1<<r),n+=1;var a=32-bt(t)+r;if(30<a){var s=r-r%5;a=(o&(1<<s)-1).toString(32),o>>=s,r-=s,Ft=1<<32-bt(t)+r|n<<r|o,It=a+e}else Ft=1<<a|n<<r|o,It=e}function Vi(e){e.return!==null&&(An(e,1),bf(e,1,0))}function Wi(e){for(;e===Ia;)Ia=lo[--io],lo[io]=null,Ha=lo[--io],lo[io]=null;for(;e===In;)In=ct[--ut],ct[ut]=null,It=ct[--ut],ct[ut]=null,Ft=ct[--ut],ct[ut]=null}var at=null,ot=null,ue=!1,kt=null;function Sf(e,t){var n=ft(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function pu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,at=e,ot=fn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,at=e,ot=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=In!==null?{id:Ft,overflow:It}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ft(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,at=e,ot=null,!0):!1;default:return!1}}function $l(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Vl(e){if(ue){var t=ot;if(t){var n=t;if(!pu(e,t)){if($l(e))throw Error(P(418));t=fn(n.nextSibling);var o=at;t&&pu(e,t)?Sf(o,n):(e.flags=e.flags&-4097|2,ue=!1,at=e)}}else{if($l(e))throw Error(P(418));e.flags=e.flags&-4097|2,ue=!1,at=e}}}function mu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;at=e}function la(e){if(e!==at)return!1;if(!ue)return mu(e),ue=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Hl(e.type,e.memoizedProps)),t&&(t=ot)){if($l(e))throw Mf(),Error(P(418));for(;t;)Sf(e,t),t=fn(t.nextSibling)}if(mu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ot=fn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ot=null}}else ot=at?fn(e.stateNode.nextSibling):null;return!0}function Mf(){for(var e=ot;e;)e=fn(e.nextSibling)}function Co(){ot=at=null,ue=!1}function Ki(e){kt===null?kt=[e]:kt.push(e)}var Em=Wt.ReactCurrentBatchConfig;function xt(e,t){if(e&&e.defaultProps){t=he({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var Oa=bn(null),Ua=null,co=null,Gi=null;function Xi(){Gi=co=Ua=null}function Yi(e){var t=Oa.current;ce(Oa),e._currentValue=t}function Wl(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function ko(e,t){Ua=e,Gi=co=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Qe=!0),e.firstContext=null)}function pt(e){var t=e._currentValue;if(Gi!==e)if(e={context:e,memoizedValue:t,next:null},co===null){if(Ua===null)throw Error(P(308));co=e,Ua.dependencies={lanes:0,firstContext:e}}else co=co.next=e;return t}var Pn=null;function Qi(e){Pn===null?Pn=[e]:Pn.push(e)}function Cf(e,t,n,o){var r=t.interleaved;return r===null?(n.next=n,Qi(t)):(n.next=r.next,r.next=n),t.interleaved=n,qt(e,o)}function qt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var tn=!1;function Zi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Tf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ht(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dn(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,oe&2){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,qt(e,n)}return r=o.interleaved,r===null?(t.next=t,Qi(o)):(t.next=r.next,r.next=t),o.interleaved=t,qt(e,n)}function wa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,_i(e,n)}}function gu(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?r=a=t:a=a.next=t}else r=a=t;n={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function qa(e,t,n,o){var r=e.updateQueue;tn=!1;var a=r.firstBaseUpdate,s=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var u=l,f=u.next;u.next=null,s===null?a=f:s.next=f,s=u;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==s&&(l===null?d.firstBaseUpdate=f:l.next=f,d.lastBaseUpdate=u))}if(a!==null){var h=r.baseState;s=0,d=f=u=null,l=a;do{var m=l.lane,x=l.eventTime;if((o&m)===m){d!==null&&(d=d.next={eventTime:x,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=e,M=l;switch(m=t,x=n,M.tag){case 1:if(y=M.payload,typeof y=="function"){h=y.call(x,h,m);break e}h=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,m=typeof y=="function"?y.call(x,h,m):y,m==null)break e;h=he({},h,m);break e;case 2:tn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=r.effects,m===null?r.effects=[l]:m.push(l))}else x={eventTime:x,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(f=d=x,u=h):d=d.next=x,s|=m;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;m=l,l=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(d===null&&(u=h),r.baseState=u,r.firstBaseUpdate=f,r.lastBaseUpdate=d,t=r.shared.interleaved,t!==null){r=t;do s|=r.lane,r=r.next;while(r!==t)}else a===null&&(r.shared.lanes=0);On|=s,e.lanes=s,e.memoizedState=h}}function vu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=n,typeof r!="function")throw Error(P(191,r));r.call(o)}}}var Ef=new M0.Component().refs;function Kl(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:he({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var is={isMounted:function(e){return(e=e._reactInternals)?$n(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Ve(),r=pn(e),a=Ht(o,r);a.payload=t,n!=null&&(a.callback=n),t=dn(e,a,r),t!==null&&(St(t,e,r,o),wa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Ve(),r=pn(e),a=Ht(o,r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=dn(e,a,r),t!==null&&(St(t,e,r,o),wa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ve(),o=pn(e),r=Ht(n,o);r.tag=2,t!=null&&(r.callback=t),t=dn(e,r,o),t!==null&&(St(t,e,o,n),wa(t,e,o))}};function xu(e,t,n,o,r,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,a,s):t.prototype&&t.prototype.isPureReactComponent?!Er(n,o)||!Er(r,a):!0}function Rf(e,t,n){var o=!1,r=xn,a=t.contextType;return typeof a=="object"&&a!==null?a=pt(a):(r=Je(t)?Fn:He.current,o=t.contextTypes,a=(o=o!=null)?Mo(e,r):xn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=is,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),t}function yu(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&is.enqueueReplaceState(t,t.state,null)}function Gl(e,t,n,o){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs=Ef,Zi(e);var a=t.contextType;typeof a=="object"&&a!==null?r.context=pt(a):(a=Je(t)?Fn:He.current,r.context=Mo(e,a)),r.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Kl(e,t,a,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&is.enqueueReplaceState(r,r.state,null),qa(e,n,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Qo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(P(309));var o=n.stateNode}if(!o)throw Error(P(147,e));var r=o,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var l=r.refs;l===Ef&&(l=r.refs={}),s===null?delete l[a]:l[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(P(284));if(!n._owner)throw Error(P(290,e))}return e}function ia(e,t){throw e=Object.prototype.toString.call(t),Error(P(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function ku(e){var t=e._init;return t(e._payload)}function Af(e){function t(v,c){if(e){var p=v.deletions;p===null?(v.deletions=[c],v.flags|=16):p.push(c)}}function n(v,c){if(!e)return null;for(;c!==null;)t(v,c),c=c.sibling;return null}function o(v,c){for(v=new Map;c!==null;)c.key!==null?v.set(c.key,c):v.set(c.index,c),c=c.sibling;return v}function r(v,c){return v=mn(v,c),v.index=0,v.sibling=null,v}function a(v,c,p){return v.index=p,e?(p=v.alternate,p!==null?(p=p.index,p<c?(v.flags|=2,c):p):(v.flags|=2,c)):(v.flags|=1048576,c)}function s(v){return e&&v.alternate===null&&(v.flags|=2),v}function l(v,c,p,g){return c===null||c.tag!==6?(c=Qs(p,v.mode,g),c.return=v,c):(c=r(c,p),c.return=v,c)}function u(v,c,p,g){var w=p.type;return w===to?d(v,c,p.props.children,g,p.key):c!==null&&(c.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===en&&ku(w)===c.type)?(g=r(c,p.props),g.ref=Qo(v,c,p),g.return=v,g):(g=Ea(p.type,p.key,p.props,null,v.mode,g),g.ref=Qo(v,c,p),g.return=v,g)}function f(v,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Zs(p,v.mode,g),c.return=v,c):(c=r(c,p.children||[]),c.return=v,c)}function d(v,c,p,g,w){return c===null||c.tag!==7?(c=Dn(p,v.mode,g,w),c.return=v,c):(c=r(c,p),c.return=v,c)}function h(v,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Qs(""+c,v.mode,p),c.return=v,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Qr:return p=Ea(c.type,c.key,c.props,null,v.mode,p),p.ref=Qo(v,null,c),p.return=v,p;case eo:return c=Zs(c,v.mode,p),c.return=v,c;case en:var g=c._init;return h(v,g(c._payload),p)}if(rr(c)||Wo(c))return c=Dn(c,v.mode,p,null),c.return=v,c;ia(v,c)}return null}function m(v,c,p,g){var w=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return w!==null?null:l(v,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Qr:return p.key===w?u(v,c,p,g):null;case eo:return p.key===w?f(v,c,p,g):null;case en:return w=p._init,m(v,c,w(p._payload),g)}if(rr(p)||Wo(p))return w!==null?null:d(v,c,p,g,null);ia(v,p)}return null}function x(v,c,p,g,w){if(typeof g=="string"&&g!==""||typeof g=="number")return v=v.get(p)||null,l(c,v,""+g,w);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Qr:return v=v.get(g.key===null?p:g.key)||null,u(c,v,g,w);case eo:return v=v.get(g.key===null?p:g.key)||null,f(c,v,g,w);case en:var k=g._init;return x(v,c,p,k(g._payload),w)}if(rr(g)||Wo(g))return v=v.get(p)||null,d(c,v,g,w,null);ia(c,g)}return null}function y(v,c,p,g){for(var w=null,k=null,C=c,b=c=0,A=null;C!==null&&b<p.length;b++){C.index>b?(A=C,C=null):A=C.sibling;var T=m(v,C,p[b],g);if(T===null){C===null&&(C=A);break}e&&C&&T.alternate===null&&t(v,C),c=a(T,c,b),k===null?w=T:k.sibling=T,k=T,C=A}if(b===p.length)return n(v,C),ue&&An(v,b),w;if(C===null){for(;b<p.length;b++)C=h(v,p[b],g),C!==null&&(c=a(C,c,b),k===null?w=C:k.sibling=C,k=C);return ue&&An(v,b),w}for(C=o(v,C);b<p.length;b++)A=x(C,v,b,p[b],g),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?b:A.key),c=a(A,c,b),k===null?w=A:k.sibling=A,k=A);return e&&C.forEach(function(z){return t(v,z)}),ue&&An(v,b),w}function M(v,c,p,g){var w=Wo(p);if(typeof w!="function")throw Error(P(150));if(p=w.call(p),p==null)throw Error(P(151));for(var k=w=null,C=c,b=c=0,A=null,T=p.next();C!==null&&!T.done;b++,T=p.next()){C.index>b?(A=C,C=null):A=C.sibling;var z=m(v,C,T.value,g);if(z===null){C===null&&(C=A);break}e&&C&&z.alternate===null&&t(v,C),c=a(z,c,b),k===null?w=z:k.sibling=z,k=z,C=A}if(T.done)return n(v,C),ue&&An(v,b),w;if(C===null){for(;!T.done;b++,T=p.next())T=h(v,T.value,g),T!==null&&(c=a(T,c,b),k===null?w=T:k.sibling=T,k=T);return ue&&An(v,b),w}for(C=o(v,C);!T.done;b++,T=p.next())T=x(C,v,b,T.value,g),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?b:T.key),c=a(T,c,b),k===null?w=T:k.sibling=T,k=T);return e&&C.forEach(function(j){return t(v,j)}),ue&&An(v,b),w}function S(v,c,p,g){if(typeof p=="object"&&p!==null&&p.type===to&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Qr:e:{for(var w=p.key,k=c;k!==null;){if(k.key===w){if(w=p.type,w===to){if(k.tag===7){n(v,k.sibling),c=r(k,p.props.children),c.return=v,v=c;break e}}else if(k.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===en&&ku(w)===k.type){n(v,k.sibling),c=r(k,p.props),c.ref=Qo(v,k,p),c.return=v,v=c;break e}n(v,k);break}else t(v,k);k=k.sibling}p.type===to?(c=Dn(p.props.children,v.mode,g,p.key),c.return=v,v=c):(g=Ea(p.type,p.key,p.props,null,v.mode,g),g.ref=Qo(v,c,p),g.return=v,v=g)}return s(v);case eo:e:{for(k=p.key;c!==null;){if(c.key===k)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(v,c.sibling),c=r(c,p.children||[]),c.return=v,v=c;break e}else{n(v,c);break}else t(v,c);c=c.sibling}c=Zs(p,v.mode,g),c.return=v,v=c}return s(v);case en:return k=p._init,S(v,c,k(p._payload),g)}if(rr(p))return y(v,c,p,g);if(Wo(p))return M(v,c,p,g);ia(v,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(v,c.sibling),c=r(c,p),c.return=v,v=c):(n(v,c),c=Qs(p,v.mode,g),c.return=v,v=c),s(v)):n(v,c)}return S}var To=Af(!0),Bf=Af(!1),Ur={},Pt=bn(Ur),jr=bn(Ur),Pr=bn(Ur);function zn(e){if(e===Ur)throw Error(P(174));return e}function Ji(e,t){switch(le(Pr,t),le(jr,e),le(Pt,Ur),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Tl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Tl(t,e)}ce(Pt),le(Pt,t)}function Eo(){ce(Pt),ce(jr),ce(Pr)}function jf(e){zn(Pr.current);var t=zn(Pt.current),n=Tl(t,e.type);t!==n&&(le(jr,e),le(Pt,n))}function ec(e){jr.current===e&&(ce(Pt),ce(jr))}var fe=bn(0);function $a(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vs=[];function tc(){for(var e=0;e<Vs.length;e++)Vs[e]._workInProgressVersionPrimary=null;Vs.length=0}var ba=Wt.ReactCurrentDispatcher,Ws=Wt.ReactCurrentBatchConfig,Hn=0,de=null,Se=null,Ee=null,Va=!1,pr=!1,zr=0,Rm=0;function _e(){throw Error(P(321))}function nc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mt(e[n],t[n]))return!1;return!0}function oc(e,t,n,o,r,a){if(Hn=a,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ba.current=e===null||e.memoizedState===null?Pm:zm,e=n(o,r),pr){a=0;do{if(pr=!1,zr=0,25<=a)throw Error(P(301));a+=1,Ee=Se=null,t.updateQueue=null,ba.current=Lm,e=n(o,r)}while(pr)}if(ba.current=Wa,t=Se!==null&&Se.next!==null,Hn=0,Ee=Se=de=null,Va=!1,t)throw Error(P(300));return e}function rc(){var e=zr!==0;return zr=0,e}function Rt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ee===null?de.memoizedState=Ee=e:Ee=Ee.next=e,Ee}function mt(){if(Se===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=Se.next;var t=Ee===null?de.memoizedState:Ee.next;if(t!==null)Ee=t,Se=e;else{if(e===null)throw Error(P(310));Se=e,e={memoizedState:Se.memoizedState,baseState:Se.baseState,baseQueue:Se.baseQueue,queue:Se.queue,next:null},Ee===null?de.memoizedState=Ee=e:Ee=Ee.next=e}return Ee}function Lr(e,t){return typeof t=="function"?t(e):t}function Ks(e){var t=mt(),n=t.queue;if(n===null)throw Error(P(311));n.lastRenderedReducer=e;var o=Se,r=o.baseQueue,a=n.pending;if(a!==null){if(r!==null){var s=r.next;r.next=a.next,a.next=s}o.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,o=o.baseState;var l=s=null,u=null,f=a;do{var d=f.lane;if((Hn&d)===d)u!==null&&(u=u.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),o=f.hasEagerState?f.eagerState:e(o,f.action);else{var h={lane:d,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};u===null?(l=u=h,s=o):u=u.next=h,de.lanes|=d,On|=d}f=f.next}while(f!==null&&f!==a);u===null?s=o:u.next=l,Mt(o,t.memoizedState)||(Qe=!0),t.memoizedState=o,t.baseState=s,t.baseQueue=u,n.lastRenderedState=o}if(e=n.interleaved,e!==null){r=e;do a=r.lane,de.lanes|=a,On|=a,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Gs(e){var t=mt(),n=t.queue;if(n===null)throw Error(P(311));n.lastRenderedReducer=e;var o=n.dispatch,r=n.pending,a=t.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do a=e(a,s.action),s=s.next;while(s!==r);Mt(a,t.memoizedState)||(Qe=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,o]}function Pf(){}function zf(e,t){var n=de,o=mt(),r=t(),a=!Mt(o.memoizedState,r);if(a&&(o.memoizedState=r,Qe=!0),o=o.queue,ac(Df.bind(null,n,o,e),[e]),o.getSnapshot!==t||a||Ee!==null&&Ee.memoizedState.tag&1){if(n.flags|=2048,Nr(9,Nf.bind(null,n,o,r,t),void 0,null),Re===null)throw Error(P(349));Hn&30||Lf(n,t,r)}return r}function Lf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nf(e,t,n,o){t.value=n,t.getSnapshot=o,_f(t)&&Ff(e)}function Df(e,t,n){return n(function(){_f(t)&&Ff(e)})}function _f(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mt(e,n)}catch{return!0}}function Ff(e){var t=qt(e,1);t!==null&&St(t,e,1,-1)}function wu(e){var t=Rt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lr,lastRenderedState:e},t.queue=e,e=e.dispatch=jm.bind(null,de,e),[t.memoizedState,e]}function Nr(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=de.updateQueue,t===null?(t={lastEffect:null,stores:null},de.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function If(){return mt().memoizedState}function Sa(e,t,n,o){var r=Rt();de.flags|=e,r.memoizedState=Nr(1|t,n,void 0,o===void 0?null:o)}function cs(e,t,n,o){var r=mt();o=o===void 0?null:o;var a=void 0;if(Se!==null){var s=Se.memoizedState;if(a=s.destroy,o!==null&&nc(o,s.deps)){r.memoizedState=Nr(t,n,a,o);return}}de.flags|=e,r.memoizedState=Nr(1|t,n,a,o)}function bu(e,t){return Sa(8390656,8,e,t)}function ac(e,t){return cs(2048,8,e,t)}function Hf(e,t){return cs(4,2,e,t)}function Of(e,t){return cs(4,4,e,t)}function Uf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function qf(e,t,n){return n=n!=null?n.concat([e]):null,cs(4,4,Uf.bind(null,t,e),n)}function sc(){}function $f(e,t){var n=mt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&nc(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function Vf(e,t){var n=mt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&nc(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function Wf(e,t,n){return Hn&21?(Mt(n,t)||(n=G0(),de.lanes|=n,On|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Qe=!0),e.memoizedState=n)}function Am(e,t){var n=ae;ae=n!==0&&4>n?n:4,e(!0);var o=Ws.transition;Ws.transition={};try{e(!1),t()}finally{ae=n,Ws.transition=o}}function Kf(){return mt().memoizedState}function Bm(e,t,n){var o=pn(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},Gf(e))Xf(t,n);else if(n=Cf(e,t,n,o),n!==null){var r=Ve();St(n,e,o,r),Yf(n,t,o)}}function jm(e,t,n){var o=pn(e),r={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gf(e))Xf(t,r);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,l=a(s,n);if(r.hasEagerState=!0,r.eagerState=l,Mt(l,s)){var u=t.interleaved;u===null?(r.next=r,Qi(t)):(r.next=u.next,u.next=r),t.interleaved=r;return}}catch{}finally{}n=Cf(e,t,r,o),n!==null&&(r=Ve(),St(n,e,o,r),Yf(n,t,o))}}function Gf(e){var t=e.alternate;return e===de||t!==null&&t===de}function Xf(e,t){pr=Va=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Yf(e,t,n){if(n&4194240){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,_i(e,n)}}var Wa={readContext:pt,useCallback:_e,useContext:_e,useEffect:_e,useImperativeHandle:_e,useInsertionEffect:_e,useLayoutEffect:_e,useMemo:_e,useReducer:_e,useRef:_e,useState:_e,useDebugValue:_e,useDeferredValue:_e,useTransition:_e,useMutableSource:_e,useSyncExternalStore:_e,useId:_e,unstable_isNewReconciler:!1},Pm={readContext:pt,useCallback:function(e,t){return Rt().memoizedState=[e,t===void 0?null:t],e},useContext:pt,useEffect:bu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Sa(4194308,4,Uf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Sa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Sa(4,2,e,t)},useMemo:function(e,t){var n=Rt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Rt();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=Bm.bind(null,de,e),[o.memoizedState,e]},useRef:function(e){var t=Rt();return e={current:e},t.memoizedState=e},useState:wu,useDebugValue:sc,useDeferredValue:function(e){return Rt().memoizedState=e},useTransition:function(){var e=wu(!1),t=e[0];return e=Am.bind(null,e[1]),Rt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=de,r=Rt();if(ue){if(n===void 0)throw Error(P(407));n=n()}else{if(n=t(),Re===null)throw Error(P(349));Hn&30||Lf(o,t,n)}r.memoizedState=n;var a={value:n,getSnapshot:t};return r.queue=a,bu(Df.bind(null,o,a,e),[e]),o.flags|=2048,Nr(9,Nf.bind(null,o,a,n,t),void 0,null),n},useId:function(){var e=Rt(),t=Re.identifierPrefix;if(ue){var n=It,o=Ft;n=(o&~(1<<32-bt(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=zr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Rm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},zm={readContext:pt,useCallback:$f,useContext:pt,useEffect:ac,useImperativeHandle:qf,useInsertionEffect:Hf,useLayoutEffect:Of,useMemo:Vf,useReducer:Ks,useRef:If,useState:function(){return Ks(Lr)},useDebugValue:sc,useDeferredValue:function(e){var t=mt();return Wf(t,Se.memoizedState,e)},useTransition:function(){var e=Ks(Lr)[0],t=mt().memoizedState;return[e,t]},useMutableSource:Pf,useSyncExternalStore:zf,useId:Kf,unstable_isNewReconciler:!1},Lm={readContext:pt,useCallback:$f,useContext:pt,useEffect:ac,useImperativeHandle:qf,useInsertionEffect:Hf,useLayoutEffect:Of,useMemo:Vf,useReducer:Gs,useRef:If,useState:function(){return Gs(Lr)},useDebugValue:sc,useDeferredValue:function(e){var t=mt();return Se===null?t.memoizedState=e:Wf(t,Se.memoizedState,e)},useTransition:function(){var e=Gs(Lr)[0],t=mt().memoizedState;return[e,t]},useMutableSource:Pf,useSyncExternalStore:zf,useId:Kf,unstable_isNewReconciler:!1};function Ro(e,t){try{var n="",o=t;do n+=ip(o),o=o.return;while(o);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:r,digest:null}}function Xs(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Xl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Nm=typeof WeakMap=="function"?WeakMap:Map;function Qf(e,t,n){n=Ht(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){Ga||(Ga=!0,ai=o),Xl(e,t)},n}function Zf(e,t,n){n=Ht(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;n.payload=function(){return o(r)},n.callback=function(){Xl(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Xl(e,t),typeof o!="function"&&(hn===null?hn=new Set([this]):hn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Su(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new Nm;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(n)||(r.add(n),e=Xm.bind(null,e,t,n),t.then(e,e))}function Mu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Cu(e,t,n,o,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ht(-1,1),t.tag=2,dn(n,t,1))),n.lanes|=1),e)}var Dm=Wt.ReactCurrentOwner,Qe=!1;function Oe(e,t,n,o){t.child=e===null?Bf(t,null,n,o):To(t,e.child,n,o)}function Tu(e,t,n,o,r){n=n.render;var a=t.ref;return ko(t,r),o=oc(e,t,n,o,a,r),n=rc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,$t(e,t,r)):(ue&&n&&Vi(t),t.flags|=1,Oe(e,t,o,r),t.child)}function Eu(e,t,n,o,r){if(e===null){var a=n.type;return typeof a=="function"&&!pc(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,Jf(e,t,a,o,r)):(e=Ea(n.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&r)){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:Er,n(s,o)&&e.ref===t.ref)return $t(e,t,r)}return t.flags|=1,e=mn(a,o),e.ref=t.ref,e.return=t,t.child=e}function Jf(e,t,n,o,r){if(e!==null){var a=e.memoizedProps;if(Er(a,o)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=o=a,(e.lanes&r)!==0)e.flags&131072&&(Qe=!0);else return t.lanes=e.lanes,$t(e,t,r)}return Yl(e,t,n,o,r)}function ed(e,t,n){var o=t.pendingProps,r=o.children,a=e!==null?e.memoizedState:null;if(o.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},le(fo,nt),nt|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,le(fo,nt),nt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=a!==null?a.baseLanes:n,le(fo,nt),nt|=o}else a!==null?(o=a.baseLanes|n,t.memoizedState=null):o=n,le(fo,nt),nt|=o;return Oe(e,t,r,n),t.child}function td(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Yl(e,t,n,o,r){var a=Je(n)?Fn:He.current;return a=Mo(t,a),ko(t,r),n=oc(e,t,n,o,a,r),o=rc(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,$t(e,t,r)):(ue&&o&&Vi(t),t.flags|=1,Oe(e,t,n,r),t.child)}function Ru(e,t,n,o,r){if(Je(n)){var a=!0;Fa(t)}else a=!1;if(ko(t,r),t.stateNode===null)Ma(e,t),Rf(t,n,o),Gl(t,n,o,r),o=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var u=s.context,f=n.contextType;typeof f=="object"&&f!==null?f=pt(f):(f=Je(n)?Fn:He.current,f=Mo(t,f));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==o||u!==f)&&yu(t,s,o,f),tn=!1;var m=t.memoizedState;s.state=m,qa(t,o,s,r),u=t.memoizedState,l!==o||m!==u||Ze.current||tn?(typeof d=="function"&&(Kl(t,n,d,o),u=t.memoizedState),(l=tn||xu(t,n,l,o,m,u,f))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=u),s.props=o,s.state=u,s.context=f,o=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{s=t.stateNode,Tf(e,t),l=t.memoizedProps,f=t.type===t.elementType?l:xt(t.type,l),s.props=f,h=t.pendingProps,m=s.context,u=n.contextType,typeof u=="object"&&u!==null?u=pt(u):(u=Je(n)?Fn:He.current,u=Mo(t,u));var x=n.getDerivedStateFromProps;(d=typeof x=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==h||m!==u)&&yu(t,s,o,u),tn=!1,m=t.memoizedState,s.state=m,qa(t,o,s,r);var y=t.memoizedState;l!==h||m!==y||Ze.current||tn?(typeof x=="function"&&(Kl(t,n,x,o),y=t.memoizedState),(f=tn||xu(t,n,f,o,m,y,u)||!1)?(d||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(o,y,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(o,y,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=y),s.props=o,s.state=y,s.context=u,o=f):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return Ql(e,t,n,o,a,r)}function Ql(e,t,n,o,r,a){td(e,t);var s=(t.flags&128)!==0;if(!o&&!s)return r&&hu(t,n,!1),$t(e,t,a);o=t.stateNode,Dm.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&s?(t.child=To(t,e.child,null,a),t.child=To(t,null,l,a)):Oe(e,t,l,a),t.memoizedState=o.state,r&&hu(t,n,!0),t.child}function nd(e){var t=e.stateNode;t.pendingContext?du(e,t.pendingContext,t.pendingContext!==t.context):t.context&&du(e,t.context,!1),Ji(e,t.containerInfo)}function Au(e,t,n,o,r){return Co(),Ki(r),t.flags|=256,Oe(e,t,n,o),t.child}var Zl={dehydrated:null,treeContext:null,retryLane:0};function Jl(e){return{baseLanes:e,cachePool:null,transitions:null}}function od(e,t,n){var o=t.pendingProps,r=fe.current,a=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(r&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),le(fe,r&1),e===null)return Vl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=o.children,e=o.fallback,a?(o=t.mode,a=t.child,s={mode:"hidden",children:s},!(o&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=ds(s,o,0,null),e=Dn(e,o,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Jl(n),t.memoizedState=Zl,e):lc(t,s));if(r=e.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return _m(e,t,s,o,l,r,n);if(a){a=o.fallback,s=t.mode,r=e.child,l=r.sibling;var u={mode:"hidden",children:o.children};return!(s&1)&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=u,t.deletions=null):(o=mn(r,u),o.subtreeFlags=r.subtreeFlags&14680064),l!==null?a=mn(l,a):(a=Dn(a,s,n,null),a.flags|=2),a.return=t,o.return=t,o.sibling=a,t.child=o,o=a,a=t.child,s=e.child.memoizedState,s=s===null?Jl(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=Zl,o}return a=e.child,e=a.sibling,o=mn(a,{mode:"visible",children:o.children}),!(t.mode&1)&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function lc(e,t){return t=ds({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ca(e,t,n,o){return o!==null&&Ki(o),To(t,e.child,null,n),e=lc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _m(e,t,n,o,r,a,s){if(n)return t.flags&256?(t.flags&=-257,o=Xs(Error(P(422))),ca(e,t,s,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=o.fallback,r=t.mode,o=ds({mode:"visible",children:o.children},r,0,null),a=Dn(a,r,s,null),a.flags|=2,o.return=t,a.return=t,o.sibling=a,t.child=o,t.mode&1&&To(t,e.child,null,s),t.child.memoizedState=Jl(s),t.memoizedState=Zl,a);if(!(t.mode&1))return ca(e,t,s,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var l=o.dgst;return o=l,a=Error(P(419)),o=Xs(a,o,void 0),ca(e,t,s,o)}if(l=(s&e.childLanes)!==0,Qe||l){if(o=Re,o!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(o.suspendedLanes|s)?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,qt(e,r),St(o,e,r,-1))}return hc(),o=Xs(Error(P(421))),ca(e,t,s,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=Ym.bind(null,e),r._reactRetry=t,null):(e=a.treeContext,ot=fn(r.nextSibling),at=t,ue=!0,kt=null,e!==null&&(ct[ut++]=Ft,ct[ut++]=It,ct[ut++]=In,Ft=e.id,It=e.overflow,In=t),t=lc(t,o.children),t.flags|=4096,t)}function Bu(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Wl(e.return,t,n)}function Ys(e,t,n,o,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=o,a.tail=n,a.tailMode=r)}function rd(e,t,n){var o=t.pendingProps,r=o.revealOrder,a=o.tail;if(Oe(e,t,o.children,n),o=fe.current,o&2)o=o&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bu(e,n,t);else if(e.tag===19)Bu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(le(fe,o),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&$a(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Ys(t,!1,r,n,a);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&$a(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Ys(t,!0,n,null,a);break;case"together":Ys(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ma(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function $t(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),On|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(P(153));if(t.child!==null){for(e=t.child,n=mn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=mn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Fm(e,t,n){switch(t.tag){case 3:nd(t),Co();break;case 5:jf(t);break;case 1:Je(t.type)&&Fa(t);break;case 4:Ji(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;le(Oa,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(le(fe,fe.current&1),t.flags|=128,null):n&t.child.childLanes?od(e,t,n):(le(fe,fe.current&1),e=$t(e,t,n),e!==null?e.sibling:null);le(fe,fe.current&1);break;case 19:if(o=(n&t.childLanes)!==0,e.flags&128){if(o)return rd(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),le(fe,fe.current),o)break;return null;case 22:case 23:return t.lanes=0,ed(e,t,n)}return $t(e,t,n)}var ad,ei,sd,ld;ad=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ei=function(){};sd=function(e,t,n,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,zn(Pt.current);var a=null;switch(n){case"input":r=bl(e,r),o=bl(e,o),a=[];break;case"select":r=he({},r,{value:void 0}),o=he({},o,{value:void 0}),a=[];break;case"textarea":r=Cl(e,r),o=Cl(e,o),a=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Da)}El(n,o);var s;n=null;for(f in r)if(!o.hasOwnProperty(f)&&r.hasOwnProperty(f)&&r[f]!=null)if(f==="style"){var l=r[f];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(kr.hasOwnProperty(f)?a||(a=[]):(a=a||[]).push(f,null));for(f in o){var u=o[f];if(l=r?.[f],o.hasOwnProperty(f)&&u!==l&&(u!=null||l!=null))if(f==="style")if(l){for(s in l)!l.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in u)u.hasOwnProperty(s)&&l[s]!==u[s]&&(n||(n={}),n[s]=u[s])}else n||(a||(a=[]),a.push(f,n)),n=u;else f==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(a=a||[]).push(f,u)):f==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(f,""+u):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(kr.hasOwnProperty(f)?(u!=null&&f==="onScroll"&&ie("scroll",e),a||l===u||(a=[])):(a=a||[]).push(f,u))}n&&(a=a||[]).push("style",n);var f=a;(t.updateQueue=f)&&(t.flags|=4)}};ld=function(e,t,n,o){n!==o&&(t.flags|=4)};function Zo(e,t){if(!ue)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Fe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function Im(e,t,n){var o=t.pendingProps;switch(Wi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fe(t),null;case 1:return Je(t.type)&&_a(),Fe(t),null;case 3:return o=t.stateNode,Eo(),ce(Ze),ce(He),tc(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(la(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,kt!==null&&(ii(kt),kt=null))),ei(e,t),Fe(t),null;case 5:ec(t);var r=zn(Pr.current);if(n=t.type,e!==null&&t.stateNode!=null)sd(e,t,n,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(P(166));return Fe(t),null}if(e=zn(Pt.current),la(t)){o=t.stateNode,n=t.type;var a=t.memoizedProps;switch(o[At]=t,o[Br]=a,e=(t.mode&1)!==0,n){case"dialog":ie("cancel",o),ie("close",o);break;case"iframe":case"object":case"embed":ie("load",o);break;case"video":case"audio":for(r=0;r<sr.length;r++)ie(sr[r],o);break;case"source":ie("error",o);break;case"img":case"image":case"link":ie("error",o),ie("load",o);break;case"details":ie("toggle",o);break;case"input":Ic(o,a),ie("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!a.multiple},ie("invalid",o);break;case"textarea":Oc(o,a),ie("invalid",o)}El(n,a),r=null;for(var s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="children"?typeof l=="string"?o.textContent!==l&&(a.suppressHydrationWarning!==!0&&sa(o.textContent,l,e),r=["children",l]):typeof l=="number"&&o.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&sa(o.textContent,l,e),r=["children",""+l]):kr.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&ie("scroll",o)}switch(n){case"input":Zr(o),Hc(o,a,!0);break;case"textarea":Zr(o),Uc(o);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(o.onclick=Da)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=z0(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=s.createElement(n,{is:o.is}):(e=s.createElement(n),n==="select"&&(s=e,o.multiple?s.multiple=!0:o.size&&(s.size=o.size))):e=s.createElementNS(e,n),e[At]=t,e[Br]=o,ad(e,t,!1,!1),t.stateNode=e;e:{switch(s=Rl(n,o),n){case"dialog":ie("cancel",e),ie("close",e),r=o;break;case"iframe":case"object":case"embed":ie("load",e),r=o;break;case"video":case"audio":for(r=0;r<sr.length;r++)ie(sr[r],e);r=o;break;case"source":ie("error",e),r=o;break;case"img":case"image":case"link":ie("error",e),ie("load",e),r=o;break;case"details":ie("toggle",e),r=o;break;case"input":Ic(e,o),r=bl(e,o),ie("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=he({},o,{value:void 0}),ie("invalid",e);break;case"textarea":Oc(e,o),r=Cl(e,o),ie("invalid",e);break;default:r=o}El(n,r),l=r;for(a in l)if(l.hasOwnProperty(a)){var u=l[a];a==="style"?D0(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&L0(e,u)):a==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&wr(e,u):typeof u=="number"&&wr(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(kr.hasOwnProperty(a)?u!=null&&a==="onScroll"&&ie("scroll",e):u!=null&&ji(e,a,u,s))}switch(n){case"input":Zr(e),Hc(e,o,!1);break;case"textarea":Zr(e),Uc(e);break;case"option":o.value!=null&&e.setAttribute("value",""+vn(o.value));break;case"select":e.multiple=!!o.multiple,a=o.value,a!=null?go(e,!!o.multiple,a,!1):o.defaultValue!=null&&go(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Da)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Fe(t),null;case 6:if(e&&t.stateNode!=null)ld(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(P(166));if(n=zn(Pr.current),zn(Pt.current),la(t)){if(o=t.stateNode,n=t.memoizedProps,o[At]=t,(a=o.nodeValue!==n)&&(e=at,e!==null))switch(e.tag){case 3:sa(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&sa(o.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[At]=t,t.stateNode=o}return Fe(t),null;case 13:if(ce(fe),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ue&&ot!==null&&t.mode&1&&!(t.flags&128))Mf(),Co(),t.flags|=98560,a=!1;else if(a=la(t),o!==null&&o.dehydrated!==null){if(e===null){if(!a)throw Error(P(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(P(317));a[At]=t}else Co(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Fe(t),a=!1}else kt!==null&&(ii(kt),kt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,t.mode&1&&(e===null||fe.current&1?Me===0&&(Me=3):hc())),t.updateQueue!==null&&(t.flags|=4),Fe(t),null);case 4:return Eo(),ei(e,t),e===null&&Rr(t.stateNode.containerInfo),Fe(t),null;case 10:return Yi(t.type._context),Fe(t),null;case 17:return Je(t.type)&&_a(),Fe(t),null;case 19:if(ce(fe),a=t.memoizedState,a===null)return Fe(t),null;if(o=(t.flags&128)!==0,s=a.rendering,s===null)if(o)Zo(a,!1);else{if(Me!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=$a(e),s!==null){for(t.flags|=128,Zo(a,!1),o=s.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)a=n,e=o,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return le(fe,fe.current&1|2),t.child}e=e.sibling}a.tail!==null&&xe()>Ao&&(t.flags|=128,o=!0,Zo(a,!1),t.lanes=4194304)}else{if(!o)if(e=$a(s),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Zo(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!ue)return Fe(t),null}else 2*xe()-a.renderingStartTime>Ao&&n!==1073741824&&(t.flags|=128,o=!0,Zo(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xe(),t.sibling=null,n=fe.current,le(fe,o?n&1|2:n&1),t):(Fe(t),null);case 22:case 23:return dc(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&t.mode&1?nt&1073741824&&(Fe(t),t.subtreeFlags&6&&(t.flags|=8192)):Fe(t),null;case 24:return null;case 25:return null}throw Error(P(156,t.tag))}function Hm(e,t){switch(Wi(t),t.tag){case 1:return Je(t.type)&&_a(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Eo(),ce(Ze),ce(He),tc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ec(t),null;case 13:if(ce(fe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(P(340));Co()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ce(fe),null;case 4:return Eo(),null;case 10:return Yi(t.type._context),null;case 22:case 23:return dc(),null;case 24:return null;default:return null}}var ua=!1,Ie=!1,Om=typeof WeakSet=="function"?WeakSet:Set,H=null;function uo(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){me(e,t,o)}else n.current=null}function ti(e,t,n){try{n()}catch(o){me(e,t,o)}}var ju=!1;function Um(e,t){if(Fl=za,e=ff(),$i(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var r=o.anchorOffset,a=o.focusNode;o=o.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,l=-1,u=-1,f=0,d=0,h=e,m=null;t:for(;;){for(var x;h!==n||r!==0&&h.nodeType!==3||(l=s+r),h!==a||o!==0&&h.nodeType!==3||(u=s+o),h.nodeType===3&&(s+=h.nodeValue.length),(x=h.firstChild)!==null;)m=h,h=x;for(;;){if(h===e)break t;if(m===n&&++f===r&&(l=s),m===a&&++d===o&&(u=s),(x=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Il={focusedElem:e,selectionRange:n},za=!1,H=t;H!==null;)if(t=H,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,H=e;else for(;H!==null;){t=H;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var M=y.memoizedProps,S=y.memoizedState,v=t.stateNode,c=v.getSnapshotBeforeUpdate(t.elementType===t.type?M:xt(t.type,M),S);v.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(P(163))}}catch(g){me(t,t.return,g)}if(e=t.sibling,e!==null){e.return=t.return,H=e;break}H=t.return}return y=ju,ju=!1,y}function mr(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var a=r.destroy;r.destroy=void 0,a!==void 0&&ti(t,n,a)}r=r.next}while(r!==o)}}function us(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function ni(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function id(e){var t=e.alternate;t!==null&&(e.alternate=null,id(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[At],delete t[Br],delete t[Ul],delete t[Mm],delete t[Cm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function cd(e){return e.tag===5||e.tag===3||e.tag===4}function Pu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||cd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oi(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Da));else if(o!==4&&(e=e.child,e!==null))for(oi(e,t,n),e=e.sibling;e!==null;)oi(e,t,n),e=e.sibling}function ri(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(ri(e,t,n),e=e.sibling;e!==null;)ri(e,t,n),e=e.sibling}var Be=null,yt=!1;function Xt(e,t,n){for(n=n.child;n!==null;)ud(e,t,n),n=n.sibling}function ud(e,t,n){if(jt&&typeof jt.onCommitFiberUnmount=="function")try{jt.onCommitFiberUnmount(ns,n)}catch{}switch(n.tag){case 5:Ie||uo(n,t);case 6:var o=Be,r=yt;Be=null,Xt(e,t,n),Be=o,yt=r,Be!==null&&(yt?(e=Be,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Be.removeChild(n.stateNode));break;case 18:Be!==null&&(yt?(e=Be,n=n.stateNode,e.nodeType===8?qs(e.parentNode,n):e.nodeType===1&&qs(e,n),Cr(e)):qs(Be,n.stateNode));break;case 4:o=Be,r=yt,Be=n.stateNode.containerInfo,yt=!0,Xt(e,t,n),Be=o,yt=r;break;case 0:case 11:case 14:case 15:if(!Ie&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var a=r,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&ti(n,t,s),r=r.next}while(r!==o)}Xt(e,t,n);break;case 1:if(!Ie&&(uo(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(l){me(n,t,l)}Xt(e,t,n);break;case 21:Xt(e,t,n);break;case 22:n.mode&1?(Ie=(o=Ie)||n.memoizedState!==null,Xt(e,t,n),Ie=o):Xt(e,t,n);break;default:Xt(e,t,n)}}function zu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Om),t.forEach(function(o){var r=Qm.bind(null,e,o);n.has(o)||(n.add(o),o.then(r,r))})}}function vt(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var r=n[o];try{var a=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:Be=l.stateNode,yt=!1;break e;case 3:Be=l.stateNode.containerInfo,yt=!0;break e;case 4:Be=l.stateNode.containerInfo,yt=!0;break e}l=l.return}if(Be===null)throw Error(P(160));ud(a,s,r),Be=null,yt=!1;var u=r.alternate;u!==null&&(u.return=null),r.return=null}catch(f){me(r,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)fd(t,e),t=t.sibling}function fd(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(vt(t,e),Tt(e),o&4){try{mr(3,e,e.return),us(3,e)}catch(M){me(e,e.return,M)}try{mr(5,e,e.return)}catch(M){me(e,e.return,M)}}break;case 1:vt(t,e),Tt(e),o&512&&n!==null&&uo(n,n.return);break;case 5:if(vt(t,e),Tt(e),o&512&&n!==null&&uo(n,n.return),e.flags&32){var r=e.stateNode;try{wr(r,"")}catch(M){me(e,e.return,M)}}if(o&4&&(r=e.stateNode,r!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,l=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&j0(r,a),Rl(l,s);var f=Rl(l,a);for(s=0;s<u.length;s+=2){var d=u[s],h=u[s+1];d==="style"?D0(r,h):d==="dangerouslySetInnerHTML"?L0(r,h):d==="children"?wr(r,h):ji(r,d,h,f)}switch(l){case"input":Sl(r,a);break;case"textarea":P0(r,a);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?go(r,!!a.multiple,x,!1):m!==!!a.multiple&&(a.defaultValue!=null?go(r,!!a.multiple,a.defaultValue,!0):go(r,!!a.multiple,a.multiple?[]:"",!1))}r[Br]=a}catch(M){me(e,e.return,M)}}break;case 6:if(vt(t,e),Tt(e),o&4){if(e.stateNode===null)throw Error(P(162));r=e.stateNode,a=e.memoizedProps;try{r.nodeValue=a}catch(M){me(e,e.return,M)}}break;case 3:if(vt(t,e),Tt(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{Cr(t.containerInfo)}catch(M){me(e,e.return,M)}break;case 4:vt(t,e),Tt(e);break;case 13:vt(t,e),Tt(e),r=e.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(uc=xe())),o&4&&zu(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(Ie=(f=Ie)||d,vt(t,e),Ie=f):vt(t,e),Tt(e),o&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!d&&e.mode&1)for(H=e,d=e.child;d!==null;){for(h=H=d;H!==null;){switch(m=H,x=m.child,m.tag){case 0:case 11:case 14:case 15:mr(4,m,m.return);break;case 1:uo(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){o=m,n=m.return;try{t=o,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(M){me(o,n,M)}}break;case 5:uo(m,m.return);break;case 22:if(m.memoizedState!==null){Nu(h);continue}}x!==null?(x.return=m,H=x):Nu(h)}d=d.sibling}e:for(d=null,h=e;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,f?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=h.stateNode,u=h.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=N0("display",s))}catch(M){me(e,e.return,M)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=f?"":h.memoizedProps}catch(M){me(e,e.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:vt(t,e),Tt(e),o&4&&zu(e);break;case 21:break;default:vt(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(cd(n)){var o=n;break e}n=n.return}throw Error(P(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(wr(r,""),o.flags&=-33);var a=Pu(e);ri(e,a,r);break;case 3:case 4:var s=o.stateNode.containerInfo,l=Pu(e);oi(e,l,s);break;default:throw Error(P(161))}}catch(u){me(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qm(e,t,n){H=e,dd(e)}function dd(e,t,n){for(var o=(e.mode&1)!==0;H!==null;){var r=H,a=r.child;if(r.tag===22&&o){var s=r.memoizedState!==null||ua;if(!s){var l=r.alternate,u=l!==null&&l.memoizedState!==null||Ie;l=ua;var f=Ie;if(ua=s,(Ie=u)&&!f)for(H=r;H!==null;)s=H,u=s.child,s.tag===22&&s.memoizedState!==null?Du(r):u!==null?(u.return=s,H=u):Du(r);for(;a!==null;)H=a,dd(a),a=a.sibling;H=r,ua=l,Ie=f}Lu(e)}else r.subtreeFlags&8772&&a!==null?(a.return=r,H=a):Lu(e)}}function Lu(e){for(;H!==null;){var t=H;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ie||us(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Ie)if(n===null)o.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:xt(t.type,n.memoizedProps);o.componentDidUpdate(r,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&vu(t,a,o);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}vu(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var d=f.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&Cr(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(P(163))}Ie||t.flags&512&&ni(t)}catch(m){me(t,t.return,m)}}if(t===e){H=null;break}if(n=t.sibling,n!==null){n.return=t.return,H=n;break}H=t.return}}function Nu(e){for(;H!==null;){var t=H;if(t===e){H=null;break}var n=t.sibling;if(n!==null){n.return=t.return,H=n;break}H=t.return}}function Du(e){for(;H!==null;){var t=H;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{us(4,t)}catch(u){me(t,n,u)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(u){me(t,r,u)}}var a=t.return;try{ni(t)}catch(u){me(t,a,u)}break;case 5:var s=t.return;try{ni(t)}catch(u){me(t,s,u)}}}catch(u){me(t,t.return,u)}if(t===e){H=null;break}var l=t.sibling;if(l!==null){l.return=t.return,H=l;break}H=t.return}}var $m=Math.ceil,Ka=Wt.ReactCurrentDispatcher,ic=Wt.ReactCurrentOwner,ht=Wt.ReactCurrentBatchConfig,oe=0,Re=null,ke=null,je=0,nt=0,fo=bn(0),Me=0,Dr=null,On=0,fs=0,cc=0,gr=null,Xe=null,uc=0,Ao=1/0,Nt=null,Ga=!1,ai=null,hn=null,fa=!1,sn=null,Xa=0,vr=0,si=null,Ca=-1,Ta=0;function Ve(){return oe&6?xe():Ca!==-1?Ca:Ca=xe()}function pn(e){return e.mode&1?oe&2&&je!==0?je&-je:Em.transition!==null?(Ta===0&&(Ta=G0()),Ta):(e=ae,e!==0||(e=window.event,e=e===void 0?16:tf(e.type)),e):1}function St(e,t,n,o){if(50<vr)throw vr=0,si=null,Error(P(185));Ir(e,n,o),(!(oe&2)||e!==Re)&&(e===Re&&(!(oe&2)&&(fs|=n),Me===4&&rn(e,je)),et(e,o),n===1&&oe===0&&!(t.mode&1)&&(Ao=xe()+500,ls&&Sn()))}function et(e,t){var n=e.callbackNode;Ep(e,t);var o=Pa(e,e===Re?je:0);if(o===0)n!==null&&Vc(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&Vc(n),t===1)e.tag===0?Tm(_u.bind(null,e)):wf(_u.bind(null,e)),bm(function(){!(oe&6)&&Sn()}),n=null;else{switch(X0(o)){case 1:n=Di;break;case 4:n=W0;break;case 16:n=ja;break;case 536870912:n=K0;break;default:n=ja}n=kd(n,hd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function hd(e,t){if(Ca=-1,Ta=0,oe&6)throw Error(P(327));var n=e.callbackNode;if(wo()&&e.callbackNode!==n)return null;var o=Pa(e,e===Re?je:0);if(o===0)return null;if(o&30||o&e.expiredLanes||t)t=Ya(e,o);else{t=o;var r=oe;oe|=2;var a=md();(Re!==e||je!==t)&&(Nt=null,Ao=xe()+500,Nn(e,t));do try{Km();break}catch(l){pd(e,l)}while(!0);Xi(),Ka.current=a,oe=r,ke!==null?t=0:(Re=null,je=0,t=Me)}if(t!==0){if(t===2&&(r=zl(e),r!==0&&(o=r,t=li(e,r))),t===1)throw n=Dr,Nn(e,0),rn(e,o),et(e,xe()),n;if(t===6)rn(e,o);else{if(r=e.current.alternate,!(o&30)&&!Vm(r)&&(t=Ya(e,o),t===2&&(a=zl(e),a!==0&&(o=a,t=li(e,a))),t===1))throw n=Dr,Nn(e,0),rn(e,o),et(e,xe()),n;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(P(345));case 2:Bn(e,Xe,Nt);break;case 3:if(rn(e,o),(o&130023424)===o&&(t=uc+500-xe(),10<t)){if(Pa(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){Ve(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Ol(Bn.bind(null,e,Xe,Nt),t);break}Bn(e,Xe,Nt);break;case 4:if(rn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var s=31-bt(o);a=1<<s,s=t[s],s>r&&(r=s),o&=~a}if(o=r,o=xe()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*$m(o/1960))-o,10<o){e.timeoutHandle=Ol(Bn.bind(null,e,Xe,Nt),o);break}Bn(e,Xe,Nt);break;case 5:Bn(e,Xe,Nt);break;default:throw Error(P(329))}}}return et(e,xe()),e.callbackNode===n?hd.bind(null,e):null}function li(e,t){var n=gr;return e.current.memoizedState.isDehydrated&&(Nn(e,t).flags|=256),e=Ya(e,t),e!==2&&(t=Xe,Xe=n,t!==null&&ii(t)),e}function ii(e){Xe===null?Xe=e:Xe.push.apply(Xe,e)}function Vm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var r=n[o],a=r.getSnapshot;r=r.value;try{if(!Mt(a(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~cc,t&=~fs,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-bt(t),o=1<<n;e[n]=-1,t&=~o}}function _u(e){if(oe&6)throw Error(P(327));wo();var t=Pa(e,0);if(!(t&1))return et(e,xe()),null;var n=Ya(e,t);if(e.tag!==0&&n===2){var o=zl(e);o!==0&&(t=o,n=li(e,o))}if(n===1)throw n=Dr,Nn(e,0),rn(e,t),et(e,xe()),n;if(n===6)throw Error(P(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Bn(e,Xe,Nt),et(e,xe()),null}function fc(e,t){var n=oe;oe|=1;try{return e(t)}finally{oe=n,oe===0&&(Ao=xe()+500,ls&&Sn())}}function Un(e){sn!==null&&sn.tag===0&&!(oe&6)&&wo();var t=oe;oe|=1;var n=ht.transition,o=ae;try{if(ht.transition=null,ae=1,e)return e()}finally{ae=o,ht.transition=n,oe=t,!(oe&6)&&Sn()}}function dc(){nt=fo.current,ce(fo)}function Nn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,wm(n)),ke!==null)for(n=ke.return;n!==null;){var o=n;switch(Wi(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&_a();break;case 3:Eo(),ce(Ze),ce(He),tc();break;case 5:ec(o);break;case 4:Eo();break;case 13:ce(fe);break;case 19:ce(fe);break;case 10:Yi(o.type._context);break;case 22:case 23:dc()}n=n.return}if(Re=e,ke=e=mn(e.current,null),je=nt=t,Me=0,Dr=null,cc=fs=On=0,Xe=gr=null,Pn!==null){for(t=0;t<Pn.length;t++)if(n=Pn[t],o=n.interleaved,o!==null){n.interleaved=null;var r=o.next,a=n.pending;if(a!==null){var s=a.next;a.next=r,o.next=s}n.pending=o}Pn=null}return e}function pd(e,t){do{var n=ke;try{if(Xi(),ba.current=Wa,Va){for(var o=de.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}Va=!1}if(Hn=0,Ee=Se=de=null,pr=!1,zr=0,ic.current=null,n===null||n.return===null){Me=1,Dr=t,ke=null;break}e:{var a=e,s=n.return,l=n,u=t;if(t=je,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=u,d=l,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var m=d.alternate;m?(d.updateQueue=m.updateQueue,d.memoizedState=m.memoizedState,d.lanes=m.lanes):(d.updateQueue=null,d.memoizedState=null)}var x=Mu(s);if(x!==null){x.flags&=-257,Cu(x,s,l,a,t),x.mode&1&&Su(a,f,t),t=x,u=f;var y=t.updateQueue;if(y===null){var M=new Set;M.add(u),t.updateQueue=M}else y.add(u);break e}else{if(!(t&1)){Su(a,f,t),hc();break e}u=Error(P(426))}}else if(ue&&l.mode&1){var S=Mu(s);if(S!==null){!(S.flags&65536)&&(S.flags|=256),Cu(S,s,l,a,t),Ki(Ro(u,l));break e}}a=u=Ro(u,l),Me!==4&&(Me=2),gr===null?gr=[a]:gr.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var v=Qf(a,u,t);gu(a,v);break e;case 1:l=u;var c=a.type,p=a.stateNode;if(!(a.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(hn===null||!hn.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var g=Zf(a,l,t);gu(a,g);break e}}a=a.return}while(a!==null)}vd(n)}catch(w){t=w,ke===n&&n!==null&&(ke=n=n.return);continue}break}while(!0)}function md(){var e=Ka.current;return Ka.current=Wa,e===null?Wa:e}function hc(){(Me===0||Me===3||Me===2)&&(Me=4),Re===null||!(On&268435455)&&!(fs&268435455)||rn(Re,je)}function Ya(e,t){var n=oe;oe|=2;var o=md();(Re!==e||je!==t)&&(Nt=null,Nn(e,t));do try{Wm();break}catch(r){pd(e,r)}while(!0);if(Xi(),oe=n,Ka.current=o,ke!==null)throw Error(P(261));return Re=null,je=0,Me}function Wm(){for(;ke!==null;)gd(ke)}function Km(){for(;ke!==null&&!xp();)gd(ke)}function gd(e){var t=yd(e.alternate,e,nt);e.memoizedProps=e.pendingProps,t===null?vd(e):ke=t,ic.current=null}function vd(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Hm(n,t),n!==null){n.flags&=32767,ke=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Me=6,ke=null;return}}else if(n=Im(n,t,nt),n!==null){ke=n;return}if(t=t.sibling,t!==null){ke=t;return}ke=t=e}while(t!==null);Me===0&&(Me=5)}function Bn(e,t,n){var o=ae,r=ht.transition;try{ht.transition=null,ae=1,Gm(e,t,n,o)}finally{ht.transition=r,ae=o}return null}function Gm(e,t,n,o){do wo();while(sn!==null);if(oe&6)throw Error(P(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(P(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Rp(e,a),e===Re&&(ke=Re=null,je=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||fa||(fa=!0,kd(ja,function(){return wo(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=ht.transition,ht.transition=null;var s=ae;ae=1;var l=oe;oe|=4,ic.current=null,Um(e,n),fd(n,e),pm(Il),za=!!Fl,Il=Fl=null,e.current=n,qm(n),yp(),oe=l,ae=s,ht.transition=a}else e.current=n;if(fa&&(fa=!1,sn=e,Xa=r),a=e.pendingLanes,a===0&&(hn=null),bp(n.stateNode),et(e,xe()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],o(r.value,{componentStack:r.stack,digest:r.digest});if(Ga)throw Ga=!1,e=ai,ai=null,e;return Xa&1&&e.tag!==0&&wo(),a=e.pendingLanes,a&1?e===si?vr++:(vr=0,si=e):vr=0,Sn(),null}function wo(){if(sn!==null){var e=X0(Xa),t=ht.transition,n=ae;try{if(ht.transition=null,ae=16>e?16:e,sn===null)var o=!1;else{if(e=sn,sn=null,Xa=0,oe&6)throw Error(P(331));var r=oe;for(oe|=4,H=e.current;H!==null;){var a=H,s=a.child;if(H.flags&16){var l=a.deletions;if(l!==null){for(var u=0;u<l.length;u++){var f=l[u];for(H=f;H!==null;){var d=H;switch(d.tag){case 0:case 11:case 15:mr(8,d,a)}var h=d.child;if(h!==null)h.return=d,H=h;else for(;H!==null;){d=H;var m=d.sibling,x=d.return;if(id(d),d===f){H=null;break}if(m!==null){m.return=x,H=m;break}H=x}}}var y=a.alternate;if(y!==null){var M=y.child;if(M!==null){y.child=null;do{var S=M.sibling;M.sibling=null,M=S}while(M!==null)}}H=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,H=s;else e:for(;H!==null;){if(a=H,a.flags&2048)switch(a.tag){case 0:case 11:case 15:mr(9,a,a.return)}var v=a.sibling;if(v!==null){v.return=a.return,H=v;break e}H=a.return}}var c=e.current;for(H=c;H!==null;){s=H;var p=s.child;if(s.subtreeFlags&2064&&p!==null)p.return=s,H=p;else e:for(s=c;H!==null;){if(l=H,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:us(9,l)}}catch(w){me(l,l.return,w)}if(l===s){H=null;break e}var g=l.sibling;if(g!==null){g.return=l.return,H=g;break e}H=l.return}}if(oe=r,Sn(),jt&&typeof jt.onPostCommitFiberRoot=="function")try{jt.onPostCommitFiberRoot(ns,e)}catch{}o=!0}return o}finally{ae=n,ht.transition=t}}return!1}function Fu(e,t,n){t=Ro(n,t),t=Qf(e,t,1),e=dn(e,t,1),t=Ve(),e!==null&&(Ir(e,1,t),et(e,t))}function me(e,t,n){if(e.tag===3)Fu(e,e,n);else for(;t!==null;){if(t.tag===3){Fu(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(hn===null||!hn.has(o))){e=Ro(n,e),e=Zf(t,e,1),t=dn(t,e,1),e=Ve(),t!==null&&(Ir(t,1,e),et(t,e));break}}t=t.return}}function Xm(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Ve(),e.pingedLanes|=e.suspendedLanes&n,Re===e&&(je&n)===n&&(Me===4||Me===3&&(je&130023424)===je&&500>xe()-uc?Nn(e,0):cc|=n),et(e,t)}function xd(e,t){t===0&&(e.mode&1?(t=ta,ta<<=1,!(ta&130023424)&&(ta=4194304)):t=1);var n=Ve();e=qt(e,t),e!==null&&(Ir(e,t,n),et(e,n))}function Ym(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),xd(e,n)}function Qm(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(P(314))}o!==null&&o.delete(t),xd(e,n)}var yd;yd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ze.current)Qe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Qe=!1,Fm(e,t,n);Qe=!!(e.flags&131072)}else Qe=!1,ue&&t.flags&1048576&&bf(t,Ha,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Ma(e,t),e=t.pendingProps;var r=Mo(t,He.current);ko(t,n),r=oc(null,t,o,e,r,n);var a=rc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(o)?(a=!0,Fa(t)):a=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Zi(t),r.updater=is,t.stateNode=r,r._reactInternals=t,Gl(t,o,e,n),t=Ql(null,t,o,!0,a,n)):(t.tag=0,ue&&a&&Vi(t),Oe(null,t,r,n),t=t.child),t;case 16:o=t.elementType;e:{switch(Ma(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=Jm(o),e=xt(o,e),r){case 0:t=Yl(null,t,o,e,n);break e;case 1:t=Ru(null,t,o,e,n);break e;case 11:t=Tu(null,t,o,e,n);break e;case 14:t=Eu(null,t,o,xt(o.type,e),n);break e}throw Error(P(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:xt(o,r),Yl(e,t,o,r,n);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:xt(o,r),Ru(e,t,o,r,n);case 3:e:{if(nd(t),e===null)throw Error(P(387));o=t.pendingProps,a=t.memoizedState,r=a.element,Tf(e,t),qa(t,o,null,n);var s=t.memoizedState;if(o=s.element,a.isDehydrated)if(a={element:o,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){r=Ro(Error(P(423)),t),t=Au(e,t,o,n,r);break e}else if(o!==r){r=Ro(Error(P(424)),t),t=Au(e,t,o,n,r);break e}else for(ot=fn(t.stateNode.containerInfo.firstChild),at=t,ue=!0,kt=null,n=Bf(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Co(),o===r){t=$t(e,t,n);break e}Oe(e,t,o,n)}t=t.child}return t;case 5:return jf(t),e===null&&Vl(t),o=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,s=r.children,Hl(o,r)?s=null:a!==null&&Hl(o,a)&&(t.flags|=32),td(e,t),Oe(e,t,s,n),t.child;case 6:return e===null&&Vl(t),null;case 13:return od(e,t,n);case 4:return Ji(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=To(t,null,o,n):Oe(e,t,o,n),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:xt(o,r),Tu(e,t,o,r,n);case 7:return Oe(e,t,t.pendingProps,n),t.child;case 8:return Oe(e,t,t.pendingProps.children,n),t.child;case 12:return Oe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,a=t.memoizedProps,s=r.value,le(Oa,o._currentValue),o._currentValue=s,a!==null)if(Mt(a.value,s)){if(a.children===r.children&&!Ze.current){t=$t(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){s=a.child;for(var u=l.firstContext;u!==null;){if(u.context===o){if(a.tag===1){u=Ht(-1,n&-n),u.tag=2;var f=a.updateQueue;if(f!==null){f=f.shared;var d=f.pending;d===null?u.next=u:(u.next=d.next,d.next=u),f.pending=u}}a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),Wl(a.return,n,t),l.lanes|=n;break}u=u.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(P(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Wl(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Oe(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,ko(t,n),r=pt(r),o=o(r),t.flags|=1,Oe(e,t,o,n),t.child;case 14:return o=t.type,r=xt(o,t.pendingProps),r=xt(o.type,r),Eu(e,t,o,r,n);case 15:return Jf(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:xt(o,r),Ma(e,t),t.tag=1,Je(o)?(e=!0,Fa(t)):e=!1,ko(t,n),Rf(t,o,r),Gl(t,o,r,n),Ql(null,t,o,!0,e,n);case 19:return rd(e,t,n);case 22:return ed(e,t,n)}throw Error(P(156,t.tag))};function kd(e,t){return V0(e,t)}function Zm(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ft(e,t,n,o){return new Zm(e,t,n,o)}function pc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Jm(e){if(typeof e=="function")return pc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===zi)return 11;if(e===Li)return 14}return 2}function mn(e,t){var n=e.alternate;return n===null?(n=ft(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ea(e,t,n,o,r,a){var s=2;if(o=e,typeof e=="function")pc(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case to:return Dn(n.children,r,a,t);case Pi:s=8,r|=8;break;case xl:return e=ft(12,n,t,r|2),e.elementType=xl,e.lanes=a,e;case yl:return e=ft(13,n,t,r),e.elementType=yl,e.lanes=a,e;case kl:return e=ft(19,n,t,r),e.elementType=kl,e.lanes=a,e;case R0:return ds(n,r,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case T0:s=10;break e;case E0:s=9;break e;case zi:s=11;break e;case Li:s=14;break e;case en:s=16,o=null;break e}throw Error(P(130,e==null?e:typeof e,""))}return t=ft(s,n,t,r),t.elementType=e,t.type=o,t.lanes=a,t}function Dn(e,t,n,o){return e=ft(7,e,o,t),e.lanes=n,e}function ds(e,t,n,o){return e=ft(22,e,o,t),e.elementType=R0,e.lanes=n,e.stateNode={isHidden:!1},e}function Qs(e,t,n){return e=ft(6,e,null,t),e.lanes=n,e}function Zs(e,t,n){return t=ft(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function eg(e,t,n,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ps(0),this.expirationTimes=Ps(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ps(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function mc(e,t,n,o,r,a,s,l,u){return e=new eg(e,t,n,l,u),t===1?(t=1,a===!0&&(t|=8)):t=0,a=ft(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zi(a),e}function tg(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:eo,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function wd(e){if(!e)return xn;e=e._reactInternals;e:{if($n(e)!==e||e.tag!==1)throw Error(P(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(P(171))}if(e.tag===1){var n=e.type;if(Je(n))return kf(e,n,t)}return t}function bd(e,t,n,o,r,a,s,l,u){return e=mc(n,o,!0,e,r,a,s,l,u),e.context=wd(null),n=e.current,o=Ve(),r=pn(n),a=Ht(o,r),a.callback=t??null,dn(n,a,r),e.current.lanes=r,Ir(e,r,o),et(e,o),e}function hs(e,t,n,o){var r=t.current,a=Ve(),s=pn(r);return n=wd(n),t.context===null?t.context=n:t.pendingContext=n,t=Ht(a,s),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=dn(r,t,s),e!==null&&(St(e,r,s,a),wa(e,r,s)),s}function Qa(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Iu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function gc(e,t){Iu(e,t),(e=e.alternate)&&Iu(e,t)}function ng(){return null}var Sd=typeof reportError=="function"?reportError:function(e){console.error(e)};function vc(e){this._internalRoot=e}ps.prototype.render=vc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(P(409));hs(e,t,null,null)};ps.prototype.unmount=vc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Un(function(){hs(null,e,null,null)}),t[Ut]=null}};function ps(e){this._internalRoot=e}ps.prototype.unstable_scheduleHydration=function(e){if(e){var t=Z0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<on.length&&t!==0&&t<on[n].priority;n++);on.splice(n,0,e),n===0&&ef(e)}};function xc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ms(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hu(){}function og(e,t,n,o,r){if(r){if(typeof o=="function"){var a=o;o=function(){var f=Qa(s);a.call(f)}}var s=bd(t,o,e,0,null,!1,!1,"",Hu);return e._reactRootContainer=s,e[Ut]=s.current,Rr(e.nodeType===8?e.parentNode:e),Un(),s}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var l=o;o=function(){var f=Qa(u);l.call(f)}}var u=mc(e,0,!1,null,null,!1,!1,"",Hu);return e._reactRootContainer=u,e[Ut]=u.current,Rr(e.nodeType===8?e.parentNode:e),Un(function(){hs(t,u,n,o)}),u}function gs(e,t,n,o,r){var a=n._reactRootContainer;if(a){var s=a;if(typeof r=="function"){var l=r;r=function(){var u=Qa(s);l.call(u)}}hs(t,s,e,r)}else s=og(n,t,e,r,o);return Qa(s)}Y0=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ar(t.pendingLanes);n!==0&&(_i(t,n|1),et(t,xe()),!(oe&6)&&(Ao=xe()+500,Sn()))}break;case 13:Un(function(){var o=qt(e,1);if(o!==null){var r=Ve();St(o,e,1,r)}}),gc(e,1)}};Fi=function(e){if(e.tag===13){var t=qt(e,134217728);if(t!==null){var n=Ve();St(t,e,134217728,n)}gc(e,134217728)}};Q0=function(e){if(e.tag===13){var t=pn(e),n=qt(e,t);if(n!==null){var o=Ve();St(n,e,t,o)}gc(e,t)}};Z0=function(){return ae};J0=function(e,t){var n=ae;try{return ae=e,t()}finally{ae=n}};Bl=function(e,t,n){switch(t){case"input":if(Sl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var r=ss(o);if(!r)throw Error(P(90));B0(o),Sl(o,r)}}}break;case"textarea":P0(e,n);break;case"select":t=n.value,t!=null&&go(e,!!n.multiple,t,!1)}};I0=fc;H0=Un;var rg={usingClientEntryPoint:!1,Events:[Or,ao,ss,_0,F0,fc]},Jo={findFiberByHostInstance:jn,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},ag={bundleType:Jo.bundleType,version:Jo.version,rendererPackageName:Jo.rendererPackageName,rendererConfig:Jo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Wt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=q0(e),e===null?null:e.stateNode},findFiberByHostInstance:Jo.findFiberByHostInstance||ng,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var da=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!da.isDisabled&&da.supportsFiber)try{ns=da.inject(ag),jt=da}catch{}}lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rg;lt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!xc(t))throw Error(P(200));return tg(e,t,null,n)};lt.createRoot=function(e,t){if(!xc(e))throw Error(P(299));var n=!1,o="",r=Sd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=mc(e,1,!1,null,null,n,!1,o,r),e[Ut]=t.current,Rr(e.nodeType===8?e.parentNode:e),new vc(t)};lt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(P(188)):(e=Object.keys(e).join(","),Error(P(268,e)));return e=q0(t),e=e===null?null:e.stateNode,e};lt.flushSync=function(e){return Un(e)};lt.hydrate=function(e,t,n){if(!ms(t))throw Error(P(200));return gs(null,e,t,!0,n)};lt.hydrateRoot=function(e,t,n){if(!xc(e))throw Error(P(405));var o=n!=null&&n.hydratedSources||null,r=!1,a="",s=Sd;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=bd(t,null,e,1,n??null,r,!1,a,s),e[Ut]=t.current,Rr(e),o)for(e=0;e<o.length;e++)n=o[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new ps(t)};lt.render=function(e,t,n){if(!ms(t))throw Error(P(200));return gs(null,e,t,!1,n)};lt.unmountComponentAtNode=function(e){if(!ms(e))throw Error(P(40));return e._reactRootContainer?(Un(function(){gs(null,null,e,!1,function(){e._reactRootContainer=null,e[Ut]=null})}),!0):!1};lt.unstable_batchedUpdates=fc;lt.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!ms(n))throw Error(P(200));if(e==null||e._reactInternals===void 0)throw Error(P(38));return gs(e,t,n,!1,o)};lt.version="18.2.0-next-9e3b772b8-20220608";function Md(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Md)}catch(e){console.error(e)}}Md(),w0.exports=lt;var sg=w0.exports,Cd,Ou=sg;Cd=Ou.createRoot,Ou.hydrateRoot;function lg(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1-r)/2/s,b1:(1-r)/s,b2:(1-r)/2/s,a1:-2*r/s,a2:(1-a)/s}}function ig(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1+r)/2/s,b1:-(1+r)/s,b2:(1+r)/2/s,a1:-2*r/s,a2:(1-a)/s}}const Td=[.5411961,1.306563];function Xn(e,t){return Td.map(n=>lg(e,t,n))}function er(e,t){return Td.map(n=>ig(e,t,n))}class cg{n;cos;sin;rev;constructor(t){if(t&t-1)throw new Error("FFT size must be a power of two");this.n=t,this.cos=new Float64Array(t/2),this.sin=new Float64Array(t/2);for(let o=0;o<t/2;o++)this.cos[o]=Math.cos(2*Math.PI*o/t),this.sin[o]=Math.sin(2*Math.PI*o/t);this.rev=new Uint32Array(t);const n=Math.log2(t);for(let o=0;o<t;o++){let r=0;for(let a=0;a<n;a++)r|=(o>>a&1)<<n-1-a;this.rev[o]=r}}transform(t,n){const o=this.n,r=this.rev;for(let a=0;a<o;a++){const s=r[a];if(s>a){let l=t[a];t[a]=t[s],t[s]=l,l=n[a],n[a]=n[s],n[s]=l}}for(let a=2;a<=o;a<<=1){const s=a>>1,l=o/a;for(let u=0;u<o;u+=a)for(let f=0,d=0;f<s;f++,d+=l){const h=u+f+s,m=this.cos[d],x=this.sin[d],y=t[h]*m+n[h]*x,M=-t[h]*x+n[h]*m;t[h]=t[u+f]-y,n[h]=n[u+f]-M,t[u+f]+=y,n[u+f]+=M}}}}function ug(e){const t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=.5-.5*Math.cos(2*Math.PI*n/(e-1));return t}function Vt(e,t){if(e.length===0)return 0;const n=Float64Array.from(e).sort(),o=Math.min(n.length-1,Math.max(0,Math.round(t*(n.length-1))));return n[o]}function ci(e,t){if(t<=.01)return Float32Array.from(e);const n=Math.ceil(t*3),o=new Float64Array(n*2+1);let r=0;for(let l=-n;l<=n;l++){const u=Math.exp(-.5*l*l/(t*t));o[l+n]=u,r+=u}for(let l=0;l<o.length;l++)o[l]/=r;const a=new Float32Array(e.length),s=e.length;for(let l=0;l<s;l++){let u=0,f=0;for(let d=-n;d<=n;d++){const h=l+d;if(h<0||h>=s)continue;const m=o[d+n];u+=e[h]*m,f+=m}a[l]=u/f}return a}function Uu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Ye(e,t=0,n=1){return e<t?t:e>n?n:e}function Js(e,t){let n=0,o=e.length-1,r=-1;for(;n<=o;){const a=n+o>>1;e[a]<=t?(r=a,n=a+1):o=a-1}return r}const Ed=200,vs={sensitivity:.5,bpmOverride:null,beatOffsetMs:0,minBpm:60,maxBpm:320};class Cn{stages;z1;z2;constructor(t){this.stages=t,this.z1=new Float64Array(t.length),this.z2=new Float64Array(t.length)}process(t,n){let o=t;for(let r=0;r<this.stages.length;r++){const{b0:a,b1:s,b2:l,a1:u,a2:f}=this.stages[r];let d=this.z1[r],h=this.z2[r];for(let m=0;m<o.length;m++){const x=o[m],y=a*x+d;d=s*x-u*y+h,h=l*x-f*y,n[m]=y}this.z1[r]=d,this.z2[r]=h,o=n}}}class Tn{constructor(t,n){this.samplesPerFrame=n,this.sums=new Float64Array(t),this.counts=new Float64Array(t)}sums;counts;add(t,n){const o=this.samplesPerFrame,r=this.sums.length;for(let a=0;a<t.length;a++){const s=Math.floor((n+a)/o);if(s>=r)break;const l=t[a];this.sums[s]+=l*l,this.counts[s]+=1}}toDb(){const t=this.sums.length,n=new Float32Array(t);for(let o=0;o<t;o++){let r=this.sums[o],a=this.counts[o];o>0&&(r+=this.sums[o-1],a+=this.counts[o-1]),o<t-1&&(r+=this.sums[o+1],a+=this.counts[o+1]),n[o]=10*Math.log10(a>0?r/a+1e-12:1e-12)}return n}}function Yn(e,t,n=36){const o=[];for(let u=0;u<e.length;u++)t[u]&&o.push(e[u]);const r=Vt(o,.99),a=Math.max(Vt(o,.05),r-n),s=Math.max(.001,r-a),l=new Float32Array(e.length);for(let u=0;u<e.length;u++)l[u]=Ye((e[u]-a)/s);return l}function Rd(e,t,n){const o=t,r=Math.max(1,Math.round(o/Ed)),a=o/r,s=Math.max(1,Math.ceil(e.length/r)),l=o>=32e3?8:4,u=o/l,f=new Cn(Xn(o,o/(2*l)*.8)),d=new Cn([...er(o,1e3),...Xn(o,4e3)]),h=new Cn(er(o,4e3)),m=new Cn([...er(u,30),...Xn(u,150)]),x=new Cn(Xn(u,60)),y=new Cn([...er(u,60),...Xn(u,250)]),M=new Cn([...er(u,250),...Xn(u,Math.min(1e3,u*.45))]),S=new Tn(s,r),v=new Tn(s,r),c=new Tn(s,r),p=r/l,g=new Tn(s,p),w=new Tn(s,p),k=new Tn(s,p),C=new Tn(s,p),b=e.length/o,A=Math.round(Math.min(8e3,Math.max(1200,b*12))),T=new Float32Array(A),z=65536,j=new Float32Array(z),D=new Float32Array(z/l),V=new Float32Array(z/l);let W=0;for(let N=0;N<e.length;N+=z){const se=Math.min(z,e.length-N),Le=e.subarray(N,N+se);S.add(Le,N);for(let be=0;be<se;be++){const Wn=Math.min(A-1,Math.floor((N+be)/e.length*A)),De=Math.abs(Le[be]);De>T[Wn]&&(T[Wn]=De)}const pe=j.subarray(0,se);d.process(Le,pe),v.add(pe,N),h.process(Le,pe),c.add(pe,N),f.process(Le,pe);let tt=0;for(let be=0;be<se;be++)(N+be)%l===0&&(D[tt++]=pe[be]);const we=D.subarray(0,tt),Ne=V.subarray(0,tt);m.process(we,Ne),g.add(Ne,W),x.process(we,Ne),w.add(Ne,W),y.process(we,Ne),k.add(Ne,W),M.process(we,Ne),C.add(Ne,W),W+=tt,n&&N/z%16===0&&n(N/e.length)}const G=S.toDb(),_=g.toDb(),B=new Uint8Array(s),L=Vt(G,.99);let O=0;for(let N=0;N<s;N++)B[N]=G[N]>Math.max(-70,L-50)?1:0,O+=B[N];O===0&&B.fill(1);const X=[];for(let N=0;N<s;N++)B[N]&&X.push(G[N]);const $=Vt(X,.95),E={sampleRate:o,duration:b,frameRate:a,frames:s,kickDb:_,fullDb:G,sub:Yn(w.toDb(),B),bass:Yn(k.toDb(),B),lowMid:Yn(C.toDb(),B),mid:Yn(v.toDb(),B),high:Yn(c.toDb(),B),energy:Yn(G,B,30),refDb:$,overview:{buckets:A,amp:T,low:new Float32Array(A),mid:new Float32Array(A),high:new Float32Array(A)}},F=E.overview;let U=1e-6;for(let N=0;N<A;N++)U=Math.max(U,T[N]);for(let N=0;N<A;N++)T[N]=T[N]/U;for(let N=0;N<s;N++){const se=Math.min(A-1,Math.floor(N/s*A));F.low[se]=Math.max(F.low[se],E.bass[N]),F.mid[se]=Math.max(F.mid[se],E.lowMid[N]*.5+E.mid[N]*.5),F.high[se]=Math.max(F.high[se],E.high[N])}return n?.(1),E}function Ad(e,t){const n=e.frameRate,o=e.frames,r=e.kickDb,a=Ye(t),s=new Float32Array(o);for(let b=2;b<o;b++)s[b]=Math.max(0,r[b]-r[b-2]);const l=new Float32Array(o);for(let b=1;b<o-1;b++)l[b]=.25*s[b-1]+.5*s[b]+.25*s[b+1];const u=Math.max(1,Math.round(n)),f=new Float64Array(o+1),d=new Float64Array(o+1);for(let b=0;b<o;b++)f[b+1]=f[b]+l[b],d[b+1]=d[b]+l[b]*l[b];const h=[];for(let b=0;b<o;b++)e.fullDb[b]>e.refDb-40&&h.push(r[b]);const m=Vt(h,.95),x=2.2-1.6*a,y=10+20*a,M=4-2.5*a,S=Math.max(1,Math.round(.03*n)),v=Math.max(1,Math.round(.03*n)),c=.07*n,p=[];for(let b=2;b<o;b++){const A=l[b];if(A<M)continue;const T=Math.max(0,b-u),z=Math.min(o,b+u+1),j=z-T,D=(f[z]-f[T])/j,V=Math.max(0,(d[z]-d[T])/j-D*D);if(A<D+x*Math.sqrt(V))continue;let W=!0;for(let _=Math.max(0,b-S);_<=Math.min(o-1,b+S);_++)if(_<b?l[_]>=A:l[_]>A){W=!1;break}if(!W)continue;let G=-200;for(let _=b;_<=Math.min(o-1,b+v);_++)G=Math.max(G,r[_]);G<m-y||p.push({i:b,v:A,lvl:G})}const g=[];for(const b of p){const A=g[g.length-1];A&&b.i-A.i<c?b.v*(b.lvl-m+60)>A.v*(A.lvl-m+60)&&(g[g.length-1]=b):g.push(b)}const w=Math.max(.001,Vt(g.map(b=>b.v),.9)),k=new Float32Array(g.length),C=new Float32Array(g.length);return g.forEach((b,A)=>{k[A]=Math.max(0,(b.i-3)/n);const T=Ye((b.lvl-(m-y))/y);C[A]=Ye(.55*T+.45*Ye(b.v/w),.1,1)}),{times:k,strength:C}}function Bd(e){const t=[];for(let n=0;n<e.frames;n++)e.fullDb[n]>e.refDb-20&&t.push(e.kickDb[n]);return t.length<10?0:Vt(t,.95)-e.refDb}function jd(e,t){const n=e.frameRate,o=e.frames,r=Ye(t),a=[e.bass,e.lowMid,e.mid,e.high],s=[.8,1,1,.6],l=new Float32Array(o);for(let k=2;k<o;k++){let C=0;for(let b=0;b<a.length;b++)C+=s[b]*Math.max(0,a[b][k]-a[b][k-2]);l[k]=C}const u=new Float32Array(o);for(let k=1;k<o-1;k++)u[k]=.25*l[k-1]+.5*l[k]+.25*l[k+1];const f=Math.max(1,Math.round(n)),d=new Float64Array(o+1),h=new Float64Array(o+1);for(let k=0;k<o;k++)d[k+1]=d[k]+u[k],h[k+1]=h[k]+u[k]*u[k];const m=1.9-1.3*r,x=.07-.04*r,y=Math.max(1,Math.round(.04*n)),M=.09*n,S=e.refDb-38,v=[];for(let k=2;k<o;k++){const C=u[k];if(C<x)continue;const b=Math.max(0,k-f),A=Math.min(o,k+f+1),T=A-b,z=(d[A]-d[b])/T,j=Math.max(0,(h[A]-h[b])/T-z*z);if(C<z+m*Math.sqrt(j))continue;let D=!0;for(let W=Math.max(0,k-y);W<=Math.min(o-1,k+y);W++)if(W<k?u[W]>=C:u[W]>C){D=!1;break}if(!D)continue;let V=-200;for(let W=k;W<=Math.min(o-1,k+y);W++)V=Math.max(V,e.fullDb[W]);V<S||v.push({i:k,v:C,lvl:V})}const c=[];for(const k of v){const C=c[c.length-1];C&&k.i-C.i<M?k.v>C.v&&(c[c.length-1]=k):c.push(k)}const p=Math.max(.001,Vt(c.map(k=>k.v),.9)),g=new Float32Array(c.length),w=new Float32Array(c.length);return c.forEach((k,C)=>{g[C]=Math.max(0,(k.i-.5)/n);const b=Ye((k.lvl-S)/38);w[C]=Ye(.35*b+.65*Ye(k.v/p),.12,1)}),{times:g,strength:w,odf:u}}function ha(e,t,n){let o=0,r=0,a=0;const s=2*Math.PI/n;for(let f=0;f<e.length;f++){const d=e[f]*s;o+=t[f]*Math.cos(d),r+=t[f]*Math.sin(d),a+=t[f]}const l=a>0?Math.sqrt(o*o+r*r)/a:0;let u=Math.atan2(r,o);return u<0&&(u+=2*Math.PI),{r:l,phase:u/(2*Math.PI)*n}}function ui(e,t,n,o,r){if(r&&r>0){const v=60/r;if(e.length===0)return{bpm:r,phase:0,confidence:0};const{r:c,phase:p}=ha(e,t,v);return{bpm:r,phase:p,confidence:c}}if(e.length<8)return null;const a=.25,s=Math.ceil((o-n)/a)+1,l=new Float32Array(s);for(let v=0;v+1<e.length;v++){const c=e[v+1]-e[v];if(c<=0)continue;const p=60/c;if(p<n||p>o)continue;const g=Math.sqrt(t[v]*t[v+1]);l[Math.round((p-n)/a)]+=g}const u=ci(l,1/a);let f=0;for(let v=1;v<s;v++)u[v]>u[f]&&(f=v);if(u[f]<=0)return null;const d=n+f*a;let h=d,m=-1,x=0;const y=(v,c,p)=>{for(let g=v;g<=c;g+=p){const{r:w,phase:k}=ha(e,t,60/g);w>m&&(m=w,h=g,x=k)}};y(d*.985,d*1.015,.01);const M=h;if(y(M-.012,M+.012,.001),h>165&&h/2>=n){const v=60/h;let c=0,p=0;for(let C=0;C<e.length;C++){const b=Math.round((e[C]-x)/v);Math.abs(e[C]-x-b*v)>.2*v||(b&1?p+=t[C]:c+=t[C])}const g=c+p,w=g>0&&Math.max(c,p)/g>.62,k=h>230&&m<.6;if(w||k){const C=h/2,{r:b,phase:A}=ha(e,t,60/C);h=C,m=b,x=A}}const S=Math.round(h*2)/2;if(Math.abs(S-h)<.06){const{r:v,phase:c}=ha(e,t,60/S);v>m*.985&&(h=S,m=v,x=c)}return{bpm:h,phase:x,confidence:Math.max(0,m)}}function fg(e,t,n=null){const o=e.frameRate,r=e.frames,a=e.kickDb,s=new Float32Array(r);let l=0;for(let v=2;v<r;v++)s[v]=n?n[v]:Math.max(0,a[v]-a[v-2]),l+=s[v];l/=Math.max(1,r);let u=0;for(let v=0;v<r;v++)u+=(s[v]-l)**2;u=Math.sqrt(u/Math.max(1,r))||1;for(let v=0;v<r;v++)s[v]/=u;const f=t*o,d=80,h=new Float64Array(r),m=new Int32Array(r).fill(-1),x=Math.round(f/2),y=Math.round(f*2);for(let v=0;v<r;v++){let c=-1/0,p=-1;for(let g=v-y;g<=v-x;g++){if(g<0)continue;const w=Math.log((v-g)/f),k=h[g]-d*w*w;k>c&&(c=k,p=g)}h[v]=s[v]+(p>=0?c:0),m[v]=p}let M=Math.max(0,r-Math.round(f));for(let v=M;v<r;v++)h[v]>h[M]&&(M=v);const S=[];for(let v=M;v>=0&&(S.push(v/o),!(m[v]<0));v=m[v]);return S.reverse(),S}function Et(e,t,n){const o=Math.max(0,t),r=Math.min(e.length,n);if(r<=o)return 0;let a=0;for(let s=o;s<r;s++)a+=e[s];return a/(r-o)}const Pd=-15;function yc(e,t=vs){const n=e.duration,o=Bd(e)<Pd,r=o?jd(e,t.sensitivity):null,{times:a,strength:s}=r??Ad(e,t.sensitivity),l=ui(a,s,t.minBpm,t.maxBpm,t.bpmOverride),u=l?.bpm??120,f=60/u,d=t.beatOffsetMs/1e3;let h;if(l&&(l.confidence>=.3||t.bpmOverride)){h=[];let E=l.phase+d;for(;E-f>=-.08*f;)E-=f;for(;E<-.08*f;)E+=f;for(let F=E;F<n;F+=f)h.push(F)}else if(l)h=fg(e,f,r?.odf??null).map(E=>E+d).filter(E=>E>=0&&E<n);else{h=[];for(let E=d>=0?d:d+f;E<n;E+=f)h.push(E)}const m=Float32Array.from(h),x=m.length,y=e.frameRate,M=new Float32Array(x),S=new Float32Array(x);let v=0;for(let E=0;E<x;E++){const F=m[E],U=f*.18;for(;v<a.length&&a[v]<F-U;)v++;let N=0;for(let pe=v;pe<a.length&&a[pe]<=F+U;pe++)N=Math.max(N,s[pe]);M[E]=N;const se=Math.floor(F*y),Le=Math.floor((E+1<x?m[E+1]:F+f)*y);S[E]=Et(e.energy,se,Le)}let c=0;if(x>=16){const E=[0,0,0,0];for(let F=4;F<x-4;F++){const U=Math.max(0,Et(S,F,F+4)-Et(S,F-4,F)),N=Math.max(0,Et(M,F,F+4)-Et(M,F-4,F));E[F%4]+=U+.6*N}c=E.indexOf(Math.max(...E))}const p=[],g=[],w=[],k=[],C=[];for(let E=c;E+4<=x;E+=4){p.push(m[E]);let F=0;for(let U=0;U<4;U++)M[E+U]>.22&&F++;k.push(F),C.push(Et(M,E,E+4)),w.push(Et(S,E,E+4))}const b=C.filter((E,F)=>k[F]>=2),A=b.length?Vt(b,.9):0;for(let E=0;E<p.length;E++)g.push(k[E]>=2&&C[E]>=.68*A);const T=p.length;for(let E=1;E<T-1;E++)g[E]!==g[E-1]&&g[E]!==g[E+1]&&(g[E]=g[E-1]);const z=[],j=[],D=[],V=[];if(T<4)z.push({start:0,end:n,kind:a.length>4?"main":"intro"});else{const E=[];for(let U=0;U<T;U++){const N=E[E.length-1];N&&N.kick===g[U]?N.b=U+1:E.push({a:U,b:U+1,kick:g[U]})}const F=U=>U>=T?n:p[U];E.forEach((U,N)=>{const se=N===0?0:F(U.a),Le=N===E.length-1?n:F(U.b);if(U.kick){const pe=E[N-1],tt=!!pe&&!pe.kick&&pe.b-pe.a>=4;if(tt){const we=Et(w,U.a,U.a+8),Ne=Et(w,Math.max(pe.a,U.a-8),U.a),be=Ye((U.b-U.a)/8,.4,1);j.push(F(U.a)),D.push(Ye((.55+(we-Ne)*1.6)*be,.3,1))}z.push({start:se,end:Le,kind:tt?"drop":"main"})}else{const pe=N===0?"intro":N===E.length-1?"outro":"breakdown",tt=E[N+1];if(!!tt&&tt.kick&&U.b-U.a>=4){const Ne=Math.min(8,U.b-U.a),be=F(U.b-Ne);be>se+.01&&z.push({start:se,end:be,kind:pe}),z.push({start:Math.max(se,be),end:Le,kind:"build"}),V.push(Math.max(se,be),Le)}else z.push({start:se,end:Le,kind:pe})}})}const W=20,G=Math.max(1,Math.ceil(n*W)),_=new Float32Array(G);for(let E=0;E<a.length;E++){const F=Math.min(G-1,Math.floor(a[E]*W));_[F]+=s[E]}const B=ci(_,1.2*W),L=new Float32Array(G);for(let E=0;E<G;E++)L[E]=Et(e.energy,Math.floor(E/W*y),Math.floor((E+1)/W*y));const O=ci(L,1*W),X=u/60/W,$=new Float32Array(G);for(let E=0;E<G;E++){const F=Ye(B[E]/(X*.85));$[E]=Ye(o?.08+.3*F+.62*O[E]:.08+.6*F+.32*O[E]*O[E])}return{kicks:a,kickStrength:s,bpm:u,detectedBpm:l&&!t.bpmOverride?l.bpm:ui(a,s,t.minBpm,t.maxBpm,null)?.bpm??u,bpmConfidence:l?.confidence??0,beats:m,downbeat:c,pulseSource:o?"onsets":"kicks",drops:Float32Array.from(j),dropStrength:Float32Array.from(D),builds:Float32Array.from(V),sections:z,intensity:$,intensityRate:W}}function dg(e,t,n=vs){const o=Rd(e,t);return{env:o,interp:yc(o,n)}}function zd(e,t,n){if(!t.length&&!n.length)return e;const o=60/e.bpm*4,r=(f,d)=>Math.abs(f-d)<o*.5,a=[];e.drops.forEach((f,d)=>{n.some(h=>r(h,f))||a.push({t:f,s:e.dropStrength[d],manual:!1})});for(const f of t)a.some(d=>r(d.t,f))||a.push({t:f,s:1,manual:!0});a.sort((f,d)=>f.t-d.t);const s=[];for(let f=0;f+1<e.builds.length;f+=2){const d=e.builds[f+1];a.some(h=>!h.manual&&r(h.t,d))&&s.push(e.builds[f],d)}for(const f of a){if(!f.manual)continue;const d=a.filter(m=>m.t<f.t-.01).pop(),h=Math.max(d?d.t+o:0,f.t-8*o);h<f.t-o&&s.push(h,f.t)}const l=[];for(let f=0;f+1<s.length;f+=2)l.push([s[f],s[f+1]]);l.sort((f,d)=>f[0]-d[0]);const u=e.sections.map(f=>({...f}));for(const f of a.filter(d=>d.manual))for(const d of u)f.t>=d.start&&f.t<d.end&&d.kind!=="drop"&&(d.kind="drop");return{...e,drops:Float32Array.from(a.map(f=>f.t)),dropStrength:Float32Array.from(a.map(f=>f.s)),builds:Float32Array.from(l.flat()),sections:u}}const hg=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_SYNC:vs,ENV_RATE:Ed,ONSET_SHARE_DB:Pd,analyzeMono:dg,applyDropEdits:zd,computeEnvelopes:Rd,detectKicks:Ad,detectOnsets:jd,estimateTempo:ui,interpret:yc,kickBandShare:Bd},Symbol.toStringTag,{value:"Module"})),pg="modulepreload",mg=function(e,t){return new URL(e,t).href},qu={},fi=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link");r=Promise.all(n.map(s=>{if(s=mg(s,o),s in qu)return;qu[s]=!0;const l=s.endsWith(".css"),u=l?'[rel="stylesheet"]':"";if(!!o)for(let h=a.length-1;h>=0;h--){const m=a[h];if(m.href===s&&(!l||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${u}`))return;const d=document.createElement("link");if(d.rel=l?"stylesheet":pg,l||(d.as="script",d.crossOrigin=""),d.href=s,document.head.appendChild(d),l)return new Promise((h,m)=>{d.addEventListener("load",h),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${s}`)))})}))}return r.then(()=>t()).catch(a=>{const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a})},gg=48e3;async function vg(e){const t=await e.arrayBuffer();return await new OfflineAudioContext(2,1,gg).decodeAudioData(t)}function Ld(e){const t=e.length,n=new Float32Array(t),o=e.numberOfChannels;for(let r=0;r<o;r++){const a=e.getChannelData(r);for(let s=0;s<t;s++)n[s]+=a[s]}if(o>1)for(let r=0;r<t;r++)n[r]/=o;return n}let tr=null,el=!1,xg=1;async function tl(e,t){const{computeEnvelopes:n}=await fi(()=>Promise.resolve().then(()=>hg),void 0,import.meta.url);return await new Promise(o=>setTimeout(o,0)),n(Ld(e),e.sampleRate,t)}function yg(e,t){if(el)return tl(e,t);try{tr||(tr=new Worker(new URL(""+new URL("analysis.worker-UquzE3c7.js",import.meta.url).href,import.meta.url),{type:"module"}))}catch{return el=!0,tl(e,t)}const n=tr,o=xg++,r=Ld(e);return new Promise((a,s)=>{let l=!1;const u=()=>{n.removeEventListener("message",f),n.removeEventListener("error",d)},f=h=>{const m=h.data;m.id===o&&(l=!0,m.type==="progress"?t?.(m.p):m.type==="done"?(u(),a(m.env)):m.type==="error"&&(u(),s(new Error(m.message))))},d=h=>{h.preventDefault?.(),!l&&(u(),el=!0,tr?.terminate(),tr=null,tl(e,t).then(a,s))};n.addEventListener("message",f),n.addEventListener("error",d),n.postMessage({id:o,mono:r,sampleRate:e.sampleRate},[r.buffer])})}class kg{constructor(t,n=t>6e4?8192:4096){this.sampleRate=t,this.size=n,this.fft=new cg(n),this.window=ug(n),this.windowSum=this.window.reduce((o,r)=>o+r,0),this.re=new Float64Array(n),this.im=new Float64Array(n),this.mag=new Float32Array(n/2)}size;fft;window;windowSum;re;im;mag;map=null;mapKey="";ensureMap(t){const n=`${t.bars}|${t.minHz}|${t.maxHz}|${t.tiltDb}`;if(this.map&&this.mapKey===n)return this.map;const o=t.bars,r=new Int32Array(o),a=new Int32Array(o),s=new Float32Array(o),l=new Float32Array(o),u=this.sampleRate/this.size,f=t.maxHz/t.minHz;for(let d=0;d<o;d++){const h=t.minHz*Math.pow(f,d/o),m=t.minHz*Math.pow(f,(d+1)/o),x=Math.sqrt(h*m);r[d]=Math.max(1,Math.floor(h/u)),a[d]=Math.min(this.size/2-1,Math.ceil(m/u)),s[d]=x/u,l[d]=t.tiltDb*Math.log2(x/1e3)}return this.map={lo:r,hi:a,center:s,tilt:l},this.mapKey=n,this.map}compute(t,n,o,r){const a=this.size,s=Math.round(n-a/2),l=t.length,u=t[0]?.length??0,f=this.re,d=this.im;for(let y=0;y<a;y++){const M=s+y;let S=0;if(M>=0&&M<u){for(let v=0;v<l;v++)S+=t[v][M];S/=l}f[y]=S*this.window[y],d[y]=0}this.fft.transform(f,d);const h=2/this.windowSum;for(let y=0;y<a/2;y++)this.mag[y]=Math.sqrt(f[y]*f[y]+d[y]*d[y])*h;const m=this.ensureMap(o),x=-o.rangeDb;for(let y=0;y<o.bars;y++){let M;if(m.hi[y]-m.lo[y]<=1){const c=m.center[y],p=Math.floor(c),g=c-p;M=this.mag[p]*(1-g)+this.mag[Math.min(p+1,a/2-1)]*g}else{M=0;for(let c=m.lo[y];c<m.hi[y];c++)this.mag[c]>M&&(M=this.mag[c])}const v=(20*Math.log10(M+1e-9)+m.tilt[y]+o.gainDb-x)/o.rangeDb;r[y]=v<0?0:v>1?1:v}}}function wg(e,t,n,o,r){const a=e[0],s=e[1]??e[0],l=a?.length??0,u=o.length,f=Math.round(t-n);let d=f,h=0,m=0;const x=f+n;for(let y=f;y<x;y++){const M=y>=0&&y<l?a[y]:0;if(m+=(M-m)*.08,h<0&&m>=0&&y>f+8){d=y;break}h=m}for(let y=0;y<u;y++){const M=d+y/(u-1)*n,S=Math.floor(M),v=M-S,c=S>=0&&S<l?a[S]:0,p=S+1>=0&&S+1<l?a[S+1]:0,g=S>=0&&S<l?s[S]:0,w=S+1>=0&&S+1<l?s[S+1]:0;o[y]=c+(p-c)*v,r[y]=g+(w-g)*v}}const Jn={spectrum:{bars:96,minHz:30,maxHz:16e3,gainDb:0,rangeDb:60,tiltDb:3},spectrumRelease:.16,kickDecay:.2,bandRelease:.15},ho=512,nl=4,ol=.25;function Yt(e,t,n,o,r){const a=t>e?o:r,s=1-Math.exp(-n/Math.max(1e-4,a));return e+(t-e)*s}function En(e,t,n){const o=n*t,r=Math.floor(o);if(r<0)return e[0]??0;if(r>=e.length-1)return e[e.length-1]??0;const a=o-r;return e[r]*(1-a)+e[r+1]*a}class xs{constructor(t){this.audio=t,this.analyzer=new kg(t.sampleRate),this.f={time:0,dt:0,duration:t.duration,progress:0,spectrum:new Float32Array(Jn.spectrum.bars),peaks:new Float32Array(Jn.spectrum.bars),wave:new Float32Array(ho),waveR:new Float32Array(ho),sub:0,bass:0,lowMid:0,mid:0,high:0,energy:0,kick:0,kickAge:99,kickHit:0,recentKicks:new Float32Array(nl*2),bpm:120,beatPhase:0,beatIndex:0,barPhase:0,barIndex:0,beatPulse:0,intensity:.5,drop:0,dropAge:99,dropHit:0,build:0,section:"main",hot:1,dropCount:0,travel:0,kickTravel:0}}analyzer;rawSpectrum=new Float32Array(Jn.spectrum.bars);peakAge=new Float32Array(Jn.spectrum.bars);f;lastT=-1;env=null;interp=null;energyPrefix=null;kickPrefix=null;setAnalysis(t,n){if(this.env=t,this.interp=n,this.energyPrefix=null,this.kickPrefix=null,t){const o=new Float64Array(t.frames+1);for(let r=0;r<t.frames;r++)o[r+1]=o[r]+t.energy[r]/t.frameRate;this.energyPrefix=o}if(n){const o=new Float64Array(n.kicks.length+1);for(let r=0;r<n.kicks.length;r++)o[r+1]=o[r]+n.kickStrength[r]*ol;this.kickPrefix=o}}reset(){this.lastT=-1}compute(t,n,o=Jn){const r=this.f,a=this.lastT<0||t<this.lastT-1e-4||t-this.lastT>.5,s=a?10:Math.max(1e-4,n);r.time=t,r.dt=n,r.duration=this.audio.duration,r.progress=this.audio.duration>0?Math.min(1,Math.max(0,t/this.audio.duration)):0;const l=o.spectrum.bars;r.spectrum.length!==l&&(r.spectrum=new Float32Array(l),r.peaks=new Float32Array(l),this.peakAge=new Float32Array(l),this.rawSpectrum=new Float32Array(l));const u=t*this.audio.sampleRate;this.analyzer.compute(this.audio.channels,u,o.spectrum,this.rawSpectrum);for(let h=0;h<l;h++){const m=Yt(r.spectrum[h],this.rawSpectrum[h],s,.012,o.spectrumRelease);r.spectrum[h]=m,a||m>=r.peaks[h]?(r.peaks[h]=m,this.peakAge[h]=0):(this.peakAge[h]+=n,this.peakAge[h]>.25&&(r.peaks[h]=Math.max(m,r.peaks[h]-(this.peakAge[h]-.25)*2.2*n)))}wg(this.audio.channels,u,Math.round(this.audio.sampleRate*.03),r.wave,r.waveR);const f=this.env,d=this.interp;if(f){const h=f.frameRate;r.sub=Yt(r.sub,En(f.sub,h,t),s,.015,o.bandRelease),r.bass=Yt(r.bass,En(f.bass,h,t),s,.015,o.bandRelease),r.lowMid=Yt(r.lowMid,En(f.lowMid,h,t),s,.015,o.bandRelease),r.mid=Yt(r.mid,En(f.mid,h,t),s,.015,o.bandRelease),r.high=Yt(r.high,En(f.high,h,t),s,.01,o.bandRelease*.8),r.energy=Yt(r.energy,En(f.energy,h,t),s,.03,.3)}if(r.kickHit=0,r.dropHit=0,f&&this.energyPrefix){const h=Math.max(0,Math.min(f.frames,t*f.frameRate)),m=Math.floor(h),x=this.energyPrefix[m],y=this.energyPrefix[Math.min(f.frames,m+1)];r.travel=x+(y-x)*(h-m)}else r.travel=t*.5;if(d){const h=Js(d.kicks,t);let m=0;for(let p=0;p<nl;p++){const g=h-p;if(g>=0){const w=t-d.kicks[g];r.recentKicks[p*2]=w,r.recentKicks[p*2+1]=d.kickStrength[g],m=Math.max(m,d.kickStrength[g]*Math.exp(-w/Math.max(.02,o.kickDecay)))}else r.recentKicks[p*2]=99,r.recentKicks[p*2+1]=0}if(r.kick=m,r.kickAge=h>=0?t-d.kicks[h]:99,this.kickPrefix&&h>=0){let p=this.kickPrefix[h+1];for(let g=h;g>=0&&g>h-12;g--)p-=d.kickStrength[g]*ol*Math.exp(-(t-d.kicks[g])/ol);r.kickTravel=p}else r.kickTravel=0;if(!a)for(let p=h;p>=0&&d.kicks[p]>this.lastT;p--)r.kickHit=Math.max(r.kickHit,d.kickStrength[p]);r.bpm=d.bpm;const x=Js(d.beats,t);if(x>=0){const p=d.beats[x],g=x+1<d.beats.length?d.beats[x+1]:p+60/d.bpm;r.beatPhase=Math.min(.9999,(t-p)/Math.max(.001,g-p)),r.beatIndex=x;const w=x-d.downbeat,k=(w%4+4)%4;r.barIndex=Math.floor(w/4),r.barPhase=(k+r.beatPhase)/4,r.beatPulse=Math.exp(-(t-p)/Math.max(.05,o.kickDecay)*1.2)}else{const p=60/d.bpm,g=d.beats[0]??0,w=(t-g)/p;r.beatPhase=(w%1+1)%1,r.beatIndex=Math.floor(w),r.barPhase=(w/4%1+1)%1,r.barIndex=Math.floor(w/4),r.beatPulse=0}r.intensity=Yt(r.intensity,En(d.intensity,d.intensityRate,t),s,.4,.8);const y=Js(d.drops,t);r.dropCount=y+1,y>=0?(r.dropAge=t-d.drops[y],r.drop=d.dropStrength[y]*Math.exp(-r.dropAge/1.6),!a&&d.drops[y]>this.lastT&&(r.dropHit=d.dropStrength[y])):(r.dropAge=99,r.drop=0);let M=0;for(let p=0;p+1<d.builds.length;p+=2){const g=d.builds[p],w=d.builds[p+1];t>=g&&t<w&&(M=Math.pow((t-g)/Math.max(.001,w-g),1.6))}r.build=M;let S="main",v=0;const c=p=>p==="drop"||p==="main";for(let p=0;p<d.sections.length;p++){const g=d.sections[p];if(t>=g.start&&t<g.end){S=g.kind,c(g.kind)?v=p>0&&c(d.sections[p-1].kind)?1:Math.min(1,(t-g.start)/.12):v=p>0&&c(d.sections[p-1].kind)?Math.max(0,1-(t-g.start)/.45):0;break}}r.section=S,r.hot=v}else{r.kick=0,r.kickAge=99,r.recentKicks.fill(0);for(let h=0;h<nl;h++)r.recentKicks[h*2]=99;r.intensity=.6,r.drop=0,r.build=0,r.dropCount=0,r.kickTravel=0,r.hot=1}return this.lastT=t,r}}class bg{ctx=null;gain=null;source=null;buffer=null;offset=0;startedAt=0;volume=.9;playing=!1;onEnded=null;recordDest=null;ensureContext(){return this.ctx||(this.ctx=new AudioContext({latencyHint:"interactive"}),this.gain=this.ctx.createGain(),this.gain.gain.value=this.volume,this.gain.connect(this.ctx.destination)),this.ctx}load(t){this.stopSource(),this.buffer=t,this.offset=0,this.playing=!1}get duration(){return this.buffer?.duration??0}get hasAudio(){return!!this.buffer}get currentTime(){if(!this.playing||!this.ctx)return this.offset;const t=this.offset+(this.ctx.currentTime-this.startedAt);return Math.min(t,this.duration)}get visualTime(){if(!this.playing||!this.ctx)return this.offset;const t=(this.ctx.outputLatency||0)+(this.ctx.baseLatency||0);return Math.max(0,Math.min(this.duration,this.currentTime-t))}async play(t){if(!this.buffer)return;const n=this.ensureContext();n.state==="suspended"&&await n.resume(),t!==void 0&&(this.offset=t),this.offset>=this.duration-.01&&(this.offset=0),this.stopSource();const o=n.createBufferSource();o.buffer=this.buffer,o.connect(this.gain),this.recordDest&&o.connect(this.recordDest),o.onended=()=>{this.source===o&&this.playing&&(this.playing=!1,this.offset=this.duration,this.source=null,this.onEnded?.())},this.startedAt=n.currentTime,o.start(0,this.offset),this.source=o,this.playing=!0}pause(){this.playing&&(this.offset=this.currentTime,this.playing=!1,this.stopSource())}seek(t){const n=Math.max(0,Math.min(this.duration,t));this.playing?this.play(n):this.offset=n}setVolume(t){this.volume=t,this.gain&&(this.gain.gain.value=t)}getRecordStream(){const t=this.ensureContext();return this.recordDest||(this.recordDest=t.createMediaStreamDestination()),this.recordDest.stream}stopSource(){if(this.source){const t=this.source;this.source=null;try{t.onended=null,t.stop()}catch{}t.disconnect()}}}const kc=[{family:"Orbitron",weight:"900",label:"Orbitron (tech)"},{family:"Black Ops One",weight:"400",label:"Black Ops One (raw)"},{family:"Russo One",weight:"400",label:"Russo One"},{family:"Audiowide",weight:"400",label:"Audiowide"},{family:"Michroma",weight:"400",label:"Michroma"},{family:"Syncopate",weight:"700",label:"Syncopate"},{family:"Bebas Neue",weight:"400",label:"Bebas Neue"},{family:"Anton",weight:"400",label:"Anton"},{family:"Teko",weight:"600",label:"Teko"},{family:"Bungee",weight:"400",label:"Bungee"},{family:"UnifrakturMaguntia",weight:"400",label:"Unifraktur (gabber / terror)"},{family:"Pirata One",weight:"400",label:"Pirata One (gothic)"},{family:"Metal Mania",weight:"400",label:"Metal Mania"},{family:"Rubik Glitch",weight:"400",label:"Rubik Glitch"},{family:"Monoton",weight:"400",label:"Monoton (retro)"},{family:"Montserrat",weight:"800",label:"Montserrat (clean)"},{family:"Playfair Display",weight:"700",label:"Playfair Display (elegant serif)"},{family:"Cinzel",weight:"700",label:"Cinzel (classical)"},{family:"Pacifico",weight:"400",label:"Pacifico (script)"},{family:"Permanent Marker",weight:"400",label:"Permanent Marker (hand-drawn)"},{family:"Space Mono",weight:"700",label:"Space Mono (typewriter)"},{family:"Press Start 2P",weight:"400",label:"Press Start 2P (pixel)"},{family:"Kill The Noise",weight:"400",label:"Kill The Noise",url:"fonts/test.ttf"},{family:"Broleh",weight:"400",label:"Broleh",url:"fonts/BROLEH.ttf"},{family:"Daughter of a Glitch",weight:"400",label:"Daughter of a Glitch",url:"fonts/DaughterOfAGlitch-mMBv.ttf"},{family:"Athletic",weight:"400",label:"Athletic",url:"fonts/Athletic-1VmB.ttf"},{family:"GreyHood Seven",weight:"400",label:"GreyHood Seven",url:"fonts/SandsGreyhoodSeven-D4W0.otf"},{family:"Marshal The Dead",weight:"400",label:"Marshal The Dead",url:"fonts/MarshalTheDead-ywjxM.ttf"},{family:"Bamboo Brush",weight:"400",label:"Bamboo Brush",url:"fonts/BambooBrush-gxd05.ttf"},{family:"Lucy Said Ok",weight:"400",label:"Lucy Said Ok",url:"fonts/LucySaidOkPersonalUseItalic-OV9ee.ttf"},{family:"Arial",weight:"700",label:"Arial (system)"}],Nd=new Map;let Dd=0;const di=new Set,$u=new Map;function Bo(){return Dd}function Sg(e){return di.add(e),()=>di.delete(e)}function hi(){Dd++,di.forEach(e=>e())}function jo(e){return kc.find(t=>t.family===e)?.weight??"400"}function Mg(e,t){Nd.set(e,t)}function Cg(){return Array.from(Nd.entries()).map(([e,t])=>({family:e,label:t}))}async function Tg(e,t){const n=t instanceof Blob?await t.arrayBuffer():t,o=new FontFace(e,n);await o.load(),document.fonts.add(o),hi()}function yn(e){const t=$u.get(e);if(t)return t;const n=kc.find(r=>r.family===e);let o;if(n?.url)o=new FontFace(e,`url(./${n.url})`).load().then(a=>{document.fonts.add(a),hi()}).catch(()=>{});else{const r=n?.weight??"400";o=document.fonts.load(`${r} 64px "${e}"`).then(()=>hi()).catch(()=>{})}return $u.set(e,o),o}const Eg="canvasbeats",Rg=["assets","kv"];let Qn=null;function Ag(){return Qn||(Qn=new Promise((e,t)=>{if(typeof indexedDB>"u"){t(new Error("IndexedDB unavailable"));return}const n=indexedDB.open(Eg,1);n.onupgradeneeded=()=>{for(const o of Rg)n.result.objectStoreNames.contains(o)||n.result.createObjectStore(o)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Qn.catch(()=>Qn=null),Qn)}function wc(e,t,n){return Ag().then(o=>new Promise((r,a)=>{const s=o.transaction(e,t),l=n(s.objectStore(e));l.onsuccess=()=>r(l.result),l.onerror=()=>a(l.error)}))}const _d=(e,t)=>wc(e,"readonly",n=>n.get(t)),Fd=(e,t,n)=>wc(e,"readwrite",o=>o.put(n,t)),Bg=(e,t)=>wc(e,"readwrite",n=>n.delete(t)),rl=4096;class jg{records=new Map;images=new Map;listeners=new Set;subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}async add(t,n,o=`a_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`){const r={id:o,name:n,type:t.type||zg(n),blob:t};return this.records.set(o,r),await this.decode(r),Fd("assets",o,r).catch(()=>{}),this.emit(),o}get(t){return t?this.records.get(t):void 0}image(t){return t?this.images.get(t)??null:null}fontFamily(t){return`Custom ${t}`}async decode(t){if(t.type.startsWith("image/")){let n=await createImageBitmap(t.blob);if(n.width>rl||n.height>rl){const o=rl/Math.max(n.width,n.height),r=await createImageBitmap(n,{resizeWidth:Math.round(n.width*o),resizeHeight:Math.round(n.height*o),resizeQuality:"high"});n.close(),n=r}this.images.set(t.id,{id:t.id,source:n,width:n.width,height:n.height})}else if(Pg(t)){const n=this.fontFamily(t.id);Mg(n,t.name.replace(/\.(ttf|otf|woff2?)$/i,"")),await Tg(n,t.blob)}}async restore(t){for(const n of t){if(!n||this.records.has(n))continue;const o=await _d("assets",n).catch(()=>{});if(o){this.records.set(n,o);try{await this.decode(o)}catch{}}}this.emit()}async remove(t){this.records.delete(t),this.images.get(t)?.source.close(),this.images.delete(t),await Bg("assets",t).catch(()=>{}),this.emit()}async embed(t){const n=[];for(const o of new Set(t)){const r=this.get(o);r&&n.push({id:r.id,name:r.name,type:r.type,data:await Lg(r.blob)})}return n}async loadEmbedded(t){for(const n of t){if(this.records.has(n.id))continue;const o=await(await fetch(n.data)).blob();await this.add(new Blob([o],{type:n.type}),n.name,n.id)}}}function Pg(e){return/font|ttf|otf|woff/i.test(e.type)||/\.(ttf|otf|woff2?)$/i.test(e.name)}function zg(e){return/\.(png)$/i.test(e)?"image/png":/\.(jpe?g)$/i.test(e)?"image/jpeg":/\.(webp)$/i.test(e)?"image/webp":/\.(gif)$/i.test(e)?"image/gif":/\.(ttf)$/i.test(e)?"font/ttf":/\.(otf)$/i.test(e)?"font/otf":/\.(woff2?)$/i.test(e)?"font/woff2":"application/octet-stream"}function Lg(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>t(o.result),o.onerror=()=>n(o.error),o.readAsDataURL(e)})}const Ae=new jg;function Io(){return{version:2,name:"Untitled",meta:{artist:"ARTIST NAME",title:"Track Title"},sync:{sensitivity:.5,bpmOverride:null,beatOffsetMs:0,kickDecay:.18,previewOffsetMs:0,addedDrops:[],removedDrops:[]},palette:{a:"#00e5ff",b:"#7a2cff",c:"#ff2bd6",hueSpeed:0,dropHueShift:40,dropColors:!1,da:"#ff1744",db:"#ff9100",dc:"#ffffff"},background:{mode:"tunnel",dropMode:"same",imageId:null,imageBlur:.15,imageDim:.35,imageKickZoom:.5,imageDrift:.4,imageKaleido:0,speed:.5,scale:.5,detail:.5,twist:.3,brightness:.8,react:.7},overlays:{fire:0,lasers:.35,smoke:.25,fireHeight:.3,crowd:0,crowdHeight:.4,rays:0,lightning:0,leaks:0},spectrum:{style:"radial-bars",bars:72,x:0,y:-.55,radius:.17,height:.16,width:.9,thickness:.004,gap:.35,layers:4,mirror:!0,rotate:0,kickScale:.6,colorMode:"palette",opacity:1,peaks:!0,echo:0,smooth:0,release:.16,minHz:30,maxHz:14e3,gainDb:0,rangeDb:55,tiltDb:3},center:{enabled:!0,shape:"circle",imageId:null,x:0,y:.08,radius:.15,kickScale:.6,ring:.6,ringGlow:.7,spin:0,shockRings:.7,wobble:.3},particles:{mode:"warp",count:350,size:.4,speed:.5,kickBoost:.7,opacity:.8,colorMode:"palette",dropBurst:!0},text:{enabled:!0,font:"Orbitron",x:0,y:-.76,size:.055,subSize:.55,spacing:.12,uppercase:!0,color:"#ffffff",subColor:"#c8f6ff",stroke:0,strokeColor:"#000000",glow:.5,pulse:.35,glitch:.25,align:"center",intro:3,anim:"bounce",animAmount:.5},lyrics:{cues:[],y:-.42,size:.045,color:"#ffffff",glow:.5,uppercase:!1},watermark:{imageId:null,corner:"tr",size:.11,margin:.035,opacity:.85,pulse:.25},fx:{bloom:.75,flare:0,bloomThreshold:.55,bloomRadius:.6,shake:.45,zoomPunch:.45,chromatic:.35,glitch:.25,shockwave:.4,flash:.3,strobe:0,trails:.2,trailZoom:.4,trailSpin:0,vignette:.55,grain:.12,scanlines:0,exposure:1,contrast:1.05,saturation:1.1,letterbox:0,dynamics:.6,buildBoost:.5,cuts:0,drift:.35,zoomBlur:.3,dreamy:0,vhs:0,pixelate:0,oldFilm:0,fadeIn:1,fadeOut:2},progress:{enabled:!1,y:-.93,thickness:.004,color:"#ffffff",glow:.5},export:{resolution:"1080p",fps:60,format:"mp4",quality:"high",rangeStart:null,rangeEnd:null,audioFadeOut:0}}}function bc(e,t){if(t===null||typeof t!="object"||Array.isArray(t))return t===void 0?e:t;if(e===null||typeof e!="object"||Array.isArray(e))return t;const n={...e};for(const[o,r]of Object.entries(t))r!==void 0&&(n[o]=o in n?bc(n[o],r):r);return n}function Id(e){const t=Io();if(!e||typeof e!="object")return t;const n=bc(t,e);return n.version=2,n}const Vu=[{id:"hard",title:"Hard dance",short:"Hard dance"},{id:"electronic",title:"Electronic & club",short:"Electronic"},{id:"chill",title:"Chill, lo-fi & ambient",short:"Chill & lo-fi"},{id:"songs",title:"Pop, rock, hip-hop & more",short:"Pop & rock"},{id:"voice",title:"Podcast & voice",short:"Podcast"},{id:"popular",title:"Popular styles",short:"Popular"},{id:"simple",title:"Simple",short:"Simple"}],ee={bloom:.3,flare:0,shake:0,zoomPunch:.08,chromatic:0,glitch:0,shockwave:0,flash:0,strobe:0,trails:0,vignette:.35,grain:.03,scanlines:0,letterbox:0,dynamics:.25,buildBoost:.15,cuts:0,drift:0,zoomBlur:0,dreamy:0},te={glitch:0,glow:.2,pulse:.1,anim:"none",stroke:0},Z={lasers:0,smoke:0,fire:0,rays:0,lightning:0,crowd:0},ys=[{id:"euphoric",name:"Euphoric Hardstyle",tags:"hardstyle · euphoric · scene switch on drop",group:"hard",swatch:["#00e5ff","#7a2cff","#ff2bd6"],patch:{palette:{a:"#00e5ff",b:"#2a5cff",c:"#7c4dff",hueSpeed:0,dropHueShift:0,dropColors:!0,da:"#ff2bd6",db:"#7a2cff",dc:"#00e5ff"},background:{mode:"nebula",dropMode:"tunnel",speed:.45,scale:.45,detail:.5,twist:.3,brightness:.75,react:.7},overlays:{lasers:.4,smoke:.3,fire:0,rays:.35},spectrum:{style:"radial-bars",bars:64,radius:.15,height:.15,gap:.35,colorMode:"palette",kickScale:.6,echo:.5},center:{enabled:!0,radius:.15,ring:.6,ringGlow:.7,shockRings:.6},particles:{mode:"warp",count:320,size:.4,speed:.5,kickBoost:.7,colorMode:"palette"},text:{font:"Orbitron",glitch:.25,glow:.5,anim:"wave",animAmount:.45},fx:{bloom:.75,flare:.35,shake:.4,zoomPunch:.45,chromatic:.3,glitch:.2,shockwave:.4,flash:.35,trails:.1,grain:.1,drift:.4,dreamy:.55,zoomBlur:.35}}},{id:"rawstyle",name:"Rawstyle Inferno",tags:"rawstyle · raw · xtra raw",group:"hard",swatch:["#ff3d00","#ff0033","#ffc400"],patch:{palette:{a:"#ff5a00",b:"#ff0033",c:"#ffc400",hueSpeed:0,dropHueShift:0},background:{mode:"tunnel",speed:.6,scale:.6,detail:.15,twist:.5,brightness:.7,react:.85},overlays:{fire:.85,fireHeight:.28,smoke:.35,lasers:0,lightning:.35},spectrum:{style:"radial-wave",layers:3,radius:.15,height:.13,colorMode:"palette",kickScale:.8},center:{enabled:!0,radius:.15,ring:.8,ringGlow:.9,shockRings:.9,wobble:.55},particles:{mode:"embers",count:450,size:.45,speed:.6,kickBoost:.9,colorMode:"fire"},text:{font:"Black Ops One",glitch:.5,glow:.45,color:"#ffffff",subColor:"#ffb199",anim:"jitter",animAmount:.45},fx:{bloom:.75,shake:.75,zoomPunch:.6,chromatic:.5,glitch:.45,shockwave:.65,flash:.35,grain:.22,contrast:1.15,vignette:.7,trails:.1,cuts:.45,zoomBlur:.55}}},{id:"uptempo",name:"Uptempo Terror",tags:"uptempo · terror · hardcore",group:"hard",swatch:["#ff0022","#ffffff","#5c0010"],patch:{palette:{a:"#ff0022",b:"#ffffff",c:"#7a0010",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.8,scale:.55,detail:.8,twist:.4,brightness:.6,react:1},overlays:{lasers:0,smoke:.2,fire:0,lightning:.85},spectrum:{style:"radial-bars",bars:48,radius:.14,height:.17,gap:.2,colorMode:"reactive",kickScale:1,echo:.6},center:{enabled:!0,radius:.14,ring:1,ringGlow:.6,shockRings:1},particles:{mode:"sparks",count:500,size:.35,speed:.8,kickBoost:1,colorMode:"white"},text:{font:"UnifrakturMaguntia",uppercase:!1,spacing:.04,size:.065,glitch:.8,glow:.35,color:"#ffffff",subColor:"#ff4d5e",anim:"jitter",animAmount:.75},fx:{bloom:.6,bloomThreshold:.6,shake:.9,zoomPunch:.7,chromatic:.75,glitch:.8,shockwave:.8,flash:.45,strobe:.25,scanlines:.35,grain:.35,contrast:1.25,saturation:.95,vignette:.75,dynamics:.5,cuts:.7,zoomBlur:.5}}},{id:"frenchcore",name:"Frenchcore Chaos",tags:"frenchcore · hardcore · psy",group:"hard",swatch:["#39ff14","#ff00aa","#fff200"],patch:{palette:{a:"#39ff14",b:"#ff00aa",c:"#fff200",hueSpeed:6,dropHueShift:90},background:{mode:"kaleido",speed:.7,scale:.5,detail:.45,twist:.6,brightness:.55,react:1},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"circle-scope",radius:.15,height:.16,thickness:.006,colorMode:"rainbow",kickScale:.8,echo:.7},center:{enabled:!0,radius:.14,ring:.5,ringGlow:.8,shockRings:.8,spin:.3},particles:{mode:"orbit",count:650,size:.35,speed:.7,kickBoost:1,colorMode:"palette"},text:{font:"Rubik Glitch",glitch:.7,glow:.6,anim:"explode",animAmount:.85},fx:{bloom:.6,bloomThreshold:.65,shake:.7,zoomPunch:.6,chromatic:.6,glitch:.6,shockwave:.6,flash:.25,trails:.45,trailZoom:.6,trailSpin:.25,grain:.15,cuts:.5,zoomBlur:.6}}},{id:"gabber",name:"Gabber '95",tags:"gabber · early hardcore · rave",group:"hard",swatch:["#ffe600","#ff5e00","#00c8ff"],patch:{palette:{a:"#ffe600",b:"#ff5e00",c:"#00c8ff",hueSpeed:0,dropHueShift:180},background:{mode:"grid",speed:.7,scale:.5,detail:.8,twist:.4,brightness:1,react:.8},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:64,y:-.62,width:1.1,height:.2,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Bungee",y:.55,size:.07,glitch:.4,glow:.4,color:"#ffe600",subColor:"#ffffff",anim:"bounce",animAmount:.8},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.55,glitch:.35,shockwave:.2,flash:.3,scanlines:.55,grain:.3,contrast:1.1,vignette:.6,zoomBlur:.4}}},{id:"mainstage",name:"Mainstage Pyro",tags:"hardstyle · festival · anthem",group:"hard",swatch:["#ffb300","#ffffff","#2979ff"],patch:{palette:{a:"#ffb300",b:"#ffe2a0",c:"#2979ff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.45,detail:.6,twist:.6,brightness:.95,react:.7},overlays:{fire:.65,fireHeight:.2,smoke:.35,lasers:.35,crowd:1,crowdHeight:.35,rays:.3},spectrum:{style:"radial-wave",layers:4,radius:.15,height:.12,colorMode:"palette",kickScale:.6},center:{enabled:!0,radius:.15,ring:.5,ringGlow:.8,shockRings:.5},particles:{mode:"confetti",count:500,size:.45,speed:.6,kickBoost:.8,colorMode:"palette"},text:{font:"Michroma",spacing:.18,size:.045,glitch:.1,glow:.55,anim:"bounce",animAmount:.4},fx:{bloom:.7,bloomThreshold:.65,flare:.55,shake:.4,zoomPunch:.4,chromatic:.2,glitch:.1,shockwave:.35,flash:.4,grain:.08,trails:0,cuts:.3,zoomBlur:.3}}},{id:"hyperspace",name:"Hyperspace",tags:"hardstyle · trance · techno",group:"hard",swatch:["#2af5ff","#3d5afe","#ffffff"],patch:{palette:{a:"#2af5ff",b:"#3d5afe",c:"#e0f7ff",hueSpeed:0,dropHueShift:60},background:{mode:"warp",speed:.6,scale:.6,detail:.6,twist:.2,brightness:1,react:.9},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-bars",bars:90,radius:.16,height:.12,gap:.45,colorMode:"palette",kickScale:.5,echo:.8},center:{enabled:!0,radius:.16,ring:.4,ringGlow:.6,shockRings:.4},particles:{mode:"none"},text:{font:"Audiowide",glitch:.15,anim:"wave",animAmount:.35},fx:{bloom:.8,flare:.5,shake:.3,zoomPunch:.4,chromatic:.4,glitch:.1,shockwave:.3,flash:.25,trails:.5,trailZoom:.5,drift:.55,zoomBlur:.5}}},{id:"artwork",name:"Artwork Pulse",tags:"any genre · cover art · upload",group:"songs",swatch:["#ffffff","#ff4081","#7c4dff"],patch:{palette:{a:"#ffffff",b:"#ff4081",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.5,imageKaleido:0,brightness:.9,react:.6},overlays:{lasers:0,smoke:.15,fire:0},spectrum:{style:"radial-bars",bars:72,radius:.16,height:.13,gap:.4,colorMode:"mono",kickScale:.5},center:{enabled:!0,shape:"square",radius:.17,ring:.35,ringGlow:.5,shockRings:.4,wobble:.5},particles:{mode:"dust",count:220,size:.5,speed:.4,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.07,spacing:.1,glitch:.15,anim:"bounce",animAmount:.4},fx:{bloom:.55,bloomThreshold:.7,shake:.35,zoomPunch:.45,chromatic:.25,glitch:.1,shockwave:.3,flash:.2,grain:.08,trails:0,zoomBlur:.3}}},{id:"vinyl",name:"Vinyl Spin",tags:"classics · any genre · record",group:"songs",swatch:["#ffb74d","#ff5252","#7c4dff"],patch:{palette:{a:"#ffb74d",b:"#ff5252",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"nebula",speed:.3,scale:.35,detail:.5,twist:.3,brightness:.55,react:.5},overlays:{lasers:0,smoke:.2,fire:0,rays:.25},spectrum:{style:"radial-wave",layers:4,radius:.2,height:.11,thickness:.003,colorMode:"palette",kickScale:.5},center:{enabled:!0,shape:"vinyl",radius:.2,ring:.15,ringGlow:.3,shockRings:.35,wobble:.35},particles:{mode:"dust",count:200,size:.5,speed:.3,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.065,spacing:.1,y:-.8,glitch:.1,anim:"wave",animAmount:.3},fx:{bloom:.6,flare:.3,shake:.25,zoomPunch:.35,chromatic:.15,glitch:.05,shockwave:.2,flash:.15,trails:0,grain:.1,vignette:.65,dreamy:.3,zoomBlur:.2}}},{id:"halo",name:"Layered Halo",tags:"edm · trap · dubstep · any",group:"electronic",swatch:["#ff3cac","#784ba0","#2b86c5"],patch:{palette:{a:"#ff3cac",b:"#784ba0",c:"#2b86c5",hueSpeed:0,dropHueShift:30},background:{mode:"image",imageBlur:.6,imageDim:.55,imageKickZoom:.4,imageDrift:.6,brightness:.8,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-wave",layers:6,radius:.15,height:.12,thickness:.003,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,radius:.15,ring:.3,ringGlow:.4,shockRings:.2},particles:{mode:"dust",count:260,size:.5,speed:.4,kickBoost:.6,colorMode:"white"},text:{font:"Bebas Neue",size:.075,spacing:.08,glitch:0,anim:"bounce",animAmount:.3},fx:{bloom:.6,shake:.3,zoomPunch:.35,chromatic:.15,glitch:0,shockwave:.2,flash:.15,trails:0,zoomBlur:.25}}},{id:"synthwave",name:"Synthwave Drive",tags:"synthwave · retro · electro",group:"electronic",swatch:["#ff2a6d","#7700ff","#05d9e8"],patch:{palette:{a:"#05d9e8",b:"#7700ff",c:"#ff2a6d",hueSpeed:0,dropHueShift:0},background:{mode:"grid",speed:.45,scale:.4,detail:.2,twist:.2,brightness:1,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:72,y:-.45,width:1.2,height:.18,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"dust",count:150,size:.4,speed:.3,colorMode:"palette"},text:{font:"Monoton",y:.62,size:.06,spacing:.06,glitch:.1,glow:.7,color:"#ff2a6d",subColor:"#05d9e8",anim:"flicker",animAmount:.7},fx:{bloom:.75,flare:.45,shake:.2,zoomPunch:.25,chromatic:.35,glitch:.1,shockwave:0,flash:.15,scanlines:.25,grain:.12,zoomBlur:.2}}},{id:"nebula",name:"Liquid Nebula",tags:"chill · ambient · melodic",group:"chill",swatch:["#8e2de2","#4a00e0","#00d2ff"],patch:{palette:{a:"#00d2ff",b:"#4a00e0",c:"#8e2de2",hueSpeed:0,dropHueShift:20},background:{mode:"nebula",speed:.25,scale:.4,detail:.6,twist:.3,brightness:1,react:.4},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"oscilloscope",y:-.35,width:.75,height:.1,thickness:.004,colorMode:"palette",kickScale:.2},center:{enabled:!1},particles:{mode:"dust",count:220,size:.6,speed:.25,kickBoost:.3,colorMode:"white"},text:{font:"Syncopate",size:.04,spacing:.25,y:.12,glitch:0,glow:.4,anim:"wave",animAmount:.3},fx:{bloom:.6,shake:.08,zoomPunch:.15,chromatic:.1,glitch:0,shockwave:0,flash:.08,trails:0,grain:.06,dynamics:.3,dreamy:.6,zoomBlur:0}}},{id:"minimal",name:"Minimal Mono",tags:"simple · mirrored bars",group:"simple",swatch:["#ffffff","#9e9e9e","#ffffff"],patch:{palette:{a:"#ffffff",b:"#8a8a8a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.6,detail:.3},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"linear-bars",bars:64,y:-.15,width:.7,height:.2,gap:.45,mirror:!0,colorMode:"mono",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Anton",y:.4,size:.08,spacing:.05,glitch:0,glow:.2,anim:"none"},fx:{bloom:.35,shake:.15,zoomPunch:.2,chromatic:0,glitch:0,shockwave:0,flash:.1,trails:0,grain:.05,vignette:.4,zoomBlur:0}}},{id:"techno",name:"Techno Ridges",tags:"techno · minimal · industrial",group:"electronic",swatch:["#ffffff","#5c5c5c","#ff1744"],patch:{palette:{a:"#ffffff",b:"#7a7a7a",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.62,width:.5,height:.14,thickness:.003,gap:.3,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Space Mono",y:.78,size:.035,spacing:.3,glitch:.2,anim:"flicker",animAmount:.2},fx:{...ee,bloom:.35,strobe:.08,flash:.12,shake:.12,zoomPunch:.15,chromatic:.1,grain:.14,contrast:1.2,vignette:.6,dynamics:.5}}},{id:"deep-house",name:"Deep House Lounge",tags:"house · deep house · nu disco",group:"electronic",swatch:["#4cc9f0","#3a0ca3","#f72585"],patch:{palette:{a:"#4cc9f0",b:"#3a0ca3",c:"#f72585",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.3,scale:.5,detail:.6,brightness:.85,react:.6},overlays:Z,spectrum:{style:"arc",bars:48,radius:.17,height:.12,gap:.4,thickness:.003,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.3,ringGlow:.4,shockRings:.25,wobble:.15,kickScale:.4},particles:{mode:"fireflies",count:90,size:.5,speed:.4,kickBoost:.5,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Montserrat",y:-.62,size:.045,spacing:.2,pulse:.2},fx:{...ee,bloom:.55,zoomPunch:.2,shake:.1,flash:.06,vignette:.5,dynamics:.4}}},{id:"digital-rain",name:"Digital Rain",tags:"drum & bass · neurofunk · cyber",group:"electronic",swatch:["#00ff9c","#00a86b","#d0ffe8"],patch:{palette:{a:"#00ff9c",b:"#00a86b",c:"#d0ffe8",hueSpeed:0,dropHueShift:0},background:{mode:"matrix",speed:.55,scale:.45,detail:.5,brightness:.75,react:.8},overlays:Z,spectrum:{style:"circle-scope",radius:.15,height:.13,thickness:.005,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,shape:"circle",x:0,y:.05,radius:.13,ring:.6,ringGlow:.6,shockRings:.6,wobble:.2},particles:{mode:"none"},text:{font:"Space Mono",y:-.74,size:.042,spacing:.2,glitch:.5,glow:.5,anim:"jitter",animAmount:.3,color:"#d0ffe8",subColor:"#00ff9c"},fx:{bloom:.6,shake:.35,zoomPunch:.35,chromatic:.35,glitch:.4,shockwave:.3,flash:.15,trails:.15,grain:.1,scanlines:.2,cuts:.3,zoomBlur:.3,drift:.2}}},{id:"chiptune",name:"8-Bit Arcade",tags:"chiptune · 8-bit · game music",group:"electronic",swatch:["#29adff","#ff004d","#ffec27"],patch:{palette:{a:"#29adff",b:"#ff004d",c:"#ffec27",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.5,scale:.4,detail:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"blocks",bars:20,x:0,y:-.72,width:.7,height:.28,gap:.2,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0,release:.1},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Press Start 2P",y:.45,size:.055,subSize:.55,spacing:.05,glow:.25,anim:"bounce",animAmount:.5,pulse:.2,color:"#ffec27",subColor:"#ffffff"},fx:{...ee,pixelate:.22,bloom:.4,zoomPunch:.2,flash:.08,scanlines:.25,vignette:.4}}},{id:"lofi-rain",name:"Lo-fi Rain",tags:"lo-fi · chillhop · study beats",group:"chill",swatch:["#f6e7d7","#2a4a6b","#f4a261"],patch:{palette:{a:"#f6e7d7",b:"#2a4a6b",c:"#f4a261",hueSpeed:0,dropHueShift:0},background:{mode:"rain",speed:.35,scale:.5,detail:.6,brightness:.95,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:40,x:0,y:-.82,width:.5,height:.09,gap:.45,mirror:!0,peaks:!1,smooth:.5,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.12,radius:.2,ring:0,ringGlow:.1,shockRings:0,wobble:0,kickScale:.1,spin:0},particles:{mode:"none"},text:{...te,font:"Space Mono",y:-.6,size:.038,spacing:.12,uppercase:!1,color:"#f6e7d7",subColor:"#f4a261",glow:.25},fx:{...ee,vhs:.2,bloom:.3,grain:.08,vignette:.6,saturation:.9,dynamics:.2,zoomPunch:.05}}},{id:"aurora",name:"Northern Lights",tags:"ambient · chillout · cinematic",group:"chill",swatch:["#2bff88","#103a7a","#b04cff"],patch:{palette:{a:"#2bff88",b:"#103a7a",c:"#b04cff",hueSpeed:0,dropHueShift:0},background:{mode:"aurora",speed:.35,scale:.5,detail:.55,twist:.4,brightness:1,react:.6},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.86,width:.9,height:.12,thickness:.002,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:80,size:.25,speed:.2,kickBoost:.3,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Cinzel",y:.12,size:.06,spacing:.25,glow:.35,anim:"wave",animAmount:.15},fx:{...ee,bloom:.55,vignette:.45,dreamy:.25,dynamics:.3,grain:.04}}},{id:"night-sky",name:"Starry Night",tags:"piano · sleep · lullaby",group:"chill",swatch:["#c7d2fe","#312e81","#fde68a"],patch:{palette:{a:"#c7d2fe",b:"#312e81",c:"#fde68a",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.3,scale:.5,detail:.7,brightness:1,react:.4},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.96,width:1,height:.1,thickness:.002,gap:.5,mirror:!1,colorMode:"mono",opacity:.9,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:.35,size:.065,spacing:.04,uppercase:!1,glow:.4,color:"#fdf6e3",subColor:"#c7d2fe"},fx:{...ee,bloom:.5,vignette:.5,dynamics:.25,grain:.04}}},{id:"ocean",name:"Sunset Ocean",tags:"tropical house · summer · chill",group:"chill",swatch:["#ff8c5a","#5b2a86","#ffd29a"],patch:{palette:{a:"#ff8c5a",b:"#5b2a86",c:"#ffd29a",hueSpeed:0,dropHueShift:0},background:{mode:"ocean",speed:.35,scale:.5,detail:.6,twist:.3,brightness:1,react:.5},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.55,width:.8,height:.14,thickness:.003,layers:4,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Pacifico",y:.62,size:.062,spacing:.02,uppercase:!1,glow:.35,color:"#fff4e6",subColor:"#ffd29a",anim:"wave",animAmount:.25},fx:{...ee,bloom:.45,vignette:.4,dynamics:.3,flare:.15}}},{id:"meditation",name:"Mandala",tags:"meditation · yoga · healing",group:"chill",swatch:["#ffb4a2","#6d597a","#e5989b"],patch:{palette:{a:"#ffb4a2",b:"#6d597a",c:"#e5989b",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.15,scale:.4,detail:.5,twist:.4,brightness:.5,react:.3},overlays:Z,spectrum:{style:"petals",bars:72,radius:.12,height:.07,thickness:.002,layers:3,mirror:!0,colorMode:"palette",kickScale:.15,echo:0,release:.3},center:{enabled:!1,x:0,y:.05},particles:{mode:"fireflies",count:70,size:.45,speed:.25,kickBoost:.2,opacity:.7,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:-.82,size:.038,spacing:.3,glow:.3},fx:{...ee,bloom:.5,vignette:.55,dreamy:.2,zoomPunch:.03,dynamics:.2}}},{id:"snowy-night",name:"Snowy Night",tags:"christmas · winter · acoustic",group:"chill",swatch:["#ffd166","#1d3557","#e63946"],patch:{palette:{a:"#ffd166",b:"#1d3557",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.55,detail:.7,brightness:.75,react:.4},overlays:Z,spectrum:{style:"radial-wave",layers:3,radius:.16,height:.09,thickness:.002,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.25,ringGlow:.35,shockRings:.1,wobble:.1,kickScale:.3},particles:{mode:"snow",count:420,size:.45,speed:.35,kickBoost:.3,opacity:.85,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.66,size:.058,spacing:.03,uppercase:!1,color:"#fff8e7",subColor:"#ffd166",glow:.35},fx:{...ee,bloom:.5,vignette:.5,dynamics:.3,zoomPunch:.1}}},{id:"dream-clouds",name:"Dreamy Clouds",tags:"dream pop · indie · bedroom pop",group:"chill",swatch:["#ffafcc","#6a7fdb","#ffe5ec"],patch:{palette:{a:"#ffafcc",b:"#6a7fdb",c:"#ffe5ec",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.3,scale:.45,detail:.55,brightness:.85,react:.3},overlays:{...Z,leaks:.35},spectrum:{style:"center-bars",bars:48,x:0,y:-.55,width:.7,height:.18,gap:.5,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"petals",count:70,size:.6,speed:.4,kickBoost:.3,opacity:.85,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:.3,size:.068,uppercase:!1,spacing:.02,color:"#ffffff",subColor:"#ffe5ec",glow:.3,anim:"wave",animAmount:.3},fx:{...ee,bloom:.35,vignette:.3,dreamy:.3,saturation:1.05,dynamics:.3}}},{id:"acoustic",name:"Acoustic Glow",tags:"acoustic · singer-songwriter · folk",group:"songs",swatch:["#ffcf8b","#7a3e1d","#ff8fa3"],patch:{palette:{a:"#ffcf8b",b:"#7a3e1d",c:"#ff8fa3",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.25,scale:.45,detail:.8,brightness:.9,react:.4},overlays:{...Z,leaks:.55},spectrum:{style:"line",bars:96,x:0,y:-.8,width:.6,height:.1,thickness:.002,mirror:!0,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.15,radius:.18,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.12,spin:0},particles:{mode:"dust",count:110,size:.35,speed:.2,kickBoost:.2,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.52,size:.052,spacing:.02,uppercase:!1,color:"#fff3e0",subColor:"#ffcf8b",glow:.25},fx:{...ee,bloom:.45,grain:.08,vignette:.55,contrast:1,saturation:1,dynamics:.2}}},{id:"jazz",name:"Jazz Lounge",tags:"jazz · soul · blues",group:"songs",swatch:["#e9b872","#6b3e26","#2a9d8f"],patch:{palette:{a:"#e9b872",b:"#6b3e26",c:"#2a9d8f",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.35,detail:.9,brightness:.6,react:.35},overlays:{...Z,smoke:.35},spectrum:{style:"radial-wave",layers:2,radius:.2,height:.08,thickness:.002,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!0,shape:"vinyl",x:0,y:.06,radius:.2,ring:.1,ringGlow:.2,shockRings:.1,wobble:.1,kickScale:.15},particles:{mode:"dust",count:90,size:.3,speed:.15,kickBoost:.2,opacity:.45,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.8,size:.052,spacing:.03,uppercase:!1,color:"#fbe7c6",subColor:"#e9b872",glow:.3},fx:{...ee,oldFilm:.3,bloom:.4,grain:.1,vignette:.65,dynamics:.25,zoomPunch:.06}}},{id:"night-city",name:"Night City",tags:"hip-hop · rap · r&b",group:"songs",swatch:["#ff6b35","#4a1a8c","#f7b801"],patch:{palette:{a:"#ff6b35",b:"#4a1a8c",c:"#f7b801",hueSpeed:0,dropHueShift:0},background:{mode:"city",speed:.4,scale:.5,detail:.5,brightness:1,react:.6},overlays:{...Z,smoke:.15},spectrum:{style:"linear-bars",bars:56,x:0,y:-.92,width:.92,height:.13,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",opacity:.95,kickScale:.3,echo:0},center:{enabled:!0,shape:"square",x:0,y:.2,radius:.17,ring:.15,ringGlow:.35,shockRings:.15,wobble:.2,kickScale:.4},particles:{mode:"rain",count:260,size:.4,speed:.5,kickBoost:0,opacity:.55,colorMode:"white",dropBurst:!1},text:{...te,font:"Permanent Marker",y:-.5,size:.058,spacing:.03,color:"#ffffff",subColor:"#f7b801",glow:.3,pulse:.3,anim:"bounce",animAmount:.3},fx:{...ee,bloom:.5,shake:.25,zoomPunch:.3,flash:.08,chromatic:.12,vignette:.55,grain:.06,zoomBlur:.15,dynamics:.45}}},{id:"rock",name:"Rock Stage",tags:"rock · punk · live",group:"songs",swatch:["#ff3b30","#ffb000","#ffffff"],patch:{palette:{a:"#ff3b30",b:"#ffb000",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.5,detail:.7,twist:.5,brightness:.9,react:.7},overlays:{...Z,smoke:.45,crowd:1,crowdHeight:.3,rays:.25},spectrum:{style:"linear-bars",bars:40,x:0,y:-.41,width:.62,height:.26,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!1,x:0,y:.1},particles:{mode:"sparks",count:250,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Anton",y:-.62,size:.07,spacing:.04,glitch:.15,glow:.4,pulse:.35,anim:"bounce",animAmount:.45,color:"#ffffff",subColor:"#ffcc00"},fx:{bloom:.65,flare:.45,shake:.4,zoomPunch:.35,chromatic:.2,glitch:.1,shockwave:.25,flash:.3,trails:0,grain:.14,contrast:1.15,vignette:.6,cuts:.3,zoomBlur:.25,drift:.3}}},{id:"metal",name:"Metal Storm",tags:"metal · metalcore · hard rock",group:"songs",swatch:["#d0d8ff","#3a0a0a","#ff3300"],patch:{palette:{a:"#9aa3c7",b:"#3a0a0a",c:"#ff3300",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.6,scale:.6,detail:.7,brightness:.5,react:.6},overlays:{...Z,lightning:.9,fire:.45,fireHeight:.15,smoke:.2},spectrum:{style:"radial-bars",bars:60,radius:.15,height:.14,gap:.3,colorMode:"reactive",kickScale:.8,echo:.3,peaks:!1},center:{enabled:!0,shape:"circle",radius:.14,ring:.8,ringGlow:.6,shockRings:.7,wobble:.3},particles:{mode:"embers",count:300,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Metal Mania",y:-.72,size:.075,spacing:.04,uppercase:!1,glitch:.3,glow:.4,color:"#ffffff",subColor:"#ff8a65",anim:"jitter",animAmount:.35},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.35,glitch:.3,shockwave:.5,flash:.35,trails:.05,grain:.2,contrast:1.2,saturation:.9,vignette:.7,cuts:.35,zoomBlur:.4}}},{id:"pop",name:"Pop Party",tags:"pop · k-pop · dance-pop",group:"songs",swatch:["#ff4d9d","#7b2cbf","#ffd23f"],patch:{palette:{a:"#ff4d9d",b:"#7b2cbf",c:"#ffd23f",hueSpeed:0,dropHueShift:40},background:{mode:"shapes",speed:.45,scale:.45,detail:.5,brightness:1,react:.8},overlays:Z,spectrum:{style:"center-bars",bars:36,x:0,y:-.55,width:.75,height:.22,gap:.45,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.2,radius:.15,ring:.5,ringGlow:.4,shockRings:.4,wobble:.6,kickScale:.6},particles:{mode:"confetti",count:300,size:.4,speed:.5,kickBoost:.6,colorMode:"palette",dropBurst:!1},text:{...te,font:"Bungee",y:-.84,size:.048,spacing:.05,glow:.3,pulse:.4,anim:"bounce",animAmount:.6,color:"#ffffff",subColor:"#ffd23f"},fx:{...ee,bloom:.45,zoomPunch:.35,shake:.15,flash:.12,shockwave:.15,vignette:.3,saturation:1.15,dynamics:.4}}},{id:"love",name:"Love Song",tags:"love songs · ballads · r&b",group:"songs",swatch:["#ff4d6d","#7a1838","#ffb3c1"],patch:{palette:{a:"#ff4d6d",b:"#7a1838",c:"#ffb3c1",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.3,brightness:1,react:.35},overlays:{...Z,leaks:.3},spectrum:{style:"radial-wave",layers:3,radius:.16,height:.1,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.3,ringGlow:.5,shockRings:.2,wobble:.2,kickScale:.4},particles:{mode:"hearts",count:50,size:.45,speed:.4,kickBoost:.4,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:-.68,size:.062,spacing:.02,uppercase:!1,color:"#ffffff",subColor:"#ffb3c1",glow:.35,anim:"wave",animAmount:.25},fx:{...ee,bloom:.5,vignette:.5,dreamy:.2,zoomPunch:.12,dynamics:.3}}},{id:"classical",name:"Classical Gold",tags:"classical · orchestral · film score",group:"songs",swatch:["#e9c46a","#8a6a1f","#fff1c1"],patch:{palette:{a:"#e9c46a",b:"#8a6a1f",c:"#fff1c1",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.2,scale:.45,detail:.6,twist:.35,brightness:.7,react:.4},overlays:Z,spectrum:{style:"linear-wave",layers:3,bars:96,x:0,y:-.78,width:.8,height:.08,thickness:.0015,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:120,size:.3,speed:.15,kickBoost:.2,opacity:.55,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:.62,size:.058,spacing:.22,glow:.4,color:"#fff1c1",subColor:"#e9c46a"},fx:{...ee,bloom:.5,vignette:.6,grain:.05,dynamics:.3,dreamy:.15}}},{id:"sunburst",name:"Island Sunburst",tags:"reggae · afrobeats · latin",group:"songs",swatch:["#ffd23f","#1faa59","#e63946"],patch:{palette:{a:"#ffd23f",b:"#1faa59",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"sunburst",speed:.3,scale:.5,detail:.35,twist:.15,brightness:.9,react:.5},overlays:Z,spectrum:{style:"radial-bars",bars:56,radius:.16,height:.12,gap:.35,colorMode:"palette",kickScale:.5,peaks:!1,echo:.3},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.15,ring:.5,ringGlow:.4,shockRings:.3,wobble:.3,kickScale:.5},particles:{mode:"none"},text:{...te,font:"Bungee",y:-.78,size:.048,spacing:.06,glow:.35,pulse:.35,anim:"bounce",animAmount:.45},fx:{...ee,bloom:.4,zoomPunch:.3,shake:.12,flash:.08,vignette:.55,dynamics:.4}}},{id:"podcast",name:"Podcast",tags:"podcast · cover + voice ribbons",group:"voice",swatch:["#7b61ff","#00d4ff","#ff6ec7"],patch:{palette:{a:"#7b61ff",b:"#00d4ff",c:"#ff6ec7",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.75,react:.2},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.36,width:.7,height:.13,thickness:.003,layers:3,mirror:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!0,shape:"square",x:0,y:.3,radius:.18,ring:0,ringGlow:.2,shockRings:0,wobble:0,kickScale:.05,spin:0},particles:{mode:"none"},text:{...te,font:"Montserrat",y:-.72,size:.042,subSize:.7,spacing:.04,uppercase:!1,glow:.15,pulse:0},fx:{...ee,bloom:.35,zoomPunch:0,vignette:.35,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.9,thickness:.004,color:"#ffffff",glow:.4}}},{id:"voice-memo",name:"Voice Memo",tags:"interview · voice note · audiogram",group:"voice",swatch:["#ff375f","#ff9f0a","#ffffff"],patch:{palette:{a:"#ff375f",b:"#ff9f0a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.35,detail:.15,react:.2},overlays:Z,spectrum:{style:"waveform",bars:64,x:0,y:-.15,width:.85,height:.3,gap:.45,mirror:!0,colorMode:"mono",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Montserrat",y:.5,size:.048,subSize:.65,spacing:.03,uppercase:!1,glow:.1,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.3,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.78,thickness:.003,color:"#ff375f",glow:.3}}},{id:"storyteller",name:"Storyteller",tags:"audiobook · spoken word · level rings",group:"voice",swatch:["#f2cc8f","#e07a5f","#81b29a"],patch:{palette:{a:"#f2cc8f",b:"#e07a5f",c:"#81b29a",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.15,scale:.8,detail:.3,brightness:.7,react:.15},overlays:Z,spectrum:{style:"rings",radius:.17,height:.09,thickness:0,gap:.35,layers:4,colorMode:"palette",kickScale:0,echo:0,release:.2},center:{enabled:!0,shape:"circle",x:0,y:.12,radius:.15,ring:0,ringGlow:0,shockRings:0,wobble:0,kickScale:0,spin:0},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:-.66,size:.052,spacing:.02,uppercase:!1,glow:.2,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.45,dynamics:0,buildBoost:0,grain:.04},progress:{enabled:!0,y:-.9,thickness:.003,color:"#f2cc8f",glow:.3}}},{id:"bass-circle",name:"Bass Circle",tags:"popular · circle on cover art",group:"popular",swatch:["#ffffff","#40c4ff","#ff4081"],patch:{palette:{a:"#ffffff",b:"#40c4ff",c:"#ff4081",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"radial-wave",layers:5,radius:.16,height:.12,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.8,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.35,ringGlow:.4,shockRings:.25,wobble:.1,kickScale:.7},particles:{mode:"dust",count:220,size:.35,speed:.4,kickBoost:.9,opacity:.7,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.74,size:.06,spacing:.08,pulse:.3},fx:{...ee,bloom:.5,shake:.55,zoomPunch:.35,chromatic:.12,flash:.08,zoomBlur:.15,vignette:.5,grain:.05,dynamics:.5}}},{id:"label-bars",name:"Label Bars",tags:"popular · smooth white bars",group:"popular",swatch:["#ffffff","#90a4ae","#ffffff"],patch:{palette:{a:"#ffffff",b:"#cfd8dc",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.5,imageDim:.55,imageKickZoom:.25,imageDrift:.25,brightness:.85,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:63,x:0,y:-.05,width:.8,height:.3,thickness:.002,gap:.3,mirror:!1,peaks:!1,smooth:.75,colorMode:"mono",kickScale:.1,echo:0,release:.2},center:{enabled:!1},particles:{mode:"dust",count:140,size:.3,speed:.3,kickBoost:.4,opacity:.55,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.32,size:.07,spacing:.04},fx:{...ee,bloom:.25,shake:.12}}},{id:"scifi-hud",name:"Sci-Fi HUD",tags:"popular · HUD circle",group:"popular",swatch:["#00e5ff","#1de9b6","#ff9100"],patch:{palette:{a:"#00e5ff",b:"#1de9b6",c:"#ff9100",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.3,scale:.5,detail:.3,brightness:.35,react:.4},overlays:Z,spectrum:{style:"hud",bars:96,radius:.15,height:.13,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.02,radius:.12,ring:.2,ringGlow:.3,shockRings:0,wobble:0,kickScale:.3},particles:{mode:"dust",count:120,size:.25,speed:.3,kickBoost:.4,opacity:.5,dropBurst:!1},text:{...te,font:"Orbitron",y:-.8,size:.045,spacing:.22,glow:.45,anim:"flicker",animAmount:.25},fx:{...ee,bloom:.6,chromatic:.12,scanlines:.2,glitch:.06,shake:.1,grain:.05,vignette:.55}}},{id:"liquid-orb",name:"Liquid Orb",tags:"popular · organic blob",group:"popular",swatch:["#b388ff","#ff4081","#18ffff"],patch:{palette:{a:"#b388ff",b:"#ff4081",c:"#18ffff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.7,detail:.3,brightness:.55,react:.3},overlays:Z,spectrum:{style:"blob",radius:.16,height:.1,layers:3,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!1,x:0,y:.06},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.78,size:.055,spacing:.1},fx:{...ee,bloom:.5,zoomPunch:.1,vignette:.45}}},{id:"particle-sphere",name:"Particle Sphere",tags:"popular · 3D sphere",group:"popular",swatch:["#00e5ff","#2979ff","#e040fb"],patch:{palette:{a:"#00e5ff",b:"#2979ff",c:"#e040fb",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.5,detail:.2,react:.4},overlays:Z,spectrum:{style:"none",radius:.15},center:{enabled:!1,x:0,y:.05},particles:{mode:"sphere",count:1800,size:.4,speed:.4,kickBoost:.6,opacity:.9,colorMode:"palette",dropBurst:!0},text:{...te,font:"Michroma",y:-.82,size:.04,spacing:.22},fx:{...ee,bloom:.6,trails:0,zoomPunch:.15,vignette:.5}}},{id:"retro-vhs",name:"Retro VHS",tags:"popular · lo-fi tape",group:"popular",swatch:["#ff8a65","#ffd180","#80deea"],patch:{palette:{a:"#ff8a65",b:"#ffd180",c:"#80deea",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.4,brightness:.8,react:.3},overlays:Z,spectrum:{style:"linear-bars",bars:48,x:0,y:-.8,width:.6,height:.14,gap:.4,mirror:!0,peaks:!1,smooth:.4,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!0,shape:"square",x:0,y:.18,radius:.17,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.15},particles:{mode:"dust",count:80,size:.3,speed:.2,kickBoost:.2,opacity:.4,dropBurst:!1},text:{...te,font:"Teko",y:-.42,size:.06,spacing:.06},fx:{...ee,vhs:.65,bloom:.35,grain:.1,vignette:.6,saturation:.9,contrast:1.05}}},{id:"feedback-trip",name:"Feedback Trip",tags:"popular · psychedelic",group:"popular",swatch:["#ff00aa","#00e5ff","#ffea00"],patch:{palette:{a:"#ff00aa",b:"#00e5ff",c:"#ffea00",hueSpeed:12,dropHueShift:60},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"circle-scope",radius:.12,height:.12,thickness:.004,colorMode:"rainbow",kickScale:.5,echo:0},center:{enabled:!1,x:0,y:0},particles:{mode:"none"},text:{...te,font:"Monoton",y:-.8,size:.05,spacing:.1,anim:"wave",animAmount:.4},fx:{...ee,trails:.95,trailZoom:.7,trailSpin:.35,bloom:.55,zoomPunch:.15,saturation:1.25,vignette:.5}}},{id:"clean-bars",name:"Clean Bars",tags:"simple · cover art + bars",group:"simple",swatch:["#4fc3f7","#ffffff","#b388ff"],patch:{palette:{a:"#4fc3f7",b:"#e3f2fd",c:"#b388ff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.6,detail:.3,brightness:.9,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:64,x:0,y:-.8,width:.78,height:.19,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!0,shape:"square",x:0,y:.22,radius:.15,ring:.12,ringGlow:.2,shockRings:0,wobble:0,kickScale:.2,spin:0},particles:{mode:"dust",count:90,size:.3,speed:.25,kickBoost:.2,opacity:.45,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.34,size:.05,spacing:.08},fx:ee}},{id:"audiogram",name:"Audiogram",tags:"simple · centre bars",group:"simple",swatch:["#18ffff","#2979ff","#d500f9"],patch:{palette:{a:"#18ffff",b:"#2979ff",c:"#d500f9",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.2,brightness:.85,react:.35},overlays:Z,spectrum:{style:"center-bars",bars:56,x:0,y:-.12,width:.8,height:.32,gap:.45,mirror:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:.56,size:.07,spacing:.06},fx:ee}},{id:"led",name:"Hi-Fi LED",tags:"simple · LED equalizer",group:"simple",swatch:["#00e676","#ffea00","#ff1744"],patch:{palette:{a:"#00e676",b:"#ffea00",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.45,detail:.2,react:.3},overlays:Z,spectrum:{style:"blocks",bars:28,x:0,y:-.62,width:.74,height:.3,gap:.22,mirror:!1,peaks:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.62,size:.045,spacing:.18},fx:{...ee,bloom:.4}}},{id:"dot-matrix",name:"Dot Matrix",tags:"simple · dots",group:"simple",swatch:["#ff6e40","#ff4081","#ffd740"],patch:{palette:{a:"#ff6e40",b:"#ff4081",c:"#ffd740",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.8,detail:.25,brightness:.75,react:.35},overlays:Z,spectrum:{style:"dots",bars:40,x:0,y:-.05,width:.8,height:.42,gap:.3,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Anton",y:.72,size:.055,spacing:.08},fx:ee}},{id:"thin-line",name:"Thin Line",tags:"simple · line spectrum",group:"simple",swatch:["#ffffff","#64ffda","#82b1ff"],patch:{palette:{a:"#64ffda",b:"#ffffff",c:"#82b1ff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.55,detail:.2,react:.3},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.4,width:.86,height:.3,thickness:.003,mirror:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.5,size:.04,spacing:.2},fx:{...ee,bloom:.45}}},{id:"spectrogram",name:"Spectrogram",tags:"simple · frequencies over time",group:"simple",swatch:["#ff7b00","#5a189a","#ffe66d"],patch:{palette:{a:"#ff7b00",b:"#5a189a",c:"#ffe66d",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.1,react:.2},overlays:Z,spectrum:{style:"spectrogram",bars:96,x:0,y:-.55,width:.9,height:.3,mirror:!1,colorMode:"palette",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.72,size:.04,spacing:.2},fx:{...ee,bloom:.3}}},{id:"arc-bars",name:"Arc",tags:"simple · half-circle bars",group:"simple",swatch:["#80ffdb","#5390d9","#7400b8"],patch:{palette:{a:"#80ffdb",b:"#5390d9",c:"#7400b8",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.8,react:.3},overlays:Z,spectrum:{style:"arc",bars:40,radius:.24,height:.16,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1,x:0,y:-.35},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.26,size:.06,spacing:.06},fx:ee}}];function qr(e,t){const n=bc(Io(),t.patch);return n.name=e.name,n.meta={...e.meta},n.sync={...e.sync},n.export={...e.export},n.background.imageId=e.background.imageId,n.center.imageId=e.center.imageId,n.watermark={...e.watermark},n.lyrics={...e.lyrics,cues:e.lyrics.cues},n.text.intro=e.text.intro,n}const Ng=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffe2a0","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#f72585","#7209b7","#4cc9f0"],["#00ff9c","#00b8ff","#d600ff"],["#ff7b00","#ff0054","#ffffff"]];function Dg(e){const t=a=>a[Math.floor(Math.random()*a.length)],n=qr(e,t(ys)),o=t(Ng);n.palette.a=o[0],n.palette.b=o[1],n.palette.c=o[2];const r=(a,s=.25)=>Math.min(1,Math.max(0,a+(Math.random()-.5)*s));return n.background.speed=r(n.background.speed),n.background.scale=r(n.background.scale),n.background.detail=r(n.background.detail,.5),n.background.twist=r(n.background.twist,.5),n.fx.shake=r(n.fx.shake,.2),n}function Wu(e){const t=/(\d+):(\d+):(\d+)[,.](\d+)/.exec(e);return t?+t[1]*3600+ +t[2]*60+ +t[3]+ +t[4].padEnd(3,"0").slice(0,3)/1e3:NaN}function _g(e){const t=[];for(const n of e.replace(/\r/g,"").split(/\n\s*\n/)){const o=n.split(`
`).filter(d=>d.trim()!==""),r=o.findIndex(d=>d.includes("-->"));if(r<0)continue;const[a,s]=o[r].split("-->"),l=Wu(a),u=Wu(s),f=o.slice(r+1).join(`
`).replace(/<[^>]+>/g,"").trim();Number.isFinite(l)&&Number.isFinite(u)&&f&&t.push({start:l,end:u,text:f})}return t.sort((n,o)=>n.start-o.start)}function Fg(e){const t=[];let n=0;for(const r of e.replace(/\r/g,"").split(`
`)){const a=/^\[offset:\s*([+-]?\d+)\]/i.exec(r);a&&(n=+a[1]/1e3);const s=[...r.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];if(!s.length)continue;const l=r.replace(/\[[^\]]*\]/g,"").replace(/<\d+:\d+(?:\.\d+)?>/g,"").trim();for(const u of s)t.push({t:+u[1]*60+ +u[2],text:l})}t.sort((r,a)=>r.t-a.t);const o=[];for(let r=0;r<t.length;r++){if(!t[r].text)continue;const a=t[r+1]?.t??t[r].t+4,s=Math.max(0,t[r].t-n);o.push({start:s,end:Math.min(a-n,s+8),text:t[r].text})}return o}function Ig(e,t){return/\.lrc$/i.test(e)||/^\s*\[\d+:\d+/m.test(t)&&!t.includes("-->")?Fg(t):_g(t)}function Hg(e,t){for(const n of e){if(t>=n.start&&t<n.end)return n;if(n.start>t)break}return null}class Hd{constructor(t,n=!1,o=!0){this.trackHistory=n,this.deep=o,this.state=t}state;listeners=new Set;undoStack=[];redoStack=[];lastCommit=0;pendingBase=null;get=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>this.listeners.delete(t));emit(){this.listeners.forEach(t=>t())}remember(t){if(!this.trackHistory)return;const n=Date.now();(!this.pendingBase||n-this.lastCommit>600)&&(this.undoStack.push(t),this.undoStack.length>100&&this.undoStack.shift(),this.redoStack=[]),this.pendingBase=t,this.lastCommit=n}set(t,n=!0){t!==this.state&&(n&&this.remember(this.state),this.state=t,this.emit())}update(t,n=!0){const o=this.deep?structuredClone(this.state):{...this.state};t(o),this.set(o,n)}undo(){const t=this.undoStack.pop();t&&(this.redoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}redo(){const t=this.redoStack.pop();t&&(this.undoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}}const Q=new Hd(Io(),!0);function re(e){return q.useSyncExternalStore(Q.subscribe,()=>e(Q.get()))}function ge(e,t){return q.useSyncExternalStore(e.subscribe,()=>t(e.get()))}function qe(e,t){Q.update(n=>{const o=e.split(".");let r=n;for(let a=0;a<o.length-1;a++)r=r[o[a]];r[o[o.length-1]]=t})}function Od(e,t){let n=e;for(const o of t.split("."))n=n?.[o];return n}const Og=""+new URL("demo-0Jm8UynK.mp3",import.meta.url).href,K=new Hd({track:null,stage:"idle",progress:0,message:"",env:null,interp:null,playing:!1,exporting:!1,tab:"look",toast:null},!1,!1),ne=new bg;let Ud=null,_r=null,pi=[],nr=0;ne.onEnded=()=>K.update(e=>void(e.playing=!1),!1);function Ku(){return Ud}function Sc(){return pi}function Ug(){return _r}function Pe(e,t="info"){K.update(n=>void(n.toast={text:e,kind:t,id:Date.now()}),!1)}function qd(e,t){return zd(yc(e,Vd(t)),t.sync.addedDrops??[],t.sync.removedDrops??[])}function $d(e){return JSON.stringify([Vd(e),e.sync.addedDrops,e.sync.removedDrops])}function Vd(e){return{...vs,sensitivity:e.sync.sensitivity,bpmOverride:e.sync.bpmOverride,beatOffsetMs:e.sync.beatOffsetMs}}function Po(e){return{...Jn,kickDecay:e.sync.kickDecay,spectrumRelease:e.spectrum.release,spectrum:{bars:Math.max(8,Math.min(256,Math.round(e.spectrum.bars))),minHz:e.spectrum.minHz,maxHz:e.spectrum.maxHz,gainDb:e.spectrum.gainDb,rangeDb:Math.max(10,e.spectrum.rangeDb),tiltDb:e.spectrum.tiltDb}}}function qg(e){const t=e.replace(/\.[a-z0-9]{2,5}$/i,"").replace(/_/g," ").replace(/^\s*\d{1,3}\s*[.)\-–]\s*/,"").trim(),n=/^(.+?)\s+[-–—]\s+(.+)$/.exec(t);return n?{artist:n[1].trim(),title:n[2].trim()}:t?{artist:"",title:t}:null}async function $r(e,t,n={}){const o=++nr;e.size>250*1024*1024&&Pe("Very large file: long DJ mixes can run out of browser memory. Tracks under ~20 minutes work best."),ne.pause(),K.update(r=>{r.stage="decoding",r.progress=0,r.message=`Decoding ${t}…`,r.playing=!1},!1);try{const r=await vg(e);if(o!==nr)return;K.update(l=>{l.stage="analyzing",l.message="Analysing kicks, tempo and drops…"},!1);const a=await yg(r,l=>{o===nr&&K.update(u=>void(u.progress=l),!1)});if(o!==nr)return;Ud=r,pi=Array.from({length:r.numberOfChannels},(l,u)=>r.getChannelData(u)),_r=new xs({channels:pi,sampleRate:r.sampleRate,duration:r.duration});const s=qd(a,Q.get());if(_r.setAnalysis(a,s),ne.load(r),mi=$d(Q.get()),K.update(l=>{l.track={name:t,duration:r.duration,sampleRate:r.sampleRate,channels:r.numberOfChannels,isDemo:!!n.isDemo},l.stage="ready",l.progress=1,l.message="",l.env=a,l.interp=s},!1),n.autoMeta){const l=qg(t);l&&Q.update(u=>{l.artist&&(u.meta.artist=l.artist),u.meta.title=l.title,u.export.rangeStart=null,u.export.rangeEnd=null,u.sync.addedDrops=[],u.sync.removedDrops=[],u.lyrics.cues=[]})}n.persist&&e.size<80*1024*1024&&Fd("kv","lastAudio",{blob:e,name:t}).catch(()=>{})}catch(r){if(console.error(r),o!==nr)return;K.update(a=>{a.stage="error",a.message=`Could not load "${t}": ${r instanceof Error?r.message:String(r)}`},!1),Pe(`Could not decode ${t}. Try MP3, WAV, FLAC, OGG or M4A.`,"error")}}async function Wd(){const t=await(await fetch(Og)).blob();await $r(t,"Canvasbeats demo (150 BPM)",{isDemo:!0})}let mi="";Q.subscribe(()=>{const e=K.get();if(!e.env)return;const t=$d(Q.get());if(t===mi)return;mi=t;const n=qd(e.env,Q.get());_r?.setAnalysis(e.env,n),K.update(o=>void(o.interp=n),!1)});async function Mc(){ne.hasAudio&&(ne.playing?(ne.pause(),K.update(e=>void(e.playing=!1),!1)):(await ne.play(),K.update(e=>void(e.playing=!0),!1)))}function kn(e){ne.seek(e),_r?.reset()}const Kd="canvasbeats.project.v2";let Gu,Xu=!1,Yu=!1;function $g(){Xu||(Xu=!0,Q.subscribe(()=>{window.clearTimeout(Gu),Gu=window.setTimeout(()=>{try{localStorage.setItem(Kd,JSON.stringify(Q.get()))}catch{}},400)}))}async function Vg(){if(Yu)return;Yu=!0;let e=null;try{const n=localStorage.getItem(Kd);n&&(e=Id(JSON.parse(n)))}catch{e=null}e?(await Ae.restore([e.background.imageId,e.center.imageId,e.watermark.imageId,e.text.font.startsWith("Custom ")?e.text.font.slice(7):null]),Q.set(e,!1)):Q.set(qr(Io(),ys[0]),!1);const t=await _d("kv","lastAudio").catch(()=>{});t?.blob?await $r(t.blob,t.name,{persist:!1}):await Wd()}async function Gd(e){const t=Ig(e.name,await e.text());if(!t.length){Pe(`No timed lines found in ${e.name}.`,"error");return}qe("lyrics.cues",t),Pe(`Loaded ${t.length} lyric lines.`)}function Wg(e){const t=K.get();if(!t.interp)return;const n=t.interp,o=60/n.bpm*4,r=Array.from(n.drops).find(a=>Math.abs(a-e)<o*.5);Q.update(a=>{const s=a.sync.addedDrops??[],l=a.sync.removedDrops??[];if(r!==void 0){const u=s.findIndex(f=>Math.abs(f-r)<o*.5);u>=0?s.splice(u,1):l.push(r)}else{let u=e,f=1/0;for(let h=n.downbeat;h<n.beats.length;h+=4){const m=Math.abs(n.beats[h]-e);m<f&&(f=m,u=n.beats[h])}const d=l.findIndex(h=>Math.abs(h-u)<o*.5);d>=0?l.splice(d,1):s.push(u)}a.sync.addedDrops=s,a.sync.removedDrops=l})}function Kg(){return typeof window<"u"&&"VideoEncoder"in window&&"VideoFrame"in window}const Gg={standard:.1,high:.16,max:.25};function Xd(e){const t=e.width*e.height*e.fps*Gg[e.quality];return Math.round(Math.min(12e7,Math.max(4e6,t)))}function Xg(e,t,n){const o=n==="mp4"?32e4:256e3;return(Xd(e)+o)*t/8}function Yd(){const e=window.claude;return e&&typeof e.use=="function"?e:null}function Qd(){return Yd()!==null}function Yg(){try{return window.self!==window.top}catch{return!0}}let al=null;function Zd(){const e=Yd();return e?(al||(al=e.use("downloads").catch(()=>null)),al):Promise.resolve(null)}async function gi(e,t){if(Qd()){const r=await Zd();if(!r)return{ok:!1,declined:!1,message:"Saving files is not available in this view. Open the artifact in a browser on a computer to save it."};try{return await r.save({filename:t,data:e}),{ok:!0}}catch(a){const s=a?.code??"unavailable";return s==="declined"?{ok:!1,declined:!0,message:"Save cancelled."}:s==="rate_limited"?{ok:!1,declined:!1,message:"Another save is still waiting for confirmation. Try again in a moment."}:s==="host_unavailable"?{ok:!1,declined:!1,message:"This app cannot save files. Open the artifact in a browser or on a computer to save it."}:s==="too_large"?{ok:!1,declined:!1,message:"The file is too large to save here. Try a shorter range or a lower resolution."}:{ok:!1,declined:!1,message:`The file could not be saved (${s}).`}}}const n=URL.createObjectURL(e),o=document.createElement("a");return o.href=n,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4),{ok:!0}}function Jd(e){return(e||"canvasbeats").replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g," ").trim().slice(0,120)||"canvasbeats"}function Qg(e){const t=[e.background.imageId,e.center.imageId,e.watermark.imageId];return e.text.font.startsWith("Custom ")&&t.push(e.text.font.slice(7)),t}async function Zg(e){const t={app:"canvasbeats",format:2,project:e,assets:await Ae.embed(Qg(e))};return JSON.stringify(t)}async function Jg(e){const t=JSON.parse(e);return t&&t.app==="canvasbeats"&&t.format===2?(await Ae.loadEmbedded(t.assets??[]),Id(t.project)):ev(t)}async function ev(e){const t=Io(),n=e?.text;n?.textInput&&(t.meta.artist=String(n.textInput)),t.meta.title="",typeof n?.fontColor=="string"&&(t.text.color=n.fontColor);const o=e?.background;if(typeof o?.backgroundImage=="string"&&o.backgroundImage.startsWith("data:")){const a=await(await fetch(o.backgroundImage)).blob();t.background.imageId=await Ae.add(a,"background"),t.background.mode="image"}typeof o?.backgroundColor=="string"&&/^#[0-9a-f]{6}$/i.test(o.backgroundColor)&&(t.palette.b=o.backgroundColor);const r=e?.simpleBars;return typeof r?.barColor=="string"&&/^#[0-9a-f]{6}$/i.test(r.barColor)&&(t.palette.a=r.barColor),t}const eh=["image","stage","tunnel","warp","lasers","hex","grid","nebula","plasma","kaleido","matrix","sunburst","city","aurora","stars","ocean","clouds","rain","bokeh","silk","shapes","gradient","void"],tv=["radial-bars","radial-wave","hud","blob","petals","arc","rings","linear-bars","center-bars","blocks","dots","line","linear-wave","ribbons","waveform","ridges","spectrogram","terrain","oscilloscope","circle-scope","none"],nv=["none","warp","embers","dust","sparks","orbit","confetti","sphere","snow","rain","bubbles","fireflies","petals","hearts","notes"],_n={"720p":{w:1280,h:720,label:"720p HD (16:9)"},"1080p":{w:1920,h:1080,label:"1080p Full HD (16:9)"},"1440p":{w:2560,h:1440,label:"1440p QHD (16:9)"},"2160p":{w:3840,h:2160,label:"4K UHD (16:9)"},short:{w:1080,h:1920,label:"Shorts / TikTok / Reels (9:16)"},square:{w:1080,h:1080,label:"Square (1:1)"},portrait:{w:1080,h:1350,label:"Instagram portrait (4:5)"}};function sl(e){let t=(e||"#000000").replace("#","").trim();t.length===3&&(t=t.split("").map(o=>o+o).join(""));const n=parseInt(t.slice(0,6),16);return Number.isNaN(n)?[0,0,0]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function ll([e,t,n]){const o=r=>Math.round(Math.max(0,Math.min(1,r))*255).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function ov([e,t,n],o){if(!o)return[e,t,n];const r=Math.max(e,t,n),a=Math.min(e,t,n),s=r,l=r-a,u=r===0?0:l/r;let f=0;l!==0&&(r===e?f=((t-n)/l+(t<n?6:0))/6:r===t?f=((n-e)/l+2)/6:f=((e-t)/l+4)/6),f=((f+o/360)%1+1)%1;const d=Math.floor(f*6),h=f*6-d,m=s*(1-u),x=s*(1-h*u),y=s*(1-(1-h)*u);switch(d%6){case 0:return[s,y,m];case 1:return[x,s,m];case 2:return[m,s,y];case 3:return[m,x,s];case 4:return[y,m,s];default:return[s,m,x]}}function il(e,t=0){const n=Math.floor(e),o=e-n,r=s=>{const l=Math.sin((s+t*101.3)*127.1)*43758.5453;return(l-Math.floor(l))*2-1},a=o*o*(3-2*o);return r(n)*(1-a)+r(n+1)*a}function Qt(e){const t=Math.sin(e*91.345+47.853)*43758.5453;return t-Math.floor(t)}const Qu=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}`;class Zu{constructor(t,n,o,r="program"){this.gl=t;const a=Ju(t,t.VERTEX_SHADER,n,r),s=Ju(t,t.FRAGMENT_SHADER,o,r),l=t.createProgram();if(t.attachShader(l,a),t.attachShader(l,s),t.linkProgram(l),t.deleteShader(a),t.deleteShader(s),!t.getProgramParameter(l,t.LINK_STATUS)){const u=t.getProgramInfoLog(l);throw t.deleteProgram(l),new Error(`[${r}] link failed: ${u}`)}this.program=l}program;locations=new Map;textureUnit=0;use(){return this.gl.useProgram(this.program),this.textureUnit=0,this}loc(t){let n=this.locations.get(t);return n===void 0&&(n=this.gl.getUniformLocation(this.program,t),this.locations.set(t,n)),n}f(t,n){const o=this.loc(t);return o&&this.gl.uniform1f(o,n),this}i(t,n){const o=this.loc(t);return o&&this.gl.uniform1i(o,n),this}v2(t,n,o){const r=this.loc(t);return r&&this.gl.uniform2f(r,n,o),this}v3(t,n){const o=this.loc(t);return o&&this.gl.uniform3f(o,n[0],n[1],n[2]),this}v4(t,n,o,r,a){const s=this.loc(t);return s&&this.gl.uniform4f(s,n,o,r,a),this}v4arr(t,n){const o=this.loc(t);return o&&this.gl.uniform4fv(o,n),this}tex(t,n){const o=this.loc(t);if(!o)return this;const r=this.textureUnit++;return this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,n),this.gl.uniform1i(o,r),this}dispose(){this.gl.deleteProgram(this.program)}}function Ju(e,t,n,o){const r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(r)??"",s=n.split(`
`),l=/ERROR: \d+:(\d+)/.exec(a),u=l?parseInt(l[1],10):-1,f=u>0?s.slice(Math.max(0,u-3),u+2).join(`
`):"";throw e.deleteShader(r),new Error(`[${o}] ${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${a}
${f}`)}return r}class Zt{constructor(t,n,o,r){this.gl=t,this.fmt=n,this.texture=t.createTexture(),this.fbo=t.createFramebuffer(),this.resize(o,r)}texture;fbo;width=0;height=0;resize(t,n){if(t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n)),t===this.width&&n===this.height)return;const o=this.gl;this.width=t,this.height=n,o.bindTexture(o.TEXTURE_2D,this.texture),o.texImage2D(o.TEXTURE_2D,0,this.fmt.internal,t,n,0,this.fmt.format,this.fmt.type,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,this.fbo),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,this.texture,0),o.bindFramebuffer(o.FRAMEBUFFER,null)}bind(){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height)}dispose(){this.gl.deleteTexture(this.texture),this.gl.deleteFramebuffer(this.fbo)}}function rv(e){return e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")?{internal:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function av(e){const t=e.createVertexArray();e.bindVertexArray(t);const n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}function Zn(e,t,n,o=e.LINEAR){const r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.R16F,t,n,0,e.RED,e.FLOAT,new Float32Array(t*n)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),r}const Te=4e3,lr=8,e0=0,t0=1;class sv{data=new Float32Array(Te*lr);count=0;x=new Float32Array(Te);y=new Float32Array(Te);vx=new Float32Array(Te);vy=new Float32Array(Te);life=new Float32Array(Te);maxLife=new Float32Array(Te);size=new Float32Array(Te);seed=new Float32Array(Te);colT=new Float32Array(Te);rot=new Float32Array(Te);spinV=new Float32Array(Te);kind=new Uint8Array(Te);aux=new Float32Array(Te);alive=0;rng=Uu(1);mode="none";spawnAcc=0;time=0;sphereRot=0;prefilled=!1;reset(t=1){this.rng=Uu(t),this.alive=0,this.spawnAcc=0,this.time=0,this.sphereRot=0,this.prefilled=!1,this.count=0}spawn(t=e0){if(this.alive>=Te)return-1;const n=this.alive++;return this.seed[n]=this.rng(),this.colT[n]=this.rng(),this.life[n]=0,this.kind[n]=t,this.rot[n]=0,this.spinV[n]=0,this.aux[n]=0,n}kill(t){const n=--this.alive;t!==n&&(this.x[t]=this.x[n],this.y[t]=this.y[n],this.vx[t]=this.vx[n],this.vy[t]=this.vy[n],this.life[t]=this.life[n],this.maxLife[t]=this.maxLife[n],this.size[t]=this.size[n],this.seed[t]=this.seed[n],this.colT[t]=this.colT[n],this.rot[t]=this.rot[n],this.spinV[t]=this.spinV[n],this.kind[t]=this.kind[n],this.aux[t]=this.aux[n])}prefill(t){return this.prefilled?0:(this.prefilled=!0,Math.round(t*.45))}modeCount(){let t=0;for(let n=0;n<this.alive;n++)this.kind[n]===e0&&t++;return t}spark(t,n,o,r,a){const s=this.spawn(t0);if(s<0)return;const l=this.rng,u=l()*Math.PI*2;this.x[s]=t+Math.cos(u)*o,this.y[s]=n+Math.sin(u)*o;const f=r*(.35+l()*.9);this.vx[s]=Math.cos(u)*f,this.vy[s]=Math.sin(u)*f,this.size[s]=.0012+l()*.0022,this.maxLife[s]=a*(.6+l()*.8)}confetti(t,n,o,r){const a=this.spawn();if(a<0)return;const s=this.rng;this.x[a]=t,this.y[a]=n,this.vx[a]=o,this.vy[a]=r,this.size[a]=.0065+s()*.006,this.maxLife[a]=5+s()*4,this.rot[a]=s()*Math.PI*2,this.spinV[a]=(s()-.5)*14}sphere(t,n,o,r,a,s,l,u,f,d){this.sphereRot+=a*(.12+.5*o.speed)*(1+f*2.5);const h=this.sphereRot,m=.45+.2*Math.sin(this.time*.17),x=Math.cos(h),y=Math.sin(h),M=Math.cos(m),S=Math.sin(m),v=r.spectrum,c=v.length,p=u*1.6*(1+.1*f),g=Math.PI*(3-Math.sqrt(5)),w=3.2;for(let k=0;k<n;k++){const C=1-2*(k+.5)/n,b=Math.sqrt(Math.max(0,1-C*C)),A=k*g,T=Math.abs(C),z=c?v[Math.min(c-1,Math.floor(T*(c-1)))]:0,j=1+.55*Math.pow(z,1.4)+.03*Math.sin(A*3+this.time*2),D=Math.cos(A)*b*j,V=C*j,W=Math.sin(A)*b*j,G=D*x+W*y,_=-D*y+W*x,B=V*M-_*S,L=V*S+_*M,O=w/(w+L),X=Math.min(1,Math.max(.08,.5-L*.35)),$=k*8;t[$]=s+G*p*O,t[$+1]=l+B*p*O,t[$+2]=(.0016+.0035*z)*d*O,t[$+3]=o.opacity*X*(.55+.45*z+.3*f),t[$+4]=1,t[$+5]=0,t[$+6]=0,t[$+7]=T}return n}update(t,n,o,r,a,s,l,u,f){if(n.mode!==this.mode&&(this.reset(),this.mode=n.mode),n.mode==="none"){this.count=0;return}t=Math.min(Math.max(t,0),.1),this.time+=t;const d=this.rng,h=Math.min(Te-400,Math.max(0,Math.round(n.count))),m=.25+1.5*n.speed,x=o.kick*n.kickBoost*f,y=.4+1.6*n.size;if(n.mode==="warp"||n.mode==="dust"||n.mode==="orbit"||n.mode==="snow"||n.mode==="rain"||n.mode==="fireflies"){const c=this.modeCount();let p=Math.min(h-c,Math.ceil(h*t*3)+2);for(;p-- >0;){const g=this.spawn();if(g<0)break;if(n.mode==="warp"){const w=d()*Math.PI*2,k=.01+d()*.12;this.x[g]=s+Math.cos(w)*k,this.y[g]=l+Math.sin(w)*k;const C=.04+d()*.08;this.vx[g]=Math.cos(w)*C,this.vy[g]=Math.sin(w)*C,this.size[g]=.0012+d()*.0025,this.maxLife[g]=1e9}else if(n.mode==="dust"){this.x[g]=(d()*2-1)*r,this.y[g]=(d()*2-1)*a;const w=d()*Math.PI*2,k=.004+d()*.012;this.vx[g]=Math.cos(w)*k,this.vy[g]=Math.sin(w)*k,this.size[g]=.002+Math.pow(d(),3)*.012,this.maxLife[g]=5+d()*8}else if(n.mode==="snow"){const w=d();this.aux[g]=w,this.x[g]=(d()*2-1)*r*1.1,this.y[g]=(d()*2-1)*a*1.1,this.vx[g]=(d()-.5)*.01,this.vy[g]=-(.025+.06*w),this.size[g]=.0016+w*w*.0045+d()*8e-4,this.rot[g]=d()*Math.PI*2,this.spinV[g]=(d()-.5)*.8,this.maxLife[g]=1e9}else if(n.mode==="rain"){const w=d();this.aux[g]=w,this.x[g]=(d()*2-1)*r*1.2,this.y[g]=(d()*2-1)*a*1.1,this.vy[g]=-(.9+.9*w),this.vx[g]=this.vy[g]*.12,this.size[g]=7e-4+9e-4*w,this.maxLife[g]=1e9}else n.mode==="fireflies"?(this.aux[g]=d(),this.x[g]=(d()*2-1)*r,this.y[g]=(d()*2-1)*a,this.size[g]=.0016+d()*.002,this.maxLife[g]=1e9):(this.vx[g]=u*(1.12+Math.pow(d(),1.5)*1.9),this.vy[g]=d()*Math.PI*2,this.spinV[g]=(.25+d()*.6)*(1.25-(this.vx[g]/u-1.12)*.3),this.size[g]=.0012+d()*.0026,this.maxLife[g]=1e9)}}else if(n.mode==="embers")for(this.spawnAcc+=h/4.5*t*(1+x*1.5);this.spawnAcc>=1;){this.spawnAcc-=1;const c=this.spawn();if(c<0)break;this.x[c]=(d()*2-1)*r*1.05,this.y[c]=-a-.02-d()*.05,this.vx[c]=(d()-.5)*.03,this.vy[c]=.05+d()*.12,this.size[c]=.0015+d()*.0035,this.maxLife[c]=3+d()*4}else if(n.mode==="sparks"){this.spawnAcc+=h*.15*t;let c=o.kickHit>0?Math.round(h*.22*o.kickHit*(.4+.6*n.kickBoost)*f):0;for(o.dropHit>0&&(c+=Math.round(h*.6));this.spawnAcc>=1||c>0;){c>0?c--:this.spawnAcc-=1;const p=this.spawn();if(p<0)break;const g=d()*Math.PI*2;this.x[p]=s+Math.cos(g)*u,this.y[p]=l+Math.sin(g)*u;const w=.15+d()*.55;this.vx[p]=Math.cos(g)*w,this.vy[p]=Math.sin(g)*w,this.size[p]=.0012+d()*.002,this.maxLife[p]=.5+d()*.9}}else if(n.mode==="bubbles"){this.spawnAcc+=h/7*t*(1+x);let c=this.prefill(h);for(;this.spawnAcc>=1||c>0;){const p=c>0;p?c--:this.spawnAcc-=1;const g=this.spawn();if(g<0)break;const w=d();this.aux[g]=w,this.x[g]=(d()*2-1)*r,this.y[g]=p?(d()*2-1)*a:-a-.03,this.vx[g]=0,this.vy[g]=.03+.06*w+d()*.02,this.size[g]=.004+w*w*.011,this.maxLife[g]=5+d()*9,p&&(this.life[g]=d()*this.maxLife[g]*.6)}}else if(n.mode==="petals"){this.spawnAcc+=h/9*t;let c=this.prefill(h);for(;this.spawnAcc>=1||c>0;){const p=c>0;p?c--:this.spawnAcc-=1;const g=this.spawn();if(g<0)break;this.x[g]=p?(d()*2-1)*r*1.1:(d()*2.4-1.4)*r,this.y[g]=p?(d()*2-1)*a:a+.04,this.vx[g]=.03+d()*.05,this.vy[g]=-.03-d()*.04,this.size[g]=.005+d()*.005,this.maxLife[g]=16,this.rot[g]=d()*Math.PI*2,this.spinV[g]=(d()-.5)*2.5}}else if(n.mode==="hearts"){this.spawnAcc+=h/8*t*(1+x*.5);let c=this.prefill(h);for(;this.spawnAcc>=1||c>0;){const p=c>0;p?c--:this.spawnAcc-=1;const g=this.spawn();if(g<0)break;this.x[g]=(d()*2-1)*r*.95,this.y[g]=p?(d()*2-1)*a:-a-.03,this.vy[g]=.04+d()*.05,this.size[g]=.006+d()*.008,this.maxLife[g]=8+d()*6,p&&(this.life[g]=d()*this.maxLife[g]*.6)}}else if(n.mode==="notes"){this.spawnAcc+=h*.06*t;let c=o.kickHit>0?Math.round(h*.04*o.kickHit*(.4+.6*n.kickBoost)*f):0;for(;this.spawnAcc>=1||c>0;){c>0?c--:this.spawnAcc-=1;const p=this.spawn();if(p<0)break;const g=d()*Math.PI*2;this.x[p]=s+Math.cos(g)*u*1.05,this.y[p]=l+Math.sin(g)*u*1.05;const w=.05+d()*.08;this.vx[p]=Math.cos(g)*w,this.vy[p]=Math.sin(g)*w+.02,this.size[p]=.008+d()*.007,this.maxLife[p]=2.5+d()*2.5,this.rot[p]=(d()-.5)*.6,this.spinV[p]=(d()-.5)*.8}}else if(n.mode==="confetti"){for(this.spawnAcc+=h*.12*t*Math.pow(Math.max(.1,o.intensity),2);this.spawnAcc>=1;)this.spawnAcc-=1,this.confetti((d()*2-1)*r,a+.03,(d()-.5)*.05,-.04-d()*.08);if(o.dropHit>0){const c=Math.round(h*.9);for(let p=0;p<c;p++){const g=p%2===0?-1:1,w=.9+d()*.7,k=Math.PI/2-g*(.25+d()*.35);this.confetti(g*r*.92,-a-.02,Math.cos(k)*w,Math.sin(k)*w)}}}if(n.dropBurst&&o.dropHit>0&&n.mode!=="sparks"){const c=Math.round(120+h*.25);for(let p=0;p<c;p++)this.spark(s,l,u,1.1,1.2)}const M=this.data,S=this.time;let v=n.mode==="sphere"?this.sphere(M,Math.min(2500,Math.max(100,h)),n,o,t,s,l,u,x,y):0;for(let c=0;c<this.alive;c++){this.life[c]+=t;const p=this.life[c];if(p>this.maxLife[c]){this.kill(c),c--;continue}let g=n.opacity,w=0,k=this.size[c]*y,C=this.vx[c],b=this.vy[c],A=0;const T=this.seed[c];if(this.kind[c]===t0||n.mode==="sparks"){const j=Math.exp(-t*2.8);this.vx[c]*=j,this.vy[c]=this.vy[c]*j-.12*t,this.x[c]+=this.vx[c]*t*m,this.y[c]+=this.vy[c]*t*m;const D=p/this.maxLife[c];g*=1-D*D,w=Math.min(10,Math.hypot(this.vx[c],this.vy[c])*m*14),C=this.vx[c],b=this.vy[c]}else if(n.mode==="warp"){const j=this.x[c]-s,D=this.y[c]-l,V=Math.sqrt(j*j+D*D),W=1+t*(.9+2.5*o.energy)*m;this.vx[c]*=W,this.vy[c]*=W;const G=1+x*3;this.x[c]+=this.vx[c]*t*m*G,this.y[c]+=this.vy[c]*t*m*G;const _=Math.hypot(this.vx[c],this.vy[c]);if(w=Math.min(14,_*m*G*9),k*=1+V*2.5,g*=Math.min(1,Math.max(0,(V-.03)/.15)),C=this.vx[c],b=this.vy[c],Math.abs(this.x[c])>r+.1||Math.abs(this.y[c])>a+.1){this.kill(c),c--;continue}}else if(n.mode==="embers"){this.vx[c]+=Math.sin(S*1.3+T*40)*.05*t;const j=1+x*2;this.x[c]+=this.vx[c]*t*m*j,this.y[c]+=this.vy[c]*t*m*j;const D=p/this.maxLife[c];g*=Math.min(1,p*2)*(1-D)*(.65+.35*Math.sin(S*18+T*90)),w=Math.min(3,this.vy[c]*j*6),C=this.vx[c],b=this.vy[c]}else if(n.mode==="dust"){this.x[c]+=this.vx[c]*t*m*(1+x),this.y[c]+=this.vy[c]*t*m*(1+x);const j=p/this.maxLife[c];g*=Math.min(1,p/1.5)*Math.min(1,(1-j)*3)*(.45+.35*o.energy+.6*x),this.x[c]>r+.05&&(this.x[c]=-r-.05),this.x[c]<-r-.05&&(this.x[c]=r+.05),this.y[c]>a+.05&&(this.y[c]=-a-.05),this.y[c]<-a-.05&&(this.y[c]=a+.05)}else if(n.mode==="orbit"){const j=this.vx[c],D=this.spinV[c]*m*(1+x*3.5+o.energy*.6);this.vy[c]+=D*t;const V=1+.05*Math.sin(S*1.7+T*30)+.06*x,W=this.vy[c];this.x[c]=s+Math.cos(W)*j*V,this.y[c]=l+Math.sin(W)*j*V,C=-Math.sin(W),b=Math.cos(W),w=Math.min(9,D*j*26),g*=Math.min(1,p*1.5)*(.55+.45*Math.sin(S*3+T*50))}else if(n.mode==="snow"){const j=this.aux[c],D=Math.sin(S*(.6+T)+T*40)*(.012+.02*j),V=1+x*.8;this.x[c]+=(this.vx[c]+D)*t*m*V,this.y[c]+=this.vy[c]*t*m*V,this.rot[c]+=this.spinV[c]*t,this.y[c]<-a-.05&&(this.y[c]=a+.05,this.x[c]=(d()*2-1)*r*1.1),this.x[c]>r+.06&&(this.x[c]=-r-.06),this.x[c]<-r-.06&&(this.x[c]=r+.06),g*=(.35+.65*j)*Math.min(1,p*1.5),C=Math.cos(this.rot[c]),b=Math.sin(this.rot[c]),j>.55&&(A=3,k*=2.4)}else if(n.mode==="rain"){const j=this.aux[c];this.x[c]+=this.vx[c]*t*m,this.y[c]+=this.vy[c]*t*m,this.y[c]<-a-.1&&(this.y[c]=a+.1+d()*.1,this.x[c]=(d()*2-1)*r*1.2+.1),this.x[c]<-r-.15&&(this.x[c]+=2*r+.3),g*=.25+.45*j,w=8+10*j,C=this.vx[c],b=this.vy[c]}else if(n.mode==="fireflies"){const j=T*40+S*(.25+.3*T)+Math.sin(S*.7+T*20)*1.5,D=(.012+.02*T)*t*m*(1+x);this.x[c]+=Math.cos(j)*D,this.y[c]+=Math.sin(j)*D+.003*t,this.x[c]>r+.05&&(this.x[c]=-r-.05),this.x[c]<-r-.05&&(this.x[c]=r+.05),this.y[c]>a+.05&&(this.y[c]=-a-.05),this.y[c]<-a-.05&&(this.y[c]=a+.05);const V=Math.pow(.5+.5*Math.sin(S*(.8+1.6*this.aux[c])+T*60),3);g*=Math.min(1,p)*(.15+.85*V)*(.6+.4*o.energy+.6*x),k*=1+.6*V}else if(n.mode==="bubbles"){this.x[c]+=Math.sin(S*1.8+T*30)*.015*t*m,this.y[c]+=this.vy[c]*t*m*(1+x*.8);const j=p/this.maxLife[c];if(g*=Math.min(1,p*2)*(j>.92?(1-j)/.08:1)*(.5+.5*this.aux[c]),k*=1+.08*Math.sin(S*5+T*20)+.15*x,A=2,this.y[c]>a+.05){this.kill(c),c--;continue}}else if(n.mode==="petals"){const j=Math.sin(S*(1.2+T)+T*20);if(this.x[c]+=(this.vx[c]+j*.02)*t*m*(1+x*.5),this.y[c]+=(this.vy[c]+Math.cos(S*1.7+T*11)*.01)*t*m,this.rot[c]+=this.spinV[c]*t,g*=Math.min(1,p*1.5),C=Math.cos(this.rot[c]),b=Math.sin(this.rot[c]),w=.35+.65*Math.abs(Math.cos(S*(1.5+T*2)+T*10)),A=5,this.y[c]<-a-.06||this.x[c]>r+.06){this.kill(c),c--;continue}}else if(n.mode==="hearts"){const j=Math.sin(S*1.3+T*25);this.x[c]+=j*.02*t*m,this.y[c]+=this.vy[c]*t*m;const D=j*.35;C=Math.cos(D),b=Math.sin(D);const V=p/this.maxLife[c];if(g*=Math.min(1,p*1.5)*Math.min(1,(1-V)*4),k*=1+.3*x+.06*Math.sin(S*6+T*9),A=4,this.y[c]>a+.06){this.kill(c),c--;continue}}else if(n.mode==="notes"){const j=Math.exp(-t*.6);this.vx[c]*=j,this.vy[c]=this.vy[c]*j+.01*t,this.x[c]+=this.vx[c]*t*m,this.y[c]+=this.vy[c]*t*m,this.rot[c]+=this.spinV[c]*t*.5;const D=p/this.maxLife[c];g*=Math.min(1,p*3)*(1-D*D);const V=this.rot[c]+Math.sin(S*2+T*10)*.15;C=Math.cos(V),b=Math.sin(V),k*=1+.2*x,A=6}else if(n.mode==="confetti"){const j=Math.exp(-t*1.6);this.vx[c]=this.vx[c]*j+Math.sin(S*2.2+T*20)*.06*t,this.vy[c]=this.vy[c]*j-.55*t,this.vy[c]<-.16&&(this.vy[c]=-.16+(this.vy[c]+.16)*.8),this.x[c]+=this.vx[c]*t,this.y[c]+=this.vy[c]*t,this.rot[c]+=this.spinV[c]*t;const D=p/this.maxLife[c];if(g*=Math.min(1,(1-D)*4),C=Math.cos(this.rot[c]),b=Math.sin(this.rot[c]),w=Math.abs(Math.cos(S*(3+T*5)+T*20)),A=1,this.y[c]<-a-.1){this.kill(c),c--;continue}}if(v>=Te)continue;const z=v*8;M[z]=this.x[c],M[z+1]=this.y[c],M[z+2]=k,M[z+3]=g,M[z+4]=C,M[z+5]=b,M[z+6]=w,M[z+7]=this.colT[c]+A*10,v++}this.count=v}}const zt=`#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 outColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uMove;
uniform float uSpin;
uniform float uKick;
uniform float uBass;
uniform float uSub;
uniform float uLowMid;
uniform float uMid;
uniform float uHigh;
uniform float uEnergy;
uniform float uIntensity;
uniform float uDrop;
uniform float uBuild;
uniform float uBeat;
uniform float uBar;
uniform float uBeatN;
uniform float uBeatPulse;
uniform vec4 uKickAge;
uniform vec4 uKickStr;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;

#define PI 3.14159265359
#define TAU 6.28318530718

vec2 halfSize() { return 0.5 * uRes / min(uRes.x, uRes.y); }
vec2 centered(vec2 uv) { return (uv - 0.5) * uRes / min(uRes.x, uRes.y); }
float px() { return 1.0 / min(uRes.x, uRes.y); }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }

float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
        v += a * vnoise(p);
        p = m * p;
        a *= 0.5;
    }
    return v;
}

float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 3; i++) {
        v += a * vnoise(p);
        p = m * p;
        a *= 0.5;
    }
    return v;
}

vec3 hsv2rgb(vec3 c) {
    vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
    return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

// Smooth cyclic blend through the three palette colours.
vec3 pal(float t) {
    t = fract(t) * 3.0;
    if (t < 1.0) return mix(uColA, uColB, smoothstep(0.0, 1.0, t));
    if (t < 2.0) return mix(uColB, uColC, smoothstep(1.0, 2.0, t));
    return mix(uColC, uColA, smoothstep(2.0, 3.0, t));
}

// Linear gradient A -> B -> C for t in 0..1.
vec3 grad(float t) {
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? mix(uColA, uColB, t * 2.0) : mix(uColB, uColC, t * 2.0 - 1.0);
}

float glowLine(float d, float w) { return w / (abs(d) + w); }
`,lv=`${zt}
uniform sampler2D uSpec;
uniform sampler2D uPeaks;
uniform float uSpPeaks;
uniform float uSpecBars;
uniform float uSpecRow;
uniform float uSpecHist;
uniform float uSpecPhase;
uniform float uSpEcho;
uniform float uSpSmooth;
uniform sampler2D uWave;
uniform sampler2D uLevel;
uniform int uStyle;
uniform vec2 uSpCenter;
uniform float uSpRadius;
uniform float uSpHeight;
uniform float uSpWidth;
uniform float uSpThick;
uniform float uSpGap;
uniform float uSpLayers;
uniform float uSpMirror;
uniform float uSpRot;
uniform float uSpOpacity;
uniform int uSpColor;

float specRaw(float idx, float back) {
    float row = mod(uSpecRow - back + uSpecHist, uSpecHist);
    int i = int(clamp(idx, 0.0, uSpecBars - 1.0));
    return texelFetch(uSpec, ivec2(i, int(row)), 0).r;
}

// Cubic (Catmull-Rom) interpolation along the bars for smooth curves.
float specSmooth(float x, float back) {
    float fx = clamp(x, 0.0, 1.0) * (uSpecBars - 1.0);
    float i = floor(fx);
    float t = fx - i;
    float p0 = specRaw(i - 1.0, back);
    float p1 = specRaw(i, back);
    float p2 = specRaw(i + 1.0, back);
    float p3 = specRaw(i + 2.0, back);
    float v = p1 + 0.5 * t * (p2 - p0 + t * (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3 + t * (3.0 * (p1 - p2) + p3 - p0)));
    return clamp(v, 0.0, 1.0);
}

// Bar height, optionally blended with its neighbours into soft hills.
float barValue(float idx) {
    float v = specRaw(idx, 0.0);
    if (uSpSmooth < 0.001) return v;
    float s = v + 0.6 * (specRaw(idx - 1.0, 0.0) + specRaw(idx + 1.0, 0.0)) + 0.25 * (specRaw(idx - 2.0, 0.0) + specRaw(idx + 2.0, 0.0));
    return mix(v, min(1.0, s / 2.7 * 1.12), uSpSmooth);
}

float waveAt(float x, float ch) {
    return texture(uWave, vec2(clamp(x, 0.0, 1.0), (ch + 0.5) * 0.5)).r;
}

vec3 spColor(float x, float v) {
    if (uSpColor == 0) return grad(x);
    if (uSpColor == 1) return mix(uColA, uColC, smoothstep(0.15, 0.95, v)) * (0.6 + 0.6 * v);
    if (uSpColor == 2) return hsv2rgb(vec3(fract(x * 0.85 + uTime * 0.05), 0.85, 1.0));
    return uColA;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
    return length(pa - ba * h);
}

vec4 radialBars(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float ang = atan(q.x, q.y);
    float x;
    float nAround;
    if (uSpMirror > 0.5) { x = abs(ang) / PI; nAround = uSpecBars * 2.0; }
    else { x = ang / TAU + 0.5; nAround = uSpecBars; }
    float fi = x * uSpecBars;
    float idx = min(floor(fi), uSpecBars - 1.0);
    float fx = fi - idx;
    if (uSpMirror > 0.5 && ang < 0.0) fx = 1.0 - fx;
    float v = barValue(idx);
    float len = uSpHeight * pow(v, 1.35) + uSpThick;
    float step0 = TAU / nAround;
    float bw = step0 * uSpRadius * (1.0 - uSpGap);
    float lx = sin((fx - 0.5) * step0) * r;
    float ly = r - uSpRadius;
    float rr = min(bw * 0.5, 0.004);
    float sd = sdRoundBox(vec2(lx, ly - len * 0.5), vec2(bw * 0.5, len * 0.5), rr);
    float aa = px() * 1.2;
    float m = smoothstep(aa, -aa, sd);
    float glow = exp(-max(sd, 0.0) / 0.005) * 0.18;
    vec3 c = spColor(x, v) * (0.75 + 0.6 * v);
    c = mix(c, vec3(1.0), smoothstep(0.55, 1.0, ly / max(len, 1e-4)) * 0.35 * v);
    if (uSpPeaks > 0.5) {
        float pk = texelFetch(uPeaks, ivec2(int(idx), 0), 0).r;
        float capY = uSpHeight * pow(pk, 1.35) + uSpThick + 0.006;
        float capH = max(0.0025, bw * 0.35);
        float sdc = sdRoundBox(vec2(lx, ly - capY), vec2(bw * 0.5, capH * 0.5), capH * 0.5);
        float mc = smoothstep(aa, -aa, sdc) * smoothstep(0.02, 0.08, pk);
        c = mix(c, vec3(1.0), mc * 0.6);
        m = max(m, mc);
    }
    return vec4(c * (m + glow), m);
}

vec4 radialWave(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float ang = atan(q.x, q.y);
    float x = uSpMirror > 0.5 ? abs(ang) / PI : ang / TAU + 0.5;
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    int layers = int(uSpLayers);
    float aa = px() * 1.5;
    for (int L = 7; L >= 0; L--) {
        if (L >= layers) continue;
        float fl = float(L);
        float v = specSmooth(x, fl);
        float rc = uSpRadius + uSpHeight * pow(v, 1.25) * (1.0 + fl * 0.07) + uSpThick;
        float inside = smoothstep(rc + aa, rc - aa, r) * smoothstep(uSpRadius * 0.6, uSpRadius * 0.9, r);
        vec3 lc = layers == 1 ? spColor(x, v) : pal(fl / max(float(layers), 1.0) * 0.85 + 0.05);
        float a = inside * (L == 0 ? 1.0 : 0.9);
        col = mix(col, lc * (0.5 + 0.6 * v), a);
        alpha = max(alpha, a);
        col += lc * exp(-abs(r - rc) / (uSpThick + 0.0025)) * 0.3;
    }
    return vec4(col, alpha);
}

vec2 linearCoords(vec2 p, out float x, out float bx, out vec2 q) {
    vec2 hs = halfSize();
    float W = uSpWidth * hs.x * 2.0;
    q = p - uSpCenter;
    x = q.x / W + 0.5;
    bx = uSpMirror > 0.5 ? abs(x - 0.5) * 2.0 : x;
    return vec2(W, 0.0);
}

vec4 linearBars(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    if (x < 0.0 || x > 1.0) return vec4(0.0);
    float nb = uSpMirror > 0.5 ? uSpecBars * 2.0 : uSpecBars;
    float fi = x * nb;
    float cellI = floor(fi);
    float fx = fi - cellI;
    float idx = uSpMirror > 0.5 ? (cellI < uSpecBars ? uSpecBars - 1.0 - cellI : cellI - uSpecBars) : cellI;
    float v = barValue(idx);
    float h = uSpHeight * pow(v, 1.3) + uSpThick;
    float cw = W / nb;
    float bw = cw * (1.0 - uSpGap);
    float lx = (fx - 0.5) * cw;
    float rr = min(bw * 0.5, 0.004);
    float aa = px() * 1.2;
    float m = smoothstep(aa, -aa, sdRoundBox(vec2(lx, q.y - h * 0.5), vec2(bw * 0.5, h * 0.5), rr));
    float m2 = smoothstep(aa, -aa, sdRoundBox(vec2(lx, -q.y - h * 0.5), vec2(bw * 0.5, h * 0.5), rr));
    m2 *= 0.22 * smoothstep(-h, 0.0, q.y);
    vec3 c = spColor(bx, v) * (0.7 + 0.6 * v);
    if (uSpPeaks > 0.5) {
        float pk = texelFetch(uPeaks, ivec2(int(clamp(idx, 0.0, uSpecBars - 1.0)), 0), 0).r;
        float capY = uSpHeight * pow(pk, 1.3) + uSpThick + 0.006;
        float capH = max(0.0025, bw * 0.3);
        float mc = smoothstep(aa, -aa, sdRoundBox(vec2(lx, q.y - capY), vec2(bw * 0.5, capH * 0.5), capH * 0.5)) * smoothstep(0.02, 0.08, pk);
        c = mix(c, vec3(1.0), mc * 0.6);
        m = max(m, mc);
    }
    return vec4(c * (m + m2), m + m2 * 0.5);
}

vec4 linearWave(vec2 p) {
    float x, bx; vec2 q;
    linearCoords(p, x, bx, q);
    if (x < 0.0 || x > 1.0) return vec4(0.0);
    float aa = px() * 1.5;
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    int layers = int(max(uSpLayers, 1.0));
    float edgeFade = smoothstep(0.0, 0.03, x) * smoothstep(1.0, 0.97, x);
    for (int L = 7; L >= 0; L--) {
        if (L >= layers) continue;
        float fl = float(L);
        float sx = uSpMirror > 0.5 ? 1.0 - bx : bx;
        float v = specSmooth(sx, fl) * edgeFade;
        float h = uSpHeight * pow(v, 1.2) * (1.0 + fl * 0.08) + uSpThick;
        float y = abs(q.y);
        float inside = smoothstep(h + aa, h - aa, y) * (q.y >= 0.0 ? 1.0 : 0.3);
        vec3 lc = layers == 1 ? spColor(bx, v) : pal(fl / float(layers) * 0.85);
        float a = inside * (L == 0 ? 0.9 : 0.75) * mix(0.55, 1.0, smoothstep(0.0, h, y));
        col = mix(col, lc * (0.5 + 0.6 * v), a);
        alpha = max(alpha, a);
        col += lc * exp(-abs(y - h) / (uSpThick + 0.002)) * 0.35 * (q.y >= 0.0 ? 1.0 : 0.3);
    }
    return vec4(col, alpha);
}

vec4 oscilloscope(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    if (x < -0.01 || x > 1.01) return vec4(0.0);
    float amp = uSpHeight * 1.6;
    float dx = 1.0 / 511.0;
    float d = 1e9;
    float d2 = 1e9;
    for (int i = -2; i <= 2; i++) {
        float x0 = floor(x / dx + float(i)) * dx;
        float x1 = x0 + dx;
        vec2 a = vec2((x0 - 0.5) * W, waveAt(x0, 0.0) * amp);
        vec2 b = vec2((x1 - 0.5) * W, waveAt(x1, 0.0) * amp);
        d = min(d, sdSegment(q, a, b));
        vec2 a2 = vec2((x0 - 0.5) * W, waveAt(x0, 1.0) * amp);
        vec2 b2 = vec2((x1 - 0.5) * W, waveAt(x1, 1.0) * amp);
        d2 = min(d2, sdSegment(q, a2, b2));
    }
    float w = uSpThick * 0.6 + 0.0012;
    float aa = px();
    float edge = smoothstep(0.0, 0.06, x) * smoothstep(1.0, 0.94, x);
    float l1 = (smoothstep(w + aa, w - aa, d) + exp(-d / (w * 5.0)) * 0.35) * edge;
    float l2 = (smoothstep(w + aa, w - aa, d2) + exp(-d2 / (w * 5.0)) * 0.35) * edge * 0.6;
    vec3 c1 = spColor(x, 0.6 + 0.4 * uEnergy);
    vec3 c2 = uSpColor == 3 ? uColB : spColor(1.0 - x, 0.5);
    return vec4(c1 * l1 + c2 * l2, max(l1, l2));
}

vec4 circleScope(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float ang = atan(q.x, q.y);
    float x = ang / TAU + 0.5;
    float seam = smoothstep(0.0, 0.06, x) * smoothstep(1.0, 0.94, x);
    float aa = px();
    float w = uSpThick * 0.6 + 0.0012;
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    for (int ch = 0; ch < 2; ch++) {
        float wv = waveAt(x, float(ch)) * seam;
        float rc = uSpRadius + uSpHeight * (0.35 + 0.15 * float(ch)) + wv * uSpHeight * 0.9;
        float d = abs(r - rc);
        float l = smoothstep(w + aa, w - aa, d) + exp(-d / (w * 5.0)) * 0.35;
        vec3 c = ch == 0 ? spColor(x, 0.7) : pal(x + 0.5);
        col += c * l * (ch == 0 ? 1.0 : 0.6);
        alpha = max(alpha, l);
    }
    return vec4(col, alpha);
}


// Bar index and position inside its cell for the linear bar styles.
float barCell(float x, out float fx, out float nb) {
    nb = uSpMirror > 0.5 ? uSpecBars * 2.0 : uSpecBars;
    float fi = x * nb;
    float cellI = floor(fi);
    fx = fi - cellI;
    return uSpMirror > 0.5 ? (cellI < uSpecBars ? uSpecBars - 1.0 - cellI : cellI - uSpecBars) : cellI;
}

// Pill-shaped bars that grow up and down from a centre line (audiogram look).
vec4 centerBars(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    if (x < 0.0 || x > 1.0) return vec4(0.0);
    float fx, nb;
    float idx = barCell(x, fx, nb);
    float v = barValue(idx);
    float cw = W / nb;
    float bw = cw * (1.0 - uSpGap);
    float rr = bw * 0.5;
    float h = max(uSpHeight * 0.5 * pow(v, 1.3) + uSpThick * 0.5, rr);
    float aa = px() * 1.2;
    float m = smoothstep(aa, -aa, sdRoundBox(vec2((fx - 0.5) * cw, q.y), vec2(bw * 0.5, h), rr));
    vec3 c = spColor(bx, v) * (0.8 + 0.5 * v);
    return vec4(c * m, m);
}

// Shared segment grid for the LED and dot styles: returns the lit state of the
// cell at q (x = lit, y = peak, z = cell height 0..1) and its local coordinates.
vec3 meterCell(vec2 q, float W, float x, float H, bool symmetric, bool square, float minLevel, out vec2 local, out vec2 cellSize, out float v) {
    float fx, nb;
    float idx = barCell(x, fx, nb);
    float cw = W / nb;
    float segH = square ? cw : max(cw * 0.45, 0.004);
    float y = symmetric ? abs(q.y) : q.y;
    float nSeg = max(3.0, floor(H / segH));
    segH = H / nSeg;
    float si = floor(y / segH);
    local = vec2((fx - 0.5) * cw, (y / segH - si - 0.5) * segH);
    cellSize = vec2(cw, segH);
    v = barValue(idx);
    float level = max(pow(v, 1.15) * nSeg, minLevel);
    float lit = step(si + 0.35, level);
    float peak = 0.0;
    if (uSpPeaks > 0.5) {
        float pk = pow(texelFetch(uPeaks, ivec2(int(clamp(idx, 0.0, uSpecBars - 1.0)), 0), 0).r, 1.15) * nSeg;
        peak = step(0.6, pk) * step(abs(si - floor(pk - 0.35)), 0.5);
    }
    return vec3(lit, peak, (si + 0.5) / nSeg);
}

// Hi-fi equalizer: stacked rectangular LED segments with dim unlit cells.
vec4 ledBlocks(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    float H = uSpHeight * 1.3;
    if (x < 0.0 || x > 1.0 || q.y < 0.0 || q.y > H) return vec4(0.0);
    vec2 local, cs; float v;
    vec3 cell = meterCell(q, W, x, H, false, false, 0.0, local, cs, v);
    float aa = px() * 1.1;
    vec2 half_ = vec2(cs.x * (1.0 - uSpGap), cs.y * 0.74) * 0.5;
    float m = smoothstep(aa, -aa, sdRoundBox(local, half_, min(half_.x, half_.y) * 0.3));
    vec3 c = uSpColor == 0 ? grad(cell.z) : spColor(bx, cell.z);
    float on = max(cell.x, cell.y);
    vec3 col = mix(c * 0.07, c * (cell.y > 0.5 && cell.x < 0.5 ? 1.3 : 1.0), on);
    return vec4(col * m, m * mix(0.3, 1.0, on));
}

// Dot matrix that grows up and down from the centre line.
vec4 dotMatrix(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    float H = uSpHeight * 0.65;
    if (x < 0.0 || x > 1.0 || abs(q.y) > H) return vec4(0.0);
    vec2 local, cs; float v;
    vec3 cell = meterCell(q, W, x, H, true, true, 0.6, local, cs, v);
    float aa = px() * 1.1;
    float r = min(cs.x, cs.y) * 0.5 * (1.0 - uSpGap * 0.8);
    float on = max(cell.x, cell.y);
    float d = length(local) - r * mix(0.55, 1.0, on);
    float m = smoothstep(aa, -aa, d);
    vec3 c = spColor(bx, v) * (0.85 + 0.4 * (1.0 - cell.z));
    vec3 col = mix(c * 0.08, c, on);
    return vec4(col * m, m * mix(0.3, 1.0, on));
}

// A single thin, smooth spectrum line with a faint fill below it.
float lineY(float x) {
    float s = uSpMirror > 0.5 ? abs(x - 0.5) * 2.0 : x;
    float e = smoothstep(0.0, 0.04, x) * smoothstep(1.0, 0.96, x);
    return uSpHeight * pow(specSmooth(s, 0.0), 1.2) * e;
}

vec4 specLine(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    if (x < -0.01 || x > 1.01 || q.y < -0.03 || q.y > uSpHeight + 0.04) return vec4(0.0);
    const float N = 180.0;
    float dx = 1.0 / N;
    float d = 1e9;
    for (int i = -2; i <= 2; i++) {
        float x0 = (floor(x * N) + float(i)) * dx;
        float x1 = x0 + dx;
        d = min(d, sdSegment(q, vec2((x0 - 0.5) * W, lineY(x0)), vec2((x1 - 0.5) * W, lineY(x1))));
    }
    float w = uSpThick * 0.5 + 0.0009;
    float aa = px();
    float l = smoothstep(w + aa, w - aa, d) + exp(-d / (w * 6.0)) * 0.25;
    float y = lineY(clamp(x, 0.0, 1.0));
    float fill = q.y > 0.0 && q.y < y ? 0.1 * q.y / max(y, 1e-4) : 0.0;
    vec3 c = spColor(bx, y / max(uSpHeight, 1e-4));
    return vec4(c * (l + fill), min(1.0, l));
}

// Sci-fi HUD: a tick ring driven by the spectrum, arcs for bass / mids / highs and dashed rings.
vec4 hudRings(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float R = uSpRadius;
    float H = uSpHeight;
    if (r > R + H * 1.5 + 0.06 || r < R * 0.8) return vec4(0.0);
    float ang = atan(q.x, q.y);
    float a01 = ang / TAU + 0.5;
    float aa = px() * 1.2;
    float w = uSpThick * 0.35 + 0.0012;
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // inner ring that flashes on kicks
    float d1 = abs(r - R);
    float ring1 = smoothstep(w + aa, w - aa, d1);
    col += mix(uColA, vec3(1.0), 0.3) * (ring1 * (0.7 + 0.8 * uKick) + exp(-d1 / 0.01) * 0.2 * (0.3 + uKick));
    alpha = max(alpha, ring1);

    // tick ring: every tick is a band of the spectrum, every 8th one is longer
    const float NT = 96.0;
    float ti = floor(a01 * NT);
    float ac = (ti + 0.5) / NT;
    float tx = uSpMirror > 0.5 ? abs(ac - 0.5) * 2.0 : ac;
    float v = specSmooth(tx, 0.0);
    float major = 1.0 - step(0.5, mod(ti, 8.0));
    float r0 = R + 0.012;
    float len = 0.005 + major * 0.006 + H * 0.85 * pow(v, 1.3);
    float ex = (abs(fract(a01 * NT) - 0.5) - 0.17) * TAU * r / NT;
    float ey = max(r0 - r, r - (r0 + len));
    float tick = smoothstep(aa, -aa, max(ex, ey));
    col += spColor(tx, v) * (0.55 + 0.9 * v) * tick;
    alpha = max(alpha, tick);

    // three arcs on one ring that turn at different speeds; their length follows bass, mids and highs
    float rA = R + H * 1.05 + 0.024;
    float arc = smoothstep(w * 1.8 + aa, w * 1.8 - aa, abs(r - rA));
    if (arc > 0.0) {
        // (no array constructor here: some mobile GPU drivers reject float[3](...))
        for (int k = 0; k < 3; k++) {
            float fk = float(k);
            float lev = k == 0 ? uBass : (k == 1 ? uMid : uHigh);
            float start = fract(uTime * (0.05 + 0.035 * fk) * (k == 1 ? -1.0 : 1.0) + fk / 3.0);
            float lenA = 0.04 + 0.22 * clamp(lev, 0.0, 1.0);
            float on = step(fract(a01 - start), lenA);
            col += (k == 0 ? uColA : (k == 1 ? uColB : uColC)) * arc * on * 1.1;
            alpha = max(alpha, arc * on);
        }
    }

    // dashed ring turning slowly, plus a fine full ring outside it
    float rD = R + H * 1.3 + 0.04;
    float dash = step(0.5, fract(a01 * 60.0 + uTime * 0.15 + uSpin * 0.05));
    float dashed = smoothstep(w + aa, w - aa, abs(r - rD)) * dash;
    float fine = smoothstep(w * 0.6 + aa, w * 0.6 - aa, abs(r - rD - 0.012));
    col += mix(uColB, vec3(1.0), 0.2) * dashed * 0.7 + uColA * fine * 0.35;
    alpha = max(alpha, max(dashed, fine * 0.5));

    // a pulse that runs outward from the inner ring on each kick
    float age = uKickAge[0];
    if (age < 0.6) col += uColA * exp(-abs(r - (R + age * 0.3)) / 0.004) * uKickStr[0] * (1.0 - age / 0.6) * 0.6;
    return vec4(col, min(alpha, 1.0));
}

// Organic orb: up to three glossy blobs whose outlines are smooth noise driven by bass, mids and the spectrum.
float orbRadius(float ang, float fl) {
    vec2 c = vec2(cos(ang), sin(ang));
    float t = uTime * (0.35 + 0.1 * fl);
    float n = fbm3(c * (1.1 + 0.25 * fl) + vec2(t, -t * 0.7) + fl * 3.7) - 0.5;
    float s = specSmooth(abs(ang) / PI, fl * 2.0);
    return uSpRadius * (1.0 + 0.16 * uBass + 0.1 * uKick) * (1.0 + 0.1 * fl) + uSpHeight * (n * (0.5 + 0.9 * uMid) + 0.2 * s);
}

vec4 liquidOrb(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    if (r > uSpRadius * 1.6 + uSpHeight * 1.2 + 0.06) return vec4(0.0);
    float ang = atan(q.x, q.y);
    int layers = int(clamp(uSpLayers, 1.0, 3.0));
    float aa = px() * 1.5;
    vec3 light = normalize(vec3(-0.45, 0.6, 0.65));
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    for (int L = 2; L >= 0; L--) {
        if (L >= layers) continue;
        float fl = float(L);
        float rr = orbRadius(ang, fl);
        float inside = smoothstep(rr + aa, rr - aa, r);
        vec3 lc = L == 0 ? uColA : (L == 1 ? uColB : uColC);
        // shade it like a sphere that follows the wobbling outline
        vec2 nq = q / max(rr, 1e-3);
        float nz = sqrt(max(0.0, 1.0 - dot(nq, nq)));
        vec3 n = vec3(nq, nz);
        float diff = max(0.0, dot(n, light));
        float spec = pow(max(0.0, reflect(-light, n).z), 24.0);
        float rim = pow(1.0 - nz, 3.0);
        vec3 c = lc * (0.12 + 0.6 * diff) + mix(lc, vec3(1.0), 0.5) * rim * 0.9 + vec3(spec * 0.55);
        float a = inside * (L == 0 ? 1.0 : 0.75);
        col = mix(col, c, a);
        alpha = max(alpha, a);
        col += lc * exp(-max(r - rr, 0.0) / 0.02) * 0.12 * (1.0 - inside);
    }
    return vec4(col * (0.85 + 0.3 * uKick), alpha);
}

// 3D landscape of the last second of spectrum frames, scrolling away from the viewer.
vec4 terrain(vec2 p) {
    vec2 hs = halfSize();
    float W = uSpWidth * hs.x * 2.0;
    vec2 q = p - uSpCenter;
    float aa = px() * 1.2;
    const int N = 40;
    const float SPAN = 5.0;
    float rise = uSpHeight * 2.4;
    float backSc = 1.0 / (1.0 + SPAN);
    for (int k = 0; k < N; k++) {
        float fk = (float(k) + uSpecPhase) / float(N);
        float sc = 1.0 / (1.0 + fk * SPAN);
        float yBase = rise * (1.0 - sc) / (1.0 - backSc);
        float xr = q.x / (W * sc) + 0.5;
        if (xr < 0.0 || xr > 1.0) continue;
        if (q.y < yBase - 0.002) continue;
        float sx = uSpMirror > 0.5 ? 1.0 - abs(xr - 0.5) * 2.0 : xr;
        float env = smoothstep(0.0, 0.14, xr) * smoothstep(1.0, 0.86, xr);
        float v = specSmooth(sx, float(k));
        float yLine = yBase + uSpHeight * sc * 1.5 * pow(v, 1.25) * env;
        float dy = q.y - yLine;
        float thick = (uSpThick * 0.6 + 0.0012) * (0.35 + 0.65 * sc);
        float fade = (1.0 - fk) * (0.55 + 0.45 * sc);
        float line = smoothstep(thick + aa, thick - aa, abs(dy));
        if (line > 0.01 || dy < 0.0) {
            vec3 c = spColor(sx, v) * (0.6 + 0.9 * v);
            // the body below a ridge is a dark, nearly opaque fill that hides what is behind
            float body = dy < 0.0 ? 1.0 : 0.0;
            float bodyA = body * 0.94 * smoothstep(0.0, 0.06, 1.0 - fk);
            vec3 bodyCol = c * 0.035 * bodyA;
            float la = line * fade;
            return vec4(mix(bodyCol, c * fade * 1.3, la), max(bodyA, la));
        }
        // soft neon glow above the ridge (additive: alpha 0)
        if (q.y > yLine && q.y < yLine + 0.02) {
            float g = exp(-(q.y - yLine) / (thick * 4.0)) * 0.3 * fade;
            if (g > 0.003) return vec4(spColor(sx, v) * g, 0.0);
        }
    }
    return vec4(0.0);
}

// Loudness history, one value per spectrum history row (back = rows behind the newest).
float levelAt(float back) {
    float row = mod(uSpecRow - clamp(back, 0.0, uSpecHist - 1.0) + uSpecHist, uSpecHist);
    return texelFetch(uLevel, ivec2(int(row), 0), 0).r;
}

// Voice ribbons: soft sine ribbons that swell with the spectrum, tapered at both ends.
float ribbonY(float x, float amp, float fr, float ph) {
    float xc = clamp(x, 0.0, 1.0);
    float sn = max(sin(PI * xc), 0.0);
    float env = sn * sn;
    return amp * env * sin(xc * fr + ph);
}

vec4 ribbons(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    float H = uSpHeight;
    if (x < 0.0 || x > 1.0 || abs(q.y) > H + 0.04) return vec4(0.0);
    int n = int(clamp(uSpLayers, 1.0, 6.0));
    float aa = px() * 1.2;
    float w = uSpThick * 0.5 + 0.001;
    const float DX = 0.002;
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    for (int i = 0; i < 6; i++) {
        if (i >= n) break;
        float fi = float(i);
        float k = n > 1 ? fi / float(n - 1) : 0.5;
        float v = specSmooth(0.18 + 0.55 * k, 0.0);
        float amp = H * (0.05 + 0.95 * pow(v, 1.15));
        float fr = PI * (2.0 + fi * 0.85 + hash11(fi * 3.7 + 1.0) * 1.3);
        float ph = uTime * (1.1 + 0.4 * fi) * (mod(fi, 2.0) < 1.0 ? 1.0 : -1.3) + fi * 2.1;
        vec3 c = n == 1 ? spColor(x, v) : (uSpColor == 0 ? pal(k * 0.8 + 0.05) : spColor(k, v));
        for (int m = 0; m < 2; m++) {
            if (m == 1 && uSpMirror < 0.5) break;
            float sgn = m == 0 ? 1.0 : -1.0;
            float y = sgn * ribbonY(x, amp, fr, ph);
            float y2 = sgn * ribbonY(x + DX, amp, fr, ph);
            float slope = (y2 - y) / (DX * W);
            float d = abs(q.y - y) / sqrt(1.0 + slope * slope);
            float line = smoothstep(w + aa, w - aa, d);
            float fill = (q.y * y > 0.0 && abs(q.y) < abs(y)) ? abs(q.y) / max(abs(y), 1e-4) : 0.0;
            col += c * (line * 0.85 + exp(-d / (w * 5.0 + 0.003)) * 0.18 + fill * fill * 0.28) * (m == 0 ? 1.0 : 0.75);
            alpha = max(alpha, max(line, fill * 0.35));
        }
    }
    float cl = smoothstep(w * 0.5 + aa, w * 0.5 - aa, abs(q.y)) * smoothstep(0.0, 0.1, x) * smoothstep(1.0, 0.9, x);
    col += mix(uColA, vec3(1.0), 0.5) * cl * 0.3;
    return vec4(col, min(alpha, 1.0));
}

// Scrolling loudness bars (voice memo / podcast clip look): newest at the right.
vec4 waveformBars(vec2 p) {
    float x, bx; vec2 q;
    float W = linearCoords(p, x, bx, q).x;
    float H = uSpHeight;
    bool sym = uSpMirror > 0.5;
    if (x < 0.0 || x > 1.0 || q.y > H + 0.02 || q.y < (sym ? -H - 0.02 : -0.01)) return vec4(0.0);
    float nb = uSpecBars;
    float stride = max(1.0, floor((uSpecHist - 2.0) / nb));
    float par = mod(uSpecRow, stride);
    float cw = W / nb;
    float u = (1.0 - x) * nb - (par + uSpecPhase) / stride;
    float k = floor(u);
    float back = k * stride + par;
    if (k < 0.0 || back > uSpecHist - 2.0) return vec4(0.0);
    float v = levelAt(back);
    float bw = cw * (1.0 - uSpGap);
    float rr = bw * 0.5;
    float hh = max((sym ? 0.5 : 0.5) * H * pow(v, 1.05) + uSpThick * 0.5, rr);
    vec2 bq = vec2((u - k - 0.5) * cw, sym ? q.y : q.y - hh);
    float aa = px() * 1.2;
    float m = smoothstep(aa, -aa, sdRoundBox(bq, vec2(bw * 0.5, hh), rr));
    float fade = smoothstep(1.0, 0.8, 1.0 - x);
    vec3 c = spColor(bx, v) * (0.75 + 0.5 * v);
    c = mix(c, vec3(1.0), (1.0 - smoothstep(0.0, 2.0, k)) * 0.35);
    return vec4(c * m * fade, m * fade);
}

// Ridgelines: the last second of spectrum frames stacked upward, front lines hide the ones behind.
vec4 ridges(vec2 p) {
    vec2 hs = halfSize();
    float W = uSpWidth * hs.x * 2.0;
    vec2 q = p - uSpCenter;
    float xr = q.x / W + 0.5;
    if (xr < 0.0 || xr > 1.0 || q.y < -0.01) return vec4(0.0);
    const int N = 32;
    float gapY = uSpHeight * (0.04 + 0.16 * uSpGap);
    float par = mod(uSpecRow, 2.0);
    float aa = px() * 1.2;
    float thick = uSpThick * 0.45 + 0.001;
    float sx = uSpMirror > 0.5 ? abs(xr - 0.5) * 2.0 : xr;
    float env = uSpMirror > 0.5 ? pow(max(sin(PI * xr), 0.0), 2.5) : smoothstep(0.0, 0.15, xr) * smoothstep(1.0, 0.85, xr);
    for (int k = 0; k < N; k++) {
        float back = float(k) * 2.0 + par;
        float age = (back + uSpecPhase) * 0.5;
        float fade = 1.0 - age / float(N);
        if (fade <= 0.0) break;
        float yBase = age * gapY;
        float v = specSmooth(sx, back);
        float yLine = yBase + uSpHeight * pow(v, 1.3) * env;
        if (k == 0 && q.y < yBase - thick) return vec4(0.0);
        float dy = q.y - yLine;
        float line = smoothstep(thick + aa, thick - aa, abs(dy));
        if (line > 0.01 || dy < 0.0) {
            vec3 c = spColor(sx, v) * (0.75 + 0.5 * v);
            float la = line * (0.3 + 0.7 * fade);
            float bodyA = dy < 0.0 ? 0.94 * smoothstep(0.0, 0.08, fade) : 0.0;
            return vec4(c * la, max(bodyA, la));
        }
    }
    return vec4(0.0);
}

vec3 heat(float v) {
    v = clamp(v, 0.0, 1.0);
    vec3 c = mix(vec3(0.0), uColB * 0.75, smoothstep(0.0, 0.35, v));
    c = mix(c, uColA, smoothstep(0.3, 0.7, v));
    return mix(c, mix(uColC, vec3(1.0), 0.35), smoothstep(0.65, 1.0, v));
}

// Scrolling spectrogram: time runs right to left, low frequencies at the bottom (or the middle when mirrored).
vec4 spectrogram(vec2 p) {
    float x, bx; vec2 q;
    linearCoords(p, x, bx, q);
    float H = uSpHeight * 1.6;
    float y01 = uSpMirror > 0.5 ? abs(q.y) / (H * 0.5) : q.y / H;
    if (x < 0.0 || x > 1.0 || y01 < 0.0 || y01 > 1.0) return vec4(0.0);
    float back = (1.0 - x) * (uSpecHist - 3.0) - uSpecPhase;
    float b0 = max(floor(back), 0.0);
    float fr = clamp(back - b0, 0.0, 1.0);
    float band = y01 * (uSpecBars - 1.0);
    float i0 = floor(band);
    float fb = band - i0;
    float v = mix(mix(specRaw(i0, b0), specRaw(i0 + 1.0, b0), fb), mix(specRaw(i0, b0 + 1.0), specRaw(i0 + 1.0, b0 + 1.0), fb), fr);
    vec3 c = uSpColor == 0 ? heat(v) : spColor(y01, v) * v;
    float edge = smoothstep(0.0, 0.06, x) * smoothstep(0.0, 0.02, 1.0 - y01);
    return vec4(c * (0.4 + 0.9 * v) * edge, v * edge);
}

// Flower / mandala: layers of petals whose length follows the spectrum.
vec4 petals(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float R = uSpRadius;
    if (r > R + uSpHeight * 2.2 + 0.04) return vec4(0.0);
    float ang = atan(q.x, q.y);
    float n = clamp(floor(uSpecBars / 6.0), 4.0, 24.0);
    float seg = TAU / n;
    int layers = int(clamp(uSpLayers, 1.0, 5.0));
    float aa = px() * 1.4;
    vec3 col = vec3(0.0);
    float alpha = 0.0;
    for (int L = 4; L >= 0; L--) {
        if (L >= layers) continue;
        float fl = float(L);
        float odd = mod(fl, 2.0);
        float a = ang + odd * seg * 0.5 + uTime * 0.04 * (odd > 0.5 ? -1.0 : 1.0) * (1.0 + fl * 0.3);
        float kIdx = floor(a / seg + 0.5);
        float la = a - kIdx * seg;
        float ca = mod(kIdx * seg + PI, TAU) - PI;
        float sx = uSpMirror > 0.5 ? abs(ca) / PI : ca / TAU + 0.5;
        float v = specSmooth(sx, fl * 4.0);
        float base = R * 0.55;
        float len = (R * 0.45 + uSpHeight * (0.2 + 1.2 * pow(v, 1.2))) * (1.0 + 0.22 * fl);
        float shape = pow(max(cos(la / seg * PI), 0.0), 0.8);
        float rr = base + len * shape;
        float inside = smoothstep(rr + aa, rr - aa, r);
        vec3 lc = layers == 1 || uSpColor != 0 ? spColor(sx, v) : pal(fl / float(layers) * 0.8 + 0.1);
        float tip = clamp((r - base) / max(len * shape, 1e-3), 0.0, 1.0);
        vec3 c = lc * (0.15 + 0.8 * tip * tip) * (0.7 + 0.5 * v);
        float a2 = inside * (L == 0 ? 1.0 : 0.85);
        col = mix(col, c, a2);
        alpha = max(alpha, a2);
        col += lc * exp(-abs(r - rr) / (uSpThick + 0.002)) * 0.3 * (0.5 + v);
    }
    return vec4(col, alpha);
}

// Bars on a half circle above the centre.
vec4 arcBars(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float R = uSpRadius;
    float ang = atan(q.x, q.y);
    if (abs(ang) > PI * 0.5 + 0.02 || r > R + uSpHeight * 1.3 + 0.03 || r < R - 0.02) return vec4(0.0);
    float aa = px() * 1.2;
    float x = clamp(ang / PI + 0.5, 0.0, 0.9999);
    float nb = uSpMirror > 0.5 ? uSpecBars * 2.0 : uSpecBars;
    float fi = x * nb;
    float cellI = floor(fi);
    float fx = fi - cellI;
    float idx = uSpMirror > 0.5 ? (cellI < uSpecBars ? uSpecBars - 1.0 - cellI : cellI - uSpecBars) : cellI;
    float v = barValue(idx);
    float step0 = PI / nb;
    float len = uSpHeight * pow(v, 1.3) + uSpThick;
    float bw = step0 * R * (1.0 - uSpGap);
    float lx = sin((fx - 0.5) * step0) * r;
    float ly = r - R;
    float rr = min(bw * 0.5, 0.004);
    float inArc = step(abs(ang), PI * 0.5);
    float m = smoothstep(aa, -aa, sdRoundBox(vec2(lx, ly - len * 0.5), vec2(bw * 0.5, len * 0.5), rr)) * inArc;
    float sx = uSpMirror > 0.5 ? abs(x - 0.5) * 2.0 : x;
    vec3 c = spColor(sx, v) * (0.75 + 0.6 * v);
    if (uSpPeaks > 0.5) {
        float pk = texelFetch(uPeaks, ivec2(int(idx), 0), 0).r;
        float capY = uSpHeight * pow(pk, 1.3) + uSpThick + 0.006;
        float capH = max(0.0025, bw * 0.35);
        float mc = smoothstep(aa, -aa, sdRoundBox(vec2(lx, ly - capY), vec2(bw * 0.5, capH * 0.5), capH * 0.5)) * smoothstep(0.02, 0.08, pk) * inArc;
        c = mix(c, vec3(1.0), mc * 0.6);
        m = max(m, mc);
    }
    float baseArc = smoothstep(0.0012 + aa, 0.0012 - aa, abs(r - R + 0.007)) * inArc;
    vec3 col = c * (m + exp(-max(abs(ly - len * 0.5) - len * 0.5, 0.0) / 0.006) * 0.12 * step(abs(lx), bw)) + spColor(sx, 0.4) * baseArc * 0.6;
    return vec4(col, max(m, baseArc * 0.6));
}

// Level rings: one arc per frequency band whose length follows its level.
vec4 levelRings(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float fn = floor(clamp(uSpLayers, 1.0, 8.0));
    float R = uSpRadius;
    float stepR = uSpHeight / fn;
    float i = floor((r - R) / stepR + 0.5);
    if (i < 0.0 || i >= fn) return vec4(0.0);
    float rc = R + i * stepR;
    float halfW = (max(0.003, stepR * (1.0 - uSpGap) * 0.85) + uSpThick) * 0.5;
    float dr = abs(r - rc);
    if (dr > halfW + 0.02) return vec4(0.0);
    float v = 0.0;
    for (int j = 0; j < 4; j++) v += specSmooth((i + (float(j) + 0.5) / 4.0) / fn, 0.0);
    v = clamp(v * 0.25 * 1.15, 0.0, 1.0);
    float a01 = fract(atan(q.x, q.y) / TAU + 1.0);
    float len = clamp(0.02 + 0.96 * v, 0.0, 0.995);
    float da = a01 > len ? min(a01 - len, 1.0 - a01) * TAU * rc : 0.0;
    float d = length(vec2(dr, da));
    float aa = px() * 1.2;
    float arc = smoothstep(halfW + aa, halfW - aa, d);
    float track = smoothstep(halfW + aa, halfW - aa, dr);
    float k = fn > 1.0 ? i / (fn - 1.0) : 0.0;
    vec3 c = uSpColor == 0 ? grad(k) : spColor(k, v);
    vec3 col = c * 0.1 * track * (1.0 - arc) + c * (0.8 + 0.5 * v) * arc;
    col += c * exp(-max(d - halfW, 0.0) / 0.006) * 0.25 * (1.0 - arc);
    return vec4(col, max(arc, track * 0.25));
}

// Copies of the radial spectrum that fly outward on each kick.
vec3 echoRings(vec2 p) {
    vec2 q = rot(-uSpRot) * (p - uSpCenter);
    float r = length(q);
    float ang = atan(q.x, q.y);
    float x = uSpMirror > 0.5 ? abs(ang) / PI : ang / TAU + 0.5;
    vec3 col = vec3(0.0);
    for (int k = 0; k < 3; k++) {
        float age = uKickAge[k];
        if (age > 0.75) continue;
        float back = min(age * 40.0, uSpecHist - 4.0);
        float v = specSmooth(x, back);
        float rc = (uSpRadius + uSpHeight * pow(v, 1.25) + uSpThick) * (1.0 + age * 1.5);
        float w = 0.0015 + age * 0.006;
        float a = uKickStr[k] * exp(-age * 3.6) * uSpEcho;
        col += spColor(x, v) * (smoothstep(w + px(), 0.0, abs(r - rc)) + exp(-abs(r - rc) / (w * 4.0)) * 0.3) * a * 1.4;
    }
    return col;
}

void main() {
    vec2 p = centered(vUv);
    vec4 c = vec4(0.0);
    if (uStyle == 0) c = radialBars(p);
    else if (uStyle == 1) c = radialWave(p);
    else if (uStyle == 2) c = linearBars(p);
    else if (uStyle == 3) c = linearWave(p);
    else if (uStyle == 4) c = oscilloscope(p);
    else if (uStyle == 5) c = circleScope(p);
    else if (uStyle == 6) { outColor = terrain(p) * uSpOpacity; return; }
    else if (uStyle == 7) c = centerBars(p);
    else if (uStyle == 8) c = ledBlocks(p);
    else if (uStyle == 9) c = dotMatrix(p);
    else if (uStyle == 10) c = specLine(p);
    else if (uStyle == 11) c = hudRings(p);
    else if (uStyle == 12) c = liquidOrb(p);
    else if (uStyle == 13) c = ribbons(p);
    else if (uStyle == 14) c = waveformBars(p);
    else if (uStyle == 15) { outColor = ridges(p) * uSpOpacity; return; }
    else if (uStyle == 16) c = spectrogram(p);
    else if (uStyle == 17) c = petals(p);
    else if (uStyle == 18) c = arcBars(p);
    else if (uStyle == 19) c = levelRings(p);
    if (uSpEcho > 0.001 && (uStyle == 0 || uStyle == 1 || uStyle == 5 || uStyle == 17)) c.rgb += echoRings(p);
    outColor = vec4(c.rgb * uSpOpacity, c.a * uSpOpacity);
}`,iv=`${zt}
uniform sampler2D uLogo;
uniform float uHasLogo;
uniform vec2 uLogoSize;
uniform vec2 uCtr;
uniform float uCtrR;
uniform float uRing;
uniform float uRingGlow;
uniform float uCtrSpin;
uniform float uShockRings;
uniform float uShape;
uniform float uVinylSpin;
uniform vec2 uJelly;
uniform float uJellyRot;

vec3 logoSample(vec2 lq, float halfSize) {
    float ia = uLogoSize.x / max(uLogoSize.y, 1.0);
    vec2 sc = ia > 1.0 ? vec2(1.0 / ia, 1.0) : vec2(1.0, ia);
    vec2 luv = lq / (2.0 * halfSize) * sc + 0.5;
    luv.y = 1.0 - luv.y;
    return texture(uLogo, luv).rgb;
}

vec3 emblem(vec2 q, float R) {
    float r = length(q);
    float a = atan(q.y, q.x);
    float rays = 0.5 + 0.5 * sin(a * 12.0 + uSpin * 2.0 + uCtrSpin);
    vec3 c = mix(vec3(0.015, 0.015, 0.03), uColB * 0.3, smoothstep(0.0, R, r));
    c += uColA * pow(rays, 10.0) * 0.1 * smoothstep(R * 0.3, R, r);
    c += mix(uColA, uColC, 0.3) * exp(-r / (R * 0.22)) * 0.3 * (0.3 + uBass + uKick);
    c += uColA * exp(-abs(r - R * 0.72) / 0.002) * 0.25 * (0.4 + uKick);
    return c;
}

void main() {
    vec2 p = centered(vUv);
    vec2 q = rot(uJellyRot) * (p - uCtr) / uJelly;
    float r = length(q);
    float aa = px() * 1.2;
    float R = uCtrR;
    float sd;
    vec3 inner;
    if (uShape > 1.5) {
        // spinning vinyl record, the logo is the label
        sd = r - R;
        float label = R * 0.42;
        vec2 rq = rot(uVinylSpin) * q;
        float ang = atan(rq.y, rq.x);
        float grooveZone = smoothstep(label * 1.02, label * 1.12, r) * smoothstep(R, R * 0.965, r);
        float grooves = 0.5 + 0.5 * sin(r / R * 300.0 + sin(ang * 3.0) * 0.5);
        vec3 vinyl = vec3(0.02, 0.02, 0.025) + vec3(0.035) * grooves * grooveZone;
        float gaps = smoothstep(0.004, 0.0, abs(r - R * 0.68)) + smoothstep(0.004, 0.0, abs(r - R * 0.83));
        vinyl *= 1.0 - gaps * 0.6;
        float a0 = atan(q.y, q.x);
        float sheen = pow(max(0.0, cos(2.0 * (a0 - 0.8))), 16.0) + 0.6 * pow(max(0.0, cos(2.0 * (a0 + 2.2))), 28.0);
        vinyl += mix(vec3(0.6, 0.7, 1.0), uColA, 0.45) * sheen * 0.26 * (0.55 + 0.7 * uKick) * grooveZone;
        vinyl += vec3(0.22) * smoothstep(0.004, 0.0, abs(r - R * 0.985));
        if (r < label * 1.02) {
            vec3 lab = uHasLogo > 0.5 ? logoSample(rq, label) : emblem(rq * (R / label), R) + uColB * 0.15;
            vinyl = mix(vinyl, lab, smoothstep(label * 1.02, label * 0.99, r));
            vinyl = mix(vinyl, vec3(0.0), smoothstep(R * 0.03 + aa, R * 0.03 - aa, r));
        }
        inner = vinyl;
    } else if (uShape > 0.5) {
        // square cover art with slightly rounded corners
        float hsq = R * 0.9;
        vec2 d = abs(q) - vec2(hsq) + R * 0.06;
        sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - R * 0.06;
        inner = uHasLogo > 0.5 ? logoSample(q, hsq) : emblem(q, R);
    } else {
        sd = r - R;
        inner = uHasLogo > 0.5 ? logoSample(rot(uCtrSpin) * q, R) : emblem(q, R);
    }
    float disc = smoothstep(aa, -aa, sd);
    vec3 col = inner * disc;
    float alpha = disc;
    if (uRing > 0.001) {
        float rw = uRing * 0.008 + 0.0015;
        float d = abs(sd - rw * 0.5);
        float ringM = smoothstep(rw * 0.5 + aa, rw * 0.5 - aa, d);
        vec3 rc = grad(0.5 + 0.5 * sin(atan(q.y, q.x) + uTime * 0.6));
        col = mix(col, rc * (1.0 + 0.8 * uKick), ringM);
        alpha = max(alpha, ringM);
        col += rc * exp(-d / (0.006 + uRingGlow * 0.03)) * uRingGlow * (0.3 + 0.9 * uKick) * (1.0 - disc) * 0.6;
    }
    if (uShockRings > 0.001) {
        for (int k = 0; k < 4; k++) {
            float age = uKickAge[k];
            float rr = age * 0.75;
            float w = 0.0015 + age * 0.012;
            float a = uKickStr[k] * exp(-age * 3.2) * uShockRings;
            float d = abs(sd - rr);
            col += mix(uColA, uColC, float(k) / 3.0) * smoothstep(w + aa, 0.0, d) * a;
        }
    }
    outColor = vec4(col, alpha);
}`,cv=`${zt}
uniform sampler2D uTextTex;
uniform vec2 uTextPos;
uniform vec2 uTextHalf;
uniform float uTextScale;
uniform float uGlitchT;
uniform float uGlitchSeed;
uniform float uTextAlpha;
uniform int uAnim;
uniform float uAnimAmt;
uniform vec4 uGlyphA[64];
uniform vec4 uGlyphB[64];
uniform int uGlyphCount;
uniform vec2 uTexPx;
uniform float uLineH;
uniform float uReveal;
uniform float uDropB;

// Per-letter animation: offset in texture pixels (y down), scale, angle, alpha.
void glyphAnim(int i, out vec2 off, out float sc, out float ang, out float alpha) {
    vec4 b = uGlyphB[i];
    float ci = b.x;
    float n = max(b.z, 1.0);
    float sd = b.w;
    float A = uAnimAmt;
    float H = uLineH;
    off = vec2(0.0);
    sc = 1.0;
    ang = 0.0;
    alpha = 1.0;
    if (uAnim == 1) {
        // wave riding the bar
        off.y = -A * 0.24 * H * sin(TAU * (uBar * 2.0 - ci / n * 0.85));
        ang = A * 0.06 * cos(TAU * (uBar * 2.0 - ci / n * 0.85));
    } else if (uAnim == 2) {
        // each kick sends a hop through the word
        float hop = 0.0;
        for (int k = 0; k < 4; k++) {
            float a = uKickAge[k] - ci * 0.024;
            if (a > 0.0 && a < 0.26) hop = max(hop, uKickStr[k] * sin(a / 0.26 * PI));
        }
        off.y = -A * 0.45 * H * hop;
        sc = 1.0 + A * 0.14 * hop;
    } else if (uAnim == 3) {
        // aggressive jitter, louder on kicks
        float fr = floor(uTime * 24.0);
        vec2 r = hash22(vec2(sd * 91.0, fr)) - 0.5;
        off = r * A * H * (0.04 + 0.32 * uKick);
        ang = (hash21(vec2(sd * 17.0, fr)) - 0.5) * A * 0.5 * uKick;
    } else if (uAnim == 4) {
        // neon sign: random letters flicker, kicks power it up
        float fr = floor(uTime * 15.0);
        float h = hash21(vec2(sd * 37.0, fr));
        float faulty = step(0.78, hash11(sd * 13.0));
        float on = step(0.2 + 0.55 * faulty, h) * (0.6 + 0.4 * h);
        alpha = mix(1.0, on, A * (0.35 + 0.65 * faulty));
        alpha = max(alpha, uKick * 0.95);
    } else if (uAnim == 5) {
        // letters fly apart on drops and snap back
        vec2 dir = normalize(hash22(vec2(sd * 7.0, 3.0)) - 0.5 + 1e-4);
        float e = uDropB;
        off = dir * A * H * 2.4 * e;
        ang = (hash11(sd * 23.0) - 0.5) * 3.2 * A * e;
        sc = 1.0 + 0.35 * A * e;
        float hop = uKickStr[0] * max(0.0, 1.0 - uKickAge[0] / 0.2);
        off.y -= A * 0.16 * H * hop;
    }
    if (uReveal < 1.0) {
        float idx = float(i) / max(float(uGlyphCount), 1.0);
        float rv = clamp((uReveal * 1.35 - idx) * 5.0, 0.0, 1.0);
        alpha *= rv;
        sc *= 0.55 + 0.45 * rv + 0.28 * sin(rv * PI);
        off.y += (1.0 - rv) * H * 0.35;
    }
}

void main() {
    vec2 p = centered(vUv);
    vec2 q = (p - uTextPos) / uTextScale;
    vec2 tuv = q / (uTextHalf * 2.0) + 0.5;
    float seed = uGlitchSeed;
    if (uGlitchT > 0.001) {
        float row = floor(tuv.y * 10.0);
        float h = hash21(vec2(row, seed));
        if (h < uGlitchT * 0.6) tuv.x += (hash21(vec2(row + 3.1, seed)) - 0.5) * 0.12 * uGlitchT;
    }
    bool animated = uGlyphCount > 0 && (uAnim > 0 || uReveal < 1.0);
    float lim = animated ? 0.75 : 0.0;
    if (tuv.x < -lim || tuv.x > 1.0 + lim || tuv.y < -lim || tuv.y > 1.0 + lim) { outColor = vec4(0.0); return; }
    vec2 cuv = vec2(tuv.x, 1.0 - tuv.y);
    if (animated) {
        vec2 P = cuv * uTexPx;
        vec4 c = vec4(0.0);
        for (int i = 0; i < 64; i++) {
            if (i >= uGlyphCount) break;
            vec4 a = uGlyphA[i];
            vec2 lo = a.xz * uTexPx;
            vec2 hi = a.yw * uTexPx;
            vec2 ctr = (lo + hi) * 0.5;
            vec2 off;
            float sc;
            float ang;
            float al;
            glyphAnim(i, off, sc, ang, al);
            if (al <= 0.001) continue;
            vec2 L = ctr + rot(-ang) * (P - ctr - off) / max(sc, 0.05);
            if (L.x < lo.x || L.x > hi.x || L.y < lo.y || L.y > hi.y) continue;
            vec4 g = texture(uTextTex, L / uTexPx) * al;
            if (g.a > c.a) c = g;
        }
        outColor = c * uTextAlpha;
        return;
    }
    vec4 c = texture(uTextTex, cuv);
    float split = uGlitchT * 0.012;
    if (split > 0.0005) {
        float aR = texture(uTextTex, cuv + vec2(split, 0.0)).a;
        float aB = texture(uTextTex, cuv - vec2(split, 0.0)).a;
        vec3 fr = vec3(1.0, 0.1, 0.25) * aR * (1.0 - c.a);
        vec3 fb = vec3(0.1, 0.6, 1.0) * aB * (1.0 - c.a);
        outColor = vec4(c.rgb + (fr + fb) * 0.8, max(c.a, max(aR, aB) * 0.6)) * uTextAlpha;
        return;
    }
    outColor = c * uTextAlpha;
}`,uv=`${zt}
uniform float uCrowd;
uniform float uCrowdH;
float sdBox2(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}
float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
    return length(pa - ba * h);
}
// one row of people; returns signed distance (negative inside)
float crowdRow(vec2 p, float rowSeed, float scale, float baseY) {
    float spacing = 0.06 * scale;
    float x = p.x / spacing + rowSeed * 0.37;
    float id = floor(x);
    float d = 1e9;
    for (int k = -1; k <= 1; k++) {
        float cid = id + float(k);
        float h = hash11(cid * 1.37 + rowSeed * 17.0);
        float h2 = hash11(cid * 3.11 + rowSeed * 5.0);
        float cx = (cid + 0.5 + (h2 - 0.5) * 0.5 - rowSeed * 0.37) * spacing;
        float jump = uKick * step(0.45, h2) * (0.012 + 0.02 * h) * scale + uBeatPulse * 0.004 * scale;
        float by = baseY + (h - 0.5) * 0.02 * scale + jump;
        vec2 q = vec2(p.x - cx, p.y - by);
        float headR = 0.0125 * scale * (0.9 + 0.25 * h2);
        float dHead = length(q - vec2(0.0, headR * 0.4)) - headR;
        float dBody = sdBox2(q - vec2(0.0, -0.06 * scale), vec2(0.024 * scale, 0.055 * scale), 0.014 * scale);
        float dPerson = min(dHead, dBody);
        if (h > 0.5) {
            float sway = sin(uBeat * TAU + h * 9.0) * 0.006 + sin(uTime * 1.3 + h * 20.0) * 0.003;
            vec2 sh = vec2(0.017, -0.016) * scale;
            vec2 hand = sh + vec2(0.012 + sway / scale, 0.072) * scale;
            dPerson = min(dPerson, sdSeg(q, sh, hand) - 0.0042 * scale);
            dPerson = min(dPerson, length(q - hand) - 0.006 * scale);
            if (h > 0.78) {
                vec2 sh2 = vec2(-sh.x, sh.y);
                vec2 hand2 = sh2 + vec2(-0.012 + sway / scale, 0.072) * scale;
                dPerson = min(dPerson, sdSeg(q, sh2, hand2) - 0.0042 * scale);
                dPerson = min(dPerson, length(q - hand2) - 0.006 * scale);
            }
        }
        d = min(d, dPerson);
    }
    // the crowd continues below the shoulders
    d = min(d, p.y - (baseY - 0.075 * scale));
    return d;
}
void main() {
    vec2 p = centered(vUv);
    vec2 hs = halfSize();
    float bottom = -hs.y;
    float aa = px() * 1.2;
    float hgt = uCrowdH;
    // back row (smaller, lit a little), then front row
    float dBack = crowdRow(p, 1.0, 0.8 * (0.85 + hgt), bottom + (0.12 + 0.1 * hgt));
    float dFront = crowdRow(p, 0.0, 1.05 * (0.85 + hgt), bottom + (0.05 + 0.07 * hgt));
    float aBack = smoothstep(aa, -aa, dBack);
    float aFront = smoothstep(aa, -aa, dFront);
    vec3 rimCol = mix(uColA, uColC, 0.5 + 0.5 * sin(p.x * 3.0 + uTime * 0.5));
    float rimB = smoothstep(-0.004, 0.0, dBack) * aBack;
    float rimF = smoothstep(-0.003, 0.0, dFront) * aFront;
    vec3 back = vec3(0.025, 0.025, 0.04) + rimCol * rimB * (0.25 + 0.6 * uKick);
    vec3 front = vec3(0.0) + rimCol * rimF * (0.15 + 0.4 * uKick);
    vec3 col = back * aBack * (1.0 - aFront) + front * aFront;
    float a = max(aBack, aFront) * uCrowd;
    outColor = vec4(col * uCrowd, a);
}`,fv=`${zt}
uniform sampler2D uImg;
uniform vec2 uImgPos;
uniform vec2 uImgHalf;
uniform float uImgOpacity;
void main() {
    vec2 p = centered(vUv);
    vec2 q = (p - uImgPos) / (uImgHalf * 2.0) + 0.5;
    if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) { outColor = vec4(0.0); return; }
    q.y = 1.0 - q.y;
    vec4 c = texture(uImg, q);
    float a = c.a * uImgOpacity;
    outColor = vec4(c.rgb * a, a);
}`,dv=`${zt}
uniform float uProgress;
uniform float uPrY;
uniform float uPrThick;
uniform vec3 uPrColor;
uniform float uPrGlow;
void main() {
    vec2 p = centered(vUv);
    vec2 hs = halfSize();
    float x = (p.x + hs.x * 0.9) / (hs.x * 1.8);
    float d = abs(p.y - uPrY);
    float aa = px();
    float inX = step(0.0, x) * step(x, 1.0);
    float line = smoothstep(uPrThick * 0.5 + aa, uPrThick * 0.5 - aa, d) * inX;
    float filled = step(x, uProgress);
    vec3 col = uPrColor * line * mix(0.18, 1.0, filled);
    float head = exp(-length(vec2((x - uProgress) * hs.x * 1.8, d)) / (0.004 + 0.01 * uKick)) * uPrGlow;
    col += uPrColor * head * inX;
    col += uPrColor * exp(-d / (uPrThick * 3.0)) * 0.25 * uPrGlow * filled * inX;
    outColor = vec4(col, line * mix(0.25, 1.0, filled));
}`,hv=`#version 300 es
layout(location=0) in vec2 aCorner;
layout(location=1) in vec4 aA;
layout(location=2) in vec4 aB;
uniform vec2 uRes;
out vec2 vLocal;
out float vAlpha;
out float vColT;
out float vStretch;
out float vShape;
void main() {
    vec2 dir = length(aB.xy) > 1e-6 ? normalize(aB.xy) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);
    float size = aA.z;
    float shape = floor(aB.w / 10.0);
    float stretch = aB.z;
    vec2 off;
    if (shape > 0.5 && shape < 1.5) {
        // confetti: a rectangle that flips (stretch = |cos(flip)|)
        off = dir * aCorner.x * size * 1.5 + nrm * aCorner.y * size * max(0.12, stretch);
        vStretch = 0.0;
    } else if (shape > 4.5 && shape < 5.5) {
        // petal: flips like confetti but keeps more of its width
        off = dir * aCorner.x * size * 1.4 + nrm * aCorner.y * size * max(0.2, stretch);
        vStretch = 0.0;
    } else if (shape > 1.5) {
        // bubbles, snowflakes, hearts, notes: a rotated square (dir = local x)
        off = (dir * aCorner.x + nrm * aCorner.y) * size;
        vStretch = 0.0;
    } else {
        off = dir * aCorner.x * size * (1.0 + stretch) + nrm * aCorner.y * size;
        vStretch = stretch;
    }
    vec2 pos = aA.xy + off;
    vec2 hs = 0.5 * uRes / min(uRes.x, uRes.y);
    gl_Position = vec4(pos / hs, 0.0, 1.0);
    vLocal = aCorner;
    vAlpha = aA.w;
    vColT = aB.w - shape * 10.0;
    vShape = shape;
}`,pv=`#version 300 es
precision highp float;
in vec2 vLocal;
in float vAlpha;
in float vColT;
in float vStretch;
in float vShape;
out vec4 outColor;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform int uPColor;
vec3 fireRamp(float t) {
    vec3 c = mix(vec3(0.8, 0.1, 0.0), vec3(1.0, 0.5, 0.05), smoothstep(0.0, 0.5, t));
    return mix(c, vec3(1.0, 0.92, 0.6), smoothstep(0.5, 1.0, t));
}
float dot2(vec2 v) { return dot(v, v); }
float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
}
float sdHeart(vec2 p) {
    p.x = abs(p.x);
    if (p.y + p.x > 1.0) return sqrt(dot2(p - vec2(0.25, 0.75))) - 0.35355339;
    return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}
float fill(float d) {
    float aa = max(fwidth(d), 1e-4);
    return smoothstep(aa, -aa, d);
}
void main() {
    float x = vLocal.x;
    float y = vLocal.y;
    vec2 l = vLocal;
    float shape;
    if (vShape > 5.5) {
        // eighth note: tilted oval head, stem and flag
        vec2 hc = l - vec2(-0.3, -0.55);
        float cs = cos(0.4), sn = sin(0.4);
        vec2 hq = vec2(cs * hc.x + sn * hc.y, -sn * hc.x + cs * hc.y) / vec2(0.3, 0.2);
        float d = (length(hq) - 1.0) * 0.2;
        d = min(d, sdSeg(l, vec2(-0.02, -0.5), vec2(-0.02, 0.8)) - 0.06);
        d = min(d, sdSeg(l, vec2(-0.02, 0.8), vec2(0.32, 0.5)) - 0.07);
        d = min(d, sdSeg(l, vec2(0.32, 0.5), vec2(0.3, 0.14)) - 0.06);
        shape = fill(d) + exp(-max(d, 0.0) * 14.0) * 0.25;
    } else if (vShape > 4.5) {
        // petal: widest a little past the middle, a pale centre vein
        float wdt = 0.62 * sqrt(max(0.0, 1.0 - x * x)) * (0.85 + 0.2 * x);
        shape = fill(abs(y) - wdt) * (0.75 + 0.35 * (1.0 - abs(y) / max(wdt, 1e-3)));
    } else if (vShape > 3.5) {
        float d = sdHeart(l * 0.62 + vec2(0.0, 0.55));
        shape = fill(d) + exp(-max(d, 0.0) * 12.0) * 0.35;
    } else if (vShape > 2.5) {
        // six-armed snowflake with side branches
        float r = length(l);
        float a = atan(l.y, l.x);
        float seg = 1.0471976;
        float am = mod(a + seg * 0.5, seg) - seg * 0.5;
        vec2 u = vec2(cos(am), sin(am)) * r;
        float d = sdSeg(u, vec2(0.0), vec2(0.85, 0.0)) - 0.06;
        d = min(d, sdSeg(u, vec2(0.45, 0.0), vec2(0.68, 0.2)) - 0.045);
        d = min(d, sdSeg(u, vec2(0.45, 0.0), vec2(0.68, -0.2)) - 0.045);
        d = min(d, r - 0.16);
        shape = fill(d) + exp(-r * r * 3.0) * 0.25;
    } else if (vShape > 1.5) {
        // soap bubble: thin rim, a highlight and a faint body
        float r = length(l);
        float rd = (r - 0.8) / 0.09;
        shape = exp(-rd * rd) * 0.8 + exp(-dot2(l - vec2(-0.32, 0.34)) * 30.0) * 0.9 + smoothstep(0.85, 0.6, r) * 0.08;
    } else if (vShape > 0.5) {
        shape = smoothstep(1.0, 0.78, max(abs(x), abs(y)));
    } else if (vStretch > 0.05) {
        float along = smoothstep(-1.0, 0.6, x) * smoothstep(1.0, 0.7, x);
        shape = exp(-y * y * 5.0) * along;
    } else {
        float d2 = x * x + y * y;
        shape = exp(-d2 * 4.5) + 0.6 * exp(-d2 * 18.0);
    }
    vec3 c;
    if (uPColor == 1) c = vec3(1.0);
    else if (uPColor == 2) c = fireRamp(vColT);
    else {
        float t = fract(vColT) * 3.0;
        c = t < 1.0 ? mix(uColA, uColB, t) : t < 2.0 ? mix(uColB, uColC, t - 1.0) : mix(uColC, uColA, t - 2.0);
        c = mix(c, vec3(1.0), vShape > 0.5 && vShape < 1.5 ? 0.04 : vShape > 1.5 ? 0.15 : 0.25);
    }
    float a = shape * vAlpha;
    outColor = vec4(c * a, 0.0);
}`,mv=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uAmt;
void main() { outColor = texture(uTex, vUv) * uAmt; }`,gv=`${zt}
uniform sampler2D uPrev;
uniform float uDecay;
uniform float uFbZoom;
uniform float uFbRot;
void main() {
    vec2 p = centered(vUv);
    p = rot(uFbRot) * p / uFbZoom;
    vec2 uv = p / (uRes / min(uRes.x, uRes.y)) + 0.5;
    vec4 c = texture(uPrev, uv);
    float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
    // soft cap so long trails never wash the frame out
    vec3 col = c.rgb * uDecay;
    float m = max(col.r, max(col.g, col.b));
    col *= m > 0.9 ? (0.9 + 0.6 * tanh((m - 0.9) / 0.6)) / m : 1.0;
    outColor = vec4(col, c.a * uDecay) * inside;
}`,vv=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uPrefilter;
uniform float uThreshold;
vec3 tap(vec2 o) { return texture(uTex, vUv + o * uTexel).rgb; }
vec3 prefilter(vec3 c) {
    float br = max(c.r, max(c.g, c.b));
    float knee = 0.25;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-4);
    float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
    return c * contrib;
}
void main() {
    vec3 a = tap(vec2(-2.0, 2.0)), b = tap(vec2(0.0, 2.0)), c = tap(vec2(2.0, 2.0));
    vec3 d = tap(vec2(-2.0, 0.0)), e = tap(vec2(0.0, 0.0)), f = tap(vec2(2.0, 0.0));
    vec3 g = tap(vec2(-2.0, -2.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(2.0, -2.0));
    vec3 j = tap(vec2(-1.0, 1.0)), k = tap(vec2(1.0, 1.0)), l = tap(vec2(-1.0, -1.0)), m = tap(vec2(1.0, -1.0));
    vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
    if (uPrefilter > 0.5) col = prefilter(col);
    outColor = vec4(min(col, vec3(64.0)), 1.0);
}`,xv=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uWeight;
void main() {
    vec3 s = texture(uTex, vUv + vec2(-1.0, 1.0) * uTexel).rgb
        + texture(uTex, vUv + vec2(0.0, 1.0) * uTexel).rgb * 2.0
        + texture(uTex, vUv + vec2(1.0, 1.0) * uTexel).rgb
        + texture(uTex, vUv + vec2(-1.0, 0.0) * uTexel).rgb * 2.0
        + texture(uTex, vUv).rgb * 4.0
        + texture(uTex, vUv + vec2(1.0, 0.0) * uTexel).rgb * 2.0
        + texture(uTex, vUv + vec2(-1.0, -1.0) * uTexel).rgb
        + texture(uTex, vUv + vec2(0.0, -1.0) * uTexel).rgb * 2.0
        + texture(uTex, vUv + vec2(1.0, -1.0) * uTexel).rgb;
    outColor = vec4(s / 16.0 * uWeight, 1.0);
}`,yv=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uStep;
uniform float uGain;
uniform float uKnee;
void main() {
    vec3 c = vec3(0.0);
    float wsum = 0.0;
    for (int i = -4; i <= 4; i++) {
        float w = exp(-float(i * i) / 9.0);
        vec3 s = texture(uTex, vUv + vec2(float(i) * uStep * uTexel.x, 0.0)).rgb;
        // first pass keeps only the brightest cores so streaks stay thin and sparse
        if (uKnee > 0.0) s = max(s - uKnee, vec3(0.0)) * 1.8;
        c += s * w;
        wsum += w;
    }
    outColor = vec4(c / wsum * uGain, 1.0);
}`,kv=`${zt}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomAmt;
uniform sampler2D uFlare;
uniform float uFlareAmt;
uniform float uZoomBlur;
uniform vec2 uZbCenter;
uniform vec3 uFlareTint;

uniform float uCA;
uniform float uGlitch;
uniform float uGlitchSeed;
uniform float uShock;
uniform vec2 uShockCenter;
uniform float uFlash;
uniform vec3 uFlashColor;
uniform float uVignette;
uniform float uGrain;
uniform float uScan;
uniform float uVhs;
uniform float uPixel;
uniform float uOldFilm;
uniform float uExposure;
uniform float uContrast;
uniform float uSaturation;
uniform float uFade;
uniform float uLetterbox;
uniform vec2 uShake;
uniform float uShakeRot;
uniform float uZoom;
uniform float uFrame;

vec3 tonemap(vec3 c) {
    float m = max(c.r, max(c.g, c.b));
    float k = 0.8;
    if (m <= k) return c;
    float nm = k + (1.0 - k) * tanh((m - k) / (1.0 - k));
    return c * (nm / m);
}

void main() {
    vec2 s = uRes / min(uRes.x, uRes.y);
    vec2 p = (vUv - 0.5) * s;
    p = rot(uShakeRot) * p / uZoom + uShake;

    // shockwave ripple from recent kicks
    if (uShock > 0.001) {
        vec2 d = p - uShockCenter;
        float r = length(d);
        vec2 n = r > 1e-4 ? d / r : vec2(0.0);
        for (int k = 0; k < 4; k++) {
            float age = uKickAge[k];
            float rr = age * 1.25;
            float x = r - rr;
            float amp = uShock * uKickStr[k] * exp(-age * 3.5) * 0.035;
            p -= n * amp * x * 40.0 * exp(-x * x * 90.0);
        }
    }

    vec2 uv = p / s + 0.5;

    if (uGlitch > 0.001) {
        float rows = mix(6.0, 36.0, hash11(uGlitchSeed));
        float row = floor(uv.y * rows);
        float h = hash21(vec2(row, uGlitchSeed));
        if (h < uGlitch * 0.55) uv.x += (hash21(vec2(row, uGlitchSeed + 1.7)) - 0.5) * 0.16 * uGlitch;
        vec2 blk = floor(uv * vec2(14.0, 8.0));
        if (uGlitch > 0.05 && hash21(blk + uGlitchSeed * 3.1) < uGlitch * 0.07) uv += (hash22(blk + uGlitchSeed) - 0.5) * 0.08 * min(1.0, uGlitch * 3.0);
    }

    // VHS: wobbly lines, a tracking band that drifts down and noise at the bottom edge
    float vhsLine = floor(vUv.y * 240.0);
    float vhsT = floor(uTime * 30.0);
    float vhsBand = 0.0;
    if (uVhs > 0.001) {
        // the tracking band comes and goes like on a worn tape
        vhsBand = smoothstep(0.025, 0.0, abs(vUv.y - (1.0 - fract(uTime * 0.045)))) * smoothstep(0.55, 0.8, vnoise(vec2(uTime * 0.3, 1.7)));
        uv.x += (hash21(vec2(vhsLine, vhsT)) - 0.5) * 0.0016 * uVhs;
        uv.x += (hash21(vec2(vhsLine * 1.37, vhsT + 7.0)) - 0.5) * 0.014 * uVhs * vhsBand;
        uv.x += smoothstep(0.03, 0.0, vUv.y) * (0.006 + 0.02 * hash21(vec2(vhsLine, vhsT + 3.0))) * uVhs;
    }

    // chunky pixels: snap the lookup to a coarse grid (square cells on any aspect)
    if (uPixel > 0.001) {
        float cs = mix(0.0025, 0.022, uPixel);
        vec2 pp = (uv - 0.5) * s;
        pp = (floor(pp / cs) + 0.5) * cs;
        uv = pp / s + 0.5;
    }

    vec2 dir = (uv - 0.5);
    float ca = uCA * 0.01 + uGlitch * 0.012;
    vec3 col;
    col.r = texture(uScene, uv + dir * ca).r;
    col.g = texture(uScene, uv).g;
    col.b = texture(uScene, uv - dir * ca).b;
    if (uZoomBlur > 0.001) {
        // radial motion blur towards the centre: the frame "punches" on kicks
        vec2 dz = uv - uZbCenter;
        vec3 acc = vec3(0.0);
        float wsum = 0.0;
        for (int i = 0; i < 10; i++) {
            float k = float(i) / 9.0;
            float w = 1.0 - k * 0.55;
            acc += texture(uScene, uv - dz * k * uZoomBlur * 0.14).rgb * w;
            wsum += w;
        }
        col = mix(col, acc / wsum, min(1.0, uZoomBlur * 4.0));
    }
    if (uVhs > 0.001) {
        // soft, smeared picture with colour bleeding to the sides
        float o = 0.003 * uVhs;
        vec3 smear = (texture(uScene, uv + vec2(o, 0.0)).rgb + texture(uScene, uv - vec2(o, 0.0)).rgb + col) / 3.0;
        vec3 bleed = vec3(texture(uScene, uv + vec2(o * 1.8, 0.0)).r, smear.g, texture(uScene, uv - vec2(o * 1.8, 0.0)).b);
        col = mix(col, bleed, min(1.0, uVhs * 1.2));
    }
    vec3 bl;
    bl.r = texture(uBloom, uv + dir * ca * 1.5).r;
    bl.g = texture(uBloom, uv).g;
    bl.b = texture(uBloom, uv - dir * ca * 1.5).b;
    col += bl * uBloomAmt;
    if (uFlareAmt > 0.001) col += texture(uFlare, uv).rgb * uFlareTint * uFlareAmt;
    col += uFlashColor * uFlash;

    col *= uExposure;
    col = tonemap(col);
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(l), col, uSaturation);
    col = (col - 0.5) * uContrast + 0.5;
    if (uVhs > 0.001) {
        float l2 = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, mix(vec3(l2), col, 0.78) * vec3(1.05, 0.98, 0.9) + 0.03, uVhs * 0.8);
        float stat = hash21(vec2(floor(vUv.x * uRes.x * 0.5), vhsLine * 3.1) + fract(uTime * 13.7) * 97.0);
        col += ((stat - 0.5) * 0.18 + 0.025) * uVhs * vhsBand;
        col = mix(col, vec3(stat * 0.8), smoothstep(0.025, 0.0, vUv.y) * 0.7 * uVhs);
        col *= 1.0 - 0.1 * uVhs * (0.5 + 0.5 * sin(vUv.y * uRes.y * PI * 0.5));
    }

    // fewer colour levels with the pixel look (8-bit palette feel)
    if (uPixel > 0.001) {
        float lv = mix(40.0, 5.0, pow(uPixel, 1.5));
        col = floor(col * lv + 0.5) / lv;
    }

    // old film: sepia tint, exposure flicker, vertical scratches and dust specks
    if (uOldFilm > 0.001) {
        float fr = floor(uTime * 18.0);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, lum * vec3(1.08, 0.94, 0.74), 0.7 * uOldFilm);
        col *= 1.0 + (hash11(fr * 1.7) - 0.5) * 0.14 * uOldFilm;
        for (int i = 0; i < 2; i++) {
            float fi = float(i);
            float h = hash11(fr * 3.1 + fi * 7.7);
            if (h < 0.5) continue;
            float sx = hash11(fr * 5.3 + fi * 1.9);
            float d = abs(vUv.x - sx) * uRes.x / max(1.0, uRes.y / 720.0);
            float wob = 0.6 + 0.4 * sin(vUv.y * 30.0 + h * 9.0);
            col = mix(col, vec3(0.9, 0.86, 0.75), smoothstep(1.3, 0.0, d) * 0.45 * uOldFilm * wob);
        }
        vec2 dg = vUv * vec2(s.x / s.y, 1.0) * 40.0;
        vec2 did = floor(dg);
        if (hash21(did + fr * 13.1) > 0.996) {
            vec2 o = hash22(did + fr) * 0.6 + 0.2;
            col *= 1.0 - smoothstep(0.14, 0.04, length(fract(dg) - o)) * 0.75 * uOldFilm;
        }
    }

    vec2 vq = vUv - 0.5;
    vq.x *= mix(1.0, s.x / s.y, 0.5);
    float vig = smoothstep(0.95, 0.25, length(vq) * 1.25);
    col *= mix(1.0, vig, min(1.0, uVignette * (1.0 + 0.35 * uKick)));

    if (uScan > 0.001) col *= 1.0 - uScan * 0.3 * (0.5 + 0.5 * sin(vUv.y * 540.0 * PI));
    if (uGrain > 0.001) col += (hash21(vUv * uRes + fract(uFrame * 0.6180339) * 917.0) - 0.5) * uGrain * 0.16;

    float lb = uLetterbox * 0.12;
    if (abs(vUv.y - 0.5) > 0.5 - lb) col = vec3(0.0);

    col *= uFade;
    outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,th=`
uniform float uBgSpeed;
uniform float uBgScale;
uniform float uBgDetail;
uniform float uBgTwist;
uniform float uBgBright;
uniform float uBgReact;
uniform sampler2D uImage;
uniform vec2 uImageSize;
uniform float uHasImage;
uniform float uImgBlur;
uniform float uImgDim;
uniform float uImgZoom;
uniform float uImgRot;
uniform float uImgKaleido;
uniform vec2 uImgShift;
`,nh=`
vec3 lasers(vec2 p, float count, float spread, float amount) {
    vec2 hs = halfSize();
    vec3 col = vec3(0.0);
    float haze = 0.55 + 0.45 * fbm3(p * 2.5 + vec2(uTime * 0.07, -uTime * 0.03));
    int n = int(count);
    for (int i = 0; i < 16; i++) {
        if (i >= n) break;
        float fi = float(i);
        float side = (fi + 0.5) / count;
        vec2 o = vec2((side - 0.5) * hs.x * 1.7, -hs.y - 0.04);
        float ph = hash11(fi * 3.17 + 1.0) * TAU;
        float sweep = (side - 0.5) * spread + sin(uBar * TAU + ph) * 0.32 * spread * (0.4 + 0.6 * uIntensity);
        vec2 dir = vec2(sin(sweep), cos(sweep));
        vec2 d = p - o;
        float along = dot(d, dir);
        if (along < 0.0) continue;
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float w = 0.0016 + along * 0.0035;
        float core = exp(-perp * perp / (w * w));
        float glow = exp(-perp / (w * 7.0)) * 0.22;
        float fade = exp(-along * 0.45);
        float pattern = step(0.3, hash11(floor(uBeatN) * 1.7 + fi * 7.1));
        float gate = mix(1.0, pattern, 0.65) * (0.3 + 0.7 * max(uBeatPulse, uKick));
        vec3 c = pal(side * 0.55 + uTime * 0.03);
        col += c * (core + glow) * fade * gate * haze;
    }
    return col * amount;
}

vec3 fireRamp(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c = mix(vec3(0.0), vec3(0.75, 0.04, 0.0), smoothstep(0.0, 0.35, t));
    c = mix(c, vec3(1.0, 0.42, 0.02), smoothstep(0.3, 0.65, t));
    c = mix(c, vec3(1.0, 0.88, 0.55), smoothstep(0.65, 1.0, t));
    return c;
}

vec3 fire(vec2 p, float height, float amount) {
    vec2 hs = halfSize();
    float y = p.y + hs.y;
    float H = height * (0.5 + 0.35 * uBass + 0.55 * uKick + 0.7 * uDrop + 0.4 * uBuild);
    float tongue = fbm3(vec2(p.x * 4.5, uTime * 0.7));
    float Hx = H * (0.45 + 1.1 * tongue);
    vec2 q = vec2(p.x * 4.0, y * 3.0 - uTime * 2.2);
    float n = fbm(q + vec2(0.0, fbm3(q * 0.7 + uTime * 0.3) * 1.5));
    float n2 = fbm(q * 2.3 + vec2(3.1, -uTime * 1.3));
    float shape = (Hx - y) / max(Hx, 1e-3) + (n - 0.5) * 1.2 + (n2 - 0.5) * 0.5;
    float flame = smoothstep(0.0, 1.0, shape);
    float jets = 0.0;
    for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float xi = (fi - 1.5) / 1.5 * hs.x * 0.72;
        float act = mod(floor(uBeatN) + fi, 2.0) < 1.0 ? 1.0 : 0.45;
        float jh = uKick * act * (0.5 + 0.5 * uDrop) * (0.2 + height) * 1.6;
        float jx = (p.x - xi) / (0.035 + y * 0.12);
        float wx = exp(-jx * jx);
        float jn = fbm3(vec2((p.x - xi) * 8.0, y * 4.0 - uTime * 6.0));
        jets += wx * smoothstep(jh, 0.0, y - (jn - 0.5) * 0.18) * step(0.002, jh);
    }
    float t = clamp(flame + jets, 0.0, 1.5);
    return fireRamp(t) * t * amount * 1.3;
}

vec3 smoke(vec2 p, float amount) {
    vec2 hs = halfSize();
    vec2 q = p * 1.5 + vec2(uTime * 0.05, -uTime * 0.01);
    float n = fbm(q + vec2(fbm3(q + uTime * 0.04), 0.0));
    float low = smoothstep(0.8, -0.6, p.y / hs.y);
    float dens = smoothstep(0.38, 0.95, n) * (0.35 + 0.65 * low);
    vec3 tint = mix(uColB, uColA, n) * 0.45 + 0.12;
    return tint * dens * amount * (0.35 + 0.45 * uKick + 0.35 * uEnergy);
}
`,wv={image:`
vec3 sampleImage(vec2 q) {
    vec2 hs = halfSize();
    float ia = uImageSize.x / max(uImageSize.y, 1.0);
    vec2 ih = vec2(ia, 1.0) * 0.5;
    float s = max(hs.x / ih.x, hs.y / ih.y);
    vec2 iuv = q / (ih * s) * 0.5 + 0.5;
    iuv.y = 1.0 - iuv.y;
    if (uImgBlur < 0.01) return texture(uImage, iuv).rgb;
    float lod = uImgBlur * 6.5;
    vec2 texel = exp2(lod) / uImageSize;
    vec3 c = vec3(0.0);
    for (int i = -1; i <= 1; i++)
        for (int j = -1; j <= 1; j++)
            c += textureLod(uImage, iuv + vec2(float(i), float(j)) * texel * 0.7, lod).rgb;
    return c / 9.0;
}
vec3 background(vec2 uv, vec2 p) {
    if (uHasImage < 0.5) {
        float r = length(p);
        return mix(uColB * 0.35, uColA * 0.03, smoothstep(0.0, 0.9, r)) * (0.8 + 0.4 * uBass);
    }
    vec2 q = rot(uImgRot) * p / uImgZoom + uImgShift;
    if (uImgKaleido > 1.5) {
        float a = atan(q.y, q.x) + uSpin * 0.2;
        float r = length(q);
        float seg = TAU / uImgKaleido;
        a = mod(a, seg);
        a = abs(a - seg * 0.5);
        q = vec2(cos(a), sin(a)) * r;
    }
    vec3 c = sampleImage(q);
    return c * (1.0 - uImgDim) * (1.0 + uKick * 0.22 * uBgReact) * uBgBright * 1.25;
}`,stage:`
float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.04, vec3(0.004, 0.004, 0.008), smoothstep(-hs.y, hs.y, p.y));
    float haze = 0.4 + 0.6 * fbm3(p * 2.2 + vec2(uTime * 0.05, -uTime * 0.02));
    float aa = px() * 1.5;

    // LED wall behind the stage
    vec2 wallC = vec2(0.0, hs.y * 0.1);
    vec2 wallH = vec2(hs.x * 0.64, hs.y * 0.44);
    vec2 wq = p - wallC;
    float dWall = sdBox(wq, wallH);
    if (dWall < 0.0) {
        float cells = mix(36.0, 96.0, uBgScale);
        vec2 g = wq / (2.0 * wallH.y) * cells;
        vec2 cell = floor(g);
        vec2 fc = fract(g) - 0.5;
        vec2 cc = (cell + 0.5) / cells * 2.0 * wallH.y;
        float rr = length(cc);
        float rings = 0.0;
        for (int k = 0; k < 4; k++) {
            float age = uKickAge[k];
            float d = rr - age * 0.55;
            rings += uKickStr[k] * exp(-d * d * 140.0) * exp(-age * 1.4);
        }
        float stripes = 0.5 + 0.5 * sin((cc.x + cc.y) * 16.0 - uMove * 2.5);
        float rays = 0.5 + 0.5 * sin(atan(cc.y, cc.x) * 8.0 + uSpin * 2.0);
        float pattern = mix(stripes, rays, uBgDetail);
        pattern = smoothstep(0.35, 0.95, pattern);
        float content = pattern * (0.12 + 0.38 * uEnergy) * (1.0 + 0.8 * uDrop) + rings * 1.2;
        vec3 lc = pal(rr * 0.7 + uTime * 0.04 + content * 0.15);
        float led = smoothstep(0.5, 0.28, length(fc));
        col += lc * content * led * 0.6 + vec3(0.012, 0.013, 0.02) * led;
    }
    col += pal(0.15) * exp(-abs(dWall) / 0.004) * 0.12 * (0.5 + uKick);

    // stage deck and floor glow
    float deckY = -hs.y * 0.42;
    col = mix(col, vec3(0.006, 0.006, 0.01), smoothstep(deckY + aa, deckY - aa, p.y));
    col += pal(0.3) * exp(-abs(p.y - deckY) / 0.01) * 0.2 * (0.4 + uBass);

    // truss with moving heads
    float trussY = hs.y * 0.84;
    float tb = p.y - trussY;
    float chords = smoothstep(0.0035, 0.0, abs(abs(tb) - 0.022));
    float lattice = smoothstep(0.004, 0.0, abs(fract((p.x + tb) * 20.0) - 0.5) / 20.0) * step(abs(tb), 0.022);
    float trussM = max(chords, lattice);
    col = mix(col, vec3(0.05, 0.055, 0.07) + uColA * 0.03, trussM * 0.95);

    int n = int(mix(4.0, 10.0, uBgDetail));
    float fn = float(n);
    for (int i = 0; i < 10; i++) {
        if (i >= n) break;
        float fi = float(i);
        float side = (fi + 0.5) / fn;
        vec2 o = vec2((side - 0.5) * hs.x * 1.75, trussY - 0.035);
        float pan = (side - 0.5) * 0.7 + sin(uBar * TAU * 0.5 + fi * 1.3) * 0.5 * (0.35 + uBgTwist);
        vec2 dir = vec2(sin(pan), -cos(pan));
        vec2 d = p - o;
        float along = dot(d, dir);
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float w = 0.006 + max(along, 0.0) * 0.09;
        float beam = exp(-perp * perp / (w * w)) * smoothstep(0.0, 0.04, along) * exp(-max(along, 0.0) * 0.8);
        float gate = (0.2 + 0.8 * max(uBeatPulse, uKick)) * (mod(floor(uBeatN) + fi, 2.0) < 1.0 ? 1.0 : 0.5);
        vec3 bc = pal(side * 0.5 + uTime * 0.02);
        col += bc * beam * gate * haze * 0.55;
        col += mix(bc, vec3(1.0), 0.6) * exp(-length(d) / 0.006) * (0.4 + gate);
    }
    return col * uBgBright * 1.2;
}`,tunnel:`
vec3 background(vec2 uv, vec2 p) {
    p = rot(uSpin * 0.25) * p;
    p += vec2(sin(uTime * 0.37), cos(uTime * 0.29)) * 0.05 * uBgTwist;
    float sides = floor(mix(3.0, 9.0, uBgDetail));
    float a = atan(p.y, p.x);
    float r = length(p);
    float seg = TAU / sides;
    float pr = max(r * cos(mod(a, seg) - seg * 0.5), 1e-4);
    float sc = mix(1.2, 5.0, uBgScale);
    float z = 0.25 / pr;
    float depth = z + uMove;
    float u = a / seg + uBgTwist * z * 0.12;
    vec2 tc = vec2(u, depth * sc);
    vec2 cell = floor(tc);
    vec2 f = fract(tc);
    float dRing = min(f.y, 1.0 - f.y) / sc * pr * pr / 0.25;
    float dEdge = min(f.x, 1.0 - f.x) * seg * pr;
    float w = 0.0022;
    float ringI = exp(-dRing / w) + 0.3 * exp(-dRing / (w * 7.0));
    float edgeI = exp(-dEdge / w) * 0.7 + 0.15 * exp(-dEdge / (w * 8.0));
    vec3 rc = pal(cell.y * 0.13 + uTime * 0.02);
    float pulse = 0.35 + 0.6 * uEnergy + 1.5 * uKick * exp(-z * 0.1);
    float panel = step(0.86, hash21(cell + floor(uBeatN * 0.5))) * (0.3 + uHigh);
    float fog = smoothstep(0.0, 0.2, pr);
    float far = exp(-z * 0.035);
    float face = mod(cell.x, 2.0);
    vec3 wall = pal(cell.x / sides * 0.5 + 0.15) * (0.035 + 0.03 * face) * (0.6 + 0.6 * uBass);
    vec3 col = (wall + rc * ringI * pulse + uColB * edgeI * (0.35 + 0.8 * uMid)) * fog * far;
    col += pal(hash21(cell) + 0.3) * panel * 0.25 * fog * far;
    col += uColA * exp(-r * 11.0) * (0.12 + 0.3 * uBass + 0.45 * uKick);
    return col * uBgBright * 1.35;
}`,warp:`
vec3 background(vec2 uv, vec2 p) {
    p = rot(uSpin * 0.1) * p;
    float r = length(p);
    float a = atan(p.y, p.x);
    vec3 col = vec3(0.0);
    float density = mix(40.0, 170.0, uBgScale);
    for (int L = 0; L < 4; L++) {
        float fl = float(L);
        float n = floor(density * (0.6 + 0.3 * fl));
        float t = (a / TAU + 0.5) * n;
        float cell = floor(t);
        float fx = fract(t) - 0.5;
        float h = hash21(vec2(cell, fl * 13.0 + 1.0));
        float h2 = hash21(vec2(cell * 1.7, fl * 7.0 + 3.0));
        float spd = 0.2 + 0.4 * h2;
        float z = fract(h * 11.0 + uMove * spd * (0.6 + fl * 0.25));
        float sr = 0.02 + pow(z, 2.2) * 1.7;
        float len = (0.01 + 0.32 * pow(z, 2.0)) * (0.3 + 0.6 * uEnergy + 0.9 * uKick) * mix(0.5, 1.6, uBgDetail);
        float ad = abs(fx) * TAU / n * r;
        float w = 0.001 + 0.0032 * z;
        float tail = smoothstep(sr - len, sr, r) * (1.0 - smoothstep(sr, sr + 0.004, r));
        float star = exp(-ad * ad / (w * w)) * tail;
        float present = step(0.45, h2);
        col += mix(vec3(1.0), pal(h + fl * 0.25), 0.55) * star * present * (0.4 + z * 1.5);
    }
    col += mix(uColA, uColB, 0.5) * exp(-r * 4.0) * (0.12 + 0.45 * uBass);
    col += uColC * 0.07 * fbm3(p * 3.0 + uMove * 0.1);
    return col * uBgBright * 1.3;
}`,lasers:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.05, vec3(0.0), smoothstep(-hs.y, hs.y, p.y));
    col += lasers(p, floor(mix(4.0, 14.0, uBgDetail)), mix(0.6, 2.2, uBgScale), 1.0);
    // second fan from the top, mirrored and offset in time
    vec2 pt = vec2(p.x, -p.y);
    col += lasers(rot(0.0) * pt + vec2(0.0, 0.0), floor(mix(3.0, 8.0, uBgDetail)), mix(0.4, 1.4, uBgScale), 0.45 * uBgTwist);
    col += smoke(p, 0.35);
    return col * uBgBright * 1.2;
}`,hex:`
vec4 hexCoord(vec2 p) {
    const vec2 s = vec2(1.0, 1.7320508);
    vec4 hC = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
    vec4 h = vec4(p - hC.xy * s, p - (hC.zw + 0.5) * s);
    return dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec4(h.xy, hC.xy) : vec4(h.zw, hC.zw + 0.5);
}
float hexEdge(vec2 p) { p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
vec3 background(vec2 uv, vec2 p) {
    float sc = mix(5.0, 18.0, uBgScale);
    vec2 pp = rot(uSpin * 0.05) * p;
    // slight perspective tilt
    pp.y *= 1.0 + uBgTwist * 0.6 * pp.y;
    vec2 q = pp * sc;
    vec4 h = hexCoord(q);
    float e = hexEdge(h.xy);
    vec2 cc = h.zw * vec2(1.0, 1.7320508) / sc;
    float cellR = length(cc);
    float rnd = hash21(h.zw);
    float wave = 0.0;
    for (int k = 0; k < 4; k++) {
        float age = uKickAge[k];
        float rr = age * mix(0.7, 2.2, uBgSpeed);
        float d = cellR - rr;
        wave += uKickStr[k] * exp(-d * d * 30.0) * exp(-age * 1.3);
    }
    float sparkle = step(0.97 - uHigh * 0.06, hash21(h.zw + floor(uTime * 6.0)));
    float dE = (0.5 - e) / sc;
    float edge = exp(-dE / 0.0022) * 0.85 + exp(-dE / 0.012) * 0.2;
    float fill = smoothstep(0.5, 0.25, e);
    vec3 c = pal(rnd * 0.25 + cellR * 0.4 - uTime * 0.03);
    vec3 col = c * edge * (0.12 + 0.45 * uEnergy + 0.7 * wave) + c * fill * (wave * 0.7 + sparkle * 0.5 * uBgDetail);
    col *= smoothstep(1.8, 0.1, cellR) + 0.12;
    return col * uBgBright * 1.3;
}`,grid:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float horizon = 0.04;
    vec3 col = mix(uColB * 0.3, uColA * 0.02, smoothstep(horizon, hs.y, p.y));
    vec2 sp = p - vec2(0.0, horizon + 0.17);
    float sr = 0.21 * (1.0 + 0.05 * uKick);
    float aa = px() * 1.5;
    float sun = smoothstep(sr + aa, sr - aa, length(sp));
    float stripes = step(0.45, fract(sp.y * 26.0 + uTime * 0.5));
    sun *= mix(1.0, stripes, smoothstep(0.06, -0.16, sp.y));
    col = mix(col, mix(uColC, uColA, smoothstep(-0.2, 0.22, sp.y)) * (0.9 + 0.4 * uBass), sun * step(horizon, p.y));
    col += uColC * exp(-length(sp) * 5.0) * 0.22 * step(horizon, p.y);
    float d = horizon - p.y;
    float ceilY = horizon + 0.42;
    bool isFloor = d > 0.0;
    bool isCeil = uBgDetail > 0.5 && p.y > ceilY;
    if (isFloor || isCeil) {
        float dd = isFloor ? d : (p.y - ceilY);
        float z = 0.16 / dd;
        float sc = mix(1.5, 5.0, uBgScale);
        vec2 g = vec2(p.x * z * sc + sin(uTime * 0.3) * uBgTwist * z * 0.3, z * sc + uMove * 2.0);
        vec2 f = abs(fract(g) - 0.5);
        vec2 fw = fwidth(g) + 1e-5;
        vec2 dl = (0.5 - f) / fw * px();
        float line = exp(-dl.x / 0.0016) + exp(-dl.y / 0.0016) + 0.25 * (exp(-dl.x / 0.008) + exp(-dl.y / 0.008));
        float fog = exp(-z * 0.1);
        vec3 gc = mix(uColA, uColC, 0.5 + 0.5 * sin(floor(g.y) * 0.7));
        col += gc * line * fog * (0.45 + 0.9 * uKick + 0.4 * uEnergy);
    }
    col += uColC * exp(-abs(p.y - horizon) * 28.0) * (0.35 + uBass * 0.6);
    return col * uBgBright;
}`,nebula:`
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.05) * p * mix(1.0, 3.2, uBgScale);
    float t = uMove * 0.15;
    vec2 w = vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3 - t)));
    vec2 w2 = vec2(fbm(q + 3.5 * w + vec2(1.7, 9.2) + t * 0.5), fbm(q + 3.5 * w + vec2(8.3, 2.8)));
    float n = fbm(q + 3.5 * w2);
    vec3 col = mix(uColA * 0.06, uColB, smoothstep(0.25, 0.95, n));
    col = mix(col, uColC, smoothstep(0.55, 1.1, length(w2)) * 0.55);
    col *= 0.3 + 1.1 * n * n * (0.6 + uBass * 0.7 + uKick * 0.5);
    float st = pow(hash21(floor(uv * uRes / 2.0)), 400.0) * (0.5 + uHigh);
    col += vec3(st) * mix(0.3, 1.0, uBgDetail);
    return col * uBgBright * 1.2;
}`,plasma:`
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.08) * p * mix(1.5, 5.0, uBgScale);
    float t = uMove * 0.5;
    q += vec2(fbm3(q + t * 0.2), fbm3(q - t * 0.2)) * uBgTwist * 1.5;
    float v = sin(q.x * 1.3 + t) + sin(q.y * 1.7 - t * 1.2) + sin((q.x + q.y) * 0.9 + t * 0.7) + sin(length(q) * 2.5 - t * 1.5 + uBass * 2.0);
    v *= 0.25;
    float bands = 0.5 + 0.5 * sin(v * PI * mix(1.0, 5.0, uBgDetail) + uKick);
    vec3 col = pal(v * 0.5 + 0.5 + uTime * 0.02) * (0.25 + 0.75 * bands);
    return col * (0.35 + uEnergy * 0.45 + uKick * 0.35) * uBgBright * 1.2;
}`,kaleido:`
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.12) * p;
    float segs = floor(mix(4.0, 14.0, uBgDetail));
    float a = atan(q.y, q.x);
    float r = length(q);
    float s = TAU / segs;
    a = abs(mod(a, s) - s * 0.5);
    q = vec2(cos(a), sin(a)) * r;
    vec2 z = q * mix(1.2, 3.5, uBgScale);
    vec3 col = vec3(0.0);
    vec2 c = vec2(0.92 + 0.08 * sin(uMove * 0.3), 0.62 + 0.08 * cos(uMove * 0.21)) * (1.0 + 0.04 * uBass + 0.03 * uKick);
    for (int i = 0; i < 9; i++) {
        z = abs(z) / max(dot(z, z), 1e-3) - c;
        col += pal(float(i) * 0.09 + uTime * 0.04 + r) * exp(-length(z) * mix(2.6, 1.6, uBgTwist)) * 0.3;
    }
    col = col * col * 1.8;
    return col * (0.55 + 0.9 * uKick + 0.35 * uEnergy) * uBgBright;
}`,matrix:`
// One layer of falling glyph columns. Glyphs are random 5x7 dot patterns.
vec3 glyphRain(vec2 p, float cols, float seed, float speedMul) {
    vec2 hs = halfSize();
    float ch = 2.0 * hs.y / cols;
    vec2 g = vec2(p.x / (ch * 0.66), p.y / ch) + vec2(seed * 31.0, 0.0);
    vec2 id = floor(g);
    vec2 f = fract(g);
    float cs = hash11(id.x * 1.37 + seed * 3.1);
    float trail = mix(7.0, 26.0, uBgDetail) * (0.6 + 0.8 * hash11(id.x * 7.7 + seed));
    float span = trail + cols * (0.5 + cs);
    float head = uMove * (5.0 + 9.0 * cs) * speedMul + cs * 500.0;
    float d = mod(head + id.y, span);
    if (d > trail) return vec3(0.0);
    float lum = pow(1.0 - d / trail, 2.0);
    float isHead = 1.0 - smoothstep(0.0, 1.2, d);
    vec2 gq = floor(f * vec2(5.0, 7.0));
    gq.x = min(gq.x, 4.0 - gq.x);
    float change = floor(uTime * (1.0 + 5.0 * hash21(id + seed)) + hash21(id + 4.0) * 10.0);
    float on = step(0.52, hash21(gq + id * 13.7 + change * 1.31 + seed));
    vec2 inner = abs(fract(f * vec2(5.0, 7.0)) - 0.5);
    float pix = smoothstep(0.5, 0.25, max(inner.x, inner.y));
    float margin = step(0.1, f.x) * step(f.x, 0.9) * step(0.08, f.y) * step(f.y, 0.92);
    vec3 c = mix(uColA, vec3(0.85, 1.0, 0.9), isHead * 0.75);
    return c * lum * on * pix * margin * (1.0 + isHead);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.035, vec3(0.0), smoothstep(-hs.y, hs.y, p.y));
    float cols = floor(mix(26.0, 80.0, uBgScale));
    col += glyphRain(p, cols * 1.9, 7.0, 0.6) * 0.28;
    col += glyphRain(p, cols, 0.0, 1.0) * (0.75 + 0.5 * uBgReact * uKick + 0.3 * uEnergy);
    return col * uBgBright;
}`,sunburst:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(mix(8.0, 32.0, uBgDetail));
    float swirl = uBgTwist * 2.5 * log(r + 0.08);
    float s = sin((a + uSpin * 0.3 + swirl) * n);
    float fw = fwidth(s) * 1.5 + 1e-4;
    float ray = smoothstep(-fw, fw, s - 0.15 * uBgReact * uKick);
    ray = mix(0.5, ray, smoothstep(0.0, 0.06, r));
    vec3 col = mix(uColB * 0.22, uColA * 0.42, ray);
    col *= 0.3 + 0.7 * exp(-r * mix(0.4, 1.8, uBgScale));
    col += uColC * exp(-r * 5.0) * (0.35 + 0.5 * uBgReact * uBass);
    // soft rings that run outward on each kick
    for (int k = 0; k < 2; k++) {
        float d = r - uKickAge[k] * 0.9;
        col += uColC * exp(-d * d * 220.0) * uKickStr[k] * exp(-uKickAge[k] * 2.5) * 0.25 * uBgReact;
    }
    return col * uBgBright;
}`,city:`
// One row of buildings. Returns coverage; light gets windows, signs and roof lights.
float skyline(vec2 p, float dens, float base, float hMax, float seed, float scroll, out vec3 light) {
    light = vec3(0.0);
    float x = p.x * dens + scroll + seed * 17.0;
    float id = floor(x);
    float f = fract(x);
    float h1 = hash11(id * 1.31 + seed);
    float h2 = hash11(id * 2.73 + seed * 3.0);
    float h3 = hash11(id * 0.57 + seed * 7.0);
    float w = 0.62 + 0.34 * h2;
    float x0 = (1.0 - w) * h3;
    float e = dens * px() * 0.8;
    float top = base + hMax * (0.2 + 0.8 * h1 * h1);
    float inX = smoothstep(x0 - e, x0 + e, f) * smoothstep(x0 + w + e, x0 + w - e, f);
    float body = inX * smoothstep(top + px(), top - px(), p.y);
    // antenna with a blinking red light on the tall ones
    if (h1 > 0.72) {
        float ax = x0 + w * 0.5;
        float ant = smoothstep(e * 1.5, 0.0, abs(f - ax)) * step(top, p.y) * step(p.y, top + 0.05 * hMax / 0.4);
        body = max(body, ant);
        vec2 tip = vec2((f - ax) / dens, p.y - top - 0.05 * hMax / 0.4);
        float blink = step(0.5, fract(uTime * 0.7 + h2));
        light += vec3(1.0, 0.08, 0.05) * exp(-dot(tip, tip) / 0.000012) * blink;
    }
    if (body < 0.01) return 0.0;
    float bx = (f - x0) / w;
    float colsN = floor(3.0 + h2 * 5.0);
    vec2 wg = vec2(bx * colsN, (top - p.y) * dens * 10.0 - 0.4);
    vec2 wid = floor(wg);
    vec2 wf = fract(wg);
    float win = smoothstep(0.18, 0.28, wf.x) * smoothstep(0.82, 0.72, wf.x) * smoothstep(0.25, 0.35, wf.y) * smoothstep(0.85, 0.75, wf.y) * step(0.0, wg.y);
    float litP = 0.22 + 0.3 * uBgDetail + 0.2 * uEnergy * uBgReact;
    float flick = floor(uTime * 0.12 + hash21(wid + id) * 9.0);
    float lit = step(1.0 - litP, hash21(wid + vec2(id * 7.0, seed) + flick * 0.37));
    vec3 wc = mix(vec3(1.0, 0.78, 0.45), pal(h1 + seed * 0.3), 0.35);
    light += wc * win * lit * (0.4 + 0.6 * hash21(wid + 3.0)) * (0.8 + 0.4 * uBass * uBgReact);
    // vertical neon sign on some buildings, flashing with the beat
    if (h3 > 0.72) {
        float sx = abs(bx - 0.5);
        float sy = (top - p.y) / max(top - base, 1e-3);
        float neon = smoothstep(0.08, 0.05, sx) * step(0.08, sy) * step(sy, 0.45);
        float on = 0.55 + 0.45 * max(uBeatPulse, uKick * uBgReact);
        light += pal(h2 * 2.0 + 0.5) * neon * on * 1.4;
    }
    return body;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uMove * 0.02;
    vec3 sky = mix(uColB * 0.32 + uColC * 0.05, vec3(0.004, 0.004, 0.012), smoothstep(-hs.y * 0.6, hs.y, p.y));
    // big soft moon
    vec2 mp = p - vec2(hs.x * 0.45, hs.y * 0.55);
    float mr = 0.09;
    sky = mix(sky, mix(uColC, vec3(1.0), 0.6) * 0.95, smoothstep(mr + px() * 1.5, mr - px() * 1.5, length(mp)));
    sky += uColC * exp(-length(mp) * 6.0) * 0.18;
    float st = pow(hash21(floor(uv * uRes / 2.5)), 500.0) * smoothstep(0.0, 0.6, p.y / hs.y);
    vec3 col = sky + vec3(st) * 0.6;
    float sc = mix(0.7, 1.4, uBgScale);
    vec3 light;
    float m = skyline(p, 9.0 / sc, -0.12 * hs.y, 0.38, 1.0, t * 0.5, light);
    vec3 fog = uColB * 0.16 + uColC * 0.03;
    col = mix(col, fog + light * 0.45, m);
    m = skyline(p, 6.0 / sc, -0.3 * hs.y, 0.48, 2.0, t, light);
    col = mix(col, fog * 0.45 + light * 0.75, m);
    m = skyline(p, 3.6 / sc, -0.5 * hs.y, 0.55, 3.0, t * 1.8, light);
    col = mix(col, vec3(0.006, 0.006, 0.012) + light, m);
    // glow over the street
    col += uColA * exp(-(p.y + hs.y) * 9.0) * (0.12 + 0.25 * uBass * uBgReact);
    return col * uBgBright;
}`,aurora:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.03 + 0.2 * uBgSpeed) + uMove * 0.01 * uBgReact;
    vec3 col = mix(uColB * 0.07 + vec3(0.002, 0.005, 0.014), vec3(0.0, 0.0, 0.004), smoothstep(-hs.y, hs.y, p.y));
    vec2 sg = floor(uv * uRes / 2.5);
    float st = pow(hash21(sg), 260.0) * (0.55 + 0.45 * sin(uTime * 2.0 + hash21(sg + 7.0) * 40.0));
    col += vec3(st) * 0.9 * smoothstep(-0.5, 0.4, p.y / hs.y);
    float sc = mix(0.5, 1.6, uBgScale);
    float lift = uBgReact * (0.5 * uEnergy + 0.35 * uKick);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float x = p.x * sc * (1.0 + fi * 0.35) + fi * 3.7;
        float yc = hs.y * (0.05 + 0.2 * fi - 0.05) + (fbm3(vec2(x * 0.7 + t * (0.6 + fi * 0.25), fi * 5.0 + t * 0.2)) - 0.5) * 0.6 * (0.5 + uBgTwist);
        float d = p.y - yc;
        float h = mix(0.18, 0.55, uBgDetail) * (1.0 + lift);
        float body = smoothstep(-0.025, 0.01, d) * exp(-max(d, 0.0) / h);
        float rays = 0.35 + 0.65 * fbm3(vec2(x * 16.0 + t * 3.0, fi * 9.0 + t * 0.5));
        float edge = exp(-abs(d) / 0.018);
        vec3 c = mix(uColA, uColC, smoothstep(0.0, h * 1.5, d));
        float amt = (0.4 + 0.45 * uBgReact * uMid + 0.3 * uBgReact * uBass) * (1.0 - fi * 0.25);
        col += c * (body * rays * 0.5 + edge * rays * 0.35) * amt;
    }
    // dark mountains along the bottom
    float ridge = -hs.y * 0.62 + (fbm3(vec2(p.x * 1.6 + 3.0, 1.0)) - 0.5) * 0.22 + (vnoise(vec2(p.x * 9.0, 2.0)) - 0.5) * 0.025;
    float mnt = smoothstep(ridge + px() * 1.5, ridge - px() * 1.5, p.y);
    col = mix(col, vec3(0.004, 0.006, 0.012) + uColA * 0.012, mnt);
    col += uColA * 0.05 * exp(-abs(p.y - ridge) * 40.0) * (1.0 - mnt);
    return col * uBgBright;
}`,stars:`
float starLayer(vec2 q, float cells, float seed) {
    vec2 g = q * cells;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash21(id + seed);
    if (h < 0.5) return 0.0;
    vec2 o = (hash22(id + seed * 1.7) - 0.5) * 0.6;
    float d = length(f - o);
    float size = 0.05 + 0.09 * pow(hash21(id + seed + 3.1), 4.0);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + 3.0 * hash21(id + 9.0)) + h * 50.0);
    return exp(-d * d / (size * size)) * tw * pow((h - 0.5) * 2.0, 3.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.2, vec3(0.002, 0.003, 0.012), smoothstep(-hs.y, hs.y * 0.8, p.y));
    // the sky turns slowly around a pole above the frame
    vec2 q = rot(uTime * 0.004 * (0.3 + uBgSpeed)) * (p - vec2(0.0, hs.y * 1.6));
    float dens = mix(0.6, 1.6, uBgScale);
    float stars = starLayer(q, 18.0 * dens, 1.0) + starLayer(q, 34.0 * dens, 2.0) * 0.7 + starLayer(q, 60.0 * dens, 3.0) * 0.45;
    col += mix(vec3(0.75, 0.85, 1.0), uColC, 0.25) * stars * (0.9 + 0.4 * uHigh * uBgReact);
    // milky way band
    vec2 mq = rot(-0.5) * q;
    float band = exp(-mq.y * mq.y * 9.0);
    float n = fbm(mq * 3.0 + vec2(3.0, 1.0));
    col += mix(uColB, uColC, n) * band * smoothstep(0.35, 0.9, n) * 0.4 * uBgDetail;
    col += vec3(starLayer(mq, 120.0, 5.0)) * band * 0.5 * uBgDetail;
    // a shooting star every few seconds
    float slot = floor(uTime / 3.5);
    float age = uTime - slot * 3.5;
    float hs1 = hash11(slot * 1.37 + 0.5);
    if (hs1 < 0.35 + 0.5 * uIntensity && age < 0.9) {
        vec2 a = vec2((hash11(slot * 2.1) - 0.3) * hs.x * 1.6, hs.y * (0.3 + 0.6 * hash11(slot * 3.3)));
        vec2 dir = normalize(vec2(-0.8 - 0.4 * hash11(slot * 5.1), -0.45));
        vec2 head = a + dir * age * 0.9;
        vec2 d = p - head;
        float along = dot(d, -dir);
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float tail = smoothstep(0.25, 0.0, along) * step(0.0, along);
        col += vec3(0.9, 0.95, 1.0) * exp(-perp / 0.0015) * tail * (1.0 - age / 0.9) * 1.5;
    }
    // faint horizon glow
    col += uColA * exp(-(p.y + hs.y) * 4.0) * (0.08 + 0.2 * uBass * uBgReact);
    return col * uBgBright;
}`,ocean:`
vec3 oceanSky(vec2 p, float hz, float sunR) {
    vec2 hs = halfSize();
    float h01 = clamp((p.y - hz) / (hs.y - hz), 0.0, 1.0);
    vec3 sky = mix(uColA * 0.85, uColB * 0.35, pow(h01, 0.55));
    sky = mix(sky, vec3(0.012, 0.01, 0.035), smoothstep(0.55, 1.0, h01) * 0.7);
    float cl = fbm(vec2(p.x * 1.2 + uTime * 0.01, p.y * 9.0));
    sky = mix(sky, mix(uColC, uColB, 0.5) * 0.55, smoothstep(0.55, 0.8, cl) * 0.5 * smoothstep(0.02, 0.2, h01) * uBgDetail);
    vec2 sp = p - vec2(0.0, hz + sunR * 0.8);
    float sun = smoothstep(sunR + px() * 1.5, sunR - px() * 1.5, length(sp));
    sky = mix(sky, mix(uColC, vec3(1.0, 0.95, 0.85), 0.5), sun);
    sky += uColC * exp(-length(sp) * 4.0) * 0.4;
    return sky;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float hz = -hs.y * 0.1;
    float sunR = 0.12 * (1.0 + 0.05 * uBgReact * uBass);
    if (p.y > hz) return oceanSky(p, hz, sunR) * uBgBright;
    float d = hz - p.y;
    float z = 0.08 / (d + 0.004);
    float t = uTime * (0.15 + 0.6 * uBgSpeed);
    float sc = mix(0.6, 1.8, uBgScale);
    vec2 sq = vec2(p.x * z * sc, z * sc * 0.35 - t * 0.3);
    float w = fbm3(sq * vec2(1.5, 4.0) + vec2(t * 0.15, 0.0));
    float w2 = vnoise(sq * vec2(4.0, 12.0) + vec2(0.0, -t));
    float wave = (w - 0.5) + (w2 - 0.5) * 0.4;
    // the reflection of the sky, broken up by the waves
    vec2 rp = vec2(p.x + wave * 0.03 * (1.0 + d * 4.0), hz + d * (1.0 + 0.6 * uBgTwist) + wave * 0.06 * d);
    vec3 refl = oceanSky(rp, hz, sunR);
    vec3 sea = uColB * 0.05 + vec3(0.0, 0.01, 0.025);
    float fres = 0.35 + 0.55 * exp(-d * 4.0);
    vec3 col = mix(sea, refl * 0.75, fres);
    // sun glitter column
    float glit = step(0.72 - 0.15 * uBgReact * uHigh, w2) * exp(-abs(p.x + wave * 0.02) / (0.03 + d * 0.5)) * exp(-d * 2.0);
    col += mix(uColC, vec3(1.0), 0.6) * glit * (0.7 + 0.5 * uBgReact * uKick);
    // a thin bright line at the horizon
    col += uColC * exp(-d * 120.0) * 0.25;
    return col * uBgBright;
}`,clouds:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.006 + 0.05 * uBgSpeed) + uMove * 0.004 * uBgReact;
    vec3 col = mix(uColA * 0.6, uColB * 0.42, smoothstep(-hs.y, hs.y * 0.8, p.y));
    vec2 sp = p - vec2(hs.x * 0.4, hs.y * 0.35);
    col += uColC * exp(-length(sp) * 2.6) * (0.3 + 0.25 * uBgReact * uBass);
    float sc = mix(0.7, 2.2, uBgScale);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 q = p * sc * (1.0 + fi * 0.55) * vec2(0.7, 1.4) + vec2(t * (1.0 + fi * 0.9) + fi * 13.0, fi * 4.0);
        float n = fbm(q + vec2(fbm3(q * 0.5 + t), 0.0) * 0.7);
        float cover = smoothstep(0.62 - 0.18 * uBgDetail, 0.9, n);
        float lit = fbm3(q - normalize(sp + 1e-4) * 0.25);
        vec3 shade = mix(uColB * 0.45, uColA * 0.35, 0.4) + 0.03;
        vec3 cc = mix(shade, mix(uColC, vec3(1.0, 0.94, 0.9), 0.45) * 0.8, smoothstep(0.35, 0.85, n - lit + 0.6));
        col = mix(col, cc * (0.72 + 0.12 * fi), cover * (0.6 + 0.15 * fi));
    }
    return col * uBgBright;
}`,rain:`
// Out-of-focus street lights behind the glass. blur 1 = soft, 0 = sharp.
vec3 glassLights(vec2 p, float blur) {
    vec2 hs = halfSize();
    float low = smoothstep(hs.y, -hs.y * 0.7, p.y);
    vec3 col = mix(uColB * 0.1 + 0.008, uColB * 0.2 + uColC * 0.06, low);
    float gy = (p.y + hs.y * 0.35) * 3.0;
    col += uColC * 0.06 * exp(-gy * gy);
    for (int L = 0; L < 3; L++) {
        float fl = float(L);
        float cells = 2.4 + fl * 2.0;
        vec2 q = p * cells + vec2(fl * 7.3 + uTime * 0.01 * (fl + 1.0), fl * 3.1);
        vec2 id = floor(q);
        vec2 f = fract(q) - 0.5;
        float h = hash21(id + fl * 11.0);
        if (h > 0.68) continue;
        vec2 o = (hash22(id + fl * 5.0) - 0.5) * 0.3;
        float r = 0.13 + 0.17 * hash21(id + fl * 2.0);
        float e = mix(0.02, 0.17, blur);
        float disc = smoothstep(r, r - e, length(f - o));
        vec3 c = mix(pal(h * 2.3 + fl * 0.3), vec3(1.0, 0.7, 0.4), 0.45 * step(0.4, hash21(id + 7.0)));
        float pulse = 0.65 + 0.35 * sin(uTime * (0.4 + h) + h * 30.0);
        float bright = (0.3 + 0.2 * pulse) * (1.0 + 0.6 * uBass * uBgReact) * (0.35 + 0.65 * low) * (1.0 - fl * 0.18);
        col += c * disc * bright;
    }
    return col;
}
// Droplets sitting on the glass. xy = position inside the drop (-1..1), z = coverage, w = radius.
vec4 sittingDrops(vec2 p, float t, float cells, float seed) {
    vec2 q = p * cells;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash21(id + seed);
    float life = fract(t * 0.04 + h * 3.7);
    float fade = smoothstep(0.0, 0.02, life) * smoothstep(1.0, 0.7, life);
    if (h < 0.35 || fade < 0.01) return vec4(0.0);
    vec2 o = (hash22(id * 1.7 + seed) - 0.5) * 0.62;
    float r = (0.07 + 0.15 * pow(hash21(id + 3.3 + seed), 2.0)) * (0.5 + 0.5 * fade);
    vec2 d = (f - o) / r * vec2(1.0, 1.12);
    float m = smoothstep(1.0, 0.82, length(d)) * fade;
    return vec4(d, m, r / cells);
}
// A drop sliding down each column, leaving a trail of tiny droplets.
vec4 slidingDrops(vec2 p, float t) {
    vec2 hs = halfSize();
    float cw = 0.1;
    float cx = floor(p.x / cw);
    float hc = hash11(cx * 3.13 + 0.7);
    if (hc < 0.25) return vec4(0.0);
    float period = 3.0 + 5.0 * hc;
    float cyc = t / period + hc * 7.0;
    float ph = fract(cyc);
    ph = ph + 0.035 * sin(ph * TAU * 5.0);
    float y0 = hs.y + 0.15 - ph * (2.0 * hs.y + 0.35);
    float lx = p.x - (cx + 0.5) * cw - (hc - 0.5) * cw * 0.5 - sin(p.y * 17.0 + hc * 20.0) * 0.007;
    float r = 0.013 + 0.01 * hc;
    vec2 d = vec2(lx, (p.y - y0) * 0.78) / r;
    vec4 res = vec4(d, smoothstep(1.0, 0.82, length(d)), r);
    float above = p.y - y0;
    if (res.z < 0.01 && above > 0.0 && above < 0.3) {
        float k = 1.0 - above / 0.3;
        float ty = above / 0.022;
        float th = hash21(vec2(cx, floor(ty) + floor(cyc) * 31.0));
        float tr = 0.0055 * k;
        vec2 td = vec2(lx - (th - 0.5) * 0.004, (fract(ty) - 0.5) * 0.022) / tr;
        if (th > 0.4 && tr > 0.0004) res = vec4(td, smoothstep(1.0, 0.75, length(td)), tr);
        // the wiped, clearer path the drop left behind
        res.z = max(res.z, smoothstep(0.006, 0.0, abs(lx)) * k * 0.25);
    }
    return res;
}
vec3 background(vec2 uv, vec2 p) {
    float t = uTime * (0.4 + 1.2 * uBgSpeed);
    float sc = mix(0.7, 1.5, uBgScale);
    vec4 dr = sittingDrops(p, t, 16.0 * sc, 0.0);
    vec4 d2 = sittingDrops(rot(0.5) * p, t * 1.3, 34.0 * sc, 5.0);
    if (d2.z > dr.z) dr = d2;
    vec4 d3 = slidingDrops(p / sc, t);
    d3.w *= sc;
    if (d3.z > dr.z * 0.8) dr = d3;
    float blur = mix(0.6, 1.0, uBgDetail);
    vec3 behind = glassLights(p, blur);
    // fogged glass outside the drops
    vec3 col = mix(behind, uColB * 0.16 + vec3(0.025), 0.22 * uBgDetail);
    if (dr.z > 0.01) {
        // each drop is a tiny lens: an inverted, wide view of the lights behind it
        vec3 thru = glassLights(p - dr.xy * dr.w * 3.5, blur * 0.15) * 1.35 + 0.01;
        float n2 = dot(dr.xy, dr.xy);
        float rim = smoothstep(0.35, 1.0, n2);
        vec2 hl = dr.xy - vec2(-0.32, 0.38);
        float spec = exp(-dot(hl, hl) * 14.0);
        vec3 drop = thru * (1.0 - 0.6 * rim) + vec3(0.85, 0.9, 1.0) * spec * 0.45;
        col = mix(col, drop, dr.z);
    }
    return col * uBgBright;
}`,bokeh:`
vec3 bokehLayer(vec2 p, float cells, float seed, float blur, float bright) {
    vec2 q = p * cells + vec2(seed * 7.1, -uTime * (0.02 + 0.08 * uBgSpeed) * cells * 0.3 - uMove * 0.01 * uBgReact * cells);
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash21(id + seed);
    if (h > 0.6) return vec3(0.0);
    vec2 o = (hash22(id + seed + 4.0) - 0.5) * 0.25;
    o.x += 0.05 * sin(uTime * 0.3 + h * 30.0);
    float r = 0.16 + 0.17 * hash21(id + seed + 2.0);
    float d = length(f - o);
    float e = mix(0.015, 0.14, blur);
    float disc = smoothstep(r, r - e, d);
    float rim = smoothstep(r - e - 0.05, r - e * 0.5, d) * disc;
    float pulse = 0.65 + 0.35 * sin(uTime * (0.5 + h * 1.5) + h * 40.0);
    float kick = uBgReact * uKick * step(0.6, hash21(id + seed + 9.0));
    vec3 c = pal(h * 1.7 + seed * 0.13);
    return c * (disc * 0.32 + rim * 0.22) * (pulse + kick + 0.4 * uBgReact * uEnergy) * bright;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.09, vec3(0.006, 0.005, 0.012), smoothstep(-hs.y, hs.y, p.y + p.x * 0.2));
    col += uColA * 0.05 * exp(-length(p) * 1.5);
    float sc = mix(0.6, 1.6, uBgScale);
    float b = 0.4 + 0.6 * uBgDetail;
    col += bokehLayer(p, 1.6 * sc, 1.0, b, 0.55);
    col += bokehLayer(p, 2.6 * sc, 2.0, b * 0.8, 0.75);
    col += bokehLayer(p, 4.2 * sc, 3.0, b * 0.55, 0.7);
    col += bokehLayer(p, 7.0 * sc, 4.0, b * 0.35, 0.55);
    return col * uBgBright;
}`,silk:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.06, vec3(0.004, 0.004, 0.01), smoothstep(-hs.y, hs.y, p.y));
    float t = uTime * (0.08 + 0.5 * uBgSpeed) + uMove * 0.03 * uBgReact;
    int n = int(mix(10.0, 40.0, uBgDetail));
    float amp = mix(0.06, 0.3, uBgScale) * (1.0 + uBgReact * (0.5 * uBass + 0.3 * uKick));
    float edge = smoothstep(hs.x * 1.05, hs.x * 0.2, abs(p.x));
    for (int i = 0; i < 40; i++) {
        if (i >= n) break;
        float fi = float(i) / float(n - 1);
        float ph = fi * (1.2 + 2.5 * uBgTwist);
        float y = (fi - 0.5) * 0.3
                + amp * (0.55 * sin(p.x * 2.1 + t + ph) + 0.3 * sin(p.x * 3.4 - t * 0.7 + ph * 1.3) + 0.35 * sin(p.x * 0.9 + t * 0.45 + ph * 0.6));
        float d = abs(p.y - y);
        float w = 0.0011;
        col += grad(fi) * (smoothstep(w + px(), 0.0, d) * 0.45 + exp(-d / 0.02) * 0.025) * (0.35 + 0.65 * edge);
    }
    return col * uBgBright;
}`,shapes:`
float sdTri(vec2 p, float r) {
    const float k = 1.7320508;
    p.x = abs(p.x) - r;
    p.y = p.y + r / k;
    if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
    p.x -= clamp(p.x, -2.0 * r, 0.0);
    return -length(p) * sign(p.y);
}
float sdRect(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.2, uColB * 0.07, smoothstep(-hs.y, hs.y, p.y + p.x * 0.3));
    float t = uTime * (0.02 + 0.15 * uBgSpeed);
    for (int L = 0; L < 2; L++) {
        float fl = float(L);
        float cells = mix(2.2, 5.0, uBgScale) * (1.0 + fl * 0.8);
        vec2 q = p * cells + vec2(fl * 5.1, -t * (1.0 + fl * 0.6) * 2.0);
        vec2 id = floor(q);
        vec2 f = fract(q) - 0.5;
        float h = hash21(id + fl * 9.0);
        if (h > 0.5 + 0.3 * uBgDetail) continue;
        vec2 o = (hash22(id + 2.0 + fl) - 0.5) * 0.25;
        float pop = uBgReact * uKick * step(0.5, hash21(id + 9.0));
        float ang = uTime * (hash21(id + 7.0) - 0.5) * 0.9 + h * 20.0 + pop * 0.25;
        vec2 lq = rot(ang) * (f - o);
        float s = (0.1 + 0.08 * hash21(id + 5.0)) * (1.0 + 0.2 * pop);
        float kind = floor(hash21(id + 11.0) * 5.0);
        float d;
        if (kind < 1.0) d = length(lq) - s;
        else if (kind < 2.0) d = abs(length(lq) - s) - s * 0.2;
        else if (kind < 3.0) d = abs(sdTri(lq, s)) - s * 0.16;
        else if (kind < 4.0) d = sdRect(lq, vec2(s * 0.75));
        else d = abs(lq.y - sin(lq.x * 22.0 / max(s, 0.01) * 0.25) * s * 0.25) - s * 0.09 + max(abs(lq.x) - s * 1.4, 0.0);
        float aa = px() * cells * 1.5;
        float m = smoothstep(aa, -aa, d);
        vec3 c = pal(h * 3.1 + fl * 0.4) * (0.6 - fl * 0.22);
        col = mix(col, c, m * (0.9 - fl * 0.3));
    }
    return col * uBgBright;
}`,gradient:`
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.03 + 0.22 * uBgSpeed);
    float sc = mix(0.55, 1.5, uBgScale);
    vec2 c1 = vec2(sin(t * 0.7) * 0.55, cos(t * 0.45) * 0.35) * hs * sc;
    vec2 c2 = vec2(cos(t * 0.55 + 2.0) * 0.6, sin(t * 0.8 + 1.0) * 0.4) * hs * sc;
    float g1 = exp(-dot(p - c1, p - c1) * 2.2 / (sc * sc));
    float g2 = exp(-dot(p - c2, p - c2) * 2.2 / (sc * sc));
    vec3 col = mix(uColB * 0.05, uColB * 0.16, smoothstep(-hs.y, hs.y, p.y + p.x * 0.25));
    col += uColA * g1 * 0.3 + uColC * g2 * 0.26;
    col += (fbm3(p * 1.5 + vec2(t * 0.3, -t * 0.2)) - 0.5) * 0.08 * uBgDetail * (uColA + uColC) * 0.5;
    col *= 1.0 + uBgReact * (0.3 * uKick + 0.15 * uBass);
    col += (hash21(uv * uRes + fract(uTime * 7.0) * 61.0) - 0.5) / 160.0;
    return max(col, 0.0) * uBgBright;
}`,void:`
vec3 background(vec2 uv, vec2 p) {
    float r = length(p);
    vec3 col = mix(uColB * 0.22, vec3(0.0), smoothstep(0.0, 1.0, r));
    col += uColA * exp(-r * 5.0) * (0.08 + 0.35 * uBass + 0.25 * uKick);
    col += (fbm3(p * 4.0 + uMove * 0.05) - 0.5) * 0.04 * uBgDetail;
    return max(col, 0.0) * uBgBright;
}`};function bv(e){return`${zt}${th}${nh}${wv[e]}
void main() {
    vec2 p = centered(vUv);
    outColor = vec4(max(background(vUv, p), 0.0), 1.0);
}`}const Sv=`${zt}${th}${nh}
uniform float uFireAmt;
uniform float uFireH;
uniform float uLaserAmt;
uniform float uSmokeAmt;
uniform float uRaysAmt;
uniform vec2 uRaysCenter;
uniform float uBoltAmt;
uniform float uBoltAge;
uniform float uBoltSeed;
uniform float uLeakAmt;

// Warm film light leaks that drift in from the edges and flare up on drops.
vec3 lightLeaks(vec2 p) {
    vec2 hs = halfSize();
    vec3 col = vec3(0.0);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float tt = uTime * (0.045 + 0.025 * fi) + fi * 2.1;
        vec2 c = vec2(sin(tt * 1.3 + fi * 1.7) * hs.x * 1.05, cos(tt * 0.9 + fi * 2.3) * hs.y * 1.1);
        vec2 d = (p - c) * vec2(0.55, 1.0);
        float g = exp(-dot(d, d) * 3.2);
        vec3 lc = mix(vec3(1.0, 0.42, 0.12), vec3(1.0, 0.18, 0.32), 0.5 + 0.5 * sin(fi * 2.3 + tt * 1.7));
        col += lc * g * (0.32 + 0.18 * sin(tt * 2.7 + fi));
    }
    return col * (1.0 + 0.7 * uDrop + 0.25 * uKick);
}

vec3 godRays(vec2 p) {
    vec2 d = p - uRaysCenter;
    float r = length(d);
    float a = atan(d.y, d.x);
    float rays = pow(0.5 + 0.5 * sin(a * 14.0 + uSpin * 0.5), 7.0) * 0.7
               + pow(0.5 + 0.5 * sin(a * 23.0 - uSpin * 0.35 + 1.7), 12.0) * 0.6;
    float haze = 0.55 + 0.45 * fbm3(vec2(a * 2.5, r * 3.0 - uTime * 0.4));
    float fall = exp(-r * 1.5) * smoothstep(0.03, 0.2, r);
    vec3 c = mix(pal(a / TAU + uTime * 0.02), vec3(1.0), 0.25);
    return c * rays * haze * fall * (0.3 + 0.7 * uKick + 0.4 * uDrop + 0.3 * uBuild);
}

float boltDist(vec2 p, float seed, float x0, float x1, float yTop, float yBot) {
    float t = clamp((yTop - p.y) / max(yTop - yBot, 1e-3), 0.0, 1.0);
    float xm = mix(x0, x1, t)
             + (fbm3(vec2(t * 6.0, seed * 7.13)) - 0.5) * 0.3
             + (vnoise(vec2(t * 48.0, seed * 3.1)) - 0.5) * 0.035;
    float inside = step(yBot, p.y) * step(p.y, yTop);
    return mix(1e3, abs(p.x - xm), inside);
}

vec3 lightning(vec2 p) {
    if (uBoltAge > 0.3) return vec3(0.0);
    vec2 hs = halfSize();
    float s = uBoltSeed;
    float x0 = (hash11(s) - 0.5) * hs.x * 1.5;
    float x1 = x0 + (hash11(s + 1.3) - 0.5) * hs.x * 0.9;
    float d = boltDist(p, s, x0, x1, hs.y + 0.05, -hs.y * 0.35);
    // a branch splitting off half way down
    float bx0 = mix(x0, x1, 0.45);
    float d2 = boltDist(p, s + 9.1, bx0, bx0 + (hash11(s + 4.2) - 0.5) * 0.7, hs.y * 0.1, -hs.y * 0.6);
    float core = exp(-d / 0.002) + 0.6 * exp(-d2 / 0.0015);
    float glow = exp(-d / 0.03) * 0.35 + exp(-d2 / 0.025) * 0.2;
    // always lit for the first frames of a strike, then it flickers
    float flick = uBoltAge < 0.05 ? 1.0 : step(0.3, hash11(floor(uBoltAge * 50.0) + s * 3.0));
    float fade = exp(-uBoltAge / 0.09);
    vec3 c = mix(vec3(0.75, 0.85, 1.0), uColA, 0.25);
    return c * ((core + glow) * flick + 0.06) * fade;
}

void main() {
    vec2 p = centered(vUv);
    vec3 col = vec3(0.0);
    if (uSmokeAmt > 0.001) col += smoke(p, uSmokeAmt);
    if (uRaysAmt > 0.001) col += godRays(p) * uRaysAmt;
    if (uLaserAmt > 0.001) col += lasers(p, 8.0, 1.3, uLaserAmt);
    if (uFireAmt > 0.001) col += fire(p, uFireH, uFireAmt);
    if (uBoltAmt > 0.001) col += lightning(p) * uBoltAmt;
    if (uLeakAmt > 0.001) col += lightLeaks(p) * uLeakAmt;
    outColor = vec4(col, 0.0);
}`,cl=64;function n0(e,t){const n=e.replace("#",""),o=parseInt(n.length===3?n.split("").map(r=>r+r).join(""):n,16);return`rgba(${o>>16&255},${o>>8&255},${o&255},${t})`}class o0{constructor(t){this.gl=t,this.canvas=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(4,4),this.ctx=this.canvas.getContext("2d"),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;ctx;texture;key="";size=null;glyphs={a:new Float32Array(cl*4),b:new Float32Array(cl*4),count:0,texW:1,texH:1,lineH:1};render(t,n,o,r,a){const s=o*r,l=JSON.stringify([t,n,Math.round(s),a]);(l!==this.key||!this.size)&&(this.key=l,this.draw(t,n,s));const{w:u,h:f}=this.size;return{halfW:u/s/2,halfH:f/s/2}}draw(t,n,o){const r=this.ctx,a=Math.max(...t.map(k=>k.size*o),4),s=n.glow*a*.5,l=n.stroke*a*.08,u=Math.ceil(s*2.2+l+a*.15),f=t.map(k=>{const C=Math.max(4,k.size*o),b=`${n.weight} ${C}px "${n.font}", sans-serif`;r.font=b;const A=Array.from(k.text),T=A.map(j=>r.measureText(j).width);let z=0;for(let j=0;j<A.length;j++)z+=T[j]+(j<A.length-1?n.spacing*C:0);return{...k,px:C,font:b,chars:A,widths:T,w:z,h:C*1.15}}),d=a*.25,h=Math.max(...f.map(k=>k.w),1),m=f.reduce((k,C)=>k+C.h,0)+d*Math.max(0,f.length-1),x=Math.min(8192,Math.ceil(h+u*2)),y=Math.min(4096,Math.ceil(m+u*2));this.canvas.width=x,this.canvas.height=y,r.clearRect(0,0,x,y),r.textBaseline="middle";const M=[],S=[];let v=u;for(const k of f){M.push(v),r.font=k.font;let C=n.align==="left"?u:n.align==="right"?x-u-k.w:(x-k.w)/2;const b=[];for(let z=0;z<k.chars.length;z++)b.push(C),C+=k.widths[z]+n.spacing*k.px;S.push(b);const A=v+k.h/2,T=z=>k.chars.forEach((j,D)=>z(j,b[D]));s>.5&&(r.save(),r.shadowColor=n0(k.color,.9),r.shadowBlur=s,r.fillStyle=n0(k.color,.9),T((z,j)=>r.fillText(z,j,A)),r.restore()),l>.2&&(r.lineJoin="round",r.lineWidth=l*2,r.strokeStyle=n.strokeColor,T((z,j)=>r.strokeText(z,j,A))),r.fillStyle=k.color,T((z,j)=>r.fillText(z,j,A)),v+=k.h+d}const c=this.glyphs;let p=0,g=!1;f.forEach((k,C)=>{const b=C===0?0:(M[C-1]+f[C-1].h+M[C])/2,A=C===f.length-1?y:(M[C]+k.h+M[C+1])/2,T=S[C],z=[];k.chars.forEach((j,D)=>{j.trim()&&z.push(D)}),z.forEach((j,D)=>{if(p>=cl){g=!0;return}const V=D===0?0:(T[z[D-1]]+k.widths[z[D-1]]+T[j])/2,W=D===z.length-1?x:(T[j]+k.widths[j]+T[z[D+1]])/2,G=p*4;c.a[G]=V/x,c.a[G+1]=W/x,c.a[G+2]=b/y,c.a[G+3]=A/y,c.b[G]=D,c.b[G+1]=C,c.b[G+2]=z.length,c.b[G+3]=(p*.6180339+C*.37)%1+.001,p++})}),c.count=g?0:p,c.texW=x,c.texH=y,c.lineH=f[0]?.h??1;const w=this.gl;w.bindTexture(w.TEXTURE_2D,this.texture),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,!1),w.texImage2D(w.TEXTURE_2D,0,w.RGBA,w.RGBA,w.UNSIGNED_BYTE,this.canvas),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),this.size={w:x,h:y,res:o}}dispose(){this.gl.deleteTexture(this.texture)}}class Mv{title;lyric;constructor(t){this.title=new o0(t),this.lyric=new o0(t)}update(t,n,o,r,a,s=1){const l=(t.uppercase?n.artist.toUpperCase():n.artist).trim(),u=(t.uppercase?n.title.toUpperCase():n.title).trim();if(!t.enabled||!l&&!u)return null;const f=[];l&&f.push({text:l,size:t.size,color:t.color}),u&&f.push({text:u,size:t.size*t.subSize,color:t.subColor});const{halfW:d,halfH:h}=this.title.render(f,{font:t.font,weight:r,spacing:t.spacing,glow:t.glow,stroke:t.stroke,strokeColor:t.strokeColor,align:t.align},o,s,String(a)),m=t.align==="left"?d:t.align==="right"?-d:0;return{texture:this.title.texture,halfW:d,halfH:h,cx:t.x,cy:t.y,shift:m,glyphs:this.title.glyphs}}updateLyric(t,n,o,r,a,s){const l=(n.uppercase?t.toUpperCase():t).split(`
`).map(d=>({text:d.trim(),size:n.size,color:n.color})),{halfW:u,halfH:f}=this.lyric.render(l,{font:o.font,weight:a,spacing:Math.min(o.spacing,.12),glow:n.glow,stroke:.25,strokeColor:"#000000",align:"center"},r,1,String(s));return{texture:this.lyric.texture,halfW:u,halfH:f,cx:0,cy:n.y,shift:0,glyphs:this.lyric.glyphs}}dispose(){this.title.dispose(),this.lyric.dispose()}}const Jt=128,Cv=40,ul=6,Tv={"radial-bars":0,"radial-wave":1,"linear-bars":2,"linear-wave":3,oscilloscope:4,"circle-scope":5,terrain:6,"center-bars":7,blocks:8,dots:9,line:10,hud:11,blob:12,ribbons:13,waveform:14,ridges:15,spectrogram:16,petals:17,arc:18,rings:19},Ev=new Set(["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"]),Rv=new Set(["terrain","ridges"]),Av={palette:0,reactive:1,rainbow:2,mono:3},Bv={none:0,wave:1,bounce:2,jitter:3,flicker:4,explode:5};class ks{constructor(t,n={}){this.canvas=t,this.opts=n;const o=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!!n.preserveDrawingBuffer,powerPreference:"high-performance"});if(!o)throw new Error("WebGL2 is not available in this browser.");this.gl=o,"addEventListener"in t&&t.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.lost=!0}),o.getExtension("EXT_color_buffer_float"),o.getExtension("OES_texture_float_linear");const r=rv(o);this.vao=av(o),this.scene=new Zt(o,r,4,4),this.fxA=new Zt(o,r,4,4),this.fxB=new Zt(o,r,4,4),this.bg2=new Zt(o,r,4,4),this.flareA=new Zt(o,r,4,4),this.flareB=new Zt(o,r,4,4);for(let l=0;l<3;l++)this.dof.push(new Zt(o,r,4,4));for(let l=0;l<ul;l++)this.bloom.push(new Zt(o,r,4,4));const a=(l,u,f=Qu)=>this.progs[l]=new Zu(o,f,u,l);a("overlay",Sv),a("spectrum",lv),a("center",iv),a("text",cv),a("progress",dv),a("image",fv),a("crowd",uv),a("copy",mv),a("feedback",gv),a("down",vv),a("up",xv),a("final",kv),a("streak",yv),a("particles",pv,hv),this.specTex=Zn(o,64,Jt,o.NEAREST),this.peakTex=Zn(o,64,1,o.NEAREST),this.specBars=64,this.waveTex=Zn(o,ho,2,o.LINEAR),this.levelTex=Zn(o,Jt,1,o.NEAREST),this.blackTex=o.createTexture(),o.bindTexture(o.TEXTURE_2D,this.blackTex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),this.particleVao=o.createVertexArray(),o.bindVertexArray(this.particleVao);const s=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,s),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),this.particleBuf=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.particleBuf),o.bufferData(o.ARRAY_BUFFER,Te*lr*4,o.DYNAMIC_DRAW),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,lr*4,0),o.vertexAttribDivisor(1,1),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,4,o.FLOAT,!1,lr*4,16),o.vertexAttribDivisor(2,1),o.bindVertexArray(null),this.text=new Mv(o)}gl;width=0;height=0;vao;scene;fxA;fxB;bg2;flareA;flareB;dof=[];bloom=[];bgPrograms=new Map;progs={};specTex;peakTex;specBars=0;specRow=0;specAcc=0;waveTex;waveData=new Float32Array(ho*2);levelTex;levelData=new Float32Array(Jt);particles=new sv;particleVao;particleBuf;text;images=new Map;blackTex;fbValid=!1;flareOut=null;boltFlash=0;lost=!1;get isLost(){return this.lost||this.gl.isContextLost()}setSize(t,n){if(t=Math.max(16,Math.round(t)),n=Math.max(16,Math.round(n)),t===this.width&&n===this.height)return;this.width=t,this.height=n,this.canvas.width=t,this.canvas.height=n,this.scene.resize(t,n),this.fxA.resize(t,n),this.fxB.resize(t,n),this.bg2.resize(t,n),this.flareA.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.flareB.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.dof.forEach((a,s)=>a.resize(Math.max(1,Math.floor(t/(2<<s))),Math.max(1,Math.floor(n/(2<<s)))));let o=t,r=n;for(const a of this.bloom)o=Math.max(1,Math.floor(o/2)),r=Math.max(1,Math.floor(r/2)),a.resize(o,r);this.fbValid=!1}reset(t=1){this.particles.reset(t),this.fbValid=!1,this.specAcc=0,this.levelData.fill(0)}bgProgram(t){let n=this.bgPrograms.get(t);return n||(n=new Zu(this.gl,Qu,bv(t),`bg-${t}`),this.bgPrograms.set(t,n)),n}warmup(){for(const t of eh)this.bgProgram(t)}imageTexture(t){if(!t)return null;const n=this.gl;let o=this.images.get(t.id);return o&&o.source===t.source||(o||(o={tex:n.createTexture(),source:t.source,w:t.width,h:t.height},this.images.set(t.id,o)),o.source=t.source,o.w=t.width,o.h=t.height,n.bindTexture(n.TEXTURE_2D,o.tex),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t.source),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.MIRRORED_REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.MIRRORED_REPEAT)),o}uploadSpectrum(t,n){const o=this.gl,r=t.spectrum.length;r!==this.specBars&&(o.deleteTexture(this.specTex),o.deleteTexture(this.peakTex),this.specTex=Zn(o,r,Jt,o.NEAREST),this.peakTex=Zn(o,r,1,o.NEAREST),this.specBars=r,this.specRow=0),o.bindTexture(o.TEXTURE_2D,this.peakTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,r,1,o.RED,o.FLOAT,t.peaks),o.bindTexture(o.TEXTURE_2D,this.specTex);let a=0;for(let l=0;l<r;l++)a+=t.spectrum[l];a/=Math.max(1,r);const s=Math.min(1,.45*t.energy+.55*Math.min(1,a*1.7));if(n>0){this.specAcc+=n*Cv;let l=0;for(;this.specAcc>=1&&l<Jt;)this.specAcc-=1,this.specRow=(this.specRow+1)%Jt,o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,l++;this.specAcc=Math.min(this.specAcc,.999)}o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,o.bindTexture(o.TEXTURE_2D,this.levelTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,Jt,1,o.RED,o.FLOAT,this.levelData),this.waveData.set(t.wave,0),this.waveData.set(t.waveR,ho),o.bindTexture(o.TEXTURE_2D,this.waveTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,ho,2,o.RED,o.FLOAT,this.waveData)}glyphUniforms(t,n,o,r,a,s){const l=Bv[o]??0;return t.i("uAnim",l).f("uAnimAmt",r).v4arr("uGlyphA",n.a).v4arr("uGlyphB",n.b).i("uGlyphCount",l>0||a<1?n.count:0).v2("uTexPx",n.texW,n.texH).f("uLineH",n.lineH).f("uReveal",a).f("uDropB",s)}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3)}common(t,n,o,r,a,s,l){t.v2("uRes",s,l).f("uTime",n.time).f("uMove",r).f("uSpin",a).f("uKick",n.kick).f("uBass",n.bass).f("uSub",n.sub).f("uLowMid",n.lowMid).f("uMid",n.mid).f("uHigh",n.high).f("uEnergy",n.energy).f("uIntensity",n.intensity).f("uDrop",n.drop).f("uBuild",n.build).f("uBeat",n.beatPhase).f("uBar",n.barPhase).f("uBeatN",n.beatIndex).f("uBeatPulse",n.beatPulse).v3("uColA",o[0]).v3("uColB",o[1]).v3("uColC",o[2]);const u=n.recentKicks;return t.v4("uKickAge",u[0],u[2],u[4],u[6]).v4("uKickStr",u[1],u[3],u[5],u[7]),t}drawBackground(t,n,o,r,a,s,l,u,f,d,h,m){const x=m.background,y=this.bgProgram(t).use();this.common(y,o,r,a,s,l,u).f("uBgSpeed",x.speed).f("uBgScale",x.scale).f("uBgDetail",x.detail).f("uBgTwist",x.twist).f("uBgBright",x.brightness).f("uBgReact",x.react).tex("uImage",n?.tex??this.blackTex).v2("uImageSize",n?.w??1,n?.h??1).f("uHasImage",n?1:0).f("uImgBlur",x.imageBlur).f("uImgDim",x.imageDim).f("uImgZoom",1.03+x.imageDrift*.05*(.5+.5*Math.sin(f*.05))+x.imageKickZoom*(h*.06+o.drop*.04)*d).f("uImgRot",x.imageDrift*.025*Math.sin(f*.043)).f("uImgKaleido",x.imageKaleido).v2("uImgShift",x.imageDrift*.03*Math.sin(f*.031),x.imageDrift*.02*Math.cos(f*.023)),this.draw()}render(t,n,o,r){if(this.isLost)return;const a=this.gl,s=this.width,l=this.height,u=Math.min(s,l),f=.5*s/u,d=.5*l/u,h=o.time,m=Math.max(0,Math.min(o.dt,.1)),x=t,y=x.fx,M=x.palette.hueSpeed*h+x.palette.dropHueShift*n.dropCount,S=x.palette,v=S.dropColors?Math.min(1,Math.max(0,(n.intensity-.42)/.33)):0,c=v*v*(3-2*v),p=[S.a,S.b,S.c].map(sl),g=S.dropColors?[S.da,S.db,S.dc].map(sl):p,w=p.map((I,Y)=>ov([I[0]+(g[Y][0]-I[0])*c,I[1]+(g[Y][1]-I[1])*c,I[2]+(g[Y][2]-I[2])*c],M)),k=1-y.dynamics+y.dynamics*Math.min(1,Math.max(.12,n.intensity*1.25)),C=n.build*y.buildBoost,b=x.background,T=(.15+b.speed*2.6)*(.45*h+.9*b.react*n.travel+1.6*b.react*n.kickTravel),z=(.05+b.speed*.25)*h+b.react*.35*n.kickTravel,j=n.kick,D=Math.pow(j,1.5);this.uploadSpectrum(n,m),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE);const V=this.imageTexture(r.background),W=b.dropMode&&b.dropMode!=="same"&&b.dropMode!==b.mode?b.dropMode:null,G=W?n.hot:0;if(G<.999&&(this.scene.bind(),a.disable(a.BLEND),this.drawBackground(b.mode,V,n,w,T,z,s,l,h,k,D,x)),W&&G>.001){const I=G<.999?this.bg2:this.scene;I.bind(),a.disable(a.BLEND),this.drawBackground(W,V,n,w,T,z,s,l,h,k,D,x),I===this.bg2&&(this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,G),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA),this.progs.copy.use().tex("uTex",this.bg2.texture).f("uAmt",1),this.draw(),a.disable(a.BLEND))}this.scene.bind();const _=x.overlays;let B=99,L=0;if((_.lightning??0)>.001){if(n.dropAge<.3)B=n.dropAge,L=Math.round((h-n.dropAge)*10)*.173+1;else if(n.kickAge<.3&&n.recentKicks[1]>.7&&n.intensity>.55){const I=Math.round((h-n.kickAge)*100);Qt(I*.0731)<.08+.3*_.lightning&&(B=n.kickAge,L=I*.0173+2)}}const O=_.rays??0,X=_.leaks??0;if(_.fire>.001||_.lasers>.001||_.smoke>.001||O>.001||X>.001||B<.3){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const I=this.progs.overlay.use();this.common(I,n,w,T,z,s,l).f("uFireAmt",_.fire).f("uFireH",_.fireHeight).f("uLaserAmt",_.lasers*(.6+.4*k)).f("uSmokeAmt",_.smoke).f("uRaysAmt",O*(.5+.5*k)).v2("uRaysCenter",x.center.x*f,x.center.y*d).f("uBoltAmt",B<.3?_.lightning:0).f("uBoltAge",B).f("uBoltSeed",L).f("uLeakAmt",X),this.draw()}if(this.boltFlash=B<.3?_.lightning*Math.exp(-B/.06)*(B<.05||Qt(Math.floor(B*50)+L)>.3?1:.3):0,_.crowd>.001){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const I=this.progs.crowd.use();this.common(I,n,w,T,z,s,l).f("uCrowd",Math.min(1,_.crowd)).f("uCrowdH",_.crowdHeight),this.draw()}if(this.fxB.bind(),a.disable(a.BLEND),y.trails>.001&&this.fbValid){const I=Math.pow(.5+.38*y.trails,m*60),Y=this.progs.feedback.use();this.common(Y,n,w,T,z,s,l).tex("uPrev",this.fxA.texture).f("uDecay",I).f("uFbZoom",1+y.trailZoom*.025*(1+j*1.5)*m*60).f("uFbRot",y.trailSpin*.02*m*60),this.draw()}else a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT);a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const $=x.spectrum,E=x.center.x*f,F=x.center.y*d,U=Ev.has($.style),N=()=>{const I=1+$.kickScale*D*.12,Y=this.progs.spectrum.use();this.common(Y,n,w,T,z,s,l).tex("uSpec",this.specTex).tex("uPeaks",this.peakTex).f("uSpPeaks",$.peaks?1:0).f("uSpecBars",this.specBars).f("uSpecRow",this.specRow).f("uSpecHist",Jt).f("uSpecPhase",this.specAcc).f("uSpEcho",$.echo??0).f("uSpSmooth",$.smooth??0).tex("uWave",this.waveTex).tex("uLevel",this.levelTex).i("uStyle",Tv[$.style]??0).v2("uSpCenter",U?E:$.x*f,U?F:$.y*d).f("uSpRadius",$.radius*I).f("uSpHeight",$.height*(1+$.kickScale*j*.25)).f("uSpWidth",$.width).f("uSpThick",$.thickness).f("uSpGap",$.gap).f("uSpLayers",$.layers).f("uSpMirror",$.mirror?1:0).f("uSpRot",$.rotate*Math.PI/180+(U?x.center.spin*.15*h:0)).f("uSpOpacity",$.opacity).i("uSpColor",Av[$.colorMode]??0),this.draw()},se=Rv.has($.style);$.style!=="none"&&!se&&N();const Le=x.particles;this.particles.update(m,Le,n,f,d,E,F,(x.center.enabled?x.center.radius:$.radius)*(1+x.center.kickScale*D*.12),k),this.particles.count>0&&(this.progs.particles.use().v2("uRes",s,l).v3("uColA",w[0]).v3("uColB",w[1]).v3("uColC",w[2]).i("uPColor",Le.colorMode==="white"?1:Le.colorMode==="fire"?2:0),a.bindBuffer(a.ARRAY_BUFFER,this.particleBuf),a.bufferSubData(a.ARRAY_BUFFER,0,this.particles.data,0,this.particles.count*lr),a.bindVertexArray(this.particleVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,this.particles.count)),this.fbValid=!0,this.scene.bind(),a.blendFunc(a.ONE,a.ONE),this.progs.copy.use().tex("uTex",this.fxB.texture).f("uAmt",1),this.draw();const pe=this.fxA;this.fxA=this.fxB,this.fxB=pe;const tt=(y.dreamy??0)*(1-n.hot)*(1-n.build)*.85;if(tt>.001){a.disable(a.BLEND);let I=this.scene;for(const Ce of this.dof)Ce.bind(),this.progs.down.use().tex("uTex",I.texture).v2("uTexel",1/I.width,1/I.height).f("uPrefilter",0).f("uThreshold",0),this.draw(),I=Ce;this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,tt),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA);const Y=this.dof[this.dof.length-1];this.progs.up.use().tex("uTex",Y.texture).v2("uTexel",1/Y.width,1/Y.height).f("uWeight",1),this.draw()}se&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),N()),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const we=x.center;let Ne=0,be=0;const Wn=(we.wobble??0)*k;if(Wn>.001)for(let I=0;I<2;I++){const Y=n.recentKicks[I*2],Ce=n.recentKicks[I*2+1];Y>1.2||(Ne+=Wn*Ce*Math.exp(-Y*6.5)*Math.cos(Y*34),be+=Wn*Ce*.05*Math.exp(-Y*5)*Math.sin(Y*23))}if(we.enabled){const I=this.imageTexture(r.logo),Y=this.progs.center.use();this.common(Y,n,w,T,z,s,l).tex("uLogo",I?.tex??this.blackTex).f("uHasLogo",I?1:0).v2("uLogoSize",I?.w??1,I?.h??1).v2("uCtr",E,F).f("uCtrR",we.radius*(1+we.kickScale*D*.12+n.drop*.05)).f("uRing",we.ring).f("uRingGlow",we.ringGlow).f("uCtrSpin",we.spin*.6*h+Math.sin(h*2.1)*.03*j).f("uShockRings",we.shockRings*k).f("uShape",we.shape==="vinyl"?2:we.shape==="square"?1:0).v2("uJelly",1+Ne*.075,1-Ne*.06).f("uJellyRot",be).f("uVinylSpin",-(h*Math.PI*2*.5556+we.spin*.6*h)+2.6*n.drop*Math.exp(-n.dropAge*2)),this.draw()}const De=x.text,Rc=this.opts.fontWeight?this.opts.fontWeight(De.font):"700",Ho=Math.max(0,De.intro),Lt=this.text.update(De,x.meta,u,Rc,this.opts.fontsVersion?this.opts.fontsVersion():0,Ho>0?2:1);if(Lt){const I=n.beatIndex,Y=Qt(Math.floor(h*9)+I*.37)<.2+De.glitch*.6,Ce=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;let Ct=De.glitch*(Math.pow(j,3)*.9+Ce*.9)*(Y?1:.15)*k,Ge=Lt.cx*f+Lt.shift,Gt=Lt.cy*d,$o=1+De.pulse*D*.07;const Mn=h-o.rangeStart;if(Ho>0&&Mn>=0&&Mn<Ho+.9){const Vo=Math.min(1,Math.max(0,(Mn-Ho+.1)/.9)),Ts=Vo<.5?4*Vo*Vo*Vo:1-Math.pow(-2*Vo+2,3)/2,Pc=Math.min(1.9,f*1.6/Math.max(.001,Lt.halfW*2));Ge=Ge*Ts,Gt=Gt*Ts,$o*=Pc+(1-Pc)*Ts,Mn<.5&&(Ct=Math.max(Ct,(.5-Mn)*1.2))}const zh=Ho>0&&Mn>=0?Math.min(1,Mn/1.1):1,jc=this.progs.text.use();this.common(jc,n,w,T,z,s,l).tex("uTextTex",Lt.texture).v2("uTextPos",Ge,Gt).v2("uTextHalf",Lt.halfW,Lt.halfH).f("uTextScale",$o).f("uGlitchT",Math.min(1,Ct)).f("uGlitchSeed",Math.floor(h*20)).f("uTextAlpha",1),this.glyphUniforms(jc,Lt.glyphs,De.anim??"none",(De.animAmount??.5)*(.4+.6*k),zh,Ce),this.draw()}const Vr=x.lyrics.cues.length?Hg(x.lyrics.cues,h):null;if(Vr){const I=this.text.updateLyric(Vr.text,x.lyrics,De,u,Rc,this.opts.fontsVersion?this.opts.fontsVersion():0),Y=h-Vr.start,Ce=Vr.end-h,Ct=Math.min(1,Y/.12,Ce/.2),Ge=1+.08*Math.exp(-Y/.08)+De.pulse*D*.04,Gt=this.progs.text.use();this.common(Gt,n,w,T,z,s,l).tex("uTextTex",I.texture).v2("uTextPos",0,I.cy*d).v2("uTextHalf",I.halfW,I.halfH).f("uTextScale",Ge).f("uGlitchT",Math.max(0,.5-Y*4)+De.glitch*Math.pow(j,4)*.4*k).f("uGlitchSeed",Math.floor(h*20)+7).f("uTextAlpha",Math.max(0,Ct));const $o=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;this.glyphUniforms(Gt,I.glyphs,De.anim??"none",(De.animAmount??.5)*.8*(.4+.6*k),Math.min(1,Y/.35),$o),this.draw()}const gt=x.watermark,Kn=this.imageTexture(r.watermark??null);if(Kn&&gt.opacity>.001){const I=gt.size/2*(1+gt.pulse*D*.08),Y=I*(Kn.w/Math.max(1,Kn.h)),Ce=gt.corner==="tl"||gt.corner==="bl"?-1:1,Ct=gt.corner==="tl"||gt.corner==="tr"?1:-1,Ge=gt.size/2,Gt=Ge*(Kn.w/Math.max(1,Kn.h));this.progs.image.use().v2("uRes",s,l).tex("uImg",Kn.tex).v2("uImgPos",Ce*(f-gt.margin-Gt),Ct*(d-gt.margin-Ge)).v2("uImgHalf",Y,I).f("uImgOpacity",gt.opacity),this.draw()}const Oo=x.progress;if(Oo.enabled){const I=Math.max(.001,o.rangeEnd-o.rangeStart),Y=this.progs.progress.use();this.common(Y,n,w,T,z,s,l).f("uProgress",Math.max(0,Math.min(1,I>1e5?n.progress:(h-o.rangeStart)/I))).f("uPrY",Oo.y*d).f("uPrThick",Oo.thickness).v3("uPrColor",sl(Oo.color)).f("uPrGlow",Oo.glow),this.draw()}a.disable(a.BLEND);const gh=this.progs.down;let Wr=this.scene;for(let I=0;I<ul;I++){const Y=this.bloom[I];Y.bind(),gh.use().tex("uTex",Wr.texture).v2("uTexel",1/Wr.width,1/Wr.height).f("uPrefilter",I===0?1:0).f("uThreshold",y.bloomThreshold),this.draw(),Wr=Y}const vh=y.flare*(.7+.6*j+.4*n.drop);if(y.flare>.001){const I=this.progs.streak;let Y=this.bloom[0],Ce=this.flareA;const Ct=[1,3,9,27];for(let Ge=0;Ge<Ct.length;Ge++)Ce.bind(),I.use().tex("uTex",Y.texture).v2("uTexel",1/Y.width,1/Y.height).f("uStep",Ct[Ge]*(Ce.width/480)).f("uGain",Ge===0?1.6:1).f("uKnee",Ge===0?.35:0),this.draw(),Y=Ce,Ce=Ce===this.flareA?this.flareB:this.flareA;this.flareOut=Y}a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const xh=this.progs.up,yh=.55+y.bloomRadius*.6;for(let I=ul-1;I>0;I--){const Y=this.bloom[I];this.bloom[I-1].bind(),xh.use().tex("uTex",Y.texture).v2("uTexel",1/Y.width,1/Y.height).f("uWeight",yh),this.draw()}a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,s,l);const Kr=y.shake*(D*.022+n.drop*.018+C*.012*(.4+.6*n.beatPulse))*k,ws=h*32,kh=Kr*il(ws,1),wh=Kr*il(ws,2),bh=Kr*.8*il(ws*.7,3);let bs=1+Kr*2.5+y.zoomPunch*(Math.pow(j,2)*.055+n.drop*.05)*k+C*.05,Gr=0,Ss=0,Ms=0;const Uo=y.cuts*Math.min(1,Math.max(0,(n.intensity-.5)/.25));if(Uo>.001){const I=n.barIndex;Gr=(Qt(I*1.31+7)-.5)*.14*Uo,Ss=(Qt(I*2.07+3)-.5)*.06*Uo,Ms=(Qt(I*.73+11)-.5)*.04*Uo,bs*=1+(.03+Qt(I*1.97+5)*.1)*Uo+Math.abs(Gr)*1.1}const Xr=y.drift??0,Ac=Xr*(.02*Math.sin(h*.11)+.009*Math.sin(h*.27+1.3)),Bc=y.buildBoost*Math.pow(n.build,2.2)*.16*(n.dropCount%2===0?1:-1);Gr+=Ac+Bc,Ss+=Xr*.012*Math.sin(h*.09+2.1),Ms+=Xr*.008*Math.sin(h*.13+.7),bs*=1+Xr*(.02+.015*Math.sin(h*.07+.5))+Math.abs(Ac+Bc)*1.1;const qo=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0,Sh=Math.floor(h*24),Mh=Math.round(n.time*1e3-n.kickAge*1e3),Ch=n.recentKicks[1]>.6&&Qt(Mh*.013)<.15+.85*y.glitch,Th=y.glitch*((Ch?Math.exp(-n.kickAge/.09):0)*.8+qo*1.2+Math.pow(C,3)*.6)*k,Eh=60/Math.max(30,n.bpm),Rh=y.strobe*Math.exp(-(n.beatPhase*Eh)/.035)*(n.section==="drop"||n.section==="main"?1:.25)*k,Ah=y.flash*(Math.pow(j,3)*.2*k+qo*.75)+Rh*.9+this.boltFlash*.25,Bh=y.fadeIn>0?Math.min(1,Math.max(0,(h-o.rangeStart)/y.fadeIn)):1,jh=y.fadeOut>0?Math.min(1,Math.max(0,(o.rangeEnd-h)/y.fadeOut)):1,Cs=w[0],Ph=this.progs.final.use();this.common(Ph,n,w,T,z,s,l).tex("uScene",this.scene.texture).tex("uBloom",this.bloom[0].texture).f("uBloomAmt",y.bloom*(.85+.45*j+.3*qo)).tex("uFlare",(this.flareOut??this.flareA).texture).f("uFlareAmt",y.flare>.001?vh*2.4:0).f("uZoomBlur",Math.min(.5,(y.zoomBlur??0)*(Math.pow(j,2)*.6+qo*.45)*k)).v2("uZbCenter",E/(2*f)+.5,F/(2*d)+.5).v3("uFlareTint",[.35+.4*w[0][0],.45+.4*w[0][1],.75+.25*w[0][2]]).f("uCA",y.chromatic*(.15+.85*j+1.5*qo)*k).f("uGlitch",Math.min(1,Th)).f("uGlitchSeed",Sh).f("uShock",y.shockwave*k).v2("uShockCenter",E,F).f("uFlash",Ah).v3("uFlashColor",[.75+.25*Cs[0],.75+.25*Cs[1],.75+.25*Cs[2]]).f("uVignette",y.vignette).f("uGrain",y.grain).f("uScan",y.scanlines).f("uVhs",y.vhs??0).f("uPixel",y.pixelate??0).f("uOldFilm",y.oldFilm??0).f("uExposure",y.exposure).f("uContrast",y.contrast).f("uSaturation",y.saturation).f("uFade",Bh*jh).f("uLetterbox",y.letterbox).v2("uShake",kh+Ss,wh+Ms).f("uShakeRot",bh+Gr).f("uZoom",bs).f("uFrame",o.frame),this.draw(),a.bindVertexArray(null)}dispose(){const t=this.gl;for(const n of Object.values(this.progs))n.dispose();for(const n of this.bgPrograms.values())n.dispose();this.scene.dispose(),this.fxA.dispose(),this.fxB.dispose(),this.bg2.dispose(),this.flareA.dispose(),this.flareB.dispose();for(const n of this.dof)n.dispose();for(const n of this.bloom)n.dispose();for(const n of this.images.values())t.deleteTexture(n.tex);t.deleteTexture(this.specTex),t.deleteTexture(this.peakTex),t.deleteTexture(this.waveTex),t.deleteTexture(this.levelTex),t.deleteTexture(this.blackTex),this.text.dispose(),this.opts.loseContextOnDispose&&t.getExtension("WEBGL_lose_context")?.loseContext()}}const ye={time:0,kick:0,energy:0,section:"",beatPhase:0,fps:0,scale:1};function jv(e){const t=_n[e.export.resolution]??_n["1080p"];return t.w/t.h}function zo(e){return{background:Ae.image(e.background.imageId),logo:Ae.image(e.center.imageId),watermark:Ae.image(e.watermark.imageId)}}class Pv{engine=null;canvas=null;raf=0;lastNow=0;frame=0;dirty=!0;scale=1;fpsAcc=0;fpsFrames=0;slowFor=0;fastFor=0;lastT=-1;error=null;paused=!1;forcedSize=null;unsubs=[];attach(t){this.detach(),this.canvas=t;try{this.engine=new ks(t,{fontWeight:jo,fontsVersion:Bo}),this.error=null}catch(o){this.error=o instanceof Error?o.message:String(o),this.engine=null,K.update(r=>void(r.message=this.error??""),!1);return}const n=()=>this.dirty=!0;this.unsubs=[Q.subscribe(n),Ae.subscribe(n),Sg(n),K.subscribe(n)],this.lastNow=performance.now(),this.raf=requestAnimationFrame(this.loop)}detach(){cancelAnimationFrame(this.raf),this.unsubs.forEach(t=>t()),this.unsubs=[],this.engine?.dispose(),this.engine=null,this.canvas=null}invalidate(){this.dirty=!0}getCanvas(){return this.canvas}resize(t){const n=this.canvas,o=_n[t.export.resolution]??_n["1080p"];let r,a;if(this.forcedSize)r=this.forcedSize.w,a=this.forcedSize.h;else{const s=Math.min(window.devicePixelRatio||1,2),l=Math.max(64,n.clientWidth);r=Math.min(o.w,l*s*this.scale),a=r/(o.w/o.h)}(Math.abs(this.engine.width-r)>2||Math.abs(this.engine.height-a)>2)&&(this.engine.setSize(r,a),this.dirty=!0)}loop=t=>{this.raf=requestAnimationFrame(this.loop);const n=this.engine;if(!n||!this.canvas||this.paused||n.isLost)return;const o=Math.min(.1,(t-this.lastNow)/1e3);this.lastNow=t;const r=Q.get(),a=Ug();if(!a)return;this.resize(r);const s=ne.playing,l=s?Math.max(0,ne.visualTime+r.sync.previewOffsetMs/1e3):ne.currentTime;if(!s&&!this.dirty&&Math.abs(l-this.lastT)<1e-6)return;this.dirty=!1;const u=s?o:0;(Math.abs(l-this.lastT)>.3||l<this.lastT)&&a.reset(),this.lastT=l;const f=a.compute(l,u,Po(r)),d=K.get().track?.duration??0,h=s?0:-1e6,m=s?d||1:1e6;n.render(r,f,{time:l,dt:u,rangeStart:h,rangeEnd:m,frame:this.frame++},zo(r)),ye.time=l,ye.kick=f.kick,ye.energy=f.energy,ye.section=f.section,ye.beatPhase=f.beatPhase,s&&!this.forcedSize&&(this.fpsAcc+=o,this.fpsFrames++,this.fpsAcc>=1&&(ye.fps=this.fpsFrames/this.fpsAcc,ye.fps<42?(this.slowFor++,this.fastFor=0):ye.fps>57?(this.fastFor++,this.slowFor=0):(this.slowFor=0,this.fastFor=0),this.slowFor>=2&&this.scale>.4?(this.scale=Math.max(.4,this.scale*.8),this.slowFor=0):this.fastFor>=4&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.15),this.fastFor=0),ye.scale=this.scale,this.fpsAcc=0,this.fpsFrames=0))}}const Ue=new Pv;function r0(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement.prototype.captureStream=="function"}async function zv(e,t,n){const o=Ue.getCanvas();if(!o)throw new Error("Preview is not ready.");Ue.forcedSize={w:e.width,h:e.height},Ue.invalidate();const r=ne.getRecordStream(),a=o.captureStream(e.fps),s=new MediaStream([...a.getVideoTracks(),...r.getAudioTracks()]),l=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4;codecs=avc1,mp4a.40.2","video/mp4"].find(h=>MediaRecorder.isTypeSupported(h))??"",u=new MediaRecorder(s,{mimeType:l,videoBitsPerSecond:e.bitrate,audioBitsPerSecond:256e3}),f=[];u.ondataavailable=h=>h.data.size&&f.push(h.data);const d=new Promise(h=>u.onstop=()=>h());try{ne.pause(),kn(e.start),await new Promise(h=>setTimeout(h,150)),u.start(1e3),await ne.play(e.start),K.update(h=>void(h.playing=!0),!1),await new Promise(h=>{const m=setInterval(()=>{const x=ne.currentTime;t(Math.min(1,(x-e.start)/(e.end-e.start))),(n.aborted||x>=e.end-.02||!ne.playing)&&(clearInterval(m),h())},100)}),u.stop(),await d}finally{ne.pause(),K.update(h=>void(h.playing=!1),!1),Ue.forcedSize=null,Ue.invalidate()}if(n.aborted)throw new Error("Export cancelled");return new Blob(f,{type:u.mimeType||l||"video/webm"})}function Vn(e){return[re(n=>Od(n,e)),n=>qe(e,n)]}function oh(){const e=q.useRef(0);return q.useSyncExternalStore(t=>Ae.subscribe(()=>{e.current++,t()}),()=>e.current)}const Lv=Io();function ve({title:e,children:t,defaultOpen:n=!0,aside:o}){const[r,a]=q.useState(n);return i.jsxs("section",{className:`sec${r?" open":""}`,children:[i.jsxs("header",{onClick:()=>a(!r),children:[i.jsx("span",{className:"chev","aria-hidden":!0,children:"▸"}),i.jsx("span",{className:"sec-title",children:e}),o&&i.jsx("span",{className:"sec-aside",onClick:s=>s.stopPropagation(),children:o})]}),r&&i.jsx("div",{className:"sec-body",children:t})]})}function R({label:e,path:t,min:n=0,max:o=1,step:r=.01,unit:a="",digits:s,hint:l,display:u=1}){const[f,d]=Vn(t),h=Od(Lv,t),m=s??(r*u>=1?0:r*u>=.1?1:2),x=typeof f=="number"?f:h,y=`${((x-n)/(o-n)*100).toFixed(1)}%`;return i.jsxs("label",{className:"ctl slider",title:l?`${l} (double-click to reset)`:"Double-click to reset",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"range",min:n,max:o,step:r,value:x,style:{"--fill":y},onChange:M=>d(parseFloat(M.target.value)),onDoubleClick:()=>d(h)}),i.jsxs("span",{className:"val",children:[(x*u).toFixed(m),a]})]})}function bo({label:e,path:t,hint:n}){const[o,r]=Vn(t);return i.jsxs("label",{className:"ctl toggle",title:n,children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("button",{type:"button",className:`switch${o?" on":""}`,role:"switch","aria-checked":!!o,onClick:()=>r(!o),children:i.jsx("i",{})})]})}function Lo({label:e,path:t,options:n}){const[o,r]=Vn(t),a=n.filter(u=>!u.group),s=Array.from(new Set(n.filter(u=>u.group).map(u=>u.group))),l=u=>i.jsx("option",{value:u.value,children:u.label},u.value);return i.jsxs("label",{className:"ctl select",children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("select",{value:o,onChange:u=>r(u.target.value),children:[a.map(l),s.map(u=>i.jsx("optgroup",{label:u,children:n.filter(f=>f.group===u).map(l)},u))]})]})}function gn({label:e,path:t,options:n}){const[o,r]=Vn(t);return i.jsxs("div",{className:"ctl seg-row",children:[e&&i.jsx("span",{className:"lbl",children:e}),i.jsx("div",{className:"segmented",children:n.map(a=>i.jsx("button",{type:"button",className:a.value===o?"on":"",onClick:()=>r(a.value),children:a.label},String(a.value)))})]})}function wt({label:e,path:t}){const[n,o]=Vn(t);return i.jsxs("label",{className:"ctl color",children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("span",{className:"color-wrap",children:[i.jsx("input",{type:"color",value:n,onChange:r=>o(r.target.value)}),i.jsx("code",{children:n})]})]})}function Za({label:e,path:t,placeholder:n}){const[o,r]=Vn(t);return i.jsxs("label",{className:"ctl text",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"text",value:o??"",placeholder:n,onChange:a=>r(a.target.value),spellCheck:!1})]})}function Cc({label:e,path:t,hint:n}){const[o,r]=Vn(t);oh();const a=Ae.get(o),s=q.useMemo(()=>a?URL.createObjectURL(a.blob):null,[a]);q.useEffect(()=>()=>void(s&&URL.revokeObjectURL(s)),[s]);const l=q.useRef(null),u=async f=>{if(!f)return;const d=await Ae.add(f,f.name);r(d)};return i.jsxs("div",{className:"ctl imgslot",title:n,children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("div",{className:"imgslot-body",children:[i.jsx("button",{type:"button",className:"thumb",style:s?{backgroundImage:`url(${s})`}:void 0,onClick:()=>l.current?.click(),children:!s&&i.jsx("span",{children:"+"})}),i.jsxs("div",{className:"imgslot-actions",children:[i.jsx("button",{type:"button",className:"btn small",onClick:()=>l.current?.click(),children:s?"Replace":"Upload image"}),o&&i.jsx("button",{type:"button",className:"btn small ghost",onClick:()=>r(null),children:"Remove"})]})]}),i.jsx("input",{ref:l,type:"file",accept:"image/*",hidden:!0,onChange:f=>void u(f.target.files?.[0])})]})}function rt({children:e}){return i.jsx("p",{className:"hint",children:e})}function dt(e,t=!1){(!Number.isFinite(e)||e<0)&&(e=0);const n=Math.floor(e/60),o=Math.floor(e%60),r=`${n}:${o.toString().padStart(2,"0")}`;return t?`${r}.${Math.floor(e%1*10)}`:r}function fl(e){return e>=1e9?`${(e/1e9).toFixed(2)} GB`:e>=1e6?`${(e/1e6).toFixed(1)} MB`:e>=1e3?`${(e/1e3).toFixed(0)} KB`:`${e} B`}function Nv(e){const t=/^\s*(?:(\d+):)?(\d+(?:\.\d+)?)\s*$/.exec(e);return t?(t[1]?parseInt(t[1],10)*60:0)+parseFloat(t[2]):null}const Kt={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},Dv=()=>i.jsx("svg",{...Kt,fill:"currentColor",stroke:"none",children:i.jsx("path",{d:"M7 4.5v15l13-7.5z"})}),_v=()=>i.jsxs("svg",{...Kt,fill:"currentColor",stroke:"none",children:[i.jsx("rect",{x:"6",y:"4.5",width:"4",height:"15",rx:"1"}),i.jsx("rect",{x:"14",y:"4.5",width:"4",height:"15",rx:"1"})]}),Fv=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"M9 18V5l12-2v13"}),i.jsx("circle",{cx:"6",cy:"18",r:"3"}),i.jsx("circle",{cx:"18",cy:"16",r:"3"})]}),Iv=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"M9 14 4 9l5-5"}),i.jsx("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 0 11H11"})]}),Hv=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"m15 14 5-5-5-5"}),i.jsx("path",{d:"M20 9H9.5a5.5 5.5 0 0 0 0 11H13"})]}),Ov=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"M12 3v12"}),i.jsx("path",{d:"m7 10 5 5 5-5"}),i.jsx("path",{d:"M5 21h14"})]}),Uv=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"M12 21V9"}),i.jsx("path",{d:"m7 14 5-5 5 5"}),i.jsx("path",{d:"M5 3h14"})]}),rh=()=>i.jsxs("svg",{...Kt,children:[i.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),i.jsx("path",{d:"M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"})]}),qv=()=>i.jsxs("svg",{...Kt,children:[i.jsx("path",{d:"M11 5 6 9H3v6h3l5 4z"}),i.jsx("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),i.jsx("path",{d:"M18.5 5.5a9 9 0 0 1 0 13"})]});function $v(){const e=re(_=>_.export),t=re(_=>_.meta),n=ge(K,_=>_.track?.duration??0),o=ge(K,_=>_.interp),r=ge(K,_=>_.stage==="ready"),[a,s]=q.useState(!1),[l,u]=q.useState(null),[f,d]=q.useState(!1),[h,m]=q.useState(null),x=q.useRef(null),y=Kg(),M=typeof window.showSaveFilePicker=="function"&&!Yg(),S=_n[e.resolution]??_n["1080p"],v=Math.max(0,Math.min(e.rangeStart??0,n)),c=Math.max(v,Math.min(e.rangeEnd??n,n)),p=Math.max(0,c-v),g={width:S.w,height:S.h,fps:e.fps,quality:e.quality},w=Xd(g),k=Xg(g,p,e.format),C=Jd([t.artist,t.title].filter(Boolean).join(" - ")||"canvasbeats"),b=`${C}${e.resolution==="short"?" (short)":""}.${e.format}`,A=async(_,B)=>{const L=await gi(_,B);u(O=>O&&{...O,saved:O.saved||L.ok,saveMsg:L.ok?`Saved ${B}`:L.message})},T=(_,B)=>Q.update(L=>{L.export.rangeStart=_,L.export.rangeEnd=B}),z=()=>{if(!o||o.drops.length===0){T(Math.max(0,Math.min(n-30,n*.4)),Math.min(n,n*.4+30));return}const _=60/o.bpm*4,B=Math.max(0,o.drops[0]-8*_);T(B,Math.min(n,B+Math.min(59,Math.max(30,8*_+16*_))))},j=async()=>{const _=Ku(),B=K.get();if(!_||!B.env||!B.interp)return;const L=Q.get();let O,X=a;if(!X&&M&&y&&k>7e8&&(X=window.confirm(`This video will be about ${fl(k)}. Stream it straight to a file on disk to avoid running out of memory?`)),X&&M&&y)try{const E=window.showSaveFilePicker;O=await(await E({suggestedName:b,types:[{description:"Video",accept:{[e.format==="mp4"?"video/mp4":"video/webm"]:[`.${e.format}`]}}]})).createWritable()}catch{return}const $=new AbortController;u({progress:null,realtime:null,abort:$,result:null,error:null,blob:null,saved:!1,saveMsg:null}),ne.pause(),K.update(E=>{E.playing=!1,E.exporting=!0},!1),await yn(L.text.font),await document.fonts.ready;try{if(y){Ue.paused=!0;const{exportVideo:E}=await fi(()=>import("./exporter-R3tUrV0L.js").then(U=>U.e),__vite__mapDeps([]),import.meta.url),F=await E(L,{width:S.w,height:S.h,fps:e.fps,format:e.format,quality:e.quality,start:v,end:c,audioFadeOut:e.audioFadeOut,fileName:b,writable:O},{buffer:_,env:B.env,interp:B.interp,images:zo(L),react:Po(L),fontWeight:jo,fontsVersion:Bo,previewCanvas:x.current},U=>u(N=>N&&{...N,progress:U}),$.signal);u(U=>U&&{...U,result:F,blob:F.blob,saved:F.savedToDisk,saveMsg:F.savedToDisk?`Saved ${F.fileName}`:null}),F.blob&&await A(F.blob,F.fileName)}else{const E=await zv({width:S.w,height:S.h,fps:e.fps,start:v,end:c,bitrate:w},U=>u(N=>N&&{...N,realtime:U}),$.signal),F=b.replace(/\.(mp4|webm)$/,E.type.includes("mp4")?".mp4":".webm");u(U=>U&&{...U,blob:E,result:{blob:E,fileName:F,savedToDisk:!1,videoCodec:E.type.includes("mp4")?"avc":"vp9",audioCodec:E.type.includes("mp4")?"aac":"opus",bytes:E.size,seconds:p}}),await A(E,F)}}catch(E){const F=E instanceof Error&&E.message==="Export cancelled"?"Export cancelled.":E instanceof Error?E.message:String(E);u(U=>U&&{...U,error:F})}finally{Ue.paused=!1,Ue.invalidate(),K.update(E=>void(E.exporting=!1),!1)}},D=async()=>{const _=Ku(),B=K.get();if(!(!_||!B.env||!B.interp)){d(!0),m(null);try{const L=Q.get();await yn(L.text.font);const{renderSnapshot:O}=await fi(()=>import("./snapshot-N8kGQtpr.js"),__vite__mapDeps([]),import.meta.url),X=await O(L,{buffer:_,env:B.env,interp:B.interp,images:zo(L),react:Po(L),fontWeight:jo,fontsVersion:Bo},ne.currentTime,S.w,S.h),$=`${C} ${dt(ne.currentTime).replace(":","-")}.png`,E=await gi(X,$);m(E.ok?`Saved ${$}`:E.message)}catch(L){m(L instanceof Error?L.message:String(L))}finally{d(!1)}}},V=l?.progress,W=V?V.frame/Math.max(1,V.totalFrames)*100:(l?.realtime??0)*100,G=!!l&&!l.result&&!l.error;return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Video",children:[i.jsx(Lo,{label:"Resolution",path:"export.resolution",options:Object.entries(_n).map(([_,B])=>({value:_,label:B.label}))}),i.jsx(gn,{label:"Frame rate",path:"export.fps",options:[{value:30,label:"30 fps"},{value:60,label:"60 fps"}]}),i.jsx(gn,{label:"Format",path:"export.format",options:[{value:"mp4",label:"MP4 · H.264"},{value:"webm",label:"WebM · VP9"}]}),i.jsx(gn,{label:"Quality",path:"export.quality",options:[{value:"standard",label:"Standard"},{value:"high",label:"High"},{value:"max",label:"Max"}]}),i.jsxs(rt,{children:[S.w,"×",S.h," · ",(w/1e6).toFixed(0)," Mbit/s · about ",fl(k)," for ",dt(p),". MP4 at 60 fps is the best choice for YouTube."]})]}),i.jsxs(ve,{title:"Range",children:[i.jsxs("div",{className:"row wrap",children:[i.jsx("button",{className:`btn small${e.rangeStart===null&&e.rangeEnd===null?" on":""}`,onClick:()=>T(null,null),children:"Full track"}),i.jsx("button",{className:"btn small",onClick:z,title:"8 bars of build-up into the first drop",children:"Drop clip"}),i.jsx("button",{className:"btn small",onClick:()=>{z(),qe("export.resolution","short")},title:"Vertical 9:16 clip of the first drop",children:"Shorts / TikTok"})]}),i.jsx(a0,{label:"Start",value:v,onChange:_=>T(_,e.rangeEnd)}),i.jsx(a0,{label:"End",value:c,onChange:_=>T(e.rangeStart,_)}),i.jsx(R,{label:"Audio fade-out",path:"export.audioFadeOut",min:0,max:8,step:.1,unit:" s"})]}),i.jsxs(ve,{title:"Render",children:[y&&M&&i.jsxs("label",{className:"ctl toggle",children:[i.jsx("span",{className:"lbl",children:"Stream to disk"}),i.jsx("button",{type:"button",className:`switch${a?" on":""}`,onClick:()=>s(!a),children:i.jsx("i",{})})]}),y&&M&&i.jsx(rt,{children:"Recommended for long or 4K videos: frames are written to the file as they are encoded, so memory stays low."}),!y&&i.jsx(rt,{children:r0()?"This browser has no WebCodecs, so the video is recorded in real time. For frame-perfect export use a recent Chrome, Edge, Firefox or Safari.":"Video export is not supported in this browser."}),i.jsxs("button",{className:"btn primary big",disabled:!r||G||p<.5||!y&&!r0(),onClick:()=>void j(),children:[i.jsx(rh,{})," Render ",e.format.toUpperCase()]})]}),i.jsxs(ve,{title:"Still image",defaultOpen:!1,children:[i.jsxs(rt,{children:["Saves the frame at the playhead as a ",S.w,"×",S.h," PNG, handy for YouTube thumbnails and cover posts."]}),i.jsx("button",{className:"btn",disabled:!r||G||f,onClick:()=>void D(),children:f?"Rendering…":"Save frame as PNG"}),h&&i.jsx("p",{className:"hint",children:h})]}),l&&i.jsx("div",{className:"modal-backdrop",children:i.jsxs("div",{className:"modal",children:[i.jsx("h3",{children:l.result?"Video ready":l.error?"Export stopped":"Rendering video…"}),i.jsx("canvas",{ref:x,width:480,height:Math.round(480*S.h/S.w),className:"export-preview",style:{aspectRatio:`${S.w} / ${S.h}`}}),!l.result&&!l.error&&i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"bar big",children:i.jsx("i",{style:{width:`${W.toFixed(1)}%`}})}),i.jsx("div",{className:"export-stats",children:V?i.jsxs(i.Fragment,{children:[i.jsx("span",{children:V.stage==="preparing"?"Preparing encoder…":V.stage==="finalizing"?"Finalising file…":`Frame ${V.frame} / ${V.totalFrames}`}),V.stage==="rendering"&&i.jsxs("span",{children:[V.renderFps.toFixed(0)," fps · ",(V.renderFps/e.fps).toFixed(2),"× real time · ",dt(V.etaSeconds)," left"]})]}):i.jsx("span",{children:l.realtime!==null?"Recording in real time, keep this tab visible…":"Starting…"})}),i.jsx("button",{className:"btn ghost",onClick:()=>l.abort.abort(),children:"Cancel"})]}),l.result&&i.jsxs(i.Fragment,{children:[i.jsxs("p",{className:"ok",children:["Rendered ",i.jsx("b",{children:l.result.fileName})," · ",fl(l.result.bytes)," · ",l.result.videoCodec.toUpperCase()," + ",l.result.audioCodec.toUpperCase()," · in ",dt(l.result.seconds)]}),l.saveMsg&&i.jsx("p",{className:l.saved?"ok":"err",children:l.saveMsg}),i.jsxs("div",{className:"row",children:[l.blob&&i.jsx("button",{className:"btn primary",onClick:()=>void A(l.blob,l.result.fileName),children:l.saved?"Save again":"Save video"}),i.jsx("button",{className:"btn ghost",onClick:()=>u(null),children:"Close"})]})]}),l.error&&i.jsxs(i.Fragment,{children:[i.jsx("p",{className:"err",children:l.error}),i.jsx("button",{className:"btn ghost",onClick:()=>u(null),children:"Close"})]})]})})]})}function a0({label:e,value:t,onChange:n}){const[o,r]=q.useState(dt(t,!0));return q.useEffect(()=>r(dt(t,!0)),[t]),i.jsxs("div",{className:"ctl time-input",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"text",value:o,onChange:a=>r(a.target.value),onBlur:()=>{const a=Nv(o);a!==null?n(a):r(dt(t,!0))},onKeyDown:a=>a.key==="Enter"&&a.target.blur()}),i.jsx("button",{className:"btn small ghost",onClick:()=>n(ne.currentTime),title:"Use the playhead position",children:"← playhead"})]})}const vi=4,Vv=.8,Wv=640;let Bt=null,$e=null,po=null,Rn=null,No=null,Ln=null,Ja=0,xi=0,Kv=0,nn=0,es=0,ah=vi,xr=!1,mo=null,yr=null;function Gv(){mo=null,yr?.(),yr=null}function sh(){if($e&&!$e.isLost)return!0;try{return $e?.dispose(),Bt=document.createElement("canvas"),Bt.className="preset-live",$e=new ks(Bt,{fontWeight:jo,fontsVersion:Bo}),!0}catch(e){return console.warn("preset preview unavailable",e),$e=null,Bt=null,!1}}function Xv(){const e=K.get(),t=Sc();return!e.env||!e.interp||!e.track||t.length===0?null:((!po||!Rn||Rn.channels!==t)&&(po=new xs({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration}),Rn=null),(!Rn||Rn.env!==e.env||Rn.interp!==e.interp)&&(po.setAnalysis(e.env,e.interp),Rn={channels:t,env:e.env,interp:e.interp}),po)}function Yv(){const e=K.get(),t=e.track?.duration??0,n=e.interp&&e.interp.drops.length?e.interp.drops[0]-1:t*.4,o=Math.max(0,Math.min(t-vi,n));return[o,Math.max(o+.5,Math.min(t,o+vi))]}function lh(){if(!No||!$e)return;const e=No.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),n=Math.min(Wv,Math.max(64,Math.round(e.width*t))),o=Math.max(36,Math.round(n*e.height/Math.max(1,e.width)));($e.width!==n||$e.height!==o)&&$e.setSize(n,o)}function yi(e,t){if(!$e||!po||!Ln)return;const n=po.compute(e,t,Po(Ln));$e.render(Ln,n,{time:e,dt:t,rangeStart:-1e6,rangeEnd:1e6,frame:Kv++},zo(Ln))}function ih(){return Math.max(0,ne.visualTime+Q.get().sync.previewOffsetMs/1e3)}const ch=e=>{if(Ja=requestAnimationFrame(ch),!$e||!No||!Ln)return;if($e.isLost||K.get().exporting){Tc();return}const t=Math.min(.1,Math.max(0,(e-xi)/1e3));xi=e,lh(),ne.playing?(xr=!0,nn=ih()):(xr&&(xr=!1,nn=es),nn+=t,nn>=ah&&(nn=es)),yi(nn,t)};function Qv(){K.get().exporting||sh()}function ki(e,t){if(Tc(),K.get().exporting)return;const n=Xv();if(!n){mo={el:e,preset:t},yr=K.subscribe(()=>{const l=K.get();if(!mo||l.stage!=="ready"||!l.env||!l.interp)return;const u=mo;yr?.(),yr=null,setTimeout(()=>{mo===u&&u.el.isConnected&&ki(u.el,u.preset)},0)});return}if(!sh()||!Bt||!$e)return;No=e;const o=qr(Q.get(),t);o.fx.fadeIn=0,o.fx.fadeOut=0,Ln=o,yn(o.text.font),e.appendChild(Bt),lh(),[es,ah]=Yv(),xr=ne.playing;const r=xr?ih():es;$e.reset(),n.reset();const a=1/30;for(let l=Math.max(0,r-Vv);l<r-1e-6;l+=a)yi(l,a);nn=r,yi(nn,a);const s=Bt;requestAnimationFrame(()=>s.classList.add("on")),xi=performance.now(),Ja=requestAnimationFrame(ch)}function Tc(e){e&&e!==No&&e!==mo?.el||(Gv(),cancelAnimationFrame(Ja),Ja=0,Bt&&(Bt.classList.remove("on"),Bt.remove()),No=null,Ln=null)}const wi=new Map,bi=new Set;let dl="",hl=!1,pl=!1,uh=0;function Zv(e){return wi.get(e)}function Jv(){return uh}function e1(e){return bi.add(e),()=>bi.delete(e)}async function t1(e){const t=K.get(),n=Sc();if(!t.env||!t.interp||!t.track||n.length===0)return null;let o=null;try{const r=document.createElement("canvas");o=new ks(r,{preserveDrawingBuffer:!0,loseContextOnDispose:!0,fontWeight:jo,fontsVersion:Bo}),o.setSize(320,180);const a=new xs({channels:n,sampleRate:t.env.sampleRate,duration:t.track.duration});a.setAnalysis(t.env,t.interp);const s=t.interp.drops.length?t.interp.drops[0]:Math.min(t.track.duration*.5,20),l=Math.min(t.track.duration,s+.42),u={...e,fx:{...e.fx,fadeIn:0,fadeOut:0}},f=30;let d=0;for(let h=Math.max(0,l-.6);h<=l+1e-6;h+=1/f){const m=a.compute(h,1/f,Po(u));o.render(u,m,{time:h,dt:1/f,rangeStart:0,rangeEnd:t.track.duration,frame:d++},zo(u))}return r.toDataURL("image/jpeg",.8)}catch(r){return console.warn("look thumbnail failed",r),null}finally{o?.dispose()}}async function fh(){const e=K.get(),t=Sc();if(!e.env||!e.interp||!e.track||t.length===0)return;if(hl){pl=!0;return}const n=Q.get(),o=[e.track.name,e.track.duration,n.meta.artist,n.meta.title,n.background.imageId,n.center.imageId,n.text.font].join("|");if(o===dl)return;dl=o,hl=!0;let r=null;try{const a=document.createElement("canvas");r=new ks(a,{preserveDrawingBuffer:!0,loseContextOnDispose:!0,fontWeight:jo,fontsVersion:Bo}),r.setSize(320,180);const s=new xs({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration});s.setAnalysis(e.env,e.interp);const l=e.interp.drops.length?e.interp.drops[0]:Math.min(e.track.duration*.5,20),u=Math.min(e.track.duration,l+.42),f=30;let d=0;for(const h of ys){if(dl!==o)break;const m=qr(Q.get(),h);m.fx.fadeIn=0,m.fx.fadeOut=0,r.reset(),s.reset();for(let y=Math.max(0,u-.6);y<=u+1e-6;y+=1/f){const M=s.compute(y,1/f,Po(m));r.render(m,M,{time:y,dt:1/f,rangeStart:0,rangeEnd:e.track.duration,frame:d++},zo(m))}const x=await new Promise(y=>a.toBlob(y,"image/jpeg",.85));if(x){const y=wi.get(h.id);y&&URL.revokeObjectURL(y),wi.set(h.id,URL.createObjectURL(x)),uh++,bi.forEach(M=>M())}await new Promise(y=>setTimeout(y,0))}}catch(a){console.warn("preset thumbnails failed",a)}finally{r?.dispose(),hl=!1,pl&&(pl=!1,setTimeout(()=>void fh(),50))}}function ml(e,t,n){const o=Math.max(e,t,n),r=Math.min(e,t,n),a=o-r;let s=0;return a>1e-6&&(o===e?s=((t-n)/a+6)%6:o===t?s=(n-e)/a+2:s=(e-t)/a+4,s/=6),[s,o>0?a/o:0,o]}function gl(e,t,n){const o=Math.floor(e*6),r=e*6-o,a=n*(1-t),s=n*(1-r*t),l=n*(1-(1-r)*t);switch((o%6+6)%6){case 0:return[n,l,a];case 1:return[s,n,a];case 2:return[a,n,l];case 3:return[a,s,n];case 4:return[l,a,n];default:return[n,a,s]}}const Dt=24;function n1(e,t){const n=Math.abs(e-t)%Dt;return Math.min(n,Dt-n)}function o1(e){const t=new Float64Array(Dt),n=new Float64Array(Dt),o=new Float64Array(Dt),r=new Float64Array(Dt);for(let d=0;d+3<e.length;d+=4){if(e[d+3]<128)continue;const h=e[d]/255,m=e[d+1]/255,x=e[d+2]/255,[y,M,S]=ml(h,m,x);if(S<.12||M<.2)continue;const v=Math.pow(M,1.5)*(.35+S),c=Math.floor(y*Dt)%Dt;t[c]+=v,n[c]+=h*v,o[c]+=m*v,r[c]+=x*v}const a=Array.from({length:Dt},(d,h)=>h).sort((d,h)=>t[h]-t[d]),s=[];for(const d of a)if(t[d]<=0||t[d]<t[a[0]]*.03||(s.every(h=>n1(h,d)>=3)&&s.push(d),s.length===3))break;if(s.length===0)return["#ffffff","#9e9e9e","#e3e3e3"];const l=s.map(d=>{const[h,m,x]=ml(n[d]/t[d],o[d]/t[d],r[d]/t[d]);return gl(h,Math.min(1,.2+m*.9),Math.max(.85,x))}),[u,f]=ml(...l[0]);return l.length<2&&l.push(gl((u+.94)%1,Math.min(1,f*1.05),.7)),l.length<3&&l.push(gl((u+.07)%1,f*.35,1)),[ll(l[0]),ll(l[1]),ll(l[2])]}function r1(e){const n=document.createElement("canvas");n.width=56,n.height=56;const o=n.getContext("2d",{willReadFrequently:!0});return o?(o.drawImage(e,0,0,56,56),o1(o.getImageData(0,0,56,56).data)):null}const dh="canvasbeats.looks.v1",Si=new Set;let ir=null;function a1(e){const t=e;return!!t&&typeof t.id=="string"&&typeof t.name=="string"&&!!t.look&&typeof t.look=="object"}function Ec(){if(!ir)try{const e=localStorage.getItem(dh),t=e?JSON.parse(e):[];ir=Array.isArray(t)?t.filter(a1):[]}catch{ir=[]}return ir}function s1(e){return Si.add(e),()=>Si.delete(e)}function Mi(e){ir=e,Si.forEach(t=>t());try{return localStorage.setItem(dh,JSON.stringify(e)),!0}catch{return!1}}function l1(e){const t=JSON.parse(JSON.stringify(e));return{palette:t.palette,background:{...t.background,imageId:null},overlays:t.overlays,spectrum:t.spectrum,center:{...t.center,imageId:null},particles:t.particles,text:t.text,lyrics:{y:t.lyrics.y,size:t.lyrics.size,color:t.lyrics.color,glow:t.lyrics.glow,uppercase:t.lyrics.uppercase},fx:t.fx,progress:t.progress}}function i1(e,t){const n=Ec();let o=n.length+1;for(;n.some(s=>s.name===`My look ${o}`);)o++;const r={id:`look-${Date.now().toString(36)}`,name:`My look ${o}`,created:Date.now(),thumb:t,look:l1(e)};let a=Mi([r,...n]);return!a&&t&&(r.thumb=null,a=Mi([r,...n])),{look:r,stored:a}}function c1(e){Mi(Ec().filter(t=>t.id!==e))}function u1(e){const t=e.look.palette;let n="";try{n=new Date(e.created).toLocaleDateString()}catch{}return{id:e.id,name:e.name,tags:n?`saved · ${n}`:"saved",group:"mine",swatch:[t?.a??"#888888",t?.b??"#444444",t?.c??"#ffffff"],patch:e.look}}const pa={image:["Image / cover art","Your picture"],stage:["Festival stage","Scenes"],city:["Neon city skyline","Scenes"],aurora:["Aurora + mountains","Scenes"],stars:["Night sky","Scenes"],ocean:["Sunset ocean","Scenes"],clouds:["Dreamy clouds","Scenes"],rain:["Rainy window","Scenes"],tunnel:["Neon tunnel","Energetic"],warp:["Hyperspace warp","Energetic"],lasers:["Laser show","Energetic"],hex:["Hex shockwave grid","Energetic"],grid:["Retro grid + sun","Energetic"],kaleido:["Kaleidoscope fractal","Energetic"],plasma:["Liquid plasma","Energetic"],matrix:["Digital rain","Energetic"],sunburst:["Sunburst","Energetic"],nebula:["Nebula smoke","Soft & minimal"],bokeh:["Bokeh lights","Soft & minimal"],silk:["Silk lines","Soft & minimal"],shapes:["Floating shapes","Soft & minimal"],gradient:["Soft gradient","Soft & minimal"],void:["Minimal void","Soft & minimal"]},s0=["Your picture","Scenes","Energetic","Soft & minimal"],l0=[...eh].sort((e,t)=>s0.indexOf(pa[e][1])-s0.indexOf(pa[t][1])).map(e=>({value:e,label:pa[e][0],group:pa[e][1]})),ma={"radial-bars":["Radial bars","Around the centre"],"radial-wave":["Radial layered wave","Around the centre"],hud:["Sci-fi HUD","Around the centre"],blob:["Liquid orb","Around the centre"],petals:["Flower / mandala","Around the centre"],arc:["Arc bars","Around the centre"],rings:["Level rings","Around the centre"],"circle-scope":["Circular scope","Around the centre"],"linear-bars":["Bars","Horizontal"],"center-bars":["Centre bars (audiogram)","Horizontal"],blocks:["LED meter","Horizontal"],dots:["Dot matrix","Horizontal"],line:["Thin line","Horizontal"],"linear-wave":["Mountain wave","Horizontal"],ribbons:["Voice ribbons","Voice & waveform"],waveform:["Scrolling waveform","Voice & waveform"],oscilloscope:["Oscilloscope","Voice & waveform"],ridges:["Ridgelines","Over time & 3D"],spectrogram:["Spectrogram","Over time & 3D"],terrain:["3D terrain","Over time & 3D"],none:["Off",void 0]},i0=["Around the centre","Horizontal","Voice & waveform","Over time & 3D"],f1=[...tv].sort((e,t)=>i0.indexOf(ma[e][1]??"")-i0.indexOf(ma[t][1]??"")).map(e=>({value:e,label:ma[e][0],group:ma[e][1]})),d1={none:"Off",warp:"Warp",embers:"Embers",dust:"Dust",sparks:"Sparks",orbit:"Orbit",confetti:"Confetti",sphere:"3D sphere",snow:"Snow",rain:"Rain",bubbles:"Bubbles",fireflies:"Fireflies",petals:"Petals",hearts:"Hearts",notes:"Music notes"},h1=["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"],p1=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffffff","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#00d2ff","#4a00e0","#8e2de2"],["#f72585","#7209b7","#4cc9f0"],["#ffafcc","#bde0fe","#cdb4db"],["#ff9e00","#ff006e","#8338ec"],["#ffd166","#c9a227","#fff1c1"],["#f4a261","#2a9d8f","#e9c46a"],["#48cae4","#023e8a","#ffd6a5"],["#52b788","#1b4332","#d8f3dc"],["#ffffff","#8a8a8a","#ffffff"]],m1=typeof window<"u"&&!!window.matchMedia?.("(hover: none)").matches;function hh({preset:e,active:t,onApply:n,thumbUrl:o}){const r=q.useRef(null),a=q.useRef(0),s=q.useRef(!1),l=d=>{window.clearTimeout(a.current),a.current=window.setTimeout(()=>{r.current&&ki(r.current,e)},d)},u=()=>{window.clearTimeout(a.current),r.current&&Tc(r.current)};q.useEffect(()=>u,[]);const f=o!==void 0?o:Zv(e.id);return i.jsxs("button",{className:`preset${t?" on":""}`,onPointerEnter:d=>{d.pointerType!=="touch"&&l(140)},onPointerLeave:u,onPointerDown:d=>{d.pointerType==="touch"&&(s.current=!1,window.clearTimeout(a.current),a.current=window.setTimeout(()=>{s.current=!0,navigator.vibrate?.(8),r.current&&ki(r.current,e)},320))},onPointerUp:d=>{d.pointerType==="touch"&&u()},onPointerCancel:u,onFocus:d=>{try{d.currentTarget.matches(":focus-visible")&&l(250)}catch{}},onBlur:u,onContextMenu:d=>{s.current&&d.preventDefault()},onClick:d=>{if(s.current){s.current=!1,d.preventDefault();return}n()},children:[i.jsx("span",{ref:r,className:"swatch",style:{background:`linear-gradient(120deg, ${e.swatch[0]}, ${e.swatch[1]} 55%, ${e.swatch[2]})`},children:f&&i.jsx("img",{src:f,alt:"",loading:"lazy",draggable:!1})}),i.jsx("span",{className:"preset-name",children:e.name}),i.jsx("span",{className:"preset-tags",children:e.tags})]})}function g1({look:e,active:t,onApply:n}){const[o,r]=q.useState(!1),a=u1(e);return q.useEffect(()=>{if(!o)return;const s=setTimeout(()=>r(!1),3e3);return()=>clearTimeout(s)},[o]),i.jsxs("div",{className:"preset-wrap",children:[i.jsx(hh,{preset:a,active:t,thumbUrl:e.thumb,onApply:()=>n(a)}),i.jsx("button",{type:"button",className:`preset-del${o?" confirm":""}`,title:"Delete this saved look","aria-label":o?`Confirm deleting ${e.name}`:`Delete ${e.name}`,onClick:()=>o?c1(e.id):r(!0),children:o?"Delete?":"×"})]})}function v1(){const[e,t]=q.useState(null),[n,o]=q.useState(!1),r=q.useSyncExternalStore(s1,Ec),a=m=>{Q.set(qr(Q.get(),m)),t(m.id),yn(String(m.patch.text?.font??"Orbitron"))},s=async()=>{if(!n){o(!0);try{const m=Q.get(),x=await t1(m),{look:y,stored:M}=i1(m,x);t(y.id),Pe(M?`Saved as “${y.name}” in My looks.`:"This browser would not store it, so the look is kept only until you close the page.",M?"info":"error"),setTimeout(()=>document.getElementById("pg-mine")?.scrollIntoView({behavior:"smooth",block:"start"}),50)}finally{o(!1)}}},l=ge(K,m=>m.interp),u=re(m=>m.meta.artist),f=re(m=>m.meta.title),d=re(m=>m.background.imageId),h=re(m=>m.center.imageId);return q.useSyncExternalStore(e1,Jv),q.useEffect(()=>{const m=setTimeout(()=>void fh(),400);return()=>clearTimeout(m)},[l,u,f,d,h]),i.jsxs("div",{className:"panel",onPointerEnter:m=>m.pointerType==="mouse"&&Qv(),children:[i.jsxs("div",{className:"row look-head",children:[i.jsxs(rt,{children:[m1?"Press and hold a look to preview it with your track, tap to use it.":"Hover a look to see it move with your track, click to use it."," Then fine-tune it in the other tabs. Your text, images and sync settings are kept."]}),i.jsx("button",{className:"btn small",title:"Random preset and colours",onClick:()=>{const m=Dg(Q.get());Q.set(m),t(null),yn(m.text.font)},children:"🎲 Surprise me"}),i.jsx("button",{className:"btn small",title:"Save the current look (colours, scene, spectrum, effects, text style) to My looks",disabled:n,onClick:()=>void s(),children:n?"Saving…":"＋ Save look"})]}),i.jsxs("div",{className:"chips preset-jump",children:[r.length>0&&i.jsx("button",{className:"chip",onClick:()=>document.getElementById("pg-mine")?.scrollIntoView({behavior:"smooth",block:"start"}),children:"My looks"}),Vu.map(m=>i.jsx("button",{className:"chip",onClick:()=>document.getElementById(`pg-${m.id}`)?.scrollIntoView({behavior:"smooth",block:"start"}),children:m.short},m.id))]}),r.length>0&&i.jsxs("div",{children:[i.jsx("div",{className:"preset-group",id:"pg-mine",children:"My looks"}),i.jsx("div",{className:"preset-grid",children:r.map(m=>i.jsx(g1,{look:m,active:e===m.id,onApply:a},m.id))})]}),Vu.map(({id:m,title:x})=>({id:m,title:x,list:ys.filter(y=>y.group===m)})).map(({id:m,title:x,list:y})=>i.jsxs("div",{children:[i.jsx("div",{className:"preset-group",id:`pg-${m}`,children:x}),i.jsx("div",{className:"preset-grid",children:y.map(M=>i.jsx(hh,{preset:M,active:e===M.id,onApply:()=>a(M)},M.id))})]},m))]})}function x1(){const e=ge(K,f=>f.track),t=ge(K,f=>f.interp),n=re(f=>f.sync.bpmOverride),o=re(f=>(f.sync.addedDrops?.length??0)+(f.sync.removedDrops?.length??0)),r=q.useRef(null),[a,s]=q.useState([]),l=()=>{const f=performance.now(),d=[...a.filter(h=>f-h<3e3),f];if(s(d),d.length>=4){const h=(d[d.length-1]-d[0])/(d.length-1);qe("sync.bpmOverride",Math.round(6e4/h*10)/10)}},u=n??t?.bpm??0;return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Track",children:[i.jsxs("div",{className:"track-card",children:[i.jsx(Fv,{}),i.jsxs("div",{children:[i.jsx("div",{className:"track-name",children:e?e.name:"No track loaded"}),i.jsx("div",{className:"track-meta",children:e?`${dt(e.duration)} · ${e.sampleRate/1e3} kHz · ${e.channels===1?"mono":"stereo"}`:"Drop an audio file anywhere"})]})]}),i.jsxs("div",{className:"row",children:[i.jsx("button",{className:"btn primary",onClick:()=>r.current?.click(),children:"Open audio…"}),!e?.isDemo&&i.jsx("button",{className:"btn ghost",onClick:()=>void Wd(),children:"Load demo"})]}),i.jsx("input",{ref:r,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:f=>{const d=f.target.files?.[0];d&&$r(d,d.name,{persist:!0,autoMeta:!0}),f.target.value=""}}),i.jsx(Za,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),i.jsx(Za,{label:"Title",path:"meta.title",placeholder:"Track title"})]}),i.jsx(ve,{title:"Analysis",children:t?i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"stats",children:[i.jsxs("div",{children:[i.jsx("b",{children:t.bpm.toFixed(t.bpm%1?2:0)}),i.jsxs("span",{children:["BPM",n?" (manual)":""]})]}),i.jsxs("div",{children:[i.jsx("b",{children:t.kicks.length}),i.jsx("span",{children:t.pulseSource==="onsets"?"notes":"kicks"})]}),i.jsxs("div",{children:[i.jsx("b",{children:t.drops.length}),i.jsx("span",{children:"drops"})]}),i.jsxs("div",{children:[i.jsxs("b",{children:[Math.round(t.bpmConfidence*100),"%"]}),i.jsx("span",{children:"grid fit"})]})]}),t.pulseSource==="onsets"&&i.jsx(rt,{children:"No kick drum in this track, so the visuals pulse on the notes instead (piano, guitar, vocals…)."}),i.jsx(rt,{children:"Double-click the timeline to add a drop the analysis missed, or to remove a wrong one."}),o>0&&i.jsxs("button",{className:"btn small ghost",onClick:()=>Q.update(f=>{f.sync.addedDrops=[],f.sync.removedDrops=[]}),children:["Reset drop edits (",o,")"]}),t.drops.length>0&&i.jsx("div",{className:"chips",children:Array.from(t.drops).map((f,d)=>i.jsxs("button",{className:"chip",onClick:()=>kn(Math.max(0,f-4)),title:"Jump 4 s before the drop",children:["Drop ",d+1," · ",dt(f)]},d))})]}):i.jsx(rt,{children:"Analysis appears here once a track is loaded."})}),i.jsxs(ve,{title:"Sync",children:[i.jsxs("div",{className:"ctl bpm-row",children:[i.jsx("span",{className:"lbl",children:"Tempo"}),i.jsxs("div",{className:"bpm-ctl",children:[i.jsx("input",{type:"number",min:40,max:400,step:.1,value:u?Number(u.toFixed(2)):"",onChange:f=>{const d=parseFloat(f.target.value);qe("sync.bpmOverride",Number.isFinite(d)&&d>0?d:null)}}),i.jsx("button",{className:"btn small ghost",onClick:()=>qe("sync.bpmOverride",u/2),title:"Half tempo",children:"½"}),i.jsx("button",{className:"btn small ghost",onClick:()=>qe("sync.bpmOverride",u*2),title:"Double tempo",children:"×2"}),i.jsx("button",{className:"btn small ghost",onClick:l,title:"Tap along to the beat (4+ taps)",children:"Tap"}),i.jsx("button",{className:`btn small${n?"":" on"}`,onClick:()=>qe("sync.bpmOverride",null),title:"Use detected tempo",children:"Auto"})]})]}),i.jsx(R,{label:"Beat offset",path:"sync.beatOffsetMs",min:-250,max:250,step:1,unit:" ms",hint:"Shifts the beat grid"}),i.jsx(R,{label:"Kick sensitivity",path:"sync.sensitivity",min:0,max:1,step:.01,display:100,unit:"%",hint:"Higher finds softer kicks"}),i.jsx(R,{label:"Kick decay",path:"sync.kickDecay",min:.05,max:.6,step:.01,unit:" s",hint:"How long each kick pulse lasts"}),i.jsx(R,{label:"Preview delay",path:"sync.previewOffsetMs",min:-150,max:150,step:1,unit:" ms",hint:"Only for the live preview; compensates Bluetooth / audio latency. Exports are always exact."}),i.jsx(rt,{children:"Kicks, build-ups and drops are detected offline from the whole track, so the visuals hit exactly on the kick, including in the exported video."})]})]})}function y1(){const e=re(r=>r.background.mode),t=re(r=>r.palette.dropColors),n=re(r=>r.overlays.fire),o=re(r=>r.overlays.crowd);return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Colours",children:[i.jsxs("div",{className:"palette-row",children:[i.jsx(wt,{label:"Primary",path:"palette.a"}),i.jsx(wt,{label:"Secondary",path:"palette.b"}),i.jsx(wt,{label:"Accent",path:"palette.c"})]}),i.jsx("div",{className:"palettes",children:p1.map((r,a)=>i.jsx("button",{className:"pal",title:"Apply palette",style:{background:`linear-gradient(90deg, ${r[0]} 0 33%, ${r[1]} 33% 66%, ${r[2]} 66%)`},onClick:()=>Q.update(s=>{s.palette.a=r[0],s.palette.b=r[1],s.palette.c=r[2]})},a))}),i.jsx("button",{className:"btn small cover-colours",title:"Pick the palette from your cover art or background image",onClick:()=>{const r=Q.get(),a=Ae.image(r.center.imageId)??Ae.image(r.background.imageId);if(!a){Pe("Add your cover art first (Elements › Logo / cover, or Scene › Background › Image).");return}const s=r1(a.source);s&&(Q.update(l=>{l.palette.a=s[0],l.palette.b=s[1],l.palette.c=s[2]}),Pe("Colours matched to your cover art."))},children:"🎨 Match colours to cover art"}),i.jsx(bo,{label:"Drop colours",path:"palette.dropColors",hint:"Blend to a second palette when the track gets intense (drops)"}),t&&i.jsxs("div",{className:"palette-row",children:[i.jsx(wt,{label:"Drop primary",path:"palette.da"}),i.jsx(wt,{label:"Drop secondary",path:"palette.db"}),i.jsx(wt,{label:"Drop accent",path:"palette.dc"})]}),i.jsx(R,{label:"Hue drift",path:"palette.hueSpeed",min:-30,max:30,step:.5,unit:"°/s"}),i.jsx(R,{label:"Hue jump on drop",path:"palette.dropHueShift",min:0,max:180,step:1,unit:"°"})]}),i.jsxs(ve,{title:"Background",children:[i.jsx(Lo,{label:"Style",path:"background.mode",options:l0}),i.jsx(Lo,{label:"Drop scene",path:"background.dropMode",options:[{value:"same",label:"Same as style"},...l0]}),e==="image"?i.jsxs(i.Fragment,{children:[i.jsx(Cc,{label:"Image",path:"background.imageId",hint:"Cover art or any picture; it pulses with the kicks"}),i.jsx(R,{label:"Blur",path:"background.imageBlur"}),i.jsx(R,{label:"Darken",path:"background.imageDim"}),i.jsx(R,{label:"Kick zoom",path:"background.imageKickZoom"}),i.jsx(R,{label:"Drift",path:"background.imageDrift",hint:"Slow Ken Burns motion"}),i.jsx(R,{label:"Kaleidoscope",path:"background.imageKaleido",min:0,max:12,step:1,hint:"0 = off"})]}):i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Speed",path:"background.speed"}),i.jsx(R,{label:"Scale",path:"background.scale"}),i.jsx(R,{label:"Detail",path:"background.detail"}),i.jsx(R,{label:"Twist",path:"background.twist"})]}),i.jsx(R,{label:"Brightness",path:"background.brightness",min:0,max:1.5}),i.jsx(R,{label:"Music reactivity",path:"background.react",hint:"How much energy and kicks drive the motion"})]}),i.jsxs(ve,{title:"Atmosphere",children:[i.jsx(R,{label:"Lasers",path:"overlays.lasers"}),i.jsx(R,{label:"Smoke",path:"overlays.smoke"}),i.jsx(R,{label:"Fire & pyro",path:"overlays.fire",hint:"Flames at the bottom; pyro jets fire on kicks"}),n>0&&i.jsx(R,{label:"Flame height",path:"overlays.fireHeight"}),i.jsx(R,{label:"God rays",path:"overlays.rays",hint:"Light rays streaming from the centre, brighter on kicks"}),i.jsx(R,{label:"Lightning",path:"overlays.lightning",hint:"Lightning strikes on every drop and on some big kicks"}),i.jsx(R,{label:"Festival crowd",path:"overlays.crowd",hint:"Backlit crowd silhouettes in the foreground; people jump on the kicks"}),o>0&&i.jsx(R,{label:"Crowd height",path:"overlays.crowdHeight"}),i.jsx(R,{label:"Light leaks",path:"overlays.leaks",hint:"Warm film light leaks drifting in from the edges, brighter on drops"})]})]})}function k1(){const e=re(m=>m.spectrum.style),t=re(m=>m.center.enabled),n=re(m=>m.particles.mode),o=h1.includes(e),r=["radial-wave","linear-wave","blob","ribbons","petals","rings"].includes(e),a=["radial-bars","linear-bars","center-bars","blocks","dots","arc","waveform"].includes(e),s=["radial-bars","linear-bars","blocks","dots","arc"].includes(e),l=e==="blocks"||e==="dots",u=!["oscilloscope","circle-scope","ribbons","rings"].includes(e),f=["radial-bars","radial-wave","circle-scope","petals"].includes(e),d=e==="rings"?"Rings":e==="ribbons"?"Ribbons":e==="petals"?"Petal layers":"Layers",h=e==="waveform"?"Bars":e==="petals"?"Bands (petals)":"Bands";return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Spectrum",children:[i.jsx(Lo,{label:"Style",path:"spectrum.style",options:f1}),e!=="none"&&i.jsxs(i.Fragment,{children:[u&&i.jsx(R,{label:h,path:"spectrum.bars",min:16,max:160,step:1}),o?i.jsx(R,{label:"Radius",path:"spectrum.radius",min:.05,max:.4,step:.005}):i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Width",path:"spectrum.width",min:.2,max:1}),i.jsx(R,{label:"Position X",path:"spectrum.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"spectrum.y",min:-1,max:1})]}),i.jsx(R,{label:"Height",path:"spectrum.height",min:.02,max:.45,step:.005}),!l&&i.jsx(R,{label:"Thickness",path:"spectrum.thickness",min:0,max:.02,step:5e-4,digits:4}),(a||e==="rings")&&i.jsx(R,{label:"Gap",path:"spectrum.gap",min:0,max:.9}),e==="ridges"&&i.jsx(R,{label:"Line spacing",path:"spectrum.gap",min:0,max:.9}),a&&e!=="waveform"&&i.jsx(R,{label:"Smoothing",path:"spectrum.smooth",hint:"Blends each bar with its neighbours into soft hills"}),s&&i.jsx(bo,{label:"Peak caps",path:"spectrum.peaks",hint:"Small caps that hold at the peak and fall slowly"}),r&&i.jsx(R,{label:d,path:"spectrum.layers",min:1,max:8,step:1}),i.jsx(bo,{label:"Mirror",path:"spectrum.mirror"}),o&&i.jsx(R,{label:"Rotation",path:"spectrum.rotate",min:-180,max:180,step:1,unit:"°"}),i.jsx(gn,{label:"Colour",path:"spectrum.colorMode",options:[{value:"palette",label:"Palette"},{value:"reactive",label:"Reactive"},{value:"rainbow",label:"Rainbow"},{value:"mono",label:"Mono"}]}),i.jsx(R,{label:"Kick bounce",path:"spectrum.kickScale",min:0,max:1.5}),f&&i.jsx(R,{label:"Kick echo",path:"spectrum.echo",hint:"Copies of the spectrum fly outward as rings on each kick"}),i.jsx(R,{label:"Opacity",path:"spectrum.opacity"})]})]}),e!=="none"&&i.jsxs(ve,{title:"Spectrum tuning",defaultOpen:!1,children:[i.jsx(R,{label:"Fall speed",path:"spectrum.release",min:.03,max:.6,step:.01,unit:" s"}),i.jsx(R,{label:"Gain",path:"spectrum.gainDb",min:-24,max:24,step:.5,unit:" dB"}),i.jsx(R,{label:"Range",path:"spectrum.rangeDb",min:20,max:90,step:1,unit:" dB"}),i.jsx(R,{label:"Treble lift",path:"spectrum.tiltDb",min:0,max:8,step:.1,unit:" dB/oct"}),i.jsx(R,{label:"Lowest freq",path:"spectrum.minHz",min:20,max:200,step:1,unit:" Hz"}),i.jsx(R,{label:"Highest freq",path:"spectrum.maxHz",min:2e3,max:2e4,step:100,unit:" Hz"})]}),i.jsx(ve,{title:"Logo / centre",aside:i.jsx(w1,{}),children:t?i.jsxs(i.Fragment,{children:[i.jsx(gn,{label:"Shape",path:"center.shape",options:[{value:"circle",label:"Circle"},{value:"square",label:"Cover"},{value:"vinyl",label:"Vinyl"}]}),i.jsx(Cc,{label:"Logo / cover",path:"center.imageId",hint:"Your logo or cover art. On the vinyl it becomes the record label."}),i.jsx(R,{label:"Size",path:"center.radius",min:.04,max:.4,step:.005}),i.jsx(R,{label:"Kick pulse",path:"center.kickScale",min:0,max:1.5}),i.jsx(R,{label:"Ring",path:"center.ring"}),i.jsx(R,{label:"Ring glow",path:"center.ringGlow"}),i.jsx(R,{label:"Shock rings",path:"center.shockRings",hint:"Rings that fly out on each kick"}),i.jsx(R,{label:"Jelly wobble",path:"center.wobble",hint:"Squash and stretch on each kick"}),i.jsx(R,{label:"Spin",path:"center.spin",min:-1,max:1}),i.jsx(R,{label:"Position X",path:"center.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"center.y",min:-1,max:1})]}):i.jsx(rt,{children:"Centre element is off. Radial spectrums still use this position."})}),i.jsxs(ve,{title:"Particles",children:[i.jsx(Lo,{label:"Type",path:"particles.mode",options:nv.map(m=>({value:m,label:d1[m]}))}),n!=="none"&&i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Amount",path:"particles.count",min:20,max:2500,step:10}),i.jsx(R,{label:"Size",path:"particles.size"}),i.jsx(R,{label:"Speed",path:"particles.speed"}),i.jsx(R,{label:"Kick boost",path:"particles.kickBoost",min:0,max:1.5}),i.jsx(R,{label:"Opacity",path:"particles.opacity"}),i.jsx(bo,{label:"Drop burst",path:"particles.dropBurst",hint:"An explosion of sparks on every drop"}),i.jsx(gn,{label:"Colour",path:"particles.colorMode",options:[{value:"palette",label:"Palette"},{value:"white",label:"White"},{value:"fire",label:"Fire"}]})]})]})]})}function w1(){const e=re(t=>t.center.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>qe("center.enabled",!e),children:i.jsx("i",{})})}function b1(){const e=re(f=>f.text.enabled),t=re(f=>f.text.font),n=re(f=>f.progress.enabled),o=re(f=>f.text.stroke),r=re(f=>!!f.watermark.imageId),a=re(f=>f.lyrics.cues.length),s=q.useRef(null);oh();const l=q.useRef(null),u=Cg();return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Title text",aside:i.jsx(S1,{}),children:[i.jsx(Za,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),i.jsx(Za,{label:"Title",path:"meta.title",placeholder:"Track title"}),e&&i.jsxs(i.Fragment,{children:[i.jsxs("label",{className:"ctl select",children:[i.jsx("span",{className:"lbl",children:"Font"}),i.jsxs("select",{value:t,style:{fontFamily:`"${t}"`},onChange:f=>{yn(f.target.value),qe("text.font",f.target.value)},children:[u.length>0&&i.jsx("optgroup",{label:"Your fonts",children:u.map(f=>i.jsx("option",{value:f.family,children:f.label},f.family))}),i.jsx("optgroup",{label:"Built-in",children:kc.map(f=>i.jsx("option",{value:f.family,children:f.label},f.family))})]})]}),i.jsxs("div",{className:"row end",children:[i.jsx("button",{className:"btn small ghost",onClick:()=>l.current?.click(),children:"Upload font…"}),i.jsx("input",{ref:l,type:"file",accept:".ttf,.otf,.woff,.woff2",hidden:!0,onChange:async f=>{const d=f.target.files?.[0];if(d){try{const h=await Ae.add(d,d.name);qe("text.font",Ae.fontFamily(h))}catch{Pe("That font file could not be loaded.","error")}f.target.value=""}}})]}),i.jsx(R,{label:"Size",path:"text.size",min:.015,max:.15,step:.001,digits:3}),i.jsx(R,{label:"Title size",path:"text.subSize",min:.2,max:1.2,hint:"Size of the second line relative to the first"}),i.jsx(R,{label:"Letter spacing",path:"text.spacing",min:-.05,max:.5}),i.jsx(bo,{label:"UPPERCASE",path:"text.uppercase"}),i.jsx(gn,{label:"Align",path:"text.align",options:[{value:"left",label:"Left"},{value:"center",label:"Centre"},{value:"right",label:"Right"}]}),i.jsx(R,{label:"Position X",path:"text.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"text.y",min:-1,max:1}),i.jsx(wt,{label:"Artist colour",path:"text.color"}),i.jsx(wt,{label:"Title colour",path:"text.subColor"}),i.jsx(R,{label:"Outline",path:"text.stroke"}),o>0&&i.jsx(wt,{label:"Outline colour",path:"text.strokeColor"}),i.jsx(R,{label:"Glow",path:"text.glow"}),i.jsx(R,{label:"Kick pulse",path:"text.pulse"}),i.jsx(R,{label:"Glitch",path:"text.glitch"}),i.jsx(Lo,{label:"Letter animation",path:"text.anim",options:[{value:"none",label:"None"},{value:"bounce",label:"Bounce on kicks"},{value:"wave",label:"Wave"},{value:"jitter",label:"Jitter"},{value:"flicker",label:"Neon flicker"},{value:"explode",label:"Explode on drops"}]}),i.jsx(R,{label:"Animation amount",path:"text.animAmount"}),i.jsx(R,{label:"Intro title card",path:"text.intro",min:0,max:10,step:.5,unit:" s",hint:"Shows the title big in the centre at the start of the video, then glides it into place (0 = off)"})]})]}),i.jsxs(ve,{title:"Lyrics / subtitles",defaultOpen:!1,children:[i.jsx(rt,{children:"Load time-coded lyrics (.lrc) or subtitles (.srt). Each line pops in on time, using the title font."}),i.jsxs("div",{className:"row",children:[i.jsx("button",{className:"btn small",onClick:()=>s.current?.click(),children:"Load .lrc / .srt…"}),a>0&&i.jsxs("button",{className:"btn small ghost",onClick:()=>qe("lyrics.cues",[]),children:["Clear (",a," lines)"]})]}),i.jsx("input",{ref:s,type:"file",accept:".lrc,.srt,.txt",hidden:!0,onChange:async f=>{const d=f.target.files?.[0];f.target.value="",d&&await Gd(d)}}),a>0&&i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Position Y",path:"lyrics.y",min:-1,max:1}),i.jsx(R,{label:"Size",path:"lyrics.size",min:.015,max:.12,step:.001,digits:3}),i.jsx(wt,{label:"Colour",path:"lyrics.color"}),i.jsx(R,{label:"Glow",path:"lyrics.glow"}),i.jsx(bo,{label:"UPPERCASE",path:"lyrics.uppercase"})]})]}),i.jsxs(ve,{title:"Channel logo (watermark)",children:[i.jsx(Cc,{label:"Image",path:"watermark.imageId",hint:"PNG with transparency works best"}),r&&i.jsxs(i.Fragment,{children:[i.jsx(gn,{label:"Corner",path:"watermark.corner",options:[{value:"tl",label:"↖"},{value:"tr",label:"↗"},{value:"bl",label:"↙"},{value:"br",label:"↘"}]}),i.jsx(R,{label:"Size",path:"watermark.size",min:.03,max:.4,step:.005}),i.jsx(R,{label:"Margin",path:"watermark.margin",min:0,max:.15,step:.005}),i.jsx(R,{label:"Opacity",path:"watermark.opacity"}),i.jsx(R,{label:"Kick pulse",path:"watermark.pulse"})]})]}),i.jsx(ve,{title:"Progress bar",aside:i.jsx(M1,{}),children:n?i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Position Y",path:"progress.y",min:-1,max:1}),i.jsx(R,{label:"Thickness",path:"progress.thickness",min:.001,max:.02,step:5e-4,digits:4}),i.jsx(wt,{label:"Colour",path:"progress.color"}),i.jsx(R,{label:"Glow",path:"progress.glow"})]}):i.jsx(rt,{children:"Shows how far into the track the video is."})})]})}function S1(){const e=re(t=>t.text.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>qe("text.enabled",!e),children:i.jsx("i",{})})}function M1(){const e=re(t=>t.progress.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>qe("progress.enabled",!e),children:i.jsx("i",{})})}function C1(){const e=re(t=>t.fx.strobe);return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Impact",children:[i.jsx(R,{label:"Camera shake",path:"fx.shake"}),i.jsx(R,{label:"Zoom punch",path:"fx.zoomPunch"}),i.jsx(R,{label:"Zoom blur",path:"fx.zoomBlur",hint:"Radial motion blur on kicks and drops"}),i.jsx(R,{label:"Shockwave",path:"fx.shockwave",hint:"Screen ripple on each kick"}),i.jsx(R,{label:"Flash",path:"fx.flash",hint:"Light flash on kicks and drops"}),i.jsx(R,{label:"Strobe",path:"fx.strobe",hint:"Flashes on every beat during drops"}),e>.2&&i.jsx(rt,{children:"⚠ Strong strobe can trigger photosensitive viewers. Consider a warning in your video description."}),i.jsx(R,{label:"Breakdown calm",path:"fx.dynamics",hint:"How much calmer breakdowns are than drops (uses the detected intensity)"}),i.jsx(R,{label:"Build-up tension",path:"fx.buildBoost",hint:"Extra shake and zoom ramping into each drop"}),i.jsx(R,{label:"Camera cuts",path:"fx.cuts",hint:"Jumps to a new camera angle on every bar during intense parts, like a VJ edit"}),i.jsx(R,{label:"Camera drift",path:"fx.drift",hint:"Slow, living camera motion"}),i.jsx(R,{label:"Breakdown blur",path:"fx.dreamy",hint:"Soft focus in breakdowns that sharpens through the build-up into the drop"})]}),i.jsxs(ve,{title:"Glow & colour",children:[i.jsx(R,{label:"Bloom",path:"fx.bloom",min:0,max:1.5}),i.jsx(R,{label:"Bloom threshold",path:"fx.bloomThreshold",min:0,max:1.5}),i.jsx(R,{label:"Bloom radius",path:"fx.bloomRadius"}),i.jsx(R,{label:"Lens flares",path:"fx.flare",hint:"Horizontal anamorphic streaks on bright lights, like a festival camera"}),i.jsx(R,{label:"Exposure",path:"fx.exposure",min:.3,max:2}),i.jsx(R,{label:"Contrast",path:"fx.contrast",min:.5,max:1.6}),i.jsx(R,{label:"Saturation",path:"fx.saturation",min:0,max:2})]}),i.jsxs(ve,{title:"Distortion",children:[i.jsx(R,{label:"Chromatic aberration",path:"fx.chromatic"}),i.jsx(R,{label:"Glitch",path:"fx.glitch",hint:"Slice / block glitches on strong kicks and drops"}),i.jsx(R,{label:"Trails",path:"fx.trails",hint:"Echo trails on spectrum and particles"}),i.jsx(R,{label:"Trail zoom",path:"fx.trailZoom"}),i.jsx(R,{label:"Trail spin",path:"fx.trailSpin",min:-1,max:1})]}),i.jsxs(ve,{title:"Film",children:[i.jsx(R,{label:"Vignette",path:"fx.vignette"}),i.jsx(R,{label:"Grain",path:"fx.grain",hint:"Grain makes video files bigger; keep it low for YouTube"}),i.jsx(R,{label:"Scanlines",path:"fx.scanlines"}),i.jsx(R,{label:"VHS tape",path:"fx.vhs",hint:"Wobbly lines, colour bleed and tracking noise"}),i.jsx(R,{label:"Old film",path:"fx.oldFilm",hint:"Sepia tint, flicker, dust and scratches"}),i.jsx(R,{label:"Pixelate",path:"fx.pixelate",hint:"Chunky pixels and fewer colours for an 8-bit look"}),i.jsx(R,{label:"Letterbox",path:"fx.letterbox"}),i.jsx(R,{label:"Fade in",path:"fx.fadeIn",min:0,max:8,step:.1,unit:" s"}),i.jsx(R,{label:"Fade out",path:"fx.fadeOut",min:0,max:8,step:.1,unit:" s"})]})]})}function ph(){const e=document.querySelector(".preview-stage");if(!e)return;if(document.fullscreenElement){document.exitFullscreen?.();return}const t=e.requestFullscreen?.bind(e);if(!t){Pe("Fullscreen is not available here.","error");return}t().catch(()=>Pe("Fullscreen is not available here.","error"))}const T1=typeof window<"u"&&!!window.matchMedia?.("(hover: none)").matches;function E1(){const e=q.useRef(null),t=q.useRef(null),[n,o]=q.useState(!1),r=re(jv),a=ge(K,m=>m.stage),s=ge(K,m=>m.progress),l=ge(K,m=>m.message),u=ge(K,m=>m.exporting),f=ge(K,m=>!!m.track?.isDemo),d=ge(K,m=>m.playing);q.useEffect(()=>{if(e.current)return Ue.attach(e.current),()=>Ue.detach()},[]),q.useEffect(()=>{Ue.invalidate()},[r]),q.useEffect(()=>{const m=()=>{o(!!document.fullscreenElement),Ue.invalidate()};return document.addEventListener("fullscreenchange",m),()=>document.removeEventListener("fullscreenchange",m)},[]);const h=a==="decoding"||a==="analyzing";return i.jsx("div",{className:"preview-wrap",children:i.jsxs("div",{className:"preview-stage",style:{"--ar":String(r)},children:[i.jsx("canvas",{ref:e,className:"preview-canvas",onClick:()=>void Mc()}),h&&i.jsxs("div",{className:"overlay",children:[i.jsx("div",{className:"spinner"}),i.jsx("div",{className:"overlay-msg",children:l}),a==="analyzing"&&i.jsx("div",{className:"bar",children:i.jsx("i",{style:{width:`${Math.round(s*100)}%`}})})]}),a==="error"&&i.jsx("div",{className:"overlay error",children:i.jsx("div",{className:"overlay-msg",children:l})}),Ue.error&&i.jsx("div",{className:"overlay error",children:i.jsxs("div",{className:"overlay-msg",children:[/shader|compile|link/i.test(Ue.error)?"This device's graphics driver could not start the renderer":"WebGL2 is required",": ",Ue.error]})}),f&&a==="ready"&&!d&&i.jsx("button",{type:"button",className:"demo-pill",onClick:()=>t.current?.click(),children:T1?i.jsxs(i.Fragment,{children:["Demo track · ",i.jsx("b",{children:"tap here to open your own music"})]}):i.jsxs(i.Fragment,{children:["Demo track · ",i.jsx("b",{children:"open your music"})," or drop it anywhere · Space plays"]})}),i.jsx("input",{ref:t,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:m=>{const x=m.target.files?.[0];x&&$r(x,x.name,{persist:!0,autoMeta:!0}),m.target.value=""}}),u&&i.jsx("div",{className:"overlay dim"}),i.jsx("button",{type:"button",className:"fs-btn",onClick:m=>{m.stopPropagation(),ph()},title:n?"Exit fullscreen (F or Esc)":"Fullscreen (F)","aria-label":n?"Exit fullscreen":"Fullscreen",children:n?i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:i.jsx("path",{d:"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"})}):i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:i.jsx("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})})]})})}const R1={intro:"#3a3f55",breakdown:"#2f6fd6",build:"#ff9f1c",drop:"#ff2d6f",main:"#8a4dff",outro:"#3a3f55"};function A1(){const e=q.useRef(null),t=q.useRef(null),n=q.useRef(null),o=ge(K,S=>S.env),r=ge(K,S=>S.interp),a=ge(K,S=>S.track?.duration??0),s=re(S=>S.export.rangeStart),l=re(S=>S.export.rangeEnd),[u,f]=q.useState(800),[d,h]=q.useState(null),m=q.useRef(null),x=s!==null||l!==null;q.useEffect(()=>{const S=n.current;if(!S)return;const v=new ResizeObserver(()=>f(S.clientWidth));return v.observe(S),()=>v.disconnect()},[]),q.useEffect(()=>{const S=e.current;if(!S)return;const v=Math.min(2,window.devicePixelRatio||1),c=Math.max(100,u),p=76;S.width=c*v,S.height=p*v,S.style.width=`${c}px`,S.style.height=`${p}px`;const g=S.getContext("2d");if(g.setTransform(v,0,0,v,0,0),g.clearRect(0,0,c,p),!o||!a)return;const w=A=>A/a*c;if(r){for(const A of r.sections)g.fillStyle=R1[A.kind],g.globalAlpha=.9,g.fillRect(w(A.start),0,Math.max(1,w(A.end)-w(A.start)),5),g.globalAlpha=A.kind==="drop"?.1:A.kind==="build"?.08:0,g.fillRect(w(A.start),5,Math.max(1,w(A.end)-w(A.start)),p-5);g.globalAlpha=1}const k=o.overview,C=8+(p-8)/2,b=(p-14)/2;for(let A=0;A<c;A++){const T=Math.floor(A/c*k.buckets),z=Math.max(T+1,Math.floor((A+1)/c*k.buckets));let j=0,D=0,V=0,W=0;for(let X=T;X<z&&X<k.buckets;X++)j=Math.max(j,k.amp[X]),D=Math.max(D,k.low[X]),V=Math.max(V,k.mid[X]),W=Math.max(W,k.high[X]);const G=D+V+W+1e-6,_=Math.round(255*Math.min(1,(D*1+V*1+W*.1)/G+.1)),B=Math.round(255*Math.min(1,(D*.15+V*.75+W*.85)/G+.1)),L=Math.round(255*Math.min(1,(D*.6+V*.1+W*1)/G+.15)),O=Math.max(1,j*b);g.fillStyle=`rgb(${_},${B},${L})`,g.fillRect(A,C-O,1,O*2)}if(r){if(r.kicks.length<c*1.5){g.fillStyle="rgba(255,255,255,0.35)";for(let A=0;A<r.kicks.length;A++)g.fillRect(Math.round(w(r.kicks[A])),p-4,1,4*r.kickStrength[A])}g.font="600 9px system-ui, sans-serif";for(let A=0;A<r.drops.length;A++){const T=Math.round(w(r.drops[A]))+.5;g.strokeStyle="#ff2d6f",g.lineWidth=1,g.beginPath(),g.moveTo(T,6),g.lineTo(T,p),g.stroke(),g.fillStyle="#ff2d6f",g.beginPath(),g.moveTo(T-4,6),g.lineTo(T+4,6),g.lineTo(T,11),g.fill(),g.fillText("DROP",T+4,16)}}if(s!==null||l!==null){const A=w(s??0),T=w(l??a);g.fillStyle="rgba(5,6,12,0.62)",g.fillRect(0,5,A,p),g.fillRect(T,5,c-T,p),g.fillStyle="#ffd60a",g.fillRect(A,5,2,p),g.fillRect(T-2,5,2,p)}},[o,r,a,u,s,l]),q.useEffect(()=>{let S=0;const v=()=>{S=requestAnimationFrame(v);const c=K.get().track?.duration??0;if(!c||!t.current)return;const p=ne.playing?ye.time:ne.currentTime;t.current.style.transform=`translateX(${(p/c*u).toFixed(1)}px)`};return S=requestAnimationFrame(v),()=>cancelAnimationFrame(S)},[u]);const y=S=>{const v=n.current.getBoundingClientRect();return Math.max(0,Math.min(a,(S-v.left)/v.width*a))},M=S=>{if(!x||!n.current||!a)return null;const v=n.current.getBoundingClientRect(),c=v.left+(s??0)/a*v.width,p=v.left+(l??a)/a*v.width;return Math.abs(S-c)<7?"start":Math.abs(S-p)<7?"end":null};return i.jsxs("div",{className:"timeline",ref:n,onPointerDown:S=>{S.target.setPointerCapture?.(S.pointerId),m.current=M(S.clientX),m.current||kn(y(S.clientX))},onPointerMove:S=>{const v=y(S.clientX);if(h(v),S.currentTarget.style.cursor=m.current||M(S.clientX)?"ew-resize":"pointer",S.buttons===1)if(m.current){const c=m.current;Q.update(p=>{const g=p.export.rangeStart??0,w=p.export.rangeEnd??a;c==="start"?p.export.rangeStart=Math.min(v,w-.5):p.export.rangeEnd=Math.max(v,g+.5)})}else kn(v)},onPointerUp:()=>m.current=null,onDoubleClick:S=>Wg(y(S.clientX)),title:"Click to seek, double-click to add or remove a drop",onPointerLeave:()=>h(null),children:[i.jsx("canvas",{ref:e}),i.jsx("div",{className:"playhead",ref:t}),d!==null&&a>0&&i.jsx("div",{className:"tl-hover",style:{left:`${d/a*100}%`},children:dt(d)}),!o&&i.jsx("div",{className:"tl-empty",children:"Load a track to see its kicks, build-ups and drops"})]})}const B1={intro:"Intro",breakdown:"Breakdown",build:"Build-up",drop:"Drop",main:"Main",outro:"Outro"};function j1(){const e=ge(K,h=>h.playing),t=ge(K,h=>h.track?.duration??0),n=ge(K,h=>h.interp?.bpm??0),o=ge(K,h=>h.stage==="ready"),r=q.useRef(null),a=q.useRef(null),s=q.useRef(null),l=q.useRef(null),u=q.useRef(null),[f,d]=q.useState(.9);return q.useEffect(()=>{let h=0,m="";const x=()=>{h=requestAnimationFrame(x),u.current&&u.current.style.setProperty("--k",ye.kick.toFixed(3));const y=ne.playing?ye.time:ne.currentTime;if(r.current&&(r.current.textContent=dt(y,!0)),a.current&&(a.current.style.opacity=String(.15+.85*ye.kick)),s.current&&(s.current.style.transform=`scaleX(${ye.beatPhase.toFixed(3)})`),l.current&&ye.section!==m){m=ye.section;const M=l.current;M.textContent=B1[ye.section]??"",M.classList.toggle("hot",ye.section==="drop"),M.classList.remove("flash"),M.offsetWidth,(ye.section==="drop"||ye.section==="build")&&M.classList.add("flash")}};return h=requestAnimationFrame(x),()=>cancelAnimationFrame(h)},[]),i.jsxs("div",{className:"transport",children:[i.jsx("button",{ref:u,className:"play",onClick:()=>void Mc(),disabled:!o,title:"Play / pause (Space)",children:e?i.jsx(_v,{}):i.jsx(Dv,{})}),i.jsxs("div",{className:"time",children:[i.jsx("span",{ref:r,children:"0:00.0"}),i.jsxs("span",{className:"dur",children:[" / ",dt(t)]})]}),i.jsx("button",{className:"btn ghost small",onClick:()=>kn(Math.max(0,ne.currentTime-5)),title:"Back 5 s (←)",children:"−5s"}),i.jsx("button",{className:"btn ghost small",onClick:()=>kn(Math.min(t,ne.currentTime+5)),title:"Forward 5 s (→)",children:"+5s"}),i.jsx("div",{className:"spacer"}),i.jsxs("div",{className:"live",title:"Kick detector and beat phase",children:[i.jsx("span",{className:"led",ref:a}),i.jsx("span",{className:"beat",children:i.jsx("i",{ref:s})}),i.jsx("span",{className:"bpm",children:n?`${n.toFixed(n%1?1:0)} BPM`:"— BPM"}),i.jsx("span",{className:"section",ref:l})]}),i.jsxs("label",{className:"volume",title:"Preview volume",children:[i.jsx(qv,{}),i.jsx("input",{type:"range",min:0,max:1,step:.01,value:f,style:{"--fill":`${f*100}%`},onChange:h=>{const m=parseFloat(h.target.value);d(m),ne.setVolume(m)}})]})]})}const P1=[{id:"look",label:"Presets"},{id:"audio",label:"Audio"},{id:"scene",label:"Scene"},{id:"elements",label:"Elements"},{id:"text",label:"Text"},{id:"fx",label:"FX"},{id:"export",label:"Export"}],z1=e=>e.type.startsWith("audio/")||/\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|aiff?)$/i.test(e.name),L1=e=>e.type.startsWith("image/"),N1=e=>/\.(ttf|otf|woff2?)$/i.test(e.name),D1=e=>/\.(canvasbeats|json)$/i.test(e.name),_1=e=>/\.(lrc|srt)$/i.test(e.name);async function c0(e){for(const t of Array.from(e))if(z1(t))$r(t,t.name,{persist:!0,autoMeta:!0});else if(L1(t)){const n=await Ae.add(t,t.name);Q.update(o=>{o.background.imageId=n,o.background.mode="image"}),Pe("Image set as background. Use Elements › Logo to put an image in the centre.")}else if(N1(t)){const n=await Ae.add(t,t.name);qe("text.font",Ae.fontFamily(n)),Pe(`Font "${t.name}" loaded.`)}else D1(t)?await mh(t):_1(t)?await Gd(t):Pe(`Unsupported file: ${t.name}`,"error")}async function mh(e){try{const t=await Jg(await e.text());Q.set(t),yn(t.text.font),Pe(`Project "${e.name}" loaded.`)}catch(t){Pe(`Could not open project: ${t instanceof Error?t.message:String(t)}`,"error")}}async function u0(){const e=Q.get(),t=await Zg(e),n=Jd([e.meta.artist,e.meta.title].filter(Boolean).join(" - ")||"project"),o=Qd()?`${n}.canvasbeats.json`:`${n}.canvasbeats`,r=await gi(new Blob([t],{type:"application/json"}),o);r.ok?Pe("Project saved."):r.declined||Pe(r.message,"error")}function F1(){const e=ge(K,x=>x.tab),t=ge(K,x=>x.track),n=ge(K,x=>x.toast),o=re(x=>x.text.font),[r,a]=q.useState(!1),s=q.useRef(null),l=q.useRef(null),[u,f]=q.useState(!1),[d,h]=q.useState(!1);q.useEffect(()=>{$g(),Vg()},[]),q.useEffect(()=>{yn(o)},[o]),q.useEffect(()=>{if(!n)return;f(!0);const x=setTimeout(()=>f(!1),4e3);return()=>clearTimeout(x)},[n]),q.useEffect(()=>{const x=p=>{const g=p.target,w=g&&(g.tagName==="INPUT"||g.tagName==="TEXTAREA"||g.tagName==="SELECT"||g.isContentEditable),k=p.ctrlKey||p.metaKey;if(k&&p.key.toLowerCase()==="z"){if(w)return;p.preventDefault(),p.shiftKey?Q.redo():Q.undo()}else if(k&&p.key.toLowerCase()==="y"){if(w)return;p.preventDefault(),Q.redo()}else if(k&&p.key.toLowerCase()==="s")p.preventDefault(),u0();else if(k&&p.key.toLowerCase()==="o")p.preventDefault(),l.current?.click();else{if(w)return;p.key==="f"||p.key==="F"?ph():p.key==="?"?h(C=>!C):p.key==="Escape"?h(!1):p.code==="Space"?(p.preventDefault(),Mc()):p.key==="ArrowLeft"?kn(Math.max(0,ne.currentTime-(p.shiftKey?1:5))):p.key==="ArrowRight"&&kn(ne.currentTime+(p.shiftKey?1:5))}};let y=0;const M=p=>{p.dataTransfer?.types.includes("Files")&&(y++,a(!0))},S=()=>{y=Math.max(0,y-1),y===0&&a(!1)},v=p=>p.preventDefault(),c=p=>{p.preventDefault(),y=0,a(!1),p.dataTransfer?.files?.length&&c0(p.dataTransfer.files)};return window.addEventListener("keydown",x),window.addEventListener("dragenter",M),window.addEventListener("dragleave",S),window.addEventListener("dragover",v),window.addEventListener("drop",c),()=>{window.removeEventListener("keydown",x),window.removeEventListener("dragenter",M),window.removeEventListener("dragleave",S),window.removeEventListener("dragover",v),window.removeEventListener("drop",c)}},[]);const m=x=>K.update(y=>void(y.tab=x),!1);return i.jsxs("div",{className:"app",children:[i.jsxs("header",{className:"topbar",children:[i.jsxs("div",{className:"brand",children:[i.jsx("img",{src:"./logo.svg",alt:"",width:26,height:26}),i.jsx("span",{className:"brand-name",children:"Canvasbeats"}),i.jsx("span",{className:"brand-tag",children:"music visualizer"})]}),i.jsx("div",{className:"now-playing",title:t?.name,children:t?t.name:""}),i.jsxs("div",{className:"actions",children:[i.jsx("button",{className:"btn ghost",onClick:()=>s.current?.click(),title:"Open an audio file (or drop it anywhere)",children:"Open audio"}),i.jsx("button",{className:"icon-btn keep",onClick:()=>Q.undo(),title:"Undo (Ctrl+Z)","aria-label":"Undo",children:i.jsx(Iv,{})}),i.jsx("button",{className:"icon-btn keep",onClick:()=>Q.redo(),title:"Redo (Ctrl+Shift+Z)","aria-label":"Redo",children:i.jsx(Hv,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>l.current?.click(),title:"Open project (Ctrl+O)",children:i.jsx(Uv,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>void u0(),title:"Save project file (Ctrl+S)",children:i.jsx(Ov,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>h(!0),title:"Keyboard shortcuts (?)",children:"?"}),i.jsxs("button",{className:"btn primary",onClick:()=>m("export"),children:[i.jsx(rh,{})," Export video"]})]}),i.jsx("input",{ref:s,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:x=>{x.target.files&&c0(x.target.files),x.target.value=""}}),i.jsx("input",{ref:l,type:"file",accept:".canvasbeats,.json",hidden:!0,onChange:x=>{const y=x.target.files?.[0];y&&mh(y),x.target.value=""}})]}),i.jsxs("main",{className:"main",children:[i.jsxs("div",{className:"stage-col",children:[i.jsx(E1,{}),i.jsx(j1,{}),i.jsx(A1,{})]}),i.jsxs("aside",{className:"sidebar",children:[i.jsx("nav",{className:"tabs",children:P1.map(x=>i.jsx("button",{className:e===x.id?"on":"",onClick:()=>m(x.id),children:x.label},x.id))}),i.jsxs("div",{className:"tab-body",children:[e==="look"&&i.jsx(v1,{}),e==="audio"&&i.jsx(x1,{}),e==="scene"&&i.jsx(y1,{}),e==="elements"&&i.jsx(k1,{}),e==="text"&&i.jsx(b1,{}),e==="fx"&&i.jsx(C1,{}),e==="export"&&i.jsx($v,{})]})]})]}),d&&i.jsx("div",{className:"modal-backdrop",onClick:()=>h(!1),children:i.jsxs("div",{className:"modal",onClick:x=>x.stopPropagation(),children:[i.jsx("h3",{children:"Keyboard shortcuts"}),i.jsxs("div",{className:"shortcuts",children:[i.jsx("kbd",{children:"Space"}),i.jsx("span",{children:"Play / pause"}),i.jsx("kbd",{children:"← →"}),i.jsx("span",{children:"Seek 5 s (Shift: 1 s)"}),i.jsx("kbd",{children:"Ctrl Z"}),i.jsx("span",{children:"Undo (Ctrl Shift Z / Ctrl Y: redo)"}),i.jsx("kbd",{children:"Ctrl S"}),i.jsx("span",{children:"Save project file"}),i.jsx("kbd",{children:"Ctrl O"}),i.jsx("span",{children:"Open project file"}),i.jsx("kbd",{children:"F"}),i.jsx("span",{children:"Fullscreen watch mode"}),i.jsx("kbd",{children:"?"}),i.jsx("span",{children:"This help"})]}),i.jsx("p",{className:"hint",children:"Drop audio, cover art, fonts, .lrc/.srt lyrics or .canvasbeats projects anywhere. Double-click a slider to reset it. Drag the yellow handles on the timeline to change the export range."}),i.jsx("button",{className:"btn ghost",onClick:()=>h(!1),children:"Close"})]})}),r&&i.jsx("div",{className:"drop-overlay",children:i.jsxs("div",{children:[i.jsx("b",{children:"Drop it"}),i.jsx("span",{children:"audio · cover art / images · fonts · .lrc / .srt lyrics · .canvasbeats projects"})]})}),n&&i.jsx("div",{className:`toast ${n.kind}${u?" show":""}`,children:n.text},n.id)]})}Zd();Cd(document.getElementById("root")).render(i.jsx(Yh.StrictMode,{children:i.jsx(F1,{})}));export{ks as E,xs as F,fi as _,Kg as s,Xd as t};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = []
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}