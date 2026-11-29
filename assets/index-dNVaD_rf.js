(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();function wh(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var n0={exports:{}},Za={},o0={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dr=Symbol.for("react.element"),bh=Symbol.for("react.portal"),Sh=Symbol.for("react.fragment"),Mh=Symbol.for("react.strict_mode"),Ch=Symbol.for("react.profiler"),Th=Symbol.for("react.provider"),Eh=Symbol.for("react.context"),Rh=Symbol.for("react.forward_ref"),Ah=Symbol.for("react.suspense"),Bh=Symbol.for("react.memo"),Ph=Symbol.for("react.lazy"),Mc=Symbol.iterator;function jh(e){return e===null||typeof e!="object"?null:(e=Mc&&e[Mc]||e["@@iterator"],typeof e=="function"?e:null)}var r0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},a0=Object.assign,s0={};function Po(e,t,n){this.props=e,this.context=t,this.refs=s0,this.updater=n||r0}Po.prototype.isReactComponent={};Po.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Po.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function l0(){}l0.prototype=Po.prototype;function gi(e,t,n){this.props=e,this.context=t,this.refs=s0,this.updater=n||r0}var vi=gi.prototype=new l0;vi.constructor=gi;a0(vi,Po.prototype);vi.isPureReactComponent=!0;var Cc=Array.isArray,i0=Object.prototype.hasOwnProperty,xi={current:null},c0={key:!0,ref:!0,__self:!0,__source:!0};function u0(e,t,n){var o,r={},a=null,s=null;if(t!=null)for(o in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)i0.call(t,o)&&!c0.hasOwnProperty(o)&&(r[o]=t[o]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var u=Array(l),f=0;f<l;f++)u[f]=arguments[f+2];r.children=u}if(e&&e.defaultProps)for(o in l=e.defaultProps,l)r[o]===void 0&&(r[o]=l[o]);return{$$typeof:Dr,type:e,key:a,ref:s,props:r,_owner:xi.current}}function zh(e,t){return{$$typeof:Dr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function yi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Dr}function Lh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Tc=/\/+/g;function Ss(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Lh(""+e.key):t.toString(36)}function ha(e,t,n,o,r){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Dr:case bh:s=!0}}if(s)return s=e,r=r(s),e=o===""?"."+Ss(s,0):o,Cc(r)?(n="",e!=null&&(n=e.replace(Tc,"$&/")+"/"),ha(r,t,n,"",function(f){return f})):r!=null&&(yi(r)&&(r=zh(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Tc,"$&/")+"/")+e)),t.push(r)),1;if(s=0,o=o===""?".":o+":",Cc(e))for(var l=0;l<e.length;l++){a=e[l];var u=o+Ss(a,l);s+=ha(a,t,n,u,r)}else if(u=jh(e),typeof u=="function")for(e=u.call(e),l=0;!(a=e.next()).done;)a=a.value,u=o+Ss(a,l++),s+=ha(a,t,n,u,r);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Kr(e,t,n){if(e==null)return e;var o=[],r=0;return ha(e,o,"","",function(a){return t.call(n,a,r++)}),o}function Nh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ue={current:null},pa={transition:null},Dh={ReactCurrentDispatcher:Ue,ReactCurrentBatchConfig:pa,ReactCurrentOwner:xi};J.Children={map:Kr,forEach:function(e,t,n){Kr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Kr(e,function(){t++}),t},toArray:function(e){return Kr(e,function(t){return t})||[]},only:function(e){if(!yi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Component=Po;J.Fragment=Sh;J.Profiler=Ch;J.PureComponent=gi;J.StrictMode=Mh;J.Suspense=Ah;J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dh;J.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=a0({},e.props),r=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=xi.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in t)i0.call(t,u)&&!c0.hasOwnProperty(u)&&(o[u]=t[u]===void 0&&l!==void 0?l[u]:t[u])}var u=arguments.length-2;if(u===1)o.children=n;else if(1<u){l=Array(u);for(var f=0;f<u;f++)l[f]=arguments[f+2];o.children=l}return{$$typeof:Dr,type:e.type,key:r,ref:a,props:o,_owner:s}};J.createContext=function(e){return e={$$typeof:Eh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Th,_context:e},e.Consumer=e};J.createElement=u0;J.createFactory=function(e){var t=u0.bind(null,e);return t.type=e,t};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:Rh,render:e}};J.isValidElement=yi;J.lazy=function(e){return{$$typeof:Ph,_payload:{_status:-1,_result:e},_init:Nh}};J.memo=function(e,t){return{$$typeof:Bh,type:e,compare:t===void 0?null:t}};J.startTransition=function(e){var t=pa.transition;pa.transition={};try{e()}finally{pa.transition=t}};J.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};J.useCallback=function(e,t){return Ue.current.useCallback(e,t)};J.useContext=function(e){return Ue.current.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e){return Ue.current.useDeferredValue(e)};J.useEffect=function(e,t){return Ue.current.useEffect(e,t)};J.useId=function(){return Ue.current.useId()};J.useImperativeHandle=function(e,t,n){return Ue.current.useImperativeHandle(e,t,n)};J.useInsertionEffect=function(e,t){return Ue.current.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return Ue.current.useLayoutEffect(e,t)};J.useMemo=function(e,t){return Ue.current.useMemo(e,t)};J.useReducer=function(e,t,n){return Ue.current.useReducer(e,t,n)};J.useRef=function(e){return Ue.current.useRef(e)};J.useState=function(e){return Ue.current.useState(e)};J.useSyncExternalStore=function(e,t,n){return Ue.current.useSyncExternalStore(e,t,n)};J.useTransition=function(){return Ue.current.useTransition()};J.version="18.2.0";o0.exports=J;var q=o0.exports;const _h=wh(q);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fh=q,Ih=Symbol.for("react.element"),Hh=Symbol.for("react.fragment"),Oh=Object.prototype.hasOwnProperty,Uh=Fh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qh={key:!0,ref:!0,__self:!0,__source:!0};function f0(e,t,n){var o,r={},a=null,s=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(o in t)Oh.call(t,o)&&!qh.hasOwnProperty(o)&&(r[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps,t)r[o]===void 0&&(r[o]=t[o]);return{$$typeof:Ih,type:e,key:a,ref:s,props:r,_owner:Uh.current}}Za.Fragment=Hh;Za.jsx=f0;Za.jsxs=f0;n0.exports=Za;var i=n0.exports,d0={exports:{}},tt={},h0={exports:{}},p0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(B,_){var U=B.length;B.push(_);e:for(;0<U;){var E=U-1>>>1,j=B[E];if(0<r(j,_))B[E]=_,B[U]=j,U=E;else break e}}function n(B){return B.length===0?null:B[0]}function o(B){if(B.length===0)return null;var _=B[0],U=B.pop();if(U!==_){B[0]=U;e:for(var E=0,j=B.length,L=j>>>1;E<L;){var W=2*(E+1)-1,Y=B[W],H=W+1,ne=B[H];if(0>r(Y,U))H<j&&0>r(ne,Y)?(B[E]=ne,B[H]=U,E=H):(B[E]=Y,B[W]=U,E=W);else if(H<j&&0>r(ne,U))B[E]=ne,B[H]=U,E=H;else break e}}return _}function r(B,_){var U=B.sortIndex-_.sortIndex;return U!==0?U:B.id-_.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,l=s.now();e.unstable_now=function(){return s.now()-l}}var u=[],f=[],d=1,p=null,g=3,y=!1,x=!1,M=!1,w=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(B){for(var _=n(f);_!==null;){if(_.callback===null)o(f);else if(_.startTime<=B)o(f),_.sortIndex=_.expirationTime,t(u,_);else break;_=n(f)}}function m(B){if(M=!1,h(B),!x)if(n(u)!==null)x=!0,K(k);else{var _=n(f);_!==null&&F(m,_.startTime-B)}}function k(B,_){x=!1,M&&(M=!1,v(S),S=-1),y=!0;var U=g;try{for(h(_),p=n(u);p!==null&&(!(p.expirationTime>_)||B&&!N());){var E=p.callback;if(typeof E=="function"){p.callback=null,g=p.priorityLevel;var j=E(p.expirationTime<=_);_=e.unstable_now(),typeof j=="function"?p.callback=j:p===n(u)&&o(u),h(_)}else o(u);p=n(u)}if(p!==null)var L=!0;else{var W=n(f);W!==null&&F(m,W.startTime-_),L=!1}return L}finally{p=null,g=U,y=!1}}var b=!1,C=null,S=-1,A=5,T=-1;function N(){return!(e.unstable_now()-T<A)}function P(){if(C!==null){var B=e.unstable_now();T=B;var _=!0;try{_=C(!0,B)}finally{_?D():(b=!1,C=null)}}else b=!1}var D;if(typeof c=="function")D=function(){c(P)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,X=$.port2;$.port1.onmessage=P,D=function(){X.postMessage(null)}}else D=function(){w(P,0)};function K(B){C=B,b||(b=!0,D())}function F(B,_){S=w(function(){B(e.unstable_now())},_)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(B){B.callback=null},e.unstable_continueExecution=function(){x||y||(x=!0,K(k))},e.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<B?Math.floor(1e3/B):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(B){switch(g){case 1:case 2:case 3:var _=3;break;default:_=g}var U=g;g=_;try{return B()}finally{g=U}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(B,_){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var U=g;g=B;try{return _()}finally{g=U}},e.unstable_scheduleCallback=function(B,_,U){var E=e.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?E+U:E):U=E,B){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=U+j,B={id:d++,callback:_,priorityLevel:B,startTime:U,expirationTime:j,sortIndex:-1},U>E?(B.sortIndex=U,t(f,B),n(u)===null&&B===n(f)&&(M?(v(S),S=-1):M=!0,F(m,U-E))):(B.sortIndex=j,t(u,B),x||y||(x=!0,K(k))),B},e.unstable_shouldYield=N,e.unstable_wrapCallback=function(B){var _=g;return function(){var U=g;g=_;try{return B.apply(this,arguments)}finally{g=U}}}})(p0);h0.exports=p0;var $h=h0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0=q,et=$h;function z(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var g0=new Set,pr={};function Un(e,t){bo(e,t),bo(e+"Capture",t)}function bo(e,t){for(pr[e]=t,e=0;e<t.length;e++)g0.add(t[e])}var Ht=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ul=Object.prototype.hasOwnProperty,Vh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ec={},Rc={};function Wh(e){return ul.call(Rc,e)?!0:ul.call(Ec,e)?!1:Vh.test(e)?Rc[e]=!0:(Ec[e]=!0,!1)}function Kh(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gh(e,t,n,o){if(t===null||typeof t>"u"||Kh(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function qe(e,t,n,o,r,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Ae={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Ae[e]=new qe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Ae[t]=new qe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Ae[e]=new qe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Ae[e]=new qe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Ae[e]=new qe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Ae[e]=new qe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Ae[e]=new qe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Ae[e]=new qe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Ae[e]=new qe(e,5,!1,e.toLowerCase(),null,!1,!1)});var ki=/[\-:]([a-z])/g;function wi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ki,wi);Ae[t]=new qe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ki,wi);Ae[t]=new qe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ki,wi);Ae[t]=new qe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Ae[e]=new qe(e,1,!1,e.toLowerCase(),null,!1,!1)});Ae.xlinkHref=new qe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Ae[e]=new qe(e,1,!1,e.toLowerCase(),null,!0,!0)});function bi(e,t,n,o){var r=Ae.hasOwnProperty(t)?Ae[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gh(t,n,r,o)&&(n=null),o||r===null?Wh(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,o=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var $t=m0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Gr=Symbol.for("react.element"),Jn=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),Si=Symbol.for("react.strict_mode"),fl=Symbol.for("react.profiler"),v0=Symbol.for("react.provider"),x0=Symbol.for("react.context"),Mi=Symbol.for("react.forward_ref"),dl=Symbol.for("react.suspense"),hl=Symbol.for("react.suspense_list"),Ci=Symbol.for("react.memo"),Zt=Symbol.for("react.lazy"),y0=Symbol.for("react.offscreen"),Ac=Symbol.iterator;function Oo(e){return e===null||typeof e!="object"?null:(e=Ac&&e[Ac]||e["@@iterator"],typeof e=="function"?e:null)}var pe=Object.assign,Ms;function Zo(e){if(Ms===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ms=t&&t[1]||""}return`
`+Ms+e}var Cs=!1;function Ts(e,t){if(!e||Cs)return"";Cs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var o=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){o=f}e.call(t.prototype)}else{try{throw Error()}catch(f){o=f}e()}}catch(f){if(f&&o&&typeof f.stack=="string"){for(var r=f.stack.split(`
`),a=o.stack.split(`
`),s=r.length-1,l=a.length-1;1<=s&&0<=l&&r[s]!==a[l];)l--;for(;1<=s&&0<=l;s--,l--)if(r[s]!==a[l]){if(s!==1||l!==1)do if(s--,l--,0>l||r[s]!==a[l]){var u=`
`+r[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=l);break}}}finally{Cs=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Zo(e):""}function Xh(e){switch(e.tag){case 5:return Zo(e.type);case 16:return Zo("Lazy");case 13:return Zo("Suspense");case 19:return Zo("SuspenseList");case 0:case 2:case 15:return e=Ts(e.type,!1),e;case 11:return e=Ts(e.type.render,!1),e;case 1:return e=Ts(e.type,!0),e;default:return""}}function pl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case eo:return"Fragment";case Jn:return"Portal";case fl:return"Profiler";case Si:return"StrictMode";case dl:return"Suspense";case hl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case x0:return(e.displayName||"Context")+".Consumer";case v0:return(e._context.displayName||"Context")+".Provider";case Mi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ci:return t=e.displayName||null,t!==null?t:pl(e.type)||"Memo";case Zt:t=e._payload,e=e._init;try{return pl(e(t))}catch{}}return null}function Yh(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pl(t);case 8:return t===Si?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function k0(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Qh(e){var t=k0(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){o=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(s){o=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xr(e){e._valueTracker||(e._valueTracker=Qh(e))}function w0(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=k0(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Ca(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ml(e,t){var n=t.checked;return pe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Bc(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=mn(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function b0(e,t){t=t.checked,t!=null&&bi(e,"checked",t,!1)}function gl(e,t){b0(e,t);var n=mn(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?vl(e,t.type,n):t.hasOwnProperty("defaultValue")&&vl(e,t.type,mn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Pc(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function vl(e,t,n){(t!=="number"||Ca(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Jo=Array.isArray;function mo(e,t,n,o){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&o&&(e[n].defaultSelected=!0)}else{for(n=""+mn(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function xl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(z(91));return pe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function jc(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(z(92));if(Jo(n)){if(1<n.length)throw Error(z(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:mn(n)}}function S0(e,t){var n=mn(t.value),o=mn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function zc(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function M0(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?M0(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Yr,C0=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Yr=Yr||document.createElement("div"),Yr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Yr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function mr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var or={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zh=["Webkit","ms","Moz","O"];Object.keys(or).forEach(function(e){Zh.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),or[t]=or[e]})});function T0(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||or.hasOwnProperty(e)&&or[e]?(""+t).trim():t+"px"}function E0(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,r=T0(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,r):e[n]=r}}var Jh=pe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function kl(e,t){if(t){if(Jh[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(z(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(z(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(z(61))}if(t.style!=null&&typeof t.style!="object")throw Error(z(62))}}function wl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bl=null;function Ti(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sl=null,go=null,vo=null;function Lc(e){if(e=Ir(e)){if(typeof Sl!="function")throw Error(z(280));var t=e.stateNode;t&&(t=os(t),Sl(e.stateNode,e.type,t))}}function R0(e){go?vo?vo.push(e):vo=[e]:go=e}function A0(){if(go){var e=go,t=vo;if(vo=go=null,Lc(e),t)for(e=0;e<t.length;e++)Lc(t[e])}}function B0(e,t){return e(t)}function P0(){}var Es=!1;function j0(e,t,n){if(Es)return e(t,n);Es=!0;try{return B0(e,t,n)}finally{Es=!1,(go!==null||vo!==null)&&(P0(),A0())}}function gr(e,t){var n=e.stateNode;if(n===null)return null;var o=os(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Ml=!1;if(Ht)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){Ml=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{Ml=!1}function ep(e,t,n,o,r,a,s,l,u){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(d){this.onError(d)}}var rr=!1,Ta=null,Ea=!1,Cl=null,tp={onError:function(e){rr=!0,Ta=e}};function np(e,t,n,o,r,a,s,l,u){rr=!1,Ta=null,ep.apply(tp,arguments)}function op(e,t,n,o,r,a,s,l,u){if(np.apply(this,arguments),rr){if(rr){var f=Ta;rr=!1,Ta=null}else throw Error(z(198));Ea||(Ea=!0,Cl=f)}}function qn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function z0(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Nc(e){if(qn(e)!==e)throw Error(z(188))}function rp(e){var t=e.alternate;if(!t){if(t=qn(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,o=t;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(o=r.return,o!==null){n=o;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return Nc(r),e;if(a===o)return Nc(r),t;a=a.sibling}throw Error(z(188))}if(n.return!==o.return)n=r,o=a;else{for(var s=!1,l=r.child;l;){if(l===n){s=!0,n=r,o=a;break}if(l===o){s=!0,o=r,n=a;break}l=l.sibling}if(!s){for(l=a.child;l;){if(l===n){s=!0,n=a,o=r;break}if(l===o){s=!0,o=a,n=r;break}l=l.sibling}if(!s)throw Error(z(189))}}if(n.alternate!==o)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function L0(e){return e=rp(e),e!==null?N0(e):null}function N0(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=N0(e);if(t!==null)return t;e=e.sibling}return null}var D0=et.unstable_scheduleCallback,Dc=et.unstable_cancelCallback,ap=et.unstable_shouldYield,sp=et.unstable_requestPaint,xe=et.unstable_now,lp=et.unstable_getCurrentPriorityLevel,Ei=et.unstable_ImmediatePriority,_0=et.unstable_UserBlockingPriority,Ra=et.unstable_NormalPriority,ip=et.unstable_LowPriority,F0=et.unstable_IdlePriority,Ja=null,Bt=null;function cp(e){if(Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(Ja,e,void 0,(e.current.flags&128)===128)}catch{}}var wt=Math.clz32?Math.clz32:dp,up=Math.log,fp=Math.LN2;function dp(e){return e>>>=0,e===0?32:31-(up(e)/fp|0)|0}var Qr=64,Zr=4194304;function er(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Aa(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,r=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~r;l!==0?o=er(l):(a&=s,a!==0&&(o=er(a)))}else s=n&~r,s!==0?o=er(s):a!==0&&(o=er(a));if(o===0)return 0;if(t!==0&&t!==o&&!(t&r)&&(r=o&-o,a=t&-t,r>=a||r===16&&(a&4194240)!==0))return t;if(o&4&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-wt(t),r=1<<n,o|=e[n],t&=~r;return o}function hp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pp(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-wt(a),l=1<<s,u=r[s];u===-1?(!(l&n)||l&o)&&(r[s]=hp(l,t)):u<=t&&(e.expiredLanes|=l),a&=~l}}function Tl(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function I0(){var e=Qr;return Qr<<=1,!(Qr&4194240)&&(Qr=64),e}function Rs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _r(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-wt(t),e[t]=n}function mp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-wt(n),a=1<<r;t[r]=0,o[r]=-1,e[r]=-1,n&=~a}}function Ri(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-wt(n),r=1<<o;r&t|e[o]&t&&(e[o]|=t),n&=~r}}var se=0;function H0(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var O0,Ai,U0,q0,$0,El=!1,Jr=[],an=null,sn=null,ln=null,vr=new Map,xr=new Map,tn=[],gp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _c(e,t){switch(e){case"focusin":case"focusout":an=null;break;case"dragenter":case"dragleave":sn=null;break;case"mouseover":case"mouseout":ln=null;break;case"pointerover":case"pointerout":vr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":xr.delete(t.pointerId)}}function qo(e,t,n,o,r,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:a,targetContainers:[r]},t!==null&&(t=Ir(t),t!==null&&Ai(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function vp(e,t,n,o,r){switch(t){case"focusin":return an=qo(an,e,t,n,o,r),!0;case"dragenter":return sn=qo(sn,e,t,n,o,r),!0;case"mouseover":return ln=qo(ln,e,t,n,o,r),!0;case"pointerover":var a=r.pointerId;return vr.set(a,qo(vr.get(a)||null,e,t,n,o,r)),!0;case"gotpointercapture":return a=r.pointerId,xr.set(a,qo(xr.get(a)||null,e,t,n,o,r)),!0}return!1}function V0(e){var t=An(e.target);if(t!==null){var n=qn(t);if(n!==null){if(t=n.tag,t===13){if(t=z0(n),t!==null){e.blockedOn=t,$0(e.priority,function(){U0(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ma(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);bl=o,n.target.dispatchEvent(o),bl=null}else return t=Ir(n),t!==null&&Ai(t),e.blockedOn=n,!1;t.shift()}return!0}function Fc(e,t,n){ma(e)&&n.delete(t)}function xp(){El=!1,an!==null&&ma(an)&&(an=null),sn!==null&&ma(sn)&&(sn=null),ln!==null&&ma(ln)&&(ln=null),vr.forEach(Fc),xr.forEach(Fc)}function $o(e,t){e.blockedOn===t&&(e.blockedOn=null,El||(El=!0,et.unstable_scheduleCallback(et.unstable_NormalPriority,xp)))}function yr(e){function t(r){return $o(r,e)}if(0<Jr.length){$o(Jr[0],e);for(var n=1;n<Jr.length;n++){var o=Jr[n];o.blockedOn===e&&(o.blockedOn=null)}}for(an!==null&&$o(an,e),sn!==null&&$o(sn,e),ln!==null&&$o(ln,e),vr.forEach(t),xr.forEach(t),n=0;n<tn.length;n++)o=tn[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<tn.length&&(n=tn[0],n.blockedOn===null);)V0(n),n.blockedOn===null&&tn.shift()}var xo=$t.ReactCurrentBatchConfig,Ba=!0;function yp(e,t,n,o){var r=se,a=xo.transition;xo.transition=null;try{se=1,Bi(e,t,n,o)}finally{se=r,xo.transition=a}}function kp(e,t,n,o){var r=se,a=xo.transition;xo.transition=null;try{se=4,Bi(e,t,n,o)}finally{se=r,xo.transition=a}}function Bi(e,t,n,o){if(Ba){var r=Rl(e,t,n,o);if(r===null)Fs(e,t,o,Pa,n),_c(e,o);else if(vp(r,e,t,n,o))o.stopPropagation();else if(_c(e,o),t&4&&-1<gp.indexOf(e)){for(;r!==null;){var a=Ir(r);if(a!==null&&O0(a),a=Rl(e,t,n,o),a===null&&Fs(e,t,o,Pa,n),a===r)break;r=a}r!==null&&o.stopPropagation()}else Fs(e,t,o,null,n)}}var Pa=null;function Rl(e,t,n,o){if(Pa=null,e=Ti(o),e=An(e),e!==null)if(t=qn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=z0(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Pa=e,null}function W0(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lp()){case Ei:return 1;case _0:return 4;case Ra:case ip:return 16;case F0:return 536870912;default:return 16}default:return 16}}var on=null,Pi=null,ga=null;function K0(){if(ga)return ga;var e,t=Pi,n=t.length,o,r="value"in on?on.value:on.textContent,a=r.length;for(e=0;e<n&&t[e]===r[e];e++);var s=n-e;for(o=1;o<=s&&t[n-o]===r[a-o];o++);return ga=r.slice(e,1<o?1-o:void 0)}function va(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ea(){return!0}function Ic(){return!1}function nt(e){function t(n,o,r,a,s){this._reactName=n,this._targetInst=r,this.type=o,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ea:Ic,this.isPropagationStopped=Ic,this}return pe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ea)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ea)},persist:function(){},isPersistent:ea}),t}var jo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ji=nt(jo),Fr=pe({},jo,{view:0,detail:0}),wp=nt(Fr),As,Bs,Vo,es=pe({},Fr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vo&&(Vo&&e.type==="mousemove"?(As=e.screenX-Vo.screenX,Bs=e.screenY-Vo.screenY):Bs=As=0,Vo=e),As)},movementY:function(e){return"movementY"in e?e.movementY:Bs}}),Hc=nt(es),bp=pe({},es,{dataTransfer:0}),Sp=nt(bp),Mp=pe({},Fr,{relatedTarget:0}),Ps=nt(Mp),Cp=pe({},jo,{animationName:0,elapsedTime:0,pseudoElement:0}),Tp=nt(Cp),Ep=pe({},jo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Rp=nt(Ep),Ap=pe({},jo,{data:0}),Oc=nt(Ap),Bp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jp[e])?!!t[e]:!1}function zi(){return zp}var Lp=pe({},Fr,{key:function(e){if(e.key){var t=Bp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=va(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Pp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zi,charCode:function(e){return e.type==="keypress"?va(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?va(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Np=nt(Lp),Dp=pe({},es,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uc=nt(Dp),_p=pe({},Fr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zi}),Fp=nt(_p),Ip=pe({},jo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hp=nt(Ip),Op=pe({},es,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Up=nt(Op),qp=[9,13,27,32],Li=Ht&&"CompositionEvent"in window,ar=null;Ht&&"documentMode"in document&&(ar=document.documentMode);var $p=Ht&&"TextEvent"in window&&!ar,G0=Ht&&(!Li||ar&&8<ar&&11>=ar),qc=" ",$c=!1;function X0(e,t){switch(e){case"keyup":return qp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Y0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var to=!1;function Vp(e,t){switch(e){case"compositionend":return Y0(t);case"keypress":return t.which!==32?null:($c=!0,qc);case"textInput":return e=t.data,e===qc&&$c?null:e;default:return null}}function Wp(e,t){if(to)return e==="compositionend"||!Li&&X0(e,t)?(e=K0(),ga=Pi=on=null,to=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return G0&&t.locale!=="ko"?null:t.data;default:return null}}var Kp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Kp[e.type]:t==="textarea"}function Q0(e,t,n,o){R0(o),t=ja(t,"onChange"),0<t.length&&(n=new ji("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var sr=null,kr=null;function Gp(e){cf(e,0)}function ts(e){var t=ro(e);if(w0(t))return e}function Xp(e,t){if(e==="change")return t}var Z0=!1;if(Ht){var js;if(Ht){var zs="oninput"in document;if(!zs){var Wc=document.createElement("div");Wc.setAttribute("oninput","return;"),zs=typeof Wc.oninput=="function"}js=zs}else js=!1;Z0=js&&(!document.documentMode||9<document.documentMode)}function Kc(){sr&&(sr.detachEvent("onpropertychange",J0),kr=sr=null)}function J0(e){if(e.propertyName==="value"&&ts(kr)){var t=[];Q0(t,kr,e,Ti(e)),j0(Gp,t)}}function Yp(e,t,n){e==="focusin"?(Kc(),sr=t,kr=n,sr.attachEvent("onpropertychange",J0)):e==="focusout"&&Kc()}function Qp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ts(kr)}function Zp(e,t){if(e==="click")return ts(t)}function Jp(e,t){if(e==="input"||e==="change")return ts(t)}function em(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:em;function wr(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var r=n[o];if(!ul.call(t,r)||!St(e[r],t[r]))return!1}return!0}function Gc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xc(e,t){var n=Gc(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gc(n)}}function ef(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ef(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tf(){for(var e=window,t=Ca();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ca(e.document)}return t}function Ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function tm(e){var t=tf(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ef(n.ownerDocument.documentElement,n)){if(o!==null&&Ni(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,a=Math.min(o.start,r);o=o.end===void 0?a:Math.min(o.end,r),!e.extend&&a>o&&(r=o,o=a,a=r),r=Xc(n,a);var s=Xc(n,o);r&&s&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),a>o?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var nm=Ht&&"documentMode"in document&&11>=document.documentMode,no=null,Al=null,lr=null,Bl=!1;function Yc(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bl||no==null||no!==Ca(o)||(o=no,"selectionStart"in o&&Ni(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),lr&&wr(lr,o)||(lr=o,o=ja(Al,"onSelect"),0<o.length&&(t=new ji("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=no)))}function ta(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var oo={animationend:ta("Animation","AnimationEnd"),animationiteration:ta("Animation","AnimationIteration"),animationstart:ta("Animation","AnimationStart"),transitionend:ta("Transition","TransitionEnd")},Ls={},nf={};Ht&&(nf=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function ns(e){if(Ls[e])return Ls[e];if(!oo[e])return e;var t=oo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nf)return Ls[e]=t[n];return e}var of=ns("animationend"),rf=ns("animationiteration"),af=ns("animationstart"),sf=ns("transitionend"),lf=new Map,Qc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yn(e,t){lf.set(e,t),Un(t,[e])}for(var Ns=0;Ns<Qc.length;Ns++){var Ds=Qc[Ns],om=Ds.toLowerCase(),rm=Ds[0].toUpperCase()+Ds.slice(1);yn(om,"on"+rm)}yn(of,"onAnimationEnd");yn(rf,"onAnimationIteration");yn(af,"onAnimationStart");yn("dblclick","onDoubleClick");yn("focusin","onFocus");yn("focusout","onBlur");yn(sf,"onTransitionEnd");bo("onMouseEnter",["mouseout","mouseover"]);bo("onMouseLeave",["mouseout","mouseover"]);bo("onPointerEnter",["pointerout","pointerover"]);bo("onPointerLeave",["pointerout","pointerover"]);Un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Un("onBeforeInput",["compositionend","keypress","textInput","paste"]);Un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),am=new Set("cancel close invalid load scroll toggle".split(" ").concat(tr));function Zc(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,op(o,t,void 0,e),e.currentTarget=null}function cf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],r=o.event;o=o.listeners;e:{var a=void 0;if(t)for(var s=o.length-1;0<=s;s--){var l=o[s],u=l.instance,f=l.currentTarget;if(l=l.listener,u!==a&&r.isPropagationStopped())break e;Zc(r,l,f),a=u}else for(s=0;s<o.length;s++){if(l=o[s],u=l.instance,f=l.currentTarget,l=l.listener,u!==a&&r.isPropagationStopped())break e;Zc(r,l,f),a=u}}}if(Ea)throw e=Cl,Ea=!1,Cl=null,e}function ie(e,t){var n=t[Nl];n===void 0&&(n=t[Nl]=new Set);var o=e+"__bubble";n.has(o)||(uf(t,e,2,!1),n.add(o))}function _s(e,t,n){var o=0;t&&(o|=4),uf(n,e,o,t)}var na="_reactListening"+Math.random().toString(36).slice(2);function br(e){if(!e[na]){e[na]=!0,g0.forEach(function(n){n!=="selectionchange"&&(am.has(n)||_s(n,!1,e),_s(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[na]||(t[na]=!0,_s("selectionchange",!1,t))}}function uf(e,t,n,o){switch(W0(t)){case 1:var r=yp;break;case 4:r=kp;break;default:r=Bi}n=r.bind(null,t,n,e),r=void 0,!Ml||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Fs(e,t,n,o,r){var a=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var l=o.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(s===4)for(s=o.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===r||u.nodeType===8&&u.parentNode===r))return;s=s.return}for(;l!==null;){if(s=An(l),s===null)return;if(u=s.tag,u===5||u===6){o=a=s;continue e}l=l.parentNode}}o=o.return}j0(function(){var f=a,d=Ti(n),p=[];e:{var g=lf.get(e);if(g!==void 0){var y=ji,x=e;switch(e){case"keypress":if(va(n)===0)break e;case"keydown":case"keyup":y=Np;break;case"focusin":x="focus",y=Ps;break;case"focusout":x="blur",y=Ps;break;case"beforeblur":case"afterblur":y=Ps;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Hc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Sp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Fp;break;case of:case rf:case af:y=Tp;break;case sf:y=Hp;break;case"scroll":y=wp;break;case"wheel":y=Up;break;case"copy":case"cut":case"paste":y=Rp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Uc}var M=(t&4)!==0,w=!M&&e==="scroll",v=M?g!==null?g+"Capture":null:g;M=[];for(var c=f,h;c!==null;){h=c;var m=h.stateNode;if(h.tag===5&&m!==null&&(h=m,v!==null&&(m=gr(c,v),m!=null&&M.push(Sr(c,m,h)))),w)break;c=c.return}0<M.length&&(g=new y(g,x,null,n,d),p.push({event:g,listeners:M}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&n!==bl&&(x=n.relatedTarget||n.fromElement)&&(An(x)||x[Ot]))break e;if((y||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,y?(x=n.relatedTarget||n.toElement,y=f,x=x?An(x):null,x!==null&&(w=qn(x),x!==w||x.tag!==5&&x.tag!==6)&&(x=null)):(y=null,x=f),y!==x)){if(M=Hc,m="onMouseLeave",v="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(M=Uc,m="onPointerLeave",v="onPointerEnter",c="pointer"),w=y==null?g:ro(y),h=x==null?g:ro(x),g=new M(m,c+"leave",y,n,d),g.target=w,g.relatedTarget=h,m=null,An(d)===f&&(M=new M(v,c+"enter",x,n,d),M.target=h,M.relatedTarget=w,m=M),w=m,y&&x)t:{for(M=y,v=x,c=0,h=M;h;h=Kn(h))c++;for(h=0,m=v;m;m=Kn(m))h++;for(;0<c-h;)M=Kn(M),c--;for(;0<h-c;)v=Kn(v),h--;for(;c--;){if(M===v||v!==null&&M===v.alternate)break t;M=Kn(M),v=Kn(v)}M=null}else M=null;y!==null&&Jc(p,g,y,M,!1),x!==null&&w!==null&&Jc(p,w,x,M,!0)}}e:{if(g=f?ro(f):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var k=Xp;else if(Vc(g))if(Z0)k=Jp;else{k=Qp;var b=Yp}else(y=g.nodeName)&&y.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(k=Zp);if(k&&(k=k(e,f))){Q0(p,k,n,d);break e}b&&b(e,g,f),e==="focusout"&&(b=g._wrapperState)&&b.controlled&&g.type==="number"&&vl(g,"number",g.value)}switch(b=f?ro(f):window,e){case"focusin":(Vc(b)||b.contentEditable==="true")&&(no=b,Al=f,lr=null);break;case"focusout":lr=Al=no=null;break;case"mousedown":Bl=!0;break;case"contextmenu":case"mouseup":case"dragend":Bl=!1,Yc(p,n,d);break;case"selectionchange":if(nm)break;case"keydown":case"keyup":Yc(p,n,d)}var C;if(Li)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else to?X0(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(G0&&n.locale!=="ko"&&(to||S!=="onCompositionStart"?S==="onCompositionEnd"&&to&&(C=K0()):(on=d,Pi="value"in on?on.value:on.textContent,to=!0)),b=ja(f,S),0<b.length&&(S=new Oc(S,e,null,n,d),p.push({event:S,listeners:b}),C?S.data=C:(C=Y0(n),C!==null&&(S.data=C)))),(C=$p?Vp(e,n):Wp(e,n))&&(f=ja(f,"onBeforeInput"),0<f.length&&(d=new Oc("onBeforeInput","beforeinput",null,n,d),p.push({event:d,listeners:f}),d.data=C))}cf(p,t)})}function Sr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ja(e,t){for(var n=t+"Capture",o=[];e!==null;){var r=e,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=gr(e,n),a!=null&&o.unshift(Sr(e,a,r)),a=gr(e,t),a!=null&&o.push(Sr(e,a,r))),e=e.return}return o}function Kn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Jc(e,t,n,o,r){for(var a=t._reactName,s=[];n!==null&&n!==o;){var l=n,u=l.alternate,f=l.stateNode;if(u!==null&&u===o)break;l.tag===5&&f!==null&&(l=f,r?(u=gr(n,a),u!=null&&s.unshift(Sr(n,u,l))):r||(u=gr(n,a),u!=null&&s.push(Sr(n,u,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var sm=/\r\n?/g,lm=/\u0000|\uFFFD/g;function eu(e){return(typeof e=="string"?e:""+e).replace(sm,`
`).replace(lm,"")}function oa(e,t,n){if(t=eu(t),eu(e)!==t&&n)throw Error(z(425))}function za(){}var Pl=null,jl=null;function zl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ll=typeof setTimeout=="function"?setTimeout:void 0,im=typeof clearTimeout=="function"?clearTimeout:void 0,tu=typeof Promise=="function"?Promise:void 0,cm=typeof queueMicrotask=="function"?queueMicrotask:typeof tu<"u"?function(e){return tu.resolve(null).then(e).catch(um)}:Ll;function um(e){setTimeout(function(){throw e})}function Is(e,t){var n=t,o=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(o===0){e.removeChild(r),yr(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=r}while(n);yr(t)}function cn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function nu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var zo=Math.random().toString(36).slice(2),Rt="__reactFiber$"+zo,Mr="__reactProps$"+zo,Ot="__reactContainer$"+zo,Nl="__reactEvents$"+zo,fm="__reactListeners$"+zo,dm="__reactHandles$"+zo;function An(e){var t=e[Rt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[Rt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=nu(e);e!==null;){if(n=e[Rt])return n;e=nu(e)}return t}e=n,n=e.parentNode}return null}function Ir(e){return e=e[Rt]||e[Ot],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ro(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(z(33))}function os(e){return e[Mr]||null}var Dl=[],ao=-1;function kn(e){return{current:e}}function ce(e){0>ao||(e.current=Dl[ao],Dl[ao]=null,ao--)}function le(e,t){ao++,Dl[ao]=e.current,e.current=t}var gn={},Ne=kn(gn),Ke=kn(!1),Dn=gn;function So(e,t){var n=e.type.contextTypes;if(!n)return gn;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=t[a];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Ge(e){return e=e.childContextTypes,e!=null}function La(){ce(Ke),ce(Ne)}function ou(e,t,n){if(Ne.current!==gn)throw Error(z(168));le(Ne,t),le(Ke,n)}function ff(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(z(108,Yh(e)||"Unknown",r));return pe({},n,o)}function Na(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gn,Dn=Ne.current,le(Ne,e),le(Ke,Ke.current),!0}function ru(e,t,n){var o=e.stateNode;if(!o)throw Error(z(169));n?(e=ff(e,t,Dn),o.__reactInternalMemoizedMergedChildContext=e,ce(Ke),ce(Ne),le(Ne,e)):ce(Ke),le(Ke,n)}var Nt=null,rs=!1,Hs=!1;function df(e){Nt===null?Nt=[e]:Nt.push(e)}function hm(e){rs=!0,df(e)}function wn(){if(!Hs&&Nt!==null){Hs=!0;var e=0,t=se;try{var n=Nt;for(se=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}Nt=null,rs=!1}catch(r){throw Nt!==null&&(Nt=Nt.slice(e+1)),D0(Ei,wn),r}finally{se=t,Hs=!1}}return null}var so=[],lo=0,Da=null,_a=0,at=[],st=0,_n=null,Dt=1,_t="";function En(e,t){so[lo++]=_a,so[lo++]=Da,Da=e,_a=t}function hf(e,t,n){at[st++]=Dt,at[st++]=_t,at[st++]=_n,_n=e;var o=Dt;e=_t;var r=32-wt(o)-1;o&=~(1<<r),n+=1;var a=32-wt(t)+r;if(30<a){var s=r-r%5;a=(o&(1<<s)-1).toString(32),o>>=s,r-=s,Dt=1<<32-wt(t)+r|n<<r|o,_t=a+e}else Dt=1<<a|n<<r|o,_t=e}function Di(e){e.return!==null&&(En(e,1),hf(e,1,0))}function _i(e){for(;e===Da;)Da=so[--lo],so[lo]=null,_a=so[--lo],so[lo]=null;for(;e===_n;)_n=at[--st],at[st]=null,_t=at[--st],at[st]=null,Dt=at[--st],at[st]=null}var Je=null,Ze=null,ue=!1,yt=null;function pf(e,t){var n=lt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function au(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Je=e,Ze=cn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Je=e,Ze=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=_n!==null?{id:Dt,overflow:_t}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=lt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Je=e,Ze=null,!0):!1;default:return!1}}function _l(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Fl(e){if(ue){var t=Ze;if(t){var n=t;if(!au(e,t)){if(_l(e))throw Error(z(418));t=cn(n.nextSibling);var o=Je;t&&au(e,t)?pf(o,n):(e.flags=e.flags&-4097|2,ue=!1,Je=e)}}else{if(_l(e))throw Error(z(418));e.flags=e.flags&-4097|2,ue=!1,Je=e}}}function su(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Je=e}function ra(e){if(e!==Je)return!1;if(!ue)return su(e),ue=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!zl(e.type,e.memoizedProps)),t&&(t=Ze)){if(_l(e))throw mf(),Error(z(418));for(;t;)pf(e,t),t=cn(t.nextSibling)}if(su(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ze=cn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ze=null}}else Ze=Je?cn(e.stateNode.nextSibling):null;return!0}function mf(){for(var e=Ze;e;)e=cn(e.nextSibling)}function Mo(){Ze=Je=null,ue=!1}function Fi(e){yt===null?yt=[e]:yt.push(e)}var pm=$t.ReactCurrentBatchConfig;function vt(e,t){if(e&&e.defaultProps){t=pe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var Fa=kn(null),Ia=null,io=null,Ii=null;function Hi(){Ii=io=Ia=null}function Oi(e){var t=Fa.current;ce(Fa),e._currentValue=t}function Il(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function yo(e,t){Ia=e,Ii=io=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(We=!0),e.firstContext=null)}function ft(e){var t=e._currentValue;if(Ii!==e)if(e={context:e,memoizedValue:t,next:null},io===null){if(Ia===null)throw Error(z(308));io=e,Ia.dependencies={lanes:0,firstContext:e}}else io=io.next=e;return t}var Bn=null;function Ui(e){Bn===null?Bn=[e]:Bn.push(e)}function gf(e,t,n,o){var r=t.interleaved;return r===null?(n.next=n,Ui(t)):(n.next=r.next,r.next=n),t.interleaved=n,Ut(e,o)}function Ut(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Jt=!1;function qi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function It(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function un(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,re&2){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,Ut(e,n)}return r=o.interleaved,r===null?(t.next=t,Ui(o)):(t.next=r.next,r.next=t),o.interleaved=t,Ut(e,n)}function xa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ri(e,n)}}function lu(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?r=a=t:a=a.next=t}else r=a=t;n={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ha(e,t,n,o){var r=e.updateQueue;Jt=!1;var a=r.firstBaseUpdate,s=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var u=l,f=u.next;u.next=null,s===null?a=f:s.next=f,s=u;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==s&&(l===null?d.firstBaseUpdate=f:l.next=f,d.lastBaseUpdate=u))}if(a!==null){var p=r.baseState;s=0,d=f=u=null,l=a;do{var g=l.lane,y=l.eventTime;if((o&g)===g){d!==null&&(d=d.next={eventTime:y,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var x=e,M=l;switch(g=t,y=n,M.tag){case 1:if(x=M.payload,typeof x=="function"){p=x.call(y,p,g);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=M.payload,g=typeof x=="function"?x.call(y,p,g):x,g==null)break e;p=pe({},p,g);break e;case 2:Jt=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=r.effects,g===null?r.effects=[l]:g.push(l))}else y={eventTime:y,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(f=d=y,u=p):d=d.next=y,s|=g;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;g=l,l=g.next,g.next=null,r.lastBaseUpdate=g,r.shared.pending=null}}while(!0);if(d===null&&(u=p),r.baseState=u,r.firstBaseUpdate=f,r.lastBaseUpdate=d,t=r.shared.interleaved,t!==null){r=t;do s|=r.lane,r=r.next;while(r!==t)}else a===null&&(r.shared.lanes=0);In|=s,e.lanes=s,e.memoizedState=p}}function iu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=n,typeof r!="function")throw Error(z(191,r));r.call(o)}}}var xf=new m0.Component().refs;function Hl(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:pe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var as={isMounted:function(e){return(e=e._reactInternals)?qn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Oe(),r=dn(e),a=It(o,r);a.payload=t,n!=null&&(a.callback=n),t=un(e,a,r),t!==null&&(bt(t,e,r,o),xa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Oe(),r=dn(e),a=It(o,r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=un(e,a,r),t!==null&&(bt(t,e,r,o),xa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Oe(),o=dn(e),r=It(n,o);r.tag=2,t!=null&&(r.callback=t),t=un(e,r,o),t!==null&&(bt(t,e,o,n),xa(t,e,o))}};function cu(e,t,n,o,r,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,a,s):t.prototype&&t.prototype.isPureReactComponent?!wr(n,o)||!wr(r,a):!0}function yf(e,t,n){var o=!1,r=gn,a=t.contextType;return typeof a=="object"&&a!==null?a=ft(a):(r=Ge(t)?Dn:Ne.current,o=t.contextTypes,a=(o=o!=null)?So(e,r):gn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=as,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),t}function uu(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&as.enqueueReplaceState(t,t.state,null)}function Ol(e,t,n,o){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs=xf,qi(e);var a=t.contextType;typeof a=="object"&&a!==null?r.context=ft(a):(a=Ge(t)?Dn:Ne.current,r.context=So(e,a)),r.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Hl(e,t,a,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&as.enqueueReplaceState(r,r.state,null),Ha(e,n,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Wo(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(z(309));var o=n.stateNode}if(!o)throw Error(z(147,e));var r=o,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var l=r.refs;l===xf&&(l=r.refs={}),s===null?delete l[a]:l[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(z(284));if(!n._owner)throw Error(z(290,e))}return e}function aa(e,t){throw e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function fu(e){var t=e._init;return t(e._payload)}function kf(e){function t(v,c){if(e){var h=v.deletions;h===null?(v.deletions=[c],v.flags|=16):h.push(c)}}function n(v,c){if(!e)return null;for(;c!==null;)t(v,c),c=c.sibling;return null}function o(v,c){for(v=new Map;c!==null;)c.key!==null?v.set(c.key,c):v.set(c.index,c),c=c.sibling;return v}function r(v,c){return v=hn(v,c),v.index=0,v.sibling=null,v}function a(v,c,h){return v.index=h,e?(h=v.alternate,h!==null?(h=h.index,h<c?(v.flags|=2,c):h):(v.flags|=2,c)):(v.flags|=1048576,c)}function s(v){return e&&v.alternate===null&&(v.flags|=2),v}function l(v,c,h,m){return c===null||c.tag!==6?(c=Ks(h,v.mode,m),c.return=v,c):(c=r(c,h),c.return=v,c)}function u(v,c,h,m){var k=h.type;return k===eo?d(v,c,h.props.children,m,h.key):c!==null&&(c.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Zt&&fu(k)===c.type)?(m=r(c,h.props),m.ref=Wo(v,c,h),m.return=v,m):(m=Ma(h.type,h.key,h.props,null,v.mode,m),m.ref=Wo(v,c,h),m.return=v,m)}function f(v,c,h,m){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=Gs(h,v.mode,m),c.return=v,c):(c=r(c,h.children||[]),c.return=v,c)}function d(v,c,h,m,k){return c===null||c.tag!==7?(c=Ln(h,v.mode,m,k),c.return=v,c):(c=r(c,h),c.return=v,c)}function p(v,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Ks(""+c,v.mode,h),c.return=v,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Gr:return h=Ma(c.type,c.key,c.props,null,v.mode,h),h.ref=Wo(v,null,c),h.return=v,h;case Jn:return c=Gs(c,v.mode,h),c.return=v,c;case Zt:var m=c._init;return p(v,m(c._payload),h)}if(Jo(c)||Oo(c))return c=Ln(c,v.mode,h,null),c.return=v,c;aa(v,c)}return null}function g(v,c,h,m){var k=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return k!==null?null:l(v,c,""+h,m);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Gr:return h.key===k?u(v,c,h,m):null;case Jn:return h.key===k?f(v,c,h,m):null;case Zt:return k=h._init,g(v,c,k(h._payload),m)}if(Jo(h)||Oo(h))return k!==null?null:d(v,c,h,m,null);aa(v,h)}return null}function y(v,c,h,m,k){if(typeof m=="string"&&m!==""||typeof m=="number")return v=v.get(h)||null,l(c,v,""+m,k);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Gr:return v=v.get(m.key===null?h:m.key)||null,u(c,v,m,k);case Jn:return v=v.get(m.key===null?h:m.key)||null,f(c,v,m,k);case Zt:var b=m._init;return y(v,c,h,b(m._payload),k)}if(Jo(m)||Oo(m))return v=v.get(h)||null,d(c,v,m,k,null);aa(c,m)}return null}function x(v,c,h,m){for(var k=null,b=null,C=c,S=c=0,A=null;C!==null&&S<h.length;S++){C.index>S?(A=C,C=null):A=C.sibling;var T=g(v,C,h[S],m);if(T===null){C===null&&(C=A);break}e&&C&&T.alternate===null&&t(v,C),c=a(T,c,S),b===null?k=T:b.sibling=T,b=T,C=A}if(S===h.length)return n(v,C),ue&&En(v,S),k;if(C===null){for(;S<h.length;S++)C=p(v,h[S],m),C!==null&&(c=a(C,c,S),b===null?k=C:b.sibling=C,b=C);return ue&&En(v,S),k}for(C=o(v,C);S<h.length;S++)A=y(C,v,S,h[S],m),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?S:A.key),c=a(A,c,S),b===null?k=A:b.sibling=A,b=A);return e&&C.forEach(function(N){return t(v,N)}),ue&&En(v,S),k}function M(v,c,h,m){var k=Oo(h);if(typeof k!="function")throw Error(z(150));if(h=k.call(h),h==null)throw Error(z(151));for(var b=k=null,C=c,S=c=0,A=null,T=h.next();C!==null&&!T.done;S++,T=h.next()){C.index>S?(A=C,C=null):A=C.sibling;var N=g(v,C,T.value,m);if(N===null){C===null&&(C=A);break}e&&C&&N.alternate===null&&t(v,C),c=a(N,c,S),b===null?k=N:b.sibling=N,b=N,C=A}if(T.done)return n(v,C),ue&&En(v,S),k;if(C===null){for(;!T.done;S++,T=h.next())T=p(v,T.value,m),T!==null&&(c=a(T,c,S),b===null?k=T:b.sibling=T,b=T);return ue&&En(v,S),k}for(C=o(v,C);!T.done;S++,T=h.next())T=y(C,v,S,T.value,m),T!==null&&(e&&T.alternate!==null&&C.delete(T.key===null?S:T.key),c=a(T,c,S),b===null?k=T:b.sibling=T,b=T);return e&&C.forEach(function(P){return t(v,P)}),ue&&En(v,S),k}function w(v,c,h,m){if(typeof h=="object"&&h!==null&&h.type===eo&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Gr:e:{for(var k=h.key,b=c;b!==null;){if(b.key===k){if(k=h.type,k===eo){if(b.tag===7){n(v,b.sibling),c=r(b,h.props.children),c.return=v,v=c;break e}}else if(b.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Zt&&fu(k)===b.type){n(v,b.sibling),c=r(b,h.props),c.ref=Wo(v,b,h),c.return=v,v=c;break e}n(v,b);break}else t(v,b);b=b.sibling}h.type===eo?(c=Ln(h.props.children,v.mode,m,h.key),c.return=v,v=c):(m=Ma(h.type,h.key,h.props,null,v.mode,m),m.ref=Wo(v,c,h),m.return=v,v=m)}return s(v);case Jn:e:{for(b=h.key;c!==null;){if(c.key===b)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(v,c.sibling),c=r(c,h.children||[]),c.return=v,v=c;break e}else{n(v,c);break}else t(v,c);c=c.sibling}c=Gs(h,v.mode,m),c.return=v,v=c}return s(v);case Zt:return b=h._init,w(v,c,b(h._payload),m)}if(Jo(h))return x(v,c,h,m);if(Oo(h))return M(v,c,h,m);aa(v,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(n(v,c.sibling),c=r(c,h),c.return=v,v=c):(n(v,c),c=Ks(h,v.mode,m),c.return=v,v=c),s(v)):n(v,c)}return w}var Co=kf(!0),wf=kf(!1),Hr={},Pt=kn(Hr),Cr=kn(Hr),Tr=kn(Hr);function Pn(e){if(e===Hr)throw Error(z(174));return e}function $i(e,t){switch(le(Tr,t),le(Cr,e),le(Pt,Hr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:yl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=yl(t,e)}ce(Pt),le(Pt,t)}function To(){ce(Pt),ce(Cr),ce(Tr)}function bf(e){Pn(Tr.current);var t=Pn(Pt.current),n=yl(t,e.type);t!==n&&(le(Cr,e),le(Pt,n))}function Vi(e){Cr.current===e&&(ce(Pt),ce(Cr))}var de=kn(0);function Oa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Os=[];function Wi(){for(var e=0;e<Os.length;e++)Os[e]._workInProgressVersionPrimary=null;Os.length=0}var ya=$t.ReactCurrentDispatcher,Us=$t.ReactCurrentBatchConfig,Fn=0,he=null,we=null,Ce=null,Ua=!1,ir=!1,Er=0,mm=0;function Pe(){throw Error(z(321))}function Ki(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!St(e[n],t[n]))return!1;return!0}function Gi(e,t,n,o,r,a){if(Fn=a,he=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ya.current=e===null||e.memoizedState===null?ym:km,e=n(o,r),ir){a=0;do{if(ir=!1,Er=0,25<=a)throw Error(z(301));a+=1,Ce=we=null,t.updateQueue=null,ya.current=wm,e=n(o,r)}while(ir)}if(ya.current=qa,t=we!==null&&we.next!==null,Fn=0,Ce=we=he=null,Ua=!1,t)throw Error(z(300));return e}function Xi(){var e=Er!==0;return Er=0,e}function Et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?he.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function dt(){if(we===null){var e=he.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var t=Ce===null?he.memoizedState:Ce.next;if(t!==null)Ce=t,we=e;else{if(e===null)throw Error(z(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},Ce===null?he.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function Rr(e,t){return typeof t=="function"?t(e):t}function qs(e){var t=dt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var o=we,r=o.baseQueue,a=n.pending;if(a!==null){if(r!==null){var s=r.next;r.next=a.next,a.next=s}o.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,o=o.baseState;var l=s=null,u=null,f=a;do{var d=f.lane;if((Fn&d)===d)u!==null&&(u=u.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),o=f.hasEagerState?f.eagerState:e(o,f.action);else{var p={lane:d,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};u===null?(l=u=p,s=o):u=u.next=p,he.lanes|=d,In|=d}f=f.next}while(f!==null&&f!==a);u===null?s=o:u.next=l,St(o,t.memoizedState)||(We=!0),t.memoizedState=o,t.baseState=s,t.baseQueue=u,n.lastRenderedState=o}if(e=n.interleaved,e!==null){r=e;do a=r.lane,he.lanes|=a,In|=a,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function $s(e){var t=dt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var o=n.dispatch,r=n.pending,a=t.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do a=e(a,s.action),s=s.next;while(s!==r);St(a,t.memoizedState)||(We=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,o]}function Sf(){}function Mf(e,t){var n=he,o=dt(),r=t(),a=!St(o.memoizedState,r);if(a&&(o.memoizedState=r,We=!0),o=o.queue,Yi(Ef.bind(null,n,o,e),[e]),o.getSnapshot!==t||a||Ce!==null&&Ce.memoizedState.tag&1){if(n.flags|=2048,Ar(9,Tf.bind(null,n,o,r,t),void 0,null),Te===null)throw Error(z(349));Fn&30||Cf(n,t,r)}return r}function Cf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Tf(e,t,n,o){t.value=n,t.getSnapshot=o,Rf(t)&&Af(e)}function Ef(e,t,n){return n(function(){Rf(t)&&Af(e)})}function Rf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!St(e,n)}catch{return!0}}function Af(e){var t=Ut(e,1);t!==null&&bt(t,e,1,-1)}function du(e){var t=Et();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Rr,lastRenderedState:e},t.queue=e,e=e.dispatch=xm.bind(null,he,e),[t.memoizedState,e]}function Ar(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function Bf(){return dt().memoizedState}function ka(e,t,n,o){var r=Et();he.flags|=e,r.memoizedState=Ar(1|t,n,void 0,o===void 0?null:o)}function ss(e,t,n,o){var r=dt();o=o===void 0?null:o;var a=void 0;if(we!==null){var s=we.memoizedState;if(a=s.destroy,o!==null&&Ki(o,s.deps)){r.memoizedState=Ar(t,n,a,o);return}}he.flags|=e,r.memoizedState=Ar(1|t,n,a,o)}function hu(e,t){return ka(8390656,8,e,t)}function Yi(e,t){return ss(2048,8,e,t)}function Pf(e,t){return ss(4,2,e,t)}function jf(e,t){return ss(4,4,e,t)}function zf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Lf(e,t,n){return n=n!=null?n.concat([e]):null,ss(4,4,zf.bind(null,t,e),n)}function Qi(){}function Nf(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&Ki(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function Df(e,t){var n=dt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&Ki(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function _f(e,t,n){return Fn&21?(St(n,t)||(n=I0(),he.lanes|=n,In|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,We=!0),e.memoizedState=n)}function gm(e,t){var n=se;se=n!==0&&4>n?n:4,e(!0);var o=Us.transition;Us.transition={};try{e(!1),t()}finally{se=n,Us.transition=o}}function Ff(){return dt().memoizedState}function vm(e,t,n){var o=dn(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},If(e))Hf(t,n);else if(n=gf(e,t,n,o),n!==null){var r=Oe();bt(n,e,o,r),Of(n,t,o)}}function xm(e,t,n){var o=dn(e),r={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(If(e))Hf(t,r);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,l=a(s,n);if(r.hasEagerState=!0,r.eagerState=l,St(l,s)){var u=t.interleaved;u===null?(r.next=r,Ui(t)):(r.next=u.next,u.next=r),t.interleaved=r;return}}catch{}finally{}n=gf(e,t,r,o),n!==null&&(r=Oe(),bt(n,e,o,r),Of(n,t,o))}}function If(e){var t=e.alternate;return e===he||t!==null&&t===he}function Hf(e,t){ir=Ua=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Of(e,t,n){if(n&4194240){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ri(e,n)}}var qa={readContext:ft,useCallback:Pe,useContext:Pe,useEffect:Pe,useImperativeHandle:Pe,useInsertionEffect:Pe,useLayoutEffect:Pe,useMemo:Pe,useReducer:Pe,useRef:Pe,useState:Pe,useDebugValue:Pe,useDeferredValue:Pe,useTransition:Pe,useMutableSource:Pe,useSyncExternalStore:Pe,useId:Pe,unstable_isNewReconciler:!1},ym={readContext:ft,useCallback:function(e,t){return Et().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:hu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,ka(4194308,4,zf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ka(4194308,4,e,t)},useInsertionEffect:function(e,t){return ka(4,2,e,t)},useMemo:function(e,t){var n=Et();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=Et();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=vm.bind(null,he,e),[o.memoizedState,e]},useRef:function(e){var t=Et();return e={current:e},t.memoizedState=e},useState:du,useDebugValue:Qi,useDeferredValue:function(e){return Et().memoizedState=e},useTransition:function(){var e=du(!1),t=e[0];return e=gm.bind(null,e[1]),Et().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=he,r=Et();if(ue){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),Te===null)throw Error(z(349));Fn&30||Cf(o,t,n)}r.memoizedState=n;var a={value:n,getSnapshot:t};return r.queue=a,hu(Ef.bind(null,o,a,e),[e]),o.flags|=2048,Ar(9,Tf.bind(null,o,a,n,t),void 0,null),n},useId:function(){var e=Et(),t=Te.identifierPrefix;if(ue){var n=_t,o=Dt;n=(o&~(1<<32-wt(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=Er++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=mm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},km={readContext:ft,useCallback:Nf,useContext:ft,useEffect:Yi,useImperativeHandle:Lf,useInsertionEffect:Pf,useLayoutEffect:jf,useMemo:Df,useReducer:qs,useRef:Bf,useState:function(){return qs(Rr)},useDebugValue:Qi,useDeferredValue:function(e){var t=dt();return _f(t,we.memoizedState,e)},useTransition:function(){var e=qs(Rr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Sf,useSyncExternalStore:Mf,useId:Ff,unstable_isNewReconciler:!1},wm={readContext:ft,useCallback:Nf,useContext:ft,useEffect:Yi,useImperativeHandle:Lf,useInsertionEffect:Pf,useLayoutEffect:jf,useMemo:Df,useReducer:$s,useRef:Bf,useState:function(){return $s(Rr)},useDebugValue:Qi,useDeferredValue:function(e){var t=dt();return we===null?t.memoizedState=e:_f(t,we.memoizedState,e)},useTransition:function(){var e=$s(Rr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Sf,useSyncExternalStore:Mf,useId:Ff,unstable_isNewReconciler:!1};function Eo(e,t){try{var n="",o=t;do n+=Xh(o),o=o.return;while(o);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:r,digest:null}}function Vs(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ul(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var bm=typeof WeakMap=="function"?WeakMap:Map;function Uf(e,t,n){n=It(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){Va||(Va=!0,Zl=o),Ul(e,t)},n}function qf(e,t,n){n=It(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;n.payload=function(){return o(r)},n.callback=function(){Ul(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){Ul(e,t),typeof o!="function"&&(fn===null?fn=new Set([this]):fn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function pu(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new bm;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(n)||(r.add(n),e=Dm.bind(null,e,t,n),t.then(e,e))}function mu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function gu(e,t,n,o,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=It(-1,1),t.tag=2,un(n,t,1))),n.lanes|=1),e)}var Sm=$t.ReactCurrentOwner,We=!1;function _e(e,t,n,o){t.child=e===null?wf(t,null,n,o):Co(t,e.child,n,o)}function vu(e,t,n,o,r){n=n.render;var a=t.ref;return yo(t,r),o=Gi(e,t,n,o,a,r),n=Xi(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,qt(e,t,r)):(ue&&n&&Di(t),t.flags|=1,_e(e,t,o,r),t.child)}function xu(e,t,n,o,r){if(e===null){var a=n.type;return typeof a=="function"&&!ac(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,$f(e,t,a,o,r)):(e=Ma(n.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&r)){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:wr,n(s,o)&&e.ref===t.ref)return qt(e,t,r)}return t.flags|=1,e=hn(a,o),e.ref=t.ref,e.return=t,t.child=e}function $f(e,t,n,o,r){if(e!==null){var a=e.memoizedProps;if(wr(a,o)&&e.ref===t.ref)if(We=!1,t.pendingProps=o=a,(e.lanes&r)!==0)e.flags&131072&&(We=!0);else return t.lanes=e.lanes,qt(e,t,r)}return ql(e,t,n,o,r)}function Vf(e,t,n){var o=t.pendingProps,r=o.children,a=e!==null?e.memoizedState:null;if(o.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},le(uo,Qe),Qe|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,le(uo,Qe),Qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=a!==null?a.baseLanes:n,le(uo,Qe),Qe|=o}else a!==null?(o=a.baseLanes|n,t.memoizedState=null):o=n,le(uo,Qe),Qe|=o;return _e(e,t,r,n),t.child}function Wf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ql(e,t,n,o,r){var a=Ge(n)?Dn:Ne.current;return a=So(t,a),yo(t,r),n=Gi(e,t,n,o,a,r),o=Xi(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,qt(e,t,r)):(ue&&o&&Di(t),t.flags|=1,_e(e,t,n,r),t.child)}function yu(e,t,n,o,r){if(Ge(n)){var a=!0;Na(t)}else a=!1;if(yo(t,r),t.stateNode===null)wa(e,t),yf(t,n,o),Ol(t,n,o,r),o=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var u=s.context,f=n.contextType;typeof f=="object"&&f!==null?f=ft(f):(f=Ge(n)?Dn:Ne.current,f=So(t,f));var d=n.getDerivedStateFromProps,p=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==o||u!==f)&&uu(t,s,o,f),Jt=!1;var g=t.memoizedState;s.state=g,Ha(t,o,s,r),u=t.memoizedState,l!==o||g!==u||Ke.current||Jt?(typeof d=="function"&&(Hl(t,n,d,o),u=t.memoizedState),(l=Jt||cu(t,n,l,o,g,u,f))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=u),s.props=o,s.state=u,s.context=f,o=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{s=t.stateNode,vf(e,t),l=t.memoizedProps,f=t.type===t.elementType?l:vt(t.type,l),s.props=f,p=t.pendingProps,g=s.context,u=n.contextType,typeof u=="object"&&u!==null?u=ft(u):(u=Ge(n)?Dn:Ne.current,u=So(t,u));var y=n.getDerivedStateFromProps;(d=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==p||g!==u)&&uu(t,s,o,u),Jt=!1,g=t.memoizedState,s.state=g,Ha(t,o,s,r);var x=t.memoizedState;l!==p||g!==x||Ke.current||Jt?(typeof y=="function"&&(Hl(t,n,y,o),x=t.memoizedState),(f=Jt||cu(t,n,f,o,g,x,u)||!1)?(d||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(o,x,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(o,x,u)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=x),s.props=o,s.state=x,s.context=u,o=f):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),o=!1)}return $l(e,t,n,o,a,r)}function $l(e,t,n,o,r,a){Wf(e,t);var s=(t.flags&128)!==0;if(!o&&!s)return r&&ru(t,n,!1),qt(e,t,a);o=t.stateNode,Sm.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&s?(t.child=Co(t,e.child,null,a),t.child=Co(t,null,l,a)):_e(e,t,l,a),t.memoizedState=o.state,r&&ru(t,n,!0),t.child}function Kf(e){var t=e.stateNode;t.pendingContext?ou(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ou(e,t.context,!1),$i(e,t.containerInfo)}function ku(e,t,n,o,r){return Mo(),Fi(r),t.flags|=256,_e(e,t,n,o),t.child}var Vl={dehydrated:null,treeContext:null,retryLane:0};function Wl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Gf(e,t,n){var o=t.pendingProps,r=de.current,a=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(r&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),le(de,r&1),e===null)return Fl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=o.children,e=o.fallback,a?(o=t.mode,a=t.child,s={mode:"hidden",children:s},!(o&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=cs(s,o,0,null),e=Ln(e,o,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Wl(n),t.memoizedState=Vl,e):Zi(t,s));if(r=e.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return Mm(e,t,s,o,l,r,n);if(a){a=o.fallback,s=t.mode,r=e.child,l=r.sibling;var u={mode:"hidden",children:o.children};return!(s&1)&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=u,t.deletions=null):(o=hn(r,u),o.subtreeFlags=r.subtreeFlags&14680064),l!==null?a=hn(l,a):(a=Ln(a,s,n,null),a.flags|=2),a.return=t,o.return=t,o.sibling=a,t.child=o,o=a,a=t.child,s=e.child.memoizedState,s=s===null?Wl(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=Vl,o}return a=e.child,e=a.sibling,o=hn(a,{mode:"visible",children:o.children}),!(t.mode&1)&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function Zi(e,t){return t=cs({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function sa(e,t,n,o){return o!==null&&Fi(o),Co(t,e.child,null,n),e=Zi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mm(e,t,n,o,r,a,s){if(n)return t.flags&256?(t.flags&=-257,o=Vs(Error(z(422))),sa(e,t,s,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=o.fallback,r=t.mode,o=cs({mode:"visible",children:o.children},r,0,null),a=Ln(a,r,s,null),a.flags|=2,o.return=t,a.return=t,o.sibling=a,t.child=o,t.mode&1&&Co(t,e.child,null,s),t.child.memoizedState=Wl(s),t.memoizedState=Vl,a);if(!(t.mode&1))return sa(e,t,s,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var l=o.dgst;return o=l,a=Error(z(419)),o=Vs(a,o,void 0),sa(e,t,s,o)}if(l=(s&e.childLanes)!==0,We||l){if(o=Te,o!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(o.suspendedLanes|s)?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,Ut(e,r),bt(o,e,r,-1))}return rc(),o=Vs(Error(z(421))),sa(e,t,s,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=_m.bind(null,e),r._reactRetry=t,null):(e=a.treeContext,Ze=cn(r.nextSibling),Je=t,ue=!0,yt=null,e!==null&&(at[st++]=Dt,at[st++]=_t,at[st++]=_n,Dt=e.id,_t=e.overflow,_n=t),t=Zi(t,o.children),t.flags|=4096,t)}function wu(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Il(e.return,t,n)}function Ws(e,t,n,o,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=o,a.tail=n,a.tailMode=r)}function Xf(e,t,n){var o=t.pendingProps,r=o.revealOrder,a=o.tail;if(_e(e,t,o.children,n),o=de.current,o&2)o=o&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wu(e,n,t);else if(e.tag===19)wu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(le(de,o),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Oa(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Ws(t,!1,r,n,a);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Oa(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Ws(t,!0,n,null,a);break;case"together":Ws(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function wa(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),In|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=hn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=hn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Cm(e,t,n){switch(t.tag){case 3:Kf(t),Mo();break;case 5:bf(t);break;case 1:Ge(t.type)&&Na(t);break;case 4:$i(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;le(Fa,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(le(de,de.current&1),t.flags|=128,null):n&t.child.childLanes?Gf(e,t,n):(le(de,de.current&1),e=qt(e,t,n),e!==null?e.sibling:null);le(de,de.current&1);break;case 19:if(o=(n&t.childLanes)!==0,e.flags&128){if(o)return Xf(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),le(de,de.current),o)break;return null;case 22:case 23:return t.lanes=0,Vf(e,t,n)}return qt(e,t,n)}var Yf,Kl,Qf,Zf;Yf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Kl=function(){};Qf=function(e,t,n,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,Pn(Pt.current);var a=null;switch(n){case"input":r=ml(e,r),o=ml(e,o),a=[];break;case"select":r=pe({},r,{value:void 0}),o=pe({},o,{value:void 0}),a=[];break;case"textarea":r=xl(e,r),o=xl(e,o),a=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=za)}kl(n,o);var s;n=null;for(f in r)if(!o.hasOwnProperty(f)&&r.hasOwnProperty(f)&&r[f]!=null)if(f==="style"){var l=r[f];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(pr.hasOwnProperty(f)?a||(a=[]):(a=a||[]).push(f,null));for(f in o){var u=o[f];if(l=r?.[f],o.hasOwnProperty(f)&&u!==l&&(u!=null||l!=null))if(f==="style")if(l){for(s in l)!l.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in u)u.hasOwnProperty(s)&&l[s]!==u[s]&&(n||(n={}),n[s]=u[s])}else n||(a||(a=[]),a.push(f,n)),n=u;else f==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(a=a||[]).push(f,u)):f==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(f,""+u):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(pr.hasOwnProperty(f)?(u!=null&&f==="onScroll"&&ie("scroll",e),a||l===u||(a=[])):(a=a||[]).push(f,u))}n&&(a=a||[]).push("style",n);var f=a;(t.updateQueue=f)&&(t.flags|=4)}};Zf=function(e,t,n,o){n!==o&&(t.flags|=4)};function Ko(e,t){if(!ue)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function je(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function Tm(e,t,n){var o=t.pendingProps;switch(_i(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(t),null;case 1:return Ge(t.type)&&La(),je(t),null;case 3:return o=t.stateNode,To(),ce(Ke),ce(Ne),Wi(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ra(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,yt!==null&&(ti(yt),yt=null))),Kl(e,t),je(t),null;case 5:Vi(t);var r=Pn(Tr.current);if(n=t.type,e!==null&&t.stateNode!=null)Qf(e,t,n,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(z(166));return je(t),null}if(e=Pn(Pt.current),ra(t)){o=t.stateNode,n=t.type;var a=t.memoizedProps;switch(o[Rt]=t,o[Mr]=a,e=(t.mode&1)!==0,n){case"dialog":ie("cancel",o),ie("close",o);break;case"iframe":case"object":case"embed":ie("load",o);break;case"video":case"audio":for(r=0;r<tr.length;r++)ie(tr[r],o);break;case"source":ie("error",o);break;case"img":case"image":case"link":ie("error",o),ie("load",o);break;case"details":ie("toggle",o);break;case"input":Bc(o,a),ie("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!a.multiple},ie("invalid",o);break;case"textarea":jc(o,a),ie("invalid",o)}kl(n,a),r=null;for(var s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="children"?typeof l=="string"?o.textContent!==l&&(a.suppressHydrationWarning!==!0&&oa(o.textContent,l,e),r=["children",l]):typeof l=="number"&&o.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&oa(o.textContent,l,e),r=["children",""+l]):pr.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&ie("scroll",o)}switch(n){case"input":Xr(o),Pc(o,a,!0);break;case"textarea":Xr(o),zc(o);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(o.onclick=za)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=M0(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=s.createElement(n,{is:o.is}):(e=s.createElement(n),n==="select"&&(s=e,o.multiple?s.multiple=!0:o.size&&(s.size=o.size))):e=s.createElementNS(e,n),e[Rt]=t,e[Mr]=o,Yf(e,t,!1,!1),t.stateNode=e;e:{switch(s=wl(n,o),n){case"dialog":ie("cancel",e),ie("close",e),r=o;break;case"iframe":case"object":case"embed":ie("load",e),r=o;break;case"video":case"audio":for(r=0;r<tr.length;r++)ie(tr[r],e);r=o;break;case"source":ie("error",e),r=o;break;case"img":case"image":case"link":ie("error",e),ie("load",e),r=o;break;case"details":ie("toggle",e),r=o;break;case"input":Bc(e,o),r=ml(e,o),ie("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=pe({},o,{value:void 0}),ie("invalid",e);break;case"textarea":jc(e,o),r=xl(e,o),ie("invalid",e);break;default:r=o}kl(n,r),l=r;for(a in l)if(l.hasOwnProperty(a)){var u=l[a];a==="style"?E0(e,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&C0(e,u)):a==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&mr(e,u):typeof u=="number"&&mr(e,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(pr.hasOwnProperty(a)?u!=null&&a==="onScroll"&&ie("scroll",e):u!=null&&bi(e,a,u,s))}switch(n){case"input":Xr(e),Pc(e,o,!1);break;case"textarea":Xr(e),zc(e);break;case"option":o.value!=null&&e.setAttribute("value",""+mn(o.value));break;case"select":e.multiple=!!o.multiple,a=o.value,a!=null?mo(e,!!o.multiple,a,!1):o.defaultValue!=null&&mo(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=za)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return je(t),null;case 6:if(e&&t.stateNode!=null)Zf(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(z(166));if(n=Pn(Tr.current),Pn(Pt.current),ra(t)){if(o=t.stateNode,n=t.memoizedProps,o[Rt]=t,(a=o.nodeValue!==n)&&(e=Je,e!==null))switch(e.tag){case 3:oa(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&oa(o.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[Rt]=t,t.stateNode=o}return je(t),null;case 13:if(ce(de),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ue&&Ze!==null&&t.mode&1&&!(t.flags&128))mf(),Mo(),t.flags|=98560,a=!1;else if(a=ra(t),o!==null&&o.dehydrated!==null){if(e===null){if(!a)throw Error(z(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(z(317));a[Rt]=t}else Mo(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;je(t),a=!1}else yt!==null&&(ti(yt),yt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,t.mode&1&&(e===null||de.current&1?be===0&&(be=3):rc())),t.updateQueue!==null&&(t.flags|=4),je(t),null);case 4:return To(),Kl(e,t),e===null&&br(t.stateNode.containerInfo),je(t),null;case 10:return Oi(t.type._context),je(t),null;case 17:return Ge(t.type)&&La(),je(t),null;case 19:if(ce(de),a=t.memoizedState,a===null)return je(t),null;if(o=(t.flags&128)!==0,s=a.rendering,s===null)if(o)Ko(a,!1);else{if(be!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Oa(e),s!==null){for(t.flags|=128,Ko(a,!1),o=s.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)a=n,e=o,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return le(de,de.current&1|2),t.child}e=e.sibling}a.tail!==null&&xe()>Ro&&(t.flags|=128,o=!0,Ko(a,!1),t.lanes=4194304)}else{if(!o)if(e=Oa(s),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ko(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!ue)return je(t),null}else 2*xe()-a.renderingStartTime>Ro&&n!==1073741824&&(t.flags|=128,o=!0,Ko(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=xe(),t.sibling=null,n=de.current,le(de,o?n&1|2:n&1),t):(je(t),null);case 22:case 23:return oc(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&t.mode&1?Qe&1073741824&&(je(t),t.subtreeFlags&6&&(t.flags|=8192)):je(t),null;case 24:return null;case 25:return null}throw Error(z(156,t.tag))}function Em(e,t){switch(_i(t),t.tag){case 1:return Ge(t.type)&&La(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return To(),ce(Ke),ce(Ne),Wi(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Vi(t),null;case 13:if(ce(de),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Mo()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ce(de),null;case 4:return To(),null;case 10:return Oi(t.type._context),null;case 22:case 23:return oc(),null;case 24:return null;default:return null}}var la=!1,ze=!1,Rm=typeof WeakSet=="function"?WeakSet:Set,O=null;function co(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){me(e,t,o)}else n.current=null}function Gl(e,t,n){try{n()}catch(o){me(e,t,o)}}var bu=!1;function Am(e,t){if(Pl=Ba,e=tf(),Ni(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var r=o.anchorOffset,a=o.focusNode;o=o.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,l=-1,u=-1,f=0,d=0,p=e,g=null;t:for(;;){for(var y;p!==n||r!==0&&p.nodeType!==3||(l=s+r),p!==a||o!==0&&p.nodeType!==3||(u=s+o),p.nodeType===3&&(s+=p.nodeValue.length),(y=p.firstChild)!==null;)g=p,p=y;for(;;){if(p===e)break t;if(g===n&&++f===r&&(l=s),g===a&&++d===o&&(u=s),(y=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=y}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(jl={focusedElem:e,selectionRange:n},Ba=!1,O=t;O!==null;)if(t=O,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,O=e;else for(;O!==null;){t=O;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var M=x.memoizedProps,w=x.memoizedState,v=t.stateNode,c=v.getSnapshotBeforeUpdate(t.elementType===t.type?M:vt(t.type,M),w);v.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(z(163))}}catch(m){me(t,t.return,m)}if(e=t.sibling,e!==null){e.return=t.return,O=e;break}O=t.return}return x=bu,bu=!1,x}function cr(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var a=r.destroy;r.destroy=void 0,a!==void 0&&Gl(t,n,a)}r=r.next}while(r!==o)}}function ls(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function Xl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Jf(e){var t=e.alternate;t!==null&&(e.alternate=null,Jf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Rt],delete t[Mr],delete t[Nl],delete t[fm],delete t[dm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ed(e){return e.tag===5||e.tag===3||e.tag===4}function Su(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ed(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yl(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=za));else if(o!==4&&(e=e.child,e!==null))for(Yl(e,t,n),e=e.sibling;e!==null;)Yl(e,t,n),e=e.sibling}function Ql(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(Ql(e,t,n),e=e.sibling;e!==null;)Ql(e,t,n),e=e.sibling}var Ee=null,xt=!1;function Kt(e,t,n){for(n=n.child;n!==null;)td(e,t,n),n=n.sibling}function td(e,t,n){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(Ja,n)}catch{}switch(n.tag){case 5:ze||co(n,t);case 6:var o=Ee,r=xt;Ee=null,Kt(e,t,n),Ee=o,xt=r,Ee!==null&&(xt?(e=Ee,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ee.removeChild(n.stateNode));break;case 18:Ee!==null&&(xt?(e=Ee,n=n.stateNode,e.nodeType===8?Is(e.parentNode,n):e.nodeType===1&&Is(e,n),yr(e)):Is(Ee,n.stateNode));break;case 4:o=Ee,r=xt,Ee=n.stateNode.containerInfo,xt=!0,Kt(e,t,n),Ee=o,xt=r;break;case 0:case 11:case 14:case 15:if(!ze&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var a=r,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&Gl(n,t,s),r=r.next}while(r!==o)}Kt(e,t,n);break;case 1:if(!ze&&(co(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(l){me(n,t,l)}Kt(e,t,n);break;case 21:Kt(e,t,n);break;case 22:n.mode&1?(ze=(o=ze)||n.memoizedState!==null,Kt(e,t,n),ze=o):Kt(e,t,n);break;default:Kt(e,t,n)}}function Mu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Rm),t.forEach(function(o){var r=Fm.bind(null,e,o);n.has(o)||(n.add(o),o.then(r,r))})}}function gt(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var r=n[o];try{var a=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:Ee=l.stateNode,xt=!1;break e;case 3:Ee=l.stateNode.containerInfo,xt=!0;break e;case 4:Ee=l.stateNode.containerInfo,xt=!0;break e}l=l.return}if(Ee===null)throw Error(z(160));td(a,s,r),Ee=null,xt=!1;var u=r.alternate;u!==null&&(u.return=null),r.return=null}catch(f){me(r,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)nd(t,e),t=t.sibling}function nd(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(gt(t,e),Ct(e),o&4){try{cr(3,e,e.return),ls(3,e)}catch(M){me(e,e.return,M)}try{cr(5,e,e.return)}catch(M){me(e,e.return,M)}}break;case 1:gt(t,e),Ct(e),o&512&&n!==null&&co(n,n.return);break;case 5:if(gt(t,e),Ct(e),o&512&&n!==null&&co(n,n.return),e.flags&32){var r=e.stateNode;try{mr(r,"")}catch(M){me(e,e.return,M)}}if(o&4&&(r=e.stateNode,r!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,l=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&b0(r,a),wl(l,s);var f=wl(l,a);for(s=0;s<u.length;s+=2){var d=u[s],p=u[s+1];d==="style"?E0(r,p):d==="dangerouslySetInnerHTML"?C0(r,p):d==="children"?mr(r,p):bi(r,d,p,f)}switch(l){case"input":gl(r,a);break;case"textarea":S0(r,a);break;case"select":var g=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var y=a.value;y!=null?mo(r,!!a.multiple,y,!1):g!==!!a.multiple&&(a.defaultValue!=null?mo(r,!!a.multiple,a.defaultValue,!0):mo(r,!!a.multiple,a.multiple?[]:"",!1))}r[Mr]=a}catch(M){me(e,e.return,M)}}break;case 6:if(gt(t,e),Ct(e),o&4){if(e.stateNode===null)throw Error(z(162));r=e.stateNode,a=e.memoizedProps;try{r.nodeValue=a}catch(M){me(e,e.return,M)}}break;case 3:if(gt(t,e),Ct(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{yr(t.containerInfo)}catch(M){me(e,e.return,M)}break;case 4:gt(t,e),Ct(e);break;case 13:gt(t,e),Ct(e),r=e.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(tc=xe())),o&4&&Mu(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(ze=(f=ze)||d,gt(t,e),ze=f):gt(t,e),Ct(e),o&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!d&&e.mode&1)for(O=e,d=e.child;d!==null;){for(p=O=d;O!==null;){switch(g=O,y=g.child,g.tag){case 0:case 11:case 14:case 15:cr(4,g,g.return);break;case 1:co(g,g.return);var x=g.stateNode;if(typeof x.componentWillUnmount=="function"){o=g,n=g.return;try{t=o,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(M){me(o,n,M)}}break;case 5:co(g,g.return);break;case 22:if(g.memoizedState!==null){Tu(p);continue}}y!==null?(y.return=g,O=y):Tu(p)}d=d.sibling}e:for(d=null,p=e;;){if(p.tag===5){if(d===null){d=p;try{r=p.stateNode,f?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=p.stateNode,u=p.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=T0("display",s))}catch(M){me(e,e.return,M)}}}else if(p.tag===6){if(d===null)try{p.stateNode.nodeValue=f?"":p.memoizedProps}catch(M){me(e,e.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;d===p&&(d=null),p=p.return}d===p&&(d=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:gt(t,e),Ct(e),o&4&&Mu(e);break;case 21:break;default:gt(t,e),Ct(e)}}function Ct(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ed(n)){var o=n;break e}n=n.return}throw Error(z(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(mr(r,""),o.flags&=-33);var a=Su(e);Ql(e,a,r);break;case 3:case 4:var s=o.stateNode.containerInfo,l=Su(e);Yl(e,l,s);break;default:throw Error(z(161))}}catch(u){me(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bm(e,t,n){O=e,od(e)}function od(e,t,n){for(var o=(e.mode&1)!==0;O!==null;){var r=O,a=r.child;if(r.tag===22&&o){var s=r.memoizedState!==null||la;if(!s){var l=r.alternate,u=l!==null&&l.memoizedState!==null||ze;l=la;var f=ze;if(la=s,(ze=u)&&!f)for(O=r;O!==null;)s=O,u=s.child,s.tag===22&&s.memoizedState!==null?Eu(r):u!==null?(u.return=s,O=u):Eu(r);for(;a!==null;)O=a,od(a),a=a.sibling;O=r,la=l,ze=f}Cu(e)}else r.subtreeFlags&8772&&a!==null?(a.return=r,O=a):Cu(e)}}function Cu(e){for(;O!==null;){var t=O;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ze||ls(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!ze)if(n===null)o.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:vt(t.type,n.memoizedProps);o.componentDidUpdate(r,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&iu(t,a,o);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}iu(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var d=f.memoizedState;if(d!==null){var p=d.dehydrated;p!==null&&yr(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(z(163))}ze||t.flags&512&&Xl(t)}catch(g){me(t,t.return,g)}}if(t===e){O=null;break}if(n=t.sibling,n!==null){n.return=t.return,O=n;break}O=t.return}}function Tu(e){for(;O!==null;){var t=O;if(t===e){O=null;break}var n=t.sibling;if(n!==null){n.return=t.return,O=n;break}O=t.return}}function Eu(e){for(;O!==null;){var t=O;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ls(4,t)}catch(u){me(t,n,u)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(u){me(t,r,u)}}var a=t.return;try{Xl(t)}catch(u){me(t,a,u)}break;case 5:var s=t.return;try{Xl(t)}catch(u){me(t,s,u)}}}catch(u){me(t,t.return,u)}if(t===e){O=null;break}var l=t.sibling;if(l!==null){l.return=t.return,O=l;break}O=t.return}}var Pm=Math.ceil,$a=$t.ReactCurrentDispatcher,Ji=$t.ReactCurrentOwner,ut=$t.ReactCurrentBatchConfig,re=0,Te=null,ke=null,Re=0,Qe=0,uo=kn(0),be=0,Br=null,In=0,is=0,ec=0,ur=null,Ve=null,tc=0,Ro=1/0,Lt=null,Va=!1,Zl=null,fn=null,ia=!1,rn=null,Wa=0,fr=0,Jl=null,ba=-1,Sa=0;function Oe(){return re&6?xe():ba!==-1?ba:ba=xe()}function dn(e){return e.mode&1?re&2&&Re!==0?Re&-Re:pm.transition!==null?(Sa===0&&(Sa=I0()),Sa):(e=se,e!==0||(e=window.event,e=e===void 0?16:W0(e.type)),e):1}function bt(e,t,n,o){if(50<fr)throw fr=0,Jl=null,Error(z(185));_r(e,n,o),(!(re&2)||e!==Te)&&(e===Te&&(!(re&2)&&(is|=n),be===4&&nn(e,Re)),Xe(e,o),n===1&&re===0&&!(t.mode&1)&&(Ro=xe()+500,rs&&wn()))}function Xe(e,t){var n=e.callbackNode;pp(e,t);var o=Aa(e,e===Te?Re:0);if(o===0)n!==null&&Dc(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&Dc(n),t===1)e.tag===0?hm(Ru.bind(null,e)):df(Ru.bind(null,e)),cm(function(){!(re&6)&&wn()}),n=null;else{switch(H0(o)){case 1:n=Ei;break;case 4:n=_0;break;case 16:n=Ra;break;case 536870912:n=F0;break;default:n=Ra}n=fd(n,rd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function rd(e,t){if(ba=-1,Sa=0,re&6)throw Error(z(327));var n=e.callbackNode;if(ko()&&e.callbackNode!==n)return null;var o=Aa(e,e===Te?Re:0);if(o===0)return null;if(o&30||o&e.expiredLanes||t)t=Ka(e,o);else{t=o;var r=re;re|=2;var a=sd();(Te!==e||Re!==t)&&(Lt=null,Ro=xe()+500,zn(e,t));do try{Lm();break}catch(l){ad(e,l)}while(!0);Hi(),$a.current=a,re=r,ke!==null?t=0:(Te=null,Re=0,t=be)}if(t!==0){if(t===2&&(r=Tl(e),r!==0&&(o=r,t=ei(e,r))),t===1)throw n=Br,zn(e,0),nn(e,o),Xe(e,xe()),n;if(t===6)nn(e,o);else{if(r=e.current.alternate,!(o&30)&&!jm(r)&&(t=Ka(e,o),t===2&&(a=Tl(e),a!==0&&(o=a,t=ei(e,a))),t===1))throw n=Br,zn(e,0),nn(e,o),Xe(e,xe()),n;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(z(345));case 2:Rn(e,Ve,Lt);break;case 3:if(nn(e,o),(o&130023424)===o&&(t=tc+500-xe(),10<t)){if(Aa(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){Oe(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Ll(Rn.bind(null,e,Ve,Lt),t);break}Rn(e,Ve,Lt);break;case 4:if(nn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var s=31-wt(o);a=1<<s,s=t[s],s>r&&(r=s),o&=~a}if(o=r,o=xe()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*Pm(o/1960))-o,10<o){e.timeoutHandle=Ll(Rn.bind(null,e,Ve,Lt),o);break}Rn(e,Ve,Lt);break;case 5:Rn(e,Ve,Lt);break;default:throw Error(z(329))}}}return Xe(e,xe()),e.callbackNode===n?rd.bind(null,e):null}function ei(e,t){var n=ur;return e.current.memoizedState.isDehydrated&&(zn(e,t).flags|=256),e=Ka(e,t),e!==2&&(t=Ve,Ve=n,t!==null&&ti(t)),e}function ti(e){Ve===null?Ve=e:Ve.push.apply(Ve,e)}function jm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var r=n[o],a=r.getSnapshot;r=r.value;try{if(!St(a(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function nn(e,t){for(t&=~ec,t&=~is,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-wt(t),o=1<<n;e[n]=-1,t&=~o}}function Ru(e){if(re&6)throw Error(z(327));ko();var t=Aa(e,0);if(!(t&1))return Xe(e,xe()),null;var n=Ka(e,t);if(e.tag!==0&&n===2){var o=Tl(e);o!==0&&(t=o,n=ei(e,o))}if(n===1)throw n=Br,zn(e,0),nn(e,t),Xe(e,xe()),n;if(n===6)throw Error(z(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Rn(e,Ve,Lt),Xe(e,xe()),null}function nc(e,t){var n=re;re|=1;try{return e(t)}finally{re=n,re===0&&(Ro=xe()+500,rs&&wn())}}function Hn(e){rn!==null&&rn.tag===0&&!(re&6)&&ko();var t=re;re|=1;var n=ut.transition,o=se;try{if(ut.transition=null,se=1,e)return e()}finally{se=o,ut.transition=n,re=t,!(re&6)&&wn()}}function oc(){Qe=uo.current,ce(uo)}function zn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,im(n)),ke!==null)for(n=ke.return;n!==null;){var o=n;switch(_i(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&La();break;case 3:To(),ce(Ke),ce(Ne),Wi();break;case 5:Vi(o);break;case 4:To();break;case 13:ce(de);break;case 19:ce(de);break;case 10:Oi(o.type._context);break;case 22:case 23:oc()}n=n.return}if(Te=e,ke=e=hn(e.current,null),Re=Qe=t,be=0,Br=null,ec=is=In=0,Ve=ur=null,Bn!==null){for(t=0;t<Bn.length;t++)if(n=Bn[t],o=n.interleaved,o!==null){n.interleaved=null;var r=o.next,a=n.pending;if(a!==null){var s=a.next;a.next=r,o.next=s}n.pending=o}Bn=null}return e}function ad(e,t){do{var n=ke;try{if(Hi(),ya.current=qa,Ua){for(var o=he.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}Ua=!1}if(Fn=0,Ce=we=he=null,ir=!1,Er=0,Ji.current=null,n===null||n.return===null){be=1,Br=t,ke=null;break}e:{var a=e,s=n.return,l=n,u=t;if(t=Re,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var f=u,d=l,p=d.tag;if(!(d.mode&1)&&(p===0||p===11||p===15)){var g=d.alternate;g?(d.updateQueue=g.updateQueue,d.memoizedState=g.memoizedState,d.lanes=g.lanes):(d.updateQueue=null,d.memoizedState=null)}var y=mu(s);if(y!==null){y.flags&=-257,gu(y,s,l,a,t),y.mode&1&&pu(a,f,t),t=y,u=f;var x=t.updateQueue;if(x===null){var M=new Set;M.add(u),t.updateQueue=M}else x.add(u);break e}else{if(!(t&1)){pu(a,f,t),rc();break e}u=Error(z(426))}}else if(ue&&l.mode&1){var w=mu(s);if(w!==null){!(w.flags&65536)&&(w.flags|=256),gu(w,s,l,a,t),Fi(Eo(u,l));break e}}a=u=Eo(u,l),be!==4&&(be=2),ur===null?ur=[a]:ur.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var v=Uf(a,u,t);lu(a,v);break e;case 1:l=u;var c=a.type,h=a.stateNode;if(!(a.flags&128)&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(fn===null||!fn.has(h)))){a.flags|=65536,t&=-t,a.lanes|=t;var m=qf(a,l,t);lu(a,m);break e}}a=a.return}while(a!==null)}id(n)}catch(k){t=k,ke===n&&n!==null&&(ke=n=n.return);continue}break}while(!0)}function sd(){var e=$a.current;return $a.current=qa,e===null?qa:e}function rc(){(be===0||be===3||be===2)&&(be=4),Te===null||!(In&268435455)&&!(is&268435455)||nn(Te,Re)}function Ka(e,t){var n=re;re|=2;var o=sd();(Te!==e||Re!==t)&&(Lt=null,zn(e,t));do try{zm();break}catch(r){ad(e,r)}while(!0);if(Hi(),re=n,$a.current=o,ke!==null)throw Error(z(261));return Te=null,Re=0,be}function zm(){for(;ke!==null;)ld(ke)}function Lm(){for(;ke!==null&&!ap();)ld(ke)}function ld(e){var t=ud(e.alternate,e,Qe);e.memoizedProps=e.pendingProps,t===null?id(e):ke=t,Ji.current=null}function id(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Em(n,t),n!==null){n.flags&=32767,ke=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{be=6,ke=null;return}}else if(n=Tm(n,t,Qe),n!==null){ke=n;return}if(t=t.sibling,t!==null){ke=t;return}ke=t=e}while(t!==null);be===0&&(be=5)}function Rn(e,t,n){var o=se,r=ut.transition;try{ut.transition=null,se=1,Nm(e,t,n,o)}finally{ut.transition=r,se=o}return null}function Nm(e,t,n,o){do ko();while(rn!==null);if(re&6)throw Error(z(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(z(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(mp(e,a),e===Te&&(ke=Te=null,Re=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ia||(ia=!0,fd(Ra,function(){return ko(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=ut.transition,ut.transition=null;var s=se;se=1;var l=re;re|=4,Ji.current=null,Am(e,n),nd(n,e),tm(jl),Ba=!!Pl,jl=Pl=null,e.current=n,Bm(n),sp(),re=l,se=s,ut.transition=a}else e.current=n;if(ia&&(ia=!1,rn=e,Wa=r),a=e.pendingLanes,a===0&&(fn=null),cp(n.stateNode),Xe(e,xe()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],o(r.value,{componentStack:r.stack,digest:r.digest});if(Va)throw Va=!1,e=Zl,Zl=null,e;return Wa&1&&e.tag!==0&&ko(),a=e.pendingLanes,a&1?e===Jl?fr++:(fr=0,Jl=e):fr=0,wn(),null}function ko(){if(rn!==null){var e=H0(Wa),t=ut.transition,n=se;try{if(ut.transition=null,se=16>e?16:e,rn===null)var o=!1;else{if(e=rn,rn=null,Wa=0,re&6)throw Error(z(331));var r=re;for(re|=4,O=e.current;O!==null;){var a=O,s=a.child;if(O.flags&16){var l=a.deletions;if(l!==null){for(var u=0;u<l.length;u++){var f=l[u];for(O=f;O!==null;){var d=O;switch(d.tag){case 0:case 11:case 15:cr(8,d,a)}var p=d.child;if(p!==null)p.return=d,O=p;else for(;O!==null;){d=O;var g=d.sibling,y=d.return;if(Jf(d),d===f){O=null;break}if(g!==null){g.return=y,O=g;break}O=y}}}var x=a.alternate;if(x!==null){var M=x.child;if(M!==null){x.child=null;do{var w=M.sibling;M.sibling=null,M=w}while(M!==null)}}O=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,O=s;else e:for(;O!==null;){if(a=O,a.flags&2048)switch(a.tag){case 0:case 11:case 15:cr(9,a,a.return)}var v=a.sibling;if(v!==null){v.return=a.return,O=v;break e}O=a.return}}var c=e.current;for(O=c;O!==null;){s=O;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,O=h;else e:for(s=c;O!==null;){if(l=O,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ls(9,l)}}catch(k){me(l,l.return,k)}if(l===s){O=null;break e}var m=l.sibling;if(m!==null){m.return=l.return,O=m;break e}O=l.return}}if(re=r,wn(),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(Ja,e)}catch{}o=!0}return o}finally{se=n,ut.transition=t}}return!1}function Au(e,t,n){t=Eo(n,t),t=Uf(e,t,1),e=un(e,t,1),t=Oe(),e!==null&&(_r(e,1,t),Xe(e,t))}function me(e,t,n){if(e.tag===3)Au(e,e,n);else for(;t!==null;){if(t.tag===3){Au(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(fn===null||!fn.has(o))){e=Eo(n,e),e=qf(t,e,1),t=un(t,e,1),e=Oe(),t!==null&&(_r(t,1,e),Xe(t,e));break}}t=t.return}}function Dm(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Oe(),e.pingedLanes|=e.suspendedLanes&n,Te===e&&(Re&n)===n&&(be===4||be===3&&(Re&130023424)===Re&&500>xe()-tc?zn(e,0):ec|=n),Xe(e,t)}function cd(e,t){t===0&&(e.mode&1?(t=Zr,Zr<<=1,!(Zr&130023424)&&(Zr=4194304)):t=1);var n=Oe();e=Ut(e,t),e!==null&&(_r(e,t,n),Xe(e,n))}function _m(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cd(e,n)}function Fm(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(z(314))}o!==null&&o.delete(t),cd(e,n)}var ud;ud=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ke.current)We=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return We=!1,Cm(e,t,n);We=!!(e.flags&131072)}else We=!1,ue&&t.flags&1048576&&hf(t,_a,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;wa(e,t),e=t.pendingProps;var r=So(t,Ne.current);yo(t,n),r=Gi(null,t,o,e,r,n);var a=Xi();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ge(o)?(a=!0,Na(t)):a=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,qi(t),r.updater=as,t.stateNode=r,r._reactInternals=t,Ol(t,o,e,n),t=$l(null,t,o,!0,a,n)):(t.tag=0,ue&&a&&Di(t),_e(null,t,r,n),t=t.child),t;case 16:o=t.elementType;e:{switch(wa(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=Hm(o),e=vt(o,e),r){case 0:t=ql(null,t,o,e,n);break e;case 1:t=yu(null,t,o,e,n);break e;case 11:t=vu(null,t,o,e,n);break e;case 14:t=xu(null,t,o,vt(o.type,e),n);break e}throw Error(z(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),ql(e,t,o,r,n);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),yu(e,t,o,r,n);case 3:e:{if(Kf(t),e===null)throw Error(z(387));o=t.pendingProps,a=t.memoizedState,r=a.element,vf(e,t),Ha(t,o,null,n);var s=t.memoizedState;if(o=s.element,a.isDehydrated)if(a={element:o,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){r=Eo(Error(z(423)),t),t=ku(e,t,o,n,r);break e}else if(o!==r){r=Eo(Error(z(424)),t),t=ku(e,t,o,n,r);break e}else for(Ze=cn(t.stateNode.containerInfo.firstChild),Je=t,ue=!0,yt=null,n=wf(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Mo(),o===r){t=qt(e,t,n);break e}_e(e,t,o,n)}t=t.child}return t;case 5:return bf(t),e===null&&Fl(t),o=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,s=r.children,zl(o,r)?s=null:a!==null&&zl(o,a)&&(t.flags|=32),Wf(e,t),_e(e,t,s,n),t.child;case 6:return e===null&&Fl(t),null;case 13:return Gf(e,t,n);case 4:return $i(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Co(t,null,o,n):_e(e,t,o,n),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),vu(e,t,o,r,n);case 7:return _e(e,t,t.pendingProps,n),t.child;case 8:return _e(e,t,t.pendingProps.children,n),t.child;case 12:return _e(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,a=t.memoizedProps,s=r.value,le(Fa,o._currentValue),o._currentValue=s,a!==null)if(St(a.value,s)){if(a.children===r.children&&!Ke.current){t=qt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){s=a.child;for(var u=l.firstContext;u!==null;){if(u.context===o){if(a.tag===1){u=It(-1,n&-n),u.tag=2;var f=a.updateQueue;if(f!==null){f=f.shared;var d=f.pending;d===null?u.next=u:(u.next=d.next,d.next=u),f.pending=u}}a.lanes|=n,u=a.alternate,u!==null&&(u.lanes|=n),Il(a.return,n,t),l.lanes|=n;break}u=u.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(z(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Il(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}_e(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,yo(t,n),r=ft(r),o=o(r),t.flags|=1,_e(e,t,o,n),t.child;case 14:return o=t.type,r=vt(o,t.pendingProps),r=vt(o.type,r),xu(e,t,o,r,n);case 15:return $f(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:vt(o,r),wa(e,t),t.tag=1,Ge(o)?(e=!0,Na(t)):e=!1,yo(t,n),yf(t,o,r),Ol(t,o,r,n),$l(null,t,o,!0,e,n);case 19:return Xf(e,t,n);case 22:return Vf(e,t,n)}throw Error(z(156,t.tag))};function fd(e,t){return D0(e,t)}function Im(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,n,o){return new Im(e,t,n,o)}function ac(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hm(e){if(typeof e=="function")return ac(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Mi)return 11;if(e===Ci)return 14}return 2}function hn(e,t){var n=e.alternate;return n===null?(n=lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ma(e,t,n,o,r,a){var s=2;if(o=e,typeof e=="function")ac(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case eo:return Ln(n.children,r,a,t);case Si:s=8,r|=8;break;case fl:return e=lt(12,n,t,r|2),e.elementType=fl,e.lanes=a,e;case dl:return e=lt(13,n,t,r),e.elementType=dl,e.lanes=a,e;case hl:return e=lt(19,n,t,r),e.elementType=hl,e.lanes=a,e;case y0:return cs(n,r,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case v0:s=10;break e;case x0:s=9;break e;case Mi:s=11;break e;case Ci:s=14;break e;case Zt:s=16,o=null;break e}throw Error(z(130,e==null?e:typeof e,""))}return t=lt(s,n,t,r),t.elementType=e,t.type=o,t.lanes=a,t}function Ln(e,t,n,o){return e=lt(7,e,o,t),e.lanes=n,e}function cs(e,t,n,o){return e=lt(22,e,o,t),e.elementType=y0,e.lanes=n,e.stateNode={isHidden:!1},e}function Ks(e,t,n){return e=lt(6,e,null,t),e.lanes=n,e}function Gs(e,t,n){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Om(e,t,n,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Rs(0),this.expirationTimes=Rs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rs(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function sc(e,t,n,o,r,a,s,l,u){return e=new Om(e,t,n,l,u),t===1?(t=1,a===!0&&(t|=8)):t=0,a=lt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},qi(a),e}function Um(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jn,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function dd(e){if(!e)return gn;e=e._reactInternals;e:{if(qn(e)!==e||e.tag!==1)throw Error(z(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ge(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(z(171))}if(e.tag===1){var n=e.type;if(Ge(n))return ff(e,n,t)}return t}function hd(e,t,n,o,r,a,s,l,u){return e=sc(n,o,!0,e,r,a,s,l,u),e.context=dd(null),n=e.current,o=Oe(),r=dn(n),a=It(o,r),a.callback=t??null,un(n,a,r),e.current.lanes=r,_r(e,r,o),Xe(e,o),e}function us(e,t,n,o){var r=t.current,a=Oe(),s=dn(r);return n=dd(n),t.context===null?t.context=n:t.pendingContext=n,t=It(a,s),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=un(r,t,s),e!==null&&(bt(e,r,s,a),xa(e,r,s)),s}function Ga(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Bu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function lc(e,t){Bu(e,t),(e=e.alternate)&&Bu(e,t)}function qm(){return null}var pd=typeof reportError=="function"?reportError:function(e){console.error(e)};function ic(e){this._internalRoot=e}fs.prototype.render=ic.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));us(e,t,null,null)};fs.prototype.unmount=ic.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Hn(function(){us(null,e,null,null)}),t[Ot]=null}};function fs(e){this._internalRoot=e}fs.prototype.unstable_scheduleHydration=function(e){if(e){var t=q0();e={blockedOn:null,target:e,priority:t};for(var n=0;n<tn.length&&t!==0&&t<tn[n].priority;n++);tn.splice(n,0,e),n===0&&V0(e)}};function cc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ds(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Pu(){}function $m(e,t,n,o,r){if(r){if(typeof o=="function"){var a=o;o=function(){var f=Ga(s);a.call(f)}}var s=hd(t,o,e,0,null,!1,!1,"",Pu);return e._reactRootContainer=s,e[Ot]=s.current,br(e.nodeType===8?e.parentNode:e),Hn(),s}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var l=o;o=function(){var f=Ga(u);l.call(f)}}var u=sc(e,0,!1,null,null,!1,!1,"",Pu);return e._reactRootContainer=u,e[Ot]=u.current,br(e.nodeType===8?e.parentNode:e),Hn(function(){us(t,u,n,o)}),u}function hs(e,t,n,o,r){var a=n._reactRootContainer;if(a){var s=a;if(typeof r=="function"){var l=r;r=function(){var u=Ga(s);l.call(u)}}us(t,s,e,r)}else s=$m(n,t,e,r,o);return Ga(s)}O0=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=er(t.pendingLanes);n!==0&&(Ri(t,n|1),Xe(t,xe()),!(re&6)&&(Ro=xe()+500,wn()))}break;case 13:Hn(function(){var o=Ut(e,1);if(o!==null){var r=Oe();bt(o,e,1,r)}}),lc(e,1)}};Ai=function(e){if(e.tag===13){var t=Ut(e,134217728);if(t!==null){var n=Oe();bt(t,e,134217728,n)}lc(e,134217728)}};U0=function(e){if(e.tag===13){var t=dn(e),n=Ut(e,t);if(n!==null){var o=Oe();bt(n,e,t,o)}lc(e,t)}};q0=function(){return se};$0=function(e,t){var n=se;try{return se=e,t()}finally{se=n}};Sl=function(e,t,n){switch(t){case"input":if(gl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var r=os(o);if(!r)throw Error(z(90));w0(o),gl(o,r)}}}break;case"textarea":S0(e,n);break;case"select":t=n.value,t!=null&&mo(e,!!n.multiple,t,!1)}};B0=nc;P0=Hn;var Vm={usingClientEntryPoint:!1,Events:[Ir,ro,os,R0,A0,nc]},Go={findFiberByHostInstance:An,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},Wm={bundleType:Go.bundleType,version:Go.version,rendererPackageName:Go.rendererPackageName,rendererConfig:Go.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:$t.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=L0(e),e===null?null:e.stateNode},findFiberByHostInstance:Go.findFiberByHostInstance||qm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ca=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ca.isDisabled&&ca.supportsFiber)try{Ja=ca.inject(Wm),Bt=ca}catch{}}tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vm;tt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!cc(t))throw Error(z(200));return Um(e,t,null,n)};tt.createRoot=function(e,t){if(!cc(e))throw Error(z(299));var n=!1,o="",r=pd;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=sc(e,1,!1,null,null,n,!1,o,r),e[Ot]=t.current,br(e.nodeType===8?e.parentNode:e),new ic(t)};tt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=L0(t),e=e===null?null:e.stateNode,e};tt.flushSync=function(e){return Hn(e)};tt.hydrate=function(e,t,n){if(!ds(t))throw Error(z(200));return hs(null,e,t,!0,n)};tt.hydrateRoot=function(e,t,n){if(!cc(e))throw Error(z(405));var o=n!=null&&n.hydratedSources||null,r=!1,a="",s=pd;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=hd(t,null,e,1,n??null,r,!1,a,s),e[Ot]=t.current,br(e),o)for(e=0;e<o.length;e++)n=o[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new fs(t)};tt.render=function(e,t,n){if(!ds(t))throw Error(z(200));return hs(null,e,t,!1,n)};tt.unmountComponentAtNode=function(e){if(!ds(e))throw Error(z(40));return e._reactRootContainer?(Hn(function(){hs(null,null,e,!1,function(){e._reactRootContainer=null,e[Ot]=null})}),!0):!1};tt.unstable_batchedUpdates=nc;tt.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!ds(n))throw Error(z(200));if(e==null||e._reactInternals===void 0)throw Error(z(38));return hs(e,t,n,!1,o)};tt.version="18.2.0-next-9e3b772b8-20220608";function md(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(md)}catch(e){console.error(e)}}md(),d0.exports=tt;var Km=d0.exports,gd,ju=Km;gd=ju.createRoot,ju.hydrateRoot;function Gm(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1-r)/2/s,b1:(1-r)/s,b2:(1-r)/2/s,a1:-2*r/s,a2:(1-a)/s}}function Xm(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1+r)/2/s,b1:-(1+r)/s,b2:(1+r)/2/s,a1:-2*r/s,a2:(1-a)/s}}const vd=[.5411961,1.306563];function Gn(e,t){return vd.map(n=>Gm(e,t,n))}function Xo(e,t){return vd.map(n=>Xm(e,t,n))}class Ym{n;cos;sin;rev;constructor(t){if(t&t-1)throw new Error("FFT size must be a power of two");this.n=t,this.cos=new Float64Array(t/2),this.sin=new Float64Array(t/2);for(let o=0;o<t/2;o++)this.cos[o]=Math.cos(2*Math.PI*o/t),this.sin[o]=Math.sin(2*Math.PI*o/t);this.rev=new Uint32Array(t);const n=Math.log2(t);for(let o=0;o<t;o++){let r=0;for(let a=0;a<n;a++)r|=(o>>a&1)<<n-1-a;this.rev[o]=r}}transform(t,n){const o=this.n,r=this.rev;for(let a=0;a<o;a++){const s=r[a];if(s>a){let l=t[a];t[a]=t[s],t[s]=l,l=n[a],n[a]=n[s],n[s]=l}}for(let a=2;a<=o;a<<=1){const s=a>>1,l=o/a;for(let u=0;u<o;u+=a)for(let f=0,d=0;f<s;f++,d+=l){const p=u+f+s,g=this.cos[d],y=this.sin[d],x=t[p]*g+n[p]*y,M=-t[p]*y+n[p]*g;t[p]=t[u+f]-x,n[p]=n[u+f]-M,t[u+f]+=x,n[u+f]+=M}}}}function Qm(e){const t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=.5-.5*Math.cos(2*Math.PI*n/(e-1));return t}function On(e,t){if(e.length===0)return 0;const n=Float64Array.from(e).sort(),o=Math.min(n.length-1,Math.max(0,Math.round(t*(n.length-1))));return n[o]}function ni(e,t){if(t<=.01)return Float32Array.from(e);const n=Math.ceil(t*3),o=new Float64Array(n*2+1);let r=0;for(let l=-n;l<=n;l++){const u=Math.exp(-.5*l*l/(t*t));o[l+n]=u,r+=u}for(let l=0;l<o.length;l++)o[l]/=r;const a=new Float32Array(e.length),s=e.length;for(let l=0;l<s;l++){let u=0,f=0;for(let d=-n;d<=n;d++){const p=l+d;if(p<0||p>=s)continue;const g=o[d+n];u+=e[p]*g,f+=g}a[l]=u/f}return a}function zu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Ft(e,t=0,n=1){return e<t?t:e>n?n:e}function Xs(e,t){let n=0,o=e.length-1,r=-1;for(;n<=o;){const a=n+o>>1;e[a]<=t?(r=a,n=a+1):o=a-1}return r}const xd=200,ps={sensitivity:.5,bpmOverride:null,beatOffsetMs:0,minBpm:60,maxBpm:320};class Sn{stages;z1;z2;constructor(t){this.stages=t,this.z1=new Float64Array(t.length),this.z2=new Float64Array(t.length)}process(t,n){let o=t;for(let r=0;r<this.stages.length;r++){const{b0:a,b1:s,b2:l,a1:u,a2:f}=this.stages[r];let d=this.z1[r],p=this.z2[r];for(let g=0;g<o.length;g++){const y=o[g],x=a*y+d;d=s*y-u*x+p,p=l*y-f*x,n[g]=x}this.z1[r]=d,this.z2[r]=p,o=n}}}class Mn{constructor(t,n){this.samplesPerFrame=n,this.sums=new Float64Array(t),this.counts=new Float64Array(t)}sums;counts;add(t,n){const o=this.samplesPerFrame,r=this.sums.length;for(let a=0;a<t.length;a++){const s=Math.floor((n+a)/o);if(s>=r)break;const l=t[a];this.sums[s]+=l*l,this.counts[s]+=1}}toDb(){const t=this.sums.length,n=new Float32Array(t);for(let o=0;o<t;o++){let r=this.sums[o],a=this.counts[o];o>0&&(r+=this.sums[o-1],a+=this.counts[o-1]),o<t-1&&(r+=this.sums[o+1],a+=this.counts[o+1]),n[o]=10*Math.log10(a>0?r/a+1e-12:1e-12)}return n}}function Xn(e,t,n=36){const o=[];for(let u=0;u<e.length;u++)t[u]&&o.push(e[u]);const r=On(o,.99),a=Math.max(On(o,.05),r-n),s=Math.max(.001,r-a),l=new Float32Array(e.length);for(let u=0;u<e.length;u++)l[u]=Ft((e[u]-a)/s);return l}function yd(e,t,n){const o=t,r=Math.max(1,Math.round(o/xd)),a=o/r,s=Math.max(1,Math.ceil(e.length/r)),l=o>=32e3?8:4,u=o/l,f=new Sn(Gn(o,o/(2*l)*.8)),d=new Sn([...Xo(o,1e3),...Gn(o,4e3)]),p=new Sn(Xo(o,4e3)),g=new Sn([...Xo(u,30),...Gn(u,150)]),y=new Sn(Gn(u,60)),x=new Sn([...Xo(u,60),...Gn(u,250)]),M=new Sn([...Xo(u,250),...Gn(u,Math.min(1e3,u*.45))]),w=new Mn(s,r),v=new Mn(s,r),c=new Mn(s,r),h=r/l,m=new Mn(s,h),k=new Mn(s,h),b=new Mn(s,h),C=new Mn(s,h),S=e.length/o,A=Math.round(Math.min(8e3,Math.max(1200,S*12))),T=new Float32Array(A),N=65536,P=new Float32Array(N),D=new Float32Array(N/l),$=new Float32Array(N/l);let X=0;for(let H=0;H<e.length;H+=N){const ne=Math.min(N,e.length-H),De=e.subarray(H,H+ne);w.add(De,H);for(let rt=0;rt<ne;rt++){const Vn=Math.min(A-1,Math.floor((H+rt)/e.length*A)),Be=Math.abs(De[rt]);Be>T[Vn]&&(T[Vn]=Be)}const ht=P.subarray(0,ne);d.process(De,ht),v.add(ht,H),p.process(De,ht),c.add(ht,H),f.process(De,ht);let pt=0;for(let rt=0;rt<ne;rt++)(H+rt)%l===0&&(D[pt++]=ht[rt]);const fe=D.subarray(0,pt),ot=$.subarray(0,pt);g.process(fe,ot),m.add(ot,X),y.process(fe,ot),k.add(ot,X),x.process(fe,ot),b.add(ot,X),M.process(fe,ot),C.add(ot,X),X+=pt,n&&H/N%16===0&&n(H/e.length)}const K=w.toDb(),F=m.toDb(),B=new Uint8Array(s),_=On(K,.99);let U=0;for(let H=0;H<s;H++)B[H]=K[H]>Math.max(-70,_-50)?1:0,U+=B[H];U===0&&B.fill(1);const E=[];for(let H=0;H<s;H++)B[H]&&E.push(K[H]);const j=On(E,.95),L={sampleRate:o,duration:S,frameRate:a,frames:s,kickDb:F,fullDb:K,sub:Xn(k.toDb(),B),bass:Xn(b.toDb(),B),lowMid:Xn(C.toDb(),B),mid:Xn(v.toDb(),B),high:Xn(c.toDb(),B),energy:Xn(K,B,30),refDb:j,overview:{buckets:A,amp:T,low:new Float32Array(A),mid:new Float32Array(A),high:new Float32Array(A)}},W=L.overview;let Y=1e-6;for(let H=0;H<A;H++)Y=Math.max(Y,T[H]);for(let H=0;H<A;H++)T[H]=T[H]/Y;for(let H=0;H<s;H++){const ne=Math.min(A-1,Math.floor(H/s*A));W.low[ne]=Math.max(W.low[ne],L.bass[H]),W.mid[ne]=Math.max(W.mid[ne],L.lowMid[H]*.5+L.mid[H]*.5),W.high[ne]=Math.max(W.high[ne],L.high[H])}return n?.(1),L}function kd(e,t){const n=e.frameRate,o=e.frames,r=e.kickDb,a=Ft(t),s=new Float32Array(o);for(let S=2;S<o;S++)s[S]=Math.max(0,r[S]-r[S-2]);const l=new Float32Array(o);for(let S=1;S<o-1;S++)l[S]=.25*s[S-1]+.5*s[S]+.25*s[S+1];const u=Math.max(1,Math.round(n)),f=new Float64Array(o+1),d=new Float64Array(o+1);for(let S=0;S<o;S++)f[S+1]=f[S]+l[S],d[S+1]=d[S]+l[S]*l[S];const p=[];for(let S=0;S<o;S++)e.fullDb[S]>e.refDb-40&&p.push(r[S]);const g=On(p,.95),y=2.2-1.6*a,x=10+20*a,M=4-2.5*a,w=Math.max(1,Math.round(.03*n)),v=Math.max(1,Math.round(.03*n)),c=.07*n,h=[];for(let S=2;S<o;S++){const A=l[S];if(A<M)continue;const T=Math.max(0,S-u),N=Math.min(o,S+u+1),P=N-T,D=(f[N]-f[T])/P,$=Math.max(0,(d[N]-d[T])/P-D*D);if(A<D+y*Math.sqrt($))continue;let X=!0;for(let F=Math.max(0,S-w);F<=Math.min(o-1,S+w);F++)if(F<S?l[F]>=A:l[F]>A){X=!1;break}if(!X)continue;let K=-200;for(let F=S;F<=Math.min(o-1,S+v);F++)K=Math.max(K,r[F]);K<g-x||h.push({i:S,v:A,lvl:K})}const m=[];for(const S of h){const A=m[m.length-1];A&&S.i-A.i<c?S.v*(S.lvl-g+60)>A.v*(A.lvl-g+60)&&(m[m.length-1]=S):m.push(S)}const k=Math.max(.001,On(m.map(S=>S.v),.9)),b=new Float32Array(m.length),C=new Float32Array(m.length);return m.forEach((S,A)=>{b[A]=Math.max(0,(S.i-3)/n);const T=Ft((S.lvl-(g-x))/x);C[A]=Ft(.55*T+.45*Ft(S.v/k),.1,1)}),{times:b,strength:C}}function ua(e,t,n){let o=0,r=0,a=0;const s=2*Math.PI/n;for(let f=0;f<e.length;f++){const d=e[f]*s;o+=t[f]*Math.cos(d),r+=t[f]*Math.sin(d),a+=t[f]}const l=a>0?Math.sqrt(o*o+r*r)/a:0;let u=Math.atan2(r,o);return u<0&&(u+=2*Math.PI),{r:l,phase:u/(2*Math.PI)*n}}function oi(e,t,n,o,r){if(r&&r>0){const v=60/r;if(e.length===0)return{bpm:r,phase:0,confidence:0};const{r:c,phase:h}=ua(e,t,v);return{bpm:r,phase:h,confidence:c}}if(e.length<8)return null;const a=.25,s=Math.ceil((o-n)/a)+1,l=new Float32Array(s);for(let v=0;v+1<e.length;v++){const c=e[v+1]-e[v];if(c<=0)continue;const h=60/c;if(h<n||h>o)continue;const m=Math.sqrt(t[v]*t[v+1]);l[Math.round((h-n)/a)]+=m}const u=ni(l,1/a);let f=0;for(let v=1;v<s;v++)u[v]>u[f]&&(f=v);if(u[f]<=0)return null;const d=n+f*a;let p=d,g=-1,y=0;const x=(v,c,h)=>{for(let m=v;m<=c;m+=h){const{r:k,phase:b}=ua(e,t,60/m);k>g&&(g=k,p=m,y=b)}};x(d*.985,d*1.015,.01);const M=p;if(x(M-.012,M+.012,.001),p>165&&p/2>=n){const v=60/p;let c=0,h=0;for(let C=0;C<e.length;C++){const S=Math.round((e[C]-y)/v);Math.abs(e[C]-y-S*v)>.2*v||(S&1?h+=t[C]:c+=t[C])}const m=c+h,k=m>0&&Math.max(c,h)/m>.62,b=p>230&&g<.6;if(k||b){const C=p/2,{r:S,phase:A}=ua(e,t,60/C);p=C,g=S,y=A}}const w=Math.round(p*2)/2;if(Math.abs(w-p)<.06){const{r:v,phase:c}=ua(e,t,60/w);v>g*.985&&(p=w,g=v,y=c)}return{bpm:p,phase:y,confidence:Math.max(0,g)}}function Zm(e,t){const n=e.frameRate,o=e.frames,r=e.kickDb,a=new Float32Array(o);let s=0;for(let w=2;w<o;w++)a[w]=Math.max(0,r[w]-r[w-2]),s+=a[w];s/=Math.max(1,o);let l=0;for(let w=0;w<o;w++)l+=(a[w]-s)**2;l=Math.sqrt(l/Math.max(1,o))||1;for(let w=0;w<o;w++)a[w]/=l;const u=t*n,f=80,d=new Float64Array(o),p=new Int32Array(o).fill(-1),g=Math.round(u/2),y=Math.round(u*2);for(let w=0;w<o;w++){let v=-1/0,c=-1;for(let h=w-y;h<=w-g;h++){if(h<0)continue;const m=Math.log((w-h)/u),k=d[h]-f*m*m;k>v&&(v=k,c=h)}d[w]=a[w]+(c>=0?v:0),p[w]=c}let x=Math.max(0,o-Math.round(u));for(let w=x;w<o;w++)d[w]>d[x]&&(x=w);const M=[];for(let w=x;w>=0&&(M.push(w/n),!(p[w]<0));w=p[w]);return M.reverse(),M}function Tt(e,t,n){const o=Math.max(0,t),r=Math.min(e.length,n);if(r<=o)return 0;let a=0;for(let s=o;s<r;s++)a+=e[s];return a/(r-o)}function uc(e,t=ps){const n=e.duration,{times:o,strength:r}=kd(e,t.sensitivity),a=oi(o,r,t.minBpm,t.maxBpm,t.bpmOverride),s=a?.bpm??120,l=60/s,u=t.beatOffsetMs/1e3;let f;if(a&&(a.confidence>=.3||t.bpmOverride)){f=[];let E=a.phase+u;for(;E-l>=-.08*l;)E-=l;for(;E<-.08*l;)E+=l;for(let j=E;j<n;j+=l)f.push(j)}else if(a)f=Zm(e,l).map(E=>E+u).filter(E=>E>=0&&E<n);else{f=[];for(let E=u>=0?u:u+l;E<n;E+=l)f.push(E)}const d=Float32Array.from(f),p=d.length,g=e.frameRate,y=new Float32Array(p),x=new Float32Array(p);let M=0;for(let E=0;E<p;E++){const j=d[E],L=l*.18;for(;M<o.length&&o[M]<j-L;)M++;let W=0;for(let ne=M;ne<o.length&&o[ne]<=j+L;ne++)W=Math.max(W,r[ne]);y[E]=W;const Y=Math.floor(j*g),H=Math.floor((E+1<p?d[E+1]:j+l)*g);x[E]=Tt(e.energy,Y,H)}let w=0;if(p>=16){const E=[0,0,0,0];for(let j=4;j<p-4;j++){const L=Math.max(0,Tt(x,j,j+4)-Tt(x,j-4,j)),W=Math.max(0,Tt(y,j,j+4)-Tt(y,j-4,j));E[j%4]+=L+.6*W}w=E.indexOf(Math.max(...E))}const v=[],c=[],h=[],m=[],k=[];for(let E=w;E+4<=p;E+=4){v.push(d[E]);let j=0;for(let L=0;L<4;L++)y[E+L]>.22&&j++;m.push(j),k.push(Tt(y,E,E+4)),h.push(Tt(x,E,E+4))}const b=k.filter((E,j)=>m[j]>=2),C=b.length?On(b,.9):0;for(let E=0;E<v.length;E++)c.push(m[E]>=2&&k[E]>=.68*C);const S=v.length;for(let E=1;E<S-1;E++)c[E]!==c[E-1]&&c[E]!==c[E+1]&&(c[E]=c[E-1]);const A=[],T=[],N=[],P=[];if(S<4)A.push({start:0,end:n,kind:o.length>4?"main":"intro"});else{const E=[];for(let L=0;L<S;L++){const W=E[E.length-1];W&&W.kick===c[L]?W.b=L+1:E.push({a:L,b:L+1,kick:c[L]})}const j=L=>L>=S?n:v[L];E.forEach((L,W)=>{const Y=W===0?0:j(L.a),H=W===E.length-1?n:j(L.b);if(L.kick){const ne=E[W-1],De=!!ne&&!ne.kick&&ne.b-ne.a>=4;if(De){const ht=Tt(h,L.a,L.a+8),pt=Tt(h,Math.max(ne.a,L.a-8),L.a),fe=Ft((L.b-L.a)/8,.4,1);T.push(j(L.a)),N.push(Ft((.55+(ht-pt)*1.6)*fe,.3,1))}A.push({start:Y,end:H,kind:De?"drop":"main"})}else{const ne=W===0?"intro":W===E.length-1?"outro":"breakdown",De=E[W+1];if(!!De&&De.kick&&L.b-L.a>=4){const pt=Math.min(8,L.b-L.a),fe=j(L.b-pt);fe>Y+.01&&A.push({start:Y,end:fe,kind:ne}),A.push({start:Math.max(Y,fe),end:H,kind:"build"}),P.push(Math.max(Y,fe),H)}else A.push({start:Y,end:H,kind:ne})}})}const D=20,$=Math.max(1,Math.ceil(n*D)),X=new Float32Array($);for(let E=0;E<o.length;E++){const j=Math.min($-1,Math.floor(o[E]*D));X[j]+=r[E]}const K=ni(X,1.2*D),F=new Float32Array($);for(let E=0;E<$;E++)F[E]=Tt(e.energy,Math.floor(E/D*g),Math.floor((E+1)/D*g));const B=ni(F,1*D),_=s/60/D,U=new Float32Array($);for(let E=0;E<$;E++){const j=Ft(K[E]/(_*.85));U[E]=Ft(.08+.6*j+.32*B[E]*B[E])}return{kicks:o,kickStrength:r,bpm:s,detectedBpm:a&&!t.bpmOverride?a.bpm:oi(o,r,t.minBpm,t.maxBpm,null)?.bpm??s,bpmConfidence:a?.confidence??0,beats:d,downbeat:w,drops:Float32Array.from(T),dropStrength:Float32Array.from(N),builds:Float32Array.from(P),sections:A,intensity:U,intensityRate:D}}function Jm(e,t,n=ps){const o=yd(e,t);return{env:o,interp:uc(o,n)}}function wd(e,t,n){if(!t.length&&!n.length)return e;const o=60/e.bpm*4,r=(f,d)=>Math.abs(f-d)<o*.5,a=[];e.drops.forEach((f,d)=>{n.some(p=>r(p,f))||a.push({t:f,s:e.dropStrength[d],manual:!1})});for(const f of t)a.some(d=>r(d.t,f))||a.push({t:f,s:1,manual:!0});a.sort((f,d)=>f.t-d.t);const s=[];for(let f=0;f+1<e.builds.length;f+=2){const d=e.builds[f+1];a.some(p=>!p.manual&&r(p.t,d))&&s.push(e.builds[f],d)}for(const f of a){if(!f.manual)continue;const d=a.filter(g=>g.t<f.t-.01).pop(),p=Math.max(d?d.t+o:0,f.t-8*o);p<f.t-o&&s.push(p,f.t)}const l=[];for(let f=0;f+1<s.length;f+=2)l.push([s[f],s[f+1]]);l.sort((f,d)=>f[0]-d[0]);const u=e.sections.map(f=>({...f}));for(const f of a.filter(d=>d.manual))for(const d of u)f.t>=d.start&&f.t<d.end&&d.kind!=="drop"&&(d.kind="drop");return{...e,drops:Float32Array.from(a.map(f=>f.t)),dropStrength:Float32Array.from(a.map(f=>f.s)),builds:Float32Array.from(l.flat()),sections:u}}const eg=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_SYNC:ps,ENV_RATE:xd,analyzeMono:Jm,applyDropEdits:wd,computeEnvelopes:yd,detectKicks:kd,estimateTempo:oi,interpret:uc},Symbol.toStringTag,{value:"Module"})),tg="modulepreload",ng=function(e,t){return new URL(e,t).href},Lu={},ri=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link");r=Promise.all(n.map(s=>{if(s=ng(s,o),s in Lu)return;Lu[s]=!0;const l=s.endsWith(".css"),u=l?'[rel="stylesheet"]':"";if(!!o)for(let p=a.length-1;p>=0;p--){const g=a[p];if(g.href===s&&(!l||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${u}`))return;const d=document.createElement("link");if(d.rel=l?"stylesheet":tg,l||(d.as="script",d.crossOrigin=""),d.href=s,document.head.appendChild(d),l)return new Promise((p,g)=>{d.addEventListener("load",p),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${s}`)))})}))}return r.then(()=>t()).catch(a=>{const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a})},og=48e3;async function rg(e){const t=await e.arrayBuffer();return await new OfflineAudioContext(2,1,og).decodeAudioData(t)}function bd(e){const t=e.length,n=new Float32Array(t),o=e.numberOfChannels;for(let r=0;r<o;r++){const a=e.getChannelData(r);for(let s=0;s<t;s++)n[s]+=a[s]}if(o>1)for(let r=0;r<t;r++)n[r]/=o;return n}let Yo=null,Ys=!1,ag=1;async function Qs(e,t){const{computeEnvelopes:n}=await ri(()=>Promise.resolve().then(()=>eg),void 0,import.meta.url);return await new Promise(o=>setTimeout(o,0)),n(bd(e),e.sampleRate,t)}function sg(e,t){if(Ys)return Qs(e,t);try{Yo||(Yo=new Worker(new URL(""+new URL("analysis.worker-UquzE3c7.js",import.meta.url).href,import.meta.url),{type:"module"}))}catch{return Ys=!0,Qs(e,t)}const n=Yo,o=ag++,r=bd(e);return new Promise((a,s)=>{let l=!1;const u=()=>{n.removeEventListener("message",f),n.removeEventListener("error",d)},f=p=>{const g=p.data;g.id===o&&(l=!0,g.type==="progress"?t?.(g.p):g.type==="done"?(u(),a(g.env)):g.type==="error"&&(u(),s(new Error(g.message))))},d=p=>{p.preventDefault?.(),!l&&(u(),Ys=!0,Yo?.terminate(),Yo=null,Qs(e,t).then(a,s))};n.addEventListener("message",f),n.addEventListener("error",d),n.postMessage({id:o,mono:r,sampleRate:e.sampleRate},[r.buffer])})}class lg{constructor(t,n=t>6e4?8192:4096){this.sampleRate=t,this.size=n,this.fft=new Ym(n),this.window=Qm(n),this.windowSum=this.window.reduce((o,r)=>o+r,0),this.re=new Float64Array(n),this.im=new Float64Array(n),this.mag=new Float32Array(n/2)}size;fft;window;windowSum;re;im;mag;map=null;mapKey="";ensureMap(t){const n=`${t.bars}|${t.minHz}|${t.maxHz}|${t.tiltDb}`;if(this.map&&this.mapKey===n)return this.map;const o=t.bars,r=new Int32Array(o),a=new Int32Array(o),s=new Float32Array(o),l=new Float32Array(o),u=this.sampleRate/this.size,f=t.maxHz/t.minHz;for(let d=0;d<o;d++){const p=t.minHz*Math.pow(f,d/o),g=t.minHz*Math.pow(f,(d+1)/o),y=Math.sqrt(p*g);r[d]=Math.max(1,Math.floor(p/u)),a[d]=Math.min(this.size/2-1,Math.ceil(g/u)),s[d]=y/u,l[d]=t.tiltDb*Math.log2(y/1e3)}return this.map={lo:r,hi:a,center:s,tilt:l},this.mapKey=n,this.map}compute(t,n,o,r){const a=this.size,s=Math.round(n-a/2),l=t.length,u=t[0]?.length??0,f=this.re,d=this.im;for(let x=0;x<a;x++){const M=s+x;let w=0;if(M>=0&&M<u){for(let v=0;v<l;v++)w+=t[v][M];w/=l}f[x]=w*this.window[x],d[x]=0}this.fft.transform(f,d);const p=2/this.windowSum;for(let x=0;x<a/2;x++)this.mag[x]=Math.sqrt(f[x]*f[x]+d[x]*d[x])*p;const g=this.ensureMap(o),y=-o.rangeDb;for(let x=0;x<o.bars;x++){let M;if(g.hi[x]-g.lo[x]<=1){const c=g.center[x],h=Math.floor(c),m=c-h;M=this.mag[h]*(1-m)+this.mag[Math.min(h+1,a/2-1)]*m}else{M=0;for(let c=g.lo[x];c<g.hi[x];c++)this.mag[c]>M&&(M=this.mag[c])}const v=(20*Math.log10(M+1e-9)+g.tilt[x]+o.gainDb-y)/o.rangeDb;r[x]=v<0?0:v>1?1:v}}}function ig(e,t,n,o,r){const a=e[0],s=e[1]??e[0],l=a?.length??0,u=o.length,f=Math.round(t-n);let d=f,p=0,g=0;const y=f+n;for(let x=f;x<y;x++){const M=x>=0&&x<l?a[x]:0;if(g+=(M-g)*.08,p<0&&g>=0&&x>f+8){d=x;break}p=g}for(let x=0;x<u;x++){const M=d+x/(u-1)*n,w=Math.floor(M),v=M-w,c=w>=0&&w<l?a[w]:0,h=w+1>=0&&w+1<l?a[w+1]:0,m=w>=0&&w<l?s[w]:0,k=w+1>=0&&w+1<l?s[w+1]:0;o[x]=c+(h-c)*v,r[x]=m+(k-m)*v}}const Zn={spectrum:{bars:96,minHz:30,maxHz:16e3,gainDb:0,rangeDb:60,tiltDb:3},spectrumRelease:.16,kickDecay:.2,bandRelease:.15},fo=512,Zs=4,Js=.25;function Gt(e,t,n,o,r){const a=t>e?o:r,s=1-Math.exp(-n/Math.max(1e-4,a));return e+(t-e)*s}function Cn(e,t,n){const o=n*t,r=Math.floor(o);if(r<0)return e[0]??0;if(r>=e.length-1)return e[e.length-1]??0;const a=o-r;return e[r]*(1-a)+e[r+1]*a}class fc{constructor(t){this.audio=t,this.analyzer=new lg(t.sampleRate),this.f={time:0,dt:0,duration:t.duration,progress:0,spectrum:new Float32Array(Zn.spectrum.bars),peaks:new Float32Array(Zn.spectrum.bars),wave:new Float32Array(fo),waveR:new Float32Array(fo),sub:0,bass:0,lowMid:0,mid:0,high:0,energy:0,kick:0,kickAge:99,kickHit:0,recentKicks:new Float32Array(Zs*2),bpm:120,beatPhase:0,beatIndex:0,barPhase:0,barIndex:0,beatPulse:0,intensity:.5,drop:0,dropAge:99,dropHit:0,build:0,section:"main",hot:1,dropCount:0,travel:0,kickTravel:0}}analyzer;rawSpectrum=new Float32Array(Zn.spectrum.bars);peakAge=new Float32Array(Zn.spectrum.bars);f;lastT=-1;env=null;interp=null;energyPrefix=null;kickPrefix=null;setAnalysis(t,n){if(this.env=t,this.interp=n,this.energyPrefix=null,this.kickPrefix=null,t){const o=new Float64Array(t.frames+1);for(let r=0;r<t.frames;r++)o[r+1]=o[r]+t.energy[r]/t.frameRate;this.energyPrefix=o}if(n){const o=new Float64Array(n.kicks.length+1);for(let r=0;r<n.kicks.length;r++)o[r+1]=o[r]+n.kickStrength[r]*Js;this.kickPrefix=o}}reset(){this.lastT=-1}compute(t,n,o=Zn){const r=this.f,a=this.lastT<0||t<this.lastT-1e-4||t-this.lastT>.5,s=a?10:Math.max(1e-4,n);r.time=t,r.dt=n,r.duration=this.audio.duration,r.progress=this.audio.duration>0?Math.min(1,Math.max(0,t/this.audio.duration)):0;const l=o.spectrum.bars;r.spectrum.length!==l&&(r.spectrum=new Float32Array(l),r.peaks=new Float32Array(l),this.peakAge=new Float32Array(l),this.rawSpectrum=new Float32Array(l));const u=t*this.audio.sampleRate;this.analyzer.compute(this.audio.channels,u,o.spectrum,this.rawSpectrum);for(let p=0;p<l;p++){const g=Gt(r.spectrum[p],this.rawSpectrum[p],s,.012,o.spectrumRelease);r.spectrum[p]=g,a||g>=r.peaks[p]?(r.peaks[p]=g,this.peakAge[p]=0):(this.peakAge[p]+=n,this.peakAge[p]>.25&&(r.peaks[p]=Math.max(g,r.peaks[p]-(this.peakAge[p]-.25)*2.2*n)))}ig(this.audio.channels,u,Math.round(this.audio.sampleRate*.03),r.wave,r.waveR);const f=this.env,d=this.interp;if(f){const p=f.frameRate;r.sub=Gt(r.sub,Cn(f.sub,p,t),s,.015,o.bandRelease),r.bass=Gt(r.bass,Cn(f.bass,p,t),s,.015,o.bandRelease),r.lowMid=Gt(r.lowMid,Cn(f.lowMid,p,t),s,.015,o.bandRelease),r.mid=Gt(r.mid,Cn(f.mid,p,t),s,.015,o.bandRelease),r.high=Gt(r.high,Cn(f.high,p,t),s,.01,o.bandRelease*.8),r.energy=Gt(r.energy,Cn(f.energy,p,t),s,.03,.3)}if(r.kickHit=0,r.dropHit=0,f&&this.energyPrefix){const p=Math.max(0,Math.min(f.frames,t*f.frameRate)),g=Math.floor(p),y=this.energyPrefix[g],x=this.energyPrefix[Math.min(f.frames,g+1)];r.travel=y+(x-y)*(p-g)}else r.travel=t*.5;if(d){const p=Xs(d.kicks,t);let g=0;for(let h=0;h<Zs;h++){const m=p-h;if(m>=0){const k=t-d.kicks[m];r.recentKicks[h*2]=k,r.recentKicks[h*2+1]=d.kickStrength[m],g=Math.max(g,d.kickStrength[m]*Math.exp(-k/Math.max(.02,o.kickDecay)))}else r.recentKicks[h*2]=99,r.recentKicks[h*2+1]=0}if(r.kick=g,r.kickAge=p>=0?t-d.kicks[p]:99,this.kickPrefix&&p>=0){let h=this.kickPrefix[p+1];for(let m=p;m>=0&&m>p-12;m--)h-=d.kickStrength[m]*Js*Math.exp(-(t-d.kicks[m])/Js);r.kickTravel=h}else r.kickTravel=0;if(!a)for(let h=p;h>=0&&d.kicks[h]>this.lastT;h--)r.kickHit=Math.max(r.kickHit,d.kickStrength[h]);r.bpm=d.bpm;const y=Xs(d.beats,t);if(y>=0){const h=d.beats[y],m=y+1<d.beats.length?d.beats[y+1]:h+60/d.bpm;r.beatPhase=Math.min(.9999,(t-h)/Math.max(.001,m-h)),r.beatIndex=y;const k=y-d.downbeat,b=(k%4+4)%4;r.barIndex=Math.floor(k/4),r.barPhase=(b+r.beatPhase)/4,r.beatPulse=Math.exp(-(t-h)/Math.max(.05,o.kickDecay)*1.2)}else{const h=60/d.bpm,m=d.beats[0]??0,k=(t-m)/h;r.beatPhase=(k%1+1)%1,r.beatIndex=Math.floor(k),r.barPhase=(k/4%1+1)%1,r.barIndex=Math.floor(k/4),r.beatPulse=0}r.intensity=Gt(r.intensity,Cn(d.intensity,d.intensityRate,t),s,.4,.8);const x=Xs(d.drops,t);r.dropCount=x+1,x>=0?(r.dropAge=t-d.drops[x],r.drop=d.dropStrength[x]*Math.exp(-r.dropAge/1.6),!a&&d.drops[x]>this.lastT&&(r.dropHit=d.dropStrength[x])):(r.dropAge=99,r.drop=0);let M=0;for(let h=0;h+1<d.builds.length;h+=2){const m=d.builds[h],k=d.builds[h+1];t>=m&&t<k&&(M=Math.pow((t-m)/Math.max(.001,k-m),1.6))}r.build=M;let w="main",v=0;const c=h=>h==="drop"||h==="main";for(let h=0;h<d.sections.length;h++){const m=d.sections[h];if(t>=m.start&&t<m.end){w=m.kind,c(m.kind)?v=h>0&&c(d.sections[h-1].kind)?1:Math.min(1,(t-m.start)/.12):v=h>0&&c(d.sections[h-1].kind)?Math.max(0,1-(t-m.start)/.45):0;break}}r.section=w,r.hot=v}else{r.kick=0,r.kickAge=99,r.recentKicks.fill(0);for(let p=0;p<Zs;p++)r.recentKicks[p*2]=99;r.intensity=.6,r.drop=0,r.build=0,r.dropCount=0,r.kickTravel=0,r.hot=1}return this.lastT=t,r}}class cg{ctx=null;gain=null;source=null;buffer=null;offset=0;startedAt=0;volume=.9;playing=!1;onEnded=null;recordDest=null;ensureContext(){return this.ctx||(this.ctx=new AudioContext({latencyHint:"interactive"}),this.gain=this.ctx.createGain(),this.gain.gain.value=this.volume,this.gain.connect(this.ctx.destination)),this.ctx}load(t){this.stopSource(),this.buffer=t,this.offset=0,this.playing=!1}get duration(){return this.buffer?.duration??0}get hasAudio(){return!!this.buffer}get currentTime(){if(!this.playing||!this.ctx)return this.offset;const t=this.offset+(this.ctx.currentTime-this.startedAt);return Math.min(t,this.duration)}get visualTime(){if(!this.playing||!this.ctx)return this.offset;const t=(this.ctx.outputLatency||0)+(this.ctx.baseLatency||0);return Math.max(0,Math.min(this.duration,this.currentTime-t))}async play(t){if(!this.buffer)return;const n=this.ensureContext();n.state==="suspended"&&await n.resume(),t!==void 0&&(this.offset=t),this.offset>=this.duration-.01&&(this.offset=0),this.stopSource();const o=n.createBufferSource();o.buffer=this.buffer,o.connect(this.gain),this.recordDest&&o.connect(this.recordDest),o.onended=()=>{this.source===o&&this.playing&&(this.playing=!1,this.offset=this.duration,this.source=null,this.onEnded?.())},this.startedAt=n.currentTime,o.start(0,this.offset),this.source=o,this.playing=!0}pause(){this.playing&&(this.offset=this.currentTime,this.playing=!1,this.stopSource())}seek(t){const n=Math.max(0,Math.min(this.duration,t));this.playing?this.play(n):this.offset=n}setVolume(t){this.volume=t,this.gain&&(this.gain.gain.value=t)}getRecordStream(){const t=this.ensureContext();return this.recordDest||(this.recordDest=t.createMediaStreamDestination()),this.recordDest.stream}stopSource(){if(this.source){const t=this.source;this.source=null;try{t.onended=null,t.stop()}catch{}t.disconnect()}}}const dc=[{family:"Orbitron",weight:"900",label:"Orbitron (tech)"},{family:"Black Ops One",weight:"400",label:"Black Ops One (raw)"},{family:"Russo One",weight:"400",label:"Russo One"},{family:"Audiowide",weight:"400",label:"Audiowide"},{family:"Michroma",weight:"400",label:"Michroma"},{family:"Syncopate",weight:"700",label:"Syncopate"},{family:"Bebas Neue",weight:"400",label:"Bebas Neue"},{family:"Anton",weight:"400",label:"Anton"},{family:"Teko",weight:"600",label:"Teko"},{family:"Bungee",weight:"400",label:"Bungee"},{family:"UnifrakturMaguntia",weight:"400",label:"Unifraktur (gabber / terror)"},{family:"Pirata One",weight:"400",label:"Pirata One (gothic)"},{family:"Metal Mania",weight:"400",label:"Metal Mania"},{family:"Rubik Glitch",weight:"400",label:"Rubik Glitch"},{family:"Monoton",weight:"400",label:"Monoton (retro)"},{family:"Montserrat",weight:"800",label:"Montserrat (clean)"},{family:"Playfair Display",weight:"700",label:"Playfair Display (elegant serif)"},{family:"Cinzel",weight:"700",label:"Cinzel (classical)"},{family:"Pacifico",weight:"400",label:"Pacifico (script)"},{family:"Permanent Marker",weight:"400",label:"Permanent Marker (hand-drawn)"},{family:"Space Mono",weight:"700",label:"Space Mono (typewriter)"},{family:"Press Start 2P",weight:"400",label:"Press Start 2P (pixel)"},{family:"Kill The Noise",weight:"400",label:"Kill The Noise",url:"fonts/test.ttf"},{family:"Broleh",weight:"400",label:"Broleh",url:"fonts/BROLEH.ttf"},{family:"Daughter of a Glitch",weight:"400",label:"Daughter of a Glitch",url:"fonts/DaughterOfAGlitch-mMBv.ttf"},{family:"Athletic",weight:"400",label:"Athletic",url:"fonts/Athletic-1VmB.ttf"},{family:"GreyHood Seven",weight:"400",label:"GreyHood Seven",url:"fonts/SandsGreyhoodSeven-D4W0.otf"},{family:"Marshal The Dead",weight:"400",label:"Marshal The Dead",url:"fonts/MarshalTheDead-ywjxM.ttf"},{family:"Bamboo Brush",weight:"400",label:"Bamboo Brush",url:"fonts/BambooBrush-gxd05.ttf"},{family:"Lucy Said Ok",weight:"400",label:"Lucy Said Ok",url:"fonts/LucySaidOkPersonalUseItalic-OV9ee.ttf"},{family:"Arial",weight:"700",label:"Arial (system)"}],Sd=new Map;let Md=0;const ai=new Set,Nu=new Map;function Pr(){return Md}function ug(e){return ai.add(e),()=>ai.delete(e)}function si(){Md++,ai.forEach(e=>e())}function jr(e){return dc.find(t=>t.family===e)?.weight??"400"}function fg(e,t){Sd.set(e,t)}function dg(){return Array.from(Sd.entries()).map(([e,t])=>({family:e,label:t}))}async function hg(e,t){const n=t instanceof Blob?await t.arrayBuffer():t,o=new FontFace(e,n);await o.load(),document.fonts.add(o),si()}function vn(e){const t=Nu.get(e);if(t)return t;const n=dc.find(r=>r.family===e);let o;if(n?.url)o=new FontFace(e,`url(./${n.url})`).load().then(a=>{document.fonts.add(a),si()}).catch(()=>{});else{const r=n?.weight??"400";o=document.fonts.load(`${r} 64px "${e}"`).then(()=>si()).catch(()=>{})}return Nu.set(e,o),o}const pg="canvasbeats",mg=["assets","kv"];let Yn=null;function gg(){return Yn||(Yn=new Promise((e,t)=>{if(typeof indexedDB>"u"){t(new Error("IndexedDB unavailable"));return}const n=indexedDB.open(pg,1);n.onupgradeneeded=()=>{for(const o of mg)n.result.objectStoreNames.contains(o)||n.result.createObjectStore(o)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Yn.catch(()=>Yn=null),Yn)}function hc(e,t,n){return gg().then(o=>new Promise((r,a)=>{const s=o.transaction(e,t),l=n(s.objectStore(e));l.onsuccess=()=>r(l.result),l.onerror=()=>a(l.error)}))}const Cd=(e,t)=>hc(e,"readonly",n=>n.get(t)),Td=(e,t,n)=>hc(e,"readwrite",o=>o.put(n,t)),vg=(e,t)=>hc(e,"readwrite",n=>n.delete(t)),el=4096;class xg{records=new Map;images=new Map;listeners=new Set;subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}async add(t,n,o=`a_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`){const r={id:o,name:n,type:t.type||kg(n),blob:t};return this.records.set(o,r),await this.decode(r),Td("assets",o,r).catch(()=>{}),this.emit(),o}get(t){return t?this.records.get(t):void 0}image(t){return t?this.images.get(t)??null:null}fontFamily(t){return`Custom ${t}`}async decode(t){if(t.type.startsWith("image/")){let n=await createImageBitmap(t.blob);if(n.width>el||n.height>el){const o=el/Math.max(n.width,n.height),r=await createImageBitmap(n,{resizeWidth:Math.round(n.width*o),resizeHeight:Math.round(n.height*o),resizeQuality:"high"});n.close(),n=r}this.images.set(t.id,{id:t.id,source:n,width:n.width,height:n.height})}else if(yg(t)){const n=this.fontFamily(t.id);fg(n,t.name.replace(/\.(ttf|otf|woff2?)$/i,"")),await hg(n,t.blob)}}async restore(t){for(const n of t){if(!n||this.records.has(n))continue;const o=await Cd("assets",n).catch(()=>{});if(o){this.records.set(n,o);try{await this.decode(o)}catch{}}}this.emit()}async remove(t){this.records.delete(t),this.images.get(t)?.source.close(),this.images.delete(t),await vg("assets",t).catch(()=>{}),this.emit()}async embed(t){const n=[];for(const o of new Set(t)){const r=this.get(o);r&&n.push({id:r.id,name:r.name,type:r.type,data:await wg(r.blob)})}return n}async loadEmbedded(t){for(const n of t){if(this.records.has(n.id))continue;const o=await(await fetch(n.data)).blob();await this.add(new Blob([o],{type:n.type}),n.name,n.id)}}}function yg(e){return/font|ttf|otf|woff/i.test(e.type)||/\.(ttf|otf|woff2?)$/i.test(e.name)}function kg(e){return/\.(png)$/i.test(e)?"image/png":/\.(jpe?g)$/i.test(e)?"image/jpeg":/\.(webp)$/i.test(e)?"image/webp":/\.(gif)$/i.test(e)?"image/gif":/\.(ttf)$/i.test(e)?"font/ttf":/\.(otf)$/i.test(e)?"font/otf":/\.(woff2?)$/i.test(e)?"font/woff2":"application/octet-stream"}function wg(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>t(o.result),o.onerror=()=>n(o.error),o.readAsDataURL(e)})}const Le=new xg;function Lo(){return{version:2,name:"Untitled",meta:{artist:"ARTIST NAME",title:"Track Title"},sync:{sensitivity:.5,bpmOverride:null,beatOffsetMs:0,kickDecay:.18,previewOffsetMs:0,addedDrops:[],removedDrops:[]},palette:{a:"#00e5ff",b:"#7a2cff",c:"#ff2bd6",hueSpeed:0,dropHueShift:40,dropColors:!1,da:"#ff1744",db:"#ff9100",dc:"#ffffff"},background:{mode:"tunnel",dropMode:"same",imageId:null,imageBlur:.15,imageDim:.35,imageKickZoom:.5,imageDrift:.4,imageKaleido:0,speed:.5,scale:.5,detail:.5,twist:.3,brightness:.8,react:.7},overlays:{fire:0,lasers:.35,smoke:.25,fireHeight:.3,crowd:0,crowdHeight:.4,rays:0,lightning:0,leaks:0},spectrum:{style:"radial-bars",bars:72,x:0,y:-.55,radius:.17,height:.16,width:.9,thickness:.004,gap:.35,layers:4,mirror:!0,rotate:0,kickScale:.6,colorMode:"palette",opacity:1,peaks:!0,echo:0,smooth:0,release:.16,minHz:30,maxHz:14e3,gainDb:0,rangeDb:55,tiltDb:3},center:{enabled:!0,shape:"circle",imageId:null,x:0,y:.08,radius:.15,kickScale:.6,ring:.6,ringGlow:.7,spin:0,shockRings:.7,wobble:.3},particles:{mode:"warp",count:350,size:.4,speed:.5,kickBoost:.7,opacity:.8,colorMode:"palette",dropBurst:!0},text:{enabled:!0,font:"Orbitron",x:0,y:-.76,size:.055,subSize:.55,spacing:.12,uppercase:!0,color:"#ffffff",subColor:"#c8f6ff",stroke:0,strokeColor:"#000000",glow:.5,pulse:.35,glitch:.25,align:"center",intro:3,anim:"bounce",animAmount:.5},lyrics:{cues:[],y:-.42,size:.045,color:"#ffffff",glow:.5,uppercase:!1},watermark:{imageId:null,corner:"tr",size:.11,margin:.035,opacity:.85,pulse:.25},fx:{bloom:.75,flare:0,bloomThreshold:.55,bloomRadius:.6,shake:.45,zoomPunch:.45,chromatic:.35,glitch:.25,shockwave:.4,flash:.3,strobe:0,trails:.2,trailZoom:.4,trailSpin:0,vignette:.55,grain:.12,scanlines:0,exposure:1,contrast:1.05,saturation:1.1,letterbox:0,dynamics:.6,buildBoost:.5,cuts:0,drift:.35,zoomBlur:.3,dreamy:0,vhs:0,pixelate:0,oldFilm:0,fadeIn:1,fadeOut:2},progress:{enabled:!1,y:-.93,thickness:.004,color:"#ffffff",glow:.5},export:{resolution:"1080p",fps:60,format:"mp4",quality:"high",rangeStart:null,rangeEnd:null,audioFadeOut:0}}}function pc(e,t){if(t===null||typeof t!="object"||Array.isArray(t))return t===void 0?e:t;if(e===null||typeof e!="object"||Array.isArray(e))return t;const n={...e};for(const[o,r]of Object.entries(t))r!==void 0&&(n[o]=o in n?pc(n[o],r):r);return n}function Ed(e){const t=Lo();if(!e||typeof e!="object")return t;const n=pc(t,e);return n.version=2,n}const Du=[{id:"hard",title:"Hard dance",short:"Hard dance"},{id:"electronic",title:"Electronic & club",short:"Electronic"},{id:"chill",title:"Chill, lo-fi & ambient",short:"Chill & lo-fi"},{id:"songs",title:"Pop, rock, hip-hop & more",short:"Pop & rock"},{id:"voice",title:"Podcast & voice",short:"Podcast"},{id:"popular",title:"Popular styles",short:"Popular"},{id:"simple",title:"Simple",short:"Simple"}],ee={bloom:.3,flare:0,shake:0,zoomPunch:.08,chromatic:0,glitch:0,shockwave:0,flash:0,strobe:0,trails:0,vignette:.35,grain:.03,scanlines:0,letterbox:0,dynamics:.25,buildBoost:.15,cuts:0,drift:0,zoomBlur:0,dreamy:0},te={glitch:0,glow:.2,pulse:.1,anim:"none",stroke:0},Z={lasers:0,smoke:0,fire:0,rays:0,lightning:0,crowd:0},ms=[{id:"euphoric",name:"Euphoric Hardstyle",tags:"hardstyle · euphoric · scene switch on drop",group:"hard",swatch:["#00e5ff","#7a2cff","#ff2bd6"],patch:{palette:{a:"#00e5ff",b:"#2a5cff",c:"#7c4dff",hueSpeed:0,dropHueShift:0,dropColors:!0,da:"#ff2bd6",db:"#7a2cff",dc:"#00e5ff"},background:{mode:"nebula",dropMode:"tunnel",speed:.45,scale:.45,detail:.5,twist:.3,brightness:.75,react:.7},overlays:{lasers:.4,smoke:.3,fire:0,rays:.35},spectrum:{style:"radial-bars",bars:64,radius:.15,height:.15,gap:.35,colorMode:"palette",kickScale:.6,echo:.5},center:{enabled:!0,radius:.15,ring:.6,ringGlow:.7,shockRings:.6},particles:{mode:"warp",count:320,size:.4,speed:.5,kickBoost:.7,colorMode:"palette"},text:{font:"Orbitron",glitch:.25,glow:.5,anim:"wave",animAmount:.45},fx:{bloom:.75,flare:.35,shake:.4,zoomPunch:.45,chromatic:.3,glitch:.2,shockwave:.4,flash:.35,trails:.1,grain:.1,drift:.4,dreamy:.55,zoomBlur:.35}}},{id:"rawstyle",name:"Rawstyle Inferno",tags:"rawstyle · raw · xtra raw",group:"hard",swatch:["#ff3d00","#ff0033","#ffc400"],patch:{palette:{a:"#ff5a00",b:"#ff0033",c:"#ffc400",hueSpeed:0,dropHueShift:0},background:{mode:"tunnel",speed:.6,scale:.6,detail:.15,twist:.5,brightness:.7,react:.85},overlays:{fire:.85,fireHeight:.28,smoke:.35,lasers:0,lightning:.35},spectrum:{style:"radial-wave",layers:3,radius:.15,height:.13,colorMode:"palette",kickScale:.8},center:{enabled:!0,radius:.15,ring:.8,ringGlow:.9,shockRings:.9,wobble:.55},particles:{mode:"embers",count:450,size:.45,speed:.6,kickBoost:.9,colorMode:"fire"},text:{font:"Black Ops One",glitch:.5,glow:.45,color:"#ffffff",subColor:"#ffb199",anim:"jitter",animAmount:.45},fx:{bloom:.75,shake:.75,zoomPunch:.6,chromatic:.5,glitch:.45,shockwave:.65,flash:.35,grain:.22,contrast:1.15,vignette:.7,trails:.1,cuts:.45,zoomBlur:.55}}},{id:"uptempo",name:"Uptempo Terror",tags:"uptempo · terror · hardcore",group:"hard",swatch:["#ff0022","#ffffff","#5c0010"],patch:{palette:{a:"#ff0022",b:"#ffffff",c:"#7a0010",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.8,scale:.55,detail:.8,twist:.4,brightness:.6,react:1},overlays:{lasers:0,smoke:.2,fire:0,lightning:.85},spectrum:{style:"radial-bars",bars:48,radius:.14,height:.17,gap:.2,colorMode:"reactive",kickScale:1,echo:.6},center:{enabled:!0,radius:.14,ring:1,ringGlow:.6,shockRings:1},particles:{mode:"sparks",count:500,size:.35,speed:.8,kickBoost:1,colorMode:"white"},text:{font:"UnifrakturMaguntia",uppercase:!1,spacing:.04,size:.065,glitch:.8,glow:.35,color:"#ffffff",subColor:"#ff4d5e",anim:"jitter",animAmount:.75},fx:{bloom:.6,bloomThreshold:.6,shake:.9,zoomPunch:.7,chromatic:.75,glitch:.8,shockwave:.8,flash:.45,strobe:.25,scanlines:.35,grain:.35,contrast:1.25,saturation:.95,vignette:.75,dynamics:.5,cuts:.7,zoomBlur:.5}}},{id:"frenchcore",name:"Frenchcore Chaos",tags:"frenchcore · hardcore · psy",group:"hard",swatch:["#39ff14","#ff00aa","#fff200"],patch:{palette:{a:"#39ff14",b:"#ff00aa",c:"#fff200",hueSpeed:6,dropHueShift:90},background:{mode:"kaleido",speed:.7,scale:.5,detail:.45,twist:.6,brightness:.55,react:1},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"circle-scope",radius:.15,height:.16,thickness:.006,colorMode:"rainbow",kickScale:.8,echo:.7},center:{enabled:!0,radius:.14,ring:.5,ringGlow:.8,shockRings:.8,spin:.3},particles:{mode:"orbit",count:650,size:.35,speed:.7,kickBoost:1,colorMode:"palette"},text:{font:"Rubik Glitch",glitch:.7,glow:.6,anim:"explode",animAmount:.85},fx:{bloom:.6,bloomThreshold:.65,shake:.7,zoomPunch:.6,chromatic:.6,glitch:.6,shockwave:.6,flash:.25,trails:.45,trailZoom:.6,trailSpin:.25,grain:.15,cuts:.5,zoomBlur:.6}}},{id:"gabber",name:"Gabber '95",tags:"gabber · early hardcore · rave",group:"hard",swatch:["#ffe600","#ff5e00","#00c8ff"],patch:{palette:{a:"#ffe600",b:"#ff5e00",c:"#00c8ff",hueSpeed:0,dropHueShift:180},background:{mode:"grid",speed:.7,scale:.5,detail:.8,twist:.4,brightness:1,react:.8},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:64,y:-.62,width:1.1,height:.2,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Bungee",y:.55,size:.07,glitch:.4,glow:.4,color:"#ffe600",subColor:"#ffffff",anim:"bounce",animAmount:.8},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.55,glitch:.35,shockwave:.2,flash:.3,scanlines:.55,grain:.3,contrast:1.1,vignette:.6,zoomBlur:.4}}},{id:"mainstage",name:"Mainstage Pyro",tags:"hardstyle · festival · anthem",group:"hard",swatch:["#ffb300","#ffffff","#2979ff"],patch:{palette:{a:"#ffb300",b:"#ffe2a0",c:"#2979ff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.45,detail:.6,twist:.6,brightness:.95,react:.7},overlays:{fire:.65,fireHeight:.2,smoke:.35,lasers:.35,crowd:1,crowdHeight:.35,rays:.3},spectrum:{style:"radial-wave",layers:4,radius:.15,height:.12,colorMode:"palette",kickScale:.6},center:{enabled:!0,radius:.15,ring:.5,ringGlow:.8,shockRings:.5},particles:{mode:"confetti",count:500,size:.45,speed:.6,kickBoost:.8,colorMode:"palette"},text:{font:"Michroma",spacing:.18,size:.045,glitch:.1,glow:.55,anim:"bounce",animAmount:.4},fx:{bloom:.7,bloomThreshold:.65,flare:.55,shake:.4,zoomPunch:.4,chromatic:.2,glitch:.1,shockwave:.35,flash:.4,grain:.08,trails:0,cuts:.3,zoomBlur:.3}}},{id:"hyperspace",name:"Hyperspace",tags:"hardstyle · trance · techno",group:"hard",swatch:["#2af5ff","#3d5afe","#ffffff"],patch:{palette:{a:"#2af5ff",b:"#3d5afe",c:"#e0f7ff",hueSpeed:0,dropHueShift:60},background:{mode:"warp",speed:.6,scale:.6,detail:.6,twist:.2,brightness:1,react:.9},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-bars",bars:90,radius:.16,height:.12,gap:.45,colorMode:"palette",kickScale:.5,echo:.8},center:{enabled:!0,radius:.16,ring:.4,ringGlow:.6,shockRings:.4},particles:{mode:"none"},text:{font:"Audiowide",glitch:.15,anim:"wave",animAmount:.35},fx:{bloom:.8,flare:.5,shake:.3,zoomPunch:.4,chromatic:.4,glitch:.1,shockwave:.3,flash:.25,trails:.5,trailZoom:.5,drift:.55,zoomBlur:.5}}},{id:"artwork",name:"Artwork Pulse",tags:"any genre · cover art · upload",group:"songs",swatch:["#ffffff","#ff4081","#7c4dff"],patch:{palette:{a:"#ffffff",b:"#ff4081",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.5,imageKaleido:0,brightness:.9,react:.6},overlays:{lasers:0,smoke:.15,fire:0},spectrum:{style:"radial-bars",bars:72,radius:.16,height:.13,gap:.4,colorMode:"mono",kickScale:.5},center:{enabled:!0,shape:"square",radius:.17,ring:.35,ringGlow:.5,shockRings:.4,wobble:.5},particles:{mode:"dust",count:220,size:.5,speed:.4,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.07,spacing:.1,glitch:.15,anim:"bounce",animAmount:.4},fx:{bloom:.55,bloomThreshold:.7,shake:.35,zoomPunch:.45,chromatic:.25,glitch:.1,shockwave:.3,flash:.2,grain:.08,trails:0,zoomBlur:.3}}},{id:"vinyl",name:"Vinyl Spin",tags:"classics · any genre · record",group:"songs",swatch:["#ffb74d","#ff5252","#7c4dff"],patch:{palette:{a:"#ffb74d",b:"#ff5252",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"nebula",speed:.3,scale:.35,detail:.5,twist:.3,brightness:.55,react:.5},overlays:{lasers:0,smoke:.2,fire:0,rays:.25},spectrum:{style:"radial-wave",layers:4,radius:.2,height:.11,thickness:.003,colorMode:"palette",kickScale:.5},center:{enabled:!0,shape:"vinyl",radius:.2,ring:.15,ringGlow:.3,shockRings:.35,wobble:.35},particles:{mode:"dust",count:200,size:.5,speed:.3,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.065,spacing:.1,y:-.8,glitch:.1,anim:"wave",animAmount:.3},fx:{bloom:.6,flare:.3,shake:.25,zoomPunch:.35,chromatic:.15,glitch:.05,shockwave:.2,flash:.15,trails:0,grain:.1,vignette:.65,dreamy:.3,zoomBlur:.2}}},{id:"halo",name:"Layered Halo",tags:"edm · trap · dubstep · any",group:"electronic",swatch:["#ff3cac","#784ba0","#2b86c5"],patch:{palette:{a:"#ff3cac",b:"#784ba0",c:"#2b86c5",hueSpeed:0,dropHueShift:30},background:{mode:"image",imageBlur:.6,imageDim:.55,imageKickZoom:.4,imageDrift:.6,brightness:.8,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-wave",layers:6,radius:.15,height:.12,thickness:.003,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,radius:.15,ring:.3,ringGlow:.4,shockRings:.2},particles:{mode:"dust",count:260,size:.5,speed:.4,kickBoost:.6,colorMode:"white"},text:{font:"Bebas Neue",size:.075,spacing:.08,glitch:0,anim:"bounce",animAmount:.3},fx:{bloom:.6,shake:.3,zoomPunch:.35,chromatic:.15,glitch:0,shockwave:.2,flash:.15,trails:0,zoomBlur:.25}}},{id:"synthwave",name:"Synthwave Drive",tags:"synthwave · retro · electro",group:"electronic",swatch:["#ff2a6d","#7700ff","#05d9e8"],patch:{palette:{a:"#05d9e8",b:"#7700ff",c:"#ff2a6d",hueSpeed:0,dropHueShift:0},background:{mode:"grid",speed:.45,scale:.4,detail:.2,twist:.2,brightness:1,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:72,y:-.45,width:1.2,height:.18,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"dust",count:150,size:.4,speed:.3,colorMode:"palette"},text:{font:"Monoton",y:.62,size:.06,spacing:.06,glitch:.1,glow:.7,color:"#ff2a6d",subColor:"#05d9e8",anim:"flicker",animAmount:.7},fx:{bloom:.75,flare:.45,shake:.2,zoomPunch:.25,chromatic:.35,glitch:.1,shockwave:0,flash:.15,scanlines:.25,grain:.12,zoomBlur:.2}}},{id:"nebula",name:"Liquid Nebula",tags:"chill · ambient · melodic",group:"chill",swatch:["#8e2de2","#4a00e0","#00d2ff"],patch:{palette:{a:"#00d2ff",b:"#4a00e0",c:"#8e2de2",hueSpeed:0,dropHueShift:20},background:{mode:"nebula",speed:.25,scale:.4,detail:.6,twist:.3,brightness:1,react:.4},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"oscilloscope",y:-.35,width:.75,height:.1,thickness:.004,colorMode:"palette",kickScale:.2},center:{enabled:!1},particles:{mode:"dust",count:220,size:.6,speed:.25,kickBoost:.3,colorMode:"white"},text:{font:"Syncopate",size:.04,spacing:.25,y:.12,glitch:0,glow:.4,anim:"wave",animAmount:.3},fx:{bloom:.6,shake:.08,zoomPunch:.15,chromatic:.1,glitch:0,shockwave:0,flash:.08,trails:0,grain:.06,dynamics:.3,dreamy:.6,zoomBlur:0}}},{id:"minimal",name:"Minimal Mono",tags:"simple · mirrored bars",group:"simple",swatch:["#ffffff","#9e9e9e","#ffffff"],patch:{palette:{a:"#ffffff",b:"#8a8a8a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.6,detail:.3},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"linear-bars",bars:64,y:-.15,width:.7,height:.2,gap:.45,mirror:!0,colorMode:"mono",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Anton",y:.4,size:.08,spacing:.05,glitch:0,glow:.2,anim:"none"},fx:{bloom:.35,shake:.15,zoomPunch:.2,chromatic:0,glitch:0,shockwave:0,flash:.1,trails:0,grain:.05,vignette:.4,zoomBlur:0}}},{id:"techno",name:"Techno Ridges",tags:"techno · minimal · industrial",group:"electronic",swatch:["#ffffff","#5c5c5c","#ff1744"],patch:{palette:{a:"#ffffff",b:"#7a7a7a",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.62,width:.5,height:.14,thickness:.003,gap:.3,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Space Mono",y:.78,size:.035,spacing:.3,glitch:.2,anim:"flicker",animAmount:.2},fx:{...ee,bloom:.35,strobe:.08,flash:.12,shake:.12,zoomPunch:.15,chromatic:.1,grain:.14,contrast:1.2,vignette:.6,dynamics:.5}}},{id:"deep-house",name:"Deep House Lounge",tags:"house · deep house · nu disco",group:"electronic",swatch:["#4cc9f0","#3a0ca3","#f72585"],patch:{palette:{a:"#4cc9f0",b:"#3a0ca3",c:"#f72585",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.3,scale:.5,detail:.6,brightness:.85,react:.6},overlays:Z,spectrum:{style:"arc",bars:48,radius:.17,height:.12,gap:.4,thickness:.003,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.3,ringGlow:.4,shockRings:.25,wobble:.15,kickScale:.4},particles:{mode:"fireflies",count:90,size:.5,speed:.4,kickBoost:.5,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Montserrat",y:-.62,size:.045,spacing:.2,pulse:.2},fx:{...ee,bloom:.55,zoomPunch:.2,shake:.1,flash:.06,vignette:.5,dynamics:.4}}},{id:"digital-rain",name:"Digital Rain",tags:"drum & bass · neurofunk · cyber",group:"electronic",swatch:["#00ff9c","#00a86b","#d0ffe8"],patch:{palette:{a:"#00ff9c",b:"#00a86b",c:"#d0ffe8",hueSpeed:0,dropHueShift:0},background:{mode:"matrix",speed:.55,scale:.45,detail:.5,brightness:.75,react:.8},overlays:Z,spectrum:{style:"circle-scope",radius:.15,height:.13,thickness:.005,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,shape:"circle",x:0,y:.05,radius:.13,ring:.6,ringGlow:.6,shockRings:.6,wobble:.2},particles:{mode:"none"},text:{font:"Space Mono",y:-.74,size:.042,spacing:.2,glitch:.5,glow:.5,anim:"jitter",animAmount:.3,color:"#d0ffe8",subColor:"#00ff9c"},fx:{bloom:.6,shake:.35,zoomPunch:.35,chromatic:.35,glitch:.4,shockwave:.3,flash:.15,trails:.15,grain:.1,scanlines:.2,cuts:.3,zoomBlur:.3,drift:.2}}},{id:"chiptune",name:"8-Bit Arcade",tags:"chiptune · 8-bit · game music",group:"electronic",swatch:["#29adff","#ff004d","#ffec27"],patch:{palette:{a:"#29adff",b:"#ff004d",c:"#ffec27",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.5,scale:.4,detail:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"blocks",bars:20,x:0,y:-.72,width:.7,height:.28,gap:.2,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0,release:.1},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Press Start 2P",y:.45,size:.055,subSize:.55,spacing:.05,glow:.25,anim:"bounce",animAmount:.5,pulse:.2,color:"#ffec27",subColor:"#ffffff"},fx:{...ee,pixelate:.22,bloom:.4,zoomPunch:.2,flash:.08,scanlines:.25,vignette:.4}}},{id:"lofi-rain",name:"Lo-fi Rain",tags:"lo-fi · chillhop · study beats",group:"chill",swatch:["#f6e7d7","#2a4a6b","#f4a261"],patch:{palette:{a:"#f6e7d7",b:"#2a4a6b",c:"#f4a261",hueSpeed:0,dropHueShift:0},background:{mode:"rain",speed:.35,scale:.5,detail:.6,brightness:.95,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:40,x:0,y:-.82,width:.5,height:.09,gap:.45,mirror:!0,peaks:!1,smooth:.5,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.12,radius:.2,ring:0,ringGlow:.1,shockRings:0,wobble:0,kickScale:.1,spin:0},particles:{mode:"none"},text:{...te,font:"Space Mono",y:-.6,size:.038,spacing:.12,uppercase:!1,color:"#f6e7d7",subColor:"#f4a261",glow:.25},fx:{...ee,vhs:.2,bloom:.3,grain:.08,vignette:.6,saturation:.9,dynamics:.2,zoomPunch:.05}}},{id:"aurora",name:"Northern Lights",tags:"ambient · chillout · cinematic",group:"chill",swatch:["#2bff88","#103a7a","#b04cff"],patch:{palette:{a:"#2bff88",b:"#103a7a",c:"#b04cff",hueSpeed:0,dropHueShift:0},background:{mode:"aurora",speed:.35,scale:.5,detail:.55,twist:.4,brightness:1,react:.6},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.86,width:.9,height:.12,thickness:.002,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:80,size:.25,speed:.2,kickBoost:.3,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Cinzel",y:.12,size:.06,spacing:.25,glow:.35,anim:"wave",animAmount:.15},fx:{...ee,bloom:.55,vignette:.45,dreamy:.25,dynamics:.3,grain:.04}}},{id:"night-sky",name:"Starry Night",tags:"piano · sleep · lullaby",group:"chill",swatch:["#c7d2fe","#312e81","#fde68a"],patch:{palette:{a:"#c7d2fe",b:"#312e81",c:"#fde68a",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.3,scale:.5,detail:.7,brightness:1,react:.4},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.96,width:1,height:.1,thickness:.002,gap:.5,mirror:!1,colorMode:"mono",opacity:.9,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:.35,size:.065,spacing:.04,uppercase:!1,glow:.4,color:"#fdf6e3",subColor:"#c7d2fe"},fx:{...ee,bloom:.5,vignette:.5,dynamics:.25,grain:.04}}},{id:"ocean",name:"Sunset Ocean",tags:"tropical house · summer · chill",group:"chill",swatch:["#ff8c5a","#5b2a86","#ffd29a"],patch:{palette:{a:"#ff8c5a",b:"#5b2a86",c:"#ffd29a",hueSpeed:0,dropHueShift:0},background:{mode:"ocean",speed:.35,scale:.5,detail:.6,twist:.3,brightness:1,react:.5},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.55,width:.8,height:.14,thickness:.003,layers:4,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Pacifico",y:.62,size:.062,spacing:.02,uppercase:!1,glow:.35,color:"#fff4e6",subColor:"#ffd29a",anim:"wave",animAmount:.25},fx:{...ee,bloom:.45,vignette:.4,dynamics:.3,flare:.15}}},{id:"meditation",name:"Mandala",tags:"meditation · yoga · healing",group:"chill",swatch:["#ffb4a2","#6d597a","#e5989b"],patch:{palette:{a:"#ffb4a2",b:"#6d597a",c:"#e5989b",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.15,scale:.4,detail:.5,twist:.4,brightness:.5,react:.3},overlays:Z,spectrum:{style:"petals",bars:72,radius:.12,height:.07,thickness:.002,layers:3,mirror:!0,colorMode:"palette",kickScale:.15,echo:0,release:.3},center:{enabled:!1,x:0,y:.05},particles:{mode:"fireflies",count:70,size:.45,speed:.25,kickBoost:.2,opacity:.7,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:-.82,size:.038,spacing:.3,glow:.3},fx:{...ee,bloom:.5,vignette:.55,dreamy:.2,zoomPunch:.03,dynamics:.2}}},{id:"snowy-night",name:"Snowy Night",tags:"christmas · winter · acoustic",group:"chill",swatch:["#ffd166","#1d3557","#e63946"],patch:{palette:{a:"#ffd166",b:"#1d3557",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.55,detail:.7,brightness:.75,react:.4},overlays:Z,spectrum:{style:"radial-wave",layers:3,radius:.16,height:.09,thickness:.002,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.25,ringGlow:.35,shockRings:.1,wobble:.1,kickScale:.3},particles:{mode:"snow",count:420,size:.45,speed:.35,kickBoost:.3,opacity:.85,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.66,size:.058,spacing:.03,uppercase:!1,color:"#fff8e7",subColor:"#ffd166",glow:.35},fx:{...ee,bloom:.5,vignette:.5,dynamics:.3,zoomPunch:.1}}},{id:"dream-clouds",name:"Dreamy Clouds",tags:"dream pop · indie · bedroom pop",group:"chill",swatch:["#ffafcc","#6a7fdb","#ffe5ec"],patch:{palette:{a:"#ffafcc",b:"#6a7fdb",c:"#ffe5ec",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.3,scale:.45,detail:.55,brightness:.85,react:.3},overlays:{...Z,leaks:.35},spectrum:{style:"center-bars",bars:48,x:0,y:-.55,width:.7,height:.18,gap:.5,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"petals",count:70,size:.6,speed:.4,kickBoost:.3,opacity:.85,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:.3,size:.068,uppercase:!1,spacing:.02,color:"#ffffff",subColor:"#ffe5ec",glow:.3,anim:"wave",animAmount:.3},fx:{...ee,bloom:.35,vignette:.3,dreamy:.3,saturation:1.05,dynamics:.3}}},{id:"acoustic",name:"Acoustic Glow",tags:"acoustic · singer-songwriter · folk",group:"songs",swatch:["#ffcf8b","#7a3e1d","#ff8fa3"],patch:{palette:{a:"#ffcf8b",b:"#7a3e1d",c:"#ff8fa3",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.25,scale:.45,detail:.8,brightness:.9,react:.4},overlays:{...Z,leaks:.55},spectrum:{style:"line",bars:96,x:0,y:-.8,width:.6,height:.1,thickness:.002,mirror:!0,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.15,radius:.18,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.12,spin:0},particles:{mode:"dust",count:110,size:.35,speed:.2,kickBoost:.2,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.52,size:.052,spacing:.02,uppercase:!1,color:"#fff3e0",subColor:"#ffcf8b",glow:.25},fx:{...ee,bloom:.45,grain:.08,vignette:.55,contrast:1,saturation:1,dynamics:.2}}},{id:"jazz",name:"Jazz Lounge",tags:"jazz · soul · blues",group:"songs",swatch:["#e9b872","#6b3e26","#2a9d8f"],patch:{palette:{a:"#e9b872",b:"#6b3e26",c:"#2a9d8f",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.35,detail:.9,brightness:.6,react:.35},overlays:{...Z,smoke:.35},spectrum:{style:"radial-wave",layers:2,radius:.2,height:.08,thickness:.002,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!0,shape:"vinyl",x:0,y:.06,radius:.2,ring:.1,ringGlow:.2,shockRings:.1,wobble:.1,kickScale:.15},particles:{mode:"dust",count:90,size:.3,speed:.15,kickBoost:.2,opacity:.45,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.8,size:.052,spacing:.03,uppercase:!1,color:"#fbe7c6",subColor:"#e9b872",glow:.3},fx:{...ee,oldFilm:.3,bloom:.4,grain:.1,vignette:.65,dynamics:.25,zoomPunch:.06}}},{id:"night-city",name:"Night City",tags:"hip-hop · rap · r&b",group:"songs",swatch:["#ff6b35","#4a1a8c","#f7b801"],patch:{palette:{a:"#ff6b35",b:"#4a1a8c",c:"#f7b801",hueSpeed:0,dropHueShift:0},background:{mode:"city",speed:.4,scale:.5,detail:.5,brightness:1,react:.6},overlays:{...Z,smoke:.15},spectrum:{style:"linear-bars",bars:56,x:0,y:-.92,width:.92,height:.13,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",opacity:.95,kickScale:.3,echo:0},center:{enabled:!0,shape:"square",x:0,y:.2,radius:.17,ring:.15,ringGlow:.35,shockRings:.15,wobble:.2,kickScale:.4},particles:{mode:"rain",count:260,size:.4,speed:.5,kickBoost:0,opacity:.55,colorMode:"white",dropBurst:!1},text:{...te,font:"Permanent Marker",y:-.5,size:.058,spacing:.03,color:"#ffffff",subColor:"#f7b801",glow:.3,pulse:.3,anim:"bounce",animAmount:.3},fx:{...ee,bloom:.5,shake:.25,zoomPunch:.3,flash:.08,chromatic:.12,vignette:.55,grain:.06,zoomBlur:.15,dynamics:.45}}},{id:"rock",name:"Rock Stage",tags:"rock · punk · live",group:"songs",swatch:["#ff3b30","#ffb000","#ffffff"],patch:{palette:{a:"#ff3b30",b:"#ffb000",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.5,detail:.7,twist:.5,brightness:.9,react:.7},overlays:{...Z,smoke:.45,crowd:1,crowdHeight:.3,rays:.25},spectrum:{style:"linear-bars",bars:40,x:0,y:-.41,width:.62,height:.26,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!1,x:0,y:.1},particles:{mode:"sparks",count:250,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Anton",y:-.62,size:.07,spacing:.04,glitch:.15,glow:.4,pulse:.35,anim:"bounce",animAmount:.45,color:"#ffffff",subColor:"#ffcc00"},fx:{bloom:.65,flare:.45,shake:.4,zoomPunch:.35,chromatic:.2,glitch:.1,shockwave:.25,flash:.3,trails:0,grain:.14,contrast:1.15,vignette:.6,cuts:.3,zoomBlur:.25,drift:.3}}},{id:"metal",name:"Metal Storm",tags:"metal · metalcore · hard rock",group:"songs",swatch:["#d0d8ff","#3a0a0a","#ff3300"],patch:{palette:{a:"#9aa3c7",b:"#3a0a0a",c:"#ff3300",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.6,scale:.6,detail:.7,brightness:.5,react:.6},overlays:{...Z,lightning:.9,fire:.45,fireHeight:.15,smoke:.2},spectrum:{style:"radial-bars",bars:60,radius:.15,height:.14,gap:.3,colorMode:"reactive",kickScale:.8,echo:.3,peaks:!1},center:{enabled:!0,shape:"circle",radius:.14,ring:.8,ringGlow:.6,shockRings:.7,wobble:.3},particles:{mode:"embers",count:300,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Metal Mania",y:-.72,size:.075,spacing:.04,uppercase:!1,glitch:.3,glow:.4,color:"#ffffff",subColor:"#ff8a65",anim:"jitter",animAmount:.35},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.35,glitch:.3,shockwave:.5,flash:.35,trails:.05,grain:.2,contrast:1.2,saturation:.9,vignette:.7,cuts:.35,zoomBlur:.4}}},{id:"pop",name:"Pop Party",tags:"pop · k-pop · dance-pop",group:"songs",swatch:["#ff4d9d","#7b2cbf","#ffd23f"],patch:{palette:{a:"#ff4d9d",b:"#7b2cbf",c:"#ffd23f",hueSpeed:0,dropHueShift:40},background:{mode:"shapes",speed:.45,scale:.45,detail:.5,brightness:1,react:.8},overlays:Z,spectrum:{style:"center-bars",bars:36,x:0,y:-.55,width:.75,height:.22,gap:.45,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.2,radius:.15,ring:.5,ringGlow:.4,shockRings:.4,wobble:.6,kickScale:.6},particles:{mode:"confetti",count:300,size:.4,speed:.5,kickBoost:.6,colorMode:"palette",dropBurst:!1},text:{...te,font:"Bungee",y:-.84,size:.048,spacing:.05,glow:.3,pulse:.4,anim:"bounce",animAmount:.6,color:"#ffffff",subColor:"#ffd23f"},fx:{...ee,bloom:.45,zoomPunch:.35,shake:.15,flash:.12,shockwave:.15,vignette:.3,saturation:1.15,dynamics:.4}}},{id:"love",name:"Love Song",tags:"love songs · ballads · r&b",group:"songs",swatch:["#ff4d6d","#7a1838","#ffb3c1"],patch:{palette:{a:"#ff4d6d",b:"#7a1838",c:"#ffb3c1",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.3,brightness:1,react:.35},overlays:{...Z,leaks:.3},spectrum:{style:"radial-wave",layers:3,radius:.16,height:.1,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.3,ringGlow:.5,shockRings:.2,wobble:.2,kickScale:.4},particles:{mode:"hearts",count:50,size:.45,speed:.4,kickBoost:.4,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:-.68,size:.062,spacing:.02,uppercase:!1,color:"#ffffff",subColor:"#ffb3c1",glow:.35,anim:"wave",animAmount:.25},fx:{...ee,bloom:.5,vignette:.5,dreamy:.2,zoomPunch:.12,dynamics:.3}}},{id:"classical",name:"Classical Gold",tags:"classical · orchestral · film score",group:"songs",swatch:["#e9c46a","#8a6a1f","#fff1c1"],patch:{palette:{a:"#e9c46a",b:"#8a6a1f",c:"#fff1c1",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.2,scale:.45,detail:.6,twist:.35,brightness:.7,react:.4},overlays:Z,spectrum:{style:"linear-wave",layers:3,bars:96,x:0,y:-.78,width:.8,height:.08,thickness:.0015,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:120,size:.3,speed:.15,kickBoost:.2,opacity:.55,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:.62,size:.058,spacing:.22,glow:.4,color:"#fff1c1",subColor:"#e9c46a"},fx:{...ee,bloom:.5,vignette:.6,grain:.05,dynamics:.3,dreamy:.15}}},{id:"sunburst",name:"Island Sunburst",tags:"reggae · afrobeats · latin",group:"songs",swatch:["#ffd23f","#1faa59","#e63946"],patch:{palette:{a:"#ffd23f",b:"#1faa59",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"sunburst",speed:.3,scale:.5,detail:.35,twist:.15,brightness:.9,react:.5},overlays:Z,spectrum:{style:"radial-bars",bars:56,radius:.16,height:.12,gap:.35,colorMode:"palette",kickScale:.5,peaks:!1,echo:.3},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.15,ring:.5,ringGlow:.4,shockRings:.3,wobble:.3,kickScale:.5},particles:{mode:"none"},text:{...te,font:"Bungee",y:-.78,size:.048,spacing:.06,glow:.35,pulse:.35,anim:"bounce",animAmount:.45},fx:{...ee,bloom:.4,zoomPunch:.3,shake:.12,flash:.08,vignette:.55,dynamics:.4}}},{id:"podcast",name:"Podcast",tags:"podcast · cover + voice ribbons",group:"voice",swatch:["#7b61ff","#00d4ff","#ff6ec7"],patch:{palette:{a:"#7b61ff",b:"#00d4ff",c:"#ff6ec7",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.75,react:.2},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.36,width:.7,height:.13,thickness:.003,layers:3,mirror:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!0,shape:"square",x:0,y:.3,radius:.18,ring:0,ringGlow:.2,shockRings:0,wobble:0,kickScale:.05,spin:0},particles:{mode:"none"},text:{...te,font:"Montserrat",y:-.72,size:.042,subSize:.7,spacing:.04,uppercase:!1,glow:.15,pulse:0},fx:{...ee,bloom:.35,zoomPunch:0,vignette:.35,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.9,thickness:.004,color:"#ffffff",glow:.4}}},{id:"voice-memo",name:"Voice Memo",tags:"interview · voice note · audiogram",group:"voice",swatch:["#ff375f","#ff9f0a","#ffffff"],patch:{palette:{a:"#ff375f",b:"#ff9f0a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.35,detail:.15,react:.2},overlays:Z,spectrum:{style:"waveform",bars:64,x:0,y:-.15,width:.85,height:.3,gap:.45,mirror:!0,colorMode:"mono",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Montserrat",y:.5,size:.048,subSize:.65,spacing:.03,uppercase:!1,glow:.1,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.3,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.78,thickness:.003,color:"#ff375f",glow:.3}}},{id:"storyteller",name:"Storyteller",tags:"audiobook · spoken word · level rings",group:"voice",swatch:["#f2cc8f","#e07a5f","#81b29a"],patch:{palette:{a:"#f2cc8f",b:"#e07a5f",c:"#81b29a",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.15,scale:.8,detail:.3,brightness:.7,react:.15},overlays:Z,spectrum:{style:"rings",radius:.17,height:.09,thickness:0,gap:.35,layers:4,colorMode:"palette",kickScale:0,echo:0,release:.2},center:{enabled:!0,shape:"circle",x:0,y:.12,radius:.15,ring:0,ringGlow:0,shockRings:0,wobble:0,kickScale:0,spin:0},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:-.66,size:.052,spacing:.02,uppercase:!1,glow:.2,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.45,dynamics:0,buildBoost:0,grain:.04},progress:{enabled:!0,y:-.9,thickness:.003,color:"#f2cc8f",glow:.3}}},{id:"bass-circle",name:"Bass Circle",tags:"popular · circle on cover art",group:"popular",swatch:["#ffffff","#40c4ff","#ff4081"],patch:{palette:{a:"#ffffff",b:"#40c4ff",c:"#ff4081",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"radial-wave",layers:5,radius:.16,height:.12,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.8,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.35,ringGlow:.4,shockRings:.25,wobble:.1,kickScale:.7},particles:{mode:"dust",count:220,size:.35,speed:.4,kickBoost:.9,opacity:.7,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.74,size:.06,spacing:.08,pulse:.3},fx:{...ee,bloom:.5,shake:.55,zoomPunch:.35,chromatic:.12,flash:.08,zoomBlur:.15,vignette:.5,grain:.05,dynamics:.5}}},{id:"label-bars",name:"Label Bars",tags:"popular · smooth white bars",group:"popular",swatch:["#ffffff","#90a4ae","#ffffff"],patch:{palette:{a:"#ffffff",b:"#cfd8dc",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.5,imageDim:.55,imageKickZoom:.25,imageDrift:.25,brightness:.85,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:63,x:0,y:-.05,width:.8,height:.3,thickness:.002,gap:.3,mirror:!1,peaks:!1,smooth:.75,colorMode:"mono",kickScale:.1,echo:0,release:.2},center:{enabled:!1},particles:{mode:"dust",count:140,size:.3,speed:.3,kickBoost:.4,opacity:.55,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.32,size:.07,spacing:.04},fx:{...ee,bloom:.25,shake:.12}}},{id:"scifi-hud",name:"Sci-Fi HUD",tags:"popular · HUD circle",group:"popular",swatch:["#00e5ff","#1de9b6","#ff9100"],patch:{palette:{a:"#00e5ff",b:"#1de9b6",c:"#ff9100",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.3,scale:.5,detail:.3,brightness:.35,react:.4},overlays:Z,spectrum:{style:"hud",bars:96,radius:.15,height:.13,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.02,radius:.12,ring:.2,ringGlow:.3,shockRings:0,wobble:0,kickScale:.3},particles:{mode:"dust",count:120,size:.25,speed:.3,kickBoost:.4,opacity:.5,dropBurst:!1},text:{...te,font:"Orbitron",y:-.8,size:.045,spacing:.22,glow:.45,anim:"flicker",animAmount:.25},fx:{...ee,bloom:.6,chromatic:.12,scanlines:.2,glitch:.06,shake:.1,grain:.05,vignette:.55}}},{id:"liquid-orb",name:"Liquid Orb",tags:"popular · organic blob",group:"popular",swatch:["#b388ff","#ff4081","#18ffff"],patch:{palette:{a:"#b388ff",b:"#ff4081",c:"#18ffff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.7,detail:.3,brightness:.55,react:.3},overlays:Z,spectrum:{style:"blob",radius:.16,height:.1,layers:3,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!1,x:0,y:.06},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.78,size:.055,spacing:.1},fx:{...ee,bloom:.5,zoomPunch:.1,vignette:.45}}},{id:"particle-sphere",name:"Particle Sphere",tags:"popular · 3D sphere",group:"popular",swatch:["#00e5ff","#2979ff","#e040fb"],patch:{palette:{a:"#00e5ff",b:"#2979ff",c:"#e040fb",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.5,detail:.2,react:.4},overlays:Z,spectrum:{style:"none",radius:.15},center:{enabled:!1,x:0,y:.05},particles:{mode:"sphere",count:1800,size:.4,speed:.4,kickBoost:.6,opacity:.9,colorMode:"palette",dropBurst:!0},text:{...te,font:"Michroma",y:-.82,size:.04,spacing:.22},fx:{...ee,bloom:.6,trails:0,zoomPunch:.15,vignette:.5}}},{id:"retro-vhs",name:"Retro VHS",tags:"popular · lo-fi tape",group:"popular",swatch:["#ff8a65","#ffd180","#80deea"],patch:{palette:{a:"#ff8a65",b:"#ffd180",c:"#80deea",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.4,brightness:.8,react:.3},overlays:Z,spectrum:{style:"linear-bars",bars:48,x:0,y:-.8,width:.6,height:.14,gap:.4,mirror:!0,peaks:!1,smooth:.4,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!0,shape:"square",x:0,y:.18,radius:.17,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.15},particles:{mode:"dust",count:80,size:.3,speed:.2,kickBoost:.2,opacity:.4,dropBurst:!1},text:{...te,font:"Teko",y:-.42,size:.06,spacing:.06},fx:{...ee,vhs:.65,bloom:.35,grain:.1,vignette:.6,saturation:.9,contrast:1.05}}},{id:"feedback-trip",name:"Feedback Trip",tags:"popular · psychedelic",group:"popular",swatch:["#ff00aa","#00e5ff","#ffea00"],patch:{palette:{a:"#ff00aa",b:"#00e5ff",c:"#ffea00",hueSpeed:12,dropHueShift:60},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"circle-scope",radius:.12,height:.12,thickness:.004,colorMode:"rainbow",kickScale:.5,echo:0},center:{enabled:!1,x:0,y:0},particles:{mode:"none"},text:{...te,font:"Monoton",y:-.8,size:.05,spacing:.1,anim:"wave",animAmount:.4},fx:{...ee,trails:.95,trailZoom:.7,trailSpin:.35,bloom:.55,zoomPunch:.15,saturation:1.25,vignette:.5}}},{id:"clean-bars",name:"Clean Bars",tags:"simple · cover art + bars",group:"simple",swatch:["#4fc3f7","#ffffff","#b388ff"],patch:{palette:{a:"#4fc3f7",b:"#e3f2fd",c:"#b388ff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.6,detail:.3,brightness:.9,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:64,x:0,y:-.8,width:.78,height:.19,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!0,shape:"square",x:0,y:.22,radius:.15,ring:.12,ringGlow:.2,shockRings:0,wobble:0,kickScale:.2,spin:0},particles:{mode:"dust",count:90,size:.3,speed:.25,kickBoost:.2,opacity:.45,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.34,size:.05,spacing:.08},fx:ee}},{id:"audiogram",name:"Audiogram",tags:"simple · centre bars",group:"simple",swatch:["#18ffff","#2979ff","#d500f9"],patch:{palette:{a:"#18ffff",b:"#2979ff",c:"#d500f9",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.2,brightness:.85,react:.35},overlays:Z,spectrum:{style:"center-bars",bars:56,x:0,y:-.12,width:.8,height:.32,gap:.45,mirror:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:.56,size:.07,spacing:.06},fx:ee}},{id:"led",name:"Hi-Fi LED",tags:"simple · LED equalizer",group:"simple",swatch:["#00e676","#ffea00","#ff1744"],patch:{palette:{a:"#00e676",b:"#ffea00",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.45,detail:.2,react:.3},overlays:Z,spectrum:{style:"blocks",bars:28,x:0,y:-.62,width:.74,height:.3,gap:.22,mirror:!1,peaks:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.62,size:.045,spacing:.18},fx:{...ee,bloom:.4}}},{id:"dot-matrix",name:"Dot Matrix",tags:"simple · dots",group:"simple",swatch:["#ff6e40","#ff4081","#ffd740"],patch:{palette:{a:"#ff6e40",b:"#ff4081",c:"#ffd740",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.8,detail:.25,brightness:.75,react:.35},overlays:Z,spectrum:{style:"dots",bars:40,x:0,y:-.05,width:.8,height:.42,gap:.3,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Anton",y:.72,size:.055,spacing:.08},fx:ee}},{id:"thin-line",name:"Thin Line",tags:"simple · line spectrum",group:"simple",swatch:["#ffffff","#64ffda","#82b1ff"],patch:{palette:{a:"#64ffda",b:"#ffffff",c:"#82b1ff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.55,detail:.2,react:.3},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.4,width:.86,height:.3,thickness:.003,mirror:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.5,size:.04,spacing:.2},fx:{...ee,bloom:.45}}},{id:"spectrogram",name:"Spectrogram",tags:"simple · frequencies over time",group:"simple",swatch:["#ff7b00","#5a189a","#ffe66d"],patch:{palette:{a:"#ff7b00",b:"#5a189a",c:"#ffe66d",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.1,react:.2},overlays:Z,spectrum:{style:"spectrogram",bars:96,x:0,y:-.55,width:.9,height:.3,mirror:!1,colorMode:"palette",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.72,size:.04,spacing:.2},fx:{...ee,bloom:.3}}},{id:"arc-bars",name:"Arc",tags:"simple · half-circle bars",group:"simple",swatch:["#80ffdb","#5390d9","#7400b8"],patch:{palette:{a:"#80ffdb",b:"#5390d9",c:"#7400b8",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.8,react:.3},overlays:Z,spectrum:{style:"arc",bars:40,radius:.24,height:.16,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1,x:0,y:-.35},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.26,size:.06,spacing:.06},fx:ee}}];function Or(e,t){const n=pc(Lo(),t.patch);return n.name=e.name,n.meta={...e.meta},n.sync={...e.sync},n.export={...e.export},n.background.imageId=e.background.imageId,n.center.imageId=e.center.imageId,n.watermark={...e.watermark},n.lyrics={...e.lyrics,cues:e.lyrics.cues},n.text.intro=e.text.intro,n}const bg=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffe2a0","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#f72585","#7209b7","#4cc9f0"],["#00ff9c","#00b8ff","#d600ff"],["#ff7b00","#ff0054","#ffffff"]];function Sg(e){const t=a=>a[Math.floor(Math.random()*a.length)],n=Or(e,t(ms)),o=t(bg);n.palette.a=o[0],n.palette.b=o[1],n.palette.c=o[2];const r=(a,s=.25)=>Math.min(1,Math.max(0,a+(Math.random()-.5)*s));return n.background.speed=r(n.background.speed),n.background.scale=r(n.background.scale),n.background.detail=r(n.background.detail,.5),n.background.twist=r(n.background.twist,.5),n.fx.shake=r(n.fx.shake,.2),n}function _u(e){const t=/(\d+):(\d+):(\d+)[,.](\d+)/.exec(e);return t?+t[1]*3600+ +t[2]*60+ +t[3]+ +t[4].padEnd(3,"0").slice(0,3)/1e3:NaN}function Mg(e){const t=[];for(const n of e.replace(/\r/g,"").split(/\n\s*\n/)){const o=n.split(`
`).filter(d=>d.trim()!==""),r=o.findIndex(d=>d.includes("-->"));if(r<0)continue;const[a,s]=o[r].split("-->"),l=_u(a),u=_u(s),f=o.slice(r+1).join(`
`).replace(/<[^>]+>/g,"").trim();Number.isFinite(l)&&Number.isFinite(u)&&f&&t.push({start:l,end:u,text:f})}return t.sort((n,o)=>n.start-o.start)}function Cg(e){const t=[];let n=0;for(const r of e.replace(/\r/g,"").split(`
`)){const a=/^\[offset:\s*([+-]?\d+)\]/i.exec(r);a&&(n=+a[1]/1e3);const s=[...r.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];if(!s.length)continue;const l=r.replace(/\[[^\]]*\]/g,"").replace(/<\d+:\d+(?:\.\d+)?>/g,"").trim();for(const u of s)t.push({t:+u[1]*60+ +u[2],text:l})}t.sort((r,a)=>r.t-a.t);const o=[];for(let r=0;r<t.length;r++){if(!t[r].text)continue;const a=t[r+1]?.t??t[r].t+4,s=Math.max(0,t[r].t-n);o.push({start:s,end:Math.min(a-n,s+8),text:t[r].text})}return o}function Tg(e,t){return/\.lrc$/i.test(e)||/^\s*\[\d+:\d+/m.test(t)&&!t.includes("-->")?Cg(t):Mg(t)}function Eg(e,t){for(const n of e){if(t>=n.start&&t<n.end)return n;if(n.start>t)break}return null}class Rd{constructor(t,n=!1,o=!0){this.trackHistory=n,this.deep=o,this.state=t}state;listeners=new Set;undoStack=[];redoStack=[];lastCommit=0;pendingBase=null;get=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>this.listeners.delete(t));emit(){this.listeners.forEach(t=>t())}remember(t){if(!this.trackHistory)return;const n=Date.now();(!this.pendingBase||n-this.lastCommit>600)&&(this.undoStack.push(t),this.undoStack.length>100&&this.undoStack.shift(),this.redoStack=[]),this.pendingBase=t,this.lastCommit=n}set(t,n=!0){t!==this.state&&(n&&this.remember(this.state),this.state=t,this.emit())}update(t,n=!0){const o=this.deep?structuredClone(this.state):{...this.state};t(o),this.set(o,n)}undo(){const t=this.undoStack.pop();t&&(this.redoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}redo(){const t=this.redoStack.pop();t&&(this.undoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}}const Q=new Rd(Lo(),!0);function ae(e){return q.useSyncExternalStore(Q.subscribe,()=>e(Q.get()))}function ge(e,t){return q.useSyncExternalStore(e.subscribe,()=>t(e.get()))}function Ie(e,t){Q.update(n=>{const o=e.split(".");let r=n;for(let a=0;a<o.length-1;a++)r=r[o[a]];r[o[o.length-1]]=t})}function Ad(e,t){let n=e;for(const o of t.split("."))n=n?.[o];return n}const Rg=""+new URL("demo-0Jm8UynK.mp3",import.meta.url).href,V=new Rd({track:null,stage:"idle",progress:0,message:"",env:null,interp:null,playing:!1,exporting:!1,tab:"look",toast:null},!1,!1),oe=new cg;let Bd=null,zr=null,li=[],Qo=0;oe.onEnded=()=>V.update(e=>void(e.playing=!1),!1);function Fu(){return Bd}function Pd(){return li}function Ag(){return zr}function Ye(e,t="info"){V.update(n=>void(n.toast={text:e,kind:t,id:Date.now()}),!1)}function jd(e,t){return wd(uc(e,Ld(t)),t.sync.addedDrops??[],t.sync.removedDrops??[])}function zd(e){return JSON.stringify([Ld(e),e.sync.addedDrops,e.sync.removedDrops])}function Ld(e){return{...ps,sensitivity:e.sync.sensitivity,bpmOverride:e.sync.bpmOverride,beatOffsetMs:e.sync.beatOffsetMs}}function Lr(e){return{...Zn,kickDecay:e.sync.kickDecay,spectrumRelease:e.spectrum.release,spectrum:{bars:Math.max(8,Math.min(256,Math.round(e.spectrum.bars))),minHz:e.spectrum.minHz,maxHz:e.spectrum.maxHz,gainDb:e.spectrum.gainDb,rangeDb:Math.max(10,e.spectrum.rangeDb),tiltDb:e.spectrum.tiltDb}}}function Bg(e){const t=e.replace(/\.[a-z0-9]{2,5}$/i,"").replace(/_/g," ").replace(/^\s*\d{1,3}\s*[.)\-–]\s*/,"").trim(),n=/^(.+?)\s+[-–—]\s+(.+)$/.exec(t);return n?{artist:n[1].trim(),title:n[2].trim()}:t?{artist:"",title:t}:null}async function gs(e,t,n={}){const o=++Qo;e.size>250*1024*1024&&Ye("Very large file: long DJ mixes can run out of browser memory. Tracks under ~20 minutes work best."),oe.pause(),V.update(r=>{r.stage="decoding",r.progress=0,r.message=`Decoding ${t}…`,r.playing=!1},!1);try{const r=await rg(e);if(o!==Qo)return;V.update(l=>{l.stage="analyzing",l.message="Analysing kicks, tempo and drops…"},!1);const a=await sg(r,l=>{o===Qo&&V.update(u=>void(u.progress=l),!1)});if(o!==Qo)return;Bd=r,li=Array.from({length:r.numberOfChannels},(l,u)=>r.getChannelData(u)),zr=new fc({channels:li,sampleRate:r.sampleRate,duration:r.duration});const s=jd(a,Q.get());if(zr.setAnalysis(a,s),oe.load(r),ii=zd(Q.get()),V.update(l=>{l.track={name:t,duration:r.duration,sampleRate:r.sampleRate,channels:r.numberOfChannels,isDemo:!!n.isDemo},l.stage="ready",l.progress=1,l.message="",l.env=a,l.interp=s},!1),n.autoMeta){const l=Bg(t);l&&Q.update(u=>{l.artist&&(u.meta.artist=l.artist),u.meta.title=l.title,u.export.rangeStart=null,u.export.rangeEnd=null,u.sync.addedDrops=[],u.sync.removedDrops=[],u.lyrics.cues=[]})}n.persist&&e.size<80*1024*1024&&Td("kv","lastAudio",{blob:e,name:t}).catch(()=>{})}catch(r){if(console.error(r),o!==Qo)return;V.update(a=>{a.stage="error",a.message=`Could not load "${t}": ${r instanceof Error?r.message:String(r)}`},!1),Ye(`Could not decode ${t}. Try MP3, WAV, FLAC, OGG or M4A.`,"error")}}async function Nd(){const t=await(await fetch(Rg)).blob();await gs(t,"Canvasbeats demo (150 BPM)",{isDemo:!0})}let ii="";Q.subscribe(()=>{const e=V.get();if(!e.env)return;const t=zd(Q.get());if(t===ii)return;ii=t;const n=jd(e.env,Q.get());zr?.setAnalysis(e.env,n),V.update(o=>void(o.interp=n),!1)});async function mc(){oe.hasAudio&&(oe.playing?(oe.pause(),V.update(e=>void(e.playing=!1),!1)):(await oe.play(),V.update(e=>void(e.playing=!0),!1)))}function xn(e){oe.seek(e),zr?.reset()}const Dd="canvasbeats.project.v2";let Iu,Hu=!1,Ou=!1;function Pg(){Hu||(Hu=!0,Q.subscribe(()=>{window.clearTimeout(Iu),Iu=window.setTimeout(()=>{try{localStorage.setItem(Dd,JSON.stringify(Q.get()))}catch{}},400)}))}async function jg(){if(Ou)return;Ou=!0;let e=null;try{const n=localStorage.getItem(Dd);n&&(e=Ed(JSON.parse(n)))}catch{e=null}e?(await Le.restore([e.background.imageId,e.center.imageId,e.watermark.imageId,e.text.font.startsWith("Custom ")?e.text.font.slice(7):null]),Q.set(e,!1)):Q.set(Or(Lo(),ms[0]),!1);const t=await Cd("kv","lastAudio").catch(()=>{});t?.blob?await gs(t.blob,t.name,{persist:!1}):await Nd()}async function _d(e){const t=Tg(e.name,await e.text());if(!t.length){Ye(`No timed lines found in ${e.name}.`,"error");return}Ie("lyrics.cues",t),Ye(`Loaded ${t.length} lyric lines.`)}function zg(e){const t=V.get();if(!t.interp)return;const n=t.interp,o=60/n.bpm*4,r=Array.from(n.drops).find(a=>Math.abs(a-e)<o*.5);Q.update(a=>{const s=a.sync.addedDrops??[],l=a.sync.removedDrops??[];if(r!==void 0){const u=s.findIndex(f=>Math.abs(f-r)<o*.5);u>=0?s.splice(u,1):l.push(r)}else{let u=e,f=1/0;for(let p=n.downbeat;p<n.beats.length;p+=4){const g=Math.abs(n.beats[p]-e);g<f&&(f=g,u=n.beats[p])}const d=l.findIndex(p=>Math.abs(p-u)<o*.5);d>=0?l.splice(d,1):s.push(u)}a.sync.addedDrops=s,a.sync.removedDrops=l})}function Lg(){return typeof window<"u"&&"VideoEncoder"in window&&"VideoFrame"in window}const Ng={standard:.1,high:.16,max:.25};function Fd(e){const t=e.width*e.height*e.fps*Ng[e.quality];return Math.round(Math.min(12e7,Math.max(4e6,t)))}function Dg(e,t,n){const o=n==="mp4"?32e4:256e3;return(Fd(e)+o)*t/8}function Id(){const e=window.claude;return e&&typeof e.use=="function"?e:null}function Hd(){return Id()!==null}function _g(){try{return window.self!==window.top}catch{return!0}}let tl=null;function Od(){const e=Id();return e?(tl||(tl=e.use("downloads").catch(()=>null)),tl):Promise.resolve(null)}async function ci(e,t){if(Hd()){const r=await Od();if(!r)return{ok:!1,declined:!1,message:"Saving files is not available in this view. Open the artifact in a browser on a computer to save it."};try{return await r.save({filename:t,data:e}),{ok:!0}}catch(a){const s=a?.code??"unavailable";return s==="declined"?{ok:!1,declined:!0,message:"Save cancelled."}:s==="rate_limited"?{ok:!1,declined:!1,message:"Another save is still waiting for confirmation. Try again in a moment."}:s==="host_unavailable"?{ok:!1,declined:!1,message:"This app cannot save files. Open the artifact in a browser or on a computer to save it."}:s==="too_large"?{ok:!1,declined:!1,message:"The file is too large to save here. Try a shorter range or a lower resolution."}:{ok:!1,declined:!1,message:`The file could not be saved (${s}).`}}}const n=URL.createObjectURL(e),o=document.createElement("a");return o.href=n,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4),{ok:!0}}function Ud(e){return(e||"canvasbeats").replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g," ").trim().slice(0,120)||"canvasbeats"}function Fg(e){const t=[e.background.imageId,e.center.imageId,e.watermark.imageId];return e.text.font.startsWith("Custom ")&&t.push(e.text.font.slice(7)),t}async function Ig(e){const t={app:"canvasbeats",format:2,project:e,assets:await Le.embed(Fg(e))};return JSON.stringify(t)}async function Hg(e){const t=JSON.parse(e);return t&&t.app==="canvasbeats"&&t.format===2?(await Le.loadEmbedded(t.assets??[]),Ed(t.project)):Og(t)}async function Og(e){const t=Lo(),n=e?.text;n?.textInput&&(t.meta.artist=String(n.textInput)),t.meta.title="",typeof n?.fontColor=="string"&&(t.text.color=n.fontColor);const o=e?.background;if(typeof o?.backgroundImage=="string"&&o.backgroundImage.startsWith("data:")){const a=await(await fetch(o.backgroundImage)).blob();t.background.imageId=await Le.add(a,"background"),t.background.mode="image"}typeof o?.backgroundColor=="string"&&/^#[0-9a-f]{6}$/i.test(o.backgroundColor)&&(t.palette.b=o.backgroundColor);const r=e?.simpleBars;return typeof r?.barColor=="string"&&/^#[0-9a-f]{6}$/i.test(r.barColor)&&(t.palette.a=r.barColor),t}const qd=["image","stage","tunnel","warp","lasers","hex","grid","nebula","plasma","kaleido","matrix","sunburst","city","aurora","stars","ocean","clouds","rain","bokeh","silk","shapes","gradient","void"],Ug=["radial-bars","radial-wave","hud","blob","petals","arc","rings","linear-bars","center-bars","blocks","dots","line","linear-wave","ribbons","waveform","ridges","spectrogram","terrain","oscilloscope","circle-scope","none"],qg=["none","warp","embers","dust","sparks","orbit","confetti","sphere","snow","rain","bubbles","fireflies","petals","hearts","notes"],Nn={"720p":{w:1280,h:720,label:"720p HD (16:9)"},"1080p":{w:1920,h:1080,label:"1080p Full HD (16:9)"},"1440p":{w:2560,h:1440,label:"1440p QHD (16:9)"},"2160p":{w:3840,h:2160,label:"4K UHD (16:9)"},short:{w:1080,h:1920,label:"Shorts / TikTok / Reels (9:16)"},square:{w:1080,h:1080,label:"Square (1:1)"},portrait:{w:1080,h:1350,label:"Instagram portrait (4:5)"}};function nl(e){let t=(e||"#000000").replace("#","").trim();t.length===3&&(t=t.split("").map(o=>o+o).join(""));const n=parseInt(t.slice(0,6),16);return Number.isNaN(n)?[0,0,0]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function $g([e,t,n],o){if(!o)return[e,t,n];const r=Math.max(e,t,n),a=Math.min(e,t,n),s=r,l=r-a,u=r===0?0:l/r;let f=0;l!==0&&(r===e?f=((t-n)/l+(t<n?6:0))/6:r===t?f=((n-e)/l+2)/6:f=((e-t)/l+4)/6),f=((f+o/360)%1+1)%1;const d=Math.floor(f*6),p=f*6-d,g=s*(1-u),y=s*(1-p*u),x=s*(1-(1-p)*u);switch(d%6){case 0:return[s,x,g];case 1:return[y,s,g];case 2:return[g,s,x];case 3:return[g,y,s];case 4:return[x,g,s];default:return[s,g,y]}}function ol(e,t=0){const n=Math.floor(e),o=e-n,r=s=>{const l=Math.sin((s+t*101.3)*127.1)*43758.5453;return(l-Math.floor(l))*2-1},a=o*o*(3-2*o);return r(n)*(1-a)+r(n+1)*a}function Xt(e){const t=Math.sin(e*91.345+47.853)*43758.5453;return t-Math.floor(t)}const Uu=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}`;class qu{constructor(t,n,o,r="program"){this.gl=t;const a=$u(t,t.VERTEX_SHADER,n,r),s=$u(t,t.FRAGMENT_SHADER,o,r),l=t.createProgram();if(t.attachShader(l,a),t.attachShader(l,s),t.linkProgram(l),t.deleteShader(a),t.deleteShader(s),!t.getProgramParameter(l,t.LINK_STATUS)){const u=t.getProgramInfoLog(l);throw t.deleteProgram(l),new Error(`[${r}] link failed: ${u}`)}this.program=l}program;locations=new Map;textureUnit=0;use(){return this.gl.useProgram(this.program),this.textureUnit=0,this}loc(t){let n=this.locations.get(t);return n===void 0&&(n=this.gl.getUniformLocation(this.program,t),this.locations.set(t,n)),n}f(t,n){const o=this.loc(t);return o&&this.gl.uniform1f(o,n),this}i(t,n){const o=this.loc(t);return o&&this.gl.uniform1i(o,n),this}v2(t,n,o){const r=this.loc(t);return r&&this.gl.uniform2f(r,n,o),this}v3(t,n){const o=this.loc(t);return o&&this.gl.uniform3f(o,n[0],n[1],n[2]),this}v4(t,n,o,r,a){const s=this.loc(t);return s&&this.gl.uniform4f(s,n,o,r,a),this}v4arr(t,n){const o=this.loc(t);return o&&this.gl.uniform4fv(o,n),this}tex(t,n){const o=this.loc(t);if(!o)return this;const r=this.textureUnit++;return this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,n),this.gl.uniform1i(o,r),this}dispose(){this.gl.deleteProgram(this.program)}}function $u(e,t,n,o){const r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(r)??"",s=n.split(`
`),l=/ERROR: \d+:(\d+)/.exec(a),u=l?parseInt(l[1],10):-1,f=u>0?s.slice(Math.max(0,u-3),u+2).join(`
`):"";throw e.deleteShader(r),new Error(`[${o}] ${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${a}
${f}`)}return r}class Yt{constructor(t,n,o,r){this.gl=t,this.fmt=n,this.texture=t.createTexture(),this.fbo=t.createFramebuffer(),this.resize(o,r)}texture;fbo;width=0;height=0;resize(t,n){if(t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n)),t===this.width&&n===this.height)return;const o=this.gl;this.width=t,this.height=n,o.bindTexture(o.TEXTURE_2D,this.texture),o.texImage2D(o.TEXTURE_2D,0,this.fmt.internal,t,n,0,this.fmt.format,this.fmt.type,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,this.fbo),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,this.texture,0),o.bindFramebuffer(o.FRAMEBUFFER,null)}bind(){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height)}dispose(){this.gl.deleteTexture(this.texture),this.gl.deleteFramebuffer(this.fbo)}}function Vg(e){return e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")?{internal:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function Wg(e){const t=e.createVertexArray();e.bindVertexArray(t);const n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}function Qn(e,t,n,o=e.LINEAR){const r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.R16F,t,n,0,e.RED,e.FLOAT,new Float32Array(t*n)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),r}const Me=4e3,nr=8,Vu=0,Wu=1;class Kg{data=new Float32Array(Me*nr);count=0;x=new Float32Array(Me);y=new Float32Array(Me);vx=new Float32Array(Me);vy=new Float32Array(Me);life=new Float32Array(Me);maxLife=new Float32Array(Me);size=new Float32Array(Me);seed=new Float32Array(Me);colT=new Float32Array(Me);rot=new Float32Array(Me);spinV=new Float32Array(Me);kind=new Uint8Array(Me);aux=new Float32Array(Me);alive=0;rng=zu(1);mode="none";spawnAcc=0;time=0;sphereRot=0;prefilled=!1;reset(t=1){this.rng=zu(t),this.alive=0,this.spawnAcc=0,this.time=0,this.sphereRot=0,this.prefilled=!1,this.count=0}spawn(t=Vu){if(this.alive>=Me)return-1;const n=this.alive++;return this.seed[n]=this.rng(),this.colT[n]=this.rng(),this.life[n]=0,this.kind[n]=t,this.rot[n]=0,this.spinV[n]=0,this.aux[n]=0,n}kill(t){const n=--this.alive;t!==n&&(this.x[t]=this.x[n],this.y[t]=this.y[n],this.vx[t]=this.vx[n],this.vy[t]=this.vy[n],this.life[t]=this.life[n],this.maxLife[t]=this.maxLife[n],this.size[t]=this.size[n],this.seed[t]=this.seed[n],this.colT[t]=this.colT[n],this.rot[t]=this.rot[n],this.spinV[t]=this.spinV[n],this.kind[t]=this.kind[n],this.aux[t]=this.aux[n])}prefill(t){return this.prefilled?0:(this.prefilled=!0,Math.round(t*.45))}modeCount(){let t=0;for(let n=0;n<this.alive;n++)this.kind[n]===Vu&&t++;return t}spark(t,n,o,r,a){const s=this.spawn(Wu);if(s<0)return;const l=this.rng,u=l()*Math.PI*2;this.x[s]=t+Math.cos(u)*o,this.y[s]=n+Math.sin(u)*o;const f=r*(.35+l()*.9);this.vx[s]=Math.cos(u)*f,this.vy[s]=Math.sin(u)*f,this.size[s]=.0012+l()*.0022,this.maxLife[s]=a*(.6+l()*.8)}confetti(t,n,o,r){const a=this.spawn();if(a<0)return;const s=this.rng;this.x[a]=t,this.y[a]=n,this.vx[a]=o,this.vy[a]=r,this.size[a]=.0065+s()*.006,this.maxLife[a]=5+s()*4,this.rot[a]=s()*Math.PI*2,this.spinV[a]=(s()-.5)*14}sphere(t,n,o,r,a,s,l,u,f,d){this.sphereRot+=a*(.12+.5*o.speed)*(1+f*2.5);const p=this.sphereRot,g=.45+.2*Math.sin(this.time*.17),y=Math.cos(p),x=Math.sin(p),M=Math.cos(g),w=Math.sin(g),v=r.spectrum,c=v.length,h=u*1.6*(1+.1*f),m=Math.PI*(3-Math.sqrt(5)),k=3.2;for(let b=0;b<n;b++){const C=1-2*(b+.5)/n,S=Math.sqrt(Math.max(0,1-C*C)),A=b*m,T=Math.abs(C),N=c?v[Math.min(c-1,Math.floor(T*(c-1)))]:0,P=1+.55*Math.pow(N,1.4)+.03*Math.sin(A*3+this.time*2),D=Math.cos(A)*S*P,$=C*P,X=Math.sin(A)*S*P,K=D*y+X*x,F=-D*x+X*y,B=$*M-F*w,_=$*w+F*M,U=k/(k+_),E=Math.min(1,Math.max(.08,.5-_*.35)),j=b*8;t[j]=s+K*h*U,t[j+1]=l+B*h*U,t[j+2]=(.0016+.0035*N)*d*U,t[j+3]=o.opacity*E*(.55+.45*N+.3*f),t[j+4]=1,t[j+5]=0,t[j+6]=0,t[j+7]=T}return n}update(t,n,o,r,a,s,l,u,f){if(n.mode!==this.mode&&(this.reset(),this.mode=n.mode),n.mode==="none"){this.count=0;return}t=Math.min(Math.max(t,0),.1),this.time+=t;const d=this.rng,p=Math.min(Me-400,Math.max(0,Math.round(n.count))),g=.25+1.5*n.speed,y=o.kick*n.kickBoost*f,x=.4+1.6*n.size;if(n.mode==="warp"||n.mode==="dust"||n.mode==="orbit"||n.mode==="snow"||n.mode==="rain"||n.mode==="fireflies"){const c=this.modeCount();let h=Math.min(p-c,Math.ceil(p*t*3)+2);for(;h-- >0;){const m=this.spawn();if(m<0)break;if(n.mode==="warp"){const k=d()*Math.PI*2,b=.01+d()*.12;this.x[m]=s+Math.cos(k)*b,this.y[m]=l+Math.sin(k)*b;const C=.04+d()*.08;this.vx[m]=Math.cos(k)*C,this.vy[m]=Math.sin(k)*C,this.size[m]=.0012+d()*.0025,this.maxLife[m]=1e9}else if(n.mode==="dust"){this.x[m]=(d()*2-1)*r,this.y[m]=(d()*2-1)*a;const k=d()*Math.PI*2,b=.004+d()*.012;this.vx[m]=Math.cos(k)*b,this.vy[m]=Math.sin(k)*b,this.size[m]=.002+Math.pow(d(),3)*.012,this.maxLife[m]=5+d()*8}else if(n.mode==="snow"){const k=d();this.aux[m]=k,this.x[m]=(d()*2-1)*r*1.1,this.y[m]=(d()*2-1)*a*1.1,this.vx[m]=(d()-.5)*.01,this.vy[m]=-(.025+.06*k),this.size[m]=.0016+k*k*.0045+d()*8e-4,this.rot[m]=d()*Math.PI*2,this.spinV[m]=(d()-.5)*.8,this.maxLife[m]=1e9}else if(n.mode==="rain"){const k=d();this.aux[m]=k,this.x[m]=(d()*2-1)*r*1.2,this.y[m]=(d()*2-1)*a*1.1,this.vy[m]=-(.9+.9*k),this.vx[m]=this.vy[m]*.12,this.size[m]=7e-4+9e-4*k,this.maxLife[m]=1e9}else n.mode==="fireflies"?(this.aux[m]=d(),this.x[m]=(d()*2-1)*r,this.y[m]=(d()*2-1)*a,this.size[m]=.0016+d()*.002,this.maxLife[m]=1e9):(this.vx[m]=u*(1.12+Math.pow(d(),1.5)*1.9),this.vy[m]=d()*Math.PI*2,this.spinV[m]=(.25+d()*.6)*(1.25-(this.vx[m]/u-1.12)*.3),this.size[m]=.0012+d()*.0026,this.maxLife[m]=1e9)}}else if(n.mode==="embers")for(this.spawnAcc+=p/4.5*t*(1+y*1.5);this.spawnAcc>=1;){this.spawnAcc-=1;const c=this.spawn();if(c<0)break;this.x[c]=(d()*2-1)*r*1.05,this.y[c]=-a-.02-d()*.05,this.vx[c]=(d()-.5)*.03,this.vy[c]=.05+d()*.12,this.size[c]=.0015+d()*.0035,this.maxLife[c]=3+d()*4}else if(n.mode==="sparks"){this.spawnAcc+=p*.15*t;let c=o.kickHit>0?Math.round(p*.22*o.kickHit*(.4+.6*n.kickBoost)*f):0;for(o.dropHit>0&&(c+=Math.round(p*.6));this.spawnAcc>=1||c>0;){c>0?c--:this.spawnAcc-=1;const h=this.spawn();if(h<0)break;const m=d()*Math.PI*2;this.x[h]=s+Math.cos(m)*u,this.y[h]=l+Math.sin(m)*u;const k=.15+d()*.55;this.vx[h]=Math.cos(m)*k,this.vy[h]=Math.sin(m)*k,this.size[h]=.0012+d()*.002,this.maxLife[h]=.5+d()*.9}}else if(n.mode==="bubbles"){this.spawnAcc+=p/7*t*(1+y);let c=this.prefill(p);for(;this.spawnAcc>=1||c>0;){const h=c>0;h?c--:this.spawnAcc-=1;const m=this.spawn();if(m<0)break;const k=d();this.aux[m]=k,this.x[m]=(d()*2-1)*r,this.y[m]=h?(d()*2-1)*a:-a-.03,this.vx[m]=0,this.vy[m]=.03+.06*k+d()*.02,this.size[m]=.004+k*k*.011,this.maxLife[m]=5+d()*9,h&&(this.life[m]=d()*this.maxLife[m]*.6)}}else if(n.mode==="petals"){this.spawnAcc+=p/9*t;let c=this.prefill(p);for(;this.spawnAcc>=1||c>0;){const h=c>0;h?c--:this.spawnAcc-=1;const m=this.spawn();if(m<0)break;this.x[m]=h?(d()*2-1)*r*1.1:(d()*2.4-1.4)*r,this.y[m]=h?(d()*2-1)*a:a+.04,this.vx[m]=.03+d()*.05,this.vy[m]=-.03-d()*.04,this.size[m]=.005+d()*.005,this.maxLife[m]=16,this.rot[m]=d()*Math.PI*2,this.spinV[m]=(d()-.5)*2.5}}else if(n.mode==="hearts"){this.spawnAcc+=p/8*t*(1+y*.5);let c=this.prefill(p);for(;this.spawnAcc>=1||c>0;){const h=c>0;h?c--:this.spawnAcc-=1;const m=this.spawn();if(m<0)break;this.x[m]=(d()*2-1)*r*.95,this.y[m]=h?(d()*2-1)*a:-a-.03,this.vy[m]=.04+d()*.05,this.size[m]=.006+d()*.008,this.maxLife[m]=8+d()*6,h&&(this.life[m]=d()*this.maxLife[m]*.6)}}else if(n.mode==="notes"){this.spawnAcc+=p*.06*t;let c=o.kickHit>0?Math.round(p*.04*o.kickHit*(.4+.6*n.kickBoost)*f):0;for(;this.spawnAcc>=1||c>0;){c>0?c--:this.spawnAcc-=1;const h=this.spawn();if(h<0)break;const m=d()*Math.PI*2;this.x[h]=s+Math.cos(m)*u*1.05,this.y[h]=l+Math.sin(m)*u*1.05;const k=.05+d()*.08;this.vx[h]=Math.cos(m)*k,this.vy[h]=Math.sin(m)*k+.02,this.size[h]=.008+d()*.007,this.maxLife[h]=2.5+d()*2.5,this.rot[h]=(d()-.5)*.6,this.spinV[h]=(d()-.5)*.8}}else if(n.mode==="confetti"){for(this.spawnAcc+=p*.12*t*Math.pow(Math.max(.1,o.intensity),2);this.spawnAcc>=1;)this.spawnAcc-=1,this.confetti((d()*2-1)*r,a+.03,(d()-.5)*.05,-.04-d()*.08);if(o.dropHit>0){const c=Math.round(p*.9);for(let h=0;h<c;h++){const m=h%2===0?-1:1,k=.9+d()*.7,b=Math.PI/2-m*(.25+d()*.35);this.confetti(m*r*.92,-a-.02,Math.cos(b)*k,Math.sin(b)*k)}}}if(n.dropBurst&&o.dropHit>0&&n.mode!=="sparks"){const c=Math.round(120+p*.25);for(let h=0;h<c;h++)this.spark(s,l,u,1.1,1.2)}const M=this.data,w=this.time;let v=n.mode==="sphere"?this.sphere(M,Math.min(2500,Math.max(100,p)),n,o,t,s,l,u,y,x):0;for(let c=0;c<this.alive;c++){this.life[c]+=t;const h=this.life[c];if(h>this.maxLife[c]){this.kill(c),c--;continue}let m=n.opacity,k=0,b=this.size[c]*x,C=this.vx[c],S=this.vy[c],A=0;const T=this.seed[c];if(this.kind[c]===Wu||n.mode==="sparks"){const P=Math.exp(-t*2.8);this.vx[c]*=P,this.vy[c]=this.vy[c]*P-.12*t,this.x[c]+=this.vx[c]*t*g,this.y[c]+=this.vy[c]*t*g;const D=h/this.maxLife[c];m*=1-D*D,k=Math.min(10,Math.hypot(this.vx[c],this.vy[c])*g*14),C=this.vx[c],S=this.vy[c]}else if(n.mode==="warp"){const P=this.x[c]-s,D=this.y[c]-l,$=Math.sqrt(P*P+D*D),X=1+t*(.9+2.5*o.energy)*g;this.vx[c]*=X,this.vy[c]*=X;const K=1+y*3;this.x[c]+=this.vx[c]*t*g*K,this.y[c]+=this.vy[c]*t*g*K;const F=Math.hypot(this.vx[c],this.vy[c]);if(k=Math.min(14,F*g*K*9),b*=1+$*2.5,m*=Math.min(1,Math.max(0,($-.03)/.15)),C=this.vx[c],S=this.vy[c],Math.abs(this.x[c])>r+.1||Math.abs(this.y[c])>a+.1){this.kill(c),c--;continue}}else if(n.mode==="embers"){this.vx[c]+=Math.sin(w*1.3+T*40)*.05*t;const P=1+y*2;this.x[c]+=this.vx[c]*t*g*P,this.y[c]+=this.vy[c]*t*g*P;const D=h/this.maxLife[c];m*=Math.min(1,h*2)*(1-D)*(.65+.35*Math.sin(w*18+T*90)),k=Math.min(3,this.vy[c]*P*6),C=this.vx[c],S=this.vy[c]}else if(n.mode==="dust"){this.x[c]+=this.vx[c]*t*g*(1+y),this.y[c]+=this.vy[c]*t*g*(1+y);const P=h/this.maxLife[c];m*=Math.min(1,h/1.5)*Math.min(1,(1-P)*3)*(.45+.35*o.energy+.6*y),this.x[c]>r+.05&&(this.x[c]=-r-.05),this.x[c]<-r-.05&&(this.x[c]=r+.05),this.y[c]>a+.05&&(this.y[c]=-a-.05),this.y[c]<-a-.05&&(this.y[c]=a+.05)}else if(n.mode==="orbit"){const P=this.vx[c],D=this.spinV[c]*g*(1+y*3.5+o.energy*.6);this.vy[c]+=D*t;const $=1+.05*Math.sin(w*1.7+T*30)+.06*y,X=this.vy[c];this.x[c]=s+Math.cos(X)*P*$,this.y[c]=l+Math.sin(X)*P*$,C=-Math.sin(X),S=Math.cos(X),k=Math.min(9,D*P*26),m*=Math.min(1,h*1.5)*(.55+.45*Math.sin(w*3+T*50))}else if(n.mode==="snow"){const P=this.aux[c],D=Math.sin(w*(.6+T)+T*40)*(.012+.02*P),$=1+y*.8;this.x[c]+=(this.vx[c]+D)*t*g*$,this.y[c]+=this.vy[c]*t*g*$,this.rot[c]+=this.spinV[c]*t,this.y[c]<-a-.05&&(this.y[c]=a+.05,this.x[c]=(d()*2-1)*r*1.1),this.x[c]>r+.06&&(this.x[c]=-r-.06),this.x[c]<-r-.06&&(this.x[c]=r+.06),m*=(.35+.65*P)*Math.min(1,h*1.5),C=Math.cos(this.rot[c]),S=Math.sin(this.rot[c]),P>.55&&(A=3,b*=2.4)}else if(n.mode==="rain"){const P=this.aux[c];this.x[c]+=this.vx[c]*t*g,this.y[c]+=this.vy[c]*t*g,this.y[c]<-a-.1&&(this.y[c]=a+.1+d()*.1,this.x[c]=(d()*2-1)*r*1.2+.1),this.x[c]<-r-.15&&(this.x[c]+=2*r+.3),m*=.25+.45*P,k=8+10*P,C=this.vx[c],S=this.vy[c]}else if(n.mode==="fireflies"){const P=T*40+w*(.25+.3*T)+Math.sin(w*.7+T*20)*1.5,D=(.012+.02*T)*t*g*(1+y);this.x[c]+=Math.cos(P)*D,this.y[c]+=Math.sin(P)*D+.003*t,this.x[c]>r+.05&&(this.x[c]=-r-.05),this.x[c]<-r-.05&&(this.x[c]=r+.05),this.y[c]>a+.05&&(this.y[c]=-a-.05),this.y[c]<-a-.05&&(this.y[c]=a+.05);const $=Math.pow(.5+.5*Math.sin(w*(.8+1.6*this.aux[c])+T*60),3);m*=Math.min(1,h)*(.15+.85*$)*(.6+.4*o.energy+.6*y),b*=1+.6*$}else if(n.mode==="bubbles"){this.x[c]+=Math.sin(w*1.8+T*30)*.015*t*g,this.y[c]+=this.vy[c]*t*g*(1+y*.8);const P=h/this.maxLife[c];if(m*=Math.min(1,h*2)*(P>.92?(1-P)/.08:1)*(.5+.5*this.aux[c]),b*=1+.08*Math.sin(w*5+T*20)+.15*y,A=2,this.y[c]>a+.05){this.kill(c),c--;continue}}else if(n.mode==="petals"){const P=Math.sin(w*(1.2+T)+T*20);if(this.x[c]+=(this.vx[c]+P*.02)*t*g*(1+y*.5),this.y[c]+=(this.vy[c]+Math.cos(w*1.7+T*11)*.01)*t*g,this.rot[c]+=this.spinV[c]*t,m*=Math.min(1,h*1.5),C=Math.cos(this.rot[c]),S=Math.sin(this.rot[c]),k=.35+.65*Math.abs(Math.cos(w*(1.5+T*2)+T*10)),A=5,this.y[c]<-a-.06||this.x[c]>r+.06){this.kill(c),c--;continue}}else if(n.mode==="hearts"){const P=Math.sin(w*1.3+T*25);this.x[c]+=P*.02*t*g,this.y[c]+=this.vy[c]*t*g;const D=P*.35;C=Math.cos(D),S=Math.sin(D);const $=h/this.maxLife[c];if(m*=Math.min(1,h*1.5)*Math.min(1,(1-$)*4),b*=1+.3*y+.06*Math.sin(w*6+T*9),A=4,this.y[c]>a+.06){this.kill(c),c--;continue}}else if(n.mode==="notes"){const P=Math.exp(-t*.6);this.vx[c]*=P,this.vy[c]=this.vy[c]*P+.01*t,this.x[c]+=this.vx[c]*t*g,this.y[c]+=this.vy[c]*t*g,this.rot[c]+=this.spinV[c]*t*.5;const D=h/this.maxLife[c];m*=Math.min(1,h*3)*(1-D*D);const $=this.rot[c]+Math.sin(w*2+T*10)*.15;C=Math.cos($),S=Math.sin($),b*=1+.2*y,A=6}else if(n.mode==="confetti"){const P=Math.exp(-t*1.6);this.vx[c]=this.vx[c]*P+Math.sin(w*2.2+T*20)*.06*t,this.vy[c]=this.vy[c]*P-.55*t,this.vy[c]<-.16&&(this.vy[c]=-.16+(this.vy[c]+.16)*.8),this.x[c]+=this.vx[c]*t,this.y[c]+=this.vy[c]*t,this.rot[c]+=this.spinV[c]*t;const D=h/this.maxLife[c];if(m*=Math.min(1,(1-D)*4),C=Math.cos(this.rot[c]),S=Math.sin(this.rot[c]),k=Math.abs(Math.cos(w*(3+T*5)+T*20)),A=1,this.y[c]<-a-.1){this.kill(c),c--;continue}}if(v>=Me)continue;const N=v*8;M[N]=this.x[c],M[N+1]=this.y[c],M[N+2]=b,M[N+3]=m,M[N+4]=C,M[N+5]=S,M[N+6]=k,M[N+7]=this.colT[c]+A*10,v++}this.count=v}}const jt=`#version 300 es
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
`,Gg=`${jt}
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
}`,Xg=`${jt}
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
}`,Yg=`${jt}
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
}`,Qg=`${jt}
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
}`,Zg=`${jt}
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
}`,Jg=`${jt}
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
}`,ev=`#version 300 es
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
}`,tv=`#version 300 es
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
}`,nv=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uAmt;
void main() { outColor = texture(uTex, vUv) * uAmt; }`,ov=`${jt}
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
}`,rv=`#version 300 es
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
}`,av=`#version 300 es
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
}`,sv=`#version 300 es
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
}`,lv=`${jt}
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
}`,$d=`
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
`,Vd=`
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
`,iv={image:`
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
}`};function cv(e){return`${jt}${$d}${Vd}${iv[e]}
void main() {
    vec2 p = centered(vUv);
    outColor = vec4(max(background(vUv, p), 0.0), 1.0);
}`}const uv=`${jt}${$d}${Vd}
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
}`,rl=64;function Ku(e,t){const n=e.replace("#",""),o=parseInt(n.length===3?n.split("").map(r=>r+r).join(""):n,16);return`rgba(${o>>16&255},${o>>8&255},${o&255},${t})`}class Gu{constructor(t){this.gl=t,this.canvas=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(4,4),this.ctx=this.canvas.getContext("2d"),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;ctx;texture;key="";size=null;glyphs={a:new Float32Array(rl*4),b:new Float32Array(rl*4),count:0,texW:1,texH:1,lineH:1};render(t,n,o,r,a){const s=o*r,l=JSON.stringify([t,n,Math.round(s),a]);(l!==this.key||!this.size)&&(this.key=l,this.draw(t,n,s));const{w:u,h:f}=this.size;return{halfW:u/s/2,halfH:f/s/2}}draw(t,n,o){const r=this.ctx,a=Math.max(...t.map(b=>b.size*o),4),s=n.glow*a*.5,l=n.stroke*a*.08,u=Math.ceil(s*2.2+l+a*.15),f=t.map(b=>{const C=Math.max(4,b.size*o),S=`${n.weight} ${C}px "${n.font}", sans-serif`;r.font=S;const A=Array.from(b.text),T=A.map(P=>r.measureText(P).width);let N=0;for(let P=0;P<A.length;P++)N+=T[P]+(P<A.length-1?n.spacing*C:0);return{...b,px:C,font:S,chars:A,widths:T,w:N,h:C*1.15}}),d=a*.25,p=Math.max(...f.map(b=>b.w),1),g=f.reduce((b,C)=>b+C.h,0)+d*Math.max(0,f.length-1),y=Math.min(8192,Math.ceil(p+u*2)),x=Math.min(4096,Math.ceil(g+u*2));this.canvas.width=y,this.canvas.height=x,r.clearRect(0,0,y,x),r.textBaseline="middle";const M=[],w=[];let v=u;for(const b of f){M.push(v),r.font=b.font;let C=n.align==="left"?u:n.align==="right"?y-u-b.w:(y-b.w)/2;const S=[];for(let N=0;N<b.chars.length;N++)S.push(C),C+=b.widths[N]+n.spacing*b.px;w.push(S);const A=v+b.h/2,T=N=>b.chars.forEach((P,D)=>N(P,S[D]));s>.5&&(r.save(),r.shadowColor=Ku(b.color,.9),r.shadowBlur=s,r.fillStyle=Ku(b.color,.9),T((N,P)=>r.fillText(N,P,A)),r.restore()),l>.2&&(r.lineJoin="round",r.lineWidth=l*2,r.strokeStyle=n.strokeColor,T((N,P)=>r.strokeText(N,P,A))),r.fillStyle=b.color,T((N,P)=>r.fillText(N,P,A)),v+=b.h+d}const c=this.glyphs;let h=0,m=!1;f.forEach((b,C)=>{const S=C===0?0:(M[C-1]+f[C-1].h+M[C])/2,A=C===f.length-1?x:(M[C]+b.h+M[C+1])/2,T=w[C],N=[];b.chars.forEach((P,D)=>{P.trim()&&N.push(D)}),N.forEach((P,D)=>{if(h>=rl){m=!0;return}const $=D===0?0:(T[N[D-1]]+b.widths[N[D-1]]+T[P])/2,X=D===N.length-1?y:(T[P]+b.widths[P]+T[N[D+1]])/2,K=h*4;c.a[K]=$/y,c.a[K+1]=X/y,c.a[K+2]=S/x,c.a[K+3]=A/x,c.b[K]=D,c.b[K+1]=C,c.b[K+2]=N.length,c.b[K+3]=(h*.6180339+C*.37)%1+.001,h++})}),c.count=m?0:h,c.texW=y,c.texH=x,c.lineH=f[0]?.h??1;const k=this.gl;k.bindTexture(k.TEXTURE_2D,this.texture),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.texImage2D(k.TEXTURE_2D,0,k.RGBA,k.RGBA,k.UNSIGNED_BYTE,this.canvas),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),this.size={w:y,h:x,res:o}}dispose(){this.gl.deleteTexture(this.texture)}}class fv{title;lyric;constructor(t){this.title=new Gu(t),this.lyric=new Gu(t)}update(t,n,o,r,a,s=1){const l=(t.uppercase?n.artist.toUpperCase():n.artist).trim(),u=(t.uppercase?n.title.toUpperCase():n.title).trim();if(!t.enabled||!l&&!u)return null;const f=[];l&&f.push({text:l,size:t.size,color:t.color}),u&&f.push({text:u,size:t.size*t.subSize,color:t.subColor});const{halfW:d,halfH:p}=this.title.render(f,{font:t.font,weight:r,spacing:t.spacing,glow:t.glow,stroke:t.stroke,strokeColor:t.strokeColor,align:t.align},o,s,String(a)),g=t.align==="left"?d:t.align==="right"?-d:0;return{texture:this.title.texture,halfW:d,halfH:p,cx:t.x,cy:t.y,shift:g,glyphs:this.title.glyphs}}updateLyric(t,n,o,r,a,s){const l=(n.uppercase?t.toUpperCase():t).split(`
`).map(d=>({text:d.trim(),size:n.size,color:n.color})),{halfW:u,halfH:f}=this.lyric.render(l,{font:o.font,weight:a,spacing:Math.min(o.spacing,.12),glow:n.glow,stroke:.25,strokeColor:"#000000",align:"center"},r,1,String(s));return{texture:this.lyric.texture,halfW:u,halfH:f,cx:0,cy:n.y,shift:0,glyphs:this.lyric.glyphs}}dispose(){this.title.dispose(),this.lyric.dispose()}}const Qt=128,dv=40,al=6,hv={"radial-bars":0,"radial-wave":1,"linear-bars":2,"linear-wave":3,oscilloscope:4,"circle-scope":5,terrain:6,"center-bars":7,blocks:8,dots:9,line:10,hud:11,blob:12,ribbons:13,waveform:14,ridges:15,spectrogram:16,petals:17,arc:18,rings:19},pv=new Set(["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"]),mv=new Set(["terrain","ridges"]),gv={palette:0,reactive:1,rainbow:2,mono:3},vv={none:0,wave:1,bounce:2,jitter:3,flicker:4,explode:5};class gc{constructor(t,n={}){this.canvas=t,this.opts=n;const o=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!!n.preserveDrawingBuffer,powerPreference:"high-performance"});if(!o)throw new Error("WebGL2 is not available in this browser.");this.gl=o,"addEventListener"in t&&t.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.lost=!0}),o.getExtension("EXT_color_buffer_float"),o.getExtension("OES_texture_float_linear");const r=Vg(o);this.vao=Wg(o),this.scene=new Yt(o,r,4,4),this.fxA=new Yt(o,r,4,4),this.fxB=new Yt(o,r,4,4),this.bg2=new Yt(o,r,4,4),this.flareA=new Yt(o,r,4,4),this.flareB=new Yt(o,r,4,4);for(let l=0;l<3;l++)this.dof.push(new Yt(o,r,4,4));for(let l=0;l<al;l++)this.bloom.push(new Yt(o,r,4,4));const a=(l,u,f=Uu)=>this.progs[l]=new qu(o,f,u,l);a("overlay",uv),a("spectrum",Gg),a("center",Xg),a("text",Yg),a("progress",Jg),a("image",Zg),a("crowd",Qg),a("copy",nv),a("feedback",ov),a("down",rv),a("up",av),a("final",lv),a("streak",sv),a("particles",tv,ev),this.specTex=Qn(o,64,Qt,o.NEAREST),this.peakTex=Qn(o,64,1,o.NEAREST),this.specBars=64,this.waveTex=Qn(o,fo,2,o.LINEAR),this.levelTex=Qn(o,Qt,1,o.NEAREST),this.blackTex=o.createTexture(),o.bindTexture(o.TEXTURE_2D,this.blackTex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),this.particleVao=o.createVertexArray(),o.bindVertexArray(this.particleVao);const s=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,s),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),this.particleBuf=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.particleBuf),o.bufferData(o.ARRAY_BUFFER,Me*nr*4,o.DYNAMIC_DRAW),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,nr*4,0),o.vertexAttribDivisor(1,1),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,4,o.FLOAT,!1,nr*4,16),o.vertexAttribDivisor(2,1),o.bindVertexArray(null),this.text=new fv(o)}gl;width=0;height=0;vao;scene;fxA;fxB;bg2;flareA;flareB;dof=[];bloom=[];bgPrograms=new Map;progs={};specTex;peakTex;specBars=0;specRow=0;specAcc=0;waveTex;waveData=new Float32Array(fo*2);levelTex;levelData=new Float32Array(Qt);particles=new Kg;particleVao;particleBuf;text;images=new Map;blackTex;fbValid=!1;flareOut=null;boltFlash=0;lost=!1;get isLost(){return this.lost||this.gl.isContextLost()}setSize(t,n){if(t=Math.max(16,Math.round(t)),n=Math.max(16,Math.round(n)),t===this.width&&n===this.height)return;this.width=t,this.height=n,this.canvas.width=t,this.canvas.height=n,this.scene.resize(t,n),this.fxA.resize(t,n),this.fxB.resize(t,n),this.bg2.resize(t,n),this.flareA.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.flareB.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.dof.forEach((a,s)=>a.resize(Math.max(1,Math.floor(t/(2<<s))),Math.max(1,Math.floor(n/(2<<s)))));let o=t,r=n;for(const a of this.bloom)o=Math.max(1,Math.floor(o/2)),r=Math.max(1,Math.floor(r/2)),a.resize(o,r);this.fbValid=!1}reset(t=1){this.particles.reset(t),this.fbValid=!1,this.specAcc=0,this.levelData.fill(0)}bgProgram(t){let n=this.bgPrograms.get(t);return n||(n=new qu(this.gl,Uu,cv(t),`bg-${t}`),this.bgPrograms.set(t,n)),n}warmup(){for(const t of qd)this.bgProgram(t)}imageTexture(t){if(!t)return null;const n=this.gl;let o=this.images.get(t.id);return o&&o.source===t.source||(o||(o={tex:n.createTexture(),source:t.source,w:t.width,h:t.height},this.images.set(t.id,o)),o.source=t.source,o.w=t.width,o.h=t.height,n.bindTexture(n.TEXTURE_2D,o.tex),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t.source),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.MIRRORED_REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.MIRRORED_REPEAT)),o}uploadSpectrum(t,n){const o=this.gl,r=t.spectrum.length;r!==this.specBars&&(o.deleteTexture(this.specTex),o.deleteTexture(this.peakTex),this.specTex=Qn(o,r,Qt,o.NEAREST),this.peakTex=Qn(o,r,1,o.NEAREST),this.specBars=r,this.specRow=0),o.bindTexture(o.TEXTURE_2D,this.peakTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,r,1,o.RED,o.FLOAT,t.peaks),o.bindTexture(o.TEXTURE_2D,this.specTex);let a=0;for(let l=0;l<r;l++)a+=t.spectrum[l];a/=Math.max(1,r);const s=Math.min(1,.45*t.energy+.55*Math.min(1,a*1.7));if(n>0){this.specAcc+=n*dv;let l=0;for(;this.specAcc>=1&&l<Qt;)this.specAcc-=1,this.specRow=(this.specRow+1)%Qt,o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,l++;this.specAcc=Math.min(this.specAcc,.999)}o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,o.bindTexture(o.TEXTURE_2D,this.levelTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,Qt,1,o.RED,o.FLOAT,this.levelData),this.waveData.set(t.wave,0),this.waveData.set(t.waveR,fo),o.bindTexture(o.TEXTURE_2D,this.waveTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,fo,2,o.RED,o.FLOAT,this.waveData)}glyphUniforms(t,n,o,r,a,s){const l=vv[o]??0;return t.i("uAnim",l).f("uAnimAmt",r).v4arr("uGlyphA",n.a).v4arr("uGlyphB",n.b).i("uGlyphCount",l>0||a<1?n.count:0).v2("uTexPx",n.texW,n.texH).f("uLineH",n.lineH).f("uReveal",a).f("uDropB",s)}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3)}common(t,n,o,r,a,s,l){t.v2("uRes",s,l).f("uTime",n.time).f("uMove",r).f("uSpin",a).f("uKick",n.kick).f("uBass",n.bass).f("uSub",n.sub).f("uLowMid",n.lowMid).f("uMid",n.mid).f("uHigh",n.high).f("uEnergy",n.energy).f("uIntensity",n.intensity).f("uDrop",n.drop).f("uBuild",n.build).f("uBeat",n.beatPhase).f("uBar",n.barPhase).f("uBeatN",n.beatIndex).f("uBeatPulse",n.beatPulse).v3("uColA",o[0]).v3("uColB",o[1]).v3("uColC",o[2]);const u=n.recentKicks;return t.v4("uKickAge",u[0],u[2],u[4],u[6]).v4("uKickStr",u[1],u[3],u[5],u[7]),t}drawBackground(t,n,o,r,a,s,l,u,f,d,p,g){const y=g.background,x=this.bgProgram(t).use();this.common(x,o,r,a,s,l,u).f("uBgSpeed",y.speed).f("uBgScale",y.scale).f("uBgDetail",y.detail).f("uBgTwist",y.twist).f("uBgBright",y.brightness).f("uBgReact",y.react).tex("uImage",n?.tex??this.blackTex).v2("uImageSize",n?.w??1,n?.h??1).f("uHasImage",n?1:0).f("uImgBlur",y.imageBlur).f("uImgDim",y.imageDim).f("uImgZoom",1.03+y.imageDrift*.05*(.5+.5*Math.sin(f*.05))+y.imageKickZoom*(p*.06+o.drop*.04)*d).f("uImgRot",y.imageDrift*.025*Math.sin(f*.043)).f("uImgKaleido",y.imageKaleido).v2("uImgShift",y.imageDrift*.03*Math.sin(f*.031),y.imageDrift*.02*Math.cos(f*.023)),this.draw()}render(t,n,o,r){if(this.isLost)return;const a=this.gl,s=this.width,l=this.height,u=Math.min(s,l),f=.5*s/u,d=.5*l/u,p=o.time,g=Math.max(0,Math.min(o.dt,.1)),y=t,x=y.fx,M=y.palette.hueSpeed*p+y.palette.dropHueShift*n.dropCount,w=y.palette,v=w.dropColors?Math.min(1,Math.max(0,(n.intensity-.42)/.33)):0,c=v*v*(3-2*v),h=[w.a,w.b,w.c].map(nl),m=w.dropColors?[w.da,w.db,w.dc].map(nl):h,k=h.map((I,G)=>$g([I[0]+(m[G][0]-I[0])*c,I[1]+(m[G][1]-I[1])*c,I[2]+(m[G][2]-I[2])*c],M)),b=1-x.dynamics+x.dynamics*Math.min(1,Math.max(.12,n.intensity*1.25)),C=n.build*x.buildBoost,S=y.background,T=(.15+S.speed*2.6)*(.45*p+.9*S.react*n.travel+1.6*S.react*n.kickTravel),N=(.05+S.speed*.25)*p+S.react*.35*n.kickTravel,P=n.kick,D=Math.pow(P,1.5);this.uploadSpectrum(n,g),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE);const $=this.imageTexture(r.background),X=S.dropMode&&S.dropMode!=="same"&&S.dropMode!==S.mode?S.dropMode:null,K=X?n.hot:0;if(K<.999&&(this.scene.bind(),a.disable(a.BLEND),this.drawBackground(S.mode,$,n,k,T,N,s,l,p,b,D,y)),X&&K>.001){const I=K<.999?this.bg2:this.scene;I.bind(),a.disable(a.BLEND),this.drawBackground(X,$,n,k,T,N,s,l,p,b,D,y),I===this.bg2&&(this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,K),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA),this.progs.copy.use().tex("uTex",this.bg2.texture).f("uAmt",1),this.draw(),a.disable(a.BLEND))}this.scene.bind();const F=y.overlays;let B=99,_=0;if((F.lightning??0)>.001){if(n.dropAge<.3)B=n.dropAge,_=Math.round((p-n.dropAge)*10)*.173+1;else if(n.kickAge<.3&&n.recentKicks[1]>.7&&n.intensity>.55){const I=Math.round((p-n.kickAge)*100);Xt(I*.0731)<.08+.3*F.lightning&&(B=n.kickAge,_=I*.0173+2)}}const U=F.rays??0,E=F.leaks??0;if(F.fire>.001||F.lasers>.001||F.smoke>.001||U>.001||E>.001||B<.3){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const I=this.progs.overlay.use();this.common(I,n,k,T,N,s,l).f("uFireAmt",F.fire).f("uFireH",F.fireHeight).f("uLaserAmt",F.lasers*(.6+.4*b)).f("uSmokeAmt",F.smoke).f("uRaysAmt",U*(.5+.5*b)).v2("uRaysCenter",y.center.x*f,y.center.y*d).f("uBoltAmt",B<.3?F.lightning:0).f("uBoltAge",B).f("uBoltSeed",_).f("uLeakAmt",E),this.draw()}if(this.boltFlash=B<.3?F.lightning*Math.exp(-B/.06)*(B<.05||Xt(Math.floor(B*50)+_)>.3?1:.3):0,F.crowd>.001){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const I=this.progs.crowd.use();this.common(I,n,k,T,N,s,l).f("uCrowd",Math.min(1,F.crowd)).f("uCrowdH",F.crowdHeight),this.draw()}if(this.fxB.bind(),a.disable(a.BLEND),x.trails>.001&&this.fbValid){const I=Math.pow(.5+.38*x.trails,g*60),G=this.progs.feedback.use();this.common(G,n,k,T,N,s,l).tex("uPrev",this.fxA.texture).f("uDecay",I).f("uFbZoom",1+x.trailZoom*.025*(1+P*1.5)*g*60).f("uFbRot",x.trailSpin*.02*g*60),this.draw()}else a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT);a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const j=y.spectrum,L=y.center.x*f,W=y.center.y*d,Y=pv.has(j.style),H=()=>{const I=1+j.kickScale*D*.12,G=this.progs.spectrum.use();this.common(G,n,k,T,N,s,l).tex("uSpec",this.specTex).tex("uPeaks",this.peakTex).f("uSpPeaks",j.peaks?1:0).f("uSpecBars",this.specBars).f("uSpecRow",this.specRow).f("uSpecHist",Qt).f("uSpecPhase",this.specAcc).f("uSpEcho",j.echo??0).f("uSpSmooth",j.smooth??0).tex("uWave",this.waveTex).tex("uLevel",this.levelTex).i("uStyle",hv[j.style]??0).v2("uSpCenter",Y?L:j.x*f,Y?W:j.y*d).f("uSpRadius",j.radius*I).f("uSpHeight",j.height*(1+j.kickScale*P*.25)).f("uSpWidth",j.width).f("uSpThick",j.thickness).f("uSpGap",j.gap).f("uSpLayers",j.layers).f("uSpMirror",j.mirror?1:0).f("uSpRot",j.rotate*Math.PI/180+(Y?y.center.spin*.15*p:0)).f("uSpOpacity",j.opacity).i("uSpColor",gv[j.colorMode]??0),this.draw()},ne=mv.has(j.style);j.style!=="none"&&!ne&&H();const De=y.particles;this.particles.update(g,De,n,f,d,L,W,(y.center.enabled?y.center.radius:j.radius)*(1+y.center.kickScale*D*.12),b),this.particles.count>0&&(this.progs.particles.use().v2("uRes",s,l).v3("uColA",k[0]).v3("uColB",k[1]).v3("uColC",k[2]).i("uPColor",De.colorMode==="white"?1:De.colorMode==="fire"?2:0),a.bindBuffer(a.ARRAY_BUFFER,this.particleBuf),a.bufferSubData(a.ARRAY_BUFFER,0,this.particles.data,0,this.particles.count*nr),a.bindVertexArray(this.particleVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,this.particles.count)),this.fbValid=!0,this.scene.bind(),a.blendFunc(a.ONE,a.ONE),this.progs.copy.use().tex("uTex",this.fxB.texture).f("uAmt",1),this.draw();const ht=this.fxA;this.fxA=this.fxB,this.fxB=ht;const pt=(x.dreamy??0)*(1-n.hot)*(1-n.build)*.85;if(pt>.001){a.disable(a.BLEND);let I=this.scene;for(const Se of this.dof)Se.bind(),this.progs.down.use().tex("uTex",I.texture).v2("uTexel",1/I.width,1/I.height).f("uPrefilter",0).f("uThreshold",0),this.draw(),I=Se;this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,pt),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA);const G=this.dof[this.dof.length-1];this.progs.up.use().tex("uTex",G.texture).v2("uTexel",1/G.width,1/G.height).f("uWeight",1),this.draw()}ne&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),H()),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const fe=y.center;let ot=0,rt=0;const Vn=(fe.wobble??0)*b;if(Vn>.001)for(let I=0;I<2;I++){const G=n.recentKicks[I*2],Se=n.recentKicks[I*2+1];G>1.2||(ot+=Vn*Se*Math.exp(-G*6.5)*Math.cos(G*34),rt+=Vn*Se*.05*Math.exp(-G*5)*Math.sin(G*23))}if(fe.enabled){const I=this.imageTexture(r.logo),G=this.progs.center.use();this.common(G,n,k,T,N,s,l).tex("uLogo",I?.tex??this.blackTex).f("uHasLogo",I?1:0).v2("uLogoSize",I?.w??1,I?.h??1).v2("uCtr",L,W).f("uCtrR",fe.radius*(1+fe.kickScale*D*.12+n.drop*.05)).f("uRing",fe.ring).f("uRingGlow",fe.ringGlow).f("uCtrSpin",fe.spin*.6*p+Math.sin(p*2.1)*.03*P).f("uShockRings",fe.shockRings*b).f("uShape",fe.shape==="vinyl"?2:fe.shape==="square"?1:0).v2("uJelly",1+ot*.075,1-ot*.06).f("uJellyRot",rt).f("uVinylSpin",-(p*Math.PI*2*.5556+fe.spin*.6*p)+2.6*n.drop*Math.exp(-n.dropAge*2)),this.draw()}const Be=y.text,yc=this.opts.fontWeight?this.opts.fontWeight(Be.font):"700",No=Math.max(0,Be.intro),zt=this.text.update(Be,y.meta,u,yc,this.opts.fontsVersion?this.opts.fontsVersion():0,No>0?2:1);if(zt){const I=n.beatIndex,G=Xt(Math.floor(p*9)+I*.37)<.2+Be.glitch*.6,Se=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;let Mt=Be.glitch*(Math.pow(P,3)*.9+Se*.9)*(G?1:.15)*b,$e=zt.cx*f+zt.shift,Wt=zt.cy*d,Io=1+Be.pulse*D*.07;const bn=p-o.rangeStart;if(No>0&&bn>=0&&bn<No+.9){const Ho=Math.min(1,Math.max(0,(bn-No+.1)/.9)),bs=Ho<.5?4*Ho*Ho*Ho:1-Math.pow(-2*Ho+2,3)/2,Sc=Math.min(1.9,f*1.6/Math.max(.001,zt.halfW*2));$e=$e*bs,Wt=Wt*bs,Io*=Sc+(1-Sc)*bs,bn<.5&&(Mt=Math.max(Mt,(.5-bn)*1.2))}const kh=No>0&&bn>=0?Math.min(1,bn/1.1):1,bc=this.progs.text.use();this.common(bc,n,k,T,N,s,l).tex("uTextTex",zt.texture).v2("uTextPos",$e,Wt).v2("uTextHalf",zt.halfW,zt.halfH).f("uTextScale",Io).f("uGlitchT",Math.min(1,Mt)).f("uGlitchSeed",Math.floor(p*20)).f("uTextAlpha",1),this.glyphUniforms(bc,zt.glyphs,Be.anim??"none",(Be.animAmount??.5)*(.4+.6*b),kh,Se),this.draw()}const Ur=y.lyrics.cues.length?Eg(y.lyrics.cues,p):null;if(Ur){const I=this.text.updateLyric(Ur.text,y.lyrics,Be,u,yc,this.opts.fontsVersion?this.opts.fontsVersion():0),G=p-Ur.start,Se=Ur.end-p,Mt=Math.min(1,G/.12,Se/.2),$e=1+.08*Math.exp(-G/.08)+Be.pulse*D*.04,Wt=this.progs.text.use();this.common(Wt,n,k,T,N,s,l).tex("uTextTex",I.texture).v2("uTextPos",0,I.cy*d).v2("uTextHalf",I.halfW,I.halfH).f("uTextScale",$e).f("uGlitchT",Math.max(0,.5-G*4)+Be.glitch*Math.pow(P,4)*.4*b).f("uGlitchSeed",Math.floor(p*20)+7).f("uTextAlpha",Math.max(0,Mt));const Io=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;this.glyphUniforms(Wt,I.glyphs,Be.anim??"none",(Be.animAmount??.5)*.8*(.4+.6*b),Math.min(1,G/.35),Io),this.draw()}const mt=y.watermark,Wn=this.imageTexture(r.watermark??null);if(Wn&&mt.opacity>.001){const I=mt.size/2*(1+mt.pulse*D*.08),G=I*(Wn.w/Math.max(1,Wn.h)),Se=mt.corner==="tl"||mt.corner==="bl"?-1:1,Mt=mt.corner==="tl"||mt.corner==="tr"?1:-1,$e=mt.size/2,Wt=$e*(Wn.w/Math.max(1,Wn.h));this.progs.image.use().v2("uRes",s,l).tex("uImg",Wn.tex).v2("uImgPos",Se*(f-mt.margin-Wt),Mt*(d-mt.margin-$e)).v2("uImgHalf",G,I).f("uImgOpacity",mt.opacity),this.draw()}const Do=y.progress;if(Do.enabled){const I=Math.max(.001,o.rangeEnd-o.rangeStart),G=this.progs.progress.use();this.common(G,n,k,T,N,s,l).f("uProgress",Math.max(0,Math.min(1,I>1e5?n.progress:(p-o.rangeStart)/I))).f("uPrY",Do.y*d).f("uPrThick",Do.thickness).v3("uPrColor",nl(Do.color)).f("uPrGlow",Do.glow),this.draw()}a.disable(a.BLEND);const oh=this.progs.down;let qr=this.scene;for(let I=0;I<al;I++){const G=this.bloom[I];G.bind(),oh.use().tex("uTex",qr.texture).v2("uTexel",1/qr.width,1/qr.height).f("uPrefilter",I===0?1:0).f("uThreshold",x.bloomThreshold),this.draw(),qr=G}const rh=x.flare*(.7+.6*P+.4*n.drop);if(x.flare>.001){const I=this.progs.streak;let G=this.bloom[0],Se=this.flareA;const Mt=[1,3,9,27];for(let $e=0;$e<Mt.length;$e++)Se.bind(),I.use().tex("uTex",G.texture).v2("uTexel",1/G.width,1/G.height).f("uStep",Mt[$e]*(Se.width/480)).f("uGain",$e===0?1.6:1).f("uKnee",$e===0?.35:0),this.draw(),G=Se,Se=Se===this.flareA?this.flareB:this.flareA;this.flareOut=G}a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const ah=this.progs.up,sh=.55+x.bloomRadius*.6;for(let I=al-1;I>0;I--){const G=this.bloom[I];this.bloom[I-1].bind(),ah.use().tex("uTex",G.texture).v2("uTexel",1/G.width,1/G.height).f("uWeight",sh),this.draw()}a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,s,l);const $r=x.shake*(D*.022+n.drop*.018+C*.012*(.4+.6*n.beatPulse))*b,vs=p*32,lh=$r*ol(vs,1),ih=$r*ol(vs,2),ch=$r*.8*ol(vs*.7,3);let xs=1+$r*2.5+x.zoomPunch*(Math.pow(P,2)*.055+n.drop*.05)*b+C*.05,Vr=0,ys=0,ks=0;const _o=x.cuts*Math.min(1,Math.max(0,(n.intensity-.5)/.25));if(_o>.001){const I=n.barIndex;Vr=(Xt(I*1.31+7)-.5)*.14*_o,ys=(Xt(I*2.07+3)-.5)*.06*_o,ks=(Xt(I*.73+11)-.5)*.04*_o,xs*=1+(.03+Xt(I*1.97+5)*.1)*_o+Math.abs(Vr)*1.1}const Wr=x.drift??0,kc=Wr*(.02*Math.sin(p*.11)+.009*Math.sin(p*.27+1.3)),wc=x.buildBoost*Math.pow(n.build,2.2)*.16*(n.dropCount%2===0?1:-1);Vr+=kc+wc,ys+=Wr*.012*Math.sin(p*.09+2.1),ks+=Wr*.008*Math.sin(p*.13+.7),xs*=1+Wr*(.02+.015*Math.sin(p*.07+.5))+Math.abs(kc+wc)*1.1;const Fo=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0,uh=Math.floor(p*24),fh=Math.round(n.time*1e3-n.kickAge*1e3),dh=n.recentKicks[1]>.6&&Xt(fh*.013)<.15+.85*x.glitch,hh=x.glitch*((dh?Math.exp(-n.kickAge/.09):0)*.8+Fo*1.2+Math.pow(C,3)*.6)*b,ph=60/Math.max(30,n.bpm),mh=x.strobe*Math.exp(-(n.beatPhase*ph)/.035)*(n.section==="drop"||n.section==="main"?1:.25)*b,gh=x.flash*(Math.pow(P,3)*.2*b+Fo*.75)+mh*.9+this.boltFlash*.25,vh=x.fadeIn>0?Math.min(1,Math.max(0,(p-o.rangeStart)/x.fadeIn)):1,xh=x.fadeOut>0?Math.min(1,Math.max(0,(o.rangeEnd-p)/x.fadeOut)):1,ws=k[0],yh=this.progs.final.use();this.common(yh,n,k,T,N,s,l).tex("uScene",this.scene.texture).tex("uBloom",this.bloom[0].texture).f("uBloomAmt",x.bloom*(.85+.45*P+.3*Fo)).tex("uFlare",(this.flareOut??this.flareA).texture).f("uFlareAmt",x.flare>.001?rh*2.4:0).f("uZoomBlur",Math.min(.5,(x.zoomBlur??0)*(Math.pow(P,2)*.6+Fo*.45)*b)).v2("uZbCenter",L/(2*f)+.5,W/(2*d)+.5).v3("uFlareTint",[.35+.4*k[0][0],.45+.4*k[0][1],.75+.25*k[0][2]]).f("uCA",x.chromatic*(.15+.85*P+1.5*Fo)*b).f("uGlitch",Math.min(1,hh)).f("uGlitchSeed",uh).f("uShock",x.shockwave*b).v2("uShockCenter",L,W).f("uFlash",gh).v3("uFlashColor",[.75+.25*ws[0],.75+.25*ws[1],.75+.25*ws[2]]).f("uVignette",x.vignette).f("uGrain",x.grain).f("uScan",x.scanlines).f("uVhs",x.vhs??0).f("uPixel",x.pixelate??0).f("uOldFilm",x.oldFilm??0).f("uExposure",x.exposure).f("uContrast",x.contrast).f("uSaturation",x.saturation).f("uFade",vh*xh).f("uLetterbox",x.letterbox).v2("uShake",lh+ys,ih+ks).f("uShakeRot",ch+Vr).f("uZoom",xs).f("uFrame",o.frame),this.draw(),a.bindVertexArray(null)}dispose(){const t=this.gl;for(const n of Object.values(this.progs))n.dispose();for(const n of this.bgPrograms.values())n.dispose();this.scene.dispose(),this.fxA.dispose(),this.fxB.dispose(),this.bg2.dispose(),this.flareA.dispose(),this.flareB.dispose();for(const n of this.dof)n.dispose();for(const n of this.bloom)n.dispose();for(const n of this.images.values())t.deleteTexture(n.tex);t.deleteTexture(this.specTex),t.deleteTexture(this.peakTex),t.deleteTexture(this.waveTex),t.deleteTexture(this.levelTex),t.deleteTexture(this.blackTex),this.text.dispose(),this.opts.loseContextOnDispose&&t.getExtension("WEBGL_lose_context")?.loseContext()}}const ye={time:0,kick:0,energy:0,section:"",beatPhase:0,fps:0,scale:1};function xv(e){const t=Nn[e.export.resolution]??Nn["1080p"];return t.w/t.h}function Nr(e){return{background:Le.image(e.background.imageId),logo:Le.image(e.center.imageId),watermark:Le.image(e.watermark.imageId)}}class yv{engine=null;canvas=null;raf=0;lastNow=0;frame=0;dirty=!0;scale=1;fpsAcc=0;fpsFrames=0;slowFor=0;fastFor=0;lastT=-1;error=null;paused=!1;forcedSize=null;unsubs=[];attach(t){this.detach(),this.canvas=t;try{this.engine=new gc(t,{fontWeight:jr,fontsVersion:Pr}),this.error=null}catch(o){this.error=o instanceof Error?o.message:String(o),this.engine=null,V.update(r=>void(r.message=this.error??""),!1);return}const n=()=>this.dirty=!0;this.unsubs=[Q.subscribe(n),Le.subscribe(n),ug(n),V.subscribe(n)],this.lastNow=performance.now(),this.raf=requestAnimationFrame(this.loop)}detach(){cancelAnimationFrame(this.raf),this.unsubs.forEach(t=>t()),this.unsubs=[],this.engine?.dispose(),this.engine=null,this.canvas=null}invalidate(){this.dirty=!0}getCanvas(){return this.canvas}resize(t){const n=this.canvas,o=Nn[t.export.resolution]??Nn["1080p"];let r,a;if(this.forcedSize)r=this.forcedSize.w,a=this.forcedSize.h;else{const s=Math.min(window.devicePixelRatio||1,2),l=Math.max(64,n.clientWidth);r=Math.min(o.w,l*s*this.scale),a=r/(o.w/o.h)}(Math.abs(this.engine.width-r)>2||Math.abs(this.engine.height-a)>2)&&(this.engine.setSize(r,a),this.dirty=!0)}loop=t=>{this.raf=requestAnimationFrame(this.loop);const n=this.engine;if(!n||!this.canvas||this.paused||n.isLost)return;const o=Math.min(.1,(t-this.lastNow)/1e3);this.lastNow=t;const r=Q.get(),a=Ag();if(!a)return;this.resize(r);const s=oe.playing,l=s?Math.max(0,oe.visualTime+r.sync.previewOffsetMs/1e3):oe.currentTime;if(!s&&!this.dirty&&Math.abs(l-this.lastT)<1e-6)return;this.dirty=!1;const u=s?o:0;(Math.abs(l-this.lastT)>.3||l<this.lastT)&&a.reset(),this.lastT=l;const f=a.compute(l,u,Lr(r)),d=V.get().track?.duration??0,p=s?0:-1e6,g=s?d||1:1e6;n.render(r,f,{time:l,dt:u,rangeStart:p,rangeEnd:g,frame:this.frame++},Nr(r)),ye.time=l,ye.kick=f.kick,ye.energy=f.energy,ye.section=f.section,ye.beatPhase=f.beatPhase,s&&!this.forcedSize&&(this.fpsAcc+=o,this.fpsFrames++,this.fpsAcc>=1&&(ye.fps=this.fpsFrames/this.fpsAcc,ye.fps<42?(this.slowFor++,this.fastFor=0):ye.fps>57?(this.fastFor++,this.slowFor=0):(this.slowFor=0,this.fastFor=0),this.slowFor>=2&&this.scale>.4?(this.scale=Math.max(.4,this.scale*.8),this.slowFor=0):this.fastFor>=4&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.15),this.fastFor=0),ye.scale=this.scale,this.fpsAcc=0,this.fpsFrames=0))}}const Fe=new yv;function Xu(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement.prototype.captureStream=="function"}async function kv(e,t,n){const o=Fe.getCanvas();if(!o)throw new Error("Preview is not ready.");Fe.forcedSize={w:e.width,h:e.height},Fe.invalidate();const r=oe.getRecordStream(),a=o.captureStream(e.fps),s=new MediaStream([...a.getVideoTracks(),...r.getAudioTracks()]),l=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4;codecs=avc1,mp4a.40.2","video/mp4"].find(p=>MediaRecorder.isTypeSupported(p))??"",u=new MediaRecorder(s,{mimeType:l,videoBitsPerSecond:e.bitrate,audioBitsPerSecond:256e3}),f=[];u.ondataavailable=p=>p.data.size&&f.push(p.data);const d=new Promise(p=>u.onstop=()=>p());try{oe.pause(),xn(e.start),await new Promise(p=>setTimeout(p,150)),u.start(1e3),await oe.play(e.start),V.update(p=>void(p.playing=!0),!1),await new Promise(p=>{const g=setInterval(()=>{const y=oe.currentTime;t(Math.min(1,(y-e.start)/(e.end-e.start))),(n.aborted||y>=e.end-.02||!oe.playing)&&(clearInterval(g),p())},100)}),u.stop(),await d}finally{oe.pause(),V.update(p=>void(p.playing=!1),!1),Fe.forcedSize=null,Fe.invalidate()}if(n.aborted)throw new Error("Export cancelled");return new Blob(f,{type:u.mimeType||l||"video/webm"})}function $n(e){return[ae(n=>Ad(n,e)),n=>Ie(e,n)]}function Wd(){const e=q.useRef(0);return q.useSyncExternalStore(t=>Le.subscribe(()=>{e.current++,t()}),()=>e.current)}const wv=Lo();function ve({title:e,children:t,defaultOpen:n=!0,aside:o}){const[r,a]=q.useState(n);return i.jsxs("section",{className:`sec${r?" open":""}`,children:[i.jsxs("header",{onClick:()=>a(!r),children:[i.jsx("span",{className:"chev","aria-hidden":!0,children:"▸"}),i.jsx("span",{className:"sec-title",children:e}),o&&i.jsx("span",{className:"sec-aside",onClick:s=>s.stopPropagation(),children:o})]}),r&&i.jsx("div",{className:"sec-body",children:t})]})}function R({label:e,path:t,min:n=0,max:o=1,step:r=.01,unit:a="",digits:s,hint:l,display:u=1}){const[f,d]=$n(t),p=Ad(wv,t),g=s??(r*u>=1?0:r*u>=.1?1:2),y=typeof f=="number"?f:p,x=`${((y-n)/(o-n)*100).toFixed(1)}%`;return i.jsxs("label",{className:"ctl slider",title:l?`${l} (double-click to reset)`:"Double-click to reset",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"range",min:n,max:o,step:r,value:y,style:{"--fill":x},onChange:M=>d(parseFloat(M.target.value)),onDoubleClick:()=>d(p)}),i.jsxs("span",{className:"val",children:[(y*u).toFixed(g),a]})]})}function wo({label:e,path:t,hint:n}){const[o,r]=$n(t);return i.jsxs("label",{className:"ctl toggle",title:n,children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("button",{type:"button",className:`switch${o?" on":""}`,role:"switch","aria-checked":!!o,onClick:()=>r(!o),children:i.jsx("i",{})})]})}function Ao({label:e,path:t,options:n}){const[o,r]=$n(t),a=n.filter(u=>!u.group),s=Array.from(new Set(n.filter(u=>u.group).map(u=>u.group))),l=u=>i.jsx("option",{value:u.value,children:u.label},u.value);return i.jsxs("label",{className:"ctl select",children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("select",{value:o,onChange:u=>r(u.target.value),children:[a.map(l),s.map(u=>i.jsx("optgroup",{label:u,children:n.filter(f=>f.group===u).map(l)},u))]})]})}function pn({label:e,path:t,options:n}){const[o,r]=$n(t);return i.jsxs("div",{className:"ctl seg-row",children:[e&&i.jsx("span",{className:"lbl",children:e}),i.jsx("div",{className:"segmented",children:n.map(a=>i.jsx("button",{type:"button",className:a.value===o?"on":"",onClick:()=>r(a.value),children:a.label},String(a.value)))})]})}function kt({label:e,path:t}){const[n,o]=$n(t);return i.jsxs("label",{className:"ctl color",children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("span",{className:"color-wrap",children:[i.jsx("input",{type:"color",value:n,onChange:r=>o(r.target.value)}),i.jsx("code",{children:n})]})]})}function Xa({label:e,path:t,placeholder:n}){const[o,r]=$n(t);return i.jsxs("label",{className:"ctl text",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"text",value:o??"",placeholder:n,onChange:a=>r(a.target.value),spellCheck:!1})]})}function vc({label:e,path:t,hint:n}){const[o,r]=$n(t);Wd();const a=Le.get(o),s=q.useMemo(()=>a?URL.createObjectURL(a.blob):null,[a]);q.useEffect(()=>()=>void(s&&URL.revokeObjectURL(s)),[s]);const l=q.useRef(null),u=async f=>{if(!f)return;const d=await Le.add(f,f.name);r(d)};return i.jsxs("div",{className:"ctl imgslot",title:n,children:[i.jsx("span",{className:"lbl",children:e}),i.jsxs("div",{className:"imgslot-body",children:[i.jsx("button",{type:"button",className:"thumb",style:s?{backgroundImage:`url(${s})`}:void 0,onClick:()=>l.current?.click(),children:!s&&i.jsx("span",{children:"+"})}),i.jsxs("div",{className:"imgslot-actions",children:[i.jsx("button",{type:"button",className:"btn small",onClick:()=>l.current?.click(),children:s?"Replace":"Upload image"}),o&&i.jsx("button",{type:"button",className:"btn small ghost",onClick:()=>r(null),children:"Remove"})]})]}),i.jsx("input",{ref:l,type:"file",accept:"image/*",hidden:!0,onChange:f=>void u(f.target.files?.[0])})]})}function it({children:e}){return i.jsx("p",{className:"hint",children:e})}function ct(e,t=!1){(!Number.isFinite(e)||e<0)&&(e=0);const n=Math.floor(e/60),o=Math.floor(e%60),r=`${n}:${o.toString().padStart(2,"0")}`;return t?`${r}.${Math.floor(e%1*10)}`:r}function sl(e){return e>=1e9?`${(e/1e9).toFixed(2)} GB`:e>=1e6?`${(e/1e6).toFixed(1)} MB`:e>=1e3?`${(e/1e3).toFixed(0)} KB`:`${e} B`}function bv(e){const t=/^\s*(?:(\d+):)?(\d+(?:\.\d+)?)\s*$/.exec(e);return t?(t[1]?parseInt(t[1],10)*60:0)+parseFloat(t[2]):null}const Vt={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},Sv=()=>i.jsx("svg",{...Vt,fill:"currentColor",stroke:"none",children:i.jsx("path",{d:"M7 4.5v15l13-7.5z"})}),Mv=()=>i.jsxs("svg",{...Vt,fill:"currentColor",stroke:"none",children:[i.jsx("rect",{x:"6",y:"4.5",width:"4",height:"15",rx:"1"}),i.jsx("rect",{x:"14",y:"4.5",width:"4",height:"15",rx:"1"})]}),Cv=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"M9 18V5l12-2v13"}),i.jsx("circle",{cx:"6",cy:"18",r:"3"}),i.jsx("circle",{cx:"18",cy:"16",r:"3"})]}),Tv=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"M9 14 4 9l5-5"}),i.jsx("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 0 11H11"})]}),Ev=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"m15 14 5-5-5-5"}),i.jsx("path",{d:"M20 9H9.5a5.5 5.5 0 0 0 0 11H13"})]}),Rv=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"M12 3v12"}),i.jsx("path",{d:"m7 10 5 5 5-5"}),i.jsx("path",{d:"M5 21h14"})]}),Av=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"M12 21V9"}),i.jsx("path",{d:"m7 14 5-5 5 5"}),i.jsx("path",{d:"M5 3h14"})]}),Kd=()=>i.jsxs("svg",{...Vt,children:[i.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),i.jsx("path",{d:"M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"})]}),Bv=()=>i.jsxs("svg",{...Vt,children:[i.jsx("path",{d:"M11 5 6 9H3v6h3l5 4z"}),i.jsx("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),i.jsx("path",{d:"M18.5 5.5a9 9 0 0 1 0 13"})]});function Pv(){const e=ae(F=>F.export),t=ae(F=>F.meta),n=ge(V,F=>F.track?.duration??0),o=ge(V,F=>F.interp),r=ge(V,F=>F.stage==="ready"),[a,s]=q.useState(!1),[l,u]=q.useState(null),[f,d]=q.useState(!1),[p,g]=q.useState(null),y=q.useRef(null),x=Lg(),M=typeof window.showSaveFilePicker=="function"&&!_g(),w=Nn[e.resolution]??Nn["1080p"],v=Math.max(0,Math.min(e.rangeStart??0,n)),c=Math.max(v,Math.min(e.rangeEnd??n,n)),h=Math.max(0,c-v),m={width:w.w,height:w.h,fps:e.fps,quality:e.quality},k=Fd(m),b=Dg(m,h,e.format),C=Ud([t.artist,t.title].filter(Boolean).join(" - ")||"canvasbeats"),S=`${C}${e.resolution==="short"?" (short)":""}.${e.format}`,A=async(F,B)=>{const _=await ci(F,B);u(U=>U&&{...U,saved:U.saved||_.ok,saveMsg:_.ok?`Saved ${B}`:_.message})},T=(F,B)=>Q.update(_=>{_.export.rangeStart=F,_.export.rangeEnd=B}),N=()=>{if(!o||o.drops.length===0){T(Math.max(0,Math.min(n-30,n*.4)),Math.min(n,n*.4+30));return}const F=60/o.bpm*4,B=Math.max(0,o.drops[0]-8*F);T(B,Math.min(n,B+Math.min(59,Math.max(30,8*F+16*F))))},P=async()=>{const F=Fu(),B=V.get();if(!F||!B.env||!B.interp)return;const _=Q.get();let U,E=a;if(!E&&M&&x&&b>7e8&&(E=window.confirm(`This video will be about ${sl(b)}. Stream it straight to a file on disk to avoid running out of memory?`)),E&&M&&x)try{const L=window.showSaveFilePicker;U=await(await L({suggestedName:S,types:[{description:"Video",accept:{[e.format==="mp4"?"video/mp4":"video/webm"]:[`.${e.format}`]}}]})).createWritable()}catch{return}const j=new AbortController;u({progress:null,realtime:null,abort:j,result:null,error:null,blob:null,saved:!1,saveMsg:null}),oe.pause(),V.update(L=>{L.playing=!1,L.exporting=!0},!1),await vn(_.text.font),await document.fonts.ready;try{if(x){Fe.paused=!0;const{exportVideo:L}=await ri(()=>import("./exporter-g7VJoCGU.js").then(Y=>Y.e),__vite__mapDeps([]),import.meta.url),W=await L(_,{width:w.w,height:w.h,fps:e.fps,format:e.format,quality:e.quality,start:v,end:c,audioFadeOut:e.audioFadeOut,fileName:S,writable:U},{buffer:F,env:B.env,interp:B.interp,images:Nr(_),react:Lr(_),fontWeight:jr,fontsVersion:Pr,previewCanvas:y.current},Y=>u(H=>H&&{...H,progress:Y}),j.signal);u(Y=>Y&&{...Y,result:W,blob:W.blob,saved:W.savedToDisk,saveMsg:W.savedToDisk?`Saved ${W.fileName}`:null}),W.blob&&await A(W.blob,W.fileName)}else{const L=await kv({width:w.w,height:w.h,fps:e.fps,start:v,end:c,bitrate:k},Y=>u(H=>H&&{...H,realtime:Y}),j.signal),W=S.replace(/\.(mp4|webm)$/,L.type.includes("mp4")?".mp4":".webm");u(Y=>Y&&{...Y,blob:L,result:{blob:L,fileName:W,savedToDisk:!1,videoCodec:L.type.includes("mp4")?"avc":"vp9",audioCodec:L.type.includes("mp4")?"aac":"opus",bytes:L.size,seconds:h}}),await A(L,W)}}catch(L){const W=L instanceof Error&&L.message==="Export cancelled"?"Export cancelled.":L instanceof Error?L.message:String(L);u(Y=>Y&&{...Y,error:W})}finally{Fe.paused=!1,Fe.invalidate(),V.update(L=>void(L.exporting=!1),!1)}},D=async()=>{const F=Fu(),B=V.get();if(!(!F||!B.env||!B.interp)){d(!0),g(null);try{const _=Q.get();await vn(_.text.font);const{renderSnapshot:U}=await ri(()=>import("./snapshot-NZb1-vcl.js"),__vite__mapDeps([]),import.meta.url),E=await U(_,{buffer:F,env:B.env,interp:B.interp,images:Nr(_),react:Lr(_),fontWeight:jr,fontsVersion:Pr},oe.currentTime,w.w,w.h),j=`${C} ${ct(oe.currentTime).replace(":","-")}.png`,L=await ci(E,j);g(L.ok?`Saved ${j}`:L.message)}catch(_){g(_ instanceof Error?_.message:String(_))}finally{d(!1)}}},$=l?.progress,X=$?$.frame/Math.max(1,$.totalFrames)*100:(l?.realtime??0)*100,K=!!l&&!l.result&&!l.error;return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Video",children:[i.jsx(Ao,{label:"Resolution",path:"export.resolution",options:Object.entries(Nn).map(([F,B])=>({value:F,label:B.label}))}),i.jsx(pn,{label:"Frame rate",path:"export.fps",options:[{value:30,label:"30 fps"},{value:60,label:"60 fps"}]}),i.jsx(pn,{label:"Format",path:"export.format",options:[{value:"mp4",label:"MP4 · H.264"},{value:"webm",label:"WebM · VP9"}]}),i.jsx(pn,{label:"Quality",path:"export.quality",options:[{value:"standard",label:"Standard"},{value:"high",label:"High"},{value:"max",label:"Max"}]}),i.jsxs(it,{children:[w.w,"×",w.h," · ",(k/1e6).toFixed(0)," Mbit/s · about ",sl(b)," for ",ct(h),". MP4 at 60 fps is the best choice for YouTube."]})]}),i.jsxs(ve,{title:"Range",children:[i.jsxs("div",{className:"row wrap",children:[i.jsx("button",{className:`btn small${e.rangeStart===null&&e.rangeEnd===null?" on":""}`,onClick:()=>T(null,null),children:"Full track"}),i.jsx("button",{className:"btn small",onClick:N,title:"8 bars of build-up into the first drop",children:"Drop clip"}),i.jsx("button",{className:"btn small",onClick:()=>{N(),Ie("export.resolution","short")},title:"Vertical 9:16 clip of the first drop",children:"Shorts / TikTok"})]}),i.jsx(Yu,{label:"Start",value:v,onChange:F=>T(F,e.rangeEnd)}),i.jsx(Yu,{label:"End",value:c,onChange:F=>T(e.rangeStart,F)}),i.jsx(R,{label:"Audio fade-out",path:"export.audioFadeOut",min:0,max:8,step:.1,unit:" s"})]}),i.jsxs(ve,{title:"Render",children:[x&&M&&i.jsxs("label",{className:"ctl toggle",children:[i.jsx("span",{className:"lbl",children:"Stream to disk"}),i.jsx("button",{type:"button",className:`switch${a?" on":""}`,onClick:()=>s(!a),children:i.jsx("i",{})})]}),x&&M&&i.jsx(it,{children:"Recommended for long or 4K videos: frames are written to the file as they are encoded, so memory stays low."}),!x&&i.jsx(it,{children:Xu()?"This browser has no WebCodecs, so the video is recorded in real time. For frame-perfect export use a recent Chrome, Edge, Firefox or Safari.":"Video export is not supported in this browser."}),i.jsxs("button",{className:"btn primary big",disabled:!r||K||h<.5||!x&&!Xu(),onClick:()=>void P(),children:[i.jsx(Kd,{})," Render ",e.format.toUpperCase()]})]}),i.jsxs(ve,{title:"Still image",defaultOpen:!1,children:[i.jsxs(it,{children:["Saves the frame at the playhead as a ",w.w,"×",w.h," PNG, handy for YouTube thumbnails and cover posts."]}),i.jsx("button",{className:"btn",disabled:!r||K||f,onClick:()=>void D(),children:f?"Rendering…":"Save frame as PNG"}),p&&i.jsx("p",{className:"hint",children:p})]}),l&&i.jsx("div",{className:"modal-backdrop",children:i.jsxs("div",{className:"modal",children:[i.jsx("h3",{children:l.result?"Video ready":l.error?"Export stopped":"Rendering video…"}),i.jsx("canvas",{ref:y,width:480,height:Math.round(480*w.h/w.w),className:"export-preview",style:{aspectRatio:`${w.w} / ${w.h}`}}),!l.result&&!l.error&&i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"bar big",children:i.jsx("i",{style:{width:`${X.toFixed(1)}%`}})}),i.jsx("div",{className:"export-stats",children:$?i.jsxs(i.Fragment,{children:[i.jsx("span",{children:$.stage==="preparing"?"Preparing encoder…":$.stage==="finalizing"?"Finalising file…":`Frame ${$.frame} / ${$.totalFrames}`}),$.stage==="rendering"&&i.jsxs("span",{children:[$.renderFps.toFixed(0)," fps · ",($.renderFps/e.fps).toFixed(2),"× real time · ",ct($.etaSeconds)," left"]})]}):i.jsx("span",{children:l.realtime!==null?"Recording in real time, keep this tab visible…":"Starting…"})}),i.jsx("button",{className:"btn ghost",onClick:()=>l.abort.abort(),children:"Cancel"})]}),l.result&&i.jsxs(i.Fragment,{children:[i.jsxs("p",{className:"ok",children:["Rendered ",i.jsx("b",{children:l.result.fileName})," · ",sl(l.result.bytes)," · ",l.result.videoCodec.toUpperCase()," + ",l.result.audioCodec.toUpperCase()," · in ",ct(l.result.seconds)]}),l.saveMsg&&i.jsx("p",{className:l.saved?"ok":"err",children:l.saveMsg}),i.jsxs("div",{className:"row",children:[l.blob&&i.jsx("button",{className:"btn primary",onClick:()=>void A(l.blob,l.result.fileName),children:l.saved?"Save again":"Save video"}),i.jsx("button",{className:"btn ghost",onClick:()=>u(null),children:"Close"})]})]}),l.error&&i.jsxs(i.Fragment,{children:[i.jsx("p",{className:"err",children:l.error}),i.jsx("button",{className:"btn ghost",onClick:()=>u(null),children:"Close"})]})]})})]})}function Yu({label:e,value:t,onChange:n}){const[o,r]=q.useState(ct(t,!0));return q.useEffect(()=>r(ct(t,!0)),[t]),i.jsxs("div",{className:"ctl time-input",children:[i.jsx("span",{className:"lbl",children:e}),i.jsx("input",{type:"text",value:o,onChange:a=>r(a.target.value),onBlur:()=>{const a=bv(o);a!==null?n(a):r(ct(t,!0))},onKeyDown:a=>a.key==="Enter"&&a.target.blur()}),i.jsx("button",{className:"btn small ghost",onClick:()=>n(oe.currentTime),title:"Use the playhead position",children:"← playhead"})]})}const ui=4,jv=.8,zv=640;let At=null,He=null,ho=null,Tn=null,Bo=null,jn=null,Ya=0,fi=0,Lv=0,en=0,Qa=0,Gd=ui,dr=!1,po=null,hr=null;function Nv(){po=null,hr?.(),hr=null}function Xd(){if(He&&!He.isLost)return!0;try{return He?.dispose(),At=document.createElement("canvas"),At.className="preset-live",He=new gc(At,{fontWeight:jr,fontsVersion:Pr}),!0}catch(e){return console.warn("preset preview unavailable",e),He=null,At=null,!1}}function Dv(){const e=V.get(),t=Pd();return!e.env||!e.interp||!e.track||t.length===0?null:((!ho||!Tn||Tn.channels!==t)&&(ho=new fc({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration}),Tn=null),(!Tn||Tn.env!==e.env||Tn.interp!==e.interp)&&(ho.setAnalysis(e.env,e.interp),Tn={channels:t,env:e.env,interp:e.interp}),ho)}function _v(){const e=V.get(),t=e.track?.duration??0,n=e.interp&&e.interp.drops.length?e.interp.drops[0]-1:t*.4,o=Math.max(0,Math.min(t-ui,n));return[o,Math.max(o+.5,Math.min(t,o+ui))]}function Yd(){if(!Bo||!He)return;const e=Bo.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),n=Math.min(zv,Math.max(64,Math.round(e.width*t))),o=Math.max(36,Math.round(n*e.height/Math.max(1,e.width)));(He.width!==n||He.height!==o)&&He.setSize(n,o)}function di(e,t){if(!He||!ho||!jn)return;const n=ho.compute(e,t,Lr(jn));He.render(jn,n,{time:e,dt:t,rangeStart:-1e6,rangeEnd:1e6,frame:Lv++},Nr(jn))}function Qd(){return Math.max(0,oe.visualTime+Q.get().sync.previewOffsetMs/1e3)}const Zd=e=>{if(Ya=requestAnimationFrame(Zd),!He||!Bo||!jn)return;if(He.isLost||V.get().exporting){xc();return}const t=Math.min(.1,Math.max(0,(e-fi)/1e3));fi=e,Yd(),oe.playing?(dr=!0,en=Qd()):(dr&&(dr=!1,en=Qa),en+=t,en>=Gd&&(en=Qa)),di(en,t)};function Fv(){V.get().exporting||Xd()}function hi(e,t){if(xc(),V.get().exporting)return;const n=Dv();if(!n){po={el:e,preset:t},hr=V.subscribe(()=>{const l=V.get();if(!po||l.stage!=="ready"||!l.env||!l.interp)return;const u=po;hr?.(),hr=null,setTimeout(()=>{po===u&&u.el.isConnected&&hi(u.el,u.preset)},0)});return}if(!Xd()||!At||!He)return;Bo=e;const o=Or(Q.get(),t);o.fx.fadeIn=0,o.fx.fadeOut=0,jn=o,vn(o.text.font),e.appendChild(At),Yd(),[Qa,Gd]=_v(),dr=oe.playing;const r=dr?Qd():Qa;He.reset(),n.reset();const a=1/30;for(let l=Math.max(0,r-jv);l<r-1e-6;l+=a)di(l,a);en=r,di(en,a);const s=At;requestAnimationFrame(()=>s.classList.add("on")),fi=performance.now(),Ya=requestAnimationFrame(Zd)}function xc(e){e&&e!==Bo&&e!==po?.el||(Nv(),cancelAnimationFrame(Ya),Ya=0,At&&(At.classList.remove("on"),At.remove()),Bo=null,jn=null)}const pi=new Map,mi=new Set;let ll="",il=!1,cl=!1,Jd=0;function Iv(e){return pi.get(e)}function Hv(){return Jd}function Ov(e){return mi.add(e),()=>mi.delete(e)}async function eh(){const e=V.get(),t=Pd();if(!e.env||!e.interp||!e.track||t.length===0)return;if(il){cl=!0;return}const n=Q.get(),o=[e.track.name,e.track.duration,n.meta.artist,n.meta.title,n.background.imageId,n.center.imageId,n.text.font].join("|");if(o===ll)return;ll=o,il=!0;let r=null;try{const a=document.createElement("canvas");r=new gc(a,{preserveDrawingBuffer:!0,loseContextOnDispose:!0,fontWeight:jr,fontsVersion:Pr}),r.setSize(320,180);const s=new fc({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration});s.setAnalysis(e.env,e.interp);const l=e.interp.drops.length?e.interp.drops[0]:Math.min(e.track.duration*.5,20),u=Math.min(e.track.duration,l+.42),f=30;let d=0;for(const p of ms){if(ll!==o)break;const g=Or(Q.get(),p);g.fx.fadeIn=0,g.fx.fadeOut=0,r.reset(),s.reset();for(let x=Math.max(0,u-.6);x<=u+1e-6;x+=1/f){const M=s.compute(x,1/f,Lr(g));r.render(g,M,{time:x,dt:1/f,rangeStart:0,rangeEnd:e.track.duration,frame:d++},Nr(g))}const y=await new Promise(x=>a.toBlob(x,"image/jpeg",.85));if(y){const x=pi.get(p.id);x&&URL.revokeObjectURL(x),pi.set(p.id,URL.createObjectURL(y)),Jd++,mi.forEach(M=>M())}await new Promise(x=>setTimeout(x,0))}}catch(a){console.warn("preset thumbnails failed",a)}finally{r?.dispose(),il=!1,cl&&(cl=!1,setTimeout(()=>void eh(),50))}}const fa={image:["Image / cover art","Your picture"],stage:["Festival stage","Scenes"],city:["Neon city skyline","Scenes"],aurora:["Aurora + mountains","Scenes"],stars:["Night sky","Scenes"],ocean:["Sunset ocean","Scenes"],clouds:["Dreamy clouds","Scenes"],rain:["Rainy window","Scenes"],tunnel:["Neon tunnel","Energetic"],warp:["Hyperspace warp","Energetic"],lasers:["Laser show","Energetic"],hex:["Hex shockwave grid","Energetic"],grid:["Retro grid + sun","Energetic"],kaleido:["Kaleidoscope fractal","Energetic"],plasma:["Liquid plasma","Energetic"],matrix:["Digital rain","Energetic"],sunburst:["Sunburst","Energetic"],nebula:["Nebula smoke","Soft & minimal"],bokeh:["Bokeh lights","Soft & minimal"],silk:["Silk lines","Soft & minimal"],shapes:["Floating shapes","Soft & minimal"],gradient:["Soft gradient","Soft & minimal"],void:["Minimal void","Soft & minimal"]},Qu=["Your picture","Scenes","Energetic","Soft & minimal"],Zu=[...qd].sort((e,t)=>Qu.indexOf(fa[e][1])-Qu.indexOf(fa[t][1])).map(e=>({value:e,label:fa[e][0],group:fa[e][1]})),da={"radial-bars":["Radial bars","Around the centre"],"radial-wave":["Radial layered wave","Around the centre"],hud:["Sci-fi HUD","Around the centre"],blob:["Liquid orb","Around the centre"],petals:["Flower / mandala","Around the centre"],arc:["Arc bars","Around the centre"],rings:["Level rings","Around the centre"],"circle-scope":["Circular scope","Around the centre"],"linear-bars":["Bars","Horizontal"],"center-bars":["Centre bars (audiogram)","Horizontal"],blocks:["LED meter","Horizontal"],dots:["Dot matrix","Horizontal"],line:["Thin line","Horizontal"],"linear-wave":["Mountain wave","Horizontal"],ribbons:["Voice ribbons","Voice & waveform"],waveform:["Scrolling waveform","Voice & waveform"],oscilloscope:["Oscilloscope","Voice & waveform"],ridges:["Ridgelines","Over time & 3D"],spectrogram:["Spectrogram","Over time & 3D"],terrain:["3D terrain","Over time & 3D"],none:["Off",void 0]},Ju=["Around the centre","Horizontal","Voice & waveform","Over time & 3D"],Uv=[...Ug].sort((e,t)=>Ju.indexOf(da[e][1]??"")-Ju.indexOf(da[t][1]??"")).map(e=>({value:e,label:da[e][0],group:da[e][1]})),qv={none:"Off",warp:"Warp",embers:"Embers",dust:"Dust",sparks:"Sparks",orbit:"Orbit",confetti:"Confetti",sphere:"3D sphere",snow:"Snow",rain:"Rain",bubbles:"Bubbles",fireflies:"Fireflies",petals:"Petals",hearts:"Hearts",notes:"Music notes"},$v=["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"],Vv=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffffff","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#00d2ff","#4a00e0","#8e2de2"],["#f72585","#7209b7","#4cc9f0"],["#ffafcc","#bde0fe","#cdb4db"],["#ff9e00","#ff006e","#8338ec"],["#ffd166","#c9a227","#fff1c1"],["#f4a261","#2a9d8f","#e9c46a"],["#48cae4","#023e8a","#ffd6a5"],["#52b788","#1b4332","#d8f3dc"],["#ffffff","#8a8a8a","#ffffff"]],Wv=typeof window<"u"&&!!window.matchMedia?.("(hover: none)").matches;function Kv({preset:e,active:t,onApply:n}){const o=q.useRef(null),r=q.useRef(0),a=q.useRef(!1),s=f=>{window.clearTimeout(r.current),r.current=window.setTimeout(()=>{o.current&&hi(o.current,e)},f)},l=()=>{window.clearTimeout(r.current),o.current&&xc(o.current)};q.useEffect(()=>l,[]);const u=Iv(e.id);return i.jsxs("button",{className:`preset${t?" on":""}`,onPointerEnter:f=>{f.pointerType!=="touch"&&s(140)},onPointerLeave:l,onPointerDown:f=>{f.pointerType==="touch"&&(a.current=!1,window.clearTimeout(r.current),r.current=window.setTimeout(()=>{a.current=!0,navigator.vibrate?.(8),o.current&&hi(o.current,e)},320))},onPointerUp:f=>{f.pointerType==="touch"&&l()},onPointerCancel:l,onFocus:f=>{try{f.currentTarget.matches(":focus-visible")&&s(250)}catch{}},onBlur:l,onContextMenu:f=>{a.current&&f.preventDefault()},onClick:f=>{if(a.current){a.current=!1,f.preventDefault();return}n()},children:[i.jsx("span",{ref:o,className:"swatch",style:{background:`linear-gradient(120deg, ${e.swatch[0]}, ${e.swatch[1]} 55%, ${e.swatch[2]})`},children:u&&i.jsx("img",{src:u,alt:"",loading:"lazy",draggable:!1})}),i.jsx("span",{className:"preset-name",children:e.name}),i.jsx("span",{className:"preset-tags",children:e.tags})]})}function Gv(){const[e,t]=q.useState(null),n=ge(V,l=>l.interp),o=ae(l=>l.meta.artist),r=ae(l=>l.meta.title),a=ae(l=>l.background.imageId),s=ae(l=>l.center.imageId);return q.useSyncExternalStore(Ov,Hv),q.useEffect(()=>{const l=setTimeout(()=>void eh(),400);return()=>clearTimeout(l)},[n,o,r,a,s]),i.jsxs("div",{className:"panel",onPointerEnter:l=>l.pointerType==="mouse"&&Fv(),children:[i.jsxs("div",{className:"row look-head",children:[i.jsxs(it,{children:[Wv?"Press and hold a look to preview it with your track, tap to use it.":"Hover a look to see it move with your track, click to use it."," Then fine-tune it in the other tabs. Your text, images and sync settings are kept."]}),i.jsx("button",{className:"btn small",title:"Random preset and colours",onClick:()=>{const l=Sg(Q.get());Q.set(l),t(null),vn(l.text.font)},children:"🎲 Surprise me"})]}),i.jsx("div",{className:"chips preset-jump",children:Du.map(l=>i.jsx("button",{className:"chip",onClick:()=>document.getElementById(`pg-${l.id}`)?.scrollIntoView({behavior:"smooth",block:"start"}),children:l.short},l.id))}),Du.map(({id:l,title:u})=>({id:l,title:u,list:ms.filter(f=>f.group===l)})).map(({id:l,title:u,list:f})=>i.jsxs("div",{children:[i.jsx("div",{className:"preset-group",id:`pg-${l}`,children:u}),i.jsx("div",{className:"preset-grid",children:f.map(d=>i.jsx(Kv,{preset:d,active:e===d.id,onApply:()=>{Q.set(Or(Q.get(),d)),t(d.id),vn(String(d.patch.text?.font??"Orbitron"))}},d.id))})]},l))]})}function Xv(){const e=ge(V,f=>f.track),t=ge(V,f=>f.interp),n=ae(f=>f.sync.bpmOverride),o=ae(f=>(f.sync.addedDrops?.length??0)+(f.sync.removedDrops?.length??0)),r=q.useRef(null),[a,s]=q.useState([]),l=()=>{const f=performance.now(),d=[...a.filter(p=>f-p<3e3),f];if(s(d),d.length>=4){const p=(d[d.length-1]-d[0])/(d.length-1);Ie("sync.bpmOverride",Math.round(6e4/p*10)/10)}},u=n??t?.bpm??0;return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Track",children:[i.jsxs("div",{className:"track-card",children:[i.jsx(Cv,{}),i.jsxs("div",{children:[i.jsx("div",{className:"track-name",children:e?e.name:"No track loaded"}),i.jsx("div",{className:"track-meta",children:e?`${ct(e.duration)} · ${e.sampleRate/1e3} kHz · ${e.channels===1?"mono":"stereo"}`:"Drop an audio file anywhere"})]})]}),i.jsxs("div",{className:"row",children:[i.jsx("button",{className:"btn primary",onClick:()=>r.current?.click(),children:"Open audio…"}),!e?.isDemo&&i.jsx("button",{className:"btn ghost",onClick:()=>void Nd(),children:"Load demo"})]}),i.jsx("input",{ref:r,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:f=>{const d=f.target.files?.[0];d&&gs(d,d.name,{persist:!0,autoMeta:!0}),f.target.value=""}}),i.jsx(Xa,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),i.jsx(Xa,{label:"Title",path:"meta.title",placeholder:"Track title"})]}),i.jsx(ve,{title:"Analysis",children:t?i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"stats",children:[i.jsxs("div",{children:[i.jsx("b",{children:t.bpm.toFixed(t.bpm%1?2:0)}),i.jsxs("span",{children:["BPM",n?" (manual)":""]})]}),i.jsxs("div",{children:[i.jsx("b",{children:t.kicks.length}),i.jsx("span",{children:"kicks"})]}),i.jsxs("div",{children:[i.jsx("b",{children:t.drops.length}),i.jsx("span",{children:"drops"})]}),i.jsxs("div",{children:[i.jsxs("b",{children:[Math.round(t.bpmConfidence*100),"%"]}),i.jsx("span",{children:"grid fit"})]})]}),i.jsx(it,{children:"Double-click the timeline to add a drop the analysis missed, or to remove a wrong one."}),o>0&&i.jsxs("button",{className:"btn small ghost",onClick:()=>Q.update(f=>{f.sync.addedDrops=[],f.sync.removedDrops=[]}),children:["Reset drop edits (",o,")"]}),t.drops.length>0&&i.jsx("div",{className:"chips",children:Array.from(t.drops).map((f,d)=>i.jsxs("button",{className:"chip",onClick:()=>xn(Math.max(0,f-4)),title:"Jump 4 s before the drop",children:["Drop ",d+1," · ",ct(f)]},d))})]}):i.jsx(it,{children:"Analysis appears here once a track is loaded."})}),i.jsxs(ve,{title:"Sync",children:[i.jsxs("div",{className:"ctl bpm-row",children:[i.jsx("span",{className:"lbl",children:"Tempo"}),i.jsxs("div",{className:"bpm-ctl",children:[i.jsx("input",{type:"number",min:40,max:400,step:.1,value:u?Number(u.toFixed(2)):"",onChange:f=>{const d=parseFloat(f.target.value);Ie("sync.bpmOverride",Number.isFinite(d)&&d>0?d:null)}}),i.jsx("button",{className:"btn small ghost",onClick:()=>Ie("sync.bpmOverride",u/2),title:"Half tempo",children:"½"}),i.jsx("button",{className:"btn small ghost",onClick:()=>Ie("sync.bpmOverride",u*2),title:"Double tempo",children:"×2"}),i.jsx("button",{className:"btn small ghost",onClick:l,title:"Tap along to the beat (4+ taps)",children:"Tap"}),i.jsx("button",{className:`btn small${n?"":" on"}`,onClick:()=>Ie("sync.bpmOverride",null),title:"Use detected tempo",children:"Auto"})]})]}),i.jsx(R,{label:"Beat offset",path:"sync.beatOffsetMs",min:-250,max:250,step:1,unit:" ms",hint:"Shifts the beat grid"}),i.jsx(R,{label:"Kick sensitivity",path:"sync.sensitivity",min:0,max:1,step:.01,display:100,unit:"%",hint:"Higher finds softer kicks"}),i.jsx(R,{label:"Kick decay",path:"sync.kickDecay",min:.05,max:.6,step:.01,unit:" s",hint:"How long each kick pulse lasts"}),i.jsx(R,{label:"Preview delay",path:"sync.previewOffsetMs",min:-150,max:150,step:1,unit:" ms",hint:"Only for the live preview; compensates Bluetooth / audio latency. Exports are always exact."}),i.jsx(it,{children:"Kicks, build-ups and drops are detected offline from the whole track, so the visuals hit exactly on the kick, including in the exported video."})]})]})}function Yv(){const e=ae(r=>r.background.mode),t=ae(r=>r.palette.dropColors),n=ae(r=>r.overlays.fire),o=ae(r=>r.overlays.crowd);return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Colours",children:[i.jsxs("div",{className:"palette-row",children:[i.jsx(kt,{label:"Primary",path:"palette.a"}),i.jsx(kt,{label:"Secondary",path:"palette.b"}),i.jsx(kt,{label:"Accent",path:"palette.c"})]}),i.jsx("div",{className:"palettes",children:Vv.map((r,a)=>i.jsx("button",{className:"pal",title:"Apply palette",style:{background:`linear-gradient(90deg, ${r[0]} 0 33%, ${r[1]} 33% 66%, ${r[2]} 66%)`},onClick:()=>Q.update(s=>{s.palette.a=r[0],s.palette.b=r[1],s.palette.c=r[2]})},a))}),i.jsx(wo,{label:"Drop colours",path:"palette.dropColors",hint:"Blend to a second palette when the track gets intense (drops)"}),t&&i.jsxs("div",{className:"palette-row",children:[i.jsx(kt,{label:"Drop primary",path:"palette.da"}),i.jsx(kt,{label:"Drop secondary",path:"palette.db"}),i.jsx(kt,{label:"Drop accent",path:"palette.dc"})]}),i.jsx(R,{label:"Hue drift",path:"palette.hueSpeed",min:-30,max:30,step:.5,unit:"°/s"}),i.jsx(R,{label:"Hue jump on drop",path:"palette.dropHueShift",min:0,max:180,step:1,unit:"°"})]}),i.jsxs(ve,{title:"Background",children:[i.jsx(Ao,{label:"Style",path:"background.mode",options:Zu}),i.jsx(Ao,{label:"Drop scene",path:"background.dropMode",options:[{value:"same",label:"Same as style"},...Zu]}),e==="image"?i.jsxs(i.Fragment,{children:[i.jsx(vc,{label:"Image",path:"background.imageId",hint:"Cover art or any picture; it pulses with the kicks"}),i.jsx(R,{label:"Blur",path:"background.imageBlur"}),i.jsx(R,{label:"Darken",path:"background.imageDim"}),i.jsx(R,{label:"Kick zoom",path:"background.imageKickZoom"}),i.jsx(R,{label:"Drift",path:"background.imageDrift",hint:"Slow Ken Burns motion"}),i.jsx(R,{label:"Kaleidoscope",path:"background.imageKaleido",min:0,max:12,step:1,hint:"0 = off"})]}):i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Speed",path:"background.speed"}),i.jsx(R,{label:"Scale",path:"background.scale"}),i.jsx(R,{label:"Detail",path:"background.detail"}),i.jsx(R,{label:"Twist",path:"background.twist"})]}),i.jsx(R,{label:"Brightness",path:"background.brightness",min:0,max:1.5}),i.jsx(R,{label:"Music reactivity",path:"background.react",hint:"How much energy and kicks drive the motion"})]}),i.jsxs(ve,{title:"Atmosphere",children:[i.jsx(R,{label:"Lasers",path:"overlays.lasers"}),i.jsx(R,{label:"Smoke",path:"overlays.smoke"}),i.jsx(R,{label:"Fire & pyro",path:"overlays.fire",hint:"Flames at the bottom; pyro jets fire on kicks"}),n>0&&i.jsx(R,{label:"Flame height",path:"overlays.fireHeight"}),i.jsx(R,{label:"God rays",path:"overlays.rays",hint:"Light rays streaming from the centre, brighter on kicks"}),i.jsx(R,{label:"Lightning",path:"overlays.lightning",hint:"Lightning strikes on every drop and on some big kicks"}),i.jsx(R,{label:"Festival crowd",path:"overlays.crowd",hint:"Backlit crowd silhouettes in the foreground; people jump on the kicks"}),o>0&&i.jsx(R,{label:"Crowd height",path:"overlays.crowdHeight"}),i.jsx(R,{label:"Light leaks",path:"overlays.leaks",hint:"Warm film light leaks drifting in from the edges, brighter on drops"})]})]})}function Qv(){const e=ae(g=>g.spectrum.style),t=ae(g=>g.center.enabled),n=ae(g=>g.particles.mode),o=$v.includes(e),r=["radial-wave","linear-wave","blob","ribbons","petals","rings"].includes(e),a=["radial-bars","linear-bars","center-bars","blocks","dots","arc","waveform"].includes(e),s=["radial-bars","linear-bars","blocks","dots","arc"].includes(e),l=e==="blocks"||e==="dots",u=!["oscilloscope","circle-scope","ribbons","rings"].includes(e),f=["radial-bars","radial-wave","circle-scope","petals"].includes(e),d=e==="rings"?"Rings":e==="ribbons"?"Ribbons":e==="petals"?"Petal layers":"Layers",p=e==="waveform"?"Bars":e==="petals"?"Bands (petals)":"Bands";return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Spectrum",children:[i.jsx(Ao,{label:"Style",path:"spectrum.style",options:Uv}),e!=="none"&&i.jsxs(i.Fragment,{children:[u&&i.jsx(R,{label:p,path:"spectrum.bars",min:16,max:160,step:1}),o?i.jsx(R,{label:"Radius",path:"spectrum.radius",min:.05,max:.4,step:.005}):i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Width",path:"spectrum.width",min:.2,max:1}),i.jsx(R,{label:"Position X",path:"spectrum.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"spectrum.y",min:-1,max:1})]}),i.jsx(R,{label:"Height",path:"spectrum.height",min:.02,max:.45,step:.005}),!l&&i.jsx(R,{label:"Thickness",path:"spectrum.thickness",min:0,max:.02,step:5e-4,digits:4}),(a||e==="rings")&&i.jsx(R,{label:"Gap",path:"spectrum.gap",min:0,max:.9}),e==="ridges"&&i.jsx(R,{label:"Line spacing",path:"spectrum.gap",min:0,max:.9}),a&&e!=="waveform"&&i.jsx(R,{label:"Smoothing",path:"spectrum.smooth",hint:"Blends each bar with its neighbours into soft hills"}),s&&i.jsx(wo,{label:"Peak caps",path:"spectrum.peaks",hint:"Small caps that hold at the peak and fall slowly"}),r&&i.jsx(R,{label:d,path:"spectrum.layers",min:1,max:8,step:1}),i.jsx(wo,{label:"Mirror",path:"spectrum.mirror"}),o&&i.jsx(R,{label:"Rotation",path:"spectrum.rotate",min:-180,max:180,step:1,unit:"°"}),i.jsx(pn,{label:"Colour",path:"spectrum.colorMode",options:[{value:"palette",label:"Palette"},{value:"reactive",label:"Reactive"},{value:"rainbow",label:"Rainbow"},{value:"mono",label:"Mono"}]}),i.jsx(R,{label:"Kick bounce",path:"spectrum.kickScale",min:0,max:1.5}),f&&i.jsx(R,{label:"Kick echo",path:"spectrum.echo",hint:"Copies of the spectrum fly outward as rings on each kick"}),i.jsx(R,{label:"Opacity",path:"spectrum.opacity"})]})]}),e!=="none"&&i.jsxs(ve,{title:"Spectrum tuning",defaultOpen:!1,children:[i.jsx(R,{label:"Fall speed",path:"spectrum.release",min:.03,max:.6,step:.01,unit:" s"}),i.jsx(R,{label:"Gain",path:"spectrum.gainDb",min:-24,max:24,step:.5,unit:" dB"}),i.jsx(R,{label:"Range",path:"spectrum.rangeDb",min:20,max:90,step:1,unit:" dB"}),i.jsx(R,{label:"Treble lift",path:"spectrum.tiltDb",min:0,max:8,step:.1,unit:" dB/oct"}),i.jsx(R,{label:"Lowest freq",path:"spectrum.minHz",min:20,max:200,step:1,unit:" Hz"}),i.jsx(R,{label:"Highest freq",path:"spectrum.maxHz",min:2e3,max:2e4,step:100,unit:" Hz"})]}),i.jsx(ve,{title:"Logo / centre",aside:i.jsx(Zv,{}),children:t?i.jsxs(i.Fragment,{children:[i.jsx(pn,{label:"Shape",path:"center.shape",options:[{value:"circle",label:"Circle"},{value:"square",label:"Cover"},{value:"vinyl",label:"Vinyl"}]}),i.jsx(vc,{label:"Logo / cover",path:"center.imageId",hint:"Your logo or cover art. On the vinyl it becomes the record label."}),i.jsx(R,{label:"Size",path:"center.radius",min:.04,max:.4,step:.005}),i.jsx(R,{label:"Kick pulse",path:"center.kickScale",min:0,max:1.5}),i.jsx(R,{label:"Ring",path:"center.ring"}),i.jsx(R,{label:"Ring glow",path:"center.ringGlow"}),i.jsx(R,{label:"Shock rings",path:"center.shockRings",hint:"Rings that fly out on each kick"}),i.jsx(R,{label:"Jelly wobble",path:"center.wobble",hint:"Squash and stretch on each kick"}),i.jsx(R,{label:"Spin",path:"center.spin",min:-1,max:1}),i.jsx(R,{label:"Position X",path:"center.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"center.y",min:-1,max:1})]}):i.jsx(it,{children:"Centre element is off. Radial spectrums still use this position."})}),i.jsxs(ve,{title:"Particles",children:[i.jsx(Ao,{label:"Type",path:"particles.mode",options:qg.map(g=>({value:g,label:qv[g]}))}),n!=="none"&&i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Amount",path:"particles.count",min:20,max:2500,step:10}),i.jsx(R,{label:"Size",path:"particles.size"}),i.jsx(R,{label:"Speed",path:"particles.speed"}),i.jsx(R,{label:"Kick boost",path:"particles.kickBoost",min:0,max:1.5}),i.jsx(R,{label:"Opacity",path:"particles.opacity"}),i.jsx(wo,{label:"Drop burst",path:"particles.dropBurst",hint:"An explosion of sparks on every drop"}),i.jsx(pn,{label:"Colour",path:"particles.colorMode",options:[{value:"palette",label:"Palette"},{value:"white",label:"White"},{value:"fire",label:"Fire"}]})]})]})]})}function Zv(){const e=ae(t=>t.center.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ie("center.enabled",!e),children:i.jsx("i",{})})}function Jv(){const e=ae(f=>f.text.enabled),t=ae(f=>f.text.font),n=ae(f=>f.progress.enabled),o=ae(f=>f.text.stroke),r=ae(f=>!!f.watermark.imageId),a=ae(f=>f.lyrics.cues.length),s=q.useRef(null);Wd();const l=q.useRef(null),u=dg();return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Title text",aside:i.jsx(e1,{}),children:[i.jsx(Xa,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),i.jsx(Xa,{label:"Title",path:"meta.title",placeholder:"Track title"}),e&&i.jsxs(i.Fragment,{children:[i.jsxs("label",{className:"ctl select",children:[i.jsx("span",{className:"lbl",children:"Font"}),i.jsxs("select",{value:t,style:{fontFamily:`"${t}"`},onChange:f=>{vn(f.target.value),Ie("text.font",f.target.value)},children:[u.length>0&&i.jsx("optgroup",{label:"Your fonts",children:u.map(f=>i.jsx("option",{value:f.family,children:f.label},f.family))}),i.jsx("optgroup",{label:"Built-in",children:dc.map(f=>i.jsx("option",{value:f.family,children:f.label},f.family))})]})]}),i.jsxs("div",{className:"row end",children:[i.jsx("button",{className:"btn small ghost",onClick:()=>l.current?.click(),children:"Upload font…"}),i.jsx("input",{ref:l,type:"file",accept:".ttf,.otf,.woff,.woff2",hidden:!0,onChange:async f=>{const d=f.target.files?.[0];if(d){try{const p=await Le.add(d,d.name);Ie("text.font",Le.fontFamily(p))}catch{Ye("That font file could not be loaded.","error")}f.target.value=""}}})]}),i.jsx(R,{label:"Size",path:"text.size",min:.015,max:.15,step:.001,digits:3}),i.jsx(R,{label:"Title size",path:"text.subSize",min:.2,max:1.2,hint:"Size of the second line relative to the first"}),i.jsx(R,{label:"Letter spacing",path:"text.spacing",min:-.05,max:.5}),i.jsx(wo,{label:"UPPERCASE",path:"text.uppercase"}),i.jsx(pn,{label:"Align",path:"text.align",options:[{value:"left",label:"Left"},{value:"center",label:"Centre"},{value:"right",label:"Right"}]}),i.jsx(R,{label:"Position X",path:"text.x",min:-1,max:1}),i.jsx(R,{label:"Position Y",path:"text.y",min:-1,max:1}),i.jsx(kt,{label:"Artist colour",path:"text.color"}),i.jsx(kt,{label:"Title colour",path:"text.subColor"}),i.jsx(R,{label:"Outline",path:"text.stroke"}),o>0&&i.jsx(kt,{label:"Outline colour",path:"text.strokeColor"}),i.jsx(R,{label:"Glow",path:"text.glow"}),i.jsx(R,{label:"Kick pulse",path:"text.pulse"}),i.jsx(R,{label:"Glitch",path:"text.glitch"}),i.jsx(Ao,{label:"Letter animation",path:"text.anim",options:[{value:"none",label:"None"},{value:"bounce",label:"Bounce on kicks"},{value:"wave",label:"Wave"},{value:"jitter",label:"Jitter"},{value:"flicker",label:"Neon flicker"},{value:"explode",label:"Explode on drops"}]}),i.jsx(R,{label:"Animation amount",path:"text.animAmount"}),i.jsx(R,{label:"Intro title card",path:"text.intro",min:0,max:10,step:.5,unit:" s",hint:"Shows the title big in the centre at the start of the video, then glides it into place (0 = off)"})]})]}),i.jsxs(ve,{title:"Lyrics / subtitles",defaultOpen:!1,children:[i.jsx(it,{children:"Load time-coded lyrics (.lrc) or subtitles (.srt). Each line pops in on time, using the title font."}),i.jsxs("div",{className:"row",children:[i.jsx("button",{className:"btn small",onClick:()=>s.current?.click(),children:"Load .lrc / .srt…"}),a>0&&i.jsxs("button",{className:"btn small ghost",onClick:()=>Ie("lyrics.cues",[]),children:["Clear (",a," lines)"]})]}),i.jsx("input",{ref:s,type:"file",accept:".lrc,.srt,.txt",hidden:!0,onChange:async f=>{const d=f.target.files?.[0];f.target.value="",d&&await _d(d)}}),a>0&&i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Position Y",path:"lyrics.y",min:-1,max:1}),i.jsx(R,{label:"Size",path:"lyrics.size",min:.015,max:.12,step:.001,digits:3}),i.jsx(kt,{label:"Colour",path:"lyrics.color"}),i.jsx(R,{label:"Glow",path:"lyrics.glow"}),i.jsx(wo,{label:"UPPERCASE",path:"lyrics.uppercase"})]})]}),i.jsxs(ve,{title:"Channel logo (watermark)",children:[i.jsx(vc,{label:"Image",path:"watermark.imageId",hint:"PNG with transparency works best"}),r&&i.jsxs(i.Fragment,{children:[i.jsx(pn,{label:"Corner",path:"watermark.corner",options:[{value:"tl",label:"↖"},{value:"tr",label:"↗"},{value:"bl",label:"↙"},{value:"br",label:"↘"}]}),i.jsx(R,{label:"Size",path:"watermark.size",min:.03,max:.4,step:.005}),i.jsx(R,{label:"Margin",path:"watermark.margin",min:0,max:.15,step:.005}),i.jsx(R,{label:"Opacity",path:"watermark.opacity"}),i.jsx(R,{label:"Kick pulse",path:"watermark.pulse"})]})]}),i.jsx(ve,{title:"Progress bar",aside:i.jsx(t1,{}),children:n?i.jsxs(i.Fragment,{children:[i.jsx(R,{label:"Position Y",path:"progress.y",min:-1,max:1}),i.jsx(R,{label:"Thickness",path:"progress.thickness",min:.001,max:.02,step:5e-4,digits:4}),i.jsx(kt,{label:"Colour",path:"progress.color"}),i.jsx(R,{label:"Glow",path:"progress.glow"})]}):i.jsx(it,{children:"Shows how far into the track the video is."})})]})}function e1(){const e=ae(t=>t.text.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ie("text.enabled",!e),children:i.jsx("i",{})})}function t1(){const e=ae(t=>t.progress.enabled);return i.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ie("progress.enabled",!e),children:i.jsx("i",{})})}function n1(){const e=ae(t=>t.fx.strobe);return i.jsxs("div",{className:"panel",children:[i.jsxs(ve,{title:"Impact",children:[i.jsx(R,{label:"Camera shake",path:"fx.shake"}),i.jsx(R,{label:"Zoom punch",path:"fx.zoomPunch"}),i.jsx(R,{label:"Zoom blur",path:"fx.zoomBlur",hint:"Radial motion blur on kicks and drops"}),i.jsx(R,{label:"Shockwave",path:"fx.shockwave",hint:"Screen ripple on each kick"}),i.jsx(R,{label:"Flash",path:"fx.flash",hint:"Light flash on kicks and drops"}),i.jsx(R,{label:"Strobe",path:"fx.strobe",hint:"Flashes on every beat during drops"}),e>.2&&i.jsx(it,{children:"⚠ Strong strobe can trigger photosensitive viewers. Consider a warning in your video description."}),i.jsx(R,{label:"Breakdown calm",path:"fx.dynamics",hint:"How much calmer breakdowns are than drops (uses the detected intensity)"}),i.jsx(R,{label:"Build-up tension",path:"fx.buildBoost",hint:"Extra shake and zoom ramping into each drop"}),i.jsx(R,{label:"Camera cuts",path:"fx.cuts",hint:"Jumps to a new camera angle on every bar during intense parts, like a VJ edit"}),i.jsx(R,{label:"Camera drift",path:"fx.drift",hint:"Slow, living camera motion"}),i.jsx(R,{label:"Breakdown blur",path:"fx.dreamy",hint:"Soft focus in breakdowns that sharpens through the build-up into the drop"})]}),i.jsxs(ve,{title:"Glow & colour",children:[i.jsx(R,{label:"Bloom",path:"fx.bloom",min:0,max:1.5}),i.jsx(R,{label:"Bloom threshold",path:"fx.bloomThreshold",min:0,max:1.5}),i.jsx(R,{label:"Bloom radius",path:"fx.bloomRadius"}),i.jsx(R,{label:"Lens flares",path:"fx.flare",hint:"Horizontal anamorphic streaks on bright lights, like a festival camera"}),i.jsx(R,{label:"Exposure",path:"fx.exposure",min:.3,max:2}),i.jsx(R,{label:"Contrast",path:"fx.contrast",min:.5,max:1.6}),i.jsx(R,{label:"Saturation",path:"fx.saturation",min:0,max:2})]}),i.jsxs(ve,{title:"Distortion",children:[i.jsx(R,{label:"Chromatic aberration",path:"fx.chromatic"}),i.jsx(R,{label:"Glitch",path:"fx.glitch",hint:"Slice / block glitches on strong kicks and drops"}),i.jsx(R,{label:"Trails",path:"fx.trails",hint:"Echo trails on spectrum and particles"}),i.jsx(R,{label:"Trail zoom",path:"fx.trailZoom"}),i.jsx(R,{label:"Trail spin",path:"fx.trailSpin",min:-1,max:1})]}),i.jsxs(ve,{title:"Film",children:[i.jsx(R,{label:"Vignette",path:"fx.vignette"}),i.jsx(R,{label:"Grain",path:"fx.grain",hint:"Grain makes video files bigger; keep it low for YouTube"}),i.jsx(R,{label:"Scanlines",path:"fx.scanlines"}),i.jsx(R,{label:"VHS tape",path:"fx.vhs",hint:"Wobbly lines, colour bleed and tracking noise"}),i.jsx(R,{label:"Old film",path:"fx.oldFilm",hint:"Sepia tint, flicker, dust and scratches"}),i.jsx(R,{label:"Pixelate",path:"fx.pixelate",hint:"Chunky pixels and fewer colours for an 8-bit look"}),i.jsx(R,{label:"Letterbox",path:"fx.letterbox"}),i.jsx(R,{label:"Fade in",path:"fx.fadeIn",min:0,max:8,step:.1,unit:" s"}),i.jsx(R,{label:"Fade out",path:"fx.fadeOut",min:0,max:8,step:.1,unit:" s"})]})]})}function th(){const e=document.querySelector(".preview-stage");if(!e)return;if(document.fullscreenElement){document.exitFullscreen?.();return}const t=e.requestFullscreen?.bind(e);if(!t){Ye("Fullscreen is not available here.","error");return}t().catch(()=>Ye("Fullscreen is not available here.","error"))}function o1(){const e=q.useRef(null),[t,n]=q.useState(!1),o=ae(xv),r=ge(V,p=>p.stage),a=ge(V,p=>p.progress),s=ge(V,p=>p.message),l=ge(V,p=>p.exporting),u=ge(V,p=>!!p.track?.isDemo),f=ge(V,p=>p.playing);q.useEffect(()=>{if(e.current)return Fe.attach(e.current),()=>Fe.detach()},[]),q.useEffect(()=>{Fe.invalidate()},[o]),q.useEffect(()=>{const p=()=>{n(!!document.fullscreenElement),Fe.invalidate()};return document.addEventListener("fullscreenchange",p),()=>document.removeEventListener("fullscreenchange",p)},[]);const d=r==="decoding"||r==="analyzing";return i.jsx("div",{className:"preview-wrap",children:i.jsxs("div",{className:"preview-stage",style:{"--ar":String(o)},children:[i.jsx("canvas",{ref:e,className:"preview-canvas",onClick:()=>void mc()}),d&&i.jsxs("div",{className:"overlay",children:[i.jsx("div",{className:"spinner"}),i.jsx("div",{className:"overlay-msg",children:s}),r==="analyzing"&&i.jsx("div",{className:"bar",children:i.jsx("i",{style:{width:`${Math.round(a*100)}%`}})})]}),r==="error"&&i.jsx("div",{className:"overlay error",children:i.jsx("div",{className:"overlay-msg",children:s})}),Fe.error&&i.jsx("div",{className:"overlay error",children:i.jsxs("div",{className:"overlay-msg",children:[/shader|compile|link/i.test(Fe.error)?"This device's graphics driver could not start the renderer":"WebGL2 is required",": ",Fe.error]})}),u&&r==="ready"&&!f&&i.jsx("div",{className:"demo-pill",children:"Demo track · drop your own music anywhere, or press Space to play"}),l&&i.jsx("div",{className:"overlay dim"}),i.jsx("button",{type:"button",className:"fs-btn",onClick:p=>{p.stopPropagation(),th()},title:t?"Exit fullscreen (F or Esc)":"Fullscreen (F)","aria-label":t?"Exit fullscreen":"Fullscreen",children:t?i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:i.jsx("path",{d:"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"})}):i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:i.jsx("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})})]})})}const r1={intro:"#3a3f55",breakdown:"#2f6fd6",build:"#ff9f1c",drop:"#ff2d6f",main:"#8a4dff",outro:"#3a3f55"};function a1(){const e=q.useRef(null),t=q.useRef(null),n=q.useRef(null),o=ge(V,w=>w.env),r=ge(V,w=>w.interp),a=ge(V,w=>w.track?.duration??0),s=ae(w=>w.export.rangeStart),l=ae(w=>w.export.rangeEnd),[u,f]=q.useState(800),[d,p]=q.useState(null),g=q.useRef(null),y=s!==null||l!==null;q.useEffect(()=>{const w=n.current;if(!w)return;const v=new ResizeObserver(()=>f(w.clientWidth));return v.observe(w),()=>v.disconnect()},[]),q.useEffect(()=>{const w=e.current;if(!w)return;const v=Math.min(2,window.devicePixelRatio||1),c=Math.max(100,u),h=76;w.width=c*v,w.height=h*v,w.style.width=`${c}px`,w.style.height=`${h}px`;const m=w.getContext("2d");if(m.setTransform(v,0,0,v,0,0),m.clearRect(0,0,c,h),!o||!a)return;const k=A=>A/a*c;if(r){for(const A of r.sections)m.fillStyle=r1[A.kind],m.globalAlpha=.9,m.fillRect(k(A.start),0,Math.max(1,k(A.end)-k(A.start)),5),m.globalAlpha=A.kind==="drop"?.1:A.kind==="build"?.08:0,m.fillRect(k(A.start),5,Math.max(1,k(A.end)-k(A.start)),h-5);m.globalAlpha=1}const b=o.overview,C=8+(h-8)/2,S=(h-14)/2;for(let A=0;A<c;A++){const T=Math.floor(A/c*b.buckets),N=Math.max(T+1,Math.floor((A+1)/c*b.buckets));let P=0,D=0,$=0,X=0;for(let E=T;E<N&&E<b.buckets;E++)P=Math.max(P,b.amp[E]),D=Math.max(D,b.low[E]),$=Math.max($,b.mid[E]),X=Math.max(X,b.high[E]);const K=D+$+X+1e-6,F=Math.round(255*Math.min(1,(D*1+$*1+X*.1)/K+.1)),B=Math.round(255*Math.min(1,(D*.15+$*.75+X*.85)/K+.1)),_=Math.round(255*Math.min(1,(D*.6+$*.1+X*1)/K+.15)),U=Math.max(1,P*S);m.fillStyle=`rgb(${F},${B},${_})`,m.fillRect(A,C-U,1,U*2)}if(r){if(r.kicks.length<c*1.5){m.fillStyle="rgba(255,255,255,0.35)";for(let A=0;A<r.kicks.length;A++)m.fillRect(Math.round(k(r.kicks[A])),h-4,1,4*r.kickStrength[A])}m.font="600 9px system-ui, sans-serif";for(let A=0;A<r.drops.length;A++){const T=Math.round(k(r.drops[A]))+.5;m.strokeStyle="#ff2d6f",m.lineWidth=1,m.beginPath(),m.moveTo(T,6),m.lineTo(T,h),m.stroke(),m.fillStyle="#ff2d6f",m.beginPath(),m.moveTo(T-4,6),m.lineTo(T+4,6),m.lineTo(T,11),m.fill(),m.fillText("DROP",T+4,16)}}if(s!==null||l!==null){const A=k(s??0),T=k(l??a);m.fillStyle="rgba(5,6,12,0.62)",m.fillRect(0,5,A,h),m.fillRect(T,5,c-T,h),m.fillStyle="#ffd60a",m.fillRect(A,5,2,h),m.fillRect(T-2,5,2,h)}},[o,r,a,u,s,l]),q.useEffect(()=>{let w=0;const v=()=>{w=requestAnimationFrame(v);const c=V.get().track?.duration??0;if(!c||!t.current)return;const h=oe.playing?ye.time:oe.currentTime;t.current.style.transform=`translateX(${(h/c*u).toFixed(1)}px)`};return w=requestAnimationFrame(v),()=>cancelAnimationFrame(w)},[u]);const x=w=>{const v=n.current.getBoundingClientRect();return Math.max(0,Math.min(a,(w-v.left)/v.width*a))},M=w=>{if(!y||!n.current||!a)return null;const v=n.current.getBoundingClientRect(),c=v.left+(s??0)/a*v.width,h=v.left+(l??a)/a*v.width;return Math.abs(w-c)<7?"start":Math.abs(w-h)<7?"end":null};return i.jsxs("div",{className:"timeline",ref:n,onPointerDown:w=>{w.target.setPointerCapture?.(w.pointerId),g.current=M(w.clientX),g.current||xn(x(w.clientX))},onPointerMove:w=>{const v=x(w.clientX);if(p(v),w.currentTarget.style.cursor=g.current||M(w.clientX)?"ew-resize":"pointer",w.buttons===1)if(g.current){const c=g.current;Q.update(h=>{const m=h.export.rangeStart??0,k=h.export.rangeEnd??a;c==="start"?h.export.rangeStart=Math.min(v,k-.5):h.export.rangeEnd=Math.max(v,m+.5)})}else xn(v)},onPointerUp:()=>g.current=null,onDoubleClick:w=>zg(x(w.clientX)),title:"Click to seek, double-click to add or remove a drop",onPointerLeave:()=>p(null),children:[i.jsx("canvas",{ref:e}),i.jsx("div",{className:"playhead",ref:t}),d!==null&&a>0&&i.jsx("div",{className:"tl-hover",style:{left:`${d/a*100}%`},children:ct(d)}),!o&&i.jsx("div",{className:"tl-empty",children:"Load a track to see its kicks, build-ups and drops"})]})}const s1={intro:"Intro",breakdown:"Breakdown",build:"Build-up",drop:"Drop",main:"Main",outro:"Outro"};function l1(){const e=ge(V,p=>p.playing),t=ge(V,p=>p.track?.duration??0),n=ge(V,p=>p.interp?.bpm??0),o=ge(V,p=>p.stage==="ready"),r=q.useRef(null),a=q.useRef(null),s=q.useRef(null),l=q.useRef(null),u=q.useRef(null),[f,d]=q.useState(.9);return q.useEffect(()=>{let p=0,g="";const y=()=>{p=requestAnimationFrame(y),u.current&&u.current.style.setProperty("--k",ye.kick.toFixed(3));const x=oe.playing?ye.time:oe.currentTime;if(r.current&&(r.current.textContent=ct(x,!0)),a.current&&(a.current.style.opacity=String(.15+.85*ye.kick)),s.current&&(s.current.style.transform=`scaleX(${ye.beatPhase.toFixed(3)})`),l.current&&ye.section!==g){g=ye.section;const M=l.current;M.textContent=s1[ye.section]??"",M.classList.toggle("hot",ye.section==="drop"),M.classList.remove("flash"),M.offsetWidth,(ye.section==="drop"||ye.section==="build")&&M.classList.add("flash")}};return p=requestAnimationFrame(y),()=>cancelAnimationFrame(p)},[]),i.jsxs("div",{className:"transport",children:[i.jsx("button",{ref:u,className:"play",onClick:()=>void mc(),disabled:!o,title:"Play / pause (Space)",children:e?i.jsx(Mv,{}):i.jsx(Sv,{})}),i.jsxs("div",{className:"time",children:[i.jsx("span",{ref:r,children:"0:00.0"}),i.jsxs("span",{className:"dur",children:[" / ",ct(t)]})]}),i.jsx("button",{className:"btn ghost small",onClick:()=>xn(Math.max(0,oe.currentTime-5)),title:"Back 5 s (←)",children:"−5s"}),i.jsx("button",{className:"btn ghost small",onClick:()=>xn(Math.min(t,oe.currentTime+5)),title:"Forward 5 s (→)",children:"+5s"}),i.jsx("div",{className:"spacer"}),i.jsxs("div",{className:"live",title:"Kick detector and beat phase",children:[i.jsx("span",{className:"led",ref:a}),i.jsx("span",{className:"beat",children:i.jsx("i",{ref:s})}),i.jsx("span",{className:"bpm",children:n?`${n.toFixed(n%1?1:0)} BPM`:"— BPM"}),i.jsx("span",{className:"section",ref:l})]}),i.jsxs("label",{className:"volume",title:"Preview volume",children:[i.jsx(Bv,{}),i.jsx("input",{type:"range",min:0,max:1,step:.01,value:f,style:{"--fill":`${f*100}%`},onChange:p=>{const g=parseFloat(p.target.value);d(g),oe.setVolume(g)}})]})]})}const i1=[{id:"look",label:"Presets"},{id:"audio",label:"Audio"},{id:"scene",label:"Scene"},{id:"elements",label:"Elements"},{id:"text",label:"Text"},{id:"fx",label:"FX"},{id:"export",label:"Export"}],c1=e=>e.type.startsWith("audio/")||/\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|aiff?)$/i.test(e.name),u1=e=>e.type.startsWith("image/"),f1=e=>/\.(ttf|otf|woff2?)$/i.test(e.name),d1=e=>/\.(canvasbeats|json)$/i.test(e.name),h1=e=>/\.(lrc|srt)$/i.test(e.name);async function e0(e){for(const t of Array.from(e))if(c1(t))gs(t,t.name,{persist:!0,autoMeta:!0});else if(u1(t)){const n=await Le.add(t,t.name);Q.update(o=>{o.background.imageId=n,o.background.mode="image"}),Ye("Image set as background. Use Elements › Logo to put an image in the centre.")}else if(f1(t)){const n=await Le.add(t,t.name);Ie("text.font",Le.fontFamily(n)),Ye(`Font "${t.name}" loaded.`)}else d1(t)?await nh(t):h1(t)?await _d(t):Ye(`Unsupported file: ${t.name}`,"error")}async function nh(e){try{const t=await Hg(await e.text());Q.set(t),vn(t.text.font),Ye(`Project "${e.name}" loaded.`)}catch(t){Ye(`Could not open project: ${t instanceof Error?t.message:String(t)}`,"error")}}async function t0(){const e=Q.get(),t=await Ig(e),n=Ud([e.meta.artist,e.meta.title].filter(Boolean).join(" - ")||"project"),o=Hd()?`${n}.canvasbeats.json`:`${n}.canvasbeats`,r=await ci(new Blob([t],{type:"application/json"}),o);r.ok?Ye("Project saved."):r.declined||Ye(r.message,"error")}function p1(){const e=ge(V,y=>y.tab),t=ge(V,y=>y.track),n=ge(V,y=>y.toast),o=ae(y=>y.text.font),[r,a]=q.useState(!1),s=q.useRef(null),l=q.useRef(null),[u,f]=q.useState(!1),[d,p]=q.useState(!1);q.useEffect(()=>{Pg(),jg()},[]),q.useEffect(()=>{vn(o)},[o]),q.useEffect(()=>{if(!n)return;f(!0);const y=setTimeout(()=>f(!1),4e3);return()=>clearTimeout(y)},[n]),q.useEffect(()=>{const y=h=>{const m=h.target,k=m&&(m.tagName==="INPUT"||m.tagName==="TEXTAREA"||m.tagName==="SELECT"||m.isContentEditable),b=h.ctrlKey||h.metaKey;if(b&&h.key.toLowerCase()==="z"){if(k)return;h.preventDefault(),h.shiftKey?Q.redo():Q.undo()}else if(b&&h.key.toLowerCase()==="y"){if(k)return;h.preventDefault(),Q.redo()}else if(b&&h.key.toLowerCase()==="s")h.preventDefault(),t0();else if(b&&h.key.toLowerCase()==="o")h.preventDefault(),l.current?.click();else{if(k)return;h.key==="f"||h.key==="F"?th():h.key==="?"?p(C=>!C):h.key==="Escape"?p(!1):h.code==="Space"?(h.preventDefault(),mc()):h.key==="ArrowLeft"?xn(Math.max(0,oe.currentTime-(h.shiftKey?1:5))):h.key==="ArrowRight"&&xn(oe.currentTime+(h.shiftKey?1:5))}};let x=0;const M=h=>{h.dataTransfer?.types.includes("Files")&&(x++,a(!0))},w=()=>{x=Math.max(0,x-1),x===0&&a(!1)},v=h=>h.preventDefault(),c=h=>{h.preventDefault(),x=0,a(!1),h.dataTransfer?.files?.length&&e0(h.dataTransfer.files)};return window.addEventListener("keydown",y),window.addEventListener("dragenter",M),window.addEventListener("dragleave",w),window.addEventListener("dragover",v),window.addEventListener("drop",c),()=>{window.removeEventListener("keydown",y),window.removeEventListener("dragenter",M),window.removeEventListener("dragleave",w),window.removeEventListener("dragover",v),window.removeEventListener("drop",c)}},[]);const g=y=>V.update(x=>void(x.tab=y),!1);return i.jsxs("div",{className:"app",children:[i.jsxs("header",{className:"topbar",children:[i.jsxs("div",{className:"brand",children:[i.jsx("img",{src:"./logo.svg",alt:"",width:26,height:26}),i.jsx("span",{className:"brand-name",children:"Canvasbeats"}),i.jsx("span",{className:"brand-tag",children:"music visualizer"})]}),i.jsx("div",{className:"now-playing",title:t?.name,children:t?t.name:""}),i.jsxs("div",{className:"actions",children:[i.jsx("button",{className:"btn ghost",onClick:()=>s.current?.click(),title:"Open an audio file (or drop it anywhere)",children:"Open audio"}),i.jsx("button",{className:"icon-btn",onClick:()=>Q.undo(),title:"Undo (Ctrl+Z)",children:i.jsx(Tv,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>Q.redo(),title:"Redo (Ctrl+Shift+Z)",children:i.jsx(Ev,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>l.current?.click(),title:"Open project (Ctrl+O)",children:i.jsx(Av,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>void t0(),title:"Save project file (Ctrl+S)",children:i.jsx(Rv,{})}),i.jsx("button",{className:"icon-btn",onClick:()=>p(!0),title:"Keyboard shortcuts (?)",children:"?"}),i.jsxs("button",{className:"btn primary",onClick:()=>g("export"),children:[i.jsx(Kd,{})," Export video"]})]}),i.jsx("input",{ref:s,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:y=>{y.target.files&&e0(y.target.files),y.target.value=""}}),i.jsx("input",{ref:l,type:"file",accept:".canvasbeats,.json",hidden:!0,onChange:y=>{const x=y.target.files?.[0];x&&nh(x),y.target.value=""}})]}),i.jsxs("main",{className:"main",children:[i.jsxs("div",{className:"stage-col",children:[i.jsx(o1,{}),i.jsx(l1,{}),i.jsx(a1,{})]}),i.jsxs("aside",{className:"sidebar",children:[i.jsx("nav",{className:"tabs",children:i1.map(y=>i.jsx("button",{className:e===y.id?"on":"",onClick:()=>g(y.id),children:y.label},y.id))}),i.jsxs("div",{className:"tab-body",children:[e==="look"&&i.jsx(Gv,{}),e==="audio"&&i.jsx(Xv,{}),e==="scene"&&i.jsx(Yv,{}),e==="elements"&&i.jsx(Qv,{}),e==="text"&&i.jsx(Jv,{}),e==="fx"&&i.jsx(n1,{}),e==="export"&&i.jsx(Pv,{})]})]})]}),d&&i.jsx("div",{className:"modal-backdrop",onClick:()=>p(!1),children:i.jsxs("div",{className:"modal",onClick:y=>y.stopPropagation(),children:[i.jsx("h3",{children:"Keyboard shortcuts"}),i.jsxs("div",{className:"shortcuts",children:[i.jsx("kbd",{children:"Space"}),i.jsx("span",{children:"Play / pause"}),i.jsx("kbd",{children:"← →"}),i.jsx("span",{children:"Seek 5 s (Shift: 1 s)"}),i.jsx("kbd",{children:"Ctrl Z"}),i.jsx("span",{children:"Undo (Ctrl Shift Z / Ctrl Y: redo)"}),i.jsx("kbd",{children:"Ctrl S"}),i.jsx("span",{children:"Save project file"}),i.jsx("kbd",{children:"Ctrl O"}),i.jsx("span",{children:"Open project file"}),i.jsx("kbd",{children:"F"}),i.jsx("span",{children:"Fullscreen watch mode"}),i.jsx("kbd",{children:"?"}),i.jsx("span",{children:"This help"})]}),i.jsx("p",{className:"hint",children:"Drop audio, cover art, fonts, .lrc/.srt lyrics or .canvasbeats projects anywhere. Double-click a slider to reset it. Drag the yellow handles on the timeline to change the export range."}),i.jsx("button",{className:"btn ghost",onClick:()=>p(!1),children:"Close"})]})}),r&&i.jsx("div",{className:"drop-overlay",children:i.jsxs("div",{children:[i.jsx("b",{children:"Drop it"}),i.jsx("span",{children:"audio · cover art / images · fonts · .lrc / .srt lyrics · .canvasbeats projects"})]})}),n&&i.jsx("div",{className:`toast ${n.kind}${u?" show":""}`,children:n.text},n.id)]})}Od();gd(document.getElementById("root")).render(i.jsx(_h.StrictMode,{children:i.jsx(p1,{})}));export{gc as E,fc as F,ri as _,Lg as s,Fd as t};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = []
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}