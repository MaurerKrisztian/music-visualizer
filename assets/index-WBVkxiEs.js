(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();function Jd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Tu={exports:{}},hs={},Eu={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gr=Symbol.for("react.element"),ep=Symbol.for("react.portal"),tp=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),op=Symbol.for("react.profiler"),rp=Symbol.for("react.provider"),ap=Symbol.for("react.context"),sp=Symbol.for("react.forward_ref"),ip=Symbol.for("react.suspense"),lp=Symbol.for("react.memo"),cp=Symbol.for("react.lazy"),Kc=Symbol.iterator;function up(e){return e===null||typeof e!="object"?null:(e=Kc&&e[Kc]||e["@@iterator"],typeof e=="function"?e:null)}var Ru={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Au=Object.assign,Bu={};function Wo(e,t,n){this.props=e,this.context=t,this.refs=Bu,this.updater=n||Ru}Wo.prototype.isReactComponent={};Wo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Wo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ju(){}ju.prototype=Wo.prototype;function Il(e,t,n){this.props=e,this.context=t,this.refs=Bu,this.updater=n||Ru}var Hl=Il.prototype=new ju;Hl.constructor=Il;Au(Hl,Wo.prototype);Hl.isPureReactComponent=!0;var Gc=Array.isArray,Pu=Object.prototype.hasOwnProperty,Ol={current:null},zu={key:!0,ref:!0,__self:!0,__source:!0};function Lu(e,t,n){var o,r={},a=null,s=null;if(t!=null)for(o in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)Pu.call(t,o)&&!zu.hasOwnProperty(o)&&(r[o]=t[o]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var l=Array(i),h=0;h<i;h++)l[h]=arguments[h+2];r.children=l}if(e&&e.defaultProps)for(o in i=e.defaultProps,i)r[o]===void 0&&(r[o]=i[o]);return{$$typeof:Gr,type:e,key:a,ref:s,props:r,_owner:Ol.current}}function fp(e,t){return{$$typeof:Gr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ul(e){return typeof e=="object"&&e!==null&&e.$$typeof===Gr}function hp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Yc=/\/+/g;function _s(e,t){return typeof e=="object"&&e!==null&&e.key!=null?hp(""+e.key):t.toString(36)}function Ca(e,t,n,o,r){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Gr:case ep:s=!0}}if(s)return s=e,r=r(s),e=o===""?"."+_s(s,0):o,Gc(r)?(n="",e!=null&&(n=e.replace(Yc,"$&/")+"/"),Ca(r,t,n,"",function(h){return h})):r!=null&&(Ul(r)&&(r=fp(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(Yc,"$&/")+"/")+e)),t.push(r)),1;if(s=0,o=o===""?".":o+":",Gc(e))for(var i=0;i<e.length;i++){a=e[i];var l=o+_s(a,i);s+=Ca(a,t,n,l,r)}else if(l=up(e),typeof l=="function")for(e=l.call(e),i=0;!(a=e.next()).done;)a=a.value,l=o+_s(a,i++),s+=Ca(a,t,n,l,r);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function sa(e,t,n){if(e==null)return e;var o=[],r=0;return Ca(e,o,"","",function(a){return t.call(n,a,r++)}),o}function dp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Xe={current:null},Ta={transition:null},pp={ReactCurrentDispatcher:Xe,ReactCurrentBatchConfig:Ta,ReactCurrentOwner:Ol};J.Children={map:sa,forEach:function(e,t,n){sa(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return sa(e,function(){t++}),t},toArray:function(e){return sa(e,function(t){return t})||[]},only:function(e){if(!Ul(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Component=Wo;J.Fragment=tp;J.Profiler=op;J.PureComponent=Il;J.StrictMode=np;J.Suspense=ip;J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pp;J.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var o=Au({},e.props),r=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=Ol.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(l in t)Pu.call(t,l)&&!zu.hasOwnProperty(l)&&(o[l]=t[l]===void 0&&i!==void 0?i[l]:t[l])}var l=arguments.length-2;if(l===1)o.children=n;else if(1<l){i=Array(l);for(var h=0;h<l;h++)i[h]=arguments[h+2];o.children=i}return{$$typeof:Gr,type:e.type,key:r,ref:a,props:o,_owner:s}};J.createContext=function(e){return e={$$typeof:ap,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:rp,_context:e},e.Consumer=e};J.createElement=Lu;J.createFactory=function(e){var t=Lu.bind(null,e);return t.type=e,t};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:sp,render:e}};J.isValidElement=Ul;J.lazy=function(e){return{$$typeof:cp,_payload:{_status:-1,_result:e},_init:dp}};J.memo=function(e,t){return{$$typeof:lp,type:e,compare:t===void 0?null:t}};J.startTransition=function(e){var t=Ta.transition;Ta.transition={};try{e()}finally{Ta.transition=t}};J.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};J.useCallback=function(e,t){return Xe.current.useCallback(e,t)};J.useContext=function(e){return Xe.current.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e){return Xe.current.useDeferredValue(e)};J.useEffect=function(e,t){return Xe.current.useEffect(e,t)};J.useId=function(){return Xe.current.useId()};J.useImperativeHandle=function(e,t,n){return Xe.current.useImperativeHandle(e,t,n)};J.useInsertionEffect=function(e,t){return Xe.current.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return Xe.current.useLayoutEffect(e,t)};J.useMemo=function(e,t){return Xe.current.useMemo(e,t)};J.useReducer=function(e,t,n){return Xe.current.useReducer(e,t,n)};J.useRef=function(e){return Xe.current.useRef(e)};J.useState=function(e){return Xe.current.useState(e)};J.useSyncExternalStore=function(e,t,n){return Xe.current.useSyncExternalStore(e,t,n)};J.useTransition=function(){return Xe.current.useTransition()};J.version="18.2.0";Eu.exports=J;var $=Eu.exports;const mp=Jd($);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vp=$,gp=Symbol.for("react.element"),xp=Symbol.for("react.fragment"),yp=Object.prototype.hasOwnProperty,wp=vp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,kp={key:!0,ref:!0,__self:!0,__source:!0};function Nu(e,t,n){var o,r={},a=null,s=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(o in t)yp.call(t,o)&&!kp.hasOwnProperty(o)&&(r[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps,t)r[o]===void 0&&(r[o]=t[o]);return{$$typeof:gp,type:e,key:a,ref:s,props:r,_owner:wp.current}}hs.Fragment=xp;hs.jsx=Nu;hs.jsxs=Nu;Tu.exports=hs;var c=Tu.exports,Du={exports:{}},ut={},Fu={exports:{}},_u={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(B,D){var q=B.length;B.push(D);e:for(;0<q;){var Y=q-1>>>1,W=B[Y];if(0<r(W,D))B[Y]=D,B[q]=W,q=Y;else break e}}function n(B){return B.length===0?null:B[0]}function o(B){if(B.length===0)return null;var D=B[0],q=B.pop();if(q!==D){B[0]=q;e:for(var Y=0,W=B.length,R=W>>>1;Y<R;){var L=2*(Y+1)-1,I=B[L],N=L+1,re=B[N];if(0>r(I,q))N<W&&0>r(re,I)?(B[Y]=re,B[N]=q,Y=N):(B[Y]=I,B[L]=q,Y=L);else if(N<W&&0>r(re,q))B[Y]=re,B[N]=q,Y=N;else break e}}return D}function r(B,D){var q=B.sortIndex-D.sortIndex;return q!==0?q:B.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,i=s.now();e.unstable_now=function(){return s.now()-i}}var l=[],h=[],f=1,p=null,m=3,x=!1,y=!1,M=!1,b=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(B){for(var D=n(h);D!==null;){if(D.callback===null)o(h);else if(D.startTime<=B)o(h),D.sortIndex=D.expirationTime,t(l,D);else break;D=n(h)}}function v(B){if(M=!1,d(B),!y)if(n(l)!==null)y=!0,G(k);else{var D=n(h);D!==null&&_(v,D.startTime-B)}}function k(B,D){y=!1,M&&(M=!1,g(S),S=-1),x=!0;var q=m;try{for(d(D),p=n(l);p!==null&&(!(p.expirationTime>D)||B&&!P());){var Y=p.callback;if(typeof Y=="function"){p.callback=null,m=p.priorityLevel;var W=Y(p.expirationTime<=D);D=e.unstable_now(),typeof W=="function"?p.callback=W:p===n(l)&&o(l),d(D)}else o(l);p=n(l)}if(p!==null)var R=!0;else{var L=n(h);L!==null&&_(v,L.startTime-D),R=!1}return R}finally{p=null,m=q,x=!1}}var w=!1,T=null,S=-1,C=5,E=-1;function P(){return!(e.unstable_now()-E<C)}function j(){if(T!==null){var B=e.unstable_now();E=B;var D=!0;try{D=T(!0,B)}finally{D?F():(w=!1,T=null)}}else w=!1}var F;if(typeof u=="function")F=function(){u(j)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,K=V.port2;V.port1.onmessage=j,F=function(){K.postMessage(null)}}else F=function(){b(j,0)};function G(B){T=B,w||(w=!0,F())}function _(B,D){S=b(function(){B(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(B){B.callback=null},e.unstable_continueExecution=function(){y||x||(y=!0,G(k))},e.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<B?Math.floor(1e3/B):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(B){switch(m){case 1:case 2:case 3:var D=3;break;default:D=m}var q=m;m=D;try{return B()}finally{m=q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(B,D){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var q=m;m=B;try{return D()}finally{m=q}},e.unstable_scheduleCallback=function(B,D,q){var Y=e.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?Y+q:Y):q=Y,B){case 1:var W=-1;break;case 2:W=250;break;case 5:W=1073741823;break;case 4:W=1e4;break;default:W=5e3}return W=q+W,B={id:f++,callback:D,priorityLevel:B,startTime:q,expirationTime:W,sortIndex:-1},q>Y?(B.sortIndex=q,t(h,B),n(l)===null&&B===n(h)&&(M?(g(S),S=-1):M=!0,_(v,q-Y))):(B.sortIndex=W,t(l,B),y||x||(y=!0,G(k))),B},e.unstable_shouldYield=P,e.unstable_wrapCallback=function(B){var D=m;return function(){var q=m;m=D;try{return B.apply(this,arguments)}finally{m=q}}}})(_u);Fu.exports=_u;var bp=Fu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu=$,ct=bp;function z(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hu=new Set,Br={};function to(e,t){Lo(e,t),Lo(e+"Capture",t)}function Lo(e,t){for(Br[e]=t,e=0;e<t.length;e++)Hu.add(t[e])}var Xt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ri=Object.prototype.hasOwnProperty,Sp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xc={},Qc={};function Mp(e){return Ri.call(Qc,e)?!0:Ri.call(Xc,e)?!1:Sp.test(e)?Qc[e]=!0:(Xc[e]=!0,!1)}function Cp(e,t,n,o){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Tp(e,t,n,o){if(t===null||typeof t>"u"||Cp(e,t,n,o))return!0;if(o)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Qe(e,t,n,o,r,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Fe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Fe[e]=new Qe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Fe[t]=new Qe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Fe[e]=new Qe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Fe[e]=new Qe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Fe[e]=new Qe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Fe[e]=new Qe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Fe[e]=new Qe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Fe[e]=new Qe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Fe[e]=new Qe(e,5,!1,e.toLowerCase(),null,!1,!1)});var ql=/[\-:]([a-z])/g;function $l(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ql,$l);Fe[t]=new Qe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ql,$l);Fe[t]=new Qe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ql,$l);Fe[t]=new Qe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Fe[e]=new Qe(e,1,!1,e.toLowerCase(),null,!1,!1)});Fe.xlinkHref=new Qe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Fe[e]=new Qe(e,1,!1,e.toLowerCase(),null,!0,!0)});function Wl(e,t,n,o){var r=Fe.hasOwnProperty(t)?Fe[t]:null;(r!==null?r.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Tp(t,n,r,o)&&(n=null),o||r===null?Mp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(t=r.attributeName,o=r.attributeNamespace,n===null?e.removeAttribute(t):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,o?e.setAttributeNS(o,t,n):e.setAttribute(t,n))))}var en=Iu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ia=Symbol.for("react.element"),ho=Symbol.for("react.portal"),po=Symbol.for("react.fragment"),Vl=Symbol.for("react.strict_mode"),Ai=Symbol.for("react.profiler"),Ou=Symbol.for("react.provider"),Uu=Symbol.for("react.context"),Kl=Symbol.for("react.forward_ref"),Bi=Symbol.for("react.suspense"),ji=Symbol.for("react.suspense_list"),Gl=Symbol.for("react.memo"),ln=Symbol.for("react.lazy"),qu=Symbol.for("react.offscreen"),Zc=Symbol.iterator;function tr(e){return e===null||typeof e!="object"?null:(e=Zc&&e[Zc]||e["@@iterator"],typeof e=="function"?e:null)}var xe=Object.assign,Is;function fr(e){if(Is===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Is=t&&t[1]||""}return`
`+Is+e}var Hs=!1;function Os(e,t){if(!e||Hs)return"";Hs=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(h){var o=h}Reflect.construct(e,[],t)}else{try{t.call()}catch(h){o=h}e.call(t.prototype)}else{try{throw Error()}catch(h){o=h}e()}}catch(h){if(h&&o&&typeof h.stack=="string"){for(var r=h.stack.split(`
`),a=o.stack.split(`
`),s=r.length-1,i=a.length-1;1<=s&&0<=i&&r[s]!==a[i];)i--;for(;1<=s&&0<=i;s--,i--)if(r[s]!==a[i]){if(s!==1||i!==1)do if(s--,i--,0>i||r[s]!==a[i]){var l=`
`+r[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=i);break}}}finally{Hs=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?fr(e):""}function Ep(e){switch(e.tag){case 5:return fr(e.type);case 16:return fr("Lazy");case 13:return fr("Suspense");case 19:return fr("SuspenseList");case 0:case 2:case 15:return e=Os(e.type,!1),e;case 11:return e=Os(e.type.render,!1),e;case 1:return e=Os(e.type,!0),e;default:return""}}function Pi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case po:return"Fragment";case ho:return"Portal";case Ai:return"Profiler";case Vl:return"StrictMode";case Bi:return"Suspense";case ji:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Uu:return(e.displayName||"Context")+".Consumer";case Ou:return(e._context.displayName||"Context")+".Provider";case Kl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gl:return t=e.displayName||null,t!==null?t:Pi(e.type)||"Memo";case ln:t=e._payload,e=e._init;try{return Pi(e(t))}catch{}}return null}function Rp(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pi(t);case 8:return t===Vl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Cn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $u(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ap(e){var t=$u(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(s){o=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return o},setValue:function(s){o=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function la(e){e._valueTracker||(e._valueTracker=Ap(e))}function Wu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),o="";return e&&(o=$u(e)?e.checked?"true":"false":e.value),e=o,e!==n?(t.setValue(e),!0):!1}function Fa(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function zi(e,t){var n=t.checked;return xe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Jc(e,t){var n=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;n=Cn(t.value!=null?t.value:n),e._wrapperState={initialChecked:o,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Vu(e,t){t=t.checked,t!=null&&Wl(e,"checked",t,!1)}function Li(e,t){Vu(e,t);var n=Cn(t.value),o=t.type;if(n!=null)o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ni(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ni(e,t.type,Cn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function e0(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ni(e,t,n){(t!=="number"||Fa(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var hr=Array.isArray;function Eo(e,t,n,o){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&o&&(e[n].defaultSelected=!0)}else{for(n=""+Cn(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,o&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Di(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(z(91));return xe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function t0(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(z(92));if(hr(n)){if(1<n.length)throw Error(z(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Cn(n)}}function Ku(e,t){var n=Cn(t.value),o=Cn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),o!=null&&(e.defaultValue=""+o)}function n0(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Gu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Gu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ca,Yu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,o,r){MSApp.execUnsafeLocalFunction(function(){return e(t,n,o,r)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ca=ca||document.createElement("div"),ca.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ca.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function jr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Bp=["Webkit","ms","Moz","O"];Object.keys(xr).forEach(function(e){Bp.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),xr[t]=xr[e]})});function Xu(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||xr.hasOwnProperty(e)&&xr[e]?(""+t).trim():t+"px"}function Qu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var o=n.indexOf("--")===0,r=Xu(n,t[n],o);n==="float"&&(n="cssFloat"),o?e.setProperty(n,r):e[n]=r}}var jp=xe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _i(e,t){if(t){if(jp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(z(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(z(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(z(61))}if(t.style!=null&&typeof t.style!="object")throw Error(z(62))}}function Ii(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hi=null;function Yl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Oi=null,Ro=null,Ao=null;function o0(e){if(e=Qr(e)){if(typeof Oi!="function")throw Error(z(280));var t=e.stateNode;t&&(t=gs(t),Oi(e.stateNode,e.type,t))}}function Zu(e){Ro?Ao?Ao.push(e):Ao=[e]:Ro=e}function Ju(){if(Ro){var e=Ro,t=Ao;if(Ao=Ro=null,o0(e),t)for(e=0;e<t.length;e++)o0(t[e])}}function ef(e,t){return e(t)}function tf(){}var Us=!1;function nf(e,t,n){if(Us)return e(t,n);Us=!0;try{return ef(e,t,n)}finally{Us=!1,(Ro!==null||Ao!==null)&&(tf(),Ju())}}function Pr(e,t){var n=e.stateNode;if(n===null)return null;var o=gs(n);if(o===null)return null;n=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(z(231,t,typeof n));return n}var Ui=!1;if(Xt)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){Ui=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{Ui=!1}function Pp(e,t,n,o,r,a,s,i,l){var h=Array.prototype.slice.call(arguments,3);try{t.apply(n,h)}catch(f){this.onError(f)}}var yr=!1,_a=null,Ia=!1,qi=null,zp={onError:function(e){yr=!0,_a=e}};function Lp(e,t,n,o,r,a,s,i,l){yr=!1,_a=null,Pp.apply(zp,arguments)}function Np(e,t,n,o,r,a,s,i,l){if(Lp.apply(this,arguments),yr){if(yr){var h=_a;yr=!1,_a=null}else throw Error(z(198));Ia||(Ia=!0,qi=h)}}function no(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function of(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function r0(e){if(no(e)!==e)throw Error(z(188))}function Dp(e){var t=e.alternate;if(!t){if(t=no(e),t===null)throw Error(z(188));return t!==e?null:e}for(var n=e,o=t;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(o=r.return,o!==null){n=o;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return r0(r),e;if(a===o)return r0(r),t;a=a.sibling}throw Error(z(188))}if(n.return!==o.return)n=r,o=a;else{for(var s=!1,i=r.child;i;){if(i===n){s=!0,n=r,o=a;break}if(i===o){s=!0,o=r,n=a;break}i=i.sibling}if(!s){for(i=a.child;i;){if(i===n){s=!0,n=a,o=r;break}if(i===o){s=!0,o=a,n=r;break}i=i.sibling}if(!s)throw Error(z(189))}}if(n.alternate!==o)throw Error(z(190))}if(n.tag!==3)throw Error(z(188));return n.stateNode.current===n?e:t}function rf(e){return e=Dp(e),e!==null?af(e):null}function af(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=af(e);if(t!==null)return t;e=e.sibling}return null}var sf=ct.unstable_scheduleCallback,a0=ct.unstable_cancelCallback,Fp=ct.unstable_shouldYield,_p=ct.unstable_requestPaint,ke=ct.unstable_now,Ip=ct.unstable_getCurrentPriorityLevel,Xl=ct.unstable_ImmediatePriority,lf=ct.unstable_UserBlockingPriority,Ha=ct.unstable_NormalPriority,Hp=ct.unstable_LowPriority,cf=ct.unstable_IdlePriority,ds=null,Ft=null;function Op(e){if(Ft&&typeof Ft.onCommitFiberRoot=="function")try{Ft.onCommitFiberRoot(ds,e,void 0,(e.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:$p,Up=Math.log,qp=Math.LN2;function $p(e){return e>>>=0,e===0?32:31-(Up(e)/qp|0)|0}var ua=64,fa=4194304;function dr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Oa(e,t){var n=e.pendingLanes;if(n===0)return 0;var o=0,r=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var i=s&~r;i!==0?o=dr(i):(a&=s,a!==0&&(o=dr(a)))}else s=n&~r,s!==0?o=dr(s):a!==0&&(o=dr(a));if(o===0)return 0;if(t!==0&&t!==o&&!(t&r)&&(r=o&-o,a=t&-t,r>=a||r===16&&(a&4194240)!==0))return t;if(o&4&&(o|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)n=31-Tt(t),r=1<<n,o|=e[n],t&=~r;return o}function Wp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vp(e,t){for(var n=e.suspendedLanes,o=e.pingedLanes,r=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Tt(a),i=1<<s,l=r[s];l===-1?(!(i&n)||i&o)&&(r[s]=Wp(i,t)):l<=t&&(e.expiredLanes|=i),a&=~i}}function $i(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function uf(){var e=ua;return ua<<=1,!(ua&4194240)&&(ua=64),e}function qs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Yr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Tt(t),e[t]=n}function Kp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-Tt(n),a=1<<r;t[r]=0,o[r]=-1,e[r]=-1,n&=~a}}function Ql(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var o=31-Tt(n),r=1<<o;r&t|e[o]&t&&(e[o]|=t),n&=~r}}var se=0;function ff(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var hf,Zl,df,pf,mf,Wi=!1,ha=[],vn=null,gn=null,xn=null,zr=new Map,Lr=new Map,fn=[],Gp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function s0(e,t){switch(e){case"focusin":case"focusout":vn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":xn=null;break;case"pointerover":case"pointerout":zr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lr.delete(t.pointerId)}}function or(e,t,n,o,r,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:o,nativeEvent:a,targetContainers:[r]},t!==null&&(t=Qr(t),t!==null&&Zl(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Yp(e,t,n,o,r){switch(t){case"focusin":return vn=or(vn,e,t,n,o,r),!0;case"dragenter":return gn=or(gn,e,t,n,o,r),!0;case"mouseover":return xn=or(xn,e,t,n,o,r),!0;case"pointerover":var a=r.pointerId;return zr.set(a,or(zr.get(a)||null,e,t,n,o,r)),!0;case"gotpointercapture":return a=r.pointerId,Lr.set(a,or(Lr.get(a)||null,e,t,n,o,r)),!0}return!1}function vf(e){var t=In(e.target);if(t!==null){var n=no(t);if(n!==null){if(t=n.tag,t===13){if(t=of(n),t!==null){e.blockedOn=t,mf(e.priority,function(){df(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ea(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Vi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var o=new n.constructor(n.type,n);Hi=o,n.target.dispatchEvent(o),Hi=null}else return t=Qr(n),t!==null&&Zl(t),e.blockedOn=n,!1;t.shift()}return!0}function i0(e,t,n){Ea(e)&&n.delete(t)}function Xp(){Wi=!1,vn!==null&&Ea(vn)&&(vn=null),gn!==null&&Ea(gn)&&(gn=null),xn!==null&&Ea(xn)&&(xn=null),zr.forEach(i0),Lr.forEach(i0)}function rr(e,t){e.blockedOn===t&&(e.blockedOn=null,Wi||(Wi=!0,ct.unstable_scheduleCallback(ct.unstable_NormalPriority,Xp)))}function Nr(e){function t(r){return rr(r,e)}if(0<ha.length){rr(ha[0],e);for(var n=1;n<ha.length;n++){var o=ha[n];o.blockedOn===e&&(o.blockedOn=null)}}for(vn!==null&&rr(vn,e),gn!==null&&rr(gn,e),xn!==null&&rr(xn,e),zr.forEach(t),Lr.forEach(t),n=0;n<fn.length;n++)o=fn[n],o.blockedOn===e&&(o.blockedOn=null);for(;0<fn.length&&(n=fn[0],n.blockedOn===null);)vf(n),n.blockedOn===null&&fn.shift()}var Bo=en.ReactCurrentBatchConfig,Ua=!0;function Qp(e,t,n,o){var r=se,a=Bo.transition;Bo.transition=null;try{se=1,Jl(e,t,n,o)}finally{se=r,Bo.transition=a}}function Zp(e,t,n,o){var r=se,a=Bo.transition;Bo.transition=null;try{se=4,Jl(e,t,n,o)}finally{se=r,Bo.transition=a}}function Jl(e,t,n,o){if(Ua){var r=Vi(e,t,n,o);if(r===null)Js(e,t,o,qa,n),s0(e,o);else if(Yp(r,e,t,n,o))o.stopPropagation();else if(s0(e,o),t&4&&-1<Gp.indexOf(e)){for(;r!==null;){var a=Qr(r);if(a!==null&&hf(a),a=Vi(e,t,n,o),a===null&&Js(e,t,o,qa,n),a===r)break;r=a}r!==null&&o.stopPropagation()}else Js(e,t,o,null,n)}}var qa=null;function Vi(e,t,n,o){if(qa=null,e=Yl(o),e=In(e),e!==null)if(t=no(e),t===null)e=null;else if(n=t.tag,n===13){if(e=of(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return qa=e,null}function gf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ip()){case Xl:return 1;case lf:return 4;case Ha:case Hp:return 16;case cf:return 536870912;default:return 16}default:return 16}}var dn=null,ec=null,Ra=null;function xf(){if(Ra)return Ra;var e,t=ec,n=t.length,o,r="value"in dn?dn.value:dn.textContent,a=r.length;for(e=0;e<n&&t[e]===r[e];e++);var s=n-e;for(o=1;o<=s&&t[n-o]===r[a-o];o++);return Ra=r.slice(e,1<o?1-o:void 0)}function Aa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function da(){return!0}function l0(){return!1}function ft(e){function t(n,o,r,a,s){this._reactName=n,this._targetInst=r,this.type=o,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(n=e[i],this[i]=n?n(a):a[i]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?da:l0,this.isPropagationStopped=l0,this}return xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=da)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=da)},persist:function(){},isPersistent:da}),t}var Vo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tc=ft(Vo),Xr=xe({},Vo,{view:0,detail:0}),Jp=ft(Xr),$s,Ws,ar,ps=xe({},Xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ar&&(ar&&e.type==="mousemove"?($s=e.screenX-ar.screenX,Ws=e.screenY-ar.screenY):Ws=$s=0,ar=e),$s)},movementY:function(e){return"movementY"in e?e.movementY:Ws}}),c0=ft(ps),em=xe({},ps,{dataTransfer:0}),tm=ft(em),nm=xe({},Xr,{relatedTarget:0}),Vs=ft(nm),om=xe({},Vo,{animationName:0,elapsedTime:0,pseudoElement:0}),rm=ft(om),am=xe({},Vo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sm=ft(am),im=xe({},Vo,{data:0}),u0=ft(im),lm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},um={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=um[e])?!!t[e]:!1}function nc(){return fm}var hm=xe({},Xr,{key:function(e){if(e.key){var t=lm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Aa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cm[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nc,charCode:function(e){return e.type==="keypress"?Aa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Aa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dm=ft(hm),pm=xe({},ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),f0=ft(pm),mm=xe({},Xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nc}),vm=ft(mm),gm=xe({},Vo,{propertyName:0,elapsedTime:0,pseudoElement:0}),xm=ft(gm),ym=xe({},ps,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),wm=ft(ym),km=[9,13,27,32],oc=Xt&&"CompositionEvent"in window,wr=null;Xt&&"documentMode"in document&&(wr=document.documentMode);var bm=Xt&&"TextEvent"in window&&!wr,yf=Xt&&(!oc||wr&&8<wr&&11>=wr),h0=" ",d0=!1;function wf(e,t){switch(e){case"keyup":return km.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var mo=!1;function Sm(e,t){switch(e){case"compositionend":return kf(t);case"keypress":return t.which!==32?null:(d0=!0,h0);case"textInput":return e=t.data,e===h0&&d0?null:e;default:return null}}function Mm(e,t){if(mo)return e==="compositionend"||!oc&&wf(e,t)?(e=xf(),Ra=ec=dn=null,mo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return yf&&t.locale!=="ko"?null:t.data;default:return null}}var Cm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function p0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Cm[e.type]:t==="textarea"}function bf(e,t,n,o){Zu(o),t=$a(t,"onChange"),0<t.length&&(n=new tc("onChange","change",null,n,o),e.push({event:n,listeners:t}))}var kr=null,Dr=null;function Tm(e){zf(e,0)}function ms(e){var t=xo(e);if(Wu(t))return e}function Em(e,t){if(e==="change")return t}var Sf=!1;if(Xt){var Ks;if(Xt){var Gs="oninput"in document;if(!Gs){var m0=document.createElement("div");m0.setAttribute("oninput","return;"),Gs=typeof m0.oninput=="function"}Ks=Gs}else Ks=!1;Sf=Ks&&(!document.documentMode||9<document.documentMode)}function v0(){kr&&(kr.detachEvent("onpropertychange",Mf),Dr=kr=null)}function Mf(e){if(e.propertyName==="value"&&ms(Dr)){var t=[];bf(t,Dr,e,Yl(e)),nf(Tm,t)}}function Rm(e,t,n){e==="focusin"?(v0(),kr=t,Dr=n,kr.attachEvent("onpropertychange",Mf)):e==="focusout"&&v0()}function Am(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ms(Dr)}function Bm(e,t){if(e==="click")return ms(t)}function jm(e,t){if(e==="input"||e==="change")return ms(t)}function Pm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Rt=typeof Object.is=="function"?Object.is:Pm;function Fr(e,t){if(Rt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),o=Object.keys(t);if(n.length!==o.length)return!1;for(o=0;o<n.length;o++){var r=n[o];if(!Ri.call(t,r)||!Rt(e[r],t[r]))return!1}return!0}function g0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function x0(e,t){var n=g0(e);e=0;for(var o;n;){if(n.nodeType===3){if(o=e+n.textContent.length,e<=t&&o>=t)return{node:n,offset:t-e};e=o}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=g0(n)}}function Cf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Cf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Tf(){for(var e=window,t=Fa();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fa(e.document)}return t}function rc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function zm(e){var t=Tf(),n=e.focusedElem,o=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Cf(n.ownerDocument.documentElement,n)){if(o!==null&&rc(n)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,a=Math.min(o.start,r);o=o.end===void 0?a:Math.min(o.end,r),!e.extend&&a>o&&(r=o,o=a,a=r),r=x0(n,a);var s=x0(n,o);r&&s&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),a>o?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Lm=Xt&&"documentMode"in document&&11>=document.documentMode,vo=null,Ki=null,br=null,Gi=!1;function y0(e,t,n){var o=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gi||vo==null||vo!==Fa(o)||(o=vo,"selectionStart"in o&&rc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),br&&Fr(br,o)||(br=o,o=$a(Ki,"onSelect"),0<o.length&&(t=new tc("onSelect","select",null,t,n),e.push({event:t,listeners:o}),t.target=vo)))}function pa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var go={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionend:pa("Transition","TransitionEnd")},Ys={},Ef={};Xt&&(Ef=document.createElement("div").style,"AnimationEvent"in window||(delete go.animationend.animation,delete go.animationiteration.animation,delete go.animationstart.animation),"TransitionEvent"in window||delete go.transitionend.transition);function vs(e){if(Ys[e])return Ys[e];if(!go[e])return e;var t=go[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ef)return Ys[e]=t[n];return e}var Rf=vs("animationend"),Af=vs("animationiteration"),Bf=vs("animationstart"),jf=vs("transitionend"),Pf=new Map,w0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function An(e,t){Pf.set(e,t),to(t,[e])}for(var Xs=0;Xs<w0.length;Xs++){var Qs=w0[Xs],Nm=Qs.toLowerCase(),Dm=Qs[0].toUpperCase()+Qs.slice(1);An(Nm,"on"+Dm)}An(Rf,"onAnimationEnd");An(Af,"onAnimationIteration");An(Bf,"onAnimationStart");An("dblclick","onDoubleClick");An("focusin","onFocus");An("focusout","onBlur");An(jf,"onTransitionEnd");Lo("onMouseEnter",["mouseout","mouseover"]);Lo("onMouseLeave",["mouseout","mouseover"]);Lo("onPointerEnter",["pointerout","pointerover"]);Lo("onPointerLeave",["pointerout","pointerover"]);to("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));to("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));to("onBeforeInput",["compositionend","keypress","textInput","paste"]);to("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));to("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));to("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fm=new Set("cancel close invalid load scroll toggle".split(" ").concat(pr));function k0(e,t,n){var o=e.type||"unknown-event";e.currentTarget=n,Np(o,t,void 0,e),e.currentTarget=null}function zf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var o=e[n],r=o.event;o=o.listeners;e:{var a=void 0;if(t)for(var s=o.length-1;0<=s;s--){var i=o[s],l=i.instance,h=i.currentTarget;if(i=i.listener,l!==a&&r.isPropagationStopped())break e;k0(r,i,h),a=l}else for(s=0;s<o.length;s++){if(i=o[s],l=i.instance,h=i.currentTarget,i=i.listener,l!==a&&r.isPropagationStopped())break e;k0(r,i,h),a=l}}}if(Ia)throw e=qi,Ia=!1,qi=null,e}function fe(e,t){var n=t[Ji];n===void 0&&(n=t[Ji]=new Set);var o=e+"__bubble";n.has(o)||(Lf(t,e,2,!1),n.add(o))}function Zs(e,t,n){var o=0;t&&(o|=4),Lf(n,e,o,t)}var ma="_reactListening"+Math.random().toString(36).slice(2);function _r(e){if(!e[ma]){e[ma]=!0,Hu.forEach(function(n){n!=="selectionchange"&&(Fm.has(n)||Zs(n,!1,e),Zs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ma]||(t[ma]=!0,Zs("selectionchange",!1,t))}}function Lf(e,t,n,o){switch(gf(t)){case 1:var r=Qp;break;case 4:r=Zp;break;default:r=Jl}n=r.bind(null,t,n,e),r=void 0,!Ui||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),o?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Js(e,t,n,o,r){var a=o;if(!(t&1)&&!(t&2)&&o!==null)e:for(;;){if(o===null)return;var s=o.tag;if(s===3||s===4){var i=o.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(s===4)for(s=o.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;i!==null;){if(s=In(i),s===null)return;if(l=s.tag,l===5||l===6){o=a=s;continue e}i=i.parentNode}}o=o.return}nf(function(){var h=a,f=Yl(n),p=[];e:{var m=Pf.get(e);if(m!==void 0){var x=tc,y=e;switch(e){case"keypress":if(Aa(n)===0)break e;case"keydown":case"keyup":x=dm;break;case"focusin":y="focus",x=Vs;break;case"focusout":y="blur",x=Vs;break;case"beforeblur":case"afterblur":x=Vs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=c0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=tm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=vm;break;case Rf:case Af:case Bf:x=rm;break;case jf:x=xm;break;case"scroll":x=Jp;break;case"wheel":x=wm;break;case"copy":case"cut":case"paste":x=sm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=f0}var M=(t&4)!==0,b=!M&&e==="scroll",g=M?m!==null?m+"Capture":null:m;M=[];for(var u=h,d;u!==null;){d=u;var v=d.stateNode;if(d.tag===5&&v!==null&&(d=v,g!==null&&(v=Pr(u,g),v!=null&&M.push(Ir(u,v,d)))),b)break;u=u.return}0<M.length&&(m=new x(m,y,null,n,f),p.push({event:m,listeners:M}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&n!==Hi&&(y=n.relatedTarget||n.fromElement)&&(In(y)||y[Qt]))break e;if((x||m)&&(m=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,x?(y=n.relatedTarget||n.toElement,x=h,y=y?In(y):null,y!==null&&(b=no(y),y!==b||y.tag!==5&&y.tag!==6)&&(y=null)):(x=null,y=h),x!==y)){if(M=c0,v="onMouseLeave",g="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(M=f0,v="onPointerLeave",g="onPointerEnter",u="pointer"),b=x==null?m:xo(x),d=y==null?m:xo(y),m=new M(v,u+"leave",x,n,f),m.target=b,m.relatedTarget=d,v=null,In(f)===h&&(M=new M(g,u+"enter",y,n,f),M.target=d,M.relatedTarget=b,v=M),b=v,x&&y)t:{for(M=x,g=y,u=0,d=M;d;d=so(d))u++;for(d=0,v=g;v;v=so(v))d++;for(;0<u-d;)M=so(M),u--;for(;0<d-u;)g=so(g),d--;for(;u--;){if(M===g||g!==null&&M===g.alternate)break t;M=so(M),g=so(g)}M=null}else M=null;x!==null&&b0(p,m,x,M,!1),y!==null&&b!==null&&b0(p,b,y,M,!0)}}e:{if(m=h?xo(h):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var k=Em;else if(p0(m))if(Sf)k=jm;else{k=Am;var w=Rm}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(k=Bm);if(k&&(k=k(e,h))){bf(p,k,n,f);break e}w&&w(e,m,h),e==="focusout"&&(w=m._wrapperState)&&w.controlled&&m.type==="number"&&Ni(m,"number",m.value)}switch(w=h?xo(h):window,e){case"focusin":(p0(w)||w.contentEditable==="true")&&(vo=w,Ki=h,br=null);break;case"focusout":br=Ki=vo=null;break;case"mousedown":Gi=!0;break;case"contextmenu":case"mouseup":case"dragend":Gi=!1,y0(p,n,f);break;case"selectionchange":if(Lm)break;case"keydown":case"keyup":y0(p,n,f)}var T;if(oc)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else mo?wf(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(yf&&n.locale!=="ko"&&(mo||S!=="onCompositionStart"?S==="onCompositionEnd"&&mo&&(T=xf()):(dn=f,ec="value"in dn?dn.value:dn.textContent,mo=!0)),w=$a(h,S),0<w.length&&(S=new u0(S,e,null,n,f),p.push({event:S,listeners:w}),T?S.data=T:(T=kf(n),T!==null&&(S.data=T)))),(T=bm?Sm(e,n):Mm(e,n))&&(h=$a(h,"onBeforeInput"),0<h.length&&(f=new u0("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:h}),f.data=T))}zf(p,t)})}function Ir(e,t,n){return{instance:e,listener:t,currentTarget:n}}function $a(e,t){for(var n=t+"Capture",o=[];e!==null;){var r=e,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=Pr(e,n),a!=null&&o.unshift(Ir(e,a,r)),a=Pr(e,t),a!=null&&o.push(Ir(e,a,r))),e=e.return}return o}function so(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function b0(e,t,n,o,r){for(var a=t._reactName,s=[];n!==null&&n!==o;){var i=n,l=i.alternate,h=i.stateNode;if(l!==null&&l===o)break;i.tag===5&&h!==null&&(i=h,r?(l=Pr(n,a),l!=null&&s.unshift(Ir(n,l,i))):r||(l=Pr(n,a),l!=null&&s.push(Ir(n,l,i)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var _m=/\r\n?/g,Im=/\u0000|\uFFFD/g;function S0(e){return(typeof e=="string"?e:""+e).replace(_m,`
`).replace(Im,"")}function va(e,t,n){if(t=S0(t),S0(e)!==t&&n)throw Error(z(425))}function Wa(){}var Yi=null,Xi=null;function Qi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Zi=typeof setTimeout=="function"?setTimeout:void 0,Hm=typeof clearTimeout=="function"?clearTimeout:void 0,M0=typeof Promise=="function"?Promise:void 0,Om=typeof queueMicrotask=="function"?queueMicrotask:typeof M0<"u"?function(e){return M0.resolve(null).then(e).catch(Um)}:Zi;function Um(e){setTimeout(function(){throw e})}function ei(e,t){var n=t,o=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(o===0){e.removeChild(r),Nr(t);return}o--}else n!=="$"&&n!=="$?"&&n!=="$!"||o++;n=r}while(n);Nr(t)}function yn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function C0(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Ko=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Ko,Hr="__reactProps$"+Ko,Qt="__reactContainer$"+Ko,Ji="__reactEvents$"+Ko,qm="__reactListeners$"+Ko,$m="__reactHandles$"+Ko;function In(e){var t=e[Lt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qt]||n[Lt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=C0(e);e!==null;){if(n=e[Lt])return n;e=C0(e)}return t}e=n,n=e.parentNode}return null}function Qr(e){return e=e[Lt]||e[Qt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function xo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(z(33))}function gs(e){return e[Hr]||null}var el=[],yo=-1;function Bn(e){return{current:e}}function de(e){0>yo||(e.current=el[yo],el[yo]=null,yo--)}function ue(e,t){yo++,el[yo]=e.current,e.current=t}var Tn={},$e=Bn(Tn),tt=Bn(!1),Kn=Tn;function No(e,t){var n=e.type.contextTypes;if(!n)return Tn;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=t[a];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function nt(e){return e=e.childContextTypes,e!=null}function Va(){de(tt),de($e)}function T0(e,t,n){if($e.current!==Tn)throw Error(z(168));ue($e,t),ue(tt,n)}function Nf(e,t,n){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return n;o=o.getChildContext();for(var r in o)if(!(r in t))throw Error(z(108,Rp(e)||"Unknown",r));return xe({},n,o)}function Ka(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Tn,Kn=$e.current,ue($e,e),ue(tt,tt.current),!0}function E0(e,t,n){var o=e.stateNode;if(!o)throw Error(z(169));n?(e=Nf(e,t,Kn),o.__reactInternalMemoizedMergedChildContext=e,de(tt),de($e),ue($e,e)):de(tt),ue(tt,n)}var Vt=null,xs=!1,ti=!1;function Df(e){Vt===null?Vt=[e]:Vt.push(e)}function Wm(e){xs=!0,Df(e)}function jn(){if(!ti&&Vt!==null){ti=!0;var e=0,t=se;try{var n=Vt;for(se=1;e<n.length;e++){var o=n[e];do o=o(!0);while(o!==null)}Vt=null,xs=!1}catch(r){throw Vt!==null&&(Vt=Vt.slice(e+1)),sf(Xl,jn),r}finally{se=t,ti=!1}}return null}var wo=[],ko=0,Ga=null,Ya=0,ht=[],dt=0,Gn=null,Kt=1,Gt="";function Fn(e,t){wo[ko++]=Ya,wo[ko++]=Ga,Ga=e,Ya=t}function Ff(e,t,n){ht[dt++]=Kt,ht[dt++]=Gt,ht[dt++]=Gn,Gn=e;var o=Kt;e=Gt;var r=32-Tt(o)-1;o&=~(1<<r),n+=1;var a=32-Tt(t)+r;if(30<a){var s=r-r%5;a=(o&(1<<s)-1).toString(32),o>>=s,r-=s,Kt=1<<32-Tt(t)+r|n<<r|o,Gt=a+e}else Kt=1<<a|n<<r|o,Gt=e}function ac(e){e.return!==null&&(Fn(e,1),Ff(e,1,0))}function sc(e){for(;e===Ga;)Ga=wo[--ko],wo[ko]=null,Ya=wo[--ko],wo[ko]=null;for(;e===Gn;)Gn=ht[--dt],ht[dt]=null,Gt=ht[--dt],ht[dt]=null,Kt=ht[--dt],ht[dt]=null}var lt=null,it=null,pe=!1,St=null;function _f(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function R0(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,lt=e,it=yn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,lt=e,it=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Gn!==null?{id:Kt,overflow:Gt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,lt=e,it=null,!0):!1;default:return!1}}function tl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function nl(e){if(pe){var t=it;if(t){var n=t;if(!R0(e,t)){if(tl(e))throw Error(z(418));t=yn(n.nextSibling);var o=lt;t&&R0(e,t)?_f(o,n):(e.flags=e.flags&-4097|2,pe=!1,lt=e)}}else{if(tl(e))throw Error(z(418));e.flags=e.flags&-4097|2,pe=!1,lt=e}}}function A0(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;lt=e}function ga(e){if(e!==lt)return!1;if(!pe)return A0(e),pe=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Qi(e.type,e.memoizedProps)),t&&(t=it)){if(tl(e))throw If(),Error(z(418));for(;t;)_f(e,t),t=yn(t.nextSibling)}if(A0(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){it=yn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}it=null}}else it=lt?yn(e.stateNode.nextSibling):null;return!0}function If(){for(var e=it;e;)e=yn(e.nextSibling)}function Do(){it=lt=null,pe=!1}function ic(e){St===null?St=[e]:St.push(e)}var Vm=en.ReactCurrentBatchConfig;function kt(e,t){if(e&&e.defaultProps){t=xe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}var Xa=Bn(null),Qa=null,bo=null,lc=null;function cc(){lc=bo=Qa=null}function uc(e){var t=Xa.current;de(Xa),e._currentValue=t}function ol(e,t,n){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===n)break;e=e.return}}function jo(e,t){Qa=e,lc=bo=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(et=!0),e.firstContext=null)}function gt(e){var t=e._currentValue;if(lc!==e)if(e={context:e,memoizedValue:t,next:null},bo===null){if(Qa===null)throw Error(z(308));bo=e,Qa.dependencies={lanes:0,firstContext:e}}else bo=bo.next=e;return t}var Hn=null;function fc(e){Hn===null?Hn=[e]:Hn.push(e)}function Hf(e,t,n,o){var r=t.interleaved;return r===null?(n.next=n,fc(t)):(n.next=r.next,r.next=n),t.interleaved=n,Zt(e,o)}function Zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var cn=!1;function hc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Of(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Yt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function wn(e,t,n){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,oe&2){var r=o.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),o.pending=t,Zt(e,n)}return r=o.interleaved,r===null?(t.next=t,fc(o)):(t.next=r.next,r.next=t),o.interleaved=t,Zt(e,n)}function Ba(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ql(e,n)}}function B0(e,t){var n=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,n===o)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?r=a=t:a=a.next=t}else r=a=t;n={baseState:o.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:o.shared,effects:o.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Za(e,t,n,o){var r=e.updateQueue;cn=!1;var a=r.firstBaseUpdate,s=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var l=i,h=l.next;l.next=null,s===null?a=h:s.next=h,s=l;var f=e.alternate;f!==null&&(f=f.updateQueue,i=f.lastBaseUpdate,i!==s&&(i===null?f.firstBaseUpdate=h:i.next=h,f.lastBaseUpdate=l))}if(a!==null){var p=r.baseState;s=0,f=h=l=null,i=a;do{var m=i.lane,x=i.eventTime;if((o&m)===m){f!==null&&(f=f.next={eventTime:x,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var y=e,M=i;switch(m=t,x=n,M.tag){case 1:if(y=M.payload,typeof y=="function"){p=y.call(x,p,m);break e}p=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=M.payload,m=typeof y=="function"?y.call(x,p,m):y,m==null)break e;p=xe({},p,m);break e;case 2:cn=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,m=r.effects,m===null?r.effects=[i]:m.push(i))}else x={eventTime:x,lane:m,tag:i.tag,payload:i.payload,callback:i.callback,next:null},f===null?(h=f=x,l=p):f=f.next=x,s|=m;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;m=i,i=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(f===null&&(l=p),r.baseState=l,r.firstBaseUpdate=h,r.lastBaseUpdate=f,t=r.shared.interleaved,t!==null){r=t;do s|=r.lane,r=r.next;while(r!==t)}else a===null&&(r.shared.lanes=0);Xn|=s,e.lanes=s,e.memoizedState=p}}function j0(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],r=o.callback;if(r!==null){if(o.callback=null,o=n,typeof r!="function")throw Error(z(191,r));r.call(o)}}}var Uf=new Iu.Component().refs;function rl(e,t,n,o){t=e.memoizedState,n=n(o,t),n=n==null?t:xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ys={isMounted:function(e){return(e=e._reactInternals)?no(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var o=Ye(),r=bn(e),a=Yt(o,r);a.payload=t,n!=null&&(a.callback=n),t=wn(e,a,r),t!==null&&(Et(t,e,r,o),Ba(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var o=Ye(),r=bn(e),a=Yt(o,r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=wn(e,a,r),t!==null&&(Et(t,e,r,o),Ba(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ye(),o=bn(e),r=Yt(n,o);r.tag=2,t!=null&&(r.callback=t),t=wn(e,r,o),t!==null&&(Et(t,e,o,n),Ba(t,e,o))}};function P0(e,t,n,o,r,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,a,s):t.prototype&&t.prototype.isPureReactComponent?!Fr(n,o)||!Fr(r,a):!0}function qf(e,t,n){var o=!1,r=Tn,a=t.contextType;return typeof a=="object"&&a!==null?a=gt(a):(r=nt(t)?Kn:$e.current,o=t.contextTypes,a=(o=o!=null)?No(e,r):Tn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ys,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),t}function z0(e,t,n,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,o),t.state!==e&&ys.enqueueReplaceState(t,t.state,null)}function al(e,t,n,o){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs=Uf,hc(e);var a=t.contextType;typeof a=="object"&&a!==null?r.context=gt(a):(a=nt(t)?Kn:$e.current,r.context=No(e,a)),r.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(rl(e,t,a,n),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&ys.enqueueReplaceState(r,r.state,null),Za(e,n,r,o),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function sr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(z(309));var o=n.stateNode}if(!o)throw Error(z(147,e));var r=o,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var i=r.refs;i===Uf&&(i=r.refs={}),s===null?delete i[a]:i[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(z(284));if(!n._owner)throw Error(z(290,e))}return e}function xa(e,t){throw e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function L0(e){var t=e._init;return t(e._payload)}function $f(e){function t(g,u){if(e){var d=g.deletions;d===null?(g.deletions=[u],g.flags|=16):d.push(u)}}function n(g,u){if(!e)return null;for(;u!==null;)t(g,u),u=u.sibling;return null}function o(g,u){for(g=new Map;u!==null;)u.key!==null?g.set(u.key,u):g.set(u.index,u),u=u.sibling;return g}function r(g,u){return g=Sn(g,u),g.index=0,g.sibling=null,g}function a(g,u,d){return g.index=d,e?(d=g.alternate,d!==null?(d=d.index,d<u?(g.flags|=2,u):d):(g.flags|=2,u)):(g.flags|=1048576,u)}function s(g){return e&&g.alternate===null&&(g.flags|=2),g}function i(g,u,d,v){return u===null||u.tag!==6?(u=li(d,g.mode,v),u.return=g,u):(u=r(u,d),u.return=g,u)}function l(g,u,d,v){var k=d.type;return k===po?f(g,u,d.props.children,v,d.key):u!==null&&(u.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ln&&L0(k)===u.type)?(v=r(u,d.props),v.ref=sr(g,u,d),v.return=g,v):(v=Da(d.type,d.key,d.props,null,g.mode,v),v.ref=sr(g,u,d),v.return=g,v)}function h(g,u,d,v){return u===null||u.tag!==4||u.stateNode.containerInfo!==d.containerInfo||u.stateNode.implementation!==d.implementation?(u=ci(d,g.mode,v),u.return=g,u):(u=r(u,d.children||[]),u.return=g,u)}function f(g,u,d,v,k){return u===null||u.tag!==7?(u=$n(d,g.mode,v,k),u.return=g,u):(u=r(u,d),u.return=g,u)}function p(g,u,d){if(typeof u=="string"&&u!==""||typeof u=="number")return u=li(""+u,g.mode,d),u.return=g,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case ia:return d=Da(u.type,u.key,u.props,null,g.mode,d),d.ref=sr(g,null,u),d.return=g,d;case ho:return u=ci(u,g.mode,d),u.return=g,u;case ln:var v=u._init;return p(g,v(u._payload),d)}if(hr(u)||tr(u))return u=$n(u,g.mode,d,null),u.return=g,u;xa(g,u)}return null}function m(g,u,d,v){var k=u!==null?u.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return k!==null?null:i(g,u,""+d,v);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ia:return d.key===k?l(g,u,d,v):null;case ho:return d.key===k?h(g,u,d,v):null;case ln:return k=d._init,m(g,u,k(d._payload),v)}if(hr(d)||tr(d))return k!==null?null:f(g,u,d,v,null);xa(g,d)}return null}function x(g,u,d,v,k){if(typeof v=="string"&&v!==""||typeof v=="number")return g=g.get(d)||null,i(u,g,""+v,k);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ia:return g=g.get(v.key===null?d:v.key)||null,l(u,g,v,k);case ho:return g=g.get(v.key===null?d:v.key)||null,h(u,g,v,k);case ln:var w=v._init;return x(g,u,d,w(v._payload),k)}if(hr(v)||tr(v))return g=g.get(d)||null,f(u,g,v,k,null);xa(u,v)}return null}function y(g,u,d,v){for(var k=null,w=null,T=u,S=u=0,C=null;T!==null&&S<d.length;S++){T.index>S?(C=T,T=null):C=T.sibling;var E=m(g,T,d[S],v);if(E===null){T===null&&(T=C);break}e&&T&&E.alternate===null&&t(g,T),u=a(E,u,S),w===null?k=E:w.sibling=E,w=E,T=C}if(S===d.length)return n(g,T),pe&&Fn(g,S),k;if(T===null){for(;S<d.length;S++)T=p(g,d[S],v),T!==null&&(u=a(T,u,S),w===null?k=T:w.sibling=T,w=T);return pe&&Fn(g,S),k}for(T=o(g,T);S<d.length;S++)C=x(T,g,S,d[S],v),C!==null&&(e&&C.alternate!==null&&T.delete(C.key===null?S:C.key),u=a(C,u,S),w===null?k=C:w.sibling=C,w=C);return e&&T.forEach(function(P){return t(g,P)}),pe&&Fn(g,S),k}function M(g,u,d,v){var k=tr(d);if(typeof k!="function")throw Error(z(150));if(d=k.call(d),d==null)throw Error(z(151));for(var w=k=null,T=u,S=u=0,C=null,E=d.next();T!==null&&!E.done;S++,E=d.next()){T.index>S?(C=T,T=null):C=T.sibling;var P=m(g,T,E.value,v);if(P===null){T===null&&(T=C);break}e&&T&&P.alternate===null&&t(g,T),u=a(P,u,S),w===null?k=P:w.sibling=P,w=P,T=C}if(E.done)return n(g,T),pe&&Fn(g,S),k;if(T===null){for(;!E.done;S++,E=d.next())E=p(g,E.value,v),E!==null&&(u=a(E,u,S),w===null?k=E:w.sibling=E,w=E);return pe&&Fn(g,S),k}for(T=o(g,T);!E.done;S++,E=d.next())E=x(T,g,S,E.value,v),E!==null&&(e&&E.alternate!==null&&T.delete(E.key===null?S:E.key),u=a(E,u,S),w===null?k=E:w.sibling=E,w=E);return e&&T.forEach(function(j){return t(g,j)}),pe&&Fn(g,S),k}function b(g,u,d,v){if(typeof d=="object"&&d!==null&&d.type===po&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case ia:e:{for(var k=d.key,w=u;w!==null;){if(w.key===k){if(k=d.type,k===po){if(w.tag===7){n(g,w.sibling),u=r(w,d.props.children),u.return=g,g=u;break e}}else if(w.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ln&&L0(k)===w.type){n(g,w.sibling),u=r(w,d.props),u.ref=sr(g,w,d),u.return=g,g=u;break e}n(g,w);break}else t(g,w);w=w.sibling}d.type===po?(u=$n(d.props.children,g.mode,v,d.key),u.return=g,g=u):(v=Da(d.type,d.key,d.props,null,g.mode,v),v.ref=sr(g,u,d),v.return=g,g=v)}return s(g);case ho:e:{for(w=d.key;u!==null;){if(u.key===w)if(u.tag===4&&u.stateNode.containerInfo===d.containerInfo&&u.stateNode.implementation===d.implementation){n(g,u.sibling),u=r(u,d.children||[]),u.return=g,g=u;break e}else{n(g,u);break}else t(g,u);u=u.sibling}u=ci(d,g.mode,v),u.return=g,g=u}return s(g);case ln:return w=d._init,b(g,u,w(d._payload),v)}if(hr(d))return y(g,u,d,v);if(tr(d))return M(g,u,d,v);xa(g,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,u!==null&&u.tag===6?(n(g,u.sibling),u=r(u,d),u.return=g,g=u):(n(g,u),u=li(d,g.mode,v),u.return=g,g=u),s(g)):n(g,u)}return b}var Fo=$f(!0),Wf=$f(!1),Zr={},_t=Bn(Zr),Or=Bn(Zr),Ur=Bn(Zr);function On(e){if(e===Zr)throw Error(z(174));return e}function dc(e,t){switch(ue(Ur,t),ue(Or,e),ue(_t,Zr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Fi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Fi(t,e)}de(_t),ue(_t,t)}function _o(){de(_t),de(Or),de(Ur)}function Vf(e){On(Ur.current);var t=On(_t.current),n=Fi(t,e.type);t!==n&&(ue(Or,e),ue(_t,n))}function pc(e){Or.current===e&&(de(_t),de(Or))}var me=Bn(0);function Ja(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ni=[];function mc(){for(var e=0;e<ni.length;e++)ni[e]._workInProgressVersionPrimary=null;ni.length=0}var ja=en.ReactCurrentDispatcher,oi=en.ReactCurrentBatchConfig,Yn=0,ge=null,Ce=null,Pe=null,es=!1,Sr=!1,qr=0,Km=0;function He(){throw Error(z(321))}function vc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Rt(e[n],t[n]))return!1;return!0}function gc(e,t,n,o,r,a){if(Yn=a,ge=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ja.current=e===null||e.memoizedState===null?Qm:Zm,e=n(o,r),Sr){a=0;do{if(Sr=!1,qr=0,25<=a)throw Error(z(301));a+=1,Pe=Ce=null,t.updateQueue=null,ja.current=Jm,e=n(o,r)}while(Sr)}if(ja.current=ts,t=Ce!==null&&Ce.next!==null,Yn=0,Pe=Ce=ge=null,es=!1,t)throw Error(z(300));return e}function xc(){var e=qr!==0;return qr=0,e}function zt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pe===null?ge.memoizedState=Pe=e:Pe=Pe.next=e,Pe}function xt(){if(Ce===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Pe===null?ge.memoizedState:Pe.next;if(t!==null)Pe=t,Ce=e;else{if(e===null)throw Error(z(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Pe===null?ge.memoizedState=Pe=e:Pe=Pe.next=e}return Pe}function $r(e,t){return typeof t=="function"?t(e):t}function ri(e){var t=xt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var o=Ce,r=o.baseQueue,a=n.pending;if(a!==null){if(r!==null){var s=r.next;r.next=a.next,a.next=s}o.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,o=o.baseState;var i=s=null,l=null,h=a;do{var f=h.lane;if((Yn&f)===f)l!==null&&(l=l.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),o=h.hasEagerState?h.eagerState:e(o,h.action);else{var p={lane:f,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};l===null?(i=l=p,s=o):l=l.next=p,ge.lanes|=f,Xn|=f}h=h.next}while(h!==null&&h!==a);l===null?s=o:l.next=i,Rt(o,t.memoizedState)||(et=!0),t.memoizedState=o,t.baseState=s,t.baseQueue=l,n.lastRenderedState=o}if(e=n.interleaved,e!==null){r=e;do a=r.lane,ge.lanes|=a,Xn|=a,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ai(e){var t=xt(),n=t.queue;if(n===null)throw Error(z(311));n.lastRenderedReducer=e;var o=n.dispatch,r=n.pending,a=t.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do a=e(a,s.action),s=s.next;while(s!==r);Rt(a,t.memoizedState)||(et=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,o]}function Kf(){}function Gf(e,t){var n=ge,o=xt(),r=t(),a=!Rt(o.memoizedState,r);if(a&&(o.memoizedState=r,et=!0),o=o.queue,yc(Qf.bind(null,n,o,e),[e]),o.getSnapshot!==t||a||Pe!==null&&Pe.memoizedState.tag&1){if(n.flags|=2048,Wr(9,Xf.bind(null,n,o,r,t),void 0,null),ze===null)throw Error(z(349));Yn&30||Yf(n,t,r)}return r}function Yf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Xf(e,t,n,o){t.value=n,t.getSnapshot=o,Zf(t)&&Jf(e)}function Qf(e,t,n){return n(function(){Zf(t)&&Jf(e)})}function Zf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Rt(e,n)}catch{return!0}}function Jf(e){var t=Zt(e,1);t!==null&&Et(t,e,1,-1)}function N0(e){var t=zt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$r,lastRenderedState:e},t.queue=e,e=e.dispatch=Xm.bind(null,ge,e),[t.memoizedState,e]}function Wr(e,t,n,o){return e={tag:e,create:t,destroy:n,deps:o,next:null},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(o=n.next,n.next=e,e.next=o,t.lastEffect=e)),e}function eh(){return xt().memoizedState}function Pa(e,t,n,o){var r=zt();ge.flags|=e,r.memoizedState=Wr(1|t,n,void 0,o===void 0?null:o)}function ws(e,t,n,o){var r=xt();o=o===void 0?null:o;var a=void 0;if(Ce!==null){var s=Ce.memoizedState;if(a=s.destroy,o!==null&&vc(o,s.deps)){r.memoizedState=Wr(t,n,a,o);return}}ge.flags|=e,r.memoizedState=Wr(1|t,n,a,o)}function D0(e,t){return Pa(8390656,8,e,t)}function yc(e,t){return ws(2048,8,e,t)}function th(e,t){return ws(4,2,e,t)}function nh(e,t){return ws(4,4,e,t)}function oh(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function rh(e,t,n){return n=n!=null?n.concat([e]):null,ws(4,4,oh.bind(null,t,e),n)}function wc(){}function ah(e,t){var n=xt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&vc(t,o[1])?o[0]:(n.memoizedState=[e,t],e)}function sh(e,t){var n=xt();t=t===void 0?null:t;var o=n.memoizedState;return o!==null&&t!==null&&vc(t,o[1])?o[0]:(e=e(),n.memoizedState=[e,t],e)}function ih(e,t,n){return Yn&21?(Rt(n,t)||(n=uf(),ge.lanes|=n,Xn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,et=!0),e.memoizedState=n)}function Gm(e,t){var n=se;se=n!==0&&4>n?n:4,e(!0);var o=oi.transition;oi.transition={};try{e(!1),t()}finally{se=n,oi.transition=o}}function lh(){return xt().memoizedState}function Ym(e,t,n){var o=bn(e);if(n={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null},ch(e))uh(t,n);else if(n=Hf(e,t,n,o),n!==null){var r=Ye();Et(n,e,o,r),fh(n,t,o)}}function Xm(e,t,n){var o=bn(e),r={lane:o,action:n,hasEagerState:!1,eagerState:null,next:null};if(ch(e))uh(t,r);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,i=a(s,n);if(r.hasEagerState=!0,r.eagerState=i,Rt(i,s)){var l=t.interleaved;l===null?(r.next=r,fc(t)):(r.next=l.next,l.next=r),t.interleaved=r;return}}catch{}finally{}n=Hf(e,t,r,o),n!==null&&(r=Ye(),Et(n,e,o,r),fh(n,t,o))}}function ch(e){var t=e.alternate;return e===ge||t!==null&&t===ge}function uh(e,t){Sr=es=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fh(e,t,n){if(n&4194240){var o=t.lanes;o&=e.pendingLanes,n|=o,t.lanes=n,Ql(e,n)}}var ts={readContext:gt,useCallback:He,useContext:He,useEffect:He,useImperativeHandle:He,useInsertionEffect:He,useLayoutEffect:He,useMemo:He,useReducer:He,useRef:He,useState:He,useDebugValue:He,useDeferredValue:He,useTransition:He,useMutableSource:He,useSyncExternalStore:He,useId:He,unstable_isNewReconciler:!1},Qm={readContext:gt,useCallback:function(e,t){return zt().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:D0,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Pa(4194308,4,oh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Pa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Pa(4,2,e,t)},useMemo:function(e,t){var n=zt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var o=zt();return t=n!==void 0?n(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=Ym.bind(null,ge,e),[o.memoizedState,e]},useRef:function(e){var t=zt();return e={current:e},t.memoizedState=e},useState:N0,useDebugValue:wc,useDeferredValue:function(e){return zt().memoizedState=e},useTransition:function(){var e=N0(!1),t=e[0];return e=Gm.bind(null,e[1]),zt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var o=ge,r=zt();if(pe){if(n===void 0)throw Error(z(407));n=n()}else{if(n=t(),ze===null)throw Error(z(349));Yn&30||Yf(o,t,n)}r.memoizedState=n;var a={value:n,getSnapshot:t};return r.queue=a,D0(Qf.bind(null,o,a,e),[e]),o.flags|=2048,Wr(9,Xf.bind(null,o,a,n,t),void 0,null),n},useId:function(){var e=zt(),t=ze.identifierPrefix;if(pe){var n=Gt,o=Kt;n=(o&~(1<<32-Tt(o)-1)).toString(32)+n,t=":"+t+"R"+n,n=qr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Km++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Zm={readContext:gt,useCallback:ah,useContext:gt,useEffect:yc,useImperativeHandle:rh,useInsertionEffect:th,useLayoutEffect:nh,useMemo:sh,useReducer:ri,useRef:eh,useState:function(){return ri($r)},useDebugValue:wc,useDeferredValue:function(e){var t=xt();return ih(t,Ce.memoizedState,e)},useTransition:function(){var e=ri($r)[0],t=xt().memoizedState;return[e,t]},useMutableSource:Kf,useSyncExternalStore:Gf,useId:lh,unstable_isNewReconciler:!1},Jm={readContext:gt,useCallback:ah,useContext:gt,useEffect:yc,useImperativeHandle:rh,useInsertionEffect:th,useLayoutEffect:nh,useMemo:sh,useReducer:ai,useRef:eh,useState:function(){return ai($r)},useDebugValue:wc,useDeferredValue:function(e){var t=xt();return Ce===null?t.memoizedState=e:ih(t,Ce.memoizedState,e)},useTransition:function(){var e=ai($r)[0],t=xt().memoizedState;return[e,t]},useMutableSource:Kf,useSyncExternalStore:Gf,useId:lh,unstable_isNewReconciler:!1};function Io(e,t){try{var n="",o=t;do n+=Ep(o),o=o.return;while(o);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:r,digest:null}}function si(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function sl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var ev=typeof WeakMap=="function"?WeakMap:Map;function hh(e,t,n){n=Yt(-1,n),n.tag=3,n.payload={element:null};var o=t.value;return n.callback=function(){os||(os=!0,vl=o),sl(e,t)},n}function dh(e,t,n){n=Yt(-1,n),n.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var r=t.value;n.payload=function(){return o(r)},n.callback=function(){sl(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){sl(e,t),typeof o!="function"&&(kn===null?kn=new Set([this]):kn.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function F0(e,t,n){var o=e.pingCache;if(o===null){o=e.pingCache=new ev;var r=new Set;o.set(t,r)}else r=o.get(t),r===void 0&&(r=new Set,o.set(t,r));r.has(n)||(r.add(n),e=pv.bind(null,e,t,n),t.then(e,e))}function _0(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function I0(e,t,n,o,r){return e.mode&1?(e.flags|=65536,e.lanes=r,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Yt(-1,1),t.tag=2,wn(n,t,1))),n.lanes|=1),e)}var tv=en.ReactCurrentOwner,et=!1;function We(e,t,n,o){t.child=e===null?Wf(t,null,n,o):Fo(t,e.child,n,o)}function H0(e,t,n,o,r){n=n.render;var a=t.ref;return jo(t,r),o=gc(e,t,n,o,a,r),n=xc(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Jt(e,t,r)):(pe&&n&&ac(t),t.flags|=1,We(e,t,o,r),t.child)}function O0(e,t,n,o,r){if(e===null){var a=n.type;return typeof a=="function"&&!Rc(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,ph(e,t,a,o,r)):(e=Da(n.type,null,o,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&r)){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:Fr,n(s,o)&&e.ref===t.ref)return Jt(e,t,r)}return t.flags|=1,e=Sn(a,o),e.ref=t.ref,e.return=t,t.child=e}function ph(e,t,n,o,r){if(e!==null){var a=e.memoizedProps;if(Fr(a,o)&&e.ref===t.ref)if(et=!1,t.pendingProps=o=a,(e.lanes&r)!==0)e.flags&131072&&(et=!0);else return t.lanes=e.lanes,Jt(e,t,r)}return il(e,t,n,o,r)}function mh(e,t,n){var o=t.pendingProps,r=o.children,a=e!==null?e.memoizedState:null;if(o.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue(Mo,at),at|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue(Mo,at),at|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=a!==null?a.baseLanes:n,ue(Mo,at),at|=o}else a!==null?(o=a.baseLanes|n,t.memoizedState=null):o=n,ue(Mo,at),at|=o;return We(e,t,r,n),t.child}function vh(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function il(e,t,n,o,r){var a=nt(n)?Kn:$e.current;return a=No(t,a),jo(t,r),n=gc(e,t,n,o,a,r),o=xc(),e!==null&&!et?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,Jt(e,t,r)):(pe&&o&&ac(t),t.flags|=1,We(e,t,n,r),t.child)}function U0(e,t,n,o,r){if(nt(n)){var a=!0;Ka(t)}else a=!1;if(jo(t,r),t.stateNode===null)za(e,t),qf(t,n,o),al(t,n,o,r),o=!0;else if(e===null){var s=t.stateNode,i=t.memoizedProps;s.props=i;var l=s.context,h=n.contextType;typeof h=="object"&&h!==null?h=gt(h):(h=nt(n)?Kn:$e.current,h=No(t,h));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(i!==o||l!==h)&&z0(t,s,o,h),cn=!1;var m=t.memoizedState;s.state=m,Za(t,o,s,r),l=t.memoizedState,i!==o||m!==l||tt.current||cn?(typeof f=="function"&&(rl(t,n,f,o),l=t.memoizedState),(i=cn||P0(t,n,i,o,m,l,h))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=l),s.props=o,s.state=l,s.context=h,o=i):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{s=t.stateNode,Of(e,t),i=t.memoizedProps,h=t.type===t.elementType?i:kt(t.type,i),s.props=h,p=t.pendingProps,m=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=gt(l):(l=nt(n)?Kn:$e.current,l=No(t,l));var x=n.getDerivedStateFromProps;(f=typeof x=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(i!==p||m!==l)&&z0(t,s,o,l),cn=!1,m=t.memoizedState,s.state=m,Za(t,o,s,r);var y=t.memoizedState;i!==p||m!==y||tt.current||cn?(typeof x=="function"&&(rl(t,n,x,o),y=t.memoizedState),(h=cn||P0(t,n,h,o,m,y,l)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(o,y,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(o,y,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=y),s.props=o,s.state=y,s.context=l,o=h):(typeof s.componentDidUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),o=!1)}return ll(e,t,n,o,a,r)}function ll(e,t,n,o,r,a){vh(e,t);var s=(t.flags&128)!==0;if(!o&&!s)return r&&E0(t,n,!1),Jt(e,t,a);o=t.stateNode,tv.current=t;var i=s&&typeof n.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&s?(t.child=Fo(t,e.child,null,a),t.child=Fo(t,null,i,a)):We(e,t,i,a),t.memoizedState=o.state,r&&E0(t,n,!0),t.child}function gh(e){var t=e.stateNode;t.pendingContext?T0(e,t.pendingContext,t.pendingContext!==t.context):t.context&&T0(e,t.context,!1),dc(e,t.containerInfo)}function q0(e,t,n,o,r){return Do(),ic(r),t.flags|=256,We(e,t,n,o),t.child}var cl={dehydrated:null,treeContext:null,retryLane:0};function ul(e){return{baseLanes:e,cachePool:null,transitions:null}}function xh(e,t,n){var o=t.pendingProps,r=me.current,a=!1,s=(t.flags&128)!==0,i;if((i=s)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),ue(me,r&1),e===null)return nl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=o.children,e=o.fallback,a?(o=t.mode,a=t.child,s={mode:"hidden",children:s},!(o&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=Ss(s,o,0,null),e=$n(e,o,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=ul(n),t.memoizedState=cl,e):kc(t,s));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return nv(e,t,s,o,i,r,n);if(a){a=o.fallback,s=t.mode,r=e.child,i=r.sibling;var l={mode:"hidden",children:o.children};return!(s&1)&&t.child!==r?(o=t.child,o.childLanes=0,o.pendingProps=l,t.deletions=null):(o=Sn(r,l),o.subtreeFlags=r.subtreeFlags&14680064),i!==null?a=Sn(i,a):(a=$n(a,s,n,null),a.flags|=2),a.return=t,o.return=t,o.sibling=a,t.child=o,o=a,a=t.child,s=e.child.memoizedState,s=s===null?ul(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=cl,o}return a=e.child,e=a.sibling,o=Sn(a,{mode:"visible",children:o.children}),!(t.mode&1)&&(o.lanes=n),o.return=t,o.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=o,t.memoizedState=null,o}function kc(e,t){return t=Ss({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ya(e,t,n,o){return o!==null&&ic(o),Fo(t,e.child,null,n),e=kc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function nv(e,t,n,o,r,a,s){if(n)return t.flags&256?(t.flags&=-257,o=si(Error(z(422))),ya(e,t,s,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=o.fallback,r=t.mode,o=Ss({mode:"visible",children:o.children},r,0,null),a=$n(a,r,s,null),a.flags|=2,o.return=t,a.return=t,o.sibling=a,t.child=o,t.mode&1&&Fo(t,e.child,null,s),t.child.memoizedState=ul(s),t.memoizedState=cl,a);if(!(t.mode&1))return ya(e,t,s,null);if(r.data==="$!"){if(o=r.nextSibling&&r.nextSibling.dataset,o)var i=o.dgst;return o=i,a=Error(z(419)),o=si(a,o,void 0),ya(e,t,s,o)}if(i=(s&e.childLanes)!==0,et||i){if(o=ze,o!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(o.suspendedLanes|s)?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,Zt(e,r),Et(o,e,r,-1))}return Ec(),o=si(Error(z(421))),ya(e,t,s,o)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=mv.bind(null,e),r._reactRetry=t,null):(e=a.treeContext,it=yn(r.nextSibling),lt=t,pe=!0,St=null,e!==null&&(ht[dt++]=Kt,ht[dt++]=Gt,ht[dt++]=Gn,Kt=e.id,Gt=e.overflow,Gn=t),t=kc(t,o.children),t.flags|=4096,t)}function $0(e,t,n){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),ol(e.return,t,n)}function ii(e,t,n,o,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:n,tailMode:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=o,a.tail=n,a.tailMode=r)}function yh(e,t,n){var o=t.pendingProps,r=o.revealOrder,a=o.tail;if(We(e,t,o.children,n),o=me.current,o&2)o=o&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$0(e,n,t);else if(e.tag===19)$0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(ue(me,o),!(t.mode&1))t.memoizedState=null;else switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Ja(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),ii(t,!1,r,n,a);break;case"backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Ja(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}ii(t,!0,n,null,a);break;case"together":ii(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function za(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Jt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Xn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,n=Sn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Sn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ov(e,t,n){switch(t.tag){case 3:gh(t),Do();break;case 5:Vf(t);break;case 1:nt(t.type)&&Ka(t);break;case 4:dc(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,r=t.memoizedProps.value;ue(Xa,o._currentValue),o._currentValue=r;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(ue(me,me.current&1),t.flags|=128,null):n&t.child.childLanes?xh(e,t,n):(ue(me,me.current&1),e=Jt(e,t,n),e!==null?e.sibling:null);ue(me,me.current&1);break;case 19:if(o=(n&t.childLanes)!==0,e.flags&128){if(o)return yh(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ue(me,me.current),o)break;return null;case 22:case 23:return t.lanes=0,mh(e,t,n)}return Jt(e,t,n)}var wh,fl,kh,bh;wh=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};fl=function(){};kh=function(e,t,n,o){var r=e.memoizedProps;if(r!==o){e=t.stateNode,On(_t.current);var a=null;switch(n){case"input":r=zi(e,r),o=zi(e,o),a=[];break;case"select":r=xe({},r,{value:void 0}),o=xe({},o,{value:void 0}),a=[];break;case"textarea":r=Di(e,r),o=Di(e,o),a=[];break;default:typeof r.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=Wa)}_i(n,o);var s;n=null;for(h in r)if(!o.hasOwnProperty(h)&&r.hasOwnProperty(h)&&r[h]!=null)if(h==="style"){var i=r[h];for(s in i)i.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(Br.hasOwnProperty(h)?a||(a=[]):(a=a||[]).push(h,null));for(h in o){var l=o[h];if(i=r?.[h],o.hasOwnProperty(h)&&l!==i&&(l!=null||i!=null))if(h==="style")if(i){for(s in i)!i.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&i[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(a||(a=[]),a.push(h,n)),n=l;else h==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,i=i?i.__html:void 0,l!=null&&i!==l&&(a=a||[]).push(h,l)):h==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(h,""+l):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(Br.hasOwnProperty(h)?(l!=null&&h==="onScroll"&&fe("scroll",e),a||i===l||(a=[])):(a=a||[]).push(h,l))}n&&(a=a||[]).push("style",n);var h=a;(t.updateQueue=h)&&(t.flags|=4)}};bh=function(e,t,n,o){n!==o&&(t.flags|=4)};function ir(e,t){if(!pe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var o=null;n!==null;)n.alternate!==null&&(o=n),n=n.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Oe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,o=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags&14680064,o|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,o|=r.subtreeFlags,o|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=o,e.childLanes=n,t}function rv(e,t,n){var o=t.pendingProps;switch(sc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Oe(t),null;case 1:return nt(t.type)&&Va(),Oe(t),null;case 3:return o=t.stateNode,_o(),de(tt),de($e),mc(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(ga(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,St!==null&&(yl(St),St=null))),fl(e,t),Oe(t),null;case 5:pc(t);var r=On(Ur.current);if(n=t.type,e!==null&&t.stateNode!=null)kh(e,t,n,o,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(z(166));return Oe(t),null}if(e=On(_t.current),ga(t)){o=t.stateNode,n=t.type;var a=t.memoizedProps;switch(o[Lt]=t,o[Hr]=a,e=(t.mode&1)!==0,n){case"dialog":fe("cancel",o),fe("close",o);break;case"iframe":case"object":case"embed":fe("load",o);break;case"video":case"audio":for(r=0;r<pr.length;r++)fe(pr[r],o);break;case"source":fe("error",o);break;case"img":case"image":case"link":fe("error",o),fe("load",o);break;case"details":fe("toggle",o);break;case"input":Jc(o,a),fe("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!a.multiple},fe("invalid",o);break;case"textarea":t0(o,a),fe("invalid",o)}_i(n,a),r=null;for(var s in a)if(a.hasOwnProperty(s)){var i=a[s];s==="children"?typeof i=="string"?o.textContent!==i&&(a.suppressHydrationWarning!==!0&&va(o.textContent,i,e),r=["children",i]):typeof i=="number"&&o.textContent!==""+i&&(a.suppressHydrationWarning!==!0&&va(o.textContent,i,e),r=["children",""+i]):Br.hasOwnProperty(s)&&i!=null&&s==="onScroll"&&fe("scroll",o)}switch(n){case"input":la(o),e0(o,a,!0);break;case"textarea":la(o),n0(o);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(o.onclick=Wa)}o=r,t.updateQueue=o,o!==null&&(t.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Gu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=s.createElement(n,{is:o.is}):(e=s.createElement(n),n==="select"&&(s=e,o.multiple?s.multiple=!0:o.size&&(s.size=o.size))):e=s.createElementNS(e,n),e[Lt]=t,e[Hr]=o,wh(e,t,!1,!1),t.stateNode=e;e:{switch(s=Ii(n,o),n){case"dialog":fe("cancel",e),fe("close",e),r=o;break;case"iframe":case"object":case"embed":fe("load",e),r=o;break;case"video":case"audio":for(r=0;r<pr.length;r++)fe(pr[r],e);r=o;break;case"source":fe("error",e),r=o;break;case"img":case"image":case"link":fe("error",e),fe("load",e),r=o;break;case"details":fe("toggle",e),r=o;break;case"input":Jc(e,o),r=zi(e,o),fe("invalid",e);break;case"option":r=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},r=xe({},o,{value:void 0}),fe("invalid",e);break;case"textarea":t0(e,o),r=Di(e,o),fe("invalid",e);break;default:r=o}_i(n,r),i=r;for(a in i)if(i.hasOwnProperty(a)){var l=i[a];a==="style"?Qu(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Yu(e,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&jr(e,l):typeof l=="number"&&jr(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Br.hasOwnProperty(a)?l!=null&&a==="onScroll"&&fe("scroll",e):l!=null&&Wl(e,a,l,s))}switch(n){case"input":la(e),e0(e,o,!1);break;case"textarea":la(e),n0(e);break;case"option":o.value!=null&&e.setAttribute("value",""+Cn(o.value));break;case"select":e.multiple=!!o.multiple,a=o.value,a!=null?Eo(e,!!o.multiple,a,!1):o.defaultValue!=null&&Eo(e,!!o.multiple,o.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Wa)}switch(n){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Oe(t),null;case 6:if(e&&t.stateNode!=null)bh(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(z(166));if(n=On(Ur.current),On(_t.current),ga(t)){if(o=t.stateNode,n=t.memoizedProps,o[Lt]=t,(a=o.nodeValue!==n)&&(e=lt,e!==null))switch(e.tag){case 3:va(o.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&va(o.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else o=(n.nodeType===9?n:n.ownerDocument).createTextNode(o),o[Lt]=t,t.stateNode=o}return Oe(t),null;case 13:if(de(me),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(pe&&it!==null&&t.mode&1&&!(t.flags&128))If(),Do(),t.flags|=98560,a=!1;else if(a=ga(t),o!==null&&o.dehydrated!==null){if(e===null){if(!a)throw Error(z(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(z(317));a[Lt]=t}else Do(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Oe(t),a=!1}else St!==null&&(yl(St),St=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,t.mode&1&&(e===null||me.current&1?Te===0&&(Te=3):Ec())),t.updateQueue!==null&&(t.flags|=4),Oe(t),null);case 4:return _o(),fl(e,t),e===null&&_r(t.stateNode.containerInfo),Oe(t),null;case 10:return uc(t.type._context),Oe(t),null;case 17:return nt(t.type)&&Va(),Oe(t),null;case 19:if(de(me),a=t.memoizedState,a===null)return Oe(t),null;if(o=(t.flags&128)!==0,s=a.rendering,s===null)if(o)ir(a,!1);else{if(Te!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Ja(e),s!==null){for(t.flags|=128,ir(a,!1),o=s.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=n,n=t.child;n!==null;)a=n,e=o,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ue(me,me.current&1|2),t.child}e=e.sibling}a.tail!==null&&ke()>Ho&&(t.flags|=128,o=!0,ir(a,!1),t.lanes=4194304)}else{if(!o)if(e=Ja(s),e!==null){if(t.flags|=128,o=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ir(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!pe)return Oe(t),null}else 2*ke()-a.renderingStartTime>Ho&&n!==1073741824&&(t.flags|=128,o=!0,ir(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ke(),t.sibling=null,n=me.current,ue(me,o?n&1|2:n&1),t):(Oe(t),null);case 22:case 23:return Tc(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&t.mode&1?at&1073741824&&(Oe(t),t.subtreeFlags&6&&(t.flags|=8192)):Oe(t),null;case 24:return null;case 25:return null}throw Error(z(156,t.tag))}function av(e,t){switch(sc(t),t.tag){case 1:return nt(t.type)&&Va(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _o(),de(tt),de($e),mc(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return pc(t),null;case 13:if(de(me),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));Do()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return de(me),null;case 4:return _o(),null;case 10:return uc(t.type._context),null;case 22:case 23:return Tc(),null;case 24:return null;default:return null}}var wa=!1,Ue=!1,sv=typeof WeakSet=="function"?WeakSet:Set,O=null;function So(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(o){we(e,t,o)}else n.current=null}function hl(e,t,n){try{n()}catch(o){we(e,t,o)}}var W0=!1;function iv(e,t){if(Yi=Ua,e=Tf(),rc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var o=n.getSelection&&n.getSelection();if(o&&o.rangeCount!==0){n=o.anchorNode;var r=o.anchorOffset,a=o.focusNode;o=o.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,i=-1,l=-1,h=0,f=0,p=e,m=null;t:for(;;){for(var x;p!==n||r!==0&&p.nodeType!==3||(i=s+r),p!==a||o!==0&&p.nodeType!==3||(l=s+o),p.nodeType===3&&(s+=p.nodeValue.length),(x=p.firstChild)!==null;)m=p,p=x;for(;;){if(p===e)break t;if(m===n&&++h===r&&(i=s),m===a&&++f===o&&(l=s),(x=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=x}n=i===-1||l===-1?null:{start:i,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Xi={focusedElem:e,selectionRange:n},Ua=!1,O=t;O!==null;)if(t=O,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,O=e;else for(;O!==null;){t=O;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var M=y.memoizedProps,b=y.memoizedState,g=t.stateNode,u=g.getSnapshotBeforeUpdate(t.elementType===t.type?M:kt(t.type,M),b);g.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var d=t.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(z(163))}}catch(v){we(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,O=e;break}O=t.return}return y=W0,W0=!1,y}function Mr(e,t,n){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var r=o=o.next;do{if((r.tag&e)===e){var a=r.destroy;r.destroy=void 0,a!==void 0&&hl(t,n,a)}r=r.next}while(r!==o)}}function ks(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var o=n.create;n.destroy=o()}n=n.next}while(n!==t)}}function dl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Sh(e){var t=e.alternate;t!==null&&(e.alternate=null,Sh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Lt],delete t[Hr],delete t[Ji],delete t[qm],delete t[$m])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Mh(e){return e.tag===5||e.tag===3||e.tag===4}function V0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Mh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pl(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wa));else if(o!==4&&(e=e.child,e!==null))for(pl(e,t,n),e=e.sibling;e!==null;)pl(e,t,n),e=e.sibling}function ml(e,t,n){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(ml(e,t,n),e=e.sibling;e!==null;)ml(e,t,n),e=e.sibling}var Ne=null,bt=!1;function on(e,t,n){for(n=n.child;n!==null;)Ch(e,t,n),n=n.sibling}function Ch(e,t,n){if(Ft&&typeof Ft.onCommitFiberUnmount=="function")try{Ft.onCommitFiberUnmount(ds,n)}catch{}switch(n.tag){case 5:Ue||So(n,t);case 6:var o=Ne,r=bt;Ne=null,on(e,t,n),Ne=o,bt=r,Ne!==null&&(bt?(e=Ne,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ne.removeChild(n.stateNode));break;case 18:Ne!==null&&(bt?(e=Ne,n=n.stateNode,e.nodeType===8?ei(e.parentNode,n):e.nodeType===1&&ei(e,n),Nr(e)):ei(Ne,n.stateNode));break;case 4:o=Ne,r=bt,Ne=n.stateNode.containerInfo,bt=!0,on(e,t,n),Ne=o,bt=r;break;case 0:case 11:case 14:case 15:if(!Ue&&(o=n.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){r=o=o.next;do{var a=r,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&hl(n,t,s),r=r.next}while(r!==o)}on(e,t,n);break;case 1:if(!Ue&&(So(n,t),o=n.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=n.memoizedProps,o.state=n.memoizedState,o.componentWillUnmount()}catch(i){we(n,t,i)}on(e,t,n);break;case 21:on(e,t,n);break;case 22:n.mode&1?(Ue=(o=Ue)||n.memoizedState!==null,on(e,t,n),Ue=o):on(e,t,n);break;default:on(e,t,n)}}function K0(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new sv),t.forEach(function(o){var r=vv.bind(null,e,o);n.has(o)||(n.add(o),o.then(r,r))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var o=0;o<n.length;o++){var r=n[o];try{var a=e,s=t,i=s;e:for(;i!==null;){switch(i.tag){case 5:Ne=i.stateNode,bt=!1;break e;case 3:Ne=i.stateNode.containerInfo,bt=!0;break e;case 4:Ne=i.stateNode.containerInfo,bt=!0;break e}i=i.return}if(Ne===null)throw Error(z(160));Ch(a,s,r),Ne=null,bt=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(h){we(r,t,h)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Th(t,e),t=t.sibling}function Th(e,t){var n=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),Bt(e),o&4){try{Mr(3,e,e.return),ks(3,e)}catch(M){we(e,e.return,M)}try{Mr(5,e,e.return)}catch(M){we(e,e.return,M)}}break;case 1:wt(t,e),Bt(e),o&512&&n!==null&&So(n,n.return);break;case 5:if(wt(t,e),Bt(e),o&512&&n!==null&&So(n,n.return),e.flags&32){var r=e.stateNode;try{jr(r,"")}catch(M){we(e,e.return,M)}}if(o&4&&(r=e.stateNode,r!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,i=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{i==="input"&&a.type==="radio"&&a.name!=null&&Vu(r,a),Ii(i,s);var h=Ii(i,a);for(s=0;s<l.length;s+=2){var f=l[s],p=l[s+1];f==="style"?Qu(r,p):f==="dangerouslySetInnerHTML"?Yu(r,p):f==="children"?jr(r,p):Wl(r,f,p,h)}switch(i){case"input":Li(r,a);break;case"textarea":Ku(r,a);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var x=a.value;x!=null?Eo(r,!!a.multiple,x,!1):m!==!!a.multiple&&(a.defaultValue!=null?Eo(r,!!a.multiple,a.defaultValue,!0):Eo(r,!!a.multiple,a.multiple?[]:"",!1))}r[Hr]=a}catch(M){we(e,e.return,M)}}break;case 6:if(wt(t,e),Bt(e),o&4){if(e.stateNode===null)throw Error(z(162));r=e.stateNode,a=e.memoizedProps;try{r.nodeValue=a}catch(M){we(e,e.return,M)}}break;case 3:if(wt(t,e),Bt(e),o&4&&n!==null&&n.memoizedState.isDehydrated)try{Nr(t.containerInfo)}catch(M){we(e,e.return,M)}break;case 4:wt(t,e),Bt(e);break;case 13:wt(t,e),Bt(e),r=e.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(Mc=ke())),o&4&&K0(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(Ue=(h=Ue)||f,wt(t,e),Ue=h):wt(t,e),Bt(e),o&8192){if(h=e.memoizedState!==null,(e.stateNode.isHidden=h)&&!f&&e.mode&1)for(O=e,f=e.child;f!==null;){for(p=O=f;O!==null;){switch(m=O,x=m.child,m.tag){case 0:case 11:case 14:case 15:Mr(4,m,m.return);break;case 1:So(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){o=m,n=m.return;try{t=o,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(M){we(o,n,M)}}break;case 5:So(m,m.return);break;case 22:if(m.memoizedState!==null){Y0(p);continue}}x!==null?(x.return=m,O=x):Y0(p)}f=f.sibling}e:for(f=null,p=e;;){if(p.tag===5){if(f===null){f=p;try{r=p.stateNode,h?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(i=p.stateNode,l=p.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,i.style.display=Xu("display",s))}catch(M){we(e,e.return,M)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=h?"":p.memoizedProps}catch(M){we(e,e.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:wt(t,e),Bt(e),o&4&&K0(e);break;case 21:break;default:wt(t,e),Bt(e)}}function Bt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Mh(n)){var o=n;break e}n=n.return}throw Error(z(160))}switch(o.tag){case 5:var r=o.stateNode;o.flags&32&&(jr(r,""),o.flags&=-33);var a=V0(e);ml(e,a,r);break;case 3:case 4:var s=o.stateNode.containerInfo,i=V0(e);pl(e,i,s);break;default:throw Error(z(161))}}catch(l){we(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function lv(e,t,n){O=e,Eh(e)}function Eh(e,t,n){for(var o=(e.mode&1)!==0;O!==null;){var r=O,a=r.child;if(r.tag===22&&o){var s=r.memoizedState!==null||wa;if(!s){var i=r.alternate,l=i!==null&&i.memoizedState!==null||Ue;i=wa;var h=Ue;if(wa=s,(Ue=l)&&!h)for(O=r;O!==null;)s=O,l=s.child,s.tag===22&&s.memoizedState!==null?X0(r):l!==null?(l.return=s,O=l):X0(r);for(;a!==null;)O=a,Eh(a),a=a.sibling;O=r,wa=i,Ue=h}G0(e)}else r.subtreeFlags&8772&&a!==null?(a.return=r,O=a):G0(e)}}function G0(e){for(;O!==null;){var t=O;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ue||ks(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!Ue)if(n===null)o.componentDidMount();else{var r=t.elementType===t.type?n.memoizedProps:kt(t.type,n.memoizedProps);o.componentDidUpdate(r,n.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&j0(t,a,o);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}j0(t,s,n)}break;case 5:var i=t.stateNode;if(n===null&&t.flags&4){n=i;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var h=t.alternate;if(h!==null){var f=h.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&Nr(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(z(163))}Ue||t.flags&512&&dl(t)}catch(m){we(t,t.return,m)}}if(t===e){O=null;break}if(n=t.sibling,n!==null){n.return=t.return,O=n;break}O=t.return}}function Y0(e){for(;O!==null;){var t=O;if(t===e){O=null;break}var n=t.sibling;if(n!==null){n.return=t.return,O=n;break}O=t.return}}function X0(e){for(;O!==null;){var t=O;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ks(4,t)}catch(l){we(t,n,l)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var r=t.return;try{o.componentDidMount()}catch(l){we(t,r,l)}}var a=t.return;try{dl(t)}catch(l){we(t,a,l)}break;case 5:var s=t.return;try{dl(t)}catch(l){we(t,s,l)}}}catch(l){we(t,t.return,l)}if(t===e){O=null;break}var i=t.sibling;if(i!==null){i.return=t.return,O=i;break}O=t.return}}var cv=Math.ceil,ns=en.ReactCurrentDispatcher,bc=en.ReactCurrentOwner,vt=en.ReactCurrentBatchConfig,oe=0,ze=null,be=null,De=0,at=0,Mo=Bn(0),Te=0,Vr=null,Xn=0,bs=0,Sc=0,Cr=null,Je=null,Mc=0,Ho=1/0,$t=null,os=!1,vl=null,kn=null,ka=!1,pn=null,rs=0,Tr=0,gl=null,La=-1,Na=0;function Ye(){return oe&6?ke():La!==-1?La:La=ke()}function bn(e){return e.mode&1?oe&2&&De!==0?De&-De:Vm.transition!==null?(Na===0&&(Na=uf()),Na):(e=se,e!==0||(e=window.event,e=e===void 0?16:gf(e.type)),e):1}function Et(e,t,n,o){if(50<Tr)throw Tr=0,gl=null,Error(z(185));Yr(e,n,o),(!(oe&2)||e!==ze)&&(e===ze&&(!(oe&2)&&(bs|=n),Te===4&&hn(e,De)),ot(e,o),n===1&&oe===0&&!(t.mode&1)&&(Ho=ke()+500,xs&&jn()))}function ot(e,t){var n=e.callbackNode;Vp(e,t);var o=Oa(e,e===ze?De:0);if(o===0)n!==null&&a0(n),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(n!=null&&a0(n),t===1)e.tag===0?Wm(Q0.bind(null,e)):Df(Q0.bind(null,e)),Om(function(){!(oe&6)&&jn()}),n=null;else{switch(ff(o)){case 1:n=Xl;break;case 4:n=lf;break;case 16:n=Ha;break;case 536870912:n=cf;break;default:n=Ha}n=Nh(n,Rh.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Rh(e,t){if(La=-1,Na=0,oe&6)throw Error(z(327));var n=e.callbackNode;if(Po()&&e.callbackNode!==n)return null;var o=Oa(e,e===ze?De:0);if(o===0)return null;if(o&30||o&e.expiredLanes||t)t=as(e,o);else{t=o;var r=oe;oe|=2;var a=Bh();(ze!==e||De!==t)&&($t=null,Ho=ke()+500,qn(e,t));do try{hv();break}catch(i){Ah(e,i)}while(!0);cc(),ns.current=a,oe=r,be!==null?t=0:(ze=null,De=0,t=Te)}if(t!==0){if(t===2&&(r=$i(e),r!==0&&(o=r,t=xl(e,r))),t===1)throw n=Vr,qn(e,0),hn(e,o),ot(e,ke()),n;if(t===6)hn(e,o);else{if(r=e.current.alternate,!(o&30)&&!uv(r)&&(t=as(e,o),t===2&&(a=$i(e),a!==0&&(o=a,t=xl(e,a))),t===1))throw n=Vr,qn(e,0),hn(e,o),ot(e,ke()),n;switch(e.finishedWork=r,e.finishedLanes=o,t){case 0:case 1:throw Error(z(345));case 2:_n(e,Je,$t);break;case 3:if(hn(e,o),(o&130023424)===o&&(t=Mc+500-ke(),10<t)){if(Oa(e,0)!==0)break;if(r=e.suspendedLanes,(r&o)!==o){Ye(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Zi(_n.bind(null,e,Je,$t),t);break}_n(e,Je,$t);break;case 4:if(hn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,r=-1;0<o;){var s=31-Tt(o);a=1<<s,s=t[s],s>r&&(r=s),o&=~a}if(o=r,o=ke()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*cv(o/1960))-o,10<o){e.timeoutHandle=Zi(_n.bind(null,e,Je,$t),o);break}_n(e,Je,$t);break;case 5:_n(e,Je,$t);break;default:throw Error(z(329))}}}return ot(e,ke()),e.callbackNode===n?Rh.bind(null,e):null}function xl(e,t){var n=Cr;return e.current.memoizedState.isDehydrated&&(qn(e,t).flags|=256),e=as(e,t),e!==2&&(t=Je,Je=n,t!==null&&yl(t)),e}function yl(e){Je===null?Je=e:Je.push.apply(Je,e)}function uv(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var o=0;o<n.length;o++){var r=n[o],a=r.getSnapshot;r=r.value;try{if(!Rt(a(),r))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function hn(e,t){for(t&=~Sc,t&=~bs,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Tt(t),o=1<<n;e[n]=-1,t&=~o}}function Q0(e){if(oe&6)throw Error(z(327));Po();var t=Oa(e,0);if(!(t&1))return ot(e,ke()),null;var n=as(e,t);if(e.tag!==0&&n===2){var o=$i(e);o!==0&&(t=o,n=xl(e,o))}if(n===1)throw n=Vr,qn(e,0),hn(e,t),ot(e,ke()),n;if(n===6)throw Error(z(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,_n(e,Je,$t),ot(e,ke()),null}function Cc(e,t){var n=oe;oe|=1;try{return e(t)}finally{oe=n,oe===0&&(Ho=ke()+500,xs&&jn())}}function Qn(e){pn!==null&&pn.tag===0&&!(oe&6)&&Po();var t=oe;oe|=1;var n=vt.transition,o=se;try{if(vt.transition=null,se=1,e)return e()}finally{se=o,vt.transition=n,oe=t,!(oe&6)&&jn()}}function Tc(){at=Mo.current,de(Mo)}function qn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Hm(n)),be!==null)for(n=be.return;n!==null;){var o=n;switch(sc(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&Va();break;case 3:_o(),de(tt),de($e),mc();break;case 5:pc(o);break;case 4:_o();break;case 13:de(me);break;case 19:de(me);break;case 10:uc(o.type._context);break;case 22:case 23:Tc()}n=n.return}if(ze=e,be=e=Sn(e.current,null),De=at=t,Te=0,Vr=null,Sc=bs=Xn=0,Je=Cr=null,Hn!==null){for(t=0;t<Hn.length;t++)if(n=Hn[t],o=n.interleaved,o!==null){n.interleaved=null;var r=o.next,a=n.pending;if(a!==null){var s=a.next;a.next=r,o.next=s}n.pending=o}Hn=null}return e}function Ah(e,t){do{var n=be;try{if(cc(),ja.current=ts,es){for(var o=ge.memoizedState;o!==null;){var r=o.queue;r!==null&&(r.pending=null),o=o.next}es=!1}if(Yn=0,Pe=Ce=ge=null,Sr=!1,qr=0,bc.current=null,n===null||n.return===null){Te=1,Vr=t,be=null;break}e:{var a=e,s=n.return,i=n,l=t;if(t=De,i.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=l,f=i,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var m=f.alternate;m?(f.updateQueue=m.updateQueue,f.memoizedState=m.memoizedState,f.lanes=m.lanes):(f.updateQueue=null,f.memoizedState=null)}var x=_0(s);if(x!==null){x.flags&=-257,I0(x,s,i,a,t),x.mode&1&&F0(a,h,t),t=x,l=h;var y=t.updateQueue;if(y===null){var M=new Set;M.add(l),t.updateQueue=M}else y.add(l);break e}else{if(!(t&1)){F0(a,h,t),Ec();break e}l=Error(z(426))}}else if(pe&&i.mode&1){var b=_0(s);if(b!==null){!(b.flags&65536)&&(b.flags|=256),I0(b,s,i,a,t),ic(Io(l,i));break e}}a=l=Io(l,i),Te!==4&&(Te=2),Cr===null?Cr=[a]:Cr.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var g=hh(a,l,t);B0(a,g);break e;case 1:i=l;var u=a.type,d=a.stateNode;if(!(a.flags&128)&&(typeof u.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(kn===null||!kn.has(d)))){a.flags|=65536,t&=-t,a.lanes|=t;var v=dh(a,i,t);B0(a,v);break e}}a=a.return}while(a!==null)}Ph(n)}catch(k){t=k,be===n&&n!==null&&(be=n=n.return);continue}break}while(!0)}function Bh(){var e=ns.current;return ns.current=ts,e===null?ts:e}function Ec(){(Te===0||Te===3||Te===2)&&(Te=4),ze===null||!(Xn&268435455)&&!(bs&268435455)||hn(ze,De)}function as(e,t){var n=oe;oe|=2;var o=Bh();(ze!==e||De!==t)&&($t=null,qn(e,t));do try{fv();break}catch(r){Ah(e,r)}while(!0);if(cc(),oe=n,ns.current=o,be!==null)throw Error(z(261));return ze=null,De=0,Te}function fv(){for(;be!==null;)jh(be)}function hv(){for(;be!==null&&!Fp();)jh(be)}function jh(e){var t=Lh(e.alternate,e,at);e.memoizedProps=e.pendingProps,t===null?Ph(e):be=t,bc.current=null}function Ph(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=av(n,t),n!==null){n.flags&=32767,be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Te=6,be=null;return}}else if(n=rv(n,t,at),n!==null){be=n;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);Te===0&&(Te=5)}function _n(e,t,n){var o=se,r=vt.transition;try{vt.transition=null,se=1,dv(e,t,n,o)}finally{vt.transition=r,se=o}return null}function dv(e,t,n,o){do Po();while(pn!==null);if(oe&6)throw Error(z(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(z(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(Kp(e,a),e===ze&&(be=ze=null,De=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ka||(ka=!0,Nh(Ha,function(){return Po(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=vt.transition,vt.transition=null;var s=se;se=1;var i=oe;oe|=4,bc.current=null,iv(e,n),Th(n,e),zm(Xi),Ua=!!Yi,Xi=Yi=null,e.current=n,lv(n),_p(),oe=i,se=s,vt.transition=a}else e.current=n;if(ka&&(ka=!1,pn=e,rs=r),a=e.pendingLanes,a===0&&(kn=null),Op(n.stateNode),ot(e,ke()),t!==null)for(o=e.onRecoverableError,n=0;n<t.length;n++)r=t[n],o(r.value,{componentStack:r.stack,digest:r.digest});if(os)throw os=!1,e=vl,vl=null,e;return rs&1&&e.tag!==0&&Po(),a=e.pendingLanes,a&1?e===gl?Tr++:(Tr=0,gl=e):Tr=0,jn(),null}function Po(){if(pn!==null){var e=ff(rs),t=vt.transition,n=se;try{if(vt.transition=null,se=16>e?16:e,pn===null)var o=!1;else{if(e=pn,pn=null,rs=0,oe&6)throw Error(z(331));var r=oe;for(oe|=4,O=e.current;O!==null;){var a=O,s=a.child;if(O.flags&16){var i=a.deletions;if(i!==null){for(var l=0;l<i.length;l++){var h=i[l];for(O=h;O!==null;){var f=O;switch(f.tag){case 0:case 11:case 15:Mr(8,f,a)}var p=f.child;if(p!==null)p.return=f,O=p;else for(;O!==null;){f=O;var m=f.sibling,x=f.return;if(Sh(f),f===h){O=null;break}if(m!==null){m.return=x,O=m;break}O=x}}}var y=a.alternate;if(y!==null){var M=y.child;if(M!==null){y.child=null;do{var b=M.sibling;M.sibling=null,M=b}while(M!==null)}}O=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,O=s;else e:for(;O!==null;){if(a=O,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Mr(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,O=g;break e}O=a.return}}var u=e.current;for(O=u;O!==null;){s=O;var d=s.child;if(s.subtreeFlags&2064&&d!==null)d.return=s,O=d;else e:for(s=u;O!==null;){if(i=O,i.flags&2048)try{switch(i.tag){case 0:case 11:case 15:ks(9,i)}}catch(k){we(i,i.return,k)}if(i===s){O=null;break e}var v=i.sibling;if(v!==null){v.return=i.return,O=v;break e}O=i.return}}if(oe=r,jn(),Ft&&typeof Ft.onPostCommitFiberRoot=="function")try{Ft.onPostCommitFiberRoot(ds,e)}catch{}o=!0}return o}finally{se=n,vt.transition=t}}return!1}function Z0(e,t,n){t=Io(n,t),t=hh(e,t,1),e=wn(e,t,1),t=Ye(),e!==null&&(Yr(e,1,t),ot(e,t))}function we(e,t,n){if(e.tag===3)Z0(e,e,n);else for(;t!==null;){if(t.tag===3){Z0(t,e,n);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(kn===null||!kn.has(o))){e=Io(n,e),e=dh(t,e,1),t=wn(t,e,1),e=Ye(),t!==null&&(Yr(t,1,e),ot(t,e));break}}t=t.return}}function pv(e,t,n){var o=e.pingCache;o!==null&&o.delete(t),t=Ye(),e.pingedLanes|=e.suspendedLanes&n,ze===e&&(De&n)===n&&(Te===4||Te===3&&(De&130023424)===De&&500>ke()-Mc?qn(e,0):Sc|=n),ot(e,t)}function zh(e,t){t===0&&(e.mode&1?(t=fa,fa<<=1,!(fa&130023424)&&(fa=4194304)):t=1);var n=Ye();e=Zt(e,t),e!==null&&(Yr(e,t,n),ot(e,n))}function mv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),zh(e,n)}function vv(e,t){var n=0;switch(e.tag){case 13:var o=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(z(314))}o!==null&&o.delete(t),zh(e,n)}var Lh;Lh=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||tt.current)et=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return et=!1,ov(e,t,n);et=!!(e.flags&131072)}else et=!1,pe&&t.flags&1048576&&Ff(t,Ya,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;za(e,t),e=t.pendingProps;var r=No(t,$e.current);jo(t,n),r=gc(null,t,o,e,r,n);var a=xc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,nt(o)?(a=!0,Ka(t)):a=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,hc(t),r.updater=ys,t.stateNode=r,r._reactInternals=t,al(t,o,e,n),t=ll(null,t,o,!0,a,n)):(t.tag=0,pe&&a&&ac(t),We(null,t,r,n),t=t.child),t;case 16:o=t.elementType;e:{switch(za(e,t),e=t.pendingProps,r=o._init,o=r(o._payload),t.type=o,r=t.tag=xv(o),e=kt(o,e),r){case 0:t=il(null,t,o,e,n);break e;case 1:t=U0(null,t,o,e,n);break e;case 11:t=H0(null,t,o,e,n);break e;case 14:t=O0(null,t,o,kt(o.type,e),n);break e}throw Error(z(306,o,""))}return t;case 0:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:kt(o,r),il(e,t,o,r,n);case 1:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:kt(o,r),U0(e,t,o,r,n);case 3:e:{if(gh(t),e===null)throw Error(z(387));o=t.pendingProps,a=t.memoizedState,r=a.element,Of(e,t),Za(t,o,null,n);var s=t.memoizedState;if(o=s.element,a.isDehydrated)if(a={element:o,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){r=Io(Error(z(423)),t),t=q0(e,t,o,n,r);break e}else if(o!==r){r=Io(Error(z(424)),t),t=q0(e,t,o,n,r);break e}else for(it=yn(t.stateNode.containerInfo.firstChild),lt=t,pe=!0,St=null,n=Wf(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Do(),o===r){t=Jt(e,t,n);break e}We(e,t,o,n)}t=t.child}return t;case 5:return Vf(t),e===null&&nl(t),o=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,s=r.children,Qi(o,r)?s=null:a!==null&&Qi(o,a)&&(t.flags|=32),vh(e,t),We(e,t,s,n),t.child;case 6:return e===null&&nl(t),null;case 13:return xh(e,t,n);case 4:return dc(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=Fo(t,null,o,n):We(e,t,o,n),t.child;case 11:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:kt(o,r),H0(e,t,o,r,n);case 7:return We(e,t,t.pendingProps,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(o=t.type._context,r=t.pendingProps,a=t.memoizedProps,s=r.value,ue(Xa,o._currentValue),o._currentValue=s,a!==null)if(Rt(a.value,s)){if(a.children===r.children&&!tt.current){t=Jt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var i=a.dependencies;if(i!==null){s=a.child;for(var l=i.firstContext;l!==null;){if(l.context===o){if(a.tag===1){l=Yt(-1,n&-n),l.tag=2;var h=a.updateQueue;if(h!==null){h=h.shared;var f=h.pending;f===null?l.next=l:(l.next=f.next,f.next=l),h.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),ol(a.return,n,t),i.lanes|=n;break}l=l.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(z(341));s.lanes|=n,i=s.alternate,i!==null&&(i.lanes|=n),ol(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}We(e,t,r.children,n),t=t.child}return t;case 9:return r=t.type,o=t.pendingProps.children,jo(t,n),r=gt(r),o=o(r),t.flags|=1,We(e,t,o,n),t.child;case 14:return o=t.type,r=kt(o,t.pendingProps),r=kt(o.type,r),O0(e,t,o,r,n);case 15:return ph(e,t,t.type,t.pendingProps,n);case 17:return o=t.type,r=t.pendingProps,r=t.elementType===o?r:kt(o,r),za(e,t),t.tag=1,nt(o)?(e=!0,Ka(t)):e=!1,jo(t,n),qf(t,o,r),al(t,o,r,n),ll(null,t,o,!0,e,n);case 19:return yh(e,t,n);case 22:return mh(e,t,n)}throw Error(z(156,t.tag))};function Nh(e,t){return sf(e,t)}function gv(e,t,n,o){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,o){return new gv(e,t,n,o)}function Rc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xv(e){if(typeof e=="function")return Rc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Kl)return 11;if(e===Gl)return 14}return 2}function Sn(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Da(e,t,n,o,r,a){var s=2;if(o=e,typeof e=="function")Rc(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case po:return $n(n.children,r,a,t);case Vl:s=8,r|=8;break;case Ai:return e=pt(12,n,t,r|2),e.elementType=Ai,e.lanes=a,e;case Bi:return e=pt(13,n,t,r),e.elementType=Bi,e.lanes=a,e;case ji:return e=pt(19,n,t,r),e.elementType=ji,e.lanes=a,e;case qu:return Ss(n,r,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ou:s=10;break e;case Uu:s=9;break e;case Kl:s=11;break e;case Gl:s=14;break e;case ln:s=16,o=null;break e}throw Error(z(130,e==null?e:typeof e,""))}return t=pt(s,n,t,r),t.elementType=e,t.type=o,t.lanes=a,t}function $n(e,t,n,o){return e=pt(7,e,o,t),e.lanes=n,e}function Ss(e,t,n,o){return e=pt(22,e,o,t),e.elementType=qu,e.lanes=n,e.stateNode={isHidden:!1},e}function li(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function ci(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function yv(e,t,n,o,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qs(0),this.expirationTimes=qs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qs(0),this.identifierPrefix=o,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ac(e,t,n,o,r,a,s,i,l){return e=new yv(e,t,n,i,l),t===1?(t=1,a===!0&&(t|=8)):t=0,a=pt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:o,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},hc(a),e}function wv(e,t,n){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ho,key:o==null?null:""+o,children:e,containerInfo:t,implementation:n}}function Dh(e){if(!e)return Tn;e=e._reactInternals;e:{if(no(e)!==e||e.tag!==1)throw Error(z(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(nt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(z(171))}if(e.tag===1){var n=e.type;if(nt(n))return Nf(e,n,t)}return t}function Fh(e,t,n,o,r,a,s,i,l){return e=Ac(n,o,!0,e,r,a,s,i,l),e.context=Dh(null),n=e.current,o=Ye(),r=bn(n),a=Yt(o,r),a.callback=t??null,wn(n,a,r),e.current.lanes=r,Yr(e,r,o),ot(e,o),e}function Ms(e,t,n,o){var r=t.current,a=Ye(),s=bn(r);return n=Dh(n),t.context===null?t.context=n:t.pendingContext=n,t=Yt(a,s),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=wn(r,t,s),e!==null&&(Et(e,r,s,a),Ba(e,r,s)),s}function ss(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function J0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Bc(e,t){J0(e,t),(e=e.alternate)&&J0(e,t)}function kv(){return null}var _h=typeof reportError=="function"?reportError:function(e){console.error(e)};function jc(e){this._internalRoot=e}Cs.prototype.render=jc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));Ms(e,t,null,null)};Cs.prototype.unmount=jc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Qn(function(){Ms(null,e,null,null)}),t[Qt]=null}};function Cs(e){this._internalRoot=e}Cs.prototype.unstable_scheduleHydration=function(e){if(e){var t=pf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<fn.length&&t!==0&&t<fn[n].priority;n++);fn.splice(n,0,e),n===0&&vf(e)}};function Pc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ts(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function eu(){}function bv(e,t,n,o,r){if(r){if(typeof o=="function"){var a=o;o=function(){var h=ss(s);a.call(h)}}var s=Fh(t,o,e,0,null,!1,!1,"",eu);return e._reactRootContainer=s,e[Qt]=s.current,_r(e.nodeType===8?e.parentNode:e),Qn(),s}for(;r=e.lastChild;)e.removeChild(r);if(typeof o=="function"){var i=o;o=function(){var h=ss(l);i.call(h)}}var l=Ac(e,0,!1,null,null,!1,!1,"",eu);return e._reactRootContainer=l,e[Qt]=l.current,_r(e.nodeType===8?e.parentNode:e),Qn(function(){Ms(t,l,n,o)}),l}function Es(e,t,n,o,r){var a=n._reactRootContainer;if(a){var s=a;if(typeof r=="function"){var i=r;r=function(){var l=ss(s);i.call(l)}}Ms(t,s,e,r)}else s=bv(n,t,e,r,o);return ss(s)}hf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=dr(t.pendingLanes);n!==0&&(Ql(t,n|1),ot(t,ke()),!(oe&6)&&(Ho=ke()+500,jn()))}break;case 13:Qn(function(){var o=Zt(e,1);if(o!==null){var r=Ye();Et(o,e,1,r)}}),Bc(e,1)}};Zl=function(e){if(e.tag===13){var t=Zt(e,134217728);if(t!==null){var n=Ye();Et(t,e,134217728,n)}Bc(e,134217728)}};df=function(e){if(e.tag===13){var t=bn(e),n=Zt(e,t);if(n!==null){var o=Ye();Et(n,e,t,o)}Bc(e,t)}};pf=function(){return se};mf=function(e,t){var n=se;try{return se=e,t()}finally{se=n}};Oi=function(e,t,n){switch(t){case"input":if(Li(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var o=n[t];if(o!==e&&o.form===e.form){var r=gs(o);if(!r)throw Error(z(90));Wu(o),Li(o,r)}}}break;case"textarea":Ku(e,n);break;case"select":t=n.value,t!=null&&Eo(e,!!n.multiple,t,!1)}};ef=Cc;tf=Qn;var Sv={usingClientEntryPoint:!1,Events:[Qr,xo,gs,Zu,Ju,Cc]},lr={findFiberByHostInstance:In,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},Mv={bundleType:lr.bundleType,version:lr.version,rendererPackageName:lr.rendererPackageName,rendererConfig:lr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:en.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=rf(e),e===null?null:e.stateNode},findFiberByHostInstance:lr.findFiberByHostInstance||kv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ba=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ba.isDisabled&&ba.supportsFiber)try{ds=ba.inject(Mv),Ft=ba}catch{}}ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sv;ut.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pc(t))throw Error(z(200));return wv(e,t,null,n)};ut.createRoot=function(e,t){if(!Pc(e))throw Error(z(299));var n=!1,o="",r=_h;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Ac(e,1,!1,null,null,n,!1,o,r),e[Qt]=t.current,_r(e.nodeType===8?e.parentNode:e),new jc(t)};ut.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=rf(t),e=e===null?null:e.stateNode,e};ut.flushSync=function(e){return Qn(e)};ut.hydrate=function(e,t,n){if(!Ts(t))throw Error(z(200));return Es(null,e,t,!0,n)};ut.hydrateRoot=function(e,t,n){if(!Pc(e))throw Error(z(405));var o=n!=null&&n.hydratedSources||null,r=!1,a="",s=_h;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=Fh(t,null,e,1,n??null,r,!1,a,s),e[Qt]=t.current,_r(e),o)for(e=0;e<o.length;e++)n=o[e],r=n._getVersion,r=r(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,r]:t.mutableSourceEagerHydrationData.push(n,r);return new Cs(t)};ut.render=function(e,t,n){if(!Ts(t))throw Error(z(200));return Es(null,e,t,!1,n)};ut.unmountComponentAtNode=function(e){if(!Ts(e))throw Error(z(40));return e._reactRootContainer?(Qn(function(){Es(null,null,e,!1,function(){e._reactRootContainer=null,e[Qt]=null})}),!0):!1};ut.unstable_batchedUpdates=Cc;ut.unstable_renderSubtreeIntoContainer=function(e,t,n,o){if(!Ts(n))throw Error(z(200));if(e==null||e._reactInternals===void 0)throw Error(z(38));return Es(e,t,n,!1,o)};ut.version="18.2.0-next-9e3b772b8-20220608";function Ih(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ih)}catch(e){console.error(e)}}Ih(),Du.exports=ut;var Cv=Du.exports,Hh,tu=Cv;Hh=tu.createRoot,tu.hydrateRoot;function Tv(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1-r)/2/s,b1:(1-r)/s,b2:(1-r)/2/s,a1:-2*r/s,a2:(1-a)/s}}function Ev(e,t,n=Math.SQRT1_2){const o=2*Math.PI*t/e,r=Math.cos(o),a=Math.sin(o)/(2*n),s=1+a;return{b0:(1+r)/2/s,b1:-(1+r)/s,b2:(1+r)/2/s,a1:-2*r/s,a2:(1-a)/s}}const Oh=[.5411961,1.306563];function Mt(e,t){return Oh.map(n=>Tv(e,t,n))}function Nt(e,t){return Oh.map(n=>Ev(e,t,n))}class Rv{n;cos;sin;rev;constructor(t){if(t&t-1)throw new Error("FFT size must be a power of two");this.n=t,this.cos=new Float64Array(t/2),this.sin=new Float64Array(t/2);for(let o=0;o<t/2;o++)this.cos[o]=Math.cos(2*Math.PI*o/t),this.sin[o]=Math.sin(2*Math.PI*o/t);this.rev=new Uint32Array(t);const n=Math.log2(t);for(let o=0;o<t;o++){let r=0;for(let a=0;a<n;a++)r|=(o>>a&1)<<n-1-a;this.rev[o]=r}}transform(t,n){const o=this.n,r=this.rev;for(let a=0;a<o;a++){const s=r[a];if(s>a){let i=t[a];t[a]=t[s],t[s]=i,i=n[a],n[a]=n[s],n[s]=i}}for(let a=2;a<=o;a<<=1){const s=a>>1,i=o/a;for(let l=0;l<o;l+=a)for(let h=0,f=0;h<s;h++,f+=i){const p=l+h+s,m=this.cos[f],x=this.sin[f],y=t[p]*m+n[p]*x,M=-t[p]*x+n[p]*m;t[p]=t[l+h]-y,n[p]=n[l+h]-M,t[l+h]+=y,n[l+h]+=M}}}}function Av(e){const t=new Float32Array(e);for(let n=0;n<e;n++)t[n]=.5-.5*Math.cos(2*Math.PI*n/(e-1));return t}function It(e,t){if(e.length===0)return 0;const n=Float64Array.from(e).sort(),o=Math.min(n.length-1,Math.max(0,Math.round(t*(n.length-1))));return n[o]}function wl(e,t){if(t<=.01)return Float32Array.from(e);const n=Math.ceil(t*3),o=new Float64Array(n*2+1);let r=0;for(let i=-n;i<=n;i++){const l=Math.exp(-.5*i*i/(t*t));o[i+n]=l,r+=l}for(let i=0;i<o.length;i++)o[i]/=r;const a=new Float32Array(e.length),s=e.length;for(let i=0;i<s;i++){let l=0,h=0;for(let f=-n;f<=n;f++){const p=i+f;if(p<0||p>=s)continue;const m=o[f+n];l+=e[p]*m,h+=m}a[i]=l/h}return a}function nu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function le(e,t=0,n=1){return e<t?t:e>n?n:e}function ui(e,t){let n=0,o=e.length-1,r=-1;for(;n<=o;){const a=n+o>>1;e[a]<=t?(r=a,n=a+1):o=a-1}return r}const Uh=200,Rs={sensitivity:.5,bpmOverride:null,beatOffsetMs:0,minBpm:60,maxBpm:320};class zn{stages;z1;z2;constructor(t){this.stages=t,this.z1=new Float64Array(t.length),this.z2=new Float64Array(t.length)}process(t,n){let o=t;for(let r=0;r<this.stages.length;r++){const{b0:a,b1:s,b2:i,a1:l,a2:h}=this.stages[r];let f=this.z1[r],p=this.z2[r];for(let m=0;m<o.length;m++){const x=o[m],y=a*x+f;f=s*x-l*y+p,p=i*x-h*y,n[m]=y}this.z1[r]=f,this.z2[r]=p,o=n}}}class Ln{constructor(t,n){this.samplesPerFrame=n,this.sums=new Float64Array(t),this.counts=new Float64Array(t)}sums;counts;add(t,n){const o=this.samplesPerFrame,r=this.sums.length;for(let a=0;a<t.length;a++){const s=Math.floor((n+a)/o);if(s>=r)break;const i=t[a];this.sums[s]+=i*i,this.counts[s]+=1}}toDb(){const t=this.sums.length,n=new Float32Array(t);for(let o=0;o<t;o++){let r=this.sums[o],a=this.counts[o];o>0&&(r+=this.sums[o-1],a+=this.counts[o-1]),o<t-1&&(r+=this.sums[o+1],a+=this.counts[o+1]),n[o]=10*Math.log10(a>0?r/a+1e-12:1e-12)}return n}}function io(e,t,n=36){const o=[];for(let l=0;l<e.length;l++)t[l]&&o.push(e[l]);const r=It(o,.99),a=Math.max(It(o,.05),r-n),s=Math.max(.001,r-a),i=new Float32Array(e.length);for(let l=0;l<e.length;l++)i[l]=le((e[l]-a)/s);return i}function qh(e,t,n){const o=t,r=Math.max(1,Math.round(o/Uh)),a=o/r,s=Math.max(1,Math.ceil(e.length/r)),i=o>=32e3?8:4,l=o/i,h=new zn(Mt(o,o/(2*i)*.8)),f=new zn([...Nt(o,1e3),...Mt(o,4e3)]),p=new zn(Nt(o,4e3)),m=new zn([...Nt(l,30),...Mt(l,150)]),x=new zn(Mt(l,60)),y=new zn([...Nt(l,60),...Mt(l,250)]),M=new zn([...Nt(l,250),...Mt(l,Math.min(1e3,l*.45))]),b=new Ln(s,r),g=new Ln(s,r),u=new Ln(s,r),d=r/i,v=new Ln(s,d),k=new Ln(s,d),w=new Ln(s,d),T=new Ln(s,d),S=e.length/o,C=Math.round(Math.min(8e3,Math.max(1200,S*12))),E=new Float32Array(C),P=65536,j=new Float32Array(P),F=new Float32Array(P/i),V=new Float32Array(P/i);let K=0;for(let N=0;N<e.length;N+=P){const re=Math.min(P,e.length-N),Ee=e.subarray(N,N+re);b.add(Ee,N);for(let Me=0;Me<re;Me++){const ro=Math.min(C-1,Math.floor((N+Me)/e.length*C)),Ie=Math.abs(Ee[Me]);Ie>E[ro]&&(E[ro]=Ie)}const ye=j.subarray(0,re);f.process(Ee,ye),g.add(ye,N),p.process(Ee,ye),u.add(ye,N),h.process(Ee,ye);let rt=0;for(let Me=0;Me<re;Me++)(N+Me)%i===0&&(F[rt++]=ye[Me]);const Se=F.subarray(0,rt),_e=V.subarray(0,rt);m.process(Se,_e),v.add(_e,K),x.process(Se,_e),k.add(_e,K),y.process(Se,_e),w.add(_e,K),M.process(Se,_e),T.add(_e,K),K+=rt,n&&N/P%16===0&&n(N/e.length)}const G=b.toDb(),_=v.toDb(),B=new Uint8Array(s),D=It(G,.99);let q=0;for(let N=0;N<s;N++)B[N]=G[N]>Math.max(-70,D-50)?1:0,q+=B[N];q===0&&B.fill(1);const Y=[];for(let N=0;N<s;N++)B[N]&&Y.push(G[N]);const W=It(Y,.95),R={sampleRate:o,duration:S,frameRate:a,frames:s,kickDb:_,fullDb:G,sub:io(k.toDb(),B),bass:io(w.toDb(),B),lowMid:io(T.toDb(),B),mid:io(g.toDb(),B),high:io(u.toDb(),B),energy:io(G,B,30),refDb:W,overview:{buckets:C,amp:E,low:new Float32Array(C),mid:new Float32Array(C),high:new Float32Array(C)}},L=R.overview;let I=1e-6;for(let N=0;N<C;N++)I=Math.max(I,E[N]);for(let N=0;N<C;N++)E[N]=E[N]/I;for(let N=0;N<s;N++){const re=Math.min(C-1,Math.floor(N/s*C));L.low[re]=Math.max(L.low[re],R.bass[N]),L.mid[re]=Math.max(L.mid[re],R.lowMid[N]*.5+R.mid[N]*.5),L.high[re]=Math.max(L.high[re],R.high[N])}return n?.(1),R}function $h(e,t){const n=e.frameRate,o=e.frames,r=e.kickDb,a=le(t),s=new Float32Array(o);for(let S=2;S<o;S++)s[S]=Math.max(0,r[S]-r[S-2]);const i=new Float32Array(o);for(let S=1;S<o-1;S++)i[S]=.25*s[S-1]+.5*s[S]+.25*s[S+1];const l=Math.max(1,Math.round(n)),h=new Float64Array(o+1),f=new Float64Array(o+1);for(let S=0;S<o;S++)h[S+1]=h[S]+i[S],f[S+1]=f[S]+i[S]*i[S];const p=[];for(let S=0;S<o;S++)e.fullDb[S]>e.refDb-40&&p.push(r[S]);const m=It(p,.95),x=2.2-1.6*a,y=10+20*a,M=4-2.5*a,b=Math.max(1,Math.round(.03*n)),g=Math.max(1,Math.round(.03*n)),u=.07*n,d=[];for(let S=2;S<o;S++){const C=i[S];if(C<M)continue;const E=Math.max(0,S-l),P=Math.min(o,S+l+1),j=P-E,F=(h[P]-h[E])/j,V=Math.max(0,(f[P]-f[E])/j-F*F);if(C<F+x*Math.sqrt(V))continue;let K=!0;for(let _=Math.max(0,S-b);_<=Math.min(o-1,S+b);_++)if(_<S?i[_]>=C:i[_]>C){K=!1;break}if(!K)continue;let G=-200;for(let _=S;_<=Math.min(o-1,S+g);_++)G=Math.max(G,r[_]);G<m-y||d.push({i:S,v:C,lvl:G})}const v=[];for(const S of d){const C=v[v.length-1];C&&S.i-C.i<u?S.v*(S.lvl-m+60)>C.v*(C.lvl-m+60)&&(v[v.length-1]=S):v.push(S)}const k=Math.max(.001,It(v.map(S=>S.v),.9)),w=new Float32Array(v.length),T=new Float32Array(v.length);return v.forEach((S,C)=>{w[C]=Math.max(0,(S.i-3)/n);const E=le((S.lvl-(m-y))/y);T[C]=le(.55*E+.45*le(S.v/k),.1,1)}),{times:w,strength:T}}function Wh(e){const t=[];for(let n=0;n<e.frames;n++)e.fullDb[n]>e.refDb-20&&t.push(e.kickDb[n]);return t.length<10?0:It(t,.95)-e.refDb}function kl(e,t){const n=e.frameRate,o=e.frames,r=le(t),a=[e.bass,e.lowMid,e.mid,e.high],s=[.8,1,1,.6],i=new Float32Array(o);for(let w=2;w<o;w++){let T=0;for(let S=0;S<a.length;S++)T+=s[S]*Math.max(0,a[S][w]-a[S][w-2]);i[w]=T}const l=new Float32Array(o);for(let w=1;w<o-1;w++)l[w]=.25*i[w-1]+.5*i[w]+.25*i[w+1];const h=Math.max(1,Math.round(n)),f=new Float64Array(o+1),p=new Float64Array(o+1);for(let w=0;w<o;w++)f[w+1]=f[w]+l[w],p[w+1]=p[w]+l[w]*l[w];const m=1.9-1.3*r,x=.07-.04*r,y=Math.max(1,Math.round(.04*n)),M=.09*n,b=e.refDb-38,g=[];for(let w=2;w<o;w++){const T=l[w];if(T<x)continue;const S=Math.max(0,w-h),C=Math.min(o,w+h+1),E=C-S,P=(f[C]-f[S])/E,j=Math.max(0,(p[C]-p[S])/E-P*P);if(T<P+m*Math.sqrt(j))continue;let F=!0;for(let K=Math.max(0,w-y);K<=Math.min(o-1,w+y);K++)if(K<w?l[K]>=T:l[K]>T){F=!1;break}if(!F)continue;let V=-200;for(let K=w;K<=Math.min(o-1,w+y);K++)V=Math.max(V,e.fullDb[K]);V<b||g.push({i:w,v:T,lvl:V})}const u=[];for(const w of g){const T=u[u.length-1];T&&w.i-T.i<M?w.v>T.v&&(u[u.length-1]=w):u.push(w)}const d=Math.max(.001,It(u.map(w=>w.v),.9)),v=new Float32Array(u.length),k=new Float32Array(u.length);return u.forEach((w,T)=>{v[T]=Math.max(0,(w.i-.5)/n);const S=le((w.lvl-b)/38);k[T]=le(.35*S+.65*le(w.v/d),.12,1)}),{times:v,strength:k,odf:l}}function mr(e,t,n){let o=0,r=0,a=0;const s=2*Math.PI/n;for(let h=0;h<e.length;h++){const f=e[h]*s;o+=t[h]*Math.cos(f),r+=t[h]*Math.sin(f),a+=t[h]}const i=a>0?Math.sqrt(o*o+r*r)/a:0;let l=Math.atan2(r,o);return l<0&&(l+=2*Math.PI),{r:i,phase:l/(2*Math.PI)*n}}function is(e,t,n,o,r){if(r&&r>0){const g=60/r;if(e.length===0)return{bpm:r,phase:0,confidence:0};const{r:u,phase:d}=mr(e,t,g);return{bpm:r,phase:d,confidence:u}}if(e.length<8)return null;const a=.25,s=Math.ceil((o-n)/a)+1,i=new Float32Array(s);for(let g=0;g+1<e.length;g++){const u=e[g+1]-e[g];if(u<=0)continue;const d=60/u;if(d<n||d>o)continue;const v=Math.sqrt(t[g]*t[g+1]);i[Math.round((d-n)/a)]+=v}const l=wl(i,1/a);let h=0;for(let g=1;g<s;g++)l[g]>l[h]&&(h=g);if(l[h]<=0)return null;const f=n+h*a;let p=f,m=-1,x=0;const y=(g,u,d)=>{for(let v=g;v<=u;v+=d){const{r:k,phase:w}=mr(e,t,60/v);k>m&&(m=k,p=v,x=w)}};y(f*.985,f*1.015,.01);const M=p;if(y(M-.012,M+.012,.001),p>165&&p/2>=n){const g=60/p;let u=0,d=0;for(let T=0;T<e.length;T++){const S=Math.round((e[T]-x)/g);Math.abs(e[T]-x-S*g)>.2*g||(S&1?d+=t[T]:u+=t[T])}const v=u+d,k=v>0&&Math.max(u,d)/v>.62,w=p>230&&m<.6;if(k||w){const T=p/2,{r:S,phase:C}=mr(e,t,60/T);p=T,m=S,x=C}}const b=Math.round(p*2)/2;if(Math.abs(b-p)<.06){const{r:g,phase:u}=mr(e,t,60/b);g>m*.985&&(p=b,m=g,x=u)}return{bpm:p,phase:x,confidence:Math.max(0,m)}}function Vh(e,t,n,o){const r=e.length;if(r<t*6)return null;let a=0;for(let u=0;u<r;u++)a+=e[u];a/=r;const s=new Float32Array(r);for(let u=0;u<r;u++)s[u]=e[u]-a;const i=Math.max(2,Math.floor(60/o*t)),l=Math.min(Math.floor(r/3),Math.ceil(60/n*t)),h=new Float64Array(2*l+2);for(let u=i;u<=Math.min(2*l+1,r-1);u++){let d=0;for(let v=0;v+u<r;v++)d+=s[v]*s[v+u];h[u]=d/(r-u)}let f=-1,p=-1/0;const m=u=>{const d=60*t/u,v=Math.exp(-.5*Math.pow(Math.log2(d/120),2));return(h[u]+.5*h[2*u])*v};for(let u=i;u<=l;u++){const d=m(u);d>p&&h[u]>=h[u-1]&&h[u]>=h[u+1]&&(p=d,f=u)}if(f<0||p<=0)return null;const x=h[f-1],y=h[f],M=h[f+1],b=x-2*y+M,g=b!==0?Math.max(-.5,Math.min(.5,.5*(x-M)/b)):0;return 60*t/(f+g)}function Bv(e,t,n=null){const o=e.frameRate,r=e.frames,a=e.kickDb,s=new Float32Array(r);let i=0;for(let g=2;g<r;g++)s[g]=n?n[g]:Math.max(0,a[g]-a[g-2]),i+=s[g];i/=Math.max(1,r);let l=0;for(let g=0;g<r;g++)l+=(s[g]-i)**2;l=Math.sqrt(l/Math.max(1,r))||1;for(let g=0;g<r;g++)s[g]/=l;const h=t*o,f=80,p=new Float64Array(r),m=new Int32Array(r).fill(-1),x=Math.round(h/2),y=Math.round(h*2);for(let g=0;g<r;g++){let u=-1/0,d=-1;for(let v=g-y;v<=g-x;v++){if(v<0)continue;const k=Math.log((g-v)/h),w=p[v]-f*k*k;w>u&&(u=w,d=v)}p[g]=s[g]+(d>=0?u:0),m[g]=d}let M=Math.max(0,r-Math.round(h));for(let g=M;g<r;g++)p[g]>p[M]&&(M=g);const b=[];for(let g=M;g>=0&&(b.push(g/o),!(m[g]<0));g=m[g]);return b.reverse(),b}function jt(e,t,n){const o=Math.max(0,t),r=Math.min(e.length,n);if(r<=o)return 0;let a=0;for(let s=o;s<r;s++)a+=e[s];return a/(r-o)}const Kh=-15;function zc(e,t=Rs){const n=e.duration,o=Wh(e)<Kh,r=o?kl(e,t.sensitivity):null,{times:a,strength:s}=r??$h(e,t.sensitivity);let i=is(a,s,t.minBpm,t.maxBpm,t.bpmOverride);if(!t.bpmOverride&&(!i||i.confidence<.45)){const R=r??kl(e,t.sensitivity),L=Vh(R.odf,e.frameRate,t.minBpm,t.maxBpm),I=!!i&&!!L&&Math.abs(i.bpm-L)/L<.02;if(L&&!I&&R.times.length>=8){const N=Math.abs(L-Math.round(L))<.35?Math.round(L):L,{r:re,phase:Ee}=mr(R.times,R.strength,60/N);i={bpm:N,phase:Ee,confidence:Math.max(re,.3)}}}const l=i?.bpm??120,h=60/l,f=t.beatOffsetMs/1e3;let p;if(i&&(i.confidence>=.3||t.bpmOverride)){p=[];let R=i.phase+f;for(;R-h>=-.08*h;)R-=h;for(;R<-.08*h;)R+=h;for(let L=R;L<n;L+=h)p.push(L)}else if(i)p=Bv(e,h,r?.odf??null).map(R=>R+f).filter(R=>R>=0&&R<n);else{p=[];for(let R=f>=0?f:f+h;R<n;R+=h)p.push(R)}const m=Float32Array.from(p),x=m.length,y=e.frameRate,M=new Float32Array(x),b=new Float32Array(x);let g=0;for(let R=0;R<x;R++){const L=m[R],I=h*.18;for(;g<a.length&&a[g]<L-I;)g++;let N=0;for(let ye=g;ye<a.length&&a[ye]<=L+I;ye++)N=Math.max(N,s[ye]);M[R]=N;const re=Math.floor(L*y),Ee=Math.floor((R+1<x?m[R+1]:L+h)*y);b[R]=jt(e.energy,re,Ee)}let u=0;if(x>=16){const R=[0,0,0,0];for(let L=4;L<x-4;L++){const I=Math.max(0,jt(b,L,L+4)-jt(b,L-4,L)),N=Math.max(0,jt(M,L,L+4)-jt(M,L-4,L));R[L%4]+=I+.6*N}u=R.indexOf(Math.max(...R))}const d=[],v=[],k=[],w=[],T=[];for(let R=u;R+4<=x;R+=4){d.push(m[R]);let L=0;for(let I=0;I<4;I++)M[R+I]>.22&&L++;w.push(L),T.push(jt(M,R,R+4)),k.push(jt(b,R,R+4))}const S=T.filter((R,L)=>w[L]>=2),C=S.length?It(S,.9):0;for(let R=0;R<d.length;R++)v.push(w[R]>=2&&T[R]>=.68*C);const E=d.length;for(let R=1;R<E-1;R++)v[R]!==v[R-1]&&v[R]!==v[R+1]&&(v[R]=v[R-1]);const P=[],j=[],F=[],V=[];if(E<4)P.push({start:0,end:n,kind:a.length>4?"main":"intro"});else{const R=[];for(let I=0;I<E;I++){const N=R[R.length-1];N&&N.kick===v[I]?N.b=I+1:R.push({a:I,b:I+1,kick:v[I]})}const L=I=>I>=E?n:d[I];R.forEach((I,N)=>{const re=N===0?0:L(I.a),Ee=N===R.length-1?n:L(I.b);if(I.kick){const ye=R[N-1],rt=!!ye&&!ye.kick&&ye.b-ye.a>=4;if(rt){const Se=jt(k,I.a,I.a+8),_e=jt(k,Math.max(ye.a,I.a-8),I.a),Me=le((I.b-I.a)/8,.4,1);j.push(L(I.a)),F.push(le((.55+(Se-_e)*1.6)*Me,.3,1))}P.push({start:re,end:Ee,kind:rt?"drop":"main"})}else{const ye=N===0?"intro":N===R.length-1?"outro":"breakdown",rt=R[N+1];if(!!rt&&rt.kick&&I.b-I.a>=4){const _e=Math.min(8,I.b-I.a),Me=L(I.b-_e);Me>re+.01&&P.push({start:re,end:Me,kind:ye}),P.push({start:Math.max(re,Me),end:Ee,kind:"build"}),V.push(Math.max(re,Me),Ee)}else P.push({start:re,end:Ee,kind:ye})}})}const K=20,G=Math.max(1,Math.ceil(n*K)),_=new Float32Array(G);for(let R=0;R<a.length;R++){const L=Math.min(G-1,Math.floor(a[R]*K));_[L]+=s[R]}const B=wl(_,1.2*K),D=new Float32Array(G);for(let R=0;R<G;R++)D[R]=jt(e.energy,Math.floor(R/K*y),Math.floor((R+1)/K*y));const q=wl(D,1*K),Y=l/60/K,W=new Float32Array(G);for(let R=0;R<G;R++){const L=le(B[R]/(Y*.85));W[R]=le(o?.08+.3*L+.62*q[R]:.08+.6*L+.32*q[R]*q[R])}return{kicks:a,kickStrength:s,bpm:l,detectedBpm:i&&!t.bpmOverride?i.bpm:is(a,s,t.minBpm,t.maxBpm,null)?.bpm??l,bpmConfidence:i?.confidence??0,beats:m,downbeat:u,pulseSource:o?"onsets":"kicks",drops:Float32Array.from(j),dropStrength:Float32Array.from(F),builds:Float32Array.from(V),sections:P,intensity:W,intensityRate:K}}function jv(e,t,n=Rs){const o=qh(e,t);return{env:o,interp:zc(o,n)}}function Gh(e,t,n){if(!t.length&&!n.length)return e;const o=60/e.bpm*4,r=(h,f)=>Math.abs(h-f)<o*.5,a=[];e.drops.forEach((h,f)=>{n.some(p=>r(p,h))||a.push({t:h,s:e.dropStrength[f],manual:!1})});for(const h of t)a.some(f=>r(f.t,h))||a.push({t:h,s:1,manual:!0});a.sort((h,f)=>h.t-f.t);const s=[];for(let h=0;h+1<e.builds.length;h+=2){const f=e.builds[h+1];a.some(p=>!p.manual&&r(p.t,f))&&s.push(e.builds[h],f)}for(const h of a){if(!h.manual)continue;const f=a.filter(m=>m.t<h.t-.01).pop(),p=Math.max(f?f.t+o:0,h.t-8*o);p<h.t-o&&s.push(p,h.t)}const i=[];for(let h=0;h+1<s.length;h+=2)i.push([s[h],s[h+1]]);i.sort((h,f)=>h[0]-f[0]);const l=e.sections.map(h=>({...h}));for(const h of a.filter(f=>f.manual))for(const f of l)h.t>=f.start&&h.t<f.end&&f.kind!=="drop"&&(f.kind="drop");return{...e,drops:Float32Array.from(a.map(h=>h.t)),dropStrength:Float32Array.from(a.map(h=>h.s)),builds:Float32Array.from(i.flat()),sections:l}}const Pv=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_SYNC:Rs,ENV_RATE:Uh,ONSET_SHARE_DB:Kh,analyzeMono:jv,applyDropEdits:Gh,computeEnvelopes:qh,detectKicks:$h,detectOnsets:kl,estimateTempo:is,interpret:zc,kickBandShare:Wh,tempoFromAutocorrelation:Vh},Symbol.toStringTag,{value:"Module"})),zv="modulepreload",Lv=function(e,t){return new URL(e,t).href},ou={},bl=function(t,n,o){let r=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link");r=Promise.all(n.map(s=>{if(s=Lv(s,o),s in ou)return;ou[s]=!0;const i=s.endsWith(".css"),l=i?'[rel="stylesheet"]':"";if(!!o)for(let p=a.length-1;p>=0;p--){const m=a[p];if(m.href===s&&(!i||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${l}`))return;const f=document.createElement("link");if(f.rel=i?"stylesheet":zv,i||(f.as="script",f.crossOrigin=""),f.href=s,document.head.appendChild(f),i)return new Promise((p,m)=>{f.addEventListener("load",p),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${s}`)))})}))}return r.then(()=>t()).catch(a=>{const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=a,window.dispatchEvent(s),!s.defaultPrevented)throw a})},Nv=48e3;async function Dv(e){const t=await e.arrayBuffer();return await new OfflineAudioContext(2,1,Nv).decodeAudioData(t)}function Yh(e){const t=e.length,n=new Float32Array(t),o=e.numberOfChannels;for(let r=0;r<o;r++){const a=e.getChannelData(r);for(let s=0;s<t;s++)n[s]+=a[s]}if(o>1)for(let r=0;r<t;r++)n[r]/=o;return n}let cr=null,fi=!1,Fv=1;async function hi(e,t){const{computeEnvelopes:n}=await bl(()=>Promise.resolve().then(()=>Pv),void 0,import.meta.url);return await new Promise(o=>setTimeout(o,0)),n(Yh(e),e.sampleRate,t)}function _v(e,t){if(fi)return hi(e,t);try{cr||(cr=new Worker(new URL(""+new URL("analysis.worker-UquzE3c7.js",import.meta.url).href,import.meta.url),{type:"module"}))}catch{return fi=!0,hi(e,t)}const n=cr,o=Fv++,r=Yh(e);return new Promise((a,s)=>{let i=!1;const l=()=>{n.removeEventListener("message",h),n.removeEventListener("error",f)},h=p=>{const m=p.data;m.id===o&&(i=!0,m.type==="progress"?t?.(m.p):m.type==="done"?(l(),a(m.env)):m.type==="error"&&(l(),s(new Error(m.message))))},f=p=>{p.preventDefault?.(),!i&&(l(),fi=!0,cr?.terminate(),cr=null,hi(e,t).then(a,s))};n.addEventListener("message",h),n.addEventListener("error",f),n.postMessage({id:o,mono:r,sampleRate:e.sampleRate},[r.buffer])})}class Xh{constructor(t,n=t>6e4?8192:4096){this.sampleRate=t,this.size=n,this.fft=new Rv(n),this.window=Av(n),this.windowSum=this.window.reduce((o,r)=>o+r,0),this.re=new Float64Array(n),this.im=new Float64Array(n),this.mag=new Float32Array(n/2)}size;fft;window;windowSum;re;im;mag;map=null;mapKey="";ensureMap(t){const n=`${t.bars}|${t.minHz}|${t.maxHz}|${t.tiltDb}`;if(this.map&&this.mapKey===n)return this.map;const o=t.bars,r=new Int32Array(o),a=new Int32Array(o),s=new Float32Array(o),i=new Float32Array(o),l=this.sampleRate/this.size,h=t.maxHz/t.minHz;for(let f=0;f<o;f++){const p=t.minHz*Math.pow(h,f/o),m=t.minHz*Math.pow(h,(f+1)/o),x=Math.sqrt(p*m);r[f]=Math.max(1,Math.floor(p/l)),a[f]=Math.min(this.size/2-1,Math.ceil(m/l)),s[f]=x/l,i[f]=t.tiltDb*Math.log2(x/1e3)}return this.map={lo:r,hi:a,center:s,tilt:i},this.mapKey=n,this.map}compute(t,n,o,r){const a=this.size,s=Math.round(n-a/2),i=t.length,l=t[0]?.length??0,h=this.re,f=this.im;for(let y=0;y<a;y++){const M=s+y;let b=0;if(M>=0&&M<l){for(let g=0;g<i;g++)b+=t[g][M];b/=i}h[y]=b*this.window[y],f[y]=0}this.fft.transform(h,f);const p=2/this.windowSum;for(let y=0;y<a/2;y++)this.mag[y]=Math.sqrt(h[y]*h[y]+f[y]*f[y])*p;const m=this.ensureMap(o),x=-o.rangeDb;for(let y=0;y<o.bars;y++){let M;if(m.hi[y]-m.lo[y]<=1){const u=m.center[y],d=Math.floor(u),v=u-d;M=this.mag[d]*(1-v)+this.mag[Math.min(d+1,a/2-1)]*v}else{M=0;for(let u=m.lo[y];u<m.hi[y];u++)this.mag[u]>M&&(M=this.mag[u])}const g=(20*Math.log10(M+1e-9)+m.tilt[y]+o.gainDb-x)/o.rangeDb;r[y]=g<0?0:g>1?1:g}}}function Qh(e,t,n,o,r){const a=e[0],s=e[1]??e[0],i=a?.length??0,l=o.length,h=Math.round(t-n);let f=h,p=0,m=0;const x=h+n;for(let y=h;y<x;y++){const M=y>=0&&y<i?a[y]:0;if(m+=(M-m)*.08,p<0&&m>=0&&y>h+8){f=y;break}p=m}for(let y=0;y<l;y++){const M=f+y/(l-1)*n,b=Math.floor(M),g=M-b,u=b>=0&&b<i?a[b]:0,d=b+1>=0&&b+1<i?a[b+1]:0,v=b>=0&&b<i?s[b]:0,k=b+1>=0&&b+1<i?s[b+1]:0;o[y]=u+(d-u)*g,r[y]=v+(k-v)*g}}const fo={spectrum:{bars:96,minHz:30,maxHz:16e3,gainDb:0,rangeDb:60,tiltDb:3},spectrumRelease:.16,kickDecay:.2,bandRelease:.15},mn=512,Er=4,di=.25;function je(e,t,n,o,r){const a=t>e?o:r,s=1-Math.exp(-n/Math.max(1e-4,a));return e+(t-e)*s}function Nn(e,t,n){const o=n*t,r=Math.floor(o);if(r<0)return e[0]??0;if(r>=e.length-1)return e[e.length-1]??0;const a=o-r;return e[r]*(1-a)+e[r+1]*a}class As{constructor(t){this.audio=t,this.analyzer=new Xh(t.sampleRate),this.f={time:0,dt:0,duration:t.duration,progress:0,spectrum:new Float32Array(fo.spectrum.bars),peaks:new Float32Array(fo.spectrum.bars),wave:new Float32Array(mn),waveR:new Float32Array(mn),sub:0,bass:0,lowMid:0,mid:0,high:0,energy:0,kick:0,kickAge:99,kickHit:0,recentKicks:new Float32Array(Er*2),bpm:120,beatPhase:0,beatIndex:0,barPhase:0,barIndex:0,beatPulse:0,intensity:.5,drop:0,dropAge:99,dropHit:0,build:0,section:"main",hot:1,dropCount:0,travel:0,kickTravel:0}}analyzer;rawSpectrum=new Float32Array(fo.spectrum.bars);peakAge=new Float32Array(fo.spectrum.bars);f;lastT=-1;env=null;interp=null;energyPrefix=null;kickPrefix=null;setAnalysis(t,n){if(this.env=t,this.interp=n,this.energyPrefix=null,this.kickPrefix=null,t){const o=new Float64Array(t.frames+1);for(let r=0;r<t.frames;r++)o[r+1]=o[r]+t.energy[r]/t.frameRate;this.energyPrefix=o}if(n){const o=new Float64Array(n.kicks.length+1);for(let r=0;r<n.kicks.length;r++)o[r+1]=o[r]+n.kickStrength[r]*di;this.kickPrefix=o}}reset(){this.lastT=-1}compute(t,n,o=fo){const r=this.f,a=this.lastT<0||t<this.lastT-1e-4||t-this.lastT>.5,s=a?10:Math.max(1e-4,n);r.time=t,r.dt=n,r.duration=this.audio.duration,r.progress=this.audio.duration>0?Math.min(1,Math.max(0,t/this.audio.duration)):0;const i=o.spectrum.bars;r.spectrum.length!==i&&(r.spectrum=new Float32Array(i),r.peaks=new Float32Array(i),this.peakAge=new Float32Array(i),this.rawSpectrum=new Float32Array(i));const l=t*this.audio.sampleRate;this.analyzer.compute(this.audio.channels,l,o.spectrum,this.rawSpectrum);for(let p=0;p<i;p++){const m=je(r.spectrum[p],this.rawSpectrum[p],s,.012,o.spectrumRelease);r.spectrum[p]=m,a||m>=r.peaks[p]?(r.peaks[p]=m,this.peakAge[p]=0):(this.peakAge[p]+=n,this.peakAge[p]>.25&&(r.peaks[p]=Math.max(m,r.peaks[p]-(this.peakAge[p]-.25)*2.2*n)))}Qh(this.audio.channels,l,Math.round(this.audio.sampleRate*.03),r.wave,r.waveR);const h=this.env,f=this.interp;if(h){const p=h.frameRate;r.sub=je(r.sub,Nn(h.sub,p,t),s,.015,o.bandRelease),r.bass=je(r.bass,Nn(h.bass,p,t),s,.015,o.bandRelease),r.lowMid=je(r.lowMid,Nn(h.lowMid,p,t),s,.015,o.bandRelease),r.mid=je(r.mid,Nn(h.mid,p,t),s,.015,o.bandRelease),r.high=je(r.high,Nn(h.high,p,t),s,.01,o.bandRelease*.8),r.energy=je(r.energy,Nn(h.energy,p,t),s,.03,.3)}if(r.kickHit=0,r.dropHit=0,h&&this.energyPrefix){const p=Math.max(0,Math.min(h.frames,t*h.frameRate)),m=Math.floor(p),x=this.energyPrefix[m],y=this.energyPrefix[Math.min(h.frames,m+1)];r.travel=x+(y-x)*(p-m)}else r.travel=t*.5;if(f){const p=ui(f.kicks,t);let m=0;for(let d=0;d<Er;d++){const v=p-d;if(v>=0){const k=t-f.kicks[v];r.recentKicks[d*2]=k,r.recentKicks[d*2+1]=f.kickStrength[v],m=Math.max(m,f.kickStrength[v]*Math.exp(-k/Math.max(.02,o.kickDecay)))}else r.recentKicks[d*2]=99,r.recentKicks[d*2+1]=0}if(r.kick=m,r.kickAge=p>=0?t-f.kicks[p]:99,this.kickPrefix&&p>=0){let d=this.kickPrefix[p+1];for(let v=p;v>=0&&v>p-12;v--)d-=f.kickStrength[v]*di*Math.exp(-(t-f.kicks[v])/di);r.kickTravel=d}else r.kickTravel=0;if(!a)for(let d=p;d>=0&&f.kicks[d]>this.lastT;d--)r.kickHit=Math.max(r.kickHit,f.kickStrength[d]);r.bpm=f.bpm;const x=ui(f.beats,t);if(x>=0){const d=f.beats[x],v=x+1<f.beats.length?f.beats[x+1]:d+60/f.bpm;r.beatPhase=Math.min(.9999,(t-d)/Math.max(.001,v-d)),r.beatIndex=x;const k=x-f.downbeat,w=(k%4+4)%4;r.barIndex=Math.floor(k/4),r.barPhase=(w+r.beatPhase)/4,r.beatPulse=Math.exp(-(t-d)/Math.max(.05,o.kickDecay)*1.2)}else{const d=60/f.bpm,v=f.beats[0]??0,k=(t-v)/d;r.beatPhase=(k%1+1)%1,r.beatIndex=Math.floor(k),r.barPhase=(k/4%1+1)%1,r.barIndex=Math.floor(k/4),r.beatPulse=0}r.intensity=je(r.intensity,Nn(f.intensity,f.intensityRate,t),s,.4,.8);const y=ui(f.drops,t);r.dropCount=y+1,y>=0?(r.dropAge=t-f.drops[y],r.drop=f.dropStrength[y]*Math.exp(-r.dropAge/1.6),!a&&f.drops[y]>this.lastT&&(r.dropHit=f.dropStrength[y])):(r.dropAge=99,r.drop=0);let M=0;for(let d=0;d+1<f.builds.length;d+=2){const v=f.builds[d],k=f.builds[d+1];t>=v&&t<k&&(M=Math.pow((t-v)/Math.max(.001,k-v),1.6))}r.build=M;let b="main",g=0;const u=d=>d==="drop"||d==="main";for(let d=0;d<f.sections.length;d++){const v=f.sections[d];if(t>=v.start&&t<v.end){b=v.kind,u(v.kind)?g=d>0&&u(f.sections[d-1].kind)?1:Math.min(1,(t-v.start)/.12):g=d>0&&u(f.sections[d-1].kind)?Math.max(0,1-(t-v.start)/.45):0;break}}r.section=b,r.hot=g}else{r.kick=0,r.kickAge=99,r.recentKicks.fill(0);for(let p=0;p<Er;p++)r.recentKicks[p*2]=99;r.intensity=.6,r.drop=0,r.build=0,r.dropCount=0,r.kickTravel=0,r.hot=1}return this.lastT=t,r}}const pi=200,Iv=12,ru=-15,Hv=.25,Ut=0,qt=1,Ae=7;class lo{constructor(t){this.stages=t,this.z1=new Float64Array(t.length),this.z2=new Float64Array(t.length)}z1;z2;step(t){let n=t;for(let o=0;o<this.stages.length;o++){const{b0:r,b1:a,b2:s,a1:i,a2:l}=this.stages[o],h=r*n+this.z1[o];this.z1[o]=a*n-i*h+this.z2[o],this.z2[o]=s*n-l*h,n=h}return n}}class Ov{buf;head=0;n=0;sum=0;sum2=0;constructor(t){this.buf=new Float64Array(t)}push(t){if(this.n===this.buf.length){const n=this.buf[this.head];this.sum-=n,this.sum2-=n*n}else this.n++;this.buf[this.head]=t,this.head=(this.head+1)%this.buf.length,this.sum+=t,this.sum2+=t*t}get mean(){return this.n?this.sum/this.n:0}get sd(){if(!this.n)return 0;const t=this.sum/this.n;return Math.sqrt(Math.max(0,this.sum2/this.n-t*t))}}function Uv(e,t,n,o,r){return Math.max(r,t>e?t:e-o*n)}class qv{constructor(t){this.sampleRate=t,this.analyzer=new Xh(t);const n=t;this.hopLen=Math.max(1,Math.round(n/pi)),this.hopDt=this.hopLen/n,this.stats=new Ov(pi),this.filters=[new lo([...Nt(n,30),...Mt(n,150)]),null,new lo(Mt(n,60)),new lo([...Nt(n,60),...Mt(n,250)]),new lo([...Nt(n,250),...Mt(n,1e3)]),new lo([...Nt(n,1e3),...Mt(n,4e3)]),new lo(Nt(n,4e3))],this.f={time:0,dt:0,duration:0,progress:0,spectrum:new Float32Array(96),peaks:new Float32Array(96),wave:new Float32Array(mn),waveR:new Float32Array(mn),sub:0,bass:0,lowMid:0,mid:0,high:0,energy:0,kick:0,kickAge:99,kickHit:0,recentKicks:new Float32Array(Er*2),bpm:120,beatPhase:0,beatIndex:0,barPhase:0,barIndex:0,beatPulse:0,intensity:.3,drop:0,dropAge:99,dropHit:0,build:0,section:"intro",hot:0,dropCount:0,travel:0,kickTravel:0}}pulseSourceInfo={onsets:!1};analyzer;f;raw=new Float32Array(96);peakAge=new Float32Array(96);hopLen;hopDt;filters;acc=new Float64Array(Ae);hopFill=0;hops=0;powHist=[new Float64Array(Ae),new Float64Array(Ae),new Float64Array(Ae)];dbHist=[new Float64Array(Ae).fill(-120),new Float64Array(Ae).fill(-120),new Float64Array(Ae).fill(-120)];ref=new Float64Array(Ae).fill(-60);normHist=[new Float64Array(Ae),new Float64Array(Ae),new Float64Array(Ae)];level=new Float64Array(Ae);energyNow=0;kickShare=0;onsetMode=!1;rawOdf=[0,0,0];odfPrev=0;stats;onsets=[];lastOnset=-1;tempoAt=0;bpm=0;phase=0;pendingBpm=0;energySlow=0;lastDrop=-99;dropStrength=0;dropCount=0;hitSince=0;get bufferSize(){return this.analyzer.size}get tempo(){return this.bpm}hop(t,n){const o=this.hopDt;this.hops++;const r=this.powHist;r.push(r.shift());for(let d=0;d<Ae;d++)r[2][d]=this.acc[d]/this.hopLen;const a=this.dbHist;a.push(a.shift());for(let d=0;d<Ae;d++)a[2][d]=10*Math.log10((r[0][d]+r[1][d]+r[2][d])/3+1e-14);const s=a[2];for(let d=0;d<Ae;d++)this.ref[d]=Uv(this.ref[d],s[d],o,d===Ut?.3:1.2,d===Ut?-95:-75);const i=this.normHist;i.push(i.shift());for(let d=0;d<Ae;d++)i[2][d]=le((s[d]-(this.ref[d]-36))/36),this.level[d]=i[2][d];const l=s[qt]<-78;this.energyNow=l?0:le((s[qt]-(this.ref[qt]-30))/30),this.kickShare+=(this.ref[Ut]-this.ref[qt]-this.kickShare)*Math.min(1,o/1.5),this.hops>pi/2&&(!this.onsetMode&&this.kickShare<ru?this.onsetMode=!0:this.onsetMode&&this.kickShare>ru+3&&(this.onsetMode=!1));let h;if(this.onsetMode){const d=[0,0,0,.8,1,1,.6];h=0;for(let v=3;v<Ae;v++)h+=d[v]*Math.max(0,i[2][v]-i[0][v])}else h=Math.max(0,s[Ut]-a[0][Ut]);this.rawOdf=[this.rawOdf[1],this.rawOdf[2],h];const f=.25*this.rawOdf[0]+.5*this.rawOdf[1]+.25*this.rawOdf[2],p=t-o,m=this.onsetMode?1.9-1.3*n:2.2-1.6*n,x=this.onsetMode?.07-.04*n:4-2.5*n,y=this.onsetMode?.09:.07,M=10+20*n,b=!l&&(this.onsetMode?s[qt]>this.ref[qt]-38:s[Ut]>this.ref[Ut]-M),g=this.stats.mean+m*this.stats.sd;this.stats.push(f);const u=this.onsets[this.onsets.length-1];if(u&&p-u.t<.03&&f>u.v)u.v=f,u.s=this.strength(f,s);else if(this.hops>4&&f>=x&&f>=g&&f>this.odfPrev&&p-this.lastOnset>=y&&b){const d=this.strength(f,s);this.onsets.push({t:p,s:d,v:f}),this.lastOnset=p,this.hitSince=Math.max(this.hitSince,d)}this.odfPrev=f}strength(t,n){const o=this.onsets.slice(-32).map(i=>i.v);o.push(t);const r=Math.max(.001,It(o,.9));if(this.onsetMode){const i=le((n[qt]-(this.ref[qt]-38))/38);return le(.35*i+.65*le(t/r),.12,1)}const a=30,s=le((n[Ut]-(this.ref[Ut]-a))/a);return le(.55*s+.45*le(t/r),.1,1)}compute(t,n,o,r,a,s=.5,i){const l=this.f,h=this.sampleRate;r=Math.max(.001,Math.min(.1,r)),l.time=o,l.dt=r;const f=le(s),p=t.length,m=Math.min(p,Math.max(0,Math.round(i??r*h)));this.hitSince=0;for(let C=p-m;C<p;C++){const E=(t[C]+n[C])*.5;for(let P=0;P<Ae;P++){const j=P===qt?E:this.filters[P].step(E);this.acc[P]+=j*j}++this.hopFill>=this.hopLen&&(this.hop(o-(p-1-C)/h,f),this.acc.fill(0),this.hopFill=0)}for(this.pulseSourceInfo.onsets=this.onsetMode;this.onsets.length&&this.onsets[0].t<o-Iv;)this.onsets.shift();const x=a.spectrum.bars;l.spectrum.length!==x&&(l.spectrum=new Float32Array(x),l.peaks=new Float32Array(x),this.raw=new Float32Array(x),this.peakAge=new Float32Array(x));const y=[t,n];this.analyzer.compute(y,p-this.analyzer.size/2,a.spectrum,this.raw);for(let C=0;C<x;C++){const E=je(l.spectrum[C],this.raw[C],r,.012,a.spectrumRelease);l.spectrum[C]=E,E>=l.peaks[C]?(l.peaks[C]=E,this.peakAge[C]=0):(this.peakAge[C]+=r,this.peakAge[C]>.25&&(l.peaks[C]=Math.max(E,l.peaks[C]-(this.peakAge[C]-.25)*2.2*r)))}Qh(y,p,Math.round(h*.03),l.wave,l.waveR),l.sub=je(l.sub,this.level[2],r,.015,a.bandRelease),l.bass=je(l.bass,this.level[3],r,.015,a.bandRelease),l.lowMid=je(l.lowMid,this.level[4],r,.015,a.bandRelease),l.mid=je(l.mid,this.level[5],r,.015,a.bandRelease),l.high=je(l.high,this.level[6],r,.01,a.bandRelease*.8),l.energy=je(l.energy,this.energyNow,r,.03,.3),this.energySlow=je(this.energySlow,l.energy,r,.5,1.2),l.kickHit=this.hitSince;let M=0,b=0;for(let C=0;C<Er;C++){const E=this.onsets[this.onsets.length-1-C];l.recentKicks[C*2]=E?Math.max(0,o-E.t):99,l.recentKicks[C*2+1]=E?E.s:0,E&&(M=Math.max(M,E.s*Math.exp(-Math.max(0,o-E.t)/Math.max(.02,a.kickDecay))))}for(let C=this.onsets.length-1;C>=0&&C>=this.onsets.length-12;C--)b+=this.onsets[C].s*Math.exp(-Math.max(0,o-this.onsets[C].t)/Hv);if(l.kick=M,l.kickAge=this.lastOnset>=0?Math.max(0,o-this.lastOnset):99,l.travel+=l.energy*r,l.kickTravel+=b*r,o-this.tempoAt>=.5&&this.onsets.length>=8){this.tempoAt=o;const C=Float32Array.from(this.onsets.map(j=>j.t)),E=Float32Array.from(this.onsets.map(j=>j.s)),P=is(C,E,60,320,null);if(P&&P.confidence>=.2){const j=this.bpm>0&&Math.abs(P.bpm-this.bpm)/this.bpm<.04;!this.bpm||j||this.pendingBpm&&Math.abs(P.bpm-this.pendingBpm)/P.bpm<.04?(this.bpm=P.bpm,this.phase=P.phase,this.pendingBpm=0):this.pendingBpm=P.bpm}}const g=this.bpm||120,u=60/g,d=(o-this.phase)/u;l.bpm=g,l.beatIndex=Math.floor(d),l.beatPhase=d-Math.floor(d),l.barIndex=Math.floor(l.beatIndex/4),l.barPhase=((l.beatIndex%4+4)%4+l.beatPhase)/4,l.beatPulse=this.bpm?Math.exp(-(l.beatPhase*u)/Math.max(.05,a.kickDecay)*1.2):0;let v=0,k=0,w=0;for(const C of this.onsets)C.t>o-2&&(v+=C.s),C.t>o-1.2&&k++,C.t>o-4.5&&C.t<o-1.2&&C.s>.4&&w++;const T=le(v/2/(g/60)/.85),S=this.onsetMode?.08+.3*T+.62*this.energySlow:.08+.6*T+.32*this.energySlow*this.energySlow;return l.intensity=je(l.intensity,le(S),r,.4,.8),l.hot=je(l.hot,T>.55?1:0,r,.12,.45),l.dropHit=0,!this.onsetMode&&w===0&&k>=3&&l.energy>.45&&o-this.lastDrop>10&&o>6&&(this.lastDrop=o,this.dropStrength=le(.55+(l.energy-this.energySlow)*1.6,.3,1),this.dropCount++,l.dropHit=this.dropStrength),l.dropAge=o-this.lastDrop,l.drop=l.dropAge<50?this.dropStrength*Math.exp(-l.dropAge/1.6):0,l.dropCount=this.dropCount,l.build=0,l.section=l.hot>.5?l.dropAge<30?"drop":"main":o<8?"intro":"breakdown",l}}function Zh(){return typeof navigator>"u"||!navigator.mediaDevices?.getDisplayMedia?!1:!window.matchMedia?.("(hover: none)").matches}function $v(){return typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia}class Jh extends Error{constructor(){super("no audio was shared")}}class Wv{ctx;left;right;onEnded=null;stream=null;aL;aR;stereo=!0;closed=!1;constructor(t){this.ctx=new AudioContext,this.ctx.resume();const n=t(this.ctx.sampleRate);this.aL=this.ctx.createAnalyser(),this.aR=this.ctx.createAnalyser();for(const o of[this.aL,this.aR])o.fftSize=n,o.smoothingTimeConstant=0;this.left=new Float32Array(n),this.right=new Float32Array(n)}get sampleRate(){return this.ctx.sampleRate}async open(t){const n={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1};let o;if(t==="screen"){if(o=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:1,max:5},width:{ideal:320},height:{ideal:180}},audio:n,systemAudio:"include",selfBrowserSurface:"exclude",surfaceSwitching:"include"}),!o.getAudioTracks().length)throw o.getTracks().forEach(l=>l.stop()),new Jh}else o=await navigator.mediaDevices.getUserMedia({audio:n});if(this.closed){o.getTracks().forEach(l=>l.stop());return}this.stream=o;const r=o.getAudioTracks()[0];this.stereo=(r.getSettings().channelCount??2)>1;for(const l of o.getTracks())l.addEventListener("ended",()=>this.onEnded?.());const a=this.ctx.createMediaStreamSource(o),s=this.ctx.createChannelSplitter(2);a.connect(s),s.connect(this.aL,0),s.connect(this.aR,1);const i=this.ctx.createGain();i.gain.value=0,this.aL.connect(i),this.aR.connect(i),i.connect(this.ctx.destination),await this.ctx.resume()}read(){this.aL.getFloatTimeDomainData(this.left),this.stereo?this.aR.getFloatTimeDomainData(this.right):this.right.set(this.left)}close(){this.closed=!0,this.onEnded=null,this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.ctx.close().catch(()=>{})}}class Vv{ctx=null;gain=null;source=null;buffer=null;offset=0;startedAt=0;volume=.9;playing=!1;onEnded=null;recordDest=null;ensureContext(){return this.ctx||(this.ctx=new AudioContext({latencyHint:"interactive"}),this.gain=this.ctx.createGain(),this.gain.gain.value=this.volume,this.gain.connect(this.ctx.destination)),this.ctx}load(t){this.stopSource(),this.buffer=t,this.offset=0,this.playing=!1}get duration(){return this.buffer?.duration??0}get hasAudio(){return!!this.buffer}get currentTime(){if(!this.playing||!this.ctx)return this.offset;const t=this.offset+(this.ctx.currentTime-this.startedAt);return Math.min(t,this.duration)}get visualTime(){if(!this.playing||!this.ctx)return this.offset;const t=(this.ctx.outputLatency||0)+(this.ctx.baseLatency||0);return Math.max(0,Math.min(this.duration,this.currentTime-t))}async play(t){if(!this.buffer)return;const n=this.ensureContext();n.state==="suspended"&&await n.resume(),t!==void 0&&(this.offset=t),this.offset>=this.duration-.01&&(this.offset=0),this.stopSource();const o=n.createBufferSource();o.buffer=this.buffer,o.connect(this.gain),this.recordDest&&o.connect(this.recordDest),o.onended=()=>{this.source===o&&this.playing&&(this.playing=!1,this.offset=this.duration,this.source=null,this.onEnded?.())},this.startedAt=n.currentTime,o.start(0,this.offset),this.source=o,this.playing=!0}pause(){this.playing&&(this.offset=this.currentTime,this.playing=!1,this.stopSource())}seek(t){const n=Math.max(0,Math.min(this.duration,t));this.playing?this.play(n):this.offset=n}setVolume(t){this.volume=t,this.gain&&(this.gain.gain.value=t)}getRecordStream(){const t=this.ensureContext();return this.recordDest||(this.recordDest=t.createMediaStreamDestination()),this.recordDest.stream}stopSource(){if(this.source){const t=this.source;this.source=null;try{t.onended=null,t.stop()}catch{}t.disconnect()}}}const Lc=[{family:"Orbitron",weight:"900",label:"Orbitron (tech)"},{family:"Black Ops One",weight:"400",label:"Black Ops One (raw)"},{family:"Russo One",weight:"400",label:"Russo One"},{family:"Audiowide",weight:"400",label:"Audiowide"},{family:"Michroma",weight:"400",label:"Michroma"},{family:"Syncopate",weight:"700",label:"Syncopate"},{family:"Bebas Neue",weight:"400",label:"Bebas Neue"},{family:"Anton",weight:"400",label:"Anton"},{family:"Teko",weight:"600",label:"Teko"},{family:"Bungee",weight:"400",label:"Bungee"},{family:"UnifrakturMaguntia",weight:"400",label:"Unifraktur (gabber / terror)"},{family:"Pirata One",weight:"400",label:"Pirata One (gothic)"},{family:"Metal Mania",weight:"400",label:"Metal Mania"},{family:"Rubik Glitch",weight:"400",label:"Rubik Glitch"},{family:"Monoton",weight:"400",label:"Monoton (retro)"},{family:"Montserrat",weight:"800",label:"Montserrat (clean)"},{family:"Playfair Display",weight:"700",label:"Playfair Display (elegant serif)"},{family:"Cinzel",weight:"700",label:"Cinzel (classical)"},{family:"Pacifico",weight:"400",label:"Pacifico (script)"},{family:"Permanent Marker",weight:"400",label:"Permanent Marker (hand-drawn)"},{family:"Space Mono",weight:"700",label:"Space Mono (typewriter)"},{family:"Press Start 2P",weight:"400",label:"Press Start 2P (pixel)"},{family:"Kill The Noise",weight:"400",label:"Kill The Noise",url:"fonts/test.ttf"},{family:"Broleh",weight:"400",label:"Broleh",url:"fonts/BROLEH.ttf"},{family:"Daughter of a Glitch",weight:"400",label:"Daughter of a Glitch",url:"fonts/DaughterOfAGlitch-mMBv.ttf"},{family:"Athletic",weight:"400",label:"Athletic",url:"fonts/Athletic-1VmB.ttf"},{family:"GreyHood Seven",weight:"400",label:"GreyHood Seven",url:"fonts/SandsGreyhoodSeven-D4W0.otf"},{family:"Marshal The Dead",weight:"400",label:"Marshal The Dead",url:"fonts/MarshalTheDead-ywjxM.ttf"},{family:"Bamboo Brush",weight:"400",label:"Bamboo Brush",url:"fonts/BambooBrush-gxd05.ttf"},{family:"Lucy Said Ok",weight:"400",label:"Lucy Said Ok",url:"fonts/LucySaidOkPersonalUseItalic-OV9ee.ttf"},{family:"Arial",weight:"700",label:"Arial (system)"}],ed=new Map;let td=0;const Sl=new Set,au=new Map;function Oo(){return td}function Kv(e){return Sl.add(e),()=>Sl.delete(e)}function Ml(){td++,Sl.forEach(e=>e())}function Uo(e){return Lc.find(t=>t.family===e)?.weight??"400"}function Gv(e,t){ed.set(e,t)}function Yv(){return Array.from(ed.entries()).map(([e,t])=>({family:e,label:t}))}async function Xv(e,t){const n=t instanceof Blob?await t.arrayBuffer():t,o=new FontFace(e,n);await o.load(),document.fonts.add(o),Ml()}function En(e){const t=au.get(e);if(t)return t;const n=Lc.find(r=>r.family===e);let o;if(n?.url)o=new FontFace(e,`url(./${n.url})`).load().then(a=>{document.fonts.add(a),Ml()}).catch(()=>{});else{const r=n?.weight??"400";o=document.fonts.load(`${r} 64px "${e}"`).then(()=>Ml()).catch(()=>{})}return au.set(e,o),o}const Qv="canvasbeats",Zv=["assets","kv"];let co=null;function Jv(){return co||(co=new Promise((e,t)=>{if(typeof indexedDB>"u"){t(new Error("IndexedDB unavailable"));return}const n=indexedDB.open(Qv,1);n.onupgradeneeded=()=>{for(const o of Zv)n.result.objectStoreNames.contains(o)||n.result.createObjectStore(o)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),co.catch(()=>co=null),co)}function Nc(e,t,n){return Jv().then(o=>new Promise((r,a)=>{const s=o.transaction(e,t),i=n(s.objectStore(e));i.onsuccess=()=>r(i.result),i.onerror=()=>a(i.error)}))}const nd=(e,t)=>Nc(e,"readonly",n=>n.get(t)),od=(e,t,n)=>Nc(e,"readwrite",o=>o.put(n,t)),eg=(e,t)=>Nc(e,"readwrite",n=>n.delete(t)),mi=4096;class tg{records=new Map;images=new Map;listeners=new Set;subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}async add(t,n,o=`a_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`){const r={id:o,name:n,type:t.type||og(n),blob:t};return this.records.set(o,r),await this.decode(r),od("assets",o,r).catch(()=>{}),this.emit(),o}get(t){return t?this.records.get(t):void 0}image(t){return t?this.images.get(t)??null:null}fontFamily(t){return`Custom ${t}`}async decode(t){if(t.type.startsWith("image/")){let n=await createImageBitmap(t.blob);if(n.width>mi||n.height>mi){const o=mi/Math.max(n.width,n.height),r=await createImageBitmap(n,{resizeWidth:Math.round(n.width*o),resizeHeight:Math.round(n.height*o),resizeQuality:"high"});n.close(),n=r}this.images.set(t.id,{id:t.id,source:n,width:n.width,height:n.height})}else if(ng(t)){const n=this.fontFamily(t.id);Gv(n,t.name.replace(/\.(ttf|otf|woff2?)$/i,"")),await Xv(n,t.blob)}}async restore(t){for(const n of t){if(!n||this.records.has(n))continue;const o=await nd("assets",n).catch(()=>{});if(o){this.records.set(n,o);try{await this.decode(o)}catch{}}}this.emit()}async remove(t){this.records.delete(t),this.images.get(t)?.source.close(),this.images.delete(t),await eg("assets",t).catch(()=>{}),this.emit()}async embed(t){const n=[];for(const o of new Set(t)){const r=this.get(o);r&&n.push({id:r.id,name:r.name,type:r.type,data:await rg(r.blob)})}return n}async loadEmbedded(t){for(const n of t){if(this.records.has(n.id))continue;const o=await(await fetch(n.data)).blob();await this.add(new Blob([o],{type:n.type}),n.name,n.id)}}}function ng(e){return/font|ttf|otf|woff/i.test(e.type)||/\.(ttf|otf|woff2?)$/i.test(e.name)}function og(e){return/\.(png)$/i.test(e)?"image/png":/\.(jpe?g)$/i.test(e)?"image/jpeg":/\.(webp)$/i.test(e)?"image/webp":/\.(gif)$/i.test(e)?"image/gif":/\.(ttf)$/i.test(e)?"font/ttf":/\.(otf)$/i.test(e)?"font/otf":/\.(woff2?)$/i.test(e)?"font/woff2":"application/octet-stream"}function rg(e){return new Promise((t,n)=>{const o=new FileReader;o.onload=()=>t(o.result),o.onerror=()=>n(o.error),o.readAsDataURL(e)})}const Le=new tg;function Go(){return{version:2,name:"Untitled",meta:{artist:"ARTIST NAME",title:"Track Title"},sync:{sensitivity:.5,bpmOverride:null,beatOffsetMs:0,kickDecay:.18,previewOffsetMs:0,addedDrops:[],removedDrops:[]},palette:{a:"#00e5ff",b:"#7a2cff",c:"#ff2bd6",hueSpeed:0,dropHueShift:40,dropColors:!1,da:"#ff1744",db:"#ff9100",dc:"#ffffff"},background:{mode:"tunnel",dropMode:"same",imageId:null,imageBlur:.15,imageDim:.35,imageKickZoom:.5,imageDrift:.4,imageKaleido:0,speed:.5,scale:.5,detail:.5,twist:.3,brightness:.8,react:.7},overlays:{fire:0,lasers:.35,smoke:.25,fireHeight:.3,crowd:0,crowdHeight:.4,rays:0,lightning:0,leaks:0},spectrum:{style:"radial-bars",bars:72,x:0,y:-.55,radius:.17,height:.16,width:.9,thickness:.004,gap:.35,layers:4,mirror:!0,rotate:0,kickScale:.6,colorMode:"palette",opacity:1,peaks:!0,echo:0,smooth:0,release:.16,minHz:30,maxHz:14e3,gainDb:0,rangeDb:55,tiltDb:3},center:{enabled:!0,shape:"circle",imageId:null,x:0,y:.08,radius:.15,kickScale:.6,ring:.6,ringGlow:.7,spin:0,shockRings:.7,wobble:.3},particles:{mode:"warp",count:350,size:.4,speed:.5,kickBoost:.7,opacity:.8,colorMode:"palette",dropBurst:!0},text:{enabled:!0,font:"Orbitron",x:0,y:-.76,size:.055,subSize:.55,spacing:.12,uppercase:!0,color:"#ffffff",subColor:"#c8f6ff",stroke:0,strokeColor:"#000000",glow:.5,pulse:.35,glitch:.25,align:"center",intro:3,anim:"bounce",animAmount:.5},lyrics:{cues:[],y:-.42,size:.045,color:"#ffffff",glow:.5,uppercase:!1},watermark:{imageId:null,corner:"tr",size:.11,margin:.035,opacity:.85,pulse:.25},fx:{bloom:.75,flare:0,bloomThreshold:.55,bloomRadius:.6,shake:.45,zoomPunch:.45,chromatic:.35,glitch:.25,shockwave:.4,flash:.3,strobe:0,trails:.2,trailZoom:.4,trailSpin:0,vignette:.55,grain:.12,scanlines:0,exposure:1,contrast:1.05,saturation:1.1,letterbox:0,dynamics:.6,buildBoost:.5,cuts:0,drift:.35,zoomBlur:.3,dreamy:0,vhs:0,pixelate:0,oldFilm:0,fadeIn:1,fadeOut:2},progress:{enabled:!1,y:-.93,thickness:.004,color:"#ffffff",glow:.5},export:{resolution:"1080p",fps:60,format:"mp4",quality:"high",rangeStart:null,rangeEnd:null,audioFadeOut:0}}}function Dc(e,t){if(t===null||typeof t!="object"||Array.isArray(t))return t===void 0?e:t;if(e===null||typeof e!="object"||Array.isArray(e))return t;const n={...e};for(const[o,r]of Object.entries(t))r!==void 0&&(n[o]=o in n?Dc(n[o],r):r);return n}function rd(e){const t=Go();if(!e||typeof e!="object")return t;const n=Dc(t,e);return n.version=2,n}const su=[{id:"hard",title:"Hard dance",short:"Hard dance"},{id:"electronic",title:"Electronic & club",short:"Electronic"},{id:"chill",title:"Chill, lo-fi & ambient",short:"Chill & lo-fi"},{id:"songs",title:"Pop, rock, hip-hop & more",short:"Pop & rock"},{id:"voice",title:"Podcast & voice",short:"Podcast"},{id:"popular",title:"Popular styles",short:"Popular"},{id:"simple",title:"Simple",short:"Simple"}],ee={bloom:.3,flare:0,shake:0,zoomPunch:.08,chromatic:0,glitch:0,shockwave:0,flash:0,strobe:0,trails:0,vignette:.35,grain:.03,scanlines:0,letterbox:0,dynamics:.25,buildBoost:.15,cuts:0,drift:0,zoomBlur:0,dreamy:0},te={glitch:0,glow:.2,pulse:.1,anim:"none",stroke:0},Z={lasers:0,smoke:0,fire:0,rays:0,lightning:0,crowd:0},Bs=[{id:"euphoric",name:"Euphoric Hardstyle",tags:"hardstyle · euphoric · scene switch on drop",group:"hard",swatch:["#00e5ff","#7a2cff","#ff2bd6"],patch:{palette:{a:"#00e5ff",b:"#2a5cff",c:"#7c4dff",hueSpeed:0,dropHueShift:0,dropColors:!0,da:"#ff2bd6",db:"#7a2cff",dc:"#00e5ff"},background:{mode:"nebula",dropMode:"tunnel",speed:.45,scale:.45,detail:.5,twist:.3,brightness:.75,react:.7},overlays:{lasers:.4,smoke:.3,fire:0,rays:.35},spectrum:{style:"radial-bars",bars:64,radius:.15,height:.15,gap:.35,colorMode:"palette",kickScale:.6,echo:.5},center:{enabled:!0,radius:.15,ring:.6,ringGlow:.7,shockRings:.6},particles:{mode:"warp",count:320,size:.4,speed:.5,kickBoost:.7,colorMode:"palette"},text:{font:"Orbitron",glitch:.25,glow:.5,anim:"wave",animAmount:.45},fx:{bloom:.75,flare:.35,shake:.4,zoomPunch:.45,chromatic:.3,glitch:.2,shockwave:.4,flash:.35,trails:.1,grain:.1,drift:.4,dreamy:.55,zoomBlur:.35}}},{id:"rawstyle",name:"Rawstyle Inferno",tags:"rawstyle · raw · xtra raw",group:"hard",swatch:["#ff3d00","#ff0033","#ffc400"],patch:{palette:{a:"#ff5a00",b:"#ff0033",c:"#ffc400",hueSpeed:0,dropHueShift:0},background:{mode:"tunnel",speed:.6,scale:.6,detail:.15,twist:.5,brightness:.7,react:.85},overlays:{fire:.85,fireHeight:.28,smoke:.35,lasers:0,lightning:.35},spectrum:{style:"radial-wave",layers:3,radius:.15,height:.13,colorMode:"palette",kickScale:.8},center:{enabled:!0,radius:.15,ring:.8,ringGlow:.9,shockRings:.9,wobble:.55},particles:{mode:"embers",count:450,size:.45,speed:.6,kickBoost:.9,colorMode:"fire"},text:{font:"Black Ops One",glitch:.5,glow:.45,color:"#ffffff",subColor:"#ffb199",anim:"jitter",animAmount:.45},fx:{bloom:.75,shake:.75,zoomPunch:.6,chromatic:.5,glitch:.45,shockwave:.65,flash:.35,grain:.22,contrast:1.15,vignette:.7,trails:.1,cuts:.45,zoomBlur:.55}}},{id:"uptempo",name:"Uptempo Terror",tags:"uptempo · terror · hardcore",group:"hard",swatch:["#ff0022","#ffffff","#5c0010"],patch:{palette:{a:"#ff0022",b:"#ffffff",c:"#7a0010",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.8,scale:.55,detail:.8,twist:.4,brightness:.6,react:1},overlays:{lasers:0,smoke:.2,fire:0,lightning:.85},spectrum:{style:"radial-bars",bars:48,radius:.14,height:.17,gap:.2,colorMode:"reactive",kickScale:1,echo:.6},center:{enabled:!0,radius:.14,ring:1,ringGlow:.6,shockRings:1},particles:{mode:"sparks",count:500,size:.35,speed:.8,kickBoost:1,colorMode:"white"},text:{font:"UnifrakturMaguntia",uppercase:!1,spacing:.04,size:.065,glitch:.8,glow:.35,color:"#ffffff",subColor:"#ff4d5e",anim:"jitter",animAmount:.75},fx:{bloom:.6,bloomThreshold:.6,shake:.9,zoomPunch:.7,chromatic:.75,glitch:.8,shockwave:.8,flash:.45,strobe:.25,scanlines:.35,grain:.35,contrast:1.25,saturation:.95,vignette:.75,dynamics:.5,cuts:.7,zoomBlur:.5}}},{id:"frenchcore",name:"Frenchcore Chaos",tags:"frenchcore · hardcore · psy",group:"hard",swatch:["#39ff14","#ff00aa","#fff200"],patch:{palette:{a:"#39ff14",b:"#ff00aa",c:"#fff200",hueSpeed:6,dropHueShift:90},background:{mode:"kaleido",speed:.7,scale:.5,detail:.45,twist:.6,brightness:.55,react:1},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"circle-scope",radius:.15,height:.16,thickness:.006,colorMode:"rainbow",kickScale:.8,echo:.7},center:{enabled:!0,radius:.14,ring:.5,ringGlow:.8,shockRings:.8,spin:.3},particles:{mode:"orbit",count:650,size:.35,speed:.7,kickBoost:1,colorMode:"palette"},text:{font:"Rubik Glitch",glitch:.7,glow:.6,anim:"explode",animAmount:.85},fx:{bloom:.6,bloomThreshold:.65,shake:.7,zoomPunch:.6,chromatic:.6,glitch:.6,shockwave:.6,flash:.25,trails:.45,trailZoom:.6,trailSpin:.25,grain:.15,cuts:.5,zoomBlur:.6}}},{id:"gabber",name:"Gabber '95",tags:"gabber · early hardcore · rave",group:"hard",swatch:["#ffe600","#ff5e00","#00c8ff"],patch:{palette:{a:"#ffe600",b:"#ff5e00",c:"#00c8ff",hueSpeed:0,dropHueShift:180},background:{mode:"grid",speed:.7,scale:.5,detail:.8,twist:.4,brightness:1,react:.8},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:64,y:-.62,width:1.1,height:.2,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Bungee",y:.55,size:.07,glitch:.4,glow:.4,color:"#ffe600",subColor:"#ffffff",anim:"bounce",animAmount:.8},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.55,glitch:.35,shockwave:.2,flash:.3,scanlines:.55,grain:.3,contrast:1.1,vignette:.6,zoomBlur:.4}}},{id:"mainstage",name:"Mainstage Pyro",tags:"hardstyle · festival · anthem",group:"hard",swatch:["#ffb300","#ffffff","#2979ff"],patch:{palette:{a:"#ffb300",b:"#ffe2a0",c:"#2979ff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.45,detail:.6,twist:.6,brightness:.95,react:.7},overlays:{fire:.65,fireHeight:.2,smoke:.35,lasers:.35,crowd:1,crowdHeight:.35,rays:.3},spectrum:{style:"radial-wave",layers:4,radius:.15,height:.12,colorMode:"palette",kickScale:.6},center:{enabled:!0,radius:.15,ring:.5,ringGlow:.8,shockRings:.5},particles:{mode:"confetti",count:500,size:.45,speed:.6,kickBoost:.8,colorMode:"palette"},text:{font:"Michroma",spacing:.18,size:.045,glitch:.1,glow:.55,anim:"bounce",animAmount:.4},fx:{bloom:.7,bloomThreshold:.65,flare:.55,shake:.4,zoomPunch:.4,chromatic:.2,glitch:.1,shockwave:.35,flash:.4,grain:.08,trails:0,cuts:.3,zoomBlur:.3}}},{id:"hyperspace",name:"Hyperspace",tags:"hardstyle · trance · techno",group:"hard",swatch:["#2af5ff","#3d5afe","#ffffff"],patch:{palette:{a:"#2af5ff",b:"#3d5afe",c:"#e0f7ff",hueSpeed:0,dropHueShift:60},background:{mode:"warp",speed:.6,scale:.6,detail:.6,twist:.2,brightness:1,react:.9},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-bars",bars:90,radius:.16,height:.12,gap:.45,colorMode:"palette",kickScale:.5,echo:.8},center:{enabled:!0,radius:.16,ring:.4,ringGlow:.6,shockRings:.4},particles:{mode:"none"},text:{font:"Audiowide",glitch:.15,anim:"wave",animAmount:.35},fx:{bloom:.8,flare:.5,shake:.3,zoomPunch:.4,chromatic:.4,glitch:.1,shockwave:.3,flash:.25,trails:.5,trailZoom:.5,drift:.55,zoomBlur:.5}}},{id:"artwork",name:"Artwork Pulse",tags:"any genre · cover art · upload",group:"songs",swatch:["#ffffff","#ff4081","#7c4dff"],patch:{palette:{a:"#ffffff",b:"#ff4081",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.5,imageKaleido:0,brightness:.9,react:.6},overlays:{lasers:0,smoke:.15,fire:0},spectrum:{style:"radial-bars",bars:72,radius:.16,height:.13,gap:.4,colorMode:"mono",kickScale:.5},center:{enabled:!0,shape:"square",radius:.17,ring:.35,ringGlow:.5,shockRings:.4,wobble:.5},particles:{mode:"dust",count:220,size:.5,speed:.4,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.07,spacing:.1,glitch:.15,anim:"bounce",animAmount:.4},fx:{bloom:.55,bloomThreshold:.7,shake:.35,zoomPunch:.45,chromatic:.25,glitch:.1,shockwave:.3,flash:.2,grain:.08,trails:0,zoomBlur:.3}}},{id:"vinyl",name:"Vinyl Spin",tags:"classics · any genre · record",group:"songs",swatch:["#ffb74d","#ff5252","#7c4dff"],patch:{palette:{a:"#ffb74d",b:"#ff5252",c:"#7c4dff",hueSpeed:0,dropHueShift:0},background:{mode:"nebula",speed:.3,scale:.35,detail:.5,twist:.3,brightness:.55,react:.5},overlays:{lasers:0,smoke:.2,fire:0,rays:.25},spectrum:{style:"radial-wave",layers:4,radius:.2,height:.11,thickness:.003,colorMode:"palette",kickScale:.5},center:{enabled:!0,shape:"vinyl",radius:.2,ring:.15,ringGlow:.3,shockRings:.35,wobble:.35},particles:{mode:"dust",count:200,size:.5,speed:.3,kickBoost:.5,colorMode:"white"},text:{font:"Bebas Neue",size:.065,spacing:.1,y:-.8,glitch:.1,anim:"wave",animAmount:.3},fx:{bloom:.6,flare:.3,shake:.25,zoomPunch:.35,chromatic:.15,glitch:.05,shockwave:.2,flash:.15,trails:0,grain:.1,vignette:.65,dreamy:.3,zoomBlur:.2}}},{id:"halo",name:"Layered Halo",tags:"edm · trap · dubstep · any",group:"electronic",swatch:["#ff3cac","#784ba0","#2b86c5"],patch:{palette:{a:"#ff3cac",b:"#784ba0",c:"#2b86c5",hueSpeed:0,dropHueShift:30},background:{mode:"image",imageBlur:.6,imageDim:.55,imageKickZoom:.4,imageDrift:.6,brightness:.8,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"radial-wave",layers:6,radius:.15,height:.12,thickness:.003,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,radius:.15,ring:.3,ringGlow:.4,shockRings:.2},particles:{mode:"dust",count:260,size:.5,speed:.4,kickBoost:.6,colorMode:"white"},text:{font:"Bebas Neue",size:.075,spacing:.08,glitch:0,anim:"bounce",animAmount:.3},fx:{bloom:.6,shake:.3,zoomPunch:.35,chromatic:.15,glitch:0,shockwave:.2,flash:.15,trails:0,zoomBlur:.25}}},{id:"synthwave",name:"Synthwave Drive",tags:"synthwave · retro · electro",group:"electronic",swatch:["#ff2a6d","#7700ff","#05d9e8"],patch:{palette:{a:"#05d9e8",b:"#7700ff",c:"#ff2a6d",hueSpeed:0,dropHueShift:0},background:{mode:"grid",speed:.45,scale:.4,detail:.2,twist:.2,brightness:1,react:.5},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"terrain",bars:72,y:-.45,width:1.2,height:.18,thickness:.004,mirror:!0,colorMode:"palette",kickScale:.3},center:{enabled:!1},particles:{mode:"dust",count:150,size:.4,speed:.3,colorMode:"palette"},text:{font:"Monoton",y:.62,size:.06,spacing:.06,glitch:.1,glow:.7,color:"#ff2a6d",subColor:"#05d9e8",anim:"flicker",animAmount:.7},fx:{bloom:.75,flare:.45,shake:.2,zoomPunch:.25,chromatic:.35,glitch:.1,shockwave:0,flash:.15,scanlines:.25,grain:.12,zoomBlur:.2}}},{id:"nebula",name:"Liquid Nebula",tags:"chill · ambient · melodic",group:"chill",swatch:["#8e2de2","#4a00e0","#00d2ff"],patch:{palette:{a:"#00d2ff",b:"#4a00e0",c:"#8e2de2",hueSpeed:0,dropHueShift:20},background:{mode:"nebula",speed:.25,scale:.4,detail:.6,twist:.3,brightness:1,react:.4},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"oscilloscope",y:-.35,width:.75,height:.1,thickness:.004,colorMode:"palette",kickScale:.2},center:{enabled:!1},particles:{mode:"dust",count:220,size:.6,speed:.25,kickBoost:.3,colorMode:"white"},text:{font:"Syncopate",size:.04,spacing:.25,y:.12,glitch:0,glow:.4,anim:"wave",animAmount:.3},fx:{bloom:.6,shake:.08,zoomPunch:.15,chromatic:.1,glitch:0,shockwave:0,flash:.08,trails:0,grain:.06,dynamics:.3,dreamy:.6,zoomBlur:0}}},{id:"minimal",name:"Minimal Mono",tags:"simple · mirrored bars",group:"simple",swatch:["#ffffff","#9e9e9e","#ffffff"],patch:{palette:{a:"#ffffff",b:"#8a8a8a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.6,detail:.3},overlays:{lasers:0,smoke:0,fire:0},spectrum:{style:"linear-bars",bars:64,y:-.15,width:.7,height:.2,gap:.45,mirror:!0,colorMode:"mono",kickScale:.3},center:{enabled:!1},particles:{mode:"none"},text:{font:"Anton",y:.4,size:.08,spacing:.05,glitch:0,glow:.2,anim:"none"},fx:{bloom:.35,shake:.15,zoomPunch:.2,chromatic:0,glitch:0,shockwave:0,flash:.1,trails:0,grain:.05,vignette:.4,zoomBlur:0}}},{id:"techno",name:"Techno Ridges",tags:"techno · minimal · industrial",group:"electronic",swatch:["#ffffff","#5c5c5c","#ff1744"],patch:{palette:{a:"#ffffff",b:"#7a7a7a",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.62,width:.5,height:.14,thickness:.003,gap:.3,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Space Mono",y:.78,size:.035,spacing:.3,glitch:.2,anim:"flicker",animAmount:.2},fx:{...ee,bloom:.35,strobe:.08,flash:.12,shake:.12,zoomPunch:.15,chromatic:.1,grain:.14,contrast:1.2,vignette:.6,dynamics:.5}}},{id:"deep-house",name:"Deep House Lounge",tags:"house · deep house · nu disco",group:"electronic",swatch:["#4cc9f0","#3a0ca3","#f72585"],patch:{palette:{a:"#4cc9f0",b:"#3a0ca3",c:"#f72585",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.3,scale:.5,detail:.6,brightness:.85,react:.6},overlays:Z,spectrum:{style:"arc",bars:48,radius:.17,height:.12,gap:.4,thickness:.003,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.3,ringGlow:.4,shockRings:.25,wobble:.15,kickScale:.4},particles:{mode:"fireflies",count:90,size:.5,speed:.4,kickBoost:.5,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Montserrat",y:-.62,size:.045,spacing:.2,pulse:.2},fx:{...ee,bloom:.55,zoomPunch:.2,shake:.1,flash:.06,vignette:.5,dynamics:.4}}},{id:"digital-rain",name:"Digital Rain",tags:"drum & bass · neurofunk · cyber",group:"electronic",swatch:["#00ff9c","#00a86b","#d0ffe8"],patch:{palette:{a:"#00ff9c",b:"#00a86b",c:"#d0ffe8",hueSpeed:0,dropHueShift:0},background:{mode:"matrix",speed:.55,scale:.45,detail:.5,brightness:.75,react:.8},overlays:Z,spectrum:{style:"circle-scope",radius:.15,height:.13,thickness:.005,colorMode:"palette",kickScale:.7,echo:.5},center:{enabled:!0,shape:"circle",x:0,y:.05,radius:.13,ring:.6,ringGlow:.6,shockRings:.6,wobble:.2},particles:{mode:"none"},text:{font:"Space Mono",y:-.74,size:.042,spacing:.2,glitch:.5,glow:.5,anim:"jitter",animAmount:.3,color:"#d0ffe8",subColor:"#00ff9c"},fx:{bloom:.6,shake:.35,zoomPunch:.35,chromatic:.35,glitch:.4,shockwave:.3,flash:.15,trails:.15,grain:.1,scanlines:.2,cuts:.3,zoomBlur:.3,drift:.2}}},{id:"chiptune",name:"8-Bit Arcade",tags:"chiptune · 8-bit · game music",group:"electronic",swatch:["#29adff","#ff004d","#ffec27"],patch:{palette:{a:"#29adff",b:"#ff004d",c:"#ffec27",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.5,scale:.4,detail:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"blocks",bars:20,x:0,y:-.72,width:.7,height:.28,gap:.2,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0,release:.1},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Press Start 2P",y:.45,size:.055,subSize:.55,spacing:.05,glow:.25,anim:"bounce",animAmount:.5,pulse:.2,color:"#ffec27",subColor:"#ffffff"},fx:{...ee,pixelate:.22,bloom:.4,zoomPunch:.2,flash:.08,scanlines:.25,vignette:.4}}},{id:"lofi-rain",name:"Lo-fi Rain",tags:"lo-fi · chillhop · study beats",group:"chill",swatch:["#f6e7d7","#2a4a6b","#f4a261"],patch:{palette:{a:"#f6e7d7",b:"#2a4a6b",c:"#f4a261",hueSpeed:0,dropHueShift:0},background:{mode:"rain",speed:.35,scale:.5,detail:.6,brightness:.95,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:40,x:0,y:-.82,width:.5,height:.09,gap:.45,mirror:!0,peaks:!1,smooth:.5,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.12,radius:.2,ring:0,ringGlow:.1,shockRings:0,wobble:0,kickScale:.1,spin:0},particles:{mode:"none"},text:{...te,font:"Space Mono",y:-.6,size:.038,spacing:.12,uppercase:!1,color:"#f6e7d7",subColor:"#f4a261",glow:.25},fx:{...ee,vhs:.2,bloom:.3,grain:.08,vignette:.6,saturation:.9,dynamics:.2,zoomPunch:.05}}},{id:"lofi-room",name:"Lo-fi Room",tags:"lo-fi · study · cozy night",group:"chill",swatch:["#ffb48a","#3a2f6b","#ffcf7a"],patch:{palette:{a:"#ffb48a",b:"#3a2f6b",c:"#ffcf7a",hueSpeed:0,dropHueShift:0},background:{mode:"lofi",speed:.35,scale:0,detail:.6,twist:0,brightness:1,react:.7},overlays:Z,spectrum:{style:"none"},center:{enabled:!0,shape:"square",x:.3,y:.46,radius:.1,ring:.12,ringGlow:.1,shockRings:0,wobble:0,kickScale:.03,spin:0},particles:{mode:"none"},text:{...te,font:"Space Mono",y:-.86,size:.03,subSize:.75,spacing:.1,uppercase:!1,glow:.2,color:"#fff3e0",subColor:"#ffcf7a"},fx:{...ee,vhs:.12,bloom:.45,bloomThreshold:.45,grain:.07,vignette:.4,zoomPunch:0,dynamics:.2,drift:.15}}},{id:"aurora",name:"Northern Lights",tags:"ambient · chillout · cinematic",group:"chill",swatch:["#2bff88","#103a7a","#b04cff"],patch:{palette:{a:"#2bff88",b:"#103a7a",c:"#b04cff",hueSpeed:0,dropHueShift:0},background:{mode:"aurora",speed:.35,scale:.5,detail:.55,twist:.4,brightness:1,react:.6},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.86,width:.9,height:.12,thickness:.002,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:80,size:.25,speed:.2,kickBoost:.3,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Cinzel",y:.12,size:.06,spacing:.25,glow:.35,anim:"wave",animAmount:.15},fx:{...ee,bloom:.55,vignette:.45,dreamy:.25,dynamics:.3,grain:.04}}},{id:"night-sky",name:"Starry Night",tags:"piano · sleep · lullaby",group:"chill",swatch:["#c7d2fe","#312e81","#fde68a"],patch:{palette:{a:"#c7d2fe",b:"#312e81",c:"#fde68a",hueSpeed:0,dropHueShift:0},background:{mode:"stars",speed:.3,scale:.5,detail:.7,brightness:1,react:.4},overlays:Z,spectrum:{style:"ridges",bars:96,x:0,y:-.96,width:1,height:.1,thickness:.002,gap:.5,mirror:!1,colorMode:"mono",opacity:.9,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:.35,size:.065,spacing:.04,uppercase:!1,glow:.4,color:"#fdf6e3",subColor:"#c7d2fe"},fx:{...ee,bloom:.5,vignette:.5,dynamics:.25,grain:.04}}},{id:"ocean",name:"Sunset Ocean",tags:"tropical house · summer · chill",group:"chill",swatch:["#ff8c5a","#5b2a86","#ffd29a"],patch:{palette:{a:"#ff8c5a",b:"#5b2a86",c:"#ffd29a",hueSpeed:0,dropHueShift:0},background:{mode:"ocean",speed:.35,scale:.5,detail:.6,twist:.3,brightness:1,react:.5},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.55,width:.8,height:.14,thickness:.003,layers:4,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Pacifico",y:.62,size:.062,spacing:.02,uppercase:!1,glow:.35,color:"#fff4e6",subColor:"#ffd29a",anim:"wave",animAmount:.25},fx:{...ee,bloom:.45,vignette:.4,dynamics:.3,flare:.15}}},{id:"meditation",name:"Mandala",tags:"meditation · yoga · healing",group:"chill",swatch:["#ffb4a2","#6d597a","#e5989b"],patch:{palette:{a:"#ffb4a2",b:"#6d597a",c:"#e5989b",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.15,scale:.4,detail:.5,twist:.4,brightness:.5,react:.3},overlays:Z,spectrum:{style:"petals",bars:72,radius:.12,height:.07,thickness:.002,layers:3,mirror:!0,colorMode:"palette",kickScale:.15,echo:0,release:.3},center:{enabled:!1,x:0,y:.05},particles:{mode:"fireflies",count:70,size:.45,speed:.25,kickBoost:.2,opacity:.7,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:-.82,size:.038,spacing:.3,glow:.3},fx:{...ee,bloom:.5,vignette:.55,dreamy:.2,zoomPunch:.03,dynamics:.2}}},{id:"snowy-night",name:"Snowy Night",tags:"christmas · winter · acoustic",group:"chill",swatch:["#ffd166","#1d3557","#e63946"],patch:{palette:{a:"#ffd166",b:"#1d3557",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.55,detail:.7,brightness:.75,react:.4},overlays:Z,spectrum:{style:"radial-wave",layers:3,radius:.16,height:.09,thickness:.002,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.25,ringGlow:.35,shockRings:.1,wobble:.1,kickScale:.3},particles:{mode:"snow",count:420,size:.45,speed:.35,kickBoost:.3,opacity:.85,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.66,size:.058,spacing:.03,uppercase:!1,color:"#fff8e7",subColor:"#ffd166",glow:.35},fx:{...ee,bloom:.5,vignette:.5,dynamics:.3,zoomPunch:.1}}},{id:"dream-clouds",name:"Dreamy Clouds",tags:"dream pop · indie · bedroom pop",group:"chill",swatch:["#ffafcc","#6a7fdb","#ffe5ec"],patch:{palette:{a:"#ffafcc",b:"#6a7fdb",c:"#ffe5ec",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.3,scale:.45,detail:.55,brightness:.85,react:.3},overlays:{...Z,leaks:.35},spectrum:{style:"center-bars",bars:48,x:0,y:-.55,width:.7,height:.18,gap:.5,mirror:!0,colorMode:"palette",opacity:.9,kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"petals",count:70,size:.6,speed:.4,kickBoost:.3,opacity:.85,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:.3,size:.068,uppercase:!1,spacing:.02,color:"#ffffff",subColor:"#ffe5ec",glow:.3,anim:"wave",animAmount:.3},fx:{...ee,bloom:.35,vignette:.3,dreamy:.3,saturation:1.05,dynamics:.3}}},{id:"acoustic",name:"Acoustic Glow",tags:"acoustic · singer-songwriter · folk",group:"songs",swatch:["#ffcf8b","#7a3e1d","#ff8fa3"],patch:{palette:{a:"#ffcf8b",b:"#7a3e1d",c:"#ff8fa3",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.25,scale:.45,detail:.8,brightness:.9,react:.4},overlays:{...Z,leaks:.55},spectrum:{style:"line",bars:96,x:0,y:-.8,width:.6,height:.1,thickness:.002,mirror:!0,colorMode:"mono",opacity:.85,kickScale:.1,echo:0},center:{enabled:!0,shape:"square",x:0,y:.15,radius:.18,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.12,spin:0},particles:{mode:"dust",count:110,size:.35,speed:.2,kickBoost:.2,opacity:.5,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.52,size:.052,spacing:.02,uppercase:!1,color:"#fff3e0",subColor:"#ffcf8b",glow:.25},fx:{...ee,bloom:.45,grain:.08,vignette:.55,contrast:1,saturation:1,dynamics:.2}}},{id:"jazz",name:"Jazz Lounge",tags:"jazz · soul · blues",group:"songs",swatch:["#e9b872","#6b3e26","#2a9d8f"],patch:{palette:{a:"#e9b872",b:"#6b3e26",c:"#2a9d8f",hueSpeed:0,dropHueShift:0},background:{mode:"bokeh",speed:.2,scale:.35,detail:.9,brightness:.6,react:.35},overlays:{...Z,smoke:.35},spectrum:{style:"radial-wave",layers:2,radius:.2,height:.08,thickness:.002,mirror:!0,colorMode:"mono",kickScale:.3,echo:0},center:{enabled:!0,shape:"vinyl",x:0,y:.06,radius:.2,ring:.1,ringGlow:.2,shockRings:.1,wobble:.1,kickScale:.15},particles:{mode:"dust",count:90,size:.3,speed:.15,kickBoost:.2,opacity:.45,colorMode:"white",dropBurst:!1},text:{...te,font:"Playfair Display",y:-.8,size:.052,spacing:.03,uppercase:!1,color:"#fbe7c6",subColor:"#e9b872",glow:.3},fx:{...ee,oldFilm:.3,bloom:.4,grain:.1,vignette:.65,dynamics:.25,zoomPunch:.06}}},{id:"night-city",name:"Night City",tags:"hip-hop · rap · r&b",group:"songs",swatch:["#ff6b35","#4a1a8c","#f7b801"],patch:{palette:{a:"#ff6b35",b:"#4a1a8c",c:"#f7b801",hueSpeed:0,dropHueShift:0},background:{mode:"city",speed:.4,scale:.5,detail:.5,brightness:1,react:.6},overlays:{...Z,smoke:.15},spectrum:{style:"linear-bars",bars:56,x:0,y:-.92,width:.92,height:.13,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",opacity:.95,kickScale:.3,echo:0},center:{enabled:!0,shape:"square",x:0,y:.2,radius:.17,ring:.15,ringGlow:.35,shockRings:.15,wobble:.2,kickScale:.4},particles:{mode:"rain",count:260,size:.4,speed:.5,kickBoost:0,opacity:.55,colorMode:"white",dropBurst:!1},text:{...te,font:"Permanent Marker",y:-.5,size:.058,spacing:.03,color:"#ffffff",subColor:"#f7b801",glow:.3,pulse:.3,anim:"bounce",animAmount:.3},fx:{...ee,bloom:.5,shake:.25,zoomPunch:.3,flash:.08,chromatic:.12,vignette:.55,grain:.06,zoomBlur:.15,dynamics:.45}}},{id:"rock",name:"Rock Stage",tags:"rock · punk · live",group:"songs",swatch:["#ff3b30","#ffb000","#ffffff"],patch:{palette:{a:"#ff3b30",b:"#ffb000",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"stage",speed:.5,scale:.5,detail:.7,twist:.5,brightness:.9,react:.7},overlays:{...Z,smoke:.45,crowd:1,crowdHeight:.3,rays:.25},spectrum:{style:"linear-bars",bars:40,x:0,y:-.41,width:.62,height:.26,gap:.3,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!1,x:0,y:.1},particles:{mode:"sparks",count:250,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Anton",y:-.62,size:.07,spacing:.04,glitch:.15,glow:.4,pulse:.35,anim:"bounce",animAmount:.45,color:"#ffffff",subColor:"#ffcc00"},fx:{bloom:.65,flare:.45,shake:.4,zoomPunch:.35,chromatic:.2,glitch:.1,shockwave:.25,flash:.3,trails:0,grain:.14,contrast:1.15,vignette:.6,cuts:.3,zoomBlur:.25,drift:.3}}},{id:"metal",name:"Metal Storm",tags:"metal · metalcore · hard rock",group:"songs",swatch:["#d0d8ff","#3a0a0a","#ff3300"],patch:{palette:{a:"#9aa3c7",b:"#3a0a0a",c:"#ff3300",hueSpeed:0,dropHueShift:0},background:{mode:"clouds",speed:.6,scale:.6,detail:.7,brightness:.5,react:.6},overlays:{...Z,lightning:.9,fire:.45,fireHeight:.15,smoke:.2},spectrum:{style:"radial-bars",bars:60,radius:.15,height:.14,gap:.3,colorMode:"reactive",kickScale:.8,echo:.3,peaks:!1},center:{enabled:!0,shape:"circle",radius:.14,ring:.8,ringGlow:.6,shockRings:.7,wobble:.3},particles:{mode:"embers",count:300,size:.4,speed:.6,kickBoost:.8,colorMode:"fire",dropBurst:!0},text:{font:"Metal Mania",y:-.72,size:.075,spacing:.04,uppercase:!1,glitch:.3,glow:.4,color:"#ffffff",subColor:"#ff8a65",anim:"jitter",animAmount:.35},fx:{bloom:.6,shake:.6,zoomPunch:.5,chromatic:.35,glitch:.3,shockwave:.5,flash:.35,trails:.05,grain:.2,contrast:1.2,saturation:.9,vignette:.7,cuts:.35,zoomBlur:.4}}},{id:"pop",name:"Pop Party",tags:"pop · k-pop · dance-pop",group:"songs",swatch:["#ff4d9d","#7b2cbf","#ffd23f"],patch:{palette:{a:"#ff4d9d",b:"#7b2cbf",c:"#ffd23f",hueSpeed:0,dropHueShift:40},background:{mode:"shapes",speed:.45,scale:.45,detail:.5,brightness:1,react:.8},overlays:Z,spectrum:{style:"center-bars",bars:36,x:0,y:-.55,width:.75,height:.22,gap:.45,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.2,radius:.15,ring:.5,ringGlow:.4,shockRings:.4,wobble:.6,kickScale:.6},particles:{mode:"confetti",count:300,size:.4,speed:.5,kickBoost:.6,colorMode:"palette",dropBurst:!1},text:{...te,font:"Bungee",y:-.84,size:.048,spacing:.05,glow:.3,pulse:.4,anim:"bounce",animAmount:.6,color:"#ffffff",subColor:"#ffd23f"},fx:{...ee,bloom:.45,zoomPunch:.35,shake:.15,flash:.12,shockwave:.15,vignette:.3,saturation:1.15,dynamics:.4}}},{id:"love",name:"Love Song",tags:"love songs · ballads · r&b",group:"songs",swatch:["#ff4d6d","#7a1838","#ffb3c1"],patch:{palette:{a:"#ff4d6d",b:"#7a1838",c:"#ffb3c1",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.3,brightness:1,react:.35},overlays:{...Z,leaks:.3},spectrum:{style:"radial-wave",layers:3,radius:.16,height:.1,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.4,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.08,radius:.16,ring:.3,ringGlow:.5,shockRings:.2,wobble:.2,kickScale:.4},particles:{mode:"hearts",count:50,size:.45,speed:.4,kickBoost:.4,opacity:.8,colorMode:"palette",dropBurst:!1},text:{...te,font:"Pacifico",y:-.68,size:.062,spacing:.02,uppercase:!1,color:"#ffffff",subColor:"#ffb3c1",glow:.35,anim:"wave",animAmount:.25},fx:{...ee,bloom:.5,vignette:.5,dreamy:.2,zoomPunch:.12,dynamics:.3}}},{id:"classical",name:"Classical Gold",tags:"classical · orchestral · film score",group:"songs",swatch:["#e9c46a","#8a6a1f","#fff1c1"],patch:{palette:{a:"#e9c46a",b:"#8a6a1f",c:"#fff1c1",hueSpeed:0,dropHueShift:0},background:{mode:"silk",speed:.2,scale:.45,detail:.6,twist:.35,brightness:.7,react:.4},overlays:Z,spectrum:{style:"linear-wave",layers:3,bars:96,x:0,y:-.78,width:.8,height:.08,thickness:.0015,mirror:!0,colorMode:"palette",opacity:.8,kickScale:.1,echo:0},center:{enabled:!1},particles:{mode:"dust",count:120,size:.3,speed:.15,kickBoost:.2,opacity:.55,colorMode:"palette",dropBurst:!1},text:{...te,font:"Cinzel",y:.62,size:.058,spacing:.22,glow:.4,color:"#fff1c1",subColor:"#e9c46a"},fx:{...ee,bloom:.5,vignette:.6,grain:.05,dynamics:.3,dreamy:.15}}},{id:"sunburst",name:"Island Sunburst",tags:"reggae · afrobeats · latin",group:"songs",swatch:["#ffd23f","#1faa59","#e63946"],patch:{palette:{a:"#ffd23f",b:"#1faa59",c:"#e63946",hueSpeed:0,dropHueShift:0},background:{mode:"sunburst",speed:.3,scale:.5,detail:.35,twist:.15,brightness:.9,react:.5},overlays:Z,spectrum:{style:"radial-bars",bars:56,radius:.16,height:.12,gap:.35,colorMode:"palette",kickScale:.5,peaks:!1,echo:.3},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.15,ring:.5,ringGlow:.4,shockRings:.3,wobble:.3,kickScale:.5},particles:{mode:"none"},text:{...te,font:"Bungee",y:-.78,size:.048,spacing:.06,glow:.35,pulse:.35,anim:"bounce",animAmount:.45},fx:{...ee,bloom:.4,zoomPunch:.3,shake:.12,flash:.08,vignette:.55,dynamics:.4}}},{id:"podcast",name:"Podcast",tags:"podcast · cover + voice ribbons",group:"voice",swatch:["#7b61ff","#00d4ff","#ff6ec7"],patch:{palette:{a:"#7b61ff",b:"#00d4ff",c:"#ff6ec7",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.75,react:.2},overlays:Z,spectrum:{style:"ribbons",x:0,y:-.36,width:.7,height:.13,thickness:.003,layers:3,mirror:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!0,shape:"square",x:0,y:.3,radius:.18,ring:0,ringGlow:.2,shockRings:0,wobble:0,kickScale:.05,spin:0},particles:{mode:"none"},text:{...te,font:"Montserrat",y:-.72,size:.042,subSize:.7,spacing:.04,uppercase:!1,glow:.15,pulse:0},fx:{...ee,bloom:.35,zoomPunch:0,vignette:.35,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.9,thickness:.004,color:"#ffffff",glow:.4}}},{id:"voice-memo",name:"Voice Memo",tags:"interview · voice note · audiogram",group:"voice",swatch:["#ff375f","#ff9f0a","#ffffff"],patch:{palette:{a:"#ff375f",b:"#ff9f0a",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.35,detail:.15,react:.2},overlays:Z,spectrum:{style:"waveform",bars:64,x:0,y:-.15,width:.85,height:.3,gap:.45,mirror:!0,colorMode:"mono",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Montserrat",y:.5,size:.048,subSize:.65,spacing:.03,uppercase:!1,glow:.1,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.3,dynamics:0,buildBoost:0,grain:.02},progress:{enabled:!0,y:-.78,thickness:.003,color:"#ff375f",glow:.3}}},{id:"storyteller",name:"Storyteller",tags:"audiobook · spoken word · level rings",group:"voice",swatch:["#f2cc8f","#e07a5f","#81b29a"],patch:{palette:{a:"#f2cc8f",b:"#e07a5f",c:"#81b29a",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.15,scale:.8,detail:.3,brightness:.7,react:.15},overlays:Z,spectrum:{style:"rings",radius:.17,height:.09,thickness:0,gap:.35,layers:4,colorMode:"palette",kickScale:0,echo:0,release:.2},center:{enabled:!0,shape:"circle",x:0,y:.12,radius:.15,ring:0,ringGlow:0,shockRings:0,wobble:0,kickScale:0,spin:0},particles:{mode:"none"},text:{...te,font:"Playfair Display",y:-.66,size:.052,spacing:.02,uppercase:!1,glow:.2,pulse:0},fx:{...ee,bloom:.3,zoomPunch:0,vignette:.45,dynamics:0,buildBoost:0,grain:.04},progress:{enabled:!0,y:-.9,thickness:.003,color:"#f2cc8f",glow:.3}}},{id:"bass-circle",name:"Bass Circle",tags:"popular · circle on cover art",group:"popular",swatch:["#ffffff","#40c4ff","#ff4081"],patch:{palette:{a:"#ffffff",b:"#40c4ff",c:"#ff4081",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.35,imageDim:.45,imageKickZoom:.6,imageDrift:.3,brightness:.9,react:.6},overlays:Z,spectrum:{style:"radial-wave",layers:5,radius:.16,height:.12,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.8,echo:0},center:{enabled:!0,shape:"circle",x:0,y:0,radius:.16,ring:.35,ringGlow:.4,shockRings:.25,wobble:.1,kickScale:.7},particles:{mode:"dust",count:220,size:.35,speed:.4,kickBoost:.9,opacity:.7,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.74,size:.06,spacing:.08,pulse:.3},fx:{...ee,bloom:.5,shake:.55,zoomPunch:.35,chromatic:.12,flash:.08,zoomBlur:.15,vignette:.5,grain:.05,dynamics:.5}}},{id:"label-bars",name:"Label Bars",tags:"popular · smooth white bars",group:"popular",swatch:["#ffffff","#90a4ae","#ffffff"],patch:{palette:{a:"#ffffff",b:"#cfd8dc",c:"#ffffff",hueSpeed:0,dropHueShift:0},background:{mode:"image",imageBlur:.5,imageDim:.55,imageKickZoom:.25,imageDrift:.25,brightness:.85,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:63,x:0,y:-.05,width:.8,height:.3,thickness:.002,gap:.3,mirror:!1,peaks:!1,smooth:.75,colorMode:"mono",kickScale:.1,echo:0,release:.2},center:{enabled:!1},particles:{mode:"dust",count:140,size:.3,speed:.3,kickBoost:.4,opacity:.55,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.32,size:.07,spacing:.04},fx:{...ee,bloom:.25,shake:.12}}},{id:"scifi-hud",name:"Sci-Fi HUD",tags:"popular · HUD circle",group:"popular",swatch:["#00e5ff","#1de9b6","#ff9100"],patch:{palette:{a:"#00e5ff",b:"#1de9b6",c:"#ff9100",hueSpeed:0,dropHueShift:0},background:{mode:"hex",speed:.3,scale:.5,detail:.3,brightness:.35,react:.4},overlays:Z,spectrum:{style:"hud",bars:96,radius:.15,height:.13,thickness:.003,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!0,shape:"circle",x:0,y:.02,radius:.12,ring:.2,ringGlow:.3,shockRings:0,wobble:0,kickScale:.3},particles:{mode:"dust",count:120,size:.25,speed:.3,kickBoost:.4,opacity:.5,dropBurst:!1},text:{...te,font:"Orbitron",y:-.8,size:.045,spacing:.22,glow:.45,anim:"flicker",animAmount:.25},fx:{...ee,bloom:.6,chromatic:.12,scanlines:.2,glitch:.06,shake:.1,grain:.05,vignette:.55}}},{id:"liquid-orb",name:"Liquid Orb",tags:"popular · organic blob",group:"popular",swatch:["#b388ff","#ff4081","#18ffff"],patch:{palette:{a:"#b388ff",b:"#ff4081",c:"#18ffff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.7,detail:.3,brightness:.55,react:.3},overlays:Z,spectrum:{style:"blob",radius:.16,height:.1,layers:3,mirror:!0,colorMode:"palette",kickScale:.3,echo:0},center:{enabled:!1,x:0,y:.06},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.78,size:.055,spacing:.1},fx:{...ee,bloom:.5,zoomPunch:.1,vignette:.45}}},{id:"particle-sphere",name:"Particle Sphere",tags:"popular · 3D sphere",group:"popular",swatch:["#00e5ff","#2979ff","#e040fb"],patch:{palette:{a:"#00e5ff",b:"#2979ff",c:"#e040fb",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.5,detail:.2,react:.4},overlays:Z,spectrum:{style:"none",radius:.15},center:{enabled:!1,x:0,y:.05},particles:{mode:"sphere",count:1800,size:.4,speed:.4,kickBoost:.6,opacity:.9,colorMode:"palette",dropBurst:!0},text:{...te,font:"Michroma",y:-.82,size:.04,spacing:.22},fx:{...ee,bloom:.6,trails:0,zoomPunch:.15,vignette:.5}}},{id:"retro-vhs",name:"Retro VHS",tags:"popular · lo-fi tape",group:"popular",swatch:["#ff8a65","#ffd180","#80deea"],patch:{palette:{a:"#ff8a65",b:"#ffd180",c:"#80deea",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.4,brightness:.8,react:.3},overlays:Z,spectrum:{style:"linear-bars",bars:48,x:0,y:-.8,width:.6,height:.14,gap:.4,mirror:!0,peaks:!1,smooth:.4,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!0,shape:"square",x:0,y:.18,radius:.17,ring:0,ringGlow:.15,shockRings:0,wobble:0,kickScale:.15},particles:{mode:"dust",count:80,size:.3,speed:.2,kickBoost:.2,opacity:.4,dropBurst:!1},text:{...te,font:"Teko",y:-.42,size:.06,spacing:.06},fx:{...ee,vhs:.65,bloom:.35,grain:.1,vignette:.6,saturation:.9,contrast:1.05}}},{id:"feedback-trip",name:"Feedback Trip",tags:"popular · psychedelic",group:"popular",swatch:["#ff00aa","#00e5ff","#ffea00"],patch:{palette:{a:"#ff00aa",b:"#00e5ff",c:"#ffea00",hueSpeed:12,dropHueShift:60},background:{mode:"void",brightness:.3,detail:.2,react:.3},overlays:Z,spectrum:{style:"circle-scope",radius:.12,height:.12,thickness:.004,colorMode:"rainbow",kickScale:.5,echo:0},center:{enabled:!1,x:0,y:0},particles:{mode:"none"},text:{...te,font:"Monoton",y:-.8,size:.05,spacing:.1,anim:"wave",animAmount:.4},fx:{...ee,trails:.95,trailZoom:.7,trailSpin:.35,bloom:.55,zoomPunch:.15,saturation:1.25,vignette:.5}}},{id:"clean-bars",name:"Clean Bars",tags:"simple · cover art + bars",group:"simple",swatch:["#4fc3f7","#ffffff","#b388ff"],patch:{palette:{a:"#4fc3f7",b:"#e3f2fd",c:"#b388ff",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.3,scale:.6,detail:.3,brightness:.9,react:.4},overlays:Z,spectrum:{style:"linear-bars",bars:64,x:0,y:-.8,width:.78,height:.19,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!0,shape:"square",x:0,y:.22,radius:.15,ring:.12,ringGlow:.2,shockRings:0,wobble:0,kickScale:.2,spin:0},particles:{mode:"dust",count:90,size:.3,speed:.25,kickBoost:.2,opacity:.45,dropBurst:!1},text:{...te,font:"Bebas Neue",y:-.34,size:.05,spacing:.08},fx:ee}},{id:"audiogram",name:"Audiogram",tags:"simple · centre bars",group:"simple",swatch:["#18ffff","#2979ff","#d500f9"],patch:{palette:{a:"#18ffff",b:"#2979ff",c:"#d500f9",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.25,scale:.7,detail:.2,brightness:.85,react:.35},overlays:Z,spectrum:{style:"center-bars",bars:56,x:0,y:-.12,width:.8,height:.32,gap:.45,mirror:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:.56,size:.07,spacing:.06},fx:ee}},{id:"led",name:"Hi-Fi LED",tags:"simple · LED equalizer",group:"simple",swatch:["#00e676","#ffea00","#ff1744"],patch:{palette:{a:"#00e676",b:"#ffea00",c:"#ff1744",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.45,detail:.2,react:.3},overlays:Z,spectrum:{style:"blocks",bars:28,x:0,y:-.62,width:.74,height:.3,gap:.22,mirror:!1,peaks:!0,colorMode:"palette",kickScale:0,echo:0,release:.12},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.62,size:.045,spacing:.18},fx:{...ee,bloom:.4}}},{id:"dot-matrix",name:"Dot Matrix",tags:"simple · dots",group:"simple",swatch:["#ff6e40","#ff4081","#ffd740"],patch:{palette:{a:"#ff6e40",b:"#ff4081",c:"#ffd740",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.8,detail:.25,brightness:.75,react:.35},overlays:Z,spectrum:{style:"dots",bars:40,x:0,y:-.05,width:.8,height:.42,gap:.3,mirror:!0,peaks:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Anton",y:.72,size:.055,spacing:.08},fx:ee}},{id:"thin-line",name:"Thin Line",tags:"simple · line spectrum",group:"simple",swatch:["#ffffff","#64ffda","#82b1ff"],patch:{palette:{a:"#64ffda",b:"#ffffff",c:"#82b1ff",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.55,detail:.2,react:.3},overlays:Z,spectrum:{style:"line",bars:96,x:0,y:-.4,width:.86,height:.3,thickness:.003,mirror:!1,colorMode:"palette",kickScale:.15,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.5,size:.04,spacing:.2},fx:{...ee,bloom:.45}}},{id:"spectrogram",name:"Spectrogram",tags:"simple · frequencies over time",group:"simple",swatch:["#ff7b00","#5a189a","#ffe66d"],patch:{palette:{a:"#ff7b00",b:"#5a189a",c:"#ffe66d",hueSpeed:0,dropHueShift:0},background:{mode:"void",brightness:.3,detail:.1,react:.2},overlays:Z,spectrum:{style:"spectrogram",bars:96,x:0,y:-.55,width:.9,height:.3,mirror:!1,colorMode:"palette",kickScale:0,echo:0},center:{enabled:!1},particles:{mode:"none"},text:{...te,font:"Michroma",y:.72,size:.04,spacing:.2},fx:{...ee,bloom:.3}}},{id:"arc-bars",name:"Arc",tags:"simple · half-circle bars",group:"simple",swatch:["#80ffdb","#5390d9","#7400b8"],patch:{palette:{a:"#80ffdb",b:"#5390d9",c:"#7400b8",hueSpeed:0,dropHueShift:0},background:{mode:"gradient",speed:.2,scale:.7,detail:.2,brightness:.8,react:.3},overlays:Z,spectrum:{style:"arc",bars:40,radius:.24,height:.16,gap:.35,mirror:!0,peaks:!0,colorMode:"palette",kickScale:.2,echo:0},center:{enabled:!1,x:0,y:-.35},particles:{mode:"none"},text:{...te,font:"Bebas Neue",y:-.26,size:.06,spacing:.06},fx:ee}}];function Jr(e,t){const n=Dc(Go(),t.patch);return n.name=e.name,n.meta={...e.meta},n.sync={...e.sync},n.export={...e.export},n.background.imageId=e.background.imageId,n.center.imageId=e.center.imageId,n.watermark={...e.watermark},n.lyrics={...e.lyrics,cues:e.lyrics.cues},n.text.intro=e.text.intro,n}const ag=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffe2a0","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#f72585","#7209b7","#4cc9f0"],["#00ff9c","#00b8ff","#d600ff"],["#ff7b00","#ff0054","#ffffff"]];function sg(e){const t=a=>a[Math.floor(Math.random()*a.length)],n=Jr(e,t(Bs)),o=t(ag);n.palette.a=o[0],n.palette.b=o[1],n.palette.c=o[2];const r=(a,s=.25)=>Math.min(1,Math.max(0,a+(Math.random()-.5)*s));return n.background.speed=r(n.background.speed),n.background.scale=r(n.background.scale),n.background.detail=r(n.background.detail,.5),n.background.twist=r(n.background.twist,.5),n.fx.shake=r(n.fx.shake,.2),n}function iu(e){const t=/(\d+):(\d+):(\d+)[,.](\d+)/.exec(e);return t?+t[1]*3600+ +t[2]*60+ +t[3]+ +t[4].padEnd(3,"0").slice(0,3)/1e3:NaN}function ig(e){const t=[];for(const n of e.replace(/\r/g,"").split(/\n\s*\n/)){const o=n.split(`
`).filter(f=>f.trim()!==""),r=o.findIndex(f=>f.includes("-->"));if(r<0)continue;const[a,s]=o[r].split("-->"),i=iu(a),l=iu(s),h=o.slice(r+1).join(`
`).replace(/<[^>]+>/g,"").trim();Number.isFinite(i)&&Number.isFinite(l)&&h&&t.push({start:i,end:l,text:h})}return t.sort((n,o)=>n.start-o.start)}function lg(e){const t=[];let n=0;for(const r of e.replace(/\r/g,"").split(`
`)){const a=/^\[offset:\s*([+-]?\d+)\]/i.exec(r);a&&(n=+a[1]/1e3);const s=[...r.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];if(!s.length)continue;const i=r.replace(/\[[^\]]*\]/g,"").replace(/<\d+:\d+(?:\.\d+)?>/g,"").trim();for(const l of s)t.push({t:+l[1]*60+ +l[2],text:i})}t.sort((r,a)=>r.t-a.t);const o=[];for(let r=0;r<t.length;r++){if(!t[r].text)continue;const a=t[r+1]?.t??t[r].t+4,s=Math.max(0,t[r].t-n);o.push({start:s,end:Math.min(a-n,s+8),text:t[r].text})}return o}function cg(e,t){return/\.lrc$/i.test(e)||/^\s*\[\d+:\d+/m.test(t)&&!t.includes("-->")?lg(t):ig(t)}function ug(e,t){for(const n of e){if(t>=n.start&&t<n.end)return n;if(n.start>t)break}return null}class ad{constructor(t,n=!1,o=!0){this.trackHistory=n,this.deep=o,this.state=t}state;listeners=new Set;undoStack=[];redoStack=[];lastCommit=0;pendingBase=null;get=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>this.listeners.delete(t));emit(){this.listeners.forEach(t=>t())}remember(t){if(!this.trackHistory)return;const n=Date.now();(!this.pendingBase||n-this.lastCommit>600)&&(this.undoStack.push(t),this.undoStack.length>100&&this.undoStack.shift(),this.redoStack=[]),this.pendingBase=t,this.lastCommit=n}set(t,n=!0){t!==this.state&&(n&&this.remember(this.state),this.state=t,this.emit())}update(t,n=!0){const o=this.deep?structuredClone(this.state):{...this.state};t(o),this.set(o,n)}undo(){const t=this.undoStack.pop();t&&(this.redoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}redo(){const t=this.redoStack.pop();t&&(this.undoStack.push(this.state),this.state=t,this.pendingBase=null,this.emit())}}const Q=new ad(Go(),!0);function ae(e){return $.useSyncExternalStore(Q.subscribe,()=>e(Q.get()))}function he(e,t){return $.useSyncExternalStore(e.subscribe,()=>t(e.get()))}function Ke(e,t){Q.update(n=>{const o=e.split(".");let r=n;for(let a=0;a<o.length-1;a++)r=r[o[a]];r[o[o.length-1]]=t})}function sd(e,t){let n=e;for(const o of t.split("."))n=n?.[o];return n}const fg=""+new URL("demo-0Jm8UynK.mp3",import.meta.url).href,hg=""+new URL("cc-ambient-2hArA8CS.mp3",import.meta.url).href,dg=""+new URL("cc-funk-Rdrd2L2C.mp3",import.meta.url).href,pg=""+new URL("cc-house-TDC1e8iv.mp3",import.meta.url).href,mg=""+new URL("cc-lofi-61OFH0Xu.mp3",import.meta.url).href,vg=""+new URL("cc-hiphop-JzF2yYx6.mp3",import.meta.url).href,gg=""+new URL("cc-jazz-dWGZ5mMD.mp3",import.meta.url).href,xg=""+new URL("cc-metal-0jXlo057.mp3",import.meta.url).href,yg=""+new URL("cc-piano-3SGrkANl.mp3",import.meta.url).href,wg=""+new URL("cc-rock-LUPOsUeG.mp3",import.meta.url).href,kg=""+new URL("cc-synthwave-4LeXDY0n.mp3",import.meta.url).href,U=new ad({track:null,stage:"idle",progress:0,message:"",env:null,interp:null,playing:!1,exporting:!1,tab:"look",toast:null,live:null},!1,!1),ne=new Vv;let id=null,Kr=null,Cl=[],ur=0;ne.onEnded=()=>U.update(e=>void(e.playing=!1),!1);function lu(){return id}function Fc(){return Cl}function bg(){return Kr}function ce(e,t="info"){U.update(n=>void(n.toast={text:e,kind:t,id:Date.now()}),!1)}function ld(e,t){return Gh(zc(e,ud(t)),t.sync.addedDrops??[],t.sync.removedDrops??[])}function cd(e){return JSON.stringify([ud(e),e.sync.addedDrops,e.sync.removedDrops])}function ud(e){return{...Rs,sensitivity:e.sync.sensitivity,bpmOverride:e.sync.bpmOverride,beatOffsetMs:e.sync.beatOffsetMs}}function Zn(e){return{...fo,kickDecay:e.sync.kickDecay,spectrumRelease:e.spectrum.release,spectrum:{bars:Math.max(8,Math.min(256,Math.round(e.spectrum.bars))),minHz:e.spectrum.minHz,maxHz:e.spectrum.maxHz,gainDb:e.spectrum.gainDb,rangeDb:Math.max(10,e.spectrum.rangeDb),tiltDb:e.spectrum.tiltDb}}}function Sg(e){const t=e.replace(/\.[a-z0-9]{2,5}$/i,"").replace(/_/g," ").replace(/^\s*\d{1,3}\s*[.)\-–]\s*/,"").trim(),n=/^(.+?)\s+[-–—]\s+(.+)$/.exec(t);return n?{artist:n[1].trim(),title:n[2].trim()}:t?{artist:"",title:t}:null}async function ea(e,t,n={}){const o=++ur;Jn(!1),e.size>250*1024*1024&&ce("Very large file: long DJ mixes can run out of browser memory. Tracks under ~20 minutes work best."),ne.pause(),U.update(r=>{r.stage="decoding",r.progress=0,r.message=`Decoding ${t}…`,r.playing=!1},!1);try{const r=await Dv(e);if(o!==ur)return;U.update(i=>{i.stage="analyzing",i.message="Analysing kicks, tempo and drops…"},!1);const a=await _v(r,i=>{o===ur&&U.update(l=>void(l.progress=i),!1)});if(o!==ur)return;id=r,Cl=Array.from({length:r.numberOfChannels},(i,l)=>r.getChannelData(l)),Kr=new As({channels:Cl,sampleRate:r.sampleRate,duration:r.duration});const s=ld(a,Q.get());if(Kr.setAnalysis(a,s),ne.load(r),Tl=cd(Q.get()),U.update(i=>{i.track={name:t,duration:r.duration,sampleRate:r.sampleRate,channels:r.numberOfChannels,isDemo:!!n.isDemo},i.stage="ready",i.progress=1,i.message="",i.env=a,i.interp=s},!1),n.autoMeta){const i=Sg(t);i&&Q.update(l=>{i.artist&&(l.meta.artist=i.artist),l.meta.title=i.title,l.export.rangeStart=null,l.export.rangeEnd=null,l.sync.addedDrops=[],l.sync.removedDrops=[],l.lyrics.cues=[]})}n.persist&&e.size<80*1024*1024&&od("kv","lastAudio",{blob:e,name:t}).catch(()=>{})}catch(r){if(console.error(r),o!==ur)return;U.update(a=>{a.stage="error",a.message=`Could not load "${t}": ${r instanceof Error?r.message:String(r)}`},!1),ce(`Could not decode ${t}. Try MP3, WAV, FLAC, OGG or M4A.`,"error")}}const Pt=(e,t)=>({artist:"Kevin MacLeod",title:e,source:"incompetech.com",sourceUrl:`https://incompetech.com/music/royalty-free/index.html?isrc=${t}`,license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}),ls=[{id:"hardstyle",name:"Canvasbeats demo (150 BPM)",label:"Hardstyle · 150 BPM",url:fg},{id:"lofi",name:"Kevin MacLeod - Study And Relax",label:"Lo-fi",url:mg,tip:"It goes well with the Lo-fi Room look.",credit:Pt("Study And Relax","USUAN1900030")},{id:"house",name:"Kevin MacLeod - Brain Dance",label:"House",url:pg,tip:"Try the Deep House Lounge look.",credit:Pt("Brain Dance","USUAN2300006")},{id:"rock",name:"Kevin MacLeod - Exhilarate",label:"Rock",url:wg,tip:"Try the Rock Stage look.",credit:Pt("Exhilarate","USUAN1300028")},{id:"metal",name:"Kevin MacLeod - Metalmania",label:"Metal",url:xg,tip:"Try the Metal Storm look.",credit:Pt("Metalmania","USUAN1700023")},{id:"funk",name:"Kevin MacLeod - Funky Chunk",label:"Funk",url:dg,tip:"Try the Pop Party look.",credit:Pt("Funky Chunk","USUAN1500054")},{id:"synthwave",name:"Kevin MacLeod - Newer Wave",label:"Synthwave",url:kg,tip:"Try the Synthwave look.",credit:Pt("Newer Wave","USUAN2000024")},{id:"hiphop",name:"Kevin MacLeod - Vicious",label:"Hip-hop",url:vg,tip:"Try the Night City look.",credit:Pt("Vicious","USUAN1600026")},{id:"jazz",name:"Kevin MacLeod - Deuces",label:"Jazz",url:gg,tip:"Try the Jazz Lounge look.",credit:Pt("Deuces","USUAN1700075")},{id:"piano",name:"Kevin MacLeod - Facile",label:"Piano",url:yg,tip:"There is no kick drum, so the visuals follow the notes. Try the Classical Gold look.",credit:Pt("Facile","USUAN1100858")},{id:"ambient",name:"Kevin MacLeod - Orion 300XB",label:"Ambient",url:hg,tip:"Try the Liquid Nebula look.",credit:Pt("Orion 300XB","USUAN1100697")}];function Mg(e){return`"${e.title}" ${e.artist} (${e.source})
Licensed under Creative Commons: By Attribution 4.0 License
${e.licenseUrl}`}async function fd(e){const t=ls.find(r=>r.id===e)??ls[0],o=await(await fetch(t.url)).blob();await ea(o,t.name,{isDemo:!0,autoMeta:!!t.credit}),t.tip&&U.get().track?.name===t.name&&ce(`Loaded “${t.credit?t.credit.title:t.name}”. ${t.tip}`)}async function Cg(){await fd("hardstyle")}let Tl="";Q.subscribe(()=>{const e=U.get();if(!e.env)return;const t=cd(Q.get());if(t===Tl)return;Tl=t;const n=ld(e.env,Q.get());Kr?.setAnalysis(e.env,n),U.update(o=>void(o.interp=n),!1)});async function _c(){U.get().live&&Jn(!1),ne.hasAudio&&(ne.playing?(ne.pause(),U.update(e=>void(e.playing=!1),!1)):(await ne.play(),U.update(e=>void(e.playing=!0),!1)))}function Rn(e){ne.seek(e),Kr?.reset()}const hd="canvasbeats.project.v2";let cu,uu=!1,fu=!1;function Tg(){uu||(uu=!0,Q.subscribe(()=>{window.clearTimeout(cu),cu=window.setTimeout(()=>{try{localStorage.setItem(hd,JSON.stringify(Q.get()))}catch{}},400)}))}async function Eg(){if(fu)return;fu=!0;let e=null;try{const n=localStorage.getItem(hd);n&&(e=rd(JSON.parse(n)))}catch{e=null}e?(await Le.restore([e.background.imageId,e.center.imageId,e.watermark.imageId,e.text.font.startsWith("Custom ")?e.text.font.slice(7):null]),Q.set(e,!1)):Q.set(Jr(Go(),Bs[0]),!1);const t=await nd("kv","lastAudio").catch(()=>{});t?.blob?await ea(t.blob,t.name,{persist:!1}):await Cg()}async function dd(e){const t=cg(e.name,await e.text());if(!t.length){ce(`No timed lines found in ${e.name}.`,"error");return}Ke("lyrics.cues",t),ce(`Loaded ${t.length} lyric lines.`)}function Rg(e){const t=U.get();if(!t.interp)return;const n=t.interp,o=60/n.bpm*4,r=Array.from(n.drops).find(a=>Math.abs(a-e)<o*.5);Q.update(a=>{const s=a.sync.addedDrops??[],i=a.sync.removedDrops??[];if(r!==void 0){const l=s.findIndex(h=>Math.abs(h-r)<o*.5);l>=0?s.splice(l,1):i.push(r)}else{let l=e,h=1/0;for(let p=n.downbeat;p<n.beats.length;p+=4){const m=Math.abs(n.beats[p]-e);m<h&&(h=m,l=n.beats[p])}const f=i.findIndex(p=>Math.abs(p-l)<o*.5);f>=0?i.splice(f,1):s.push(l)}a.sync.addedDrops=s,a.sync.removedDrops=i})}let st=null,Wn=null,El=0,Rl=0;async function Al(e){Jn(!1),ne.playing&&(ne.pause(),U.update(n=>void(n.playing=!1),!1));const t=new Wv(n=>n>6e4?32768:16384);st=t;try{await t.open(e)}catch(n){t.close(),st===t&&(st=null);const o=n?.name;n instanceof Jh?ce('No sound was shared. Choose "Entire screen" and tick "Share system audio", or a tab with "Share tab audio" on.',"error"):o==="NotAllowedError"||o==="AbortError"?ce(e==="mic"?"Microphone access was not allowed.":"Sharing was cancelled.",e==="mic"?"error":"info"):ce(o==="NotFoundError"?"No microphone was found.":o==="NotSupportedError"||o==="TypeError"?e==="mic"?"This browser cannot use the microphone here.":"This browser cannot share its sound. Try Chrome or Edge on a computer, or the microphone.":`Live mode could not start: ${n instanceof Error?n.message:String(n)}`,"error");return}if(st!==t){t.close();return}Wn=new qv(t.sampleRate),El=t.ctx.currentTime,Rl=El,t.onEnded=()=>Jn(),U.update(n=>void(n.live={source:e}),!1),ce(e==="mic"?"Live: reacting to the microphone.":"Live: reacting to the shared sound.")}function Jn(e=!0){const t=!!st;st?.close(),st=null,Wn=null,U.get().live&&U.update(n=>void(n.live=null),!1),t&&e&&ce("Live mode stopped.")}function Ag(e,t){if(!st||!Wn||!U.get().live)return null;st.read();const n=st.ctx.currentTime,o=Math.round((n-Rl)*st.sampleRate);return Rl=n,Wn.compute(st.left,st.right,n-El,e,Zn(t),t.sync.sensitivity,o)}function Bg(){return Wn?{bpm:Wn.tempo,onsets:Wn.pulseSourceInfo.onsets}:null}function jg(){return typeof window<"u"&&"VideoEncoder"in window&&"VideoFrame"in window}const Pg={standard:.1,high:.16,max:.25};function pd(e){const t=e.width*e.height*e.fps*Pg[e.quality];return Math.round(Math.min(12e7,Math.max(4e6,t)))}function zg(e,t,n){const o=n==="mp4"?32e4:256e3;return(pd(e)+o)*t/8}function md(){const e=window.claude;return e&&typeof e.use=="function"?e:null}function vd(){return md()!==null}function Lg(){try{return window.self!==window.top}catch{return!0}}let vi=null;function gd(){const e=md();return e?(vi||(vi=e.use("downloads").catch(()=>null)),vi):Promise.resolve(null)}async function Bl(e,t){if(vd()){const r=await gd();if(!r)return{ok:!1,declined:!1,message:"Saving files is not available in this view. Open the artifact in a browser on a computer to save it."};try{return await r.save({filename:t,data:e}),{ok:!0}}catch(a){const s=a?.code??"unavailable";return s==="declined"?{ok:!1,declined:!0,message:"Save cancelled."}:s==="rate_limited"?{ok:!1,declined:!1,message:"Another save is still waiting for confirmation. Try again in a moment."}:s==="host_unavailable"?{ok:!1,declined:!1,message:"This app cannot save files. Open the artifact in a browser or on a computer to save it."}:s==="too_large"?{ok:!1,declined:!1,message:"The file is too large to save here. Try a shorter range or a lower resolution."}:{ok:!1,declined:!1,message:`The file could not be saved (${s}).`}}}const n=URL.createObjectURL(e),o=document.createElement("a");return o.href=n,o.download=t,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4),{ok:!0}}function xd(e){return(e||"canvasbeats").replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g," ").trim().slice(0,120)||"canvasbeats"}function Ng(e){const t=[e.background.imageId,e.center.imageId,e.watermark.imageId];return e.text.font.startsWith("Custom ")&&t.push(e.text.font.slice(7)),t}async function Dg(e){const t={app:"canvasbeats",format:2,project:e,assets:await Le.embed(Ng(e))};return JSON.stringify(t)}async function Fg(e){const t=JSON.parse(e);return t&&t.app==="canvasbeats"&&t.format===2?(await Le.loadEmbedded(t.assets??[]),rd(t.project)):_g(t)}async function _g(e){const t=Go(),n=e?.text;n?.textInput&&(t.meta.artist=String(n.textInput)),t.meta.title="",typeof n?.fontColor=="string"&&(t.text.color=n.fontColor);const o=e?.background;if(typeof o?.backgroundImage=="string"&&o.backgroundImage.startsWith("data:")){const a=await(await fetch(o.backgroundImage)).blob();t.background.imageId=await Le.add(a,"background"),t.background.mode="image"}typeof o?.backgroundColor=="string"&&/^#[0-9a-f]{6}$/i.test(o.backgroundColor)&&(t.palette.b=o.backgroundColor);const r=e?.simpleBars;return typeof r?.barColor=="string"&&/^#[0-9a-f]{6}$/i.test(r.barColor)&&(t.palette.a=r.barColor),t}const yd=["image","stage","tunnel","warp","lasers","hex","grid","nebula","plasma","kaleido","matrix","sunburst","city","aurora","stars","ocean","clouds","rain","lofi","bokeh","silk","shapes","gradient","void"],Ig=["radial-bars","radial-wave","hud","blob","petals","arc","rings","linear-bars","center-bars","blocks","dots","line","linear-wave","ribbons","waveform","ridges","spectrogram","terrain","oscilloscope","circle-scope","none"],Hg=["none","warp","embers","dust","sparks","orbit","confetti","sphere","snow","rain","bubbles","fireflies","petals","hearts","notes"],Vn={"720p":{w:1280,h:720,label:"720p HD (16:9)"},"1080p":{w:1920,h:1080,label:"1080p Full HD (16:9)"},"1440p":{w:2560,h:1440,label:"1440p QHD (16:9)"},"2160p":{w:3840,h:2160,label:"4K UHD (16:9)"},short:{w:1080,h:1920,label:"Shorts / TikTok / Reels (9:16)"},square:{w:1080,h:1080,label:"Square (1:1)"},portrait:{w:1080,h:1350,label:"Instagram portrait (4:5)"}};function gi(e){let t=(e||"#000000").replace("#","").trim();t.length===3&&(t=t.split("").map(o=>o+o).join(""));const n=parseInt(t.slice(0,6),16);return Number.isNaN(n)?[0,0,0]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function xi([e,t,n]){const o=r=>Math.round(Math.max(0,Math.min(1,r))*255).toString(16).padStart(2,"0");return`#${o(e)}${o(t)}${o(n)}`}function Og([e,t,n],o){if(!o)return[e,t,n];const r=Math.max(e,t,n),a=Math.min(e,t,n),s=r,i=r-a,l=r===0?0:i/r;let h=0;i!==0&&(r===e?h=((t-n)/i+(t<n?6:0))/6:r===t?h=((n-e)/i+2)/6:h=((e-t)/i+4)/6),h=((h+o/360)%1+1)%1;const f=Math.floor(h*6),p=h*6-f,m=s*(1-l),x=s*(1-p*l),y=s*(1-(1-p)*l);switch(f%6){case 0:return[s,y,m];case 1:return[x,s,m];case 2:return[m,s,y];case 3:return[m,x,s];case 4:return[y,m,s];default:return[s,m,x]}}function yi(e,t=0){const n=Math.floor(e),o=e-n,r=s=>{const i=Math.sin((s+t*101.3)*127.1)*43758.5453;return(i-Math.floor(i))*2-1},a=o*o*(3-2*o);return r(n)*(1-a)+r(n+1)*a}function rn(e){const t=Math.sin(e*91.345+47.853)*43758.5453;return t-Math.floor(t)}const hu=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}`;class du{constructor(t,n,o,r="program"){this.gl=t;const a=pu(t,t.VERTEX_SHADER,n,r),s=pu(t,t.FRAGMENT_SHADER,o,r),i=t.createProgram();if(t.attachShader(i,a),t.attachShader(i,s),t.linkProgram(i),t.deleteShader(a),t.deleteShader(s),!t.getProgramParameter(i,t.LINK_STATUS)){const l=t.getProgramInfoLog(i);throw t.deleteProgram(i),new Error(`[${r}] link failed: ${l}`)}this.program=i}program;locations=new Map;textureUnit=0;use(){return this.gl.useProgram(this.program),this.textureUnit=0,this}loc(t){let n=this.locations.get(t);return n===void 0&&(n=this.gl.getUniformLocation(this.program,t),this.locations.set(t,n)),n}f(t,n){const o=this.loc(t);return o&&this.gl.uniform1f(o,n),this}i(t,n){const o=this.loc(t);return o&&this.gl.uniform1i(o,n),this}v2(t,n,o){const r=this.loc(t);return r&&this.gl.uniform2f(r,n,o),this}v3(t,n){const o=this.loc(t);return o&&this.gl.uniform3f(o,n[0],n[1],n[2]),this}v4(t,n,o,r,a){const s=this.loc(t);return s&&this.gl.uniform4f(s,n,o,r,a),this}v4arr(t,n){const o=this.loc(t);return o&&this.gl.uniform4fv(o,n),this}tex(t,n){const o=this.loc(t);if(!o)return this;const r=this.textureUnit++;return this.gl.activeTexture(this.gl.TEXTURE0+r),this.gl.bindTexture(this.gl.TEXTURE_2D,n),this.gl.uniform1i(o,r),this}dispose(){this.gl.deleteProgram(this.program)}}function pu(e,t,n,o){const r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(r)??"",s=n.split(`
`),i=/ERROR: \d+:(\d+)/.exec(a),l=i?parseInt(i[1],10):-1,h=l>0?s.slice(Math.max(0,l-3),l+2).join(`
`):"";throw e.deleteShader(r),new Error(`[${o}] ${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${a}
${h}`)}return r}class an{constructor(t,n,o,r){this.gl=t,this.fmt=n,this.texture=t.createTexture(),this.fbo=t.createFramebuffer(),this.resize(o,r)}texture;fbo;width=0;height=0;resize(t,n){if(t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n)),t===this.width&&n===this.height)return;const o=this.gl;this.width=t,this.height=n,o.bindTexture(o.TEXTURE_2D,this.texture),o.texImage2D(o.TEXTURE_2D,0,this.fmt.internal,t,n,0,this.fmt.format,this.fmt.type,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,this.fbo),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,this.texture,0),o.bindFramebuffer(o.FRAMEBUFFER,null)}bind(){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height)}dispose(){this.gl.deleteTexture(this.texture),this.gl.deleteFramebuffer(this.fbo)}}function Ug(e){return e.getExtension("EXT_color_buffer_float")||e.getExtension("EXT_color_buffer_half_float")?{internal:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internal:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function qg(e){const t=e.createVertexArray();e.bindVertexArray(t);const n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),t}function uo(e,t,n,o=e.LINEAR){const r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.R16F,t,n,0,e.RED,e.FLOAT,new Float32Array(t*n)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),r}const Be=4e3,vr=8,mu=0,vu=1;class $g{data=new Float32Array(Be*vr);count=0;x=new Float32Array(Be);y=new Float32Array(Be);vx=new Float32Array(Be);vy=new Float32Array(Be);life=new Float32Array(Be);maxLife=new Float32Array(Be);size=new Float32Array(Be);seed=new Float32Array(Be);colT=new Float32Array(Be);rot=new Float32Array(Be);spinV=new Float32Array(Be);kind=new Uint8Array(Be);aux=new Float32Array(Be);alive=0;rng=nu(1);mode="none";spawnAcc=0;time=0;sphereRot=0;prefilled=!1;reset(t=1){this.rng=nu(t),this.alive=0,this.spawnAcc=0,this.time=0,this.sphereRot=0,this.prefilled=!1,this.count=0}spawn(t=mu){if(this.alive>=Be)return-1;const n=this.alive++;return this.seed[n]=this.rng(),this.colT[n]=this.rng(),this.life[n]=0,this.kind[n]=t,this.rot[n]=0,this.spinV[n]=0,this.aux[n]=0,n}kill(t){const n=--this.alive;t!==n&&(this.x[t]=this.x[n],this.y[t]=this.y[n],this.vx[t]=this.vx[n],this.vy[t]=this.vy[n],this.life[t]=this.life[n],this.maxLife[t]=this.maxLife[n],this.size[t]=this.size[n],this.seed[t]=this.seed[n],this.colT[t]=this.colT[n],this.rot[t]=this.rot[n],this.spinV[t]=this.spinV[n],this.kind[t]=this.kind[n],this.aux[t]=this.aux[n])}prefill(t){return this.prefilled?0:(this.prefilled=!0,Math.round(t*.45))}modeCount(){let t=0;for(let n=0;n<this.alive;n++)this.kind[n]===mu&&t++;return t}spark(t,n,o,r,a){const s=this.spawn(vu);if(s<0)return;const i=this.rng,l=i()*Math.PI*2;this.x[s]=t+Math.cos(l)*o,this.y[s]=n+Math.sin(l)*o;const h=r*(.35+i()*.9);this.vx[s]=Math.cos(l)*h,this.vy[s]=Math.sin(l)*h,this.size[s]=.0012+i()*.0022,this.maxLife[s]=a*(.6+i()*.8)}confetti(t,n,o,r){const a=this.spawn();if(a<0)return;const s=this.rng;this.x[a]=t,this.y[a]=n,this.vx[a]=o,this.vy[a]=r,this.size[a]=.0065+s()*.006,this.maxLife[a]=5+s()*4,this.rot[a]=s()*Math.PI*2,this.spinV[a]=(s()-.5)*14}sphere(t,n,o,r,a,s,i,l,h,f){this.sphereRot+=a*(.12+.5*o.speed)*(1+h*2.5);const p=this.sphereRot,m=.45+.2*Math.sin(this.time*.17),x=Math.cos(p),y=Math.sin(p),M=Math.cos(m),b=Math.sin(m),g=r.spectrum,u=g.length,d=l*1.6*(1+.1*h),v=Math.PI*(3-Math.sqrt(5)),k=3.2;for(let w=0;w<n;w++){const T=1-2*(w+.5)/n,S=Math.sqrt(Math.max(0,1-T*T)),C=w*v,E=Math.abs(T),P=u?g[Math.min(u-1,Math.floor(E*(u-1)))]:0,j=1+.55*Math.pow(P,1.4)+.03*Math.sin(C*3+this.time*2),F=Math.cos(C)*S*j,V=T*j,K=Math.sin(C)*S*j,G=F*x+K*y,_=-F*y+K*x,B=V*M-_*b,D=V*b+_*M,q=k/(k+D),Y=Math.min(1,Math.max(.08,.5-D*.35)),W=w*8;t[W]=s+G*d*q,t[W+1]=i+B*d*q,t[W+2]=(.0016+.0035*P)*f*q,t[W+3]=o.opacity*Y*(.55+.45*P+.3*h),t[W+4]=1,t[W+5]=0,t[W+6]=0,t[W+7]=E}return n}update(t,n,o,r,a,s,i,l,h){if(n.mode!==this.mode&&(this.reset(),this.mode=n.mode),n.mode==="none"){this.count=0;return}t=Math.min(Math.max(t,0),.1),this.time+=t;const f=this.rng,p=Math.min(Be-400,Math.max(0,Math.round(n.count))),m=.25+1.5*n.speed,x=o.kick*n.kickBoost*h,y=.4+1.6*n.size;if(n.mode==="warp"||n.mode==="dust"||n.mode==="orbit"||n.mode==="snow"||n.mode==="rain"||n.mode==="fireflies"){const u=this.modeCount();let d=Math.min(p-u,Math.ceil(p*t*3)+2);for(;d-- >0;){const v=this.spawn();if(v<0)break;if(n.mode==="warp"){const k=f()*Math.PI*2,w=.01+f()*.12;this.x[v]=s+Math.cos(k)*w,this.y[v]=i+Math.sin(k)*w;const T=.04+f()*.08;this.vx[v]=Math.cos(k)*T,this.vy[v]=Math.sin(k)*T,this.size[v]=.0012+f()*.0025,this.maxLife[v]=1e9}else if(n.mode==="dust"){this.x[v]=(f()*2-1)*r,this.y[v]=(f()*2-1)*a;const k=f()*Math.PI*2,w=.004+f()*.012;this.vx[v]=Math.cos(k)*w,this.vy[v]=Math.sin(k)*w,this.size[v]=.002+Math.pow(f(),3)*.012,this.maxLife[v]=5+f()*8}else if(n.mode==="snow"){const k=f();this.aux[v]=k,this.x[v]=(f()*2-1)*r*1.1,this.y[v]=(f()*2-1)*a*1.1,this.vx[v]=(f()-.5)*.01,this.vy[v]=-(.025+.06*k),this.size[v]=.0016+k*k*.0045+f()*8e-4,this.rot[v]=f()*Math.PI*2,this.spinV[v]=(f()-.5)*.8,this.maxLife[v]=1e9}else if(n.mode==="rain"){const k=f();this.aux[v]=k,this.x[v]=(f()*2-1)*r*1.2,this.y[v]=(f()*2-1)*a*1.1,this.vy[v]=-(.9+.9*k),this.vx[v]=this.vy[v]*.12,this.size[v]=7e-4+9e-4*k,this.maxLife[v]=1e9}else n.mode==="fireflies"?(this.aux[v]=f(),this.x[v]=(f()*2-1)*r,this.y[v]=(f()*2-1)*a,this.size[v]=.0016+f()*.002,this.maxLife[v]=1e9):(this.vx[v]=l*(1.12+Math.pow(f(),1.5)*1.9),this.vy[v]=f()*Math.PI*2,this.spinV[v]=(.25+f()*.6)*(1.25-(this.vx[v]/l-1.12)*.3),this.size[v]=.0012+f()*.0026,this.maxLife[v]=1e9)}}else if(n.mode==="embers")for(this.spawnAcc+=p/4.5*t*(1+x*1.5);this.spawnAcc>=1;){this.spawnAcc-=1;const u=this.spawn();if(u<0)break;this.x[u]=(f()*2-1)*r*1.05,this.y[u]=-a-.02-f()*.05,this.vx[u]=(f()-.5)*.03,this.vy[u]=.05+f()*.12,this.size[u]=.0015+f()*.0035,this.maxLife[u]=3+f()*4}else if(n.mode==="sparks"){this.spawnAcc+=p*.15*t;let u=o.kickHit>0?Math.round(p*.22*o.kickHit*(.4+.6*n.kickBoost)*h):0;for(o.dropHit>0&&(u+=Math.round(p*.6));this.spawnAcc>=1||u>0;){u>0?u--:this.spawnAcc-=1;const d=this.spawn();if(d<0)break;const v=f()*Math.PI*2;this.x[d]=s+Math.cos(v)*l,this.y[d]=i+Math.sin(v)*l;const k=.15+f()*.55;this.vx[d]=Math.cos(v)*k,this.vy[d]=Math.sin(v)*k,this.size[d]=.0012+f()*.002,this.maxLife[d]=.5+f()*.9}}else if(n.mode==="bubbles"){this.spawnAcc+=p/7*t*(1+x);let u=this.prefill(p);for(;this.spawnAcc>=1||u>0;){const d=u>0;d?u--:this.spawnAcc-=1;const v=this.spawn();if(v<0)break;const k=f();this.aux[v]=k,this.x[v]=(f()*2-1)*r,this.y[v]=d?(f()*2-1)*a:-a-.03,this.vx[v]=0,this.vy[v]=.03+.06*k+f()*.02,this.size[v]=.004+k*k*.011,this.maxLife[v]=5+f()*9,d&&(this.life[v]=f()*this.maxLife[v]*.6)}}else if(n.mode==="petals"){this.spawnAcc+=p/9*t;let u=this.prefill(p);for(;this.spawnAcc>=1||u>0;){const d=u>0;d?u--:this.spawnAcc-=1;const v=this.spawn();if(v<0)break;this.x[v]=d?(f()*2-1)*r*1.1:(f()*2.4-1.4)*r,this.y[v]=d?(f()*2-1)*a:a+.04,this.vx[v]=.03+f()*.05,this.vy[v]=-.03-f()*.04,this.size[v]=.005+f()*.005,this.maxLife[v]=16,this.rot[v]=f()*Math.PI*2,this.spinV[v]=(f()-.5)*2.5}}else if(n.mode==="hearts"){this.spawnAcc+=p/8*t*(1+x*.5);let u=this.prefill(p);for(;this.spawnAcc>=1||u>0;){const d=u>0;d?u--:this.spawnAcc-=1;const v=this.spawn();if(v<0)break;this.x[v]=(f()*2-1)*r*.95,this.y[v]=d?(f()*2-1)*a:-a-.03,this.vy[v]=.04+f()*.05,this.size[v]=.006+f()*.008,this.maxLife[v]=8+f()*6,d&&(this.life[v]=f()*this.maxLife[v]*.6)}}else if(n.mode==="notes"){this.spawnAcc+=p*.06*t;let u=o.kickHit>0?Math.round(p*.04*o.kickHit*(.4+.6*n.kickBoost)*h):0;for(;this.spawnAcc>=1||u>0;){u>0?u--:this.spawnAcc-=1;const d=this.spawn();if(d<0)break;const v=f()*Math.PI*2;this.x[d]=s+Math.cos(v)*l*1.05,this.y[d]=i+Math.sin(v)*l*1.05;const k=.05+f()*.08;this.vx[d]=Math.cos(v)*k,this.vy[d]=Math.sin(v)*k+.02,this.size[d]=.008+f()*.007,this.maxLife[d]=2.5+f()*2.5,this.rot[d]=(f()-.5)*.6,this.spinV[d]=(f()-.5)*.8}}else if(n.mode==="confetti"){for(this.spawnAcc+=p*.12*t*Math.pow(Math.max(.1,o.intensity),2);this.spawnAcc>=1;)this.spawnAcc-=1,this.confetti((f()*2-1)*r,a+.03,(f()-.5)*.05,-.04-f()*.08);if(o.dropHit>0){const u=Math.round(p*.9);for(let d=0;d<u;d++){const v=d%2===0?-1:1,k=.9+f()*.7,w=Math.PI/2-v*(.25+f()*.35);this.confetti(v*r*.92,-a-.02,Math.cos(w)*k,Math.sin(w)*k)}}}if(n.dropBurst&&o.dropHit>0&&n.mode!=="sparks"){const u=Math.round(120+p*.25);for(let d=0;d<u;d++)this.spark(s,i,l,1.1,1.2)}const M=this.data,b=this.time;let g=n.mode==="sphere"?this.sphere(M,Math.min(2500,Math.max(100,p)),n,o,t,s,i,l,x,y):0;for(let u=0;u<this.alive;u++){this.life[u]+=t;const d=this.life[u];if(d>this.maxLife[u]){this.kill(u),u--;continue}let v=n.opacity,k=0,w=this.size[u]*y,T=this.vx[u],S=this.vy[u],C=0;const E=this.seed[u];if(this.kind[u]===vu||n.mode==="sparks"){const j=Math.exp(-t*2.8);this.vx[u]*=j,this.vy[u]=this.vy[u]*j-.12*t,this.x[u]+=this.vx[u]*t*m,this.y[u]+=this.vy[u]*t*m;const F=d/this.maxLife[u];v*=1-F*F,k=Math.min(10,Math.hypot(this.vx[u],this.vy[u])*m*14),T=this.vx[u],S=this.vy[u]}else if(n.mode==="warp"){const j=this.x[u]-s,F=this.y[u]-i,V=Math.sqrt(j*j+F*F),K=1+t*(.9+2.5*o.energy)*m;this.vx[u]*=K,this.vy[u]*=K;const G=1+x*3;this.x[u]+=this.vx[u]*t*m*G,this.y[u]+=this.vy[u]*t*m*G;const _=Math.hypot(this.vx[u],this.vy[u]);if(k=Math.min(14,_*m*G*9),w*=1+V*2.5,v*=Math.min(1,Math.max(0,(V-.03)/.15)),T=this.vx[u],S=this.vy[u],Math.abs(this.x[u])>r+.1||Math.abs(this.y[u])>a+.1){this.kill(u),u--;continue}}else if(n.mode==="embers"){this.vx[u]+=Math.sin(b*1.3+E*40)*.05*t;const j=1+x*2;this.x[u]+=this.vx[u]*t*m*j,this.y[u]+=this.vy[u]*t*m*j;const F=d/this.maxLife[u];v*=Math.min(1,d*2)*(1-F)*(.65+.35*Math.sin(b*18+E*90)),k=Math.min(3,this.vy[u]*j*6),T=this.vx[u],S=this.vy[u]}else if(n.mode==="dust"){this.x[u]+=this.vx[u]*t*m*(1+x),this.y[u]+=this.vy[u]*t*m*(1+x);const j=d/this.maxLife[u];v*=Math.min(1,d/1.5)*Math.min(1,(1-j)*3)*(.45+.35*o.energy+.6*x),this.x[u]>r+.05&&(this.x[u]=-r-.05),this.x[u]<-r-.05&&(this.x[u]=r+.05),this.y[u]>a+.05&&(this.y[u]=-a-.05),this.y[u]<-a-.05&&(this.y[u]=a+.05)}else if(n.mode==="orbit"){const j=this.vx[u],F=this.spinV[u]*m*(1+x*3.5+o.energy*.6);this.vy[u]+=F*t;const V=1+.05*Math.sin(b*1.7+E*30)+.06*x,K=this.vy[u];this.x[u]=s+Math.cos(K)*j*V,this.y[u]=i+Math.sin(K)*j*V,T=-Math.sin(K),S=Math.cos(K),k=Math.min(9,F*j*26),v*=Math.min(1,d*1.5)*(.55+.45*Math.sin(b*3+E*50))}else if(n.mode==="snow"){const j=this.aux[u],F=Math.sin(b*(.6+E)+E*40)*(.012+.02*j),V=1+x*.8;this.x[u]+=(this.vx[u]+F)*t*m*V,this.y[u]+=this.vy[u]*t*m*V,this.rot[u]+=this.spinV[u]*t,this.y[u]<-a-.05&&(this.y[u]=a+.05,this.x[u]=(f()*2-1)*r*1.1),this.x[u]>r+.06&&(this.x[u]=-r-.06),this.x[u]<-r-.06&&(this.x[u]=r+.06),v*=(.35+.65*j)*Math.min(1,d*1.5),T=Math.cos(this.rot[u]),S=Math.sin(this.rot[u]),j>.55&&(C=3,w*=2.4)}else if(n.mode==="rain"){const j=this.aux[u];this.x[u]+=this.vx[u]*t*m,this.y[u]+=this.vy[u]*t*m,this.y[u]<-a-.1&&(this.y[u]=a+.1+f()*.1,this.x[u]=(f()*2-1)*r*1.2+.1),this.x[u]<-r-.15&&(this.x[u]+=2*r+.3),v*=.25+.45*j,k=8+10*j,T=this.vx[u],S=this.vy[u]}else if(n.mode==="fireflies"){const j=E*40+b*(.25+.3*E)+Math.sin(b*.7+E*20)*1.5,F=(.012+.02*E)*t*m*(1+x);this.x[u]+=Math.cos(j)*F,this.y[u]+=Math.sin(j)*F+.003*t,this.x[u]>r+.05&&(this.x[u]=-r-.05),this.x[u]<-r-.05&&(this.x[u]=r+.05),this.y[u]>a+.05&&(this.y[u]=-a-.05),this.y[u]<-a-.05&&(this.y[u]=a+.05);const V=Math.pow(.5+.5*Math.sin(b*(.8+1.6*this.aux[u])+E*60),3);v*=Math.min(1,d)*(.15+.85*V)*(.6+.4*o.energy+.6*x),w*=1+.6*V}else if(n.mode==="bubbles"){this.x[u]+=Math.sin(b*1.8+E*30)*.015*t*m,this.y[u]+=this.vy[u]*t*m*(1+x*.8);const j=d/this.maxLife[u];if(v*=Math.min(1,d*2)*(j>.92?(1-j)/.08:1)*(.5+.5*this.aux[u]),w*=1+.08*Math.sin(b*5+E*20)+.15*x,C=2,this.y[u]>a+.05){this.kill(u),u--;continue}}else if(n.mode==="petals"){const j=Math.sin(b*(1.2+E)+E*20);if(this.x[u]+=(this.vx[u]+j*.02)*t*m*(1+x*.5),this.y[u]+=(this.vy[u]+Math.cos(b*1.7+E*11)*.01)*t*m,this.rot[u]+=this.spinV[u]*t,v*=Math.min(1,d*1.5),T=Math.cos(this.rot[u]),S=Math.sin(this.rot[u]),k=.35+.65*Math.abs(Math.cos(b*(1.5+E*2)+E*10)),C=5,this.y[u]<-a-.06||this.x[u]>r+.06){this.kill(u),u--;continue}}else if(n.mode==="hearts"){const j=Math.sin(b*1.3+E*25);this.x[u]+=j*.02*t*m,this.y[u]+=this.vy[u]*t*m;const F=j*.35;T=Math.cos(F),S=Math.sin(F);const V=d/this.maxLife[u];if(v*=Math.min(1,d*1.5)*Math.min(1,(1-V)*4),w*=1+.3*x+.06*Math.sin(b*6+E*9),C=4,this.y[u]>a+.06){this.kill(u),u--;continue}}else if(n.mode==="notes"){const j=Math.exp(-t*.6);this.vx[u]*=j,this.vy[u]=this.vy[u]*j+.01*t,this.x[u]+=this.vx[u]*t*m,this.y[u]+=this.vy[u]*t*m,this.rot[u]+=this.spinV[u]*t*.5;const F=d/this.maxLife[u];v*=Math.min(1,d*3)*(1-F*F);const V=this.rot[u]+Math.sin(b*2+E*10)*.15;T=Math.cos(V),S=Math.sin(V),w*=1+.2*x,C=6}else if(n.mode==="confetti"){const j=Math.exp(-t*1.6);this.vx[u]=this.vx[u]*j+Math.sin(b*2.2+E*20)*.06*t,this.vy[u]=this.vy[u]*j-.55*t,this.vy[u]<-.16&&(this.vy[u]=-.16+(this.vy[u]+.16)*.8),this.x[u]+=this.vx[u]*t,this.y[u]+=this.vy[u]*t,this.rot[u]+=this.spinV[u]*t;const F=d/this.maxLife[u];if(v*=Math.min(1,(1-F)*4),T=Math.cos(this.rot[u]),S=Math.sin(this.rot[u]),k=Math.abs(Math.cos(b*(3+E*5)+E*20)),C=1,this.y[u]<-a-.1){this.kill(u),u--;continue}}if(g>=Be)continue;const P=g*8;M[P]=this.x[u],M[P+1]=this.y[u],M[P+2]=w,M[P+3]=v,M[P+4]=T,M[P+5]=S,M[P+6]=k,M[P+7]=this.colT[u]+C*10,g++}this.count=g}}const Ht=`#version 300 es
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
`,Wg=`${Ht}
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
}`,Vg=`${Ht}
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
}`,Kg=`${Ht}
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
}`,Gg=`${Ht}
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
}`,Yg=`${Ht}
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
}`,Xg=`${Ht}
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
}`,Qg=`#version 300 es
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
}`,Zg=`#version 300 es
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
}`,Jg=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform float uAmt;
void main() { outColor = texture(uTex, vUv) * uAmt; }`,e1=`${Ht}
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
}`,t1=`#version 300 es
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
}`,n1=`#version 300 es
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
}`,o1=`#version 300 es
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
}`,r1=`${Ht}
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
}`,wd=`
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
`,kd=`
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
`,a1={image:`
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
}`,lofi:`
// A cozy lo-fi room at night, drawn on a 16:9 stage that covers the frame.
float lfRBox(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}
float lfSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
}
float lfEll(vec2 p, vec2 r) {
    return (length(p / r) - 1.0) * min(r.x, r.y);
}
float lfWire(float x) {
    float u = x / 0.9;
    return 0.43 - 0.06 * (1.0 - u * u);
}

// The night outside: sky, moon, two rows of buildings, rain on the glass.
vec3 lfOutside(vec2 lq, vec2 wh, float t, float aa) {
    vec3 sky = mix(uColA * 0.2 + vec3(0.05, 0.03, 0.08), uColB * 0.22 + vec3(0.01, 0.01, 0.035), smoothstep(-wh.y, wh.y, lq.y));
    vec2 sg = floor(lq * 150.0);
    sky += vec3(pow(hash21(sg), 70.0)) * 0.7 * smoothstep(-0.02, wh.y, lq.y);
    vec2 mp = lq - vec2(wh.x * 0.42, wh.y * 0.52);
    float md = length(mp);
    sky = mix(sky, vec3(1.0, 0.95, 0.86), smoothstep(0.04 + aa, 0.04 - aa, md));
    sky += vec3(1.0, 0.88, 0.72) * exp(-md * 13.0) * 0.2 * (1.0 + 0.4 * uBass * uBgReact);
    for (int L = 0; L < 2; L++) {
        float fl = float(L);
        float dens = 13.0 + fl * 8.0;
        float x = lq.x * dens + fl * 7.3;
        float id = floor(x);
        float top = -wh.y + (0.1 + 0.2 * hash11(id * 1.7 + fl * 3.0)) * (1.0 - fl * 0.3) + fl * 0.015;
        float inX = smoothstep(0.06, 0.1, fract(x)) * smoothstep(0.94, 0.9, fract(x));
        float b = inX * smoothstep(top + aa, top - aa, lq.y);
        vec2 wg = vec2(fract(x) * 4.0, (lq.y + wh.y) * dens * 2.4);
        vec2 wid = floor(wg) + vec2(id * 5.0, fl * 50.0);
        float win = step(0.3, fract(wg.x)) * step(fract(wg.x), 0.7) * step(0.35, fract(wg.y)) * step(fract(wg.y), 0.75) * step(lq.y, top - 0.01);
        float lit = step(0.7, hash21(wid + floor(t * 0.08 + hash21(wid) * 5.0)));
        vec3 bc = uColB * (0.1 + 0.08 * fl) + vec3(0.01);
        sky = mix(sky, bc + vec3(1.0, 0.75, 0.42) * win * lit * 0.55, b);
    }
    // rain streaks, heavier when the music is louder
    float rainAmt = uBgDetail * (0.55 + 0.7 * uEnergy * uBgReact);
    vec2 rq = rot(0.12) * lq;
    float cx = floor(rq.x * 70.0);
    float hr = hash11(cx * 3.7);
    float y = fract(rq.y * 2.2 + t * (1.1 + hr) + hr * 9.0);
    float streak = smoothstep(0.35, 0.0, abs(fract(rq.x * 70.0) - 0.5)) * smoothstep(0.0, 0.04, y) * smoothstep(0.28, 0.04, y) * step(0.5, hr);
    sky += vec3(0.6, 0.7, 0.95) * streak * 0.3 * rainAmt;
    // a soft reflection on the glass
    sky += vec3(0.07, 0.06, 0.09) * smoothstep(0.035, 0.0, abs(lq.x + lq.y * 0.6 - 0.06));
    return sky;
}

vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float S = max(hs.x / 0.8889, hs.y / 0.5) * (1.0 + 0.3 * uBgScale);
    vec2 q = p / S;
    float aa = px() / S * 1.5;
    float t = uTime * (0.4 + 1.2 * uBgSpeed);
    float react = uBgReact;
    float deskY = -0.19;
    vec2 bulb = vec2(0.375, 0.068);
    float lampGlow = 0.85 + 0.35 * uBass * react;

    // ---- wall: faint striped wallpaper, warm light around the lamp
    vec3 col = mix(uColB * 0.42 + vec3(0.03, 0.02, 0.03), uColB * 0.24 + vec3(0.01), smoothstep(-0.2, 0.5, q.y));
    col *= 1.0 - 0.05 * (0.5 + 0.5 * sin(q.x * 140.0));
    vec2 lw = q - bulb;
    col += uColC * 0.3 * exp(-dot(lw, lw) * 8.0) * lampGlow;

    // ---- fairy lights across the top: they twinkle, and flash on the beats
    col = mix(col, vec3(0.015), smoothstep(0.0022 + aa, 0.0022 - aa, abs(q.y - lfWire(q.x))) * 0.85);
    float i0 = floor(q.x / 0.075 + 0.5);
    for (int k = -1; k <= 1; k++) {
        float i = i0 + float(k);
        float bx = i * 0.075;
        vec2 bp = vec2(bx, lfWire(bx) - 0.016);
        float d = length((q - bp) * vec2(1.0, 0.8));
        float beat = mod(i, 2.0) < 0.5 ? uBeatPulse : uKick;
        float on = (0.5 + 0.5 * sin(t * 1.3 + i * 1.7)) * (0.55 + 0.7 * beat * react);
        vec3 bc = pal(i * 0.37);
        col = mix(col, bc * (0.55 + on), smoothstep(0.009 + aa, 0.009 - aa, d));
        col += bc * exp(-d * 60.0) * 0.4 * on;
    }

    // ---- window with its frame and sill
    vec2 W = vec2(-0.27, 0.1);
    vec2 wh = vec2(0.255, 0.245);
    vec2 lq = q - W;
    float dGlass = lfRBox(lq, wh, 0.006);
    float dOuter = lfRBox(lq, wh + 0.022, 0.012);
    if (dGlass < 0.01) col = mix(col, lfOutside(lq, wh, t, aa), smoothstep(aa, -aa, dGlass));
    vec3 wood = vec3(0.13, 0.075, 0.05) + uColC * 0.04;
    float mull = min(abs(lq.x), abs(lq.y - 0.03)) - 0.0055;
    float frameM = max(smoothstep(aa, -aa, dOuter) - smoothstep(aa, -aa, dGlass), smoothstep(aa, -aa, mull) * smoothstep(aa, -aa, dGlass));
    col = mix(col, wood * (0.75 + 0.45 * smoothstep(-0.3, 0.3, lq.x)), frameM);
    float sill = lfRBox(q - vec2(W.x, W.y - wh.y - 0.034), vec2(wh.x + 0.045, 0.011), 0.003);
    col = mix(col, wood * 1.25 + uColC * 0.04, smoothstep(aa, -aa, sill));

    // ---- desk with wood grain and a pool of lamp light
    if (q.y < deskY) {
        float grain = 0.5 + 0.5 * sin(q.x * 26.0 + fbm3(q * vec2(2.0, 30.0)) * 6.0);
        vec3 dk = (vec3(0.2, 0.115, 0.07) + uColC * 0.02) * (0.86 + 0.14 * grain);
        dk *= 0.55 + 0.45 * smoothstep(-0.5, deskY, q.y);
        vec2 pool = (q - vec2(0.27, -0.25)) * vec2(1.0, 2.4);
        dk += uColC * 0.32 * exp(-dot(pool, pool) * 16.0) * lampGlow;
        col = dk;
    }
    col += vec3(0.3, 0.2, 0.13) * smoothstep(0.0035, 0.0, abs(q.y - deskY)) * 0.45;

    // ---- stereo: speakers pump on the kicks, a 5-band equaliser in the middle
    {
        vec2 sq = q - vec2(-0.6, deskY + 0.058);
        float m = smoothstep(aa, -aa, lfRBox(sq, vec2(0.12, 0.058), 0.012));
        col = mix(col, mix(vec3(0.07, 0.06, 0.08), uColA * 0.22, 0.25), m);
        col = mix(col, vec3(0.1), smoothstep(0.0025 + aa, 0.0025 - aa, lfSeg(q, vec2(-0.54, deskY + 0.11), vec2(-0.49, deskY + 0.19))));
        for (int s = 0; s < 2; s++) {
            vec2 sp = sq - vec2(s == 0 ? -0.077 : 0.077, -0.004);
            float r = 0.037 * (1.0 + 0.09 * uKick * react);
            float d = length(sp);
            col = mix(col, vec3(0.025), smoothstep(r + aa, r - aa, d) * m);
            col = mix(col, vec3(0.13), smoothstep(0.003 + aa, 0.003 - aa, abs(d - r * 0.62)) * m);
            col = mix(col, vec3(0.22), smoothstep(r * 0.22 + aa, r * 0.22 - aa, d) * m);
        }
        vec2 eq = sq + vec2(0.028, 0.034);
        if (eq.x > 0.0 && eq.x < 0.056 && eq.y > 0.0 && eq.y < 0.068) {
            float bi = floor(eq.x / 0.0112);
            float lv = bi < 0.5 ? uSub : bi < 1.5 ? uBass : bi < 2.5 ? uLowMid : bi < 3.5 ? uMid : uHigh;
            float fx = fract(eq.x / 0.0112);
            float bar = step(0.18, fx) * step(fx, 0.82) * step(eq.y, 0.006 + 0.058 * clamp(lv * react * 1.1, 0.0, 1.0));
            col = mix(vec3(0.02, 0.025, 0.03), pal(bi * 0.2) * 1.1, bar);
        }
    }

    // ---- a stack of books
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 bq = q - vec2(-0.39 + (hash11(fi * 4.1) - 0.5) * 0.02, deskY + 0.012 + fi * 0.024);
        float w = 0.075 - fi * 0.009;
        col = mix(col, mix(pal(fi * 0.31 + 0.1) * 0.45, vec3(0.08), 0.35), smoothstep(aa, -aa, lfRBox(bq, vec2(w, 0.011), 0.003)));
        col = mix(col, vec3(0.62, 0.57, 0.5), smoothstep(aa, -aa, lfRBox(bq - vec2(w - 0.009, 0.0), vec2(0.007, 0.008), 0.002)));
    }

    // ---- the cat by the window: tail sways with the beat, ears twitch on kicks
    {
        vec2 cq = q - vec2(-0.05, deskY);
        float body = lfEll(cq - vec2(0.0, 0.06), vec2(0.05, 0.062));
        float haunch = lfEll(cq - vec2(0.02, 0.034), vec2(0.046, 0.036));
        float head = length(cq - vec2(-0.012, 0.133)) - 0.034;
        vec2 e1 = rot(0.38 + uKick * react * 0.2) * (cq - vec2(-0.034, 0.15));
        float ear1 = max((abs(e1.x) * 1.3 + e1.y - 0.032) * 0.6, -e1.y - 0.004);
        vec2 e2 = rot(-0.34) * (cq - vec2(0.011, 0.153));
        float ear2 = max((abs(e2.x) * 1.3 + e2.y - 0.032) * 0.6, -e2.y - 0.004);
        float sway = 0.45 * sin(t * 1.2) + 0.3 * sin(uBeat * TAU) * react;
        vec2 t0 = vec2(0.045, 0.01);
        vec2 t1 = t0 + vec2(0.05, 0.008);
        vec2 t2 = t1 + rot(sway * 0.6) * vec2(0.022, 0.045);
        vec2 t3 = t2 + rot(sway) * vec2(-0.012, 0.04);
        float tail = min(min(lfSeg(cq, t0, t1), lfSeg(cq, t1, t2)), lfSeg(cq, t2, t3)) - 0.0085;
        float d = min(min(min(body, haunch), head), min(min(ear1, ear2), tail));
        float m = smoothstep(aa, -aa, d);
        col = mix(col, vec3(0.022, 0.018, 0.028), m);
        // moonlight rim on the window side
        col += mix(uColA, vec3(0.8, 0.85, 1.0), 0.5) * 0.3 * smoothstep(-0.007, 0.0, d) * m * smoothstep(0.03, -0.04, cq.x);
    }

    // ---- coffee mug with rising steam
    {
        vec2 mq = q - vec2(0.16, deskY + 0.042);
        float handle = max(abs(length(mq - vec2(0.034, 0.004)) - 0.018) - 0.006, 0.034 - mq.x);
        float d = min(lfRBox(mq, vec2(0.032, 0.042), 0.008), handle);
        vec3 mc = mix(uColA, vec3(0.92), 0.4) * 0.55;
        col = mix(col, mc * (0.65 + 0.55 * smoothstep(-0.03, 0.04, mq.x)), smoothstep(aa, -aa, d));
        col = mix(col, vec3(0.11, 0.065, 0.04), smoothstep(aa, -aa, lfEll(mq - vec2(0.0, 0.037), vec2(0.026, 0.0055))));
        vec2 sp = q - vec2(0.16, deskY + 0.085);
        if (sp.y > 0.0 && sp.y < 0.22 && abs(sp.x) < 0.08) {
            float stm = 0.0;
            for (int k = 0; k < 2; k++) {
                float fk = float(k);
                float x0 = (fk - 0.5) * 0.018 + sin(sp.y * 28.0 - t * 2.0 + fk * 2.0) * 0.012 * (0.3 + sp.y * 5.0);
                float w = 0.006 + sp.y * 0.05;
                float g = (sp.x - x0) / w;
                stm += exp(-g * g) * fbm3(vec2(sp.x * 30.0, sp.y * 12.0 - t * 1.4 + fk * 3.0));
            }
            col += vec3(0.95, 0.9, 0.85) * stm * 0.22 * smoothstep(0.0, 0.03, sp.y) * smoothstep(0.22, 0.05, sp.y);
        }
    }

    // ---- an open notebook and a pencil lying on the desk
    {
        vec2 nq = q - vec2(0.02, -0.33);
        nq.x *= 1.0 + nq.y * 1.6;
        float page = lfRBox(nq, vec2(0.13, 0.05), 0.006);
        float m = smoothstep(aa, -aa, page);
        vec3 paper = vec3(0.62, 0.57, 0.5) * (0.5 + 0.5 * exp(-dot(q - vec2(0.27, -0.27), q - vec2(0.27, -0.27)) * 6.0) * lampGlow);
        float lines = smoothstep(0.0012 + aa, 0.0, abs(fract((nq.y + 0.05) / 0.0125) - 0.5) * 0.0125 - 0.0) * step(0.008, abs(nq.x)) * step(abs(nq.y), 0.042);
        col = mix(col, paper * (1.0 - 0.18 * lines), m);
        col = mix(col, paper * 0.6, smoothstep(0.002 + aa, 0.002 - aa, abs(nq.x)) * m);
        vec2 pc = rot(-0.42) * (q - vec2(0.12, -0.36));
        col = mix(col, vec3(0.85, 0.6, 0.15) * (0.6 + 0.3 * lampGlow), smoothstep(aa, -aa, lfRBox(pc, vec2(0.065, 0.0045), 0.002)));
        col = mix(col, vec3(0.85, 0.45, 0.5), smoothstep(aa, -aa, lfRBox(pc - vec2(0.06, 0.0), vec2(0.008, 0.0045), 0.002)));
        col = mix(col, vec3(0.1), smoothstep(aa, -aa, length(pc + vec2(0.068, 0.0)) - 0.003));
    }

    // ---- desk lamp, its light cone and dust floating in it
    {
        vec2 base = vec2(0.5, deskY + 0.008);
        vec2 j1 = vec2(0.535, deskY + 0.17);
        vec2 j2 = vec2(0.43, 0.112);
        float arm = min(lfSeg(q, base + vec2(0.0, 0.008), j1), lfSeg(q, j1, j2)) - 0.0062;
        float head = lfRBox(rot(-0.55) * (q - vec2(0.4, 0.094)), vec2(0.05, 0.025), 0.012);
        float d = min(min(lfEll(q - base, vec2(0.065, 0.013)), arm), head);
        col = mix(col, mix(uColA, vec3(0.12), 0.62) * 0.65, smoothstep(aa, -aa, d));
        col += vec3(1.0, 0.75, 0.45) * smoothstep(0.004, 0.0, abs(length(q - j1) - 0.006)) * 0.3;
        vec2 dv = q - bulb;
        float cone = smoothstep(0.8, 0.97, dot(normalize(dv + 1e-5), normalize(vec2(-0.35, -1.0)))) * exp(-length(dv) * 2.2) * step(deskY, q.y);
        vec2 dg = q * 90.0 + vec2(t * 0.5, t * 0.2);
        vec2 did = floor(dg);
        float dust = step(0.9, hash21(did)) * smoothstep(0.22, 0.0, length(fract(dg) - 0.5 - (hash22(did) - 0.5) * 0.5)) * (0.5 + 0.5 * sin(t * 2.0 + hash21(did + 3.0) * 30.0));
        col += uColC * cone * (0.13 + dust * 0.9 * uBgDetail) * lampGlow;
        float bd = length(q - bulb);
        col += uColC * exp(-bd * 60.0) * 1.1 * lampGlow + vec3(1.0, 0.96, 0.88) * smoothstep(0.011, 0.0, bd) * 0.9;
    }

    // ---- a plant swaying a little
    {
        vec2 pq = q - vec2(0.72, deskY);
        float pot = max(abs(pq.x) - (0.03 + pq.y * 0.18), max(-pq.y, pq.y - 0.065));
        col = mix(col, vec3(0.32, 0.15, 0.09) * (0.7 + 0.5 * smoothstep(0.03, -0.03, pq.x)), smoothstep(aa, -aa, pot));
        vec2 top = vec2(0.0, 0.065);
        for (int i = 0; i < 6; i++) {
            float fi = float(i);
            float a = -0.95 + fi * 0.38 + sin(t * 0.8 + fi * 1.3) * 0.05 + uBass * react * 0.03 * sin(fi * 2.0);
            vec2 dir = vec2(sin(a), cos(a));
            vec2 lq2 = pq - top - dir * (0.05 + 0.012 * mod(fi, 2.0));
            vec2 rq2 = vec2(dot(lq2, vec2(dir.y, -dir.x)), dot(lq2, dir));
            float leaf = lfEll(rq2, vec2(0.016, 0.055 + 0.01 * mod(fi, 3.0)));
            vec3 lc = mix(vec3(0.1, 0.3, 0.16), uColA * 0.3, 0.15) * (0.75 + 0.35 * fract(fi * 0.37));
            col = mix(col, lc, smoothstep(aa, -aa, leaf));
        }
    }

    // ---- soft corners
    vec2 vq = q * vec2(0.85, 1.3);
    col *= 1.0 - 0.32 * smoothstep(0.45, 1.05, length(vq));
    return max(col, 0.0) * uBgBright;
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
}`};function s1(e){return`${Ht}${wd}${kd}${a1[e]}
void main() {
    vec2 p = centered(vUv);
    outColor = vec4(max(background(vUv, p), 0.0), 1.0);
}`}const i1=`${Ht}${wd}${kd}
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
}`,wi=64;function gu(e,t){const n=e.replace("#",""),o=parseInt(n.length===3?n.split("").map(r=>r+r).join(""):n,16);return`rgba(${o>>16&255},${o>>8&255},${o&255},${t})`}class xu{constructor(t){this.gl=t,this.canvas=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(4,4),this.ctx=this.canvas.getContext("2d"),this.texture=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.texture),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}canvas;ctx;texture;key="";size=null;glyphs={a:new Float32Array(wi*4),b:new Float32Array(wi*4),count:0,texW:1,texH:1,lineH:1};render(t,n,o,r,a){const s=o*r,i=JSON.stringify([t,n,Math.round(s),a]);(i!==this.key||!this.size)&&(this.key=i,this.draw(t,n,s));const{w:l,h}=this.size;return{halfW:l/s/2,halfH:h/s/2}}draw(t,n,o){const r=this.ctx,a=Math.max(...t.map(w=>w.size*o),4),s=n.glow*a*.5,i=n.stroke*a*.08,l=Math.ceil(s*2.2+i+a*.15),h=t.map(w=>{const T=Math.max(4,w.size*o),S=`${n.weight} ${T}px "${n.font}", sans-serif`;r.font=S;const C=Array.from(w.text),E=C.map(j=>r.measureText(j).width);let P=0;for(let j=0;j<C.length;j++)P+=E[j]+(j<C.length-1?n.spacing*T:0);return{...w,px:T,font:S,chars:C,widths:E,w:P,h:T*1.15}}),f=a*.25,p=Math.max(...h.map(w=>w.w),1),m=h.reduce((w,T)=>w+T.h,0)+f*Math.max(0,h.length-1),x=Math.min(8192,Math.ceil(p+l*2)),y=Math.min(4096,Math.ceil(m+l*2));this.canvas.width=x,this.canvas.height=y,r.clearRect(0,0,x,y),r.textBaseline="middle";const M=[],b=[];let g=l;for(const w of h){M.push(g),r.font=w.font;let T=n.align==="left"?l:n.align==="right"?x-l-w.w:(x-w.w)/2;const S=[];for(let P=0;P<w.chars.length;P++)S.push(T),T+=w.widths[P]+n.spacing*w.px;b.push(S);const C=g+w.h/2,E=P=>w.chars.forEach((j,F)=>P(j,S[F]));s>.5&&(r.save(),r.shadowColor=gu(w.color,.9),r.shadowBlur=s,r.fillStyle=gu(w.color,.9),E((P,j)=>r.fillText(P,j,C)),r.restore()),i>.2&&(r.lineJoin="round",r.lineWidth=i*2,r.strokeStyle=n.strokeColor,E((P,j)=>r.strokeText(P,j,C))),r.fillStyle=w.color,E((P,j)=>r.fillText(P,j,C)),g+=w.h+f}const u=this.glyphs;let d=0,v=!1;h.forEach((w,T)=>{const S=T===0?0:(M[T-1]+h[T-1].h+M[T])/2,C=T===h.length-1?y:(M[T]+w.h+M[T+1])/2,E=b[T],P=[];w.chars.forEach((j,F)=>{j.trim()&&P.push(F)}),P.forEach((j,F)=>{if(d>=wi){v=!0;return}const V=F===0?0:(E[P[F-1]]+w.widths[P[F-1]]+E[j])/2,K=F===P.length-1?x:(E[j]+w.widths[j]+E[P[F+1]])/2,G=d*4;u.a[G]=V/x,u.a[G+1]=K/x,u.a[G+2]=S/y,u.a[G+3]=C/y,u.b[G]=F,u.b[G+1]=T,u.b[G+2]=P.length,u.b[G+3]=(d*.6180339+T*.37)%1+.001,d++})}),u.count=v?0:d,u.texW=x,u.texH=y,u.lineH=h[0]?.h??1;const k=this.gl;k.bindTexture(k.TEXTURE_2D,this.texture),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,!1),k.texImage2D(k.TEXTURE_2D,0,k.RGBA,k.RGBA,k.UNSIGNED_BYTE,this.canvas),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),this.size={w:x,h:y,res:o}}dispose(){this.gl.deleteTexture(this.texture)}}class l1{title;lyric;constructor(t){this.title=new xu(t),this.lyric=new xu(t)}update(t,n,o,r,a,s=1){const i=(t.uppercase?n.artist.toUpperCase():n.artist).trim(),l=(t.uppercase?n.title.toUpperCase():n.title).trim();if(!t.enabled||!i&&!l)return null;const h=[];i&&h.push({text:i,size:t.size,color:t.color}),l&&h.push({text:l,size:t.size*t.subSize,color:t.subColor});const{halfW:f,halfH:p}=this.title.render(h,{font:t.font,weight:r,spacing:t.spacing,glow:t.glow,stroke:t.stroke,strokeColor:t.strokeColor,align:t.align},o,s,String(a)),m=t.align==="left"?f:t.align==="right"?-f:0;return{texture:this.title.texture,halfW:f,halfH:p,cx:t.x,cy:t.y,shift:m,glyphs:this.title.glyphs}}updateLyric(t,n,o,r,a,s){const i=(n.uppercase?t.toUpperCase():t).split(`
`).map(f=>({text:f.trim(),size:n.size,color:n.color})),{halfW:l,halfH:h}=this.lyric.render(i,{font:o.font,weight:a,spacing:Math.min(o.spacing,.12),glow:n.glow,stroke:.25,strokeColor:"#000000",align:"center"},r,1,String(s));return{texture:this.lyric.texture,halfW:l,halfH:h,cx:0,cy:n.y,shift:0,glyphs:this.lyric.glyphs}}dispose(){this.title.dispose(),this.lyric.dispose()}}const sn=128,c1=40,ki=6,u1={"radial-bars":0,"radial-wave":1,"linear-bars":2,"linear-wave":3,oscilloscope:4,"circle-scope":5,terrain:6,"center-bars":7,blocks:8,dots:9,line:10,hud:11,blob:12,ribbons:13,waveform:14,ridges:15,spectrogram:16,petals:17,arc:18,rings:19},f1=new Set(["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"]),h1=new Set(["terrain","ridges"]),d1={palette:0,reactive:1,rainbow:2,mono:3},p1={none:0,wave:1,bounce:2,jitter:3,flicker:4,explode:5};class js{constructor(t,n={}){this.canvas=t,this.opts=n;const o=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!!n.preserveDrawingBuffer,powerPreference:"high-performance"});if(!o)throw new Error("WebGL2 is not available in this browser.");this.gl=o,"addEventListener"in t&&t.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0}),o.getExtension("EXT_color_buffer_float"),o.getExtension("OES_texture_float_linear");const r=Ug(o);this.vao=qg(o),this.scene=new an(o,r,4,4),this.fxA=new an(o,r,4,4),this.fxB=new an(o,r,4,4),this.bg2=new an(o,r,4,4),this.flareA=new an(o,r,4,4),this.flareB=new an(o,r,4,4);for(let i=0;i<3;i++)this.dof.push(new an(o,r,4,4));for(let i=0;i<ki;i++)this.bloom.push(new an(o,r,4,4));const a=(i,l,h=hu)=>this.progs[i]=new du(o,h,l,i);a("overlay",i1),a("spectrum",Wg),a("center",Vg),a("text",Kg),a("progress",Xg),a("image",Yg),a("crowd",Gg),a("copy",Jg),a("feedback",e1),a("down",t1),a("up",n1),a("final",r1),a("streak",o1),a("particles",Zg,Qg),this.specTex=uo(o,64,sn,o.NEAREST),this.peakTex=uo(o,64,1,o.NEAREST),this.specBars=64,this.waveTex=uo(o,mn,2,o.LINEAR),this.levelTex=uo(o,sn,1,o.NEAREST),this.blackTex=o.createTexture(),o.bindTexture(o.TEXTURE_2D,this.blackTex),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),this.particleVao=o.createVertexArray(),o.bindVertexArray(this.particleVao);const s=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,s),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),this.particleBuf=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.particleBuf),o.bufferData(o.ARRAY_BUFFER,Be*vr*4,o.DYNAMIC_DRAW),o.enableVertexAttribArray(1),o.vertexAttribPointer(1,4,o.FLOAT,!1,vr*4,0),o.vertexAttribDivisor(1,1),o.enableVertexAttribArray(2),o.vertexAttribPointer(2,4,o.FLOAT,!1,vr*4,16),o.vertexAttribDivisor(2,1),o.bindVertexArray(null),this.text=new l1(o)}gl;width=0;height=0;vao;scene;fxA;fxB;bg2;flareA;flareB;dof=[];bloom=[];bgPrograms=new Map;progs={};specTex;peakTex;specBars=0;specRow=0;specAcc=0;waveTex;waveData=new Float32Array(mn*2);levelTex;levelData=new Float32Array(sn);particles=new $g;particleVao;particleBuf;text;images=new Map;blackTex;fbValid=!1;flareOut=null;boltFlash=0;lost=!1;get isLost(){return this.lost||this.gl.isContextLost()}setSize(t,n){if(t=Math.max(16,Math.round(t)),n=Math.max(16,Math.round(n)),t===this.width&&n===this.height)return;this.width=t,this.height=n,this.canvas.width=t,this.canvas.height=n,this.scene.resize(t,n),this.fxA.resize(t,n),this.fxB.resize(t,n),this.bg2.resize(t,n),this.flareA.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.flareB.resize(Math.max(1,Math.floor(t/4)),Math.max(1,Math.floor(n/2))),this.dof.forEach((a,s)=>a.resize(Math.max(1,Math.floor(t/(2<<s))),Math.max(1,Math.floor(n/(2<<s)))));let o=t,r=n;for(const a of this.bloom)o=Math.max(1,Math.floor(o/2)),r=Math.max(1,Math.floor(r/2)),a.resize(o,r);this.fbValid=!1}reset(t=1){this.particles.reset(t),this.fbValid=!1,this.specAcc=0,this.levelData.fill(0)}bgProgram(t){let n=this.bgPrograms.get(t);return n||(n=new du(this.gl,hu,s1(t),`bg-${t}`),this.bgPrograms.set(t,n)),n}warmup(){for(const t of yd)this.bgProgram(t)}imageTexture(t){if(!t)return null;const n=this.gl;let o=this.images.get(t.id);return o&&o.source===t.source||(o||(o={tex:n.createTexture(),source:t.source,w:t.width,h:t.height},this.images.set(t.id,o)),o.source=t.source,o.w=t.width,o.h=t.height,n.bindTexture(n.TEXTURE_2D,o.tex),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t.source),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.MIRRORED_REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.MIRRORED_REPEAT)),o}uploadSpectrum(t,n){const o=this.gl,r=t.spectrum.length;r!==this.specBars&&(o.deleteTexture(this.specTex),o.deleteTexture(this.peakTex),this.specTex=uo(o,r,sn,o.NEAREST),this.peakTex=uo(o,r,1,o.NEAREST),this.specBars=r,this.specRow=0),o.bindTexture(o.TEXTURE_2D,this.peakTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,r,1,o.RED,o.FLOAT,t.peaks),o.bindTexture(o.TEXTURE_2D,this.specTex);let a=0;for(let i=0;i<r;i++)a+=t.spectrum[i];a/=Math.max(1,r);const s=Math.min(1,.45*t.energy+.55*Math.min(1,a*1.7));if(n>0){this.specAcc+=n*c1;let i=0;for(;this.specAcc>=1&&i<sn;)this.specAcc-=1,this.specRow=(this.specRow+1)%sn,o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,i++;this.specAcc=Math.min(this.specAcc,.999)}o.texSubImage2D(o.TEXTURE_2D,0,0,this.specRow,r,1,o.RED,o.FLOAT,t.spectrum),this.levelData[this.specRow]=s,o.bindTexture(o.TEXTURE_2D,this.levelTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,sn,1,o.RED,o.FLOAT,this.levelData),this.waveData.set(t.wave,0),this.waveData.set(t.waveR,mn),o.bindTexture(o.TEXTURE_2D,this.waveTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,mn,2,o.RED,o.FLOAT,this.waveData)}glyphUniforms(t,n,o,r,a,s){const i=p1[o]??0;return t.i("uAnim",i).f("uAnimAmt",r).v4arr("uGlyphA",n.a).v4arr("uGlyphB",n.b).i("uGlyphCount",i>0||a<1?n.count:0).v2("uTexPx",n.texW,n.texH).f("uLineH",n.lineH).f("uReveal",a).f("uDropB",s)}draw(){this.gl.bindVertexArray(this.vao),this.gl.drawArrays(this.gl.TRIANGLES,0,3)}common(t,n,o,r,a,s,i){t.v2("uRes",s,i).f("uTime",n.time).f("uMove",r).f("uSpin",a).f("uKick",n.kick).f("uBass",n.bass).f("uSub",n.sub).f("uLowMid",n.lowMid).f("uMid",n.mid).f("uHigh",n.high).f("uEnergy",n.energy).f("uIntensity",n.intensity).f("uDrop",n.drop).f("uBuild",n.build).f("uBeat",n.beatPhase).f("uBar",n.barPhase).f("uBeatN",n.beatIndex).f("uBeatPulse",n.beatPulse).v3("uColA",o[0]).v3("uColB",o[1]).v3("uColC",o[2]);const l=n.recentKicks;return t.v4("uKickAge",l[0],l[2],l[4],l[6]).v4("uKickStr",l[1],l[3],l[5],l[7]),t}drawBackground(t,n,o,r,a,s,i,l,h,f,p,m){const x=m.background,y=this.bgProgram(t).use();this.common(y,o,r,a,s,i,l).f("uBgSpeed",x.speed).f("uBgScale",x.scale).f("uBgDetail",x.detail).f("uBgTwist",x.twist).f("uBgBright",x.brightness).f("uBgReact",x.react).tex("uImage",n?.tex??this.blackTex).v2("uImageSize",n?.w??1,n?.h??1).f("uHasImage",n?1:0).f("uImgBlur",x.imageBlur).f("uImgDim",x.imageDim).f("uImgZoom",1.03+x.imageDrift*.05*(.5+.5*Math.sin(h*.05))+x.imageKickZoom*(p*.06+o.drop*.04)*f).f("uImgRot",x.imageDrift*.025*Math.sin(h*.043)).f("uImgKaleido",x.imageKaleido).v2("uImgShift",x.imageDrift*.03*Math.sin(h*.031),x.imageDrift*.02*Math.cos(h*.023)),this.draw()}render(t,n,o,r){if(this.isLost)return;const a=this.gl,s=this.width,i=this.height,l=Math.min(s,i),h=.5*s/l,f=.5*i/l,p=o.time,m=Math.max(0,Math.min(o.dt,.1)),x=t,y=x.fx,M=x.palette.hueSpeed*p+x.palette.dropHueShift*n.dropCount,b=x.palette,g=b.dropColors?Math.min(1,Math.max(0,(n.intensity-.42)/.33)):0,u=g*g*(3-2*g),d=[b.a,b.b,b.c].map(gi),v=b.dropColors?[b.da,b.db,b.dc].map(gi):d,k=d.map((H,X)=>Og([H[0]+(v[X][0]-H[0])*u,H[1]+(v[X][1]-H[1])*u,H[2]+(v[X][2]-H[2])*u],M)),w=1-y.dynamics+y.dynamics*Math.min(1,Math.max(.12,n.intensity*1.25)),T=n.build*y.buildBoost,S=x.background,E=(.15+S.speed*2.6)*(.45*p+.9*S.react*n.travel+1.6*S.react*n.kickTravel),P=(.05+S.speed*.25)*p+S.react*.35*n.kickTravel,j=n.kick,F=Math.pow(j,1.5);this.uploadSpectrum(n,m),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE);const V=this.imageTexture(r.background),K=S.dropMode&&S.dropMode!=="same"&&S.dropMode!==S.mode?S.dropMode:null,G=K?n.hot:0;if(G<.999&&(this.scene.bind(),a.disable(a.BLEND),this.drawBackground(S.mode,V,n,k,E,P,s,i,p,w,F,x)),K&&G>.001){const H=G<.999?this.bg2:this.scene;H.bind(),a.disable(a.BLEND),this.drawBackground(K,V,n,k,E,P,s,i,p,w,F,x),H===this.bg2&&(this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,G),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA),this.progs.copy.use().tex("uTex",this.bg2.texture).f("uAmt",1),this.draw(),a.disable(a.BLEND))}this.scene.bind();const _=x.overlays;let B=99,D=0;if((_.lightning??0)>.001){if(n.dropAge<.3)B=n.dropAge,D=Math.round((p-n.dropAge)*10)*.173+1;else if(n.kickAge<.3&&n.recentKicks[1]>.7&&n.intensity>.55){const H=Math.round((p-n.kickAge)*100);rn(H*.0731)<.08+.3*_.lightning&&(B=n.kickAge,D=H*.0173+2)}}const q=_.rays??0,Y=_.leaks??0;if(_.fire>.001||_.lasers>.001||_.smoke>.001||q>.001||Y>.001||B<.3){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const H=this.progs.overlay.use();this.common(H,n,k,E,P,s,i).f("uFireAmt",_.fire).f("uFireH",_.fireHeight).f("uLaserAmt",_.lasers*(.6+.4*w)).f("uSmokeAmt",_.smoke).f("uRaysAmt",q*(.5+.5*w)).v2("uRaysCenter",x.center.x*h,x.center.y*f).f("uBoltAmt",B<.3?_.lightning:0).f("uBoltAge",B).f("uBoltSeed",D).f("uLeakAmt",Y),this.draw()}if(this.boltFlash=B<.3?_.lightning*Math.exp(-B/.06)*(B<.05||rn(Math.floor(B*50)+D)>.3?1:.3):0,_.crowd>.001){a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const H=this.progs.crowd.use();this.common(H,n,k,E,P,s,i).f("uCrowd",Math.min(1,_.crowd)).f("uCrowdH",_.crowdHeight),this.draw()}if(this.fxB.bind(),a.disable(a.BLEND),y.trails>.001&&this.fbValid){const H=Math.pow(.5+.38*y.trails,m*60),X=this.progs.feedback.use();this.common(X,n,k,E,P,s,i).tex("uPrev",this.fxA.texture).f("uDecay",H).f("uFbZoom",1+y.trailZoom*.025*(1+j*1.5)*m*60).f("uFbRot",y.trailSpin*.02*m*60),this.draw()}else a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT);a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const W=x.spectrum,R=x.center.x*h,L=x.center.y*f,I=f1.has(W.style),N=()=>{const H=1+W.kickScale*F*.12,X=this.progs.spectrum.use();this.common(X,n,k,E,P,s,i).tex("uSpec",this.specTex).tex("uPeaks",this.peakTex).f("uSpPeaks",W.peaks?1:0).f("uSpecBars",this.specBars).f("uSpecRow",this.specRow).f("uSpecHist",sn).f("uSpecPhase",this.specAcc).f("uSpEcho",W.echo??0).f("uSpSmooth",W.smooth??0).tex("uWave",this.waveTex).tex("uLevel",this.levelTex).i("uStyle",u1[W.style]??0).v2("uSpCenter",I?R:W.x*h,I?L:W.y*f).f("uSpRadius",W.radius*H).f("uSpHeight",W.height*(1+W.kickScale*j*.25)).f("uSpWidth",W.width).f("uSpThick",W.thickness).f("uSpGap",W.gap).f("uSpLayers",W.layers).f("uSpMirror",W.mirror?1:0).f("uSpRot",W.rotate*Math.PI/180+(I?x.center.spin*.15*p:0)).f("uSpOpacity",W.opacity).i("uSpColor",d1[W.colorMode]??0),this.draw()},re=h1.has(W.style);W.style!=="none"&&!re&&N();const Ee=x.particles;this.particles.update(m,Ee,n,h,f,R,L,(x.center.enabled?x.center.radius:W.radius)*(1+x.center.kickScale*F*.12),w),this.particles.count>0&&(this.progs.particles.use().v2("uRes",s,i).v3("uColA",k[0]).v3("uColB",k[1]).v3("uColC",k[2]).i("uPColor",Ee.colorMode==="white"?1:Ee.colorMode==="fire"?2:0),a.bindBuffer(a.ARRAY_BUFFER,this.particleBuf),a.bufferSubData(a.ARRAY_BUFFER,0,this.particles.data,0,this.particles.count*vr),a.bindVertexArray(this.particleVao),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,this.particles.count)),this.fbValid=!0,this.scene.bind(),a.blendFunc(a.ONE,a.ONE),this.progs.copy.use().tex("uTex",this.fxB.texture).f("uAmt",1),this.draw();const ye=this.fxA;this.fxA=this.fxB,this.fxB=ye;const rt=(y.dreamy??0)*(1-n.hot)*(1-n.build)*.85;if(rt>.001){a.disable(a.BLEND);let H=this.scene;for(const Re of this.dof)Re.bind(),this.progs.down.use().tex("uTex",H.texture).v2("uTexel",1/H.width,1/H.height).f("uPrefilter",0).f("uThreshold",0),this.draw(),H=Re;this.scene.bind(),a.enable(a.BLEND),a.blendColor(0,0,0,rt),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA);const X=this.dof[this.dof.length-1];this.progs.up.use().tex("uTex",X.texture).v2("uTexel",1/X.width,1/X.height).f("uWeight",1),this.draw()}re&&(a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),N()),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);const Se=x.center;let _e=0,Me=0;const ro=(Se.wobble??0)*w;if(ro>.001)for(let H=0;H<2;H++){const X=n.recentKicks[H*2],Re=n.recentKicks[H*2+1];X>1.2||(_e+=ro*Re*Math.exp(-X*6.5)*Math.cos(X*34),Me+=ro*Re*.05*Math.exp(-X*5)*Math.sin(X*23))}if(Se.enabled){const H=this.imageTexture(r.logo),X=this.progs.center.use();this.common(X,n,k,E,P,s,i).tex("uLogo",H?.tex??this.blackTex).f("uHasLogo",H?1:0).v2("uLogoSize",H?.w??1,H?.h??1).v2("uCtr",R,L).f("uCtrR",Se.radius*(1+Se.kickScale*F*.12+n.drop*.05)).f("uRing",Se.ring).f("uRingGlow",Se.ringGlow).f("uCtrSpin",Se.spin*.6*p+Math.sin(p*2.1)*.03*j).f("uShockRings",Se.shockRings*w).f("uShape",Se.shape==="vinyl"?2:Se.shape==="square"?1:0).v2("uJelly",1+_e*.075,1-_e*.06).f("uJellyRot",Me).f("uVinylSpin",-(p*Math.PI*2*.5556+Se.spin*.6*p)+2.6*n.drop*Math.exp(-n.dropAge*2)),this.draw()}const Ie=x.text,Uc=this.opts.fontWeight?this.opts.fontWeight(Ie.font):"700",Yo=Math.max(0,Ie.intro),Ot=this.text.update(Ie,x.meta,l,Uc,this.opts.fontsVersion?this.opts.fontsVersion():0,Yo>0?2:1);if(Ot){const H=n.beatIndex,X=rn(Math.floor(p*9)+H*.37)<.2+Ie.glitch*.6,Re=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;let At=Ie.glitch*(Math.pow(j,3)*.9+Re*.9)*(X?1:.15)*w,Ze=Ot.cx*h+Ot.shift,nn=Ot.cy*f,Jo=1+Ie.pulse*F*.07;const Pn=p-o.rangeStart;if(Yo>0&&Pn>=0&&Pn<Yo+.9){const er=Math.min(1,Math.max(0,(Pn-Yo+.1)/.9)),Fs=er<.5?4*er*er*er:1-Math.pow(-2*er+2,3)/2,Vc=Math.min(1.9,h*1.6/Math.max(.001,Ot.halfW*2));Ze=Ze*Fs,nn=nn*Fs,Jo*=Vc+(1-Vc)*Fs,Pn<.5&&(At=Math.max(At,(.5-Pn)*1.2))}const Zd=Yo>0&&Pn>=0?Math.min(1,Pn/1.1):1,Wc=this.progs.text.use();this.common(Wc,n,k,E,P,s,i).tex("uTextTex",Ot.texture).v2("uTextPos",Ze,nn).v2("uTextHalf",Ot.halfW,Ot.halfH).f("uTextScale",Jo).f("uGlitchT",Math.min(1,At)).f("uGlitchSeed",Math.floor(p*20)).f("uTextAlpha",1),this.glyphUniforms(Wc,Ot.glyphs,Ie.anim??"none",(Ie.animAmount??.5)*(.4+.6*w),Zd,Re),this.draw()}const ta=x.lyrics.cues.length?ug(x.lyrics.cues,p):null;if(ta){const H=this.text.updateLyric(ta.text,x.lyrics,Ie,l,Uc,this.opts.fontsVersion?this.opts.fontsVersion():0),X=p-ta.start,Re=ta.end-p,At=Math.min(1,X/.12,Re/.2),Ze=1+.08*Math.exp(-X/.08)+Ie.pulse*F*.04,nn=this.progs.text.use();this.common(nn,n,k,E,P,s,i).tex("uTextTex",H.texture).v2("uTextPos",0,H.cy*f).v2("uTextHalf",H.halfW,H.halfH).f("uTextScale",Ze).f("uGlitchT",Math.max(0,.5-X*4)+Ie.glitch*Math.pow(j,4)*.4*w).f("uGlitchSeed",Math.floor(p*20)+7).f("uTextAlpha",Math.max(0,At));const Jo=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0;this.glyphUniforms(nn,H.glyphs,Ie.anim??"none",(Ie.animAmount??.5)*.8*(.4+.6*w),Math.min(1,X/.35),Jo),this.draw()}const yt=x.watermark,ao=this.imageTexture(r.watermark??null);if(ao&&yt.opacity>.001){const H=yt.size/2*(1+yt.pulse*F*.08),X=H*(ao.w/Math.max(1,ao.h)),Re=yt.corner==="tl"||yt.corner==="bl"?-1:1,At=yt.corner==="tl"||yt.corner==="tr"?1:-1,Ze=yt.size/2,nn=Ze*(ao.w/Math.max(1,ao.h));this.progs.image.use().v2("uRes",s,i).tex("uImg",ao.tex).v2("uImgPos",Re*(h-yt.margin-nn),At*(f-yt.margin-Ze)).v2("uImgHalf",X,H).f("uImgOpacity",yt.opacity),this.draw()}const Xo=x.progress;if(Xo.enabled){const H=Math.max(.001,o.rangeEnd-o.rangeStart),X=this.progs.progress.use();this.common(X,n,k,E,P,s,i).f("uProgress",Math.max(0,Math.min(1,H>1e5?n.progress:(p-o.rangeStart)/H))).f("uPrY",Xo.y*f).f("uPrThick",Xo.thickness).v3("uPrColor",gi(Xo.color)).f("uPrGlow",Xo.glow),this.draw()}a.disable(a.BLEND);const Nd=this.progs.down;let na=this.scene;for(let H=0;H<ki;H++){const X=this.bloom[H];X.bind(),Nd.use().tex("uTex",na.texture).v2("uTexel",1/na.width,1/na.height).f("uPrefilter",H===0?1:0).f("uThreshold",y.bloomThreshold),this.draw(),na=X}const Dd=y.flare*(.7+.6*j+.4*n.drop);if(y.flare>.001){const H=this.progs.streak;let X=this.bloom[0],Re=this.flareA;const At=[1,3,9,27];for(let Ze=0;Ze<At.length;Ze++)Re.bind(),H.use().tex("uTex",X.texture).v2("uTexel",1/X.width,1/X.height).f("uStep",At[Ze]*(Re.width/480)).f("uGain",Ze===0?1.6:1).f("uKnee",Ze===0?.35:0),this.draw(),X=Re,Re=Re===this.flareA?this.flareB:this.flareA;this.flareOut=X}a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE);const Fd=this.progs.up,_d=.55+y.bloomRadius*.6;for(let H=ki-1;H>0;H--){const X=this.bloom[H];this.bloom[H-1].bind(),Fd.use().tex("uTex",X.texture).v2("uTexel",1/X.width,1/X.height).f("uWeight",_d),this.draw()}a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,s,i);const oa=y.shake*(F*.022+n.drop*.018+T*.012*(.4+.6*n.beatPulse))*w,Ps=p*32,Id=oa*yi(Ps,1),Hd=oa*yi(Ps,2),Od=oa*.8*yi(Ps*.7,3);let zs=1+oa*2.5+y.zoomPunch*(Math.pow(j,2)*.055+n.drop*.05)*w+T*.05,ra=0,Ls=0,Ns=0;const Qo=y.cuts*Math.min(1,Math.max(0,(n.intensity-.5)/.25));if(Qo>.001){const H=n.barIndex;ra=(rn(H*1.31+7)-.5)*.14*Qo,Ls=(rn(H*2.07+3)-.5)*.06*Qo,Ns=(rn(H*.73+11)-.5)*.04*Qo,zs*=1+(.03+rn(H*1.97+5)*.1)*Qo+Math.abs(ra)*1.1}const aa=y.drift??0,qc=aa*(.02*Math.sin(p*.11)+.009*Math.sin(p*.27+1.3)),$c=y.buildBoost*Math.pow(n.build,2.2)*.16*(n.dropCount%2===0?1:-1);ra+=qc+$c,Ls+=aa*.012*Math.sin(p*.09+2.1),Ns+=aa*.008*Math.sin(p*.13+.7),zs*=1+aa*(.02+.015*Math.sin(p*.07+.5))+Math.abs(qc+$c)*1.1;const Zo=n.dropAge<50?n.drop*Math.exp(-n.dropAge*(1/.28-1/1.6)):0,Ud=Math.floor(p*24),qd=Math.round(n.time*1e3-n.kickAge*1e3),$d=n.recentKicks[1]>.6&&rn(qd*.013)<.15+.85*y.glitch,Wd=y.glitch*(($d?Math.exp(-n.kickAge/.09):0)*.8+Zo*1.2+Math.pow(T,3)*.6)*w,Vd=60/Math.max(30,n.bpm),Kd=y.strobe*Math.exp(-(n.beatPhase*Vd)/.035)*(n.section==="drop"||n.section==="main"?1:.25)*w,Gd=y.flash*(Math.pow(j,3)*.2*w+Zo*.75)+Kd*.9+this.boltFlash*.25,Yd=y.fadeIn>0?Math.min(1,Math.max(0,(p-o.rangeStart)/y.fadeIn)):1,Xd=y.fadeOut>0?Math.min(1,Math.max(0,(o.rangeEnd-p)/y.fadeOut)):1,Ds=k[0],Qd=this.progs.final.use();this.common(Qd,n,k,E,P,s,i).tex("uScene",this.scene.texture).tex("uBloom",this.bloom[0].texture).f("uBloomAmt",y.bloom*(.85+.45*j+.3*Zo)).tex("uFlare",(this.flareOut??this.flareA).texture).f("uFlareAmt",y.flare>.001?Dd*2.4:0).f("uZoomBlur",Math.min(.5,(y.zoomBlur??0)*(Math.pow(j,2)*.6+Zo*.45)*w)).v2("uZbCenter",R/(2*h)+.5,L/(2*f)+.5).v3("uFlareTint",[.35+.4*k[0][0],.45+.4*k[0][1],.75+.25*k[0][2]]).f("uCA",y.chromatic*(.15+.85*j+1.5*Zo)*w).f("uGlitch",Math.min(1,Wd)).f("uGlitchSeed",Ud).f("uShock",y.shockwave*w).v2("uShockCenter",R,L).f("uFlash",Gd).v3("uFlashColor",[.75+.25*Ds[0],.75+.25*Ds[1],.75+.25*Ds[2]]).f("uVignette",y.vignette).f("uGrain",y.grain).f("uScan",y.scanlines).f("uVhs",y.vhs??0).f("uPixel",y.pixelate??0).f("uOldFilm",y.oldFilm??0).f("uExposure",y.exposure).f("uContrast",y.contrast).f("uSaturation",y.saturation).f("uFade",Yd*Xd).f("uLetterbox",y.letterbox).v2("uShake",Id+Ls,Hd+Ns).f("uShakeRot",Od+ra).f("uZoom",zs).f("uFrame",o.frame),this.draw(),a.bindVertexArray(null)}dispose(){const t=this.gl;for(const n of Object.values(this.progs))n.dispose();for(const n of this.bgPrograms.values())n.dispose();this.scene.dispose(),this.fxA.dispose(),this.fxB.dispose(),this.bg2.dispose(),this.flareA.dispose(),this.flareB.dispose();for(const n of this.dof)n.dispose();for(const n of this.bloom)n.dispose();for(const n of this.images.values())t.deleteTexture(n.tex);t.deleteTexture(this.specTex),t.deleteTexture(this.peakTex),t.deleteTexture(this.waveTex),t.deleteTexture(this.levelTex),t.deleteTexture(this.blackTex),this.text.dispose(),this.opts.loseContextOnDispose&&t.getExtension("WEBGL_lose_context")?.loseContext()}}const ie={isLive:!1,bpm:0,time:0,kick:0,energy:0,section:"",beatPhase:0,fps:0,scale:1};function m1(e){const t=Vn[e.export.resolution]??Vn["1080p"];return t.w/t.h}function eo(e){return{background:Le.image(e.background.imageId),logo:Le.image(e.center.imageId),watermark:Le.image(e.watermark.imageId)}}class v1{engine=null;canvas=null;raf=0;lastNow=0;frame=0;dirty=!0;scale=1;fpsAcc=0;fpsFrames=0;slowFor=0;fastFor=0;lastT=-1;error=null;paused=!1;forcedSize=null;unsubs=[];attach(t){this.detach(),this.canvas=t;try{this.engine=new js(t,{fontWeight:Uo,fontsVersion:Oo}),this.error=null}catch(o){this.error=o instanceof Error?o.message:String(o),this.engine=null,U.update(r=>void(r.message=this.error??""),!1);return}const n=()=>this.dirty=!0;this.unsubs=[Q.subscribe(n),Le.subscribe(n),Kv(n),U.subscribe(n)],this.lastNow=performance.now(),this.raf=requestAnimationFrame(this.loop)}detach(){cancelAnimationFrame(this.raf),this.unsubs.forEach(t=>t()),this.unsubs=[],this.engine?.dispose(),this.engine=null,this.canvas=null}invalidate(){this.dirty=!0}getCanvas(){return this.canvas}resize(t){const n=this.canvas,o=Vn[t.export.resolution]??Vn["1080p"];let r,a;if(this.forcedSize)r=this.forcedSize.w,a=this.forcedSize.h;else{const s=Math.min(window.devicePixelRatio||1,2),i=Math.max(64,n.clientWidth);r=Math.min(o.w,i*s*this.scale),a=r/(o.w/o.h)}(Math.abs(this.engine.width-r)>2||Math.abs(this.engine.height-a)>2)&&(this.engine.setSize(r,a),this.dirty=!0)}loop=t=>{this.raf=requestAnimationFrame(this.loop);const n=this.engine;if(!n||!this.canvas||this.paused||n.isLost)return;const o=Math.min(.1,(t-this.lastNow)/1e3);this.lastNow=t;const r=Q.get();let a=ne.playing,s,i;const l=Ag(o,r);if(l)this.resize(r),this.dirty=!1,a=!0,s=l.time,i=l,this.lastT=-1,n.render(r,i,{time:s,dt:o,rangeStart:-1e6,rangeEnd:1e6,frame:this.frame++},eo(r));else{const h=bg();if(!h||(this.resize(r),s=a?Math.max(0,ne.visualTime+r.sync.previewOffsetMs/1e3):ne.currentTime,!a&&!this.dirty&&Math.abs(s-this.lastT)<1e-6))return;this.dirty=!1;const f=a?o:0;(Math.abs(s-this.lastT)>.3||s<this.lastT)&&h.reset(),this.lastT=s,i=h.compute(s,f,Zn(r));const p=U.get().track?.duration??0,m=a?0:-1e6,x=a?p||1:1e6;n.render(r,i,{time:s,dt:f,rangeStart:m,rangeEnd:x,frame:this.frame++},eo(r))}ie.isLive=!!l,ie.bpm=l?Bg()?.bpm??0:0,ie.time=s,ie.kick=i.kick,ie.energy=i.energy,ie.section=i.section,ie.beatPhase=i.beatPhase,a&&!this.forcedSize&&(this.fpsAcc+=o,this.fpsFrames++,this.fpsAcc>=1&&(ie.fps=this.fpsFrames/this.fpsAcc,ie.fps<42?(this.slowFor++,this.fastFor=0):ie.fps>57?(this.fastFor++,this.slowFor=0):(this.slowFor=0,this.fastFor=0),this.slowFor>=2&&this.scale>.4?(this.scale=Math.max(.4,this.scale*.8),this.slowFor=0):this.fastFor>=4&&this.scale<1&&(this.scale=Math.min(1,this.scale*1.15),this.fastFor=0),ie.scale=this.scale,this.fpsAcc=0,this.fpsFrames=0))}}const Ve=new v1;function yu(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement.prototype.captureStream=="function"}async function g1(e,t,n){const o=Ve.getCanvas();if(!o)throw new Error("Preview is not ready.");Ve.forcedSize={w:e.width,h:e.height},Ve.invalidate();const r=ne.getRecordStream(),a=o.captureStream(e.fps),s=new MediaStream([...a.getVideoTracks(),...r.getAudioTracks()]),i=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4;codecs=avc1,mp4a.40.2","video/mp4"].find(p=>MediaRecorder.isTypeSupported(p))??"",l=new MediaRecorder(s,{mimeType:i,videoBitsPerSecond:e.bitrate,audioBitsPerSecond:256e3}),h=[];l.ondataavailable=p=>p.data.size&&h.push(p.data);const f=new Promise(p=>l.onstop=()=>p());try{ne.pause(),Rn(e.start),await new Promise(p=>setTimeout(p,150)),l.start(1e3),await ne.play(e.start),U.update(p=>void(p.playing=!0),!1),await new Promise(p=>{const m=setInterval(()=>{const x=ne.currentTime;t(Math.min(1,(x-e.start)/(e.end-e.start))),(n.aborted||x>=e.end-.02||!ne.playing)&&(clearInterval(m),p())},100)}),l.stop(),await f}finally{ne.pause(),U.update(p=>void(p.playing=!1),!1),Ve.forcedSize=null,Ve.invalidate()}if(n.aborted)throw new Error("Export cancelled");return new Blob(h,{type:l.mimeType||i||"video/webm"})}function oo(e){return[ae(n=>sd(n,e)),n=>Ke(e,n)]}function bd(){const e=$.useRef(0);return $.useSyncExternalStore(t=>Le.subscribe(()=>{e.current++,t()}),()=>e.current)}const x1=Go();function ve({title:e,children:t,defaultOpen:n=!0,aside:o}){const[r,a]=$.useState(n);return c.jsxs("section",{className:`sec${r?" open":""}`,children:[c.jsxs("header",{onClick:()=>a(!r),children:[c.jsx("span",{className:"chev","aria-hidden":!0,children:"▸"}),c.jsx("span",{className:"sec-title",children:e}),o&&c.jsx("span",{className:"sec-aside",onClick:s=>s.stopPropagation(),children:o})]}),r&&c.jsx("div",{className:"sec-body",children:t})]})}function A({label:e,path:t,min:n=0,max:o=1,step:r=.01,unit:a="",digits:s,hint:i,display:l=1}){const[h,f]=oo(t),p=sd(x1,t),m=s??(r*l>=1?0:r*l>=.1?1:2),x=typeof h=="number"?h:p,y=`${((x-n)/(o-n)*100).toFixed(1)}%`;return c.jsxs("label",{className:"ctl slider",title:i?`${i} (double-click to reset)`:"Double-click to reset",children:[c.jsx("span",{className:"lbl",children:e}),c.jsx("input",{type:"range",min:n,max:o,step:r,value:x,style:{"--fill":y},onChange:M=>f(parseFloat(M.target.value)),onDoubleClick:()=>f(p)}),c.jsxs("span",{className:"val",children:[(x*l).toFixed(m),a]})]})}function zo({label:e,path:t,hint:n}){const[o,r]=oo(t);return c.jsxs("label",{className:"ctl toggle",title:n,children:[c.jsx("span",{className:"lbl",children:e}),c.jsx("button",{type:"button",className:`switch${o?" on":""}`,role:"switch","aria-checked":!!o,onClick:()=>r(!o),children:c.jsx("i",{})})]})}function qo({label:e,path:t,options:n}){const[o,r]=oo(t),a=n.filter(l=>!l.group),s=Array.from(new Set(n.filter(l=>l.group).map(l=>l.group))),i=l=>c.jsx("option",{value:l.value,children:l.label},l.value);return c.jsxs("label",{className:"ctl select",children:[c.jsx("span",{className:"lbl",children:e}),c.jsxs("select",{value:o,onChange:l=>r(l.target.value),children:[a.map(i),s.map(l=>c.jsx("optgroup",{label:l,children:n.filter(h=>h.group===l).map(i)},l))]})]})}function Mn({label:e,path:t,options:n}){const[o,r]=oo(t);return c.jsxs("div",{className:"ctl seg-row",children:[e&&c.jsx("span",{className:"lbl",children:e}),c.jsx("div",{className:"segmented",children:n.map(a=>c.jsx("button",{type:"button",className:a.value===o?"on":"",onClick:()=>r(a.value),children:a.label},String(a.value)))})]})}function Ct({label:e,path:t}){const[n,o]=oo(t);return c.jsxs("label",{className:"ctl color",children:[c.jsx("span",{className:"lbl",children:e}),c.jsxs("span",{className:"color-wrap",children:[c.jsx("input",{type:"color",value:n,onChange:r=>o(r.target.value)}),c.jsx("code",{children:n})]})]})}function cs({label:e,path:t,placeholder:n}){const[o,r]=oo(t);return c.jsxs("label",{className:"ctl text",children:[c.jsx("span",{className:"lbl",children:e}),c.jsx("input",{type:"text",value:o??"",placeholder:n,onChange:a=>r(a.target.value),spellCheck:!1})]})}function Ic({label:e,path:t,hint:n}){const[o,r]=oo(t);bd();const a=Le.get(o),s=$.useMemo(()=>a?URL.createObjectURL(a.blob):null,[a]);$.useEffect(()=>()=>void(s&&URL.revokeObjectURL(s)),[s]);const i=$.useRef(null),l=async h=>{if(!h)return;const f=await Le.add(h,h.name);r(f)};return c.jsxs("div",{className:"ctl imgslot",title:n,children:[c.jsx("span",{className:"lbl",children:e}),c.jsxs("div",{className:"imgslot-body",children:[c.jsx("button",{type:"button",className:"thumb",style:s?{backgroundImage:`url(${s})`}:void 0,onClick:()=>i.current?.click(),children:!s&&c.jsx("span",{children:"+"})}),c.jsxs("div",{className:"imgslot-actions",children:[c.jsx("button",{type:"button",className:"btn small",onClick:()=>i.current?.click(),children:s?"Replace":"Upload image"}),o&&c.jsx("button",{type:"button",className:"btn small ghost",onClick:()=>r(null),children:"Remove"})]})]}),c.jsx("input",{ref:i,type:"file",accept:"image/*",hidden:!0,onChange:h=>void l(h.target.files?.[0])})]})}function qe({children:e}){return c.jsx("p",{className:"hint",children:e})}function mt(e,t=!1){(!Number.isFinite(e)||e<0)&&(e=0);const n=Math.floor(e/60),o=Math.floor(e%60),r=`${n}:${o.toString().padStart(2,"0")}`;return t?`${r}.${Math.floor(e%1*10)}`:r}function bi(e){return e>=1e9?`${(e/1e9).toFixed(2)} GB`:e>=1e6?`${(e/1e6).toFixed(1)} MB`:e>=1e3?`${(e/1e3).toFixed(0)} KB`:`${e} B`}function y1(e){const t=/^\s*(?:(\d+):)?(\d+(?:\.\d+)?)\s*$/.exec(e);return t?(t[1]?parseInt(t[1],10)*60:0)+parseFloat(t[2]):null}const tn={width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},w1=()=>c.jsx("svg",{...tn,fill:"currentColor",stroke:"none",children:c.jsx("path",{d:"M7 4.5v15l13-7.5z"})}),k1=()=>c.jsxs("svg",{...tn,fill:"currentColor",stroke:"none",children:[c.jsx("rect",{x:"6",y:"4.5",width:"4",height:"15",rx:"1"}),c.jsx("rect",{x:"14",y:"4.5",width:"4",height:"15",rx:"1"})]}),b1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"M9 18V5l12-2v13"}),c.jsx("circle",{cx:"6",cy:"18",r:"3"}),c.jsx("circle",{cx:"18",cy:"16",r:"3"})]}),S1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"M9 14 4 9l5-5"}),c.jsx("path",{d:"M4 9h10.5a5.5 5.5 0 0 1 0 11H11"})]}),M1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"m15 14 5-5-5-5"}),c.jsx("path",{d:"M20 9H9.5a5.5 5.5 0 0 0 0 11H13"})]}),C1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"M12 3v12"}),c.jsx("path",{d:"m7 10 5 5 5-5"}),c.jsx("path",{d:"M5 21h14"})]}),T1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"M12 21V9"}),c.jsx("path",{d:"m7 14 5-5 5 5"}),c.jsx("path",{d:"M5 3h14"})]}),Sd=()=>c.jsxs("svg",{...tn,children:[c.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"2"}),c.jsx("path",{d:"M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"})]}),E1=()=>c.jsxs("svg",{...tn,children:[c.jsx("path",{d:"M11 5 6 9H3v6h3l5 4z"}),c.jsx("path",{d:"M15.5 8.5a5 5 0 0 1 0 7"}),c.jsx("path",{d:"M18.5 5.5a9 9 0 0 1 0 13"})]});function R1(){const e=ae(_=>_.export),t=ae(_=>_.meta),n=he(U,_=>_.track?.duration??0),o=he(U,_=>_.interp),r=he(U,_=>_.stage==="ready"),[a,s]=$.useState(!1),[i,l]=$.useState(null),[h,f]=$.useState(!1),[p,m]=$.useState(null),x=$.useRef(null),y=jg(),M=typeof window.showSaveFilePicker=="function"&&!Lg(),b=Vn[e.resolution]??Vn["1080p"],g=Math.max(0,Math.min(e.rangeStart??0,n)),u=Math.max(g,Math.min(e.rangeEnd??n,n)),d=Math.max(0,u-g),v={width:b.w,height:b.h,fps:e.fps,quality:e.quality},k=pd(v),w=zg(v,d,e.format),T=xd([t.artist,t.title].filter(Boolean).join(" - ")||"canvasbeats"),S=`${T}${e.resolution==="short"?" (short)":""}.${e.format}`,C=async(_,B)=>{const D=await Bl(_,B);l(q=>q&&{...q,saved:q.saved||D.ok,saveMsg:D.ok?`Saved ${B}`:D.message})},E=(_,B)=>Q.update(D=>{D.export.rangeStart=_,D.export.rangeEnd=B}),P=()=>{if(!o||o.drops.length===0){E(Math.max(0,Math.min(n-30,n*.4)),Math.min(n,n*.4+30));return}const _=60/o.bpm*4,B=Math.max(0,o.drops[0]-8*_);E(B,Math.min(n,B+Math.min(59,Math.max(30,8*_+16*_))))},j=async()=>{const _=lu(),B=U.get();if(!_||!B.env||!B.interp)return;const D=Q.get();let q,Y=a;if(!Y&&M&&y&&w>7e8&&(Y=window.confirm(`This video will be about ${bi(w)}. Stream it straight to a file on disk to avoid running out of memory?`)),Y&&M&&y)try{const R=window.showSaveFilePicker;q=await(await R({suggestedName:S,types:[{description:"Video",accept:{[e.format==="mp4"?"video/mp4":"video/webm"]:[`.${e.format}`]}}]})).createWritable()}catch{return}const W=new AbortController;l({progress:null,realtime:null,abort:W,result:null,error:null,blob:null,saved:!1,saveMsg:null}),ne.pause(),U.update(R=>{R.playing=!1,R.exporting=!0},!1),await En(D.text.font),await document.fonts.ready;try{if(y){Ve.paused=!0;const{exportVideo:R}=await bl(()=>import("./exporter-vigHPu39.js").then(I=>I.e),__vite__mapDeps([]),import.meta.url),L=await R(D,{width:b.w,height:b.h,fps:e.fps,format:e.format,quality:e.quality,start:g,end:u,audioFadeOut:e.audioFadeOut,fileName:S,writable:q},{buffer:_,env:B.env,interp:B.interp,images:eo(D),react:Zn(D),fontWeight:Uo,fontsVersion:Oo,previewCanvas:x.current},I=>l(N=>N&&{...N,progress:I}),W.signal);l(I=>I&&{...I,result:L,blob:L.blob,saved:L.savedToDisk,saveMsg:L.savedToDisk?`Saved ${L.fileName}`:null}),L.blob&&await C(L.blob,L.fileName)}else{const R=await g1({width:b.w,height:b.h,fps:e.fps,start:g,end:u,bitrate:k},I=>l(N=>N&&{...N,realtime:I}),W.signal),L=S.replace(/\.(mp4|webm)$/,R.type.includes("mp4")?".mp4":".webm");l(I=>I&&{...I,blob:R,result:{blob:R,fileName:L,savedToDisk:!1,videoCodec:R.type.includes("mp4")?"avc":"vp9",audioCodec:R.type.includes("mp4")?"aac":"opus",bytes:R.size,seconds:d}}),await C(R,L)}}catch(R){const L=R instanceof Error&&R.message==="Export cancelled"?"Export cancelled.":R instanceof Error?R.message:String(R);l(I=>I&&{...I,error:L})}finally{Ve.paused=!1,Ve.invalidate(),U.update(R=>void(R.exporting=!1),!1)}},F=async()=>{const _=lu(),B=U.get();if(!(!_||!B.env||!B.interp)){f(!0),m(null);try{const D=Q.get();await En(D.text.font);const{renderSnapshot:q}=await bl(()=>import("./snapshot-LyU1yui0.js"),__vite__mapDeps([]),import.meta.url),Y=await q(D,{buffer:_,env:B.env,interp:B.interp,images:eo(D),react:Zn(D),fontWeight:Uo,fontsVersion:Oo},ne.currentTime,b.w,b.h),W=`${T} ${mt(ne.currentTime).replace(":","-")}.png`,R=await Bl(Y,W);m(R.ok?`Saved ${W}`:R.message)}catch(D){m(D instanceof Error?D.message:String(D))}finally{f(!1)}}},V=i?.progress,K=V?V.frame/Math.max(1,V.totalFrames)*100:(i?.realtime??0)*100,G=!!i&&!i.result&&!i.error;return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Video",children:[c.jsx(qo,{label:"Resolution",path:"export.resolution",options:Object.entries(Vn).map(([_,B])=>({value:_,label:B.label}))}),c.jsx(Mn,{label:"Frame rate",path:"export.fps",options:[{value:30,label:"30 fps"},{value:60,label:"60 fps"}]}),c.jsx(Mn,{label:"Format",path:"export.format",options:[{value:"mp4",label:"MP4 · H.264"},{value:"webm",label:"WebM · VP9"}]}),c.jsx(Mn,{label:"Quality",path:"export.quality",options:[{value:"standard",label:"Standard"},{value:"high",label:"High"},{value:"max",label:"Max"}]}),c.jsxs(qe,{children:[b.w,"×",b.h," · ",(k/1e6).toFixed(0)," Mbit/s · about ",bi(w)," for ",mt(d),". MP4 at 60 fps is the best choice for YouTube."]})]}),c.jsxs(ve,{title:"Range",children:[c.jsxs("div",{className:"row wrap",children:[c.jsx("button",{className:`btn small${e.rangeStart===null&&e.rangeEnd===null?" on":""}`,onClick:()=>E(null,null),children:"Full track"}),c.jsx("button",{className:"btn small",onClick:P,title:"8 bars of build-up into the first drop",children:"Drop clip"}),c.jsx("button",{className:"btn small",onClick:()=>{P(),Ke("export.resolution","short")},title:"Vertical 9:16 clip of the first drop",children:"Shorts / TikTok"})]}),c.jsx(wu,{label:"Start",value:g,onChange:_=>E(_,e.rangeEnd)}),c.jsx(wu,{label:"End",value:u,onChange:_=>E(e.rangeStart,_)}),c.jsx(A,{label:"Audio fade-out",path:"export.audioFadeOut",min:0,max:8,step:.1,unit:" s"})]}),c.jsxs(ve,{title:"Render",children:[y&&M&&c.jsxs("label",{className:"ctl toggle",children:[c.jsx("span",{className:"lbl",children:"Stream to disk"}),c.jsx("button",{type:"button",className:`switch${a?" on":""}`,onClick:()=>s(!a),children:c.jsx("i",{})})]}),y&&M&&c.jsx(qe,{children:"Recommended for long or 4K videos: frames are written to the file as they are encoded, so memory stays low."}),!y&&c.jsx(qe,{children:yu()?"This browser has no WebCodecs, so the video is recorded in real time. For frame-perfect export use a recent Chrome, Edge, Firefox or Safari.":"Video export is not supported in this browser."}),c.jsxs("button",{className:"btn primary big",disabled:!r||G||d<.5||!y&&!yu(),onClick:()=>void j(),children:[c.jsx(Sd,{})," Render ",e.format.toUpperCase()]})]}),c.jsxs(ve,{title:"Still image",defaultOpen:!1,children:[c.jsxs(qe,{children:["Saves the frame at the playhead as a ",b.w,"×",b.h," PNG, handy for YouTube thumbnails and cover posts."]}),c.jsx("button",{className:"btn",disabled:!r||G||h,onClick:()=>void F(),children:h?"Rendering…":"Save frame as PNG"}),p&&c.jsx("p",{className:"hint",children:p})]}),i&&c.jsx("div",{className:"modal-backdrop",children:c.jsxs("div",{className:"modal",children:[c.jsx("h3",{children:i.result?"Video ready":i.error?"Export stopped":"Rendering video…"}),c.jsx("canvas",{ref:x,width:480,height:Math.round(480*b.h/b.w),className:"export-preview",style:{aspectRatio:`${b.w} / ${b.h}`}}),!i.result&&!i.error&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"bar big",children:c.jsx("i",{style:{width:`${K.toFixed(1)}%`}})}),c.jsx("div",{className:"export-stats",children:V?c.jsxs(c.Fragment,{children:[c.jsx("span",{children:V.stage==="preparing"?"Preparing encoder…":V.stage==="finalizing"?"Finalising file…":`Frame ${V.frame} / ${V.totalFrames}`}),V.stage==="rendering"&&c.jsxs("span",{children:[V.renderFps.toFixed(0)," fps · ",(V.renderFps/e.fps).toFixed(2),"× real time · ",mt(V.etaSeconds)," left"]})]}):c.jsx("span",{children:i.realtime!==null?"Recording in real time, keep this tab visible…":"Starting…"})}),c.jsx("button",{className:"btn ghost",onClick:()=>i.abort.abort(),children:"Cancel"})]}),i.result&&c.jsxs(c.Fragment,{children:[c.jsxs("p",{className:"ok",children:["Rendered ",c.jsx("b",{children:i.result.fileName})," · ",bi(i.result.bytes)," · ",i.result.videoCodec.toUpperCase()," + ",i.result.audioCodec.toUpperCase()," · in ",mt(i.result.seconds)]}),i.saveMsg&&c.jsx("p",{className:i.saved?"ok":"err",children:i.saveMsg}),c.jsxs("div",{className:"row",children:[i.blob&&c.jsx("button",{className:"btn primary",onClick:()=>void C(i.blob,i.result.fileName),children:i.saved?"Save again":"Save video"}),c.jsx("button",{className:"btn ghost",onClick:()=>l(null),children:"Close"})]})]}),i.error&&c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"err",children:i.error}),c.jsx("button",{className:"btn ghost",onClick:()=>l(null),children:"Close"})]})]})})]})}function wu({label:e,value:t,onChange:n}){const[o,r]=$.useState(mt(t,!0));return $.useEffect(()=>r(mt(t,!0)),[t]),c.jsxs("div",{className:"ctl time-input",children:[c.jsx("span",{className:"lbl",children:e}),c.jsx("input",{type:"text",value:o,onChange:a=>r(a.target.value),onBlur:()=>{const a=y1(o);a!==null?n(a):r(mt(t,!0))},onKeyDown:a=>a.key==="Enter"&&a.target.blur()}),c.jsx("button",{className:"btn small ghost",onClick:()=>n(ne.currentTime),title:"Use the playhead position",children:"← playhead"})]})}const jl=4,A1=.8,B1=640;let Dt=null,Ge=null,Co=null,Dn=null,$o=null,Un=null,us=0,Pl=0,j1=0,un=0,fs=0,Md=jl,Rr=!1,To=null,Ar=null;function P1(){To=null,Ar?.(),Ar=null}function Cd(){if(Ge&&!Ge.isLost)return!0;try{return Ge?.dispose(),Dt=document.createElement("canvas"),Dt.className="preset-live",Ge=new js(Dt,{fontWeight:Uo,fontsVersion:Oo}),!0}catch(e){return console.warn("preset preview unavailable",e),Ge=null,Dt=null,!1}}function z1(){const e=U.get(),t=Fc();return!e.env||!e.interp||!e.track||t.length===0?null:((!Co||!Dn||Dn.channels!==t)&&(Co=new As({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration}),Dn=null),(!Dn||Dn.env!==e.env||Dn.interp!==e.interp)&&(Co.setAnalysis(e.env,e.interp),Dn={channels:t,env:e.env,interp:e.interp}),Co)}function L1(){const e=U.get(),t=e.track?.duration??0,n=e.interp&&e.interp.drops.length?e.interp.drops[0]-1:t*.4,o=Math.max(0,Math.min(t-jl,n));return[o,Math.max(o+.5,Math.min(t,o+jl))]}function Td(){if(!$o||!Ge)return;const e=$o.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),n=Math.min(B1,Math.max(64,Math.round(e.width*t))),o=Math.max(36,Math.round(n*e.height/Math.max(1,e.width)));(Ge.width!==n||Ge.height!==o)&&Ge.setSize(n,o)}function zl(e,t){if(!Ge||!Co||!Un)return;const n=Co.compute(e,t,Zn(Un));Ge.render(Un,n,{time:e,dt:t,rangeStart:-1e6,rangeEnd:1e6,frame:j1++},eo(Un))}function Ed(){return Math.max(0,ne.visualTime+Q.get().sync.previewOffsetMs/1e3)}const Rd=e=>{if(us=requestAnimationFrame(Rd),!Ge||!$o||!Un)return;if(Ge.isLost||U.get().exporting){Hc();return}const t=Math.min(.1,Math.max(0,(e-Pl)/1e3));Pl=e,Td(),ne.playing?(Rr=!0,un=Ed()):(Rr&&(Rr=!1,un=fs),un+=t,un>=Md&&(un=fs)),zl(un,t)};function N1(){U.get().exporting||Cd()}function Ll(e,t){if(Hc(),U.get().exporting)return;const n=z1();if(!n){To={el:e,preset:t},Ar=U.subscribe(()=>{const i=U.get();if(!To||i.stage!=="ready"||!i.env||!i.interp)return;const l=To;Ar?.(),Ar=null,setTimeout(()=>{To===l&&l.el.isConnected&&Ll(l.el,l.preset)},0)});return}if(!Cd()||!Dt||!Ge)return;$o=e;const o=Jr(Q.get(),t);o.fx.fadeIn=0,o.fx.fadeOut=0,Un=o,En(o.text.font),e.appendChild(Dt),Td(),[fs,Md]=L1(),Rr=ne.playing;const r=Rr?Ed():fs;Ge.reset(),n.reset();const a=1/30;for(let i=Math.max(0,r-A1);i<r-1e-6;i+=a)zl(i,a);un=r,zl(un,a);const s=Dt;requestAnimationFrame(()=>s.classList.add("on")),Pl=performance.now(),us=requestAnimationFrame(Rd)}function Hc(e){e&&e!==$o&&e!==To?.el||(P1(),cancelAnimationFrame(us),us=0,Dt&&(Dt.classList.remove("on"),Dt.remove()),$o=null,Un=null)}const Nl=new Map,Dl=new Set;let Si="",Mi=!1,Ci=!1,Ad=0;function D1(e){return Nl.get(e)}function F1(){return Ad}function _1(e){return Dl.add(e),()=>Dl.delete(e)}async function I1(e){const t=U.get(),n=Fc();if(!t.env||!t.interp||!t.track||n.length===0)return null;let o=null;try{const r=document.createElement("canvas");o=new js(r,{preserveDrawingBuffer:!0,loseContextOnDispose:!0,fontWeight:Uo,fontsVersion:Oo}),o.setSize(320,180);const a=new As({channels:n,sampleRate:t.env.sampleRate,duration:t.track.duration});a.setAnalysis(t.env,t.interp);const s=t.interp.drops.length?t.interp.drops[0]:Math.min(t.track.duration*.5,20),i=Math.min(t.track.duration,s+.42),l={...e,fx:{...e.fx,fadeIn:0,fadeOut:0}},h=30;let f=0;for(let p=Math.max(0,i-.6);p<=i+1e-6;p+=1/h){const m=a.compute(p,1/h,Zn(l));o.render(l,m,{time:p,dt:1/h,rangeStart:0,rangeEnd:t.track.duration,frame:f++},eo(l))}return r.toDataURL("image/jpeg",.8)}catch(r){return console.warn("look thumbnail failed",r),null}finally{o?.dispose()}}async function Bd(){const e=U.get(),t=Fc();if(!e.env||!e.interp||!e.track||t.length===0)return;if(Mi){Ci=!0;return}const n=Q.get(),o=[e.track.name,e.track.duration,n.meta.artist,n.meta.title,n.background.imageId,n.center.imageId,n.text.font].join("|");if(o===Si)return;Si=o,Mi=!0;let r=null;try{const a=document.createElement("canvas");r=new js(a,{preserveDrawingBuffer:!0,loseContextOnDispose:!0,fontWeight:Uo,fontsVersion:Oo}),r.setSize(320,180);const s=new As({channels:t,sampleRate:e.env.sampleRate,duration:e.track.duration});s.setAnalysis(e.env,e.interp);const i=e.interp.drops.length?e.interp.drops[0]:Math.min(e.track.duration*.5,20),l=Math.min(e.track.duration,i+.42),h=30;let f=0;for(const p of Bs){if(Si!==o)break;const m=Jr(Q.get(),p);m.fx.fadeIn=0,m.fx.fadeOut=0,r.reset(),s.reset();for(let y=Math.max(0,l-.6);y<=l+1e-6;y+=1/h){const M=s.compute(y,1/h,Zn(m));r.render(m,M,{time:y,dt:1/h,rangeStart:0,rangeEnd:e.track.duration,frame:f++},eo(m))}const x=await new Promise(y=>a.toBlob(y,"image/jpeg",.85));if(x){const y=Nl.get(p.id);y&&URL.revokeObjectURL(y),Nl.set(p.id,URL.createObjectURL(x)),Ad++,Dl.forEach(M=>M())}await new Promise(y=>setTimeout(y,0))}}catch(a){console.warn("preset thumbnails failed",a)}finally{r?.dispose(),Mi=!1,Ci&&(Ci=!1,setTimeout(()=>void Bd(),50))}}function Ti(e,t,n){const o=Math.max(e,t,n),r=Math.min(e,t,n),a=o-r;let s=0;return a>1e-6&&(o===e?s=((t-n)/a+6)%6:o===t?s=(n-e)/a+2:s=(e-t)/a+4,s/=6),[s,o>0?a/o:0,o]}function Ei(e,t,n){const o=Math.floor(e*6),r=e*6-o,a=n*(1-t),s=n*(1-r*t),i=n*(1-(1-r)*t);switch((o%6+6)%6){case 0:return[n,i,a];case 1:return[s,n,a];case 2:return[a,n,i];case 3:return[a,s,n];case 4:return[i,a,n];default:return[n,a,s]}}const Wt=24;function H1(e,t){const n=Math.abs(e-t)%Wt;return Math.min(n,Wt-n)}function O1(e){const t=new Float64Array(Wt),n=new Float64Array(Wt),o=new Float64Array(Wt),r=new Float64Array(Wt);for(let f=0;f+3<e.length;f+=4){if(e[f+3]<128)continue;const p=e[f]/255,m=e[f+1]/255,x=e[f+2]/255,[y,M,b]=Ti(p,m,x);if(b<.12||M<.2)continue;const g=Math.pow(M,1.5)*(.35+b),u=Math.floor(y*Wt)%Wt;t[u]+=g,n[u]+=p*g,o[u]+=m*g,r[u]+=x*g}const a=Array.from({length:Wt},(f,p)=>p).sort((f,p)=>t[p]-t[f]),s=[];for(const f of a)if(t[f]<=0||t[f]<t[a[0]]*.03||(s.every(p=>H1(p,f)>=3)&&s.push(f),s.length===3))break;if(s.length===0)return["#ffffff","#9e9e9e","#e3e3e3"];const i=s.map(f=>{const[p,m,x]=Ti(n[f]/t[f],o[f]/t[f],r[f]/t[f]);return Ei(p,Math.min(1,.2+m*.9),Math.max(.85,x))}),[l,h]=Ti(...i[0]);return i.length<2&&i.push(Ei((l+.94)%1,Math.min(1,h*1.05),.7)),i.length<3&&i.push(Ei((l+.07)%1,h*.35,1)),[xi(i[0]),xi(i[1]),xi(i[2])]}function U1(e){const n=document.createElement("canvas");n.width=56,n.height=56;const o=n.getContext("2d",{willReadFrequently:!0});return o?(o.drawImage(e,0,0,56,56),O1(o.getImageData(0,0,56,56).data)):null}const jd="canvasbeats.looks.v1",Fl=new Set;let gr=null;function q1(e){const t=e;return!!t&&typeof t.id=="string"&&typeof t.name=="string"&&!!t.look&&typeof t.look=="object"}function Oc(){if(!gr)try{const e=localStorage.getItem(jd),t=e?JSON.parse(e):[];gr=Array.isArray(t)?t.filter(q1):[]}catch{gr=[]}return gr}function $1(e){return Fl.add(e),()=>Fl.delete(e)}function _l(e){gr=e,Fl.forEach(t=>t());try{return localStorage.setItem(jd,JSON.stringify(e)),!0}catch{return!1}}function W1(e){const t=JSON.parse(JSON.stringify(e));return{palette:t.palette,background:{...t.background,imageId:null},overlays:t.overlays,spectrum:t.spectrum,center:{...t.center,imageId:null},particles:t.particles,text:t.text,lyrics:{y:t.lyrics.y,size:t.lyrics.size,color:t.lyrics.color,glow:t.lyrics.glow,uppercase:t.lyrics.uppercase},fx:t.fx,progress:t.progress}}function V1(e,t){const n=Oc();let o=n.length+1;for(;n.some(s=>s.name===`My look ${o}`);)o++;const r={id:`look-${Date.now().toString(36)}`,name:`My look ${o}`,created:Date.now(),thumb:t,look:W1(e)};let a=_l([r,...n]);return!a&&t&&(r.thumb=null,a=_l([r,...n])),{look:r,stored:a}}function K1(e){_l(Oc().filter(t=>t.id!==e))}function G1(e){const t=e.look.palette;let n="";try{n=new Date(e.created).toLocaleDateString()}catch{}return{id:e.id,name:e.name,tags:n?`saved · ${n}`:"saved",group:"mine",swatch:[t?.a??"#888888",t?.b??"#444444",t?.c??"#ffffff"],patch:e.look}}const Sa={image:["Image / cover art","Your picture"],stage:["Festival stage","Scenes"],city:["Neon city skyline","Scenes"],aurora:["Aurora + mountains","Scenes"],stars:["Night sky","Scenes"],ocean:["Sunset ocean","Scenes"],clouds:["Dreamy clouds","Scenes"],rain:["Rainy window","Scenes"],lofi:["Lo-fi room","Scenes"],tunnel:["Neon tunnel","Energetic"],warp:["Hyperspace warp","Energetic"],lasers:["Laser show","Energetic"],hex:["Hex shockwave grid","Energetic"],grid:["Retro grid + sun","Energetic"],kaleido:["Kaleidoscope fractal","Energetic"],plasma:["Liquid plasma","Energetic"],matrix:["Digital rain","Energetic"],sunburst:["Sunburst","Energetic"],nebula:["Nebula smoke","Soft & minimal"],bokeh:["Bokeh lights","Soft & minimal"],silk:["Silk lines","Soft & minimal"],shapes:["Floating shapes","Soft & minimal"],gradient:["Soft gradient","Soft & minimal"],void:["Minimal void","Soft & minimal"]},ku=["Your picture","Scenes","Energetic","Soft & minimal"],bu=[...yd].sort((e,t)=>ku.indexOf(Sa[e][1])-ku.indexOf(Sa[t][1])).map(e=>({value:e,label:Sa[e][0],group:Sa[e][1]})),Ma={"radial-bars":["Radial bars","Around the centre"],"radial-wave":["Radial layered wave","Around the centre"],hud:["Sci-fi HUD","Around the centre"],blob:["Liquid orb","Around the centre"],petals:["Flower / mandala","Around the centre"],arc:["Arc bars","Around the centre"],rings:["Level rings","Around the centre"],"circle-scope":["Circular scope","Around the centre"],"linear-bars":["Bars","Horizontal"],"center-bars":["Centre bars (audiogram)","Horizontal"],blocks:["LED meter","Horizontal"],dots:["Dot matrix","Horizontal"],line:["Thin line","Horizontal"],"linear-wave":["Mountain wave","Horizontal"],ribbons:["Voice ribbons","Voice & waveform"],waveform:["Scrolling waveform","Voice & waveform"],oscilloscope:["Oscilloscope","Voice & waveform"],ridges:["Ridgelines","Over time & 3D"],spectrogram:["Spectrogram","Over time & 3D"],terrain:["3D terrain","Over time & 3D"],none:["Off",void 0]},Su=["Around the centre","Horizontal","Voice & waveform","Over time & 3D"],Y1=[...Ig].sort((e,t)=>Su.indexOf(Ma[e][1]??"")-Su.indexOf(Ma[t][1]??"")).map(e=>({value:e,label:Ma[e][0],group:Ma[e][1]})),X1={none:"Off",warp:"Warp",embers:"Embers",dust:"Dust",sparks:"Sparks",orbit:"Orbit",confetti:"Confetti",sphere:"3D sphere",snow:"Snow",rain:"Rain",bubbles:"Bubbles",fireflies:"Fireflies",petals:"Petals",hearts:"Hearts",notes:"Music notes"},Q1=["radial-bars","radial-wave","circle-scope","hud","blob","petals","arc","rings"],Z1=[["#00e5ff","#7a2cff","#ff2bd6"],["#ff5a00","#ff0033","#ffc400"],["#ff0022","#ffffff","#7a0010"],["#39ff14","#ff00aa","#fff200"],["#ffb300","#ffffff","#2979ff"],["#2af5ff","#3d5afe","#e0f7ff"],["#05d9e8","#7700ff","#ff2a6d"],["#00d2ff","#4a00e0","#8e2de2"],["#f72585","#7209b7","#4cc9f0"],["#ffafcc","#bde0fe","#cdb4db"],["#ff9e00","#ff006e","#8338ec"],["#ffd166","#c9a227","#fff1c1"],["#f4a261","#2a9d8f","#e9c46a"],["#48cae4","#023e8a","#ffd6a5"],["#52b788","#1b4332","#d8f3dc"],["#ffffff","#8a8a8a","#ffffff"]],J1=typeof window<"u"&&!!window.matchMedia?.("(hover: none)").matches;function Pd({preset:e,active:t,onApply:n,thumbUrl:o}){const r=$.useRef(null),a=$.useRef(0),s=$.useRef(!1),i=f=>{window.clearTimeout(a.current),a.current=window.setTimeout(()=>{r.current&&Ll(r.current,e)},f)},l=()=>{window.clearTimeout(a.current),r.current&&Hc(r.current)};$.useEffect(()=>l,[]);const h=o!==void 0?o:D1(e.id);return c.jsxs("button",{className:`preset${t?" on":""}`,onPointerEnter:f=>{f.pointerType!=="touch"&&i(140)},onPointerLeave:l,onPointerDown:f=>{f.pointerType==="touch"&&(s.current=!1,window.clearTimeout(a.current),a.current=window.setTimeout(()=>{s.current=!0,navigator.vibrate?.(8),r.current&&Ll(r.current,e)},320))},onPointerUp:f=>{f.pointerType==="touch"&&l()},onPointerCancel:l,onFocus:f=>{try{f.currentTarget.matches(":focus-visible")&&i(250)}catch{}},onBlur:l,onContextMenu:f=>{s.current&&f.preventDefault()},onClick:f=>{if(s.current){s.current=!1,f.preventDefault();return}n()},children:[c.jsx("span",{ref:r,className:"swatch",style:{background:`linear-gradient(120deg, ${e.swatch[0]}, ${e.swatch[1]} 55%, ${e.swatch[2]})`},children:h&&c.jsx("img",{src:h,alt:"",loading:"lazy",draggable:!1})}),c.jsx("span",{className:"preset-name",children:e.name}),c.jsx("span",{className:"preset-tags",children:e.tags})]})}function ex({look:e,active:t,onApply:n}){const[o,r]=$.useState(!1),a=G1(e);return $.useEffect(()=>{if(!o)return;const s=setTimeout(()=>r(!1),3e3);return()=>clearTimeout(s)},[o]),c.jsxs("div",{className:"preset-wrap",children:[c.jsx(Pd,{preset:a,active:t,thumbUrl:e.thumb,onApply:()=>n(a)}),c.jsx("button",{type:"button",className:`preset-del${o?" confirm":""}`,title:"Delete this saved look","aria-label":o?`Confirm deleting ${e.name}`:`Delete ${e.name}`,onClick:()=>o?K1(e.id):r(!0),children:o?"Delete?":"×"})]})}function tx(){const[e,t]=$.useState(null),[n,o]=$.useState(!1),r=$.useSyncExternalStore($1,Oc),a=m=>{Q.set(Jr(Q.get(),m)),t(m.id),En(String(m.patch.text?.font??"Orbitron"))},s=async()=>{if(!n){o(!0);try{const m=Q.get(),x=await I1(m),{look:y,stored:M}=V1(m,x);t(y.id),ce(M?`Saved as “${y.name}” in My looks.`:"This browser would not store it, so the look is kept only until you close the page.",M?"info":"error"),setTimeout(()=>document.getElementById("pg-mine")?.scrollIntoView({behavior:"smooth",block:"start"}),50)}finally{o(!1)}}},i=he(U,m=>m.interp),l=ae(m=>m.meta.artist),h=ae(m=>m.meta.title),f=ae(m=>m.background.imageId),p=ae(m=>m.center.imageId);return $.useSyncExternalStore(_1,F1),$.useEffect(()=>{const m=setTimeout(()=>void Bd(),400);return()=>clearTimeout(m)},[i,l,h,f,p]),c.jsxs("div",{className:"panel",onPointerEnter:m=>m.pointerType==="mouse"&&N1(),children:[c.jsxs("div",{className:"row look-head",children:[c.jsxs(qe,{children:[J1?"Press and hold a look to preview it with your track, tap to use it.":"Hover a look to see it move with your track, click to use it."," Then fine-tune it in the other tabs. Your text, images and sync settings are kept."]}),c.jsx("button",{className:"btn small",title:"Random preset and colours",onClick:()=>{const m=sg(Q.get());Q.set(m),t(null),En(m.text.font)},children:"🎲 Surprise me"}),c.jsx("button",{className:"btn small",title:"Save the current look (colours, scene, spectrum, effects, text style) to My looks",disabled:n,onClick:()=>void s(),children:n?"Saving…":"＋ Save look"})]}),c.jsxs("div",{className:"chips preset-jump",children:[r.length>0&&c.jsx("button",{className:"chip",onClick:()=>document.getElementById("pg-mine")?.scrollIntoView({behavior:"smooth",block:"start"}),children:"My looks"}),su.map(m=>c.jsx("button",{className:"chip",onClick:()=>document.getElementById(`pg-${m.id}`)?.scrollIntoView({behavior:"smooth",block:"start"}),children:m.short},m.id))]}),r.length>0&&c.jsxs("div",{children:[c.jsx("div",{className:"preset-group",id:"pg-mine",children:"My looks"}),c.jsx("div",{className:"preset-grid",children:r.map(m=>c.jsx(ex,{look:m,active:e===m.id,onApply:a},m.id))})]}),su.map(({id:m,title:x})=>({id:m,title:x,list:Bs.filter(y=>y.group===m)})).map(({id:m,title:x,list:y})=>c.jsxs("div",{children:[c.jsx("div",{className:"preset-group",id:`pg-${m}`,children:x}),c.jsx("div",{className:"preset-grid",children:y.map(M=>c.jsx(Pd,{preset:M,active:e===M.id,onApply:()=>a(M)},M.id))})]},m))]})}function nx(){const e=he(U,o=>o.live?.source??null),t=Zh(),n=$v();return c.jsx(ve,{title:"Live input",children:e?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"live-row",children:[c.jsx("span",{className:"live-dot"}),"Reacting to ",e==="mic"?"the microphone":"the shared sound",c.jsx("button",{className:"btn small",onClick:()=>Jn(),children:"Stop"})]}),c.jsx(qe,{children:"The tempo locks on after a few seconds of beats. Press play on your track any time to leave live mode."})]}):t||n?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"row",children:[t&&c.jsx("button",{className:"btn primary",onClick:()=>void Al("screen"),children:"🔊 Computer sound"}),n&&c.jsx("button",{className:`btn${t?" ghost":" primary"}`,onClick:()=>void Al("mic"),children:"🎙 Microphone"})]}),c.jsxs(qe,{children:[t?'React live to anything that plays: YouTube, Spotify, games. In the share window pick "Entire screen" and tick "Share system audio" (Windows), or pick a tab and keep "Share tab audio" on.':"Phones do not let a web page hear other apps, so live mode listens through the microphone: play the music on a speaker nearby."," ","Live mode is for watching; to make a video, load the track as a file."]})]}):c.jsx(qe,{children:"Live input is not available in this browser."})})}function ox(){const e=he(U,f=>f.track),t=e?.isDemo?ls.find(f=>f.name===e.name)?.credit:void 0,n=he(U,f=>f.interp),o=ae(f=>f.sync.bpmOverride),r=ae(f=>(f.sync.addedDrops?.length??0)+(f.sync.removedDrops?.length??0)),a=$.useRef(null),[s,i]=$.useState([]),l=()=>{const f=performance.now(),p=[...s.filter(m=>f-m<3e3),f];if(i(p),p.length>=4){const m=(p[p.length-1]-p[0])/(p.length-1);Ke("sync.bpmOverride",Math.round(6e4/m*10)/10)}},h=o??n?.bpm??0;return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Track",children:[c.jsxs("div",{className:"track-card",children:[c.jsx(b1,{}),c.jsxs("div",{children:[c.jsx("div",{className:"track-name",children:e?e.name:"No track loaded"}),c.jsx("div",{className:"track-meta",children:e?`${mt(e.duration)} · ${e.sampleRate/1e3} kHz · ${e.channels===1?"mono":"stereo"}`:"Drop an audio file anywhere"})]})]}),c.jsx("div",{className:"row",children:c.jsx("button",{className:"btn primary",onClick:()=>a.current?.click(),children:"Open audio…"})}),c.jsxs("div",{className:"samples",children:[c.jsx("span",{className:"lbl",children:"Or try a sample track"}),c.jsx("div",{className:"chips",children:ls.map(f=>c.jsx("button",{className:`chip${e?.name===f.name?" on":""}`,onClick:()=>void fd(f.id),title:f.name,children:f.label},f.id))}),t&&c.jsxs("p",{className:"sample-credit",children:["Music: ",c.jsxs("a",{href:t.sourceUrl,target:"_blank",rel:"noreferrer",children:["“",t.title,"”"]})," by ",t.artist," (",t.source,"), licensed under"," ",c.jsx("a",{href:t.licenseUrl,target:"_blank",rel:"noreferrer",children:t.license}),". A 70 s excerpt. If you share a video made with it, put this credit in the description.",c.jsx("button",{className:"link",onClick:()=>void navigator.clipboard?.writeText(Mg(t)).then(()=>ce("Credit copied.")),children:"Copy credit"})]})]}),c.jsx("input",{ref:a,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:f=>{const p=f.target.files?.[0];p&&ea(p,p.name,{persist:!0,autoMeta:!0}),f.target.value=""}}),c.jsx(cs,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),c.jsx(cs,{label:"Title",path:"meta.title",placeholder:"Track title"})]}),c.jsx(nx,{}),c.jsx(ve,{title:"Analysis",children:n?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"stats",children:[c.jsxs("div",{children:[c.jsx("b",{children:n.bpm.toFixed(n.bpm%1?2:0)}),c.jsxs("span",{children:["BPM",o?" (manual)":""]})]}),c.jsxs("div",{children:[c.jsx("b",{children:n.kicks.length}),c.jsx("span",{children:n.pulseSource==="onsets"?"notes":"kicks"})]}),c.jsxs("div",{children:[c.jsx("b",{children:n.drops.length}),c.jsx("span",{children:"drops"})]}),c.jsxs("div",{children:[c.jsxs("b",{children:[Math.round(n.bpmConfidence*100),"%"]}),c.jsx("span",{children:"grid fit"})]})]}),n.pulseSource==="onsets"&&c.jsx(qe,{children:"No kick drum in this track, so the visuals pulse on the notes instead (piano, guitar, vocals…)."}),c.jsx(qe,{children:"Double-click the timeline to add a drop the analysis missed, or to remove a wrong one."}),r>0&&c.jsxs("button",{className:"btn small ghost",onClick:()=>Q.update(f=>{f.sync.addedDrops=[],f.sync.removedDrops=[]}),children:["Reset drop edits (",r,")"]}),n.drops.length>0&&c.jsx("div",{className:"chips",children:Array.from(n.drops).map((f,p)=>c.jsxs("button",{className:"chip",onClick:()=>Rn(Math.max(0,f-4)),title:"Jump 4 s before the drop",children:["Drop ",p+1," · ",mt(f)]},p))})]}):c.jsx(qe,{children:"Analysis appears here once a track is loaded."})}),c.jsxs(ve,{title:"Sync",children:[c.jsxs("div",{className:"ctl bpm-row",children:[c.jsx("span",{className:"lbl",children:"Tempo"}),c.jsxs("div",{className:"bpm-ctl",children:[c.jsx("input",{type:"number",min:40,max:400,step:.1,value:h?Number(h.toFixed(2)):"",onChange:f=>{const p=parseFloat(f.target.value);Ke("sync.bpmOverride",Number.isFinite(p)&&p>0?p:null)}}),c.jsx("button",{className:"btn small ghost",onClick:()=>Ke("sync.bpmOverride",h/2),title:"Half tempo",children:"½"}),c.jsx("button",{className:"btn small ghost",onClick:()=>Ke("sync.bpmOverride",h*2),title:"Double tempo",children:"×2"}),c.jsx("button",{className:"btn small ghost",onClick:l,title:"Tap along to the beat (4+ taps)",children:"Tap"}),c.jsx("button",{className:`btn small${o?"":" on"}`,onClick:()=>Ke("sync.bpmOverride",null),title:"Use detected tempo",children:"Auto"})]})]}),c.jsx(A,{label:"Beat offset",path:"sync.beatOffsetMs",min:-250,max:250,step:1,unit:" ms",hint:"Shifts the beat grid"}),c.jsx(A,{label:"Kick sensitivity",path:"sync.sensitivity",min:0,max:1,step:.01,display:100,unit:"%",hint:"Higher finds softer kicks"}),c.jsx(A,{label:"Kick decay",path:"sync.kickDecay",min:.05,max:.6,step:.01,unit:" s",hint:"How long each kick pulse lasts"}),c.jsx(A,{label:"Preview delay",path:"sync.previewOffsetMs",min:-150,max:150,step:1,unit:" ms",hint:"Only for the live preview; compensates Bluetooth / audio latency. Exports are always exact."}),c.jsx(qe,{children:"Kicks, build-ups and drops are detected offline from the whole track, so the visuals hit exactly on the kick, including in the exported video."})]})]})}function rx(){const e=ae(r=>r.background.mode),t=ae(r=>r.palette.dropColors),n=ae(r=>r.overlays.fire),o=ae(r=>r.overlays.crowd);return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Colours",children:[c.jsxs("div",{className:"palette-row",children:[c.jsx(Ct,{label:"Primary",path:"palette.a"}),c.jsx(Ct,{label:"Secondary",path:"palette.b"}),c.jsx(Ct,{label:"Accent",path:"palette.c"})]}),c.jsx("div",{className:"palettes",children:Z1.map((r,a)=>c.jsx("button",{className:"pal",title:"Apply palette",style:{background:`linear-gradient(90deg, ${r[0]} 0 33%, ${r[1]} 33% 66%, ${r[2]} 66%)`},onClick:()=>Q.update(s=>{s.palette.a=r[0],s.palette.b=r[1],s.palette.c=r[2]})},a))}),c.jsx("button",{className:"btn small cover-colours",title:"Pick the palette from your cover art or background image",onClick:()=>{const r=Q.get(),a=Le.image(r.center.imageId)??Le.image(r.background.imageId);if(!a){ce("Add your cover art first (Elements › Logo / cover, or Scene › Background › Image).");return}const s=U1(a.source);s&&(Q.update(i=>{i.palette.a=s[0],i.palette.b=s[1],i.palette.c=s[2]}),ce("Colours matched to your cover art."))},children:"🎨 Match colours to cover art"}),c.jsx(zo,{label:"Drop colours",path:"palette.dropColors",hint:"Blend to a second palette when the track gets intense (drops)"}),t&&c.jsxs("div",{className:"palette-row",children:[c.jsx(Ct,{label:"Drop primary",path:"palette.da"}),c.jsx(Ct,{label:"Drop secondary",path:"palette.db"}),c.jsx(Ct,{label:"Drop accent",path:"palette.dc"})]}),c.jsx(A,{label:"Hue drift",path:"palette.hueSpeed",min:-30,max:30,step:.5,unit:"°/s"}),c.jsx(A,{label:"Hue jump on drop",path:"palette.dropHueShift",min:0,max:180,step:1,unit:"°"})]}),c.jsxs(ve,{title:"Background",children:[c.jsx(qo,{label:"Style",path:"background.mode",options:bu}),c.jsx(qo,{label:"Drop scene",path:"background.dropMode",options:[{value:"same",label:"Same as style"},...bu]}),e==="image"?c.jsxs(c.Fragment,{children:[c.jsx(Ic,{label:"Image",path:"background.imageId",hint:"Cover art or any picture; it pulses with the kicks"}),c.jsx(A,{label:"Blur",path:"background.imageBlur"}),c.jsx(A,{label:"Darken",path:"background.imageDim"}),c.jsx(A,{label:"Kick zoom",path:"background.imageKickZoom"}),c.jsx(A,{label:"Drift",path:"background.imageDrift",hint:"Slow Ken Burns motion"}),c.jsx(A,{label:"Kaleidoscope",path:"background.imageKaleido",min:0,max:12,step:1,hint:"0 = off"})]}):c.jsxs(c.Fragment,{children:[c.jsx(A,{label:"Speed",path:"background.speed"}),c.jsx(A,{label:"Scale",path:"background.scale"}),c.jsx(A,{label:"Detail",path:"background.detail"}),c.jsx(A,{label:"Twist",path:"background.twist"})]}),c.jsx(A,{label:"Brightness",path:"background.brightness",min:0,max:1.5}),c.jsx(A,{label:"Music reactivity",path:"background.react",hint:"How much energy and kicks drive the motion"})]}),c.jsxs(ve,{title:"Atmosphere",children:[c.jsx(A,{label:"Lasers",path:"overlays.lasers"}),c.jsx(A,{label:"Smoke",path:"overlays.smoke"}),c.jsx(A,{label:"Fire & pyro",path:"overlays.fire",hint:"Flames at the bottom; pyro jets fire on kicks"}),n>0&&c.jsx(A,{label:"Flame height",path:"overlays.fireHeight"}),c.jsx(A,{label:"God rays",path:"overlays.rays",hint:"Light rays streaming from the centre, brighter on kicks"}),c.jsx(A,{label:"Lightning",path:"overlays.lightning",hint:"Lightning strikes on every drop and on some big kicks"}),c.jsx(A,{label:"Festival crowd",path:"overlays.crowd",hint:"Backlit crowd silhouettes in the foreground; people jump on the kicks"}),o>0&&c.jsx(A,{label:"Crowd height",path:"overlays.crowdHeight"}),c.jsx(A,{label:"Light leaks",path:"overlays.leaks",hint:"Warm film light leaks drifting in from the edges, brighter on drops"})]})]})}function ax(){const e=ae(m=>m.spectrum.style),t=ae(m=>m.center.enabled),n=ae(m=>m.particles.mode),o=Q1.includes(e),r=["radial-wave","linear-wave","blob","ribbons","petals","rings"].includes(e),a=["radial-bars","linear-bars","center-bars","blocks","dots","arc","waveform"].includes(e),s=["radial-bars","linear-bars","blocks","dots","arc"].includes(e),i=e==="blocks"||e==="dots",l=!["oscilloscope","circle-scope","ribbons","rings"].includes(e),h=["radial-bars","radial-wave","circle-scope","petals"].includes(e),f=e==="rings"?"Rings":e==="ribbons"?"Ribbons":e==="petals"?"Petal layers":"Layers",p=e==="waveform"?"Bars":e==="petals"?"Bands (petals)":"Bands";return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Spectrum",children:[c.jsx(qo,{label:"Style",path:"spectrum.style",options:Y1}),e!=="none"&&c.jsxs(c.Fragment,{children:[l&&c.jsx(A,{label:p,path:"spectrum.bars",min:16,max:160,step:1}),o?c.jsx(A,{label:"Radius",path:"spectrum.radius",min:.05,max:.4,step:.005}):c.jsxs(c.Fragment,{children:[c.jsx(A,{label:"Width",path:"spectrum.width",min:.2,max:1}),c.jsx(A,{label:"Position X",path:"spectrum.x",min:-1,max:1}),c.jsx(A,{label:"Position Y",path:"spectrum.y",min:-1,max:1})]}),c.jsx(A,{label:"Height",path:"spectrum.height",min:.02,max:.45,step:.005}),!i&&c.jsx(A,{label:"Thickness",path:"spectrum.thickness",min:0,max:.02,step:5e-4,digits:4}),(a||e==="rings")&&c.jsx(A,{label:"Gap",path:"spectrum.gap",min:0,max:.9}),e==="ridges"&&c.jsx(A,{label:"Line spacing",path:"spectrum.gap",min:0,max:.9}),a&&e!=="waveform"&&c.jsx(A,{label:"Smoothing",path:"spectrum.smooth",hint:"Blends each bar with its neighbours into soft hills"}),s&&c.jsx(zo,{label:"Peak caps",path:"spectrum.peaks",hint:"Small caps that hold at the peak and fall slowly"}),r&&c.jsx(A,{label:f,path:"spectrum.layers",min:1,max:8,step:1}),c.jsx(zo,{label:"Mirror",path:"spectrum.mirror"}),o&&c.jsx(A,{label:"Rotation",path:"spectrum.rotate",min:-180,max:180,step:1,unit:"°"}),c.jsx(Mn,{label:"Colour",path:"spectrum.colorMode",options:[{value:"palette",label:"Palette"},{value:"reactive",label:"Reactive"},{value:"rainbow",label:"Rainbow"},{value:"mono",label:"Mono"}]}),c.jsx(A,{label:"Kick bounce",path:"spectrum.kickScale",min:0,max:1.5}),h&&c.jsx(A,{label:"Kick echo",path:"spectrum.echo",hint:"Copies of the spectrum fly outward as rings on each kick"}),c.jsx(A,{label:"Opacity",path:"spectrum.opacity"})]})]}),e!=="none"&&c.jsxs(ve,{title:"Spectrum tuning",defaultOpen:!1,children:[c.jsx(A,{label:"Fall speed",path:"spectrum.release",min:.03,max:.6,step:.01,unit:" s"}),c.jsx(A,{label:"Gain",path:"spectrum.gainDb",min:-24,max:24,step:.5,unit:" dB"}),c.jsx(A,{label:"Range",path:"spectrum.rangeDb",min:20,max:90,step:1,unit:" dB"}),c.jsx(A,{label:"Treble lift",path:"spectrum.tiltDb",min:0,max:8,step:.1,unit:" dB/oct"}),c.jsx(A,{label:"Lowest freq",path:"spectrum.minHz",min:20,max:200,step:1,unit:" Hz"}),c.jsx(A,{label:"Highest freq",path:"spectrum.maxHz",min:2e3,max:2e4,step:100,unit:" Hz"})]}),c.jsx(ve,{title:"Logo / centre",aside:c.jsx(sx,{}),children:t?c.jsxs(c.Fragment,{children:[c.jsx(Mn,{label:"Shape",path:"center.shape",options:[{value:"circle",label:"Circle"},{value:"square",label:"Cover"},{value:"vinyl",label:"Vinyl"}]}),c.jsx(Ic,{label:"Logo / cover",path:"center.imageId",hint:"Your logo or cover art. On the vinyl it becomes the record label."}),c.jsx(A,{label:"Size",path:"center.radius",min:.04,max:.4,step:.005}),c.jsx(A,{label:"Kick pulse",path:"center.kickScale",min:0,max:1.5}),c.jsx(A,{label:"Ring",path:"center.ring"}),c.jsx(A,{label:"Ring glow",path:"center.ringGlow"}),c.jsx(A,{label:"Shock rings",path:"center.shockRings",hint:"Rings that fly out on each kick"}),c.jsx(A,{label:"Jelly wobble",path:"center.wobble",hint:"Squash and stretch on each kick"}),c.jsx(A,{label:"Spin",path:"center.spin",min:-1,max:1}),c.jsx(A,{label:"Position X",path:"center.x",min:-1,max:1}),c.jsx(A,{label:"Position Y",path:"center.y",min:-1,max:1})]}):c.jsx(qe,{children:"Centre element is off. Radial spectrums still use this position."})}),c.jsxs(ve,{title:"Particles",children:[c.jsx(qo,{label:"Type",path:"particles.mode",options:Hg.map(m=>({value:m,label:X1[m]}))}),n!=="none"&&c.jsxs(c.Fragment,{children:[c.jsx(A,{label:"Amount",path:"particles.count",min:20,max:2500,step:10}),c.jsx(A,{label:"Size",path:"particles.size"}),c.jsx(A,{label:"Speed",path:"particles.speed"}),c.jsx(A,{label:"Kick boost",path:"particles.kickBoost",min:0,max:1.5}),c.jsx(A,{label:"Opacity",path:"particles.opacity"}),c.jsx(zo,{label:"Drop burst",path:"particles.dropBurst",hint:"An explosion of sparks on every drop"}),c.jsx(Mn,{label:"Colour",path:"particles.colorMode",options:[{value:"palette",label:"Palette"},{value:"white",label:"White"},{value:"fire",label:"Fire"}]})]})]})]})}function sx(){const e=ae(t=>t.center.enabled);return c.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ke("center.enabled",!e),children:c.jsx("i",{})})}function ix(){const e=ae(h=>h.text.enabled),t=ae(h=>h.text.font),n=ae(h=>h.progress.enabled),o=ae(h=>h.text.stroke),r=ae(h=>!!h.watermark.imageId),a=ae(h=>h.lyrics.cues.length),s=$.useRef(null);bd();const i=$.useRef(null),l=Yv();return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Title text",aside:c.jsx(lx,{}),children:[c.jsx(cs,{label:"Artist",path:"meta.artist",placeholder:"Artist"}),c.jsx(cs,{label:"Title",path:"meta.title",placeholder:"Track title"}),e&&c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"ctl select",children:[c.jsx("span",{className:"lbl",children:"Font"}),c.jsxs("select",{value:t,style:{fontFamily:`"${t}"`},onChange:h=>{En(h.target.value),Ke("text.font",h.target.value)},children:[l.length>0&&c.jsx("optgroup",{label:"Your fonts",children:l.map(h=>c.jsx("option",{value:h.family,children:h.label},h.family))}),c.jsx("optgroup",{label:"Built-in",children:Lc.map(h=>c.jsx("option",{value:h.family,children:h.label},h.family))})]})]}),c.jsxs("div",{className:"row end",children:[c.jsx("button",{className:"btn small ghost",onClick:()=>i.current?.click(),children:"Upload font…"}),c.jsx("input",{ref:i,type:"file",accept:".ttf,.otf,.woff,.woff2",hidden:!0,onChange:async h=>{const f=h.target.files?.[0];if(f){try{const p=await Le.add(f,f.name);Ke("text.font",Le.fontFamily(p))}catch{ce("That font file could not be loaded.","error")}h.target.value=""}}})]}),c.jsx(A,{label:"Size",path:"text.size",min:.015,max:.15,step:.001,digits:3}),c.jsx(A,{label:"Title size",path:"text.subSize",min:.2,max:1.2,hint:"Size of the second line relative to the first"}),c.jsx(A,{label:"Letter spacing",path:"text.spacing",min:-.05,max:.5}),c.jsx(zo,{label:"UPPERCASE",path:"text.uppercase"}),c.jsx(Mn,{label:"Align",path:"text.align",options:[{value:"left",label:"Left"},{value:"center",label:"Centre"},{value:"right",label:"Right"}]}),c.jsx(A,{label:"Position X",path:"text.x",min:-1,max:1}),c.jsx(A,{label:"Position Y",path:"text.y",min:-1,max:1}),c.jsx(Ct,{label:"Artist colour",path:"text.color"}),c.jsx(Ct,{label:"Title colour",path:"text.subColor"}),c.jsx(A,{label:"Outline",path:"text.stroke"}),o>0&&c.jsx(Ct,{label:"Outline colour",path:"text.strokeColor"}),c.jsx(A,{label:"Glow",path:"text.glow"}),c.jsx(A,{label:"Kick pulse",path:"text.pulse"}),c.jsx(A,{label:"Glitch",path:"text.glitch"}),c.jsx(qo,{label:"Letter animation",path:"text.anim",options:[{value:"none",label:"None"},{value:"bounce",label:"Bounce on kicks"},{value:"wave",label:"Wave"},{value:"jitter",label:"Jitter"},{value:"flicker",label:"Neon flicker"},{value:"explode",label:"Explode on drops"}]}),c.jsx(A,{label:"Animation amount",path:"text.animAmount"}),c.jsx(A,{label:"Intro title card",path:"text.intro",min:0,max:10,step:.5,unit:" s",hint:"Shows the title big in the centre at the start of the video, then glides it into place (0 = off)"})]})]}),c.jsxs(ve,{title:"Lyrics / subtitles",defaultOpen:!1,children:[c.jsx(qe,{children:"Load time-coded lyrics (.lrc) or subtitles (.srt). Each line pops in on time, using the title font."}),c.jsxs("div",{className:"row",children:[c.jsx("button",{className:"btn small",onClick:()=>s.current?.click(),children:"Load .lrc / .srt…"}),a>0&&c.jsxs("button",{className:"btn small ghost",onClick:()=>Ke("lyrics.cues",[]),children:["Clear (",a," lines)"]})]}),c.jsx("input",{ref:s,type:"file",accept:".lrc,.srt,.txt",hidden:!0,onChange:async h=>{const f=h.target.files?.[0];h.target.value="",f&&await dd(f)}}),a>0&&c.jsxs(c.Fragment,{children:[c.jsx(A,{label:"Position Y",path:"lyrics.y",min:-1,max:1}),c.jsx(A,{label:"Size",path:"lyrics.size",min:.015,max:.12,step:.001,digits:3}),c.jsx(Ct,{label:"Colour",path:"lyrics.color"}),c.jsx(A,{label:"Glow",path:"lyrics.glow"}),c.jsx(zo,{label:"UPPERCASE",path:"lyrics.uppercase"})]})]}),c.jsxs(ve,{title:"Channel logo (watermark)",children:[c.jsx(Ic,{label:"Image",path:"watermark.imageId",hint:"PNG with transparency works best"}),r&&c.jsxs(c.Fragment,{children:[c.jsx(Mn,{label:"Corner",path:"watermark.corner",options:[{value:"tl",label:"↖"},{value:"tr",label:"↗"},{value:"bl",label:"↙"},{value:"br",label:"↘"}]}),c.jsx(A,{label:"Size",path:"watermark.size",min:.03,max:.4,step:.005}),c.jsx(A,{label:"Margin",path:"watermark.margin",min:0,max:.15,step:.005}),c.jsx(A,{label:"Opacity",path:"watermark.opacity"}),c.jsx(A,{label:"Kick pulse",path:"watermark.pulse"})]})]}),c.jsx(ve,{title:"Progress bar",aside:c.jsx(cx,{}),children:n?c.jsxs(c.Fragment,{children:[c.jsx(A,{label:"Position Y",path:"progress.y",min:-1,max:1}),c.jsx(A,{label:"Thickness",path:"progress.thickness",min:.001,max:.02,step:5e-4,digits:4}),c.jsx(Ct,{label:"Colour",path:"progress.color"}),c.jsx(A,{label:"Glow",path:"progress.glow"})]}):c.jsx(qe,{children:"Shows how far into the track the video is."})})]})}function lx(){const e=ae(t=>t.text.enabled);return c.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ke("text.enabled",!e),children:c.jsx("i",{})})}function cx(){const e=ae(t=>t.progress.enabled);return c.jsx("button",{type:"button",className:`switch${e?" on":""}`,role:"switch","aria-checked":e,onClick:()=>Ke("progress.enabled",!e),children:c.jsx("i",{})})}function ux(){const e=ae(t=>t.fx.strobe);return c.jsxs("div",{className:"panel",children:[c.jsxs(ve,{title:"Impact",children:[c.jsx(A,{label:"Camera shake",path:"fx.shake"}),c.jsx(A,{label:"Zoom punch",path:"fx.zoomPunch"}),c.jsx(A,{label:"Zoom blur",path:"fx.zoomBlur",hint:"Radial motion blur on kicks and drops"}),c.jsx(A,{label:"Shockwave",path:"fx.shockwave",hint:"Screen ripple on each kick"}),c.jsx(A,{label:"Flash",path:"fx.flash",hint:"Light flash on kicks and drops"}),c.jsx(A,{label:"Strobe",path:"fx.strobe",hint:"Flashes on every beat during drops"}),e>.2&&c.jsx(qe,{children:"⚠ Strong strobe can trigger photosensitive viewers. Consider a warning in your video description."}),c.jsx(A,{label:"Breakdown calm",path:"fx.dynamics",hint:"How much calmer breakdowns are than drops (uses the detected intensity)"}),c.jsx(A,{label:"Build-up tension",path:"fx.buildBoost",hint:"Extra shake and zoom ramping into each drop"}),c.jsx(A,{label:"Camera cuts",path:"fx.cuts",hint:"Jumps to a new camera angle on every bar during intense parts, like a VJ edit"}),c.jsx(A,{label:"Camera drift",path:"fx.drift",hint:"Slow, living camera motion"}),c.jsx(A,{label:"Breakdown blur",path:"fx.dreamy",hint:"Soft focus in breakdowns that sharpens through the build-up into the drop"})]}),c.jsxs(ve,{title:"Glow & colour",children:[c.jsx(A,{label:"Bloom",path:"fx.bloom",min:0,max:1.5}),c.jsx(A,{label:"Bloom threshold",path:"fx.bloomThreshold",min:0,max:1.5}),c.jsx(A,{label:"Bloom radius",path:"fx.bloomRadius"}),c.jsx(A,{label:"Lens flares",path:"fx.flare",hint:"Horizontal anamorphic streaks on bright lights, like a festival camera"}),c.jsx(A,{label:"Exposure",path:"fx.exposure",min:.3,max:2}),c.jsx(A,{label:"Contrast",path:"fx.contrast",min:.5,max:1.6}),c.jsx(A,{label:"Saturation",path:"fx.saturation",min:0,max:2})]}),c.jsxs(ve,{title:"Distortion",children:[c.jsx(A,{label:"Chromatic aberration",path:"fx.chromatic"}),c.jsx(A,{label:"Glitch",path:"fx.glitch",hint:"Slice / block glitches on strong kicks and drops"}),c.jsx(A,{label:"Trails",path:"fx.trails",hint:"Echo trails on spectrum and particles"}),c.jsx(A,{label:"Trail zoom",path:"fx.trailZoom"}),c.jsx(A,{label:"Trail spin",path:"fx.trailSpin",min:-1,max:1})]}),c.jsxs(ve,{title:"Film",children:[c.jsx(A,{label:"Vignette",path:"fx.vignette"}),c.jsx(A,{label:"Grain",path:"fx.grain",hint:"Grain makes video files bigger; keep it low for YouTube"}),c.jsx(A,{label:"Scanlines",path:"fx.scanlines"}),c.jsx(A,{label:"VHS tape",path:"fx.vhs",hint:"Wobbly lines, colour bleed and tracking noise"}),c.jsx(A,{label:"Old film",path:"fx.oldFilm",hint:"Sepia tint, flicker, dust and scratches"}),c.jsx(A,{label:"Pixelate",path:"fx.pixelate",hint:"Chunky pixels and fewer colours for an 8-bit look"}),c.jsx(A,{label:"Letterbox",path:"fx.letterbox"}),c.jsx(A,{label:"Fade in",path:"fx.fadeIn",min:0,max:8,step:.1,unit:" s"}),c.jsx(A,{label:"Fade out",path:"fx.fadeOut",min:0,max:8,step:.1,unit:" s"})]})]})}function zd(){const e=document.querySelector(".preview-stage");if(!e)return;if(document.fullscreenElement){document.exitFullscreen?.();return}const t=e.requestFullscreen?.bind(e);if(!t){ce("Fullscreen is not available here.","error");return}t().catch(()=>ce("Fullscreen is not available here.","error"))}const fx=typeof window<"u"&&!!window.matchMedia?.("(hover: none)").matches;function hx(){const e=$.useRef(null),t=$.useRef(null),[n,o]=$.useState(!1),r=ae(m1),a=he(U,x=>x.stage),s=he(U,x=>x.progress),i=he(U,x=>x.message),l=he(U,x=>x.exporting),h=he(U,x=>!!x.track?.isDemo),f=he(U,x=>x.playing),p=he(U,x=>x.live?.source??null);$.useEffect(()=>{if(e.current)return Ve.attach(e.current),()=>Ve.detach()},[]),$.useEffect(()=>{Ve.invalidate()},[r]),$.useEffect(()=>{const x=()=>{o(!!document.fullscreenElement),Ve.invalidate()};return document.addEventListener("fullscreenchange",x),()=>document.removeEventListener("fullscreenchange",x)},[]);const m=a==="decoding"||a==="analyzing";return c.jsx("div",{className:"preview-wrap",children:c.jsxs("div",{className:"preview-stage",style:{"--ar":String(r)},children:[c.jsx("canvas",{ref:e,className:"preview-canvas",onClick:()=>!U.get().live&&void _c()}),m&&c.jsxs("div",{className:"overlay",children:[c.jsx("div",{className:"spinner"}),c.jsx("div",{className:"overlay-msg",children:i}),a==="analyzing"&&c.jsx("div",{className:"bar",children:c.jsx("i",{style:{width:`${Math.round(s*100)}%`}})})]}),a==="error"&&c.jsx("div",{className:"overlay error",children:c.jsx("div",{className:"overlay-msg",children:i})}),Ve.error&&c.jsx("div",{className:"overlay error",children:c.jsxs("div",{className:"overlay-msg",children:[/shader|compile|link/i.test(Ve.error)?"This device's graphics driver could not start the renderer":"WebGL2 is required",": ",Ve.error]})}),p&&c.jsxs("button",{type:"button",className:"live-pill",onClick:()=>Jn(),title:"Stop live mode",children:[c.jsx("i",{})," LIVE · ",p==="mic"?"microphone":"computer sound"," · ",c.jsx("b",{children:"Stop"})]}),h&&a==="ready"&&!f&&!p&&c.jsx("button",{type:"button",className:"demo-pill",onClick:()=>t.current?.click(),children:fx?c.jsxs(c.Fragment,{children:["Demo track · ",c.jsx("b",{children:"tap here to open your own music"})]}):c.jsxs(c.Fragment,{children:["Demo track · ",c.jsx("b",{children:"open your music"})," or drop it anywhere · Space plays"]})}),c.jsx("input",{ref:t,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:x=>{const y=x.target.files?.[0];y&&ea(y,y.name,{persist:!0,autoMeta:!0}),x.target.value=""}}),l&&c.jsx("div",{className:"overlay dim"}),c.jsx("button",{type:"button",className:"fs-btn",onClick:x=>{x.stopPropagation(),zd()},title:n?"Exit fullscreen (F or Esc)":"Fullscreen (F)","aria-label":n?"Exit fullscreen":"Fullscreen",children:n?c.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:c.jsx("path",{d:"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"})}):c.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:c.jsx("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})})]})})}const dx={intro:"#3a3f55",breakdown:"#2f6fd6",build:"#ff9f1c",drop:"#ff2d6f",main:"#8a4dff",outro:"#3a3f55"};function px(){const e=$.useRef(null),t=$.useRef(null),n=$.useRef(null),o=he(U,b=>b.env),r=he(U,b=>b.interp),a=he(U,b=>b.track?.duration??0),s=ae(b=>b.export.rangeStart),i=ae(b=>b.export.rangeEnd),[l,h]=$.useState(800),[f,p]=$.useState(null),m=$.useRef(null),x=s!==null||i!==null;$.useEffect(()=>{const b=n.current;if(!b)return;const g=new ResizeObserver(()=>h(b.clientWidth));return g.observe(b),()=>g.disconnect()},[]),$.useEffect(()=>{const b=e.current;if(!b)return;const g=Math.min(2,window.devicePixelRatio||1),u=Math.max(100,l),d=76;b.width=u*g,b.height=d*g,b.style.width=`${u}px`,b.style.height=`${d}px`;const v=b.getContext("2d");if(v.setTransform(g,0,0,g,0,0),v.clearRect(0,0,u,d),!o||!a)return;const k=C=>C/a*u;if(r){for(const C of r.sections)v.fillStyle=dx[C.kind],v.globalAlpha=.9,v.fillRect(k(C.start),0,Math.max(1,k(C.end)-k(C.start)),5),v.globalAlpha=C.kind==="drop"?.1:C.kind==="build"?.08:0,v.fillRect(k(C.start),5,Math.max(1,k(C.end)-k(C.start)),d-5);v.globalAlpha=1}const w=o.overview,T=8+(d-8)/2,S=(d-14)/2;for(let C=0;C<u;C++){const E=Math.floor(C/u*w.buckets),P=Math.max(E+1,Math.floor((C+1)/u*w.buckets));let j=0,F=0,V=0,K=0;for(let Y=E;Y<P&&Y<w.buckets;Y++)j=Math.max(j,w.amp[Y]),F=Math.max(F,w.low[Y]),V=Math.max(V,w.mid[Y]),K=Math.max(K,w.high[Y]);const G=F+V+K+1e-6,_=Math.round(255*Math.min(1,(F*1+V*1+K*.1)/G+.1)),B=Math.round(255*Math.min(1,(F*.15+V*.75+K*.85)/G+.1)),D=Math.round(255*Math.min(1,(F*.6+V*.1+K*1)/G+.15)),q=Math.max(1,j*S);v.fillStyle=`rgb(${_},${B},${D})`,v.fillRect(C,T-q,1,q*2)}if(r){if(r.kicks.length<u*1.5){v.fillStyle="rgba(255,255,255,0.35)";for(let C=0;C<r.kicks.length;C++)v.fillRect(Math.round(k(r.kicks[C])),d-4,1,4*r.kickStrength[C])}v.font="600 9px system-ui, sans-serif";for(let C=0;C<r.drops.length;C++){const E=Math.round(k(r.drops[C]))+.5;v.strokeStyle="#ff2d6f",v.lineWidth=1,v.beginPath(),v.moveTo(E,6),v.lineTo(E,d),v.stroke(),v.fillStyle="#ff2d6f",v.beginPath(),v.moveTo(E-4,6),v.lineTo(E+4,6),v.lineTo(E,11),v.fill(),v.fillText("DROP",E+4,16)}}if(s!==null||i!==null){const C=k(s??0),E=k(i??a);v.fillStyle="rgba(5,6,12,0.62)",v.fillRect(0,5,C,d),v.fillRect(E,5,u-E,d),v.fillStyle="#ffd60a",v.fillRect(C,5,2,d),v.fillRect(E-2,5,2,d)}},[o,r,a,l,s,i]),$.useEffect(()=>{let b=0;const g=()=>{b=requestAnimationFrame(g);const u=U.get().track?.duration??0;if(!u||!t.current)return;const d=ne.playing?ie.time:ne.currentTime;t.current.style.transform=`translateX(${(d/u*l).toFixed(1)}px)`};return b=requestAnimationFrame(g),()=>cancelAnimationFrame(b)},[l]);const y=b=>{const g=n.current.getBoundingClientRect();return Math.max(0,Math.min(a,(b-g.left)/g.width*a))},M=b=>{if(!x||!n.current||!a)return null;const g=n.current.getBoundingClientRect(),u=g.left+(s??0)/a*g.width,d=g.left+(i??a)/a*g.width;return Math.abs(b-u)<7?"start":Math.abs(b-d)<7?"end":null};return c.jsxs("div",{className:"timeline",ref:n,onPointerDown:b=>{b.target.setPointerCapture?.(b.pointerId),m.current=M(b.clientX),m.current||Rn(y(b.clientX))},onPointerMove:b=>{const g=y(b.clientX);if(p(g),b.currentTarget.style.cursor=m.current||M(b.clientX)?"ew-resize":"pointer",b.buttons===1)if(m.current){const u=m.current;Q.update(d=>{const v=d.export.rangeStart??0,k=d.export.rangeEnd??a;u==="start"?d.export.rangeStart=Math.min(g,k-.5):d.export.rangeEnd=Math.max(g,v+.5)})}else Rn(g)},onPointerUp:()=>m.current=null,onDoubleClick:b=>Rg(y(b.clientX)),title:"Click to seek, double-click to add or remove a drop",onPointerLeave:()=>p(null),children:[c.jsx("canvas",{ref:e}),c.jsx("div",{className:"playhead",ref:t}),f!==null&&a>0&&c.jsx("div",{className:"tl-hover",style:{left:`${f/a*100}%`},children:mt(f)}),!o&&c.jsx("div",{className:"tl-empty",children:"Load a track to see its kicks, build-ups and drops"})]})}const mx={intro:"Intro",breakdown:"Breakdown",build:"Build-up",drop:"Drop",main:"Main",outro:"Outro"};function vx(){const e=he(U,m=>m.playing),t=he(U,m=>m.track?.duration??0),n=he(U,m=>m.stage==="ready"),o=he(U,m=>!!m.live),r=$.useRef(null),a=$.useRef(null),s=$.useRef(null),i=$.useRef(null),l=$.useRef(null),h=$.useRef(null),[f,p]=$.useState(.9);return $.useEffect(()=>{let m=0,x="";const y=()=>{m=requestAnimationFrame(y),h.current&&h.current.style.setProperty("--k",ie.kick.toFixed(3));const M=ne.playing?ie.time:ne.currentTime;if(r.current&&(r.current.textContent=ie.isLive?"● LIVE":mt(M,!0)),l.current){const b=ie.isLive?ie.bpm:U.get().interp?.bpm??0,g=b?`${b.toFixed(b%1&&!ie.isLive?1:0)} BPM`:"— BPM";l.current.textContent!==g&&(l.current.textContent=g)}if(a.current&&(a.current.style.opacity=String(.15+.85*ie.kick)),s.current&&(s.current.style.transform=`scaleX(${ie.beatPhase.toFixed(3)})`),i.current&&ie.section!==x){x=ie.section;const b=i.current;b.textContent=mx[ie.section]??"",b.classList.toggle("hot",ie.section==="drop"),b.classList.remove("flash"),b.offsetWidth,(ie.section==="drop"||ie.section==="build")&&b.classList.add("flash")}};return m=requestAnimationFrame(y),()=>cancelAnimationFrame(m)},[]),c.jsxs("div",{className:"transport",children:[c.jsx("button",{ref:h,className:"play",onClick:()=>void _c(),disabled:!n,title:"Play / pause (Space)",children:e?c.jsx(k1,{}):c.jsx(w1,{})}),c.jsxs("div",{className:`time${o?" is-live":""}`,children:[c.jsx("span",{ref:r,children:"0:00.0"}),!o&&c.jsxs("span",{className:"dur",children:[" / ",mt(t)]})]}),c.jsx("button",{className:"btn ghost small",onClick:()=>Rn(Math.max(0,ne.currentTime-5)),title:"Back 5 s (←)",children:"−5s"}),c.jsx("button",{className:"btn ghost small",onClick:()=>Rn(Math.min(t,ne.currentTime+5)),title:"Forward 5 s (→)",children:"+5s"}),c.jsx("div",{className:"spacer"}),c.jsxs("div",{className:"live",title:"Kick detector and beat phase",children:[c.jsx("span",{className:"led",ref:a}),c.jsx("span",{className:"beat",children:c.jsx("i",{ref:s})}),c.jsx("span",{className:"bpm",ref:l,children:"— BPM"}),c.jsx("span",{className:"section",ref:i})]}),c.jsxs("label",{className:"volume",title:"Preview volume",children:[c.jsx(E1,{}),c.jsx("input",{type:"range",min:0,max:1,step:.01,value:f,style:{"--fill":`${f*100}%`},onChange:m=>{const x=parseFloat(m.target.value);p(x),ne.setVolume(x)}})]})]})}const gx=[{id:"look",label:"Presets"},{id:"audio",label:"Audio"},{id:"scene",label:"Scene"},{id:"elements",label:"Elements"},{id:"text",label:"Text"},{id:"fx",label:"FX"},{id:"export",label:"Export"}],xx=e=>e.type.startsWith("audio/")||/\.(mp3|wav|flac|ogg|oga|m4a|aac|opus|aiff?)$/i.test(e.name),yx=e=>e.type.startsWith("image/"),wx=e=>/\.(ttf|otf|woff2?)$/i.test(e.name),kx=e=>/\.(canvasbeats|json)$/i.test(e.name),bx=e=>/\.(lrc|srt)$/i.test(e.name);function Sx(){const e=he(U,t=>!!t.live);return c.jsx("button",{className:`btn ghost live-btn${e?" on":""}`,onClick:()=>e?Jn():void Al(Zh()?"screen":"mic"),title:e?"Stop live mode":"Live: react to whatever this computer plays (or the microphone)",children:e?"■ Stop live":"● Live"})}async function Mu(e){for(const t of Array.from(e))if(xx(t))ea(t,t.name,{persist:!0,autoMeta:!0});else if(yx(t)){const n=await Le.add(t,t.name);Q.update(o=>{o.background.imageId=n,o.background.mode="image"}),ce("Image set as background. Use Elements › Logo to put an image in the centre.")}else if(wx(t)){const n=await Le.add(t,t.name);Ke("text.font",Le.fontFamily(n)),ce(`Font "${t.name}" loaded.`)}else kx(t)?await Ld(t):bx(t)?await dd(t):ce(`Unsupported file: ${t.name}`,"error")}async function Ld(e){try{const t=await Fg(await e.text());Q.set(t),En(t.text.font),ce(`Project "${e.name}" loaded.`)}catch(t){ce(`Could not open project: ${t instanceof Error?t.message:String(t)}`,"error")}}async function Cu(){const e=Q.get(),t=await Dg(e),n=xd([e.meta.artist,e.meta.title].filter(Boolean).join(" - ")||"project"),o=vd()?`${n}.canvasbeats.json`:`${n}.canvasbeats`,r=await Bl(new Blob([t],{type:"application/json"}),o);r.ok?ce("Project saved."):r.declined||ce(r.message,"error")}function Mx(){const e=he(U,x=>x.tab),t=he(U,x=>x.track),n=he(U,x=>x.toast),o=ae(x=>x.text.font),[r,a]=$.useState(!1),s=$.useRef(null),i=$.useRef(null),[l,h]=$.useState(!1),[f,p]=$.useState(!1);$.useEffect(()=>{Tg(),Eg()},[]),$.useEffect(()=>{En(o)},[o]),$.useEffect(()=>{if(!n)return;h(!0);const x=setTimeout(()=>h(!1),4e3);return()=>clearTimeout(x)},[n]),$.useEffect(()=>{const x=d=>{const v=d.target,k=v&&(v.tagName==="INPUT"||v.tagName==="TEXTAREA"||v.tagName==="SELECT"||v.isContentEditable),w=d.ctrlKey||d.metaKey;if(w&&d.key.toLowerCase()==="z"){if(k)return;d.preventDefault(),d.shiftKey?Q.redo():Q.undo()}else if(w&&d.key.toLowerCase()==="y"){if(k)return;d.preventDefault(),Q.redo()}else if(w&&d.key.toLowerCase()==="s")d.preventDefault(),Cu();else if(w&&d.key.toLowerCase()==="o")d.preventDefault(),i.current?.click();else{if(k)return;d.key==="f"||d.key==="F"?zd():d.key==="?"?p(T=>!T):d.key==="Escape"?p(!1):d.code==="Space"?(d.preventDefault(),_c()):d.key==="ArrowLeft"?Rn(Math.max(0,ne.currentTime-(d.shiftKey?1:5))):d.key==="ArrowRight"&&Rn(ne.currentTime+(d.shiftKey?1:5))}};let y=0;const M=d=>{d.dataTransfer?.types.includes("Files")&&(y++,a(!0))},b=()=>{y=Math.max(0,y-1),y===0&&a(!1)},g=d=>d.preventDefault(),u=d=>{d.preventDefault(),y=0,a(!1),d.dataTransfer?.files?.length&&Mu(d.dataTransfer.files)};return window.addEventListener("keydown",x),window.addEventListener("dragenter",M),window.addEventListener("dragleave",b),window.addEventListener("dragover",g),window.addEventListener("drop",u),()=>{window.removeEventListener("keydown",x),window.removeEventListener("dragenter",M),window.removeEventListener("dragleave",b),window.removeEventListener("dragover",g),window.removeEventListener("drop",u)}},[]);const m=x=>U.update(y=>void(y.tab=x),!1);return c.jsxs("div",{className:"app",children:[c.jsxs("header",{className:"topbar",children:[c.jsxs("div",{className:"brand",children:[c.jsx("img",{src:"./logo.svg",alt:"",width:26,height:26}),c.jsx("span",{className:"brand-name",children:"Canvasbeats"}),c.jsx("span",{className:"brand-tag",children:"music visualizer"})]}),c.jsx("div",{className:"now-playing",title:t?.name,children:t?t.name:""}),c.jsxs("div",{className:"actions",children:[c.jsx(Sx,{}),c.jsx("button",{className:"btn ghost",onClick:()=>s.current?.click(),title:"Open an audio file (or drop it anywhere)",children:"Open audio"}),c.jsx("button",{className:"icon-btn keep",onClick:()=>Q.undo(),title:"Undo (Ctrl+Z)","aria-label":"Undo",children:c.jsx(S1,{})}),c.jsx("button",{className:"icon-btn keep",onClick:()=>Q.redo(),title:"Redo (Ctrl+Shift+Z)","aria-label":"Redo",children:c.jsx(M1,{})}),c.jsx("button",{className:"icon-btn",onClick:()=>i.current?.click(),title:"Open project (Ctrl+O)",children:c.jsx(T1,{})}),c.jsx("button",{className:"icon-btn",onClick:()=>void Cu(),title:"Save project file (Ctrl+S)",children:c.jsx(C1,{})}),c.jsx("button",{className:"icon-btn",onClick:()=>p(!0),title:"Keyboard shortcuts (?)",children:"?"}),c.jsxs("button",{className:"btn primary",onClick:()=>m("export"),children:[c.jsx(Sd,{})," Export video"]})]}),c.jsx("input",{ref:s,type:"file",accept:"audio/*,.mp3,.wav,.flac,.ogg,.m4a,.aac,.opus",hidden:!0,onChange:x=>{x.target.files&&Mu(x.target.files),x.target.value=""}}),c.jsx("input",{ref:i,type:"file",accept:".canvasbeats,.json",hidden:!0,onChange:x=>{const y=x.target.files?.[0];y&&Ld(y),x.target.value=""}})]}),c.jsxs("main",{className:"main",children:[c.jsxs("div",{className:"stage-col",children:[c.jsx(hx,{}),c.jsx(vx,{}),c.jsx(px,{})]}),c.jsxs("aside",{className:"sidebar",children:[c.jsx("nav",{className:"tabs",children:gx.map(x=>c.jsx("button",{className:e===x.id?"on":"",onClick:()=>m(x.id),children:x.label},x.id))}),c.jsxs("div",{className:"tab-body",children:[e==="look"&&c.jsx(tx,{}),e==="audio"&&c.jsx(ox,{}),e==="scene"&&c.jsx(rx,{}),e==="elements"&&c.jsx(ax,{}),e==="text"&&c.jsx(ix,{}),e==="fx"&&c.jsx(ux,{}),e==="export"&&c.jsx(R1,{})]})]})]}),f&&c.jsx("div",{className:"modal-backdrop",onClick:()=>p(!1),children:c.jsxs("div",{className:"modal",onClick:x=>x.stopPropagation(),children:[c.jsx("h3",{children:"Keyboard shortcuts"}),c.jsxs("div",{className:"shortcuts",children:[c.jsx("kbd",{children:"Space"}),c.jsx("span",{children:"Play / pause"}),c.jsx("kbd",{children:"← →"}),c.jsx("span",{children:"Seek 5 s (Shift: 1 s)"}),c.jsx("kbd",{children:"Ctrl Z"}),c.jsx("span",{children:"Undo (Ctrl Shift Z / Ctrl Y: redo)"}),c.jsx("kbd",{children:"Ctrl S"}),c.jsx("span",{children:"Save project file"}),c.jsx("kbd",{children:"Ctrl O"}),c.jsx("span",{children:"Open project file"}),c.jsx("kbd",{children:"F"}),c.jsx("span",{children:"Fullscreen watch mode"}),c.jsx("kbd",{children:"?"}),c.jsx("span",{children:"This help"})]}),c.jsx("p",{className:"hint",children:"Drop audio, cover art, fonts, .lrc/.srt lyrics or .canvasbeats projects anywhere. Double-click a slider to reset it. Drag the yellow handles on the timeline to change the export range."}),c.jsx("button",{className:"btn ghost",onClick:()=>p(!1),children:"Close"})]})}),r&&c.jsx("div",{className:"drop-overlay",children:c.jsxs("div",{children:[c.jsx("b",{children:"Drop it"}),c.jsx("span",{children:"audio · cover art / images · fonts · .lrc / .srt lyrics · .canvasbeats projects"})]})}),n&&c.jsx("div",{className:`toast ${n.kind}${l?" show":""}`,children:n.text},n.id)]})}gd();Hh(document.getElementById("root")).render(c.jsx(mp.StrictMode,{children:c.jsx(Mx,{})}));export{js as E,As as F,bl as _,jg as s,pd as t};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = []
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}