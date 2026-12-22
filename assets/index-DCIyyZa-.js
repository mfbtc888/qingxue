(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))d(u);new MutationObserver(u=>{for(const p of u)if(p.type==="childList")for(const g of p.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&d(g)}).observe(document,{childList:!0,subtree:!0});function l(u){const p={};return u.integrity&&(p.integrity=u.integrity),u.referrerPolicy&&(p.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?p.credentials="include":u.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function d(u){if(u.ep)return;u.ep=!0;const p=l(u);fetch(u.href,p)}})();function up(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var $a={exports:{}},ir={},Fa={exports:{}},Ce={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fu;function Ff(){if(fu)return Ce;fu=1;var o=Symbol.for("react.element"),s=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),g=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),C=Symbol.iterator;function D(m){return m===null||typeof m!="object"?null:(m=C&&m[C]||m["@@iterator"],typeof m=="function"?m:null)}var H={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,I={};function O(m,A,L){this.props=m,this.context=A,this.refs=I,this.updater=L||H}O.prototype.isReactComponent={},O.prototype.setState=function(m,A){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,A,"setState")},O.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function Y(){}Y.prototype=O.prototype;function V(m,A,L){this.props=m,this.context=A,this.refs=I,this.updater=L||H}var P=V.prototype=new Y;P.constructor=V,_(P,O.prototype),P.isPureReactComponent=!0;var K=Array.isArray,M=Object.prototype.hasOwnProperty,U={current:null},q={key:!0,ref:!0,__self:!0,__source:!0};function W(m,A,L){var T,oe={},ge=null,ve=null;if(A!=null)for(T in A.ref!==void 0&&(ve=A.ref),A.key!==void 0&&(ge=""+A.key),A)M.call(A,T)&&!q.hasOwnProperty(T)&&(oe[T]=A[T]);var ie=arguments.length-2;if(ie===1)oe.children=L;else if(1<ie){for(var je=Array(ie),ze=0;ze<ie;ze++)je[ze]=arguments[ze+2];oe.children=je}if(m&&m.defaultProps)for(T in ie=m.defaultProps,ie)oe[T]===void 0&&(oe[T]=ie[T]);return{$$typeof:o,type:m,key:ge,ref:ve,props:oe,_owner:U.current}}function $(m,A){return{$$typeof:o,type:m.type,key:A,ref:m.ref,props:m.props,_owner:m._owner}}function J(m){return typeof m=="object"&&m!==null&&m.$$typeof===o}function ne(m){var A={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(L){return A[L]})}var re=/\/+/g;function he(m,A){return typeof m=="object"&&m!==null&&m.key!=null?ne(""+m.key):A.toString(36)}function te(m,A,L,T,oe){var ge=typeof m;(ge==="undefined"||ge==="boolean")&&(m=null);var ve=!1;if(m===null)ve=!0;else switch(ge){case"string":case"number":ve=!0;break;case"object":switch(m.$$typeof){case o:case s:ve=!0}}if(ve)return ve=m,oe=oe(ve),m=T===""?"."+he(ve,0):T,K(oe)?(L="",m!=null&&(L=m.replace(re,"$&/")+"/"),te(oe,A,L,"",function(ze){return ze})):oe!=null&&(J(oe)&&(oe=$(oe,L+(!oe.key||ve&&ve.key===oe.key?"":(""+oe.key).replace(re,"$&/")+"/")+m)),A.push(oe)),1;if(ve=0,T=T===""?".":T+":",K(m))for(var ie=0;ie<m.length;ie++){ge=m[ie];var je=T+he(ge,ie);ve+=te(ge,A,L,je,oe)}else if(je=D(m),typeof je=="function")for(m=je.call(m),ie=0;!(ge=m.next()).done;)ge=ge.value,je=T+he(ge,ie++),ve+=te(ge,A,L,je,oe);else if(ge==="object")throw A=String(m),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return ve}function se(m,A,L){if(m==null)return m;var T=[],oe=0;return te(m,T,"","",function(ge){return A.call(L,ge,oe++)}),T}function fe(m){if(m._status===-1){var A=m._result;A=A(),A.then(function(L){(m._status===0||m._status===-1)&&(m._status=1,m._result=L)},function(L){(m._status===0||m._status===-1)&&(m._status=2,m._result=L)}),m._status===-1&&(m._status=0,m._result=A)}if(m._status===1)return m._result.default;throw m._result}var X={current:null},z={transition:null},F={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:z,ReactCurrentOwner:U};function j(){throw Error("act(...) is not supported in production builds of React.")}return Ce.Children={map:se,forEach:function(m,A,L){se(m,function(){A.apply(this,arguments)},L)},count:function(m){var A=0;return se(m,function(){A++}),A},toArray:function(m){return se(m,function(A){return A})||[]},only:function(m){if(!J(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},Ce.Component=O,Ce.Fragment=l,Ce.Profiler=u,Ce.PureComponent=V,Ce.StrictMode=d,Ce.Suspense=y,Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,Ce.act=j,Ce.cloneElement=function(m,A,L){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var T=_({},m.props),oe=m.key,ge=m.ref,ve=m._owner;if(A!=null){if(A.ref!==void 0&&(ge=A.ref,ve=U.current),A.key!==void 0&&(oe=""+A.key),m.type&&m.type.defaultProps)var ie=m.type.defaultProps;for(je in A)M.call(A,je)&&!q.hasOwnProperty(je)&&(T[je]=A[je]===void 0&&ie!==void 0?ie[je]:A[je])}var je=arguments.length-2;if(je===1)T.children=L;else if(1<je){ie=Array(je);for(var ze=0;ze<je;ze++)ie[ze]=arguments[ze+2];T.children=ie}return{$$typeof:o,type:m.type,key:oe,ref:ge,props:T,_owner:ve}},Ce.createContext=function(m){return m={$$typeof:g,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:p,_context:m},m.Consumer=m},Ce.createElement=W,Ce.createFactory=function(m){var A=W.bind(null,m);return A.type=m,A},Ce.createRef=function(){return{current:null}},Ce.forwardRef=function(m){return{$$typeof:f,render:m}},Ce.isValidElement=J,Ce.lazy=function(m){return{$$typeof:v,_payload:{_status:-1,_result:m},_init:fe}},Ce.memo=function(m,A){return{$$typeof:w,type:m,compare:A===void 0?null:A}},Ce.startTransition=function(m){var A=z.transition;z.transition={};try{m()}finally{z.transition=A}},Ce.unstable_act=j,Ce.useCallback=function(m,A){return X.current.useCallback(m,A)},Ce.useContext=function(m){return X.current.useContext(m)},Ce.useDebugValue=function(){},Ce.useDeferredValue=function(m){return X.current.useDeferredValue(m)},Ce.useEffect=function(m,A){return X.current.useEffect(m,A)},Ce.useId=function(){return X.current.useId()},Ce.useImperativeHandle=function(m,A,L){return X.current.useImperativeHandle(m,A,L)},Ce.useInsertionEffect=function(m,A){return X.current.useInsertionEffect(m,A)},Ce.useLayoutEffect=function(m,A){return X.current.useLayoutEffect(m,A)},Ce.useMemo=function(m,A){return X.current.useMemo(m,A)},Ce.useReducer=function(m,A,L){return X.current.useReducer(m,A,L)},Ce.useRef=function(m){return X.current.useRef(m)},Ce.useState=function(m){return X.current.useState(m)},Ce.useSyncExternalStore=function(m,A,L){return X.current.useSyncExternalStore(m,A,L)},Ce.useTransition=function(){return X.current.useTransition()},Ce.version="18.3.1",Ce}var gu;function pl(){return gu||(gu=1,Fa.exports=Ff()),Fa.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mu;function qf(){if(mu)return ir;mu=1;var o=pl(),s=Symbol.for("react.element"),l=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,u=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function g(f,y,w){var v,C={},D=null,H=null;w!==void 0&&(D=""+w),y.key!==void 0&&(D=""+y.key),y.ref!==void 0&&(H=y.ref);for(v in y)d.call(y,v)&&!p.hasOwnProperty(v)&&(C[v]=y[v]);if(f&&f.defaultProps)for(v in y=f.defaultProps,y)C[v]===void 0&&(C[v]=y[v]);return{$$typeof:s,type:f,key:D,ref:H,props:C,_owner:u.current}}return ir.Fragment=l,ir.jsx=g,ir.jsxs=g,ir}var yu;function Uf(){return yu||(yu=1,$a.exports=qf()),$a.exports}var i=Uf(),S=pl();const Vf=up(S);var zo={},qa={exports:{}},yn={},Ua={exports:{}},Va={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xu;function Yf(){return xu||(xu=1,(function(o){function s(z,F){var j=z.length;z.push(F);e:for(;0<j;){var m=j-1>>>1,A=z[m];if(0<u(A,F))z[m]=F,z[j]=A,j=m;else break e}}function l(z){return z.length===0?null:z[0]}function d(z){if(z.length===0)return null;var F=z[0],j=z.pop();if(j!==F){z[0]=j;e:for(var m=0,A=z.length,L=A>>>1;m<L;){var T=2*(m+1)-1,oe=z[T],ge=T+1,ve=z[ge];if(0>u(oe,j))ge<A&&0>u(ve,oe)?(z[m]=ve,z[ge]=j,m=ge):(z[m]=oe,z[T]=j,m=T);else if(ge<A&&0>u(ve,j))z[m]=ve,z[ge]=j,m=ge;else break e}}return F}function u(z,F){var j=z.sortIndex-F.sortIndex;return j!==0?j:z.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;o.unstable_now=function(){return p.now()}}else{var g=Date,f=g.now();o.unstable_now=function(){return g.now()-f}}var y=[],w=[],v=1,C=null,D=3,H=!1,_=!1,I=!1,O=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,V=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(z){for(var F=l(w);F!==null;){if(F.callback===null)d(w);else if(F.startTime<=z)d(w),F.sortIndex=F.expirationTime,s(y,F);else break;F=l(w)}}function K(z){if(I=!1,P(z),!_)if(l(y)!==null)_=!0,fe(M);else{var F=l(w);F!==null&&X(K,F.startTime-z)}}function M(z,F){_=!1,I&&(I=!1,Y(W),W=-1),H=!0;var j=D;try{for(P(F),C=l(y);C!==null&&(!(C.expirationTime>F)||z&&!ne());){var m=C.callback;if(typeof m=="function"){C.callback=null,D=C.priorityLevel;var A=m(C.expirationTime<=F);F=o.unstable_now(),typeof A=="function"?C.callback=A:C===l(y)&&d(y),P(F)}else d(y);C=l(y)}if(C!==null)var L=!0;else{var T=l(w);T!==null&&X(K,T.startTime-F),L=!1}return L}finally{C=null,D=j,H=!1}}var U=!1,q=null,W=-1,$=5,J=-1;function ne(){return!(o.unstable_now()-J<$)}function re(){if(q!==null){var z=o.unstable_now();J=z;var F=!0;try{F=q(!0,z)}finally{F?he():(U=!1,q=null)}}else U=!1}var he;if(typeof V=="function")he=function(){V(re)};else if(typeof MessageChannel<"u"){var te=new MessageChannel,se=te.port2;te.port1.onmessage=re,he=function(){se.postMessage(null)}}else he=function(){O(re,0)};function fe(z){q=z,U||(U=!0,he())}function X(z,F){W=O(function(){z(o.unstable_now())},F)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(z){z.callback=null},o.unstable_continueExecution=function(){_||H||(_=!0,fe(M))},o.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<z?Math.floor(1e3/z):5},o.unstable_getCurrentPriorityLevel=function(){return D},o.unstable_getFirstCallbackNode=function(){return l(y)},o.unstable_next=function(z){switch(D){case 1:case 2:case 3:var F=3;break;default:F=D}var j=D;D=F;try{return z()}finally{D=j}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(z,F){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var j=D;D=z;try{return F()}finally{D=j}},o.unstable_scheduleCallback=function(z,F,j){var m=o.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?m+j:m):j=m,z){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=j+A,z={id:v++,callback:F,priorityLevel:z,startTime:j,expirationTime:A,sortIndex:-1},j>m?(z.sortIndex=j,s(w,z),l(y)===null&&z===l(w)&&(I?(Y(W),W=-1):I=!0,X(K,j-m))):(z.sortIndex=A,s(y,z),_||H||(_=!0,fe(M))),z},o.unstable_shouldYield=ne,o.unstable_wrapCallback=function(z){var F=D;return function(){var j=D;D=F;try{return z.apply(this,arguments)}finally{D=j}}}})(Va)),Va}var wu;function Qf(){return wu||(wu=1,Ua.exports=Yf()),Ua.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vu;function Kf(){if(vu)return yn;vu=1;var o=pl(),s=Qf();function l(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,u={};function p(e,n){g(e,n),g(e+"Capture",n)}function g(e,n){for(u[e]=n,e=0;e<n.length;e++)d.add(n[e])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),y=Object.prototype.hasOwnProperty,w=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},C={};function D(e){return y.call(C,e)?!0:y.call(v,e)?!1:w.test(e)?C[e]=!0:(v[e]=!0,!1)}function H(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function _(e,n,t,r){if(n===null||typeof n>"u"||H(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function I(e,n,t,r,a,c,h){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=c,this.removeEmptyString=h}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){O[e]=new I(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];O[n]=new I(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){O[e]=new I(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){O[e]=new I(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){O[e]=new I(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){O[e]=new I(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){O[e]=new I(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){O[e]=new I(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){O[e]=new I(e,5,!1,e.toLowerCase(),null,!1,!1)});var Y=/[\-:]([a-z])/g;function V(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Y,V);O[n]=new I(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Y,V);O[n]=new I(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Y,V);O[n]=new I(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){O[e]=new I(e,1,!1,e.toLowerCase(),null,!1,!1)}),O.xlinkHref=new I("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){O[e]=new I(e,1,!1,e.toLowerCase(),null,!0,!0)});function P(e,n,t,r){var a=O.hasOwnProperty(n)?O[n]:null;(a!==null?a.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(_(n,t,a,r)&&(t=null),r||a===null?D(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):a.mustUseProperty?e[a.propertyName]=t===null?a.type===3?!1:"":t:(n=a.attributeName,r=a.attributeNamespace,t===null?e.removeAttribute(n):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var K=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,M=Symbol.for("react.element"),U=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),J=Symbol.for("react.provider"),ne=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),te=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),z=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=z&&e[z]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,m;function A(e){if(m===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);m=n&&n[1]||""}return`
`+m+e}var L=!1;function T(e,n){if(!e||L)return"";L=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(R){var r=R}Reflect.construct(e,[],n)}else{try{n.call()}catch(R){r=R}e.call(n.prototype)}else{try{throw Error()}catch(R){r=R}e()}}catch(R){if(R&&r&&typeof R.stack=="string"){for(var a=R.stack.split(`
`),c=r.stack.split(`
`),h=a.length-1,x=c.length-1;1<=h&&0<=x&&a[h]!==c[x];)x--;for(;1<=h&&0<=x;h--,x--)if(a[h]!==c[x]){if(h!==1||x!==1)do if(h--,x--,0>x||a[h]!==c[x]){var k=`
`+a[h].replace(" at new "," at ");return e.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",e.displayName)),k}while(1<=h&&0<=x);break}}}finally{L=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?A(e):""}function oe(e){switch(e.tag){case 5:return A(e.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return e=T(e.type,!1),e;case 11:return e=T(e.type.render,!1),e;case 1:return e=T(e.type,!0),e;default:return""}}function ge(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case U:return"Portal";case $:return"Profiler";case W:return"StrictMode";case he:return"Suspense";case te:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ne:return(e.displayName||"Context")+".Consumer";case J:return(e._context.displayName||"Context")+".Provider";case re:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case se:return n=e.displayName||null,n!==null?n:ge(e.type)||"Memo";case fe:n=e._payload,e=e._init;try{return ge(e(n))}catch{}}return null}function ve(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(n);case 8:return n===W?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function ie(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function je(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ze(e){var n=je(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,c=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(h){r=""+h,c.call(this,h)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(h){r=""+h},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nn(e){e._valueTracker||(e._valueTracker=ze(e))}function xn(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=je(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function qe(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ae(e,n){var t=n.checked;return j({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Se(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=ie(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function le(e,n){n=n.checked,n!=null&&P(e,"checked",n,!1)}function ke(e,n){le(e,n);var t=ie(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Le(e,n.type,t):n.hasOwnProperty("defaultValue")&&Le(e,n.type,ie(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Ve(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Le(e,n,t){(n!=="number"||qe(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Me=Array.isArray;function wn(e,n,t,r){if(e=e.options,n){n={};for(var a=0;a<t.length;a++)n["$"+t[a]]=!0;for(t=0;t<e.length;t++)a=n.hasOwnProperty("$"+e[t].value),e[t].selected!==a&&(e[t].selected=a),a&&r&&(e[t].defaultSelected=!0)}else{for(t=""+ie(t),n=null,a=0;a<e.length;a++){if(e[a].value===t){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function tt(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(l(91));return j({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Sl(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(l(92));if(Me(t)){if(1<t.length)throw Error(l(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:ie(t)}}function Cl(e,n){var t=ie(n.value),r=ie(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function zl(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Nl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Zo(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Nl(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var yr,Hl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,a){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,a)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(yr=yr||document.createElement("div"),yr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=yr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function wi(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var vi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Vp=["Webkit","ms","Moz","O"];Object.keys(vi).forEach(function(e){Vp.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),vi[n]=vi[e]})});function Il(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||vi.hasOwnProperty(e)&&vi[e]?(""+n).trim():n+"px"}function Al(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=Il(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,a):e[t]=a}}var Yp=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function es(e,n){if(n){if(Yp[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(l(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(l(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(l(61))}if(n.style!=null&&typeof n.style!="object")throw Error(l(62))}}function ns(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ts=null;function is(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rs=null,Vt=null,Yt=null;function El(e){if(e=$i(e)){if(typeof rs!="function")throw Error(l(280));var n=e.stateNode;n&&(n=Wr(n),rs(e.stateNode,e.type,n))}}function Ll(e){Vt?Yt?Yt.push(e):Yt=[e]:Vt=e}function Dl(){if(Vt){var e=Vt,n=Yt;if(Yt=Vt=null,El(e),n)for(e=0;e<n.length;e++)El(n[e])}}function Tl(e,n){return e(n)}function Rl(){}var os=!1;function _l(e,n,t){if(os)return e(n,t);os=!0;try{return Tl(e,n,t)}finally{os=!1,(Vt!==null||Yt!==null)&&(Rl(),Dl())}}function ki(e,n){var t=e.stateNode;if(t===null)return null;var r=Wr(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(l(231,n,typeof t));return t}var ss=!1;if(f)try{var ji={};Object.defineProperty(ji,"passive",{get:function(){ss=!0}}),window.addEventListener("test",ji,ji),window.removeEventListener("test",ji,ji)}catch{ss=!1}function Qp(e,n,t,r,a,c,h,x,k){var R=Array.prototype.slice.call(arguments,3);try{n.apply(t,R)}catch(G){this.onError(G)}}var bi=!1,xr=null,wr=!1,as=null,Kp={onError:function(e){bi=!0,xr=e}};function Jp(e,n,t,r,a,c,h,x,k){bi=!1,xr=null,Qp.apply(Kp,arguments)}function Gp(e,n,t,r,a,c,h,x,k){if(Jp.apply(this,arguments),bi){if(bi){var R=xr;bi=!1,xr=null}else throw Error(l(198));wr||(wr=!0,as=R)}}function Nt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function Bl(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Ml(e){if(Nt(e)!==e)throw Error(l(188))}function Xp(e){var n=e.alternate;if(!n){if(n=Nt(e),n===null)throw Error(l(188));return n!==e?null:e}for(var t=e,r=n;;){var a=t.return;if(a===null)break;var c=a.alternate;if(c===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===c.child){for(c=a.child;c;){if(c===t)return Ml(a),e;if(c===r)return Ml(a),n;c=c.sibling}throw Error(l(188))}if(t.return!==r.return)t=a,r=c;else{for(var h=!1,x=a.child;x;){if(x===t){h=!0,t=a,r=c;break}if(x===r){h=!0,r=a,t=c;break}x=x.sibling}if(!h){for(x=c.child;x;){if(x===t){h=!0,t=c,r=a;break}if(x===r){h=!0,r=c,t=a;break}x=x.sibling}if(!h)throw Error(l(189))}}if(t.alternate!==r)throw Error(l(190))}if(t.tag!==3)throw Error(l(188));return t.stateNode.current===t?e:n}function Ol(e){return e=Xp(e),e!==null?Wl(e):null}function Wl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Wl(e);if(n!==null)return n;e=e.sibling}return null}var Pl=s.unstable_scheduleCallback,$l=s.unstable_cancelCallback,Zp=s.unstable_shouldYield,eh=s.unstable_requestPaint,$e=s.unstable_now,nh=s.unstable_getCurrentPriorityLevel,ls=s.unstable_ImmediatePriority,Fl=s.unstable_UserBlockingPriority,vr=s.unstable_NormalPriority,th=s.unstable_LowPriority,ql=s.unstable_IdlePriority,kr=null,Pn=null;function ih(e){if(Pn&&typeof Pn.onCommitFiberRoot=="function")try{Pn.onCommitFiberRoot(kr,e,void 0,(e.current.flags&128)===128)}catch{}}var Tn=Math.clz32?Math.clz32:sh,rh=Math.log,oh=Math.LN2;function sh(e){return e>>>=0,e===0?32:31-(rh(e)/oh|0)|0}var jr=64,br=4194304;function Si(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Sr(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,a=e.suspendedLanes,c=e.pingedLanes,h=t&268435455;if(h!==0){var x=h&~a;x!==0?r=Si(x):(c&=h,c!==0&&(r=Si(c)))}else h=t&~a,h!==0?r=Si(h):c!==0&&(r=Si(c));if(r===0)return 0;if(n!==0&&n!==r&&(n&a)===0&&(a=r&-r,c=n&-n,a>=c||a===16&&(c&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Tn(n),a=1<<t,r|=e[t],n&=~a;return r}function ah(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lh(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,c=e.pendingLanes;0<c;){var h=31-Tn(c),x=1<<h,k=a[h];k===-1?((x&t)===0||(x&r)!==0)&&(a[h]=ah(x,n)):k<=n&&(e.expiredLanes|=x),c&=~x}}function cs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ul(){var e=jr;return jr<<=1,(jr&4194240)===0&&(jr=64),e}function ds(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Ci(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Tn(n),e[n]=t}function ch(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var a=31-Tn(t),c=1<<a;n[a]=0,r[a]=-1,e[a]=-1,t&=~c}}function us(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Tn(t),a=1<<r;a&n|e[r]&n&&(e[r]|=n),t&=~a}}var Ee=0;function Vl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Yl,ps,Ql,Kl,Jl,hs=!1,Cr=[],it=null,rt=null,ot=null,zi=new Map,Ni=new Map,st=[],dh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gl(e,n){switch(e){case"focusin":case"focusout":it=null;break;case"dragenter":case"dragleave":rt=null;break;case"mouseover":case"mouseout":ot=null;break;case"pointerover":case"pointerout":zi.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ni.delete(n.pointerId)}}function Hi(e,n,t,r,a,c){return e===null||e.nativeEvent!==c?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:c,targetContainers:[a]},n!==null&&(n=$i(n),n!==null&&ps(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function uh(e,n,t,r,a){switch(n){case"focusin":return it=Hi(it,e,n,t,r,a),!0;case"dragenter":return rt=Hi(rt,e,n,t,r,a),!0;case"mouseover":return ot=Hi(ot,e,n,t,r,a),!0;case"pointerover":var c=a.pointerId;return zi.set(c,Hi(zi.get(c)||null,e,n,t,r,a)),!0;case"gotpointercapture":return c=a.pointerId,Ni.set(c,Hi(Ni.get(c)||null,e,n,t,r,a)),!0}return!1}function Xl(e){var n=Ht(e.target);if(n!==null){var t=Nt(n);if(t!==null){if(n=t.tag,n===13){if(n=Bl(t),n!==null){e.blockedOn=n,Jl(e.priority,function(){Ql(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=gs(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ts=r,t.target.dispatchEvent(r),ts=null}else return n=$i(t),n!==null&&ps(n),e.blockedOn=t,!1;n.shift()}return!0}function Zl(e,n,t){zr(e)&&t.delete(n)}function ph(){hs=!1,it!==null&&zr(it)&&(it=null),rt!==null&&zr(rt)&&(rt=null),ot!==null&&zr(ot)&&(ot=null),zi.forEach(Zl),Ni.forEach(Zl)}function Ii(e,n){e.blockedOn===n&&(e.blockedOn=null,hs||(hs=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,ph)))}function Ai(e){function n(a){return Ii(a,e)}if(0<Cr.length){Ii(Cr[0],e);for(var t=1;t<Cr.length;t++){var r=Cr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(it!==null&&Ii(it,e),rt!==null&&Ii(rt,e),ot!==null&&Ii(ot,e),zi.forEach(n),Ni.forEach(n),t=0;t<st.length;t++)r=st[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<st.length&&(t=st[0],t.blockedOn===null);)Xl(t),t.blockedOn===null&&st.shift()}var Qt=K.ReactCurrentBatchConfig,Nr=!0;function hh(e,n,t,r){var a=Ee,c=Qt.transition;Qt.transition=null;try{Ee=1,fs(e,n,t,r)}finally{Ee=a,Qt.transition=c}}function fh(e,n,t,r){var a=Ee,c=Qt.transition;Qt.transition=null;try{Ee=4,fs(e,n,t,r)}finally{Ee=a,Qt.transition=c}}function fs(e,n,t,r){if(Nr){var a=gs(e,n,t,r);if(a===null)Ls(e,n,r,Hr,t),Gl(e,r);else if(uh(a,e,n,t,r))r.stopPropagation();else if(Gl(e,r),n&4&&-1<dh.indexOf(e)){for(;a!==null;){var c=$i(a);if(c!==null&&Yl(c),c=gs(e,n,t,r),c===null&&Ls(e,n,r,Hr,t),c===a)break;a=c}a!==null&&r.stopPropagation()}else Ls(e,n,r,null,t)}}var Hr=null;function gs(e,n,t,r){if(Hr=null,e=is(r),e=Ht(e),e!==null)if(n=Nt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Bl(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Hr=e,null}function ec(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(nh()){case ls:return 1;case Fl:return 4;case vr:case th:return 16;case ql:return 536870912;default:return 16}default:return 16}}var at=null,ms=null,Ir=null;function nc(){if(Ir)return Ir;var e,n=ms,t=n.length,r,a="value"in at?at.value:at.textContent,c=a.length;for(e=0;e<t&&n[e]===a[e];e++);var h=t-e;for(r=1;r<=h&&n[t-r]===a[c-r];r++);return Ir=a.slice(e,1<r?1-r:void 0)}function Ar(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Er(){return!0}function tc(){return!1}function vn(e){function n(t,r,a,c,h){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=c,this.target=h,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(t=e[x],this[x]=t?t(c):c[x]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Er:tc,this.isPropagationStopped=tc,this}return j(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Er)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Er)},persist:function(){},isPersistent:Er}),n}var Kt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ys=vn(Kt),Ei=j({},Kt,{view:0,detail:0}),gh=vn(Ei),xs,ws,Li,Lr=j({},Ei,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ks,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Li&&(Li&&e.type==="mousemove"?(xs=e.screenX-Li.screenX,ws=e.screenY-Li.screenY):ws=xs=0,Li=e),xs)},movementY:function(e){return"movementY"in e?e.movementY:ws}}),ic=vn(Lr),mh=j({},Lr,{dataTransfer:0}),yh=vn(mh),xh=j({},Ei,{relatedTarget:0}),vs=vn(xh),wh=j({},Kt,{animationName:0,elapsedTime:0,pseudoElement:0}),vh=vn(wh),kh=j({},Kt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),jh=vn(kh),bh=j({},Kt,{data:0}),rc=vn(bh),Sh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ch={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Nh(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=zh[e])?!!n[e]:!1}function ks(){return Nh}var Hh=j({},Ei,{key:function(e){if(e.key){var n=Sh[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ar(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ch[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ks,charCode:function(e){return e.type==="keypress"?Ar(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ar(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ih=vn(Hh),Ah=j({},Lr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),oc=vn(Ah),Eh=j({},Ei,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ks}),Lh=vn(Eh),Dh=j({},Kt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Th=vn(Dh),Rh=j({},Lr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_h=vn(Rh),Bh=[9,13,27,32],js=f&&"CompositionEvent"in window,Di=null;f&&"documentMode"in document&&(Di=document.documentMode);var Mh=f&&"TextEvent"in window&&!Di,sc=f&&(!js||Di&&8<Di&&11>=Di),ac=" ",lc=!1;function cc(e,n){switch(e){case"keyup":return Bh.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jt=!1;function Oh(e,n){switch(e){case"compositionend":return dc(n);case"keypress":return n.which!==32?null:(lc=!0,ac);case"textInput":return e=n.data,e===ac&&lc?null:e;default:return null}}function Wh(e,n){if(Jt)return e==="compositionend"||!js&&cc(e,n)?(e=nc(),Ir=ms=at=null,Jt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return sc&&n.locale!=="ko"?null:n.data;default:return null}}var Ph={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Ph[e.type]:n==="textarea"}function pc(e,n,t,r){Ll(r),n=Br(n,"onChange"),0<n.length&&(t=new ys("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Ti=null,Ri=null;function $h(e){Ac(e,0)}function Dr(e){var n=ni(e);if(xn(n))return e}function Fh(e,n){if(e==="change")return n}var hc=!1;if(f){var bs;if(f){var Ss="oninput"in document;if(!Ss){var fc=document.createElement("div");fc.setAttribute("oninput","return;"),Ss=typeof fc.oninput=="function"}bs=Ss}else bs=!1;hc=bs&&(!document.documentMode||9<document.documentMode)}function gc(){Ti&&(Ti.detachEvent("onpropertychange",mc),Ri=Ti=null)}function mc(e){if(e.propertyName==="value"&&Dr(Ri)){var n=[];pc(n,Ri,e,is(e)),_l($h,n)}}function qh(e,n,t){e==="focusin"?(gc(),Ti=n,Ri=t,Ti.attachEvent("onpropertychange",mc)):e==="focusout"&&gc()}function Uh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dr(Ri)}function Vh(e,n){if(e==="click")return Dr(n)}function Yh(e,n){if(e==="input"||e==="change")return Dr(n)}function Qh(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Rn=typeof Object.is=="function"?Object.is:Qh;function _i(e,n){if(Rn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!y.call(n,a)||!Rn(e[a],n[a]))return!1}return!0}function yc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xc(e,n){var t=yc(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=yc(t)}}function wc(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?wc(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function vc(){for(var e=window,n=qe();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=qe(e.document)}return n}function Cs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Kh(e){var n=vc(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&wc(t.ownerDocument.documentElement,t)){if(r!==null&&Cs(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=t.textContent.length,c=Math.min(r.start,a);r=r.end===void 0?c:Math.min(r.end,a),!e.extend&&c>r&&(a=r,r=c,c=a),a=xc(t,c);var h=xc(t,r);a&&h&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==h.node||e.focusOffset!==h.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),c>r?(e.addRange(n),e.extend(h.node,h.offset)):(n.setEnd(h.node,h.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Jh=f&&"documentMode"in document&&11>=document.documentMode,Gt=null,zs=null,Bi=null,Ns=!1;function kc(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ns||Gt==null||Gt!==qe(r)||(r=Gt,"selectionStart"in r&&Cs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bi&&_i(Bi,r)||(Bi=r,r=Br(zs,"onSelect"),0<r.length&&(n=new ys("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Gt)))}function Tr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Xt={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionend:Tr("Transition","TransitionEnd")},Hs={},jc={};f&&(jc=document.createElement("div").style,"AnimationEvent"in window||(delete Xt.animationend.animation,delete Xt.animationiteration.animation,delete Xt.animationstart.animation),"TransitionEvent"in window||delete Xt.transitionend.transition);function Rr(e){if(Hs[e])return Hs[e];if(!Xt[e])return e;var n=Xt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in jc)return Hs[e]=n[t];return e}var bc=Rr("animationend"),Sc=Rr("animationiteration"),Cc=Rr("animationstart"),zc=Rr("transitionend"),Nc=new Map,Hc="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lt(e,n){Nc.set(e,n),p(n,[e])}for(var Is=0;Is<Hc.length;Is++){var As=Hc[Is],Gh=As.toLowerCase(),Xh=As[0].toUpperCase()+As.slice(1);lt(Gh,"on"+Xh)}lt(bc,"onAnimationEnd"),lt(Sc,"onAnimationIteration"),lt(Cc,"onAnimationStart"),lt("dblclick","onDoubleClick"),lt("focusin","onFocus"),lt("focusout","onBlur"),lt(zc,"onTransitionEnd"),g("onMouseEnter",["mouseout","mouseover"]),g("onMouseLeave",["mouseout","mouseover"]),g("onPointerEnter",["pointerout","pointerover"]),g("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zh=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mi));function Ic(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Gp(r,n,void 0,e),e.currentTarget=null}function Ac(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],a=r.event;r=r.listeners;e:{var c=void 0;if(n)for(var h=r.length-1;0<=h;h--){var x=r[h],k=x.instance,R=x.currentTarget;if(x=x.listener,k!==c&&a.isPropagationStopped())break e;Ic(a,x,R),c=k}else for(h=0;h<r.length;h++){if(x=r[h],k=x.instance,R=x.currentTarget,x=x.listener,k!==c&&a.isPropagationStopped())break e;Ic(a,x,R),c=k}}}if(wr)throw e=as,wr=!1,as=null,e}function Re(e,n){var t=n[Ms];t===void 0&&(t=n[Ms]=new Set);var r=e+"__bubble";t.has(r)||(Ec(n,e,2,!1),t.add(r))}function Es(e,n,t){var r=0;n&&(r|=4),Ec(t,e,r,n)}var _r="_reactListening"+Math.random().toString(36).slice(2);function Oi(e){if(!e[_r]){e[_r]=!0,d.forEach(function(t){t!=="selectionchange"&&(Zh.has(t)||Es(t,!1,e),Es(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[_r]||(n[_r]=!0,Es("selectionchange",!1,n))}}function Ec(e,n,t,r){switch(ec(n)){case 1:var a=hh;break;case 4:a=fh;break;default:a=fs}t=a.bind(null,n,t,e),a=void 0,!ss||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,t,{capture:!0,passive:a}):e.addEventListener(n,t,!0):a!==void 0?e.addEventListener(n,t,{passive:a}):e.addEventListener(n,t,!1)}function Ls(e,n,t,r,a){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var h=r.tag;if(h===3||h===4){var x=r.stateNode.containerInfo;if(x===a||x.nodeType===8&&x.parentNode===a)break;if(h===4)for(h=r.return;h!==null;){var k=h.tag;if((k===3||k===4)&&(k=h.stateNode.containerInfo,k===a||k.nodeType===8&&k.parentNode===a))return;h=h.return}for(;x!==null;){if(h=Ht(x),h===null)return;if(k=h.tag,k===5||k===6){r=c=h;continue e}x=x.parentNode}}r=r.return}_l(function(){var R=c,G=is(t),Z=[];e:{var Q=Nc.get(e);if(Q!==void 0){var ae=ys,de=e;switch(e){case"keypress":if(Ar(t)===0)break e;case"keydown":case"keyup":ae=Ih;break;case"focusin":de="focus",ae=vs;break;case"focusout":de="blur",ae=vs;break;case"beforeblur":case"afterblur":ae=vs;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ae=ic;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ae=yh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ae=Lh;break;case bc:case Sc:case Cc:ae=vh;break;case zc:ae=Th;break;case"scroll":ae=gh;break;case"wheel":ae=_h;break;case"copy":case"cut":case"paste":ae=jh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ae=oc}var ue=(n&4)!==0,Fe=!ue&&e==="scroll",N=ue?Q!==null?Q+"Capture":null:Q;ue=[];for(var b=R,E;b!==null;){E=b;var ee=E.stateNode;if(E.tag===5&&ee!==null&&(E=ee,N!==null&&(ee=ki(b,N),ee!=null&&ue.push(Wi(b,ee,E)))),Fe)break;b=b.return}0<ue.length&&(Q=new ae(Q,de,null,t,G),Z.push({event:Q,listeners:ue}))}}if((n&7)===0){e:{if(Q=e==="mouseover"||e==="pointerover",ae=e==="mouseout"||e==="pointerout",Q&&t!==ts&&(de=t.relatedTarget||t.fromElement)&&(Ht(de)||de[Yn]))break e;if((ae||Q)&&(Q=G.window===G?G:(Q=G.ownerDocument)?Q.defaultView||Q.parentWindow:window,ae?(de=t.relatedTarget||t.toElement,ae=R,de=de?Ht(de):null,de!==null&&(Fe=Nt(de),de!==Fe||de.tag!==5&&de.tag!==6)&&(de=null)):(ae=null,de=R),ae!==de)){if(ue=ic,ee="onMouseLeave",N="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(ue=oc,ee="onPointerLeave",N="onPointerEnter",b="pointer"),Fe=ae==null?Q:ni(ae),E=de==null?Q:ni(de),Q=new ue(ee,b+"leave",ae,t,G),Q.target=Fe,Q.relatedTarget=E,ee=null,Ht(G)===R&&(ue=new ue(N,b+"enter",de,t,G),ue.target=E,ue.relatedTarget=Fe,ee=ue),Fe=ee,ae&&de)n:{for(ue=ae,N=de,b=0,E=ue;E;E=Zt(E))b++;for(E=0,ee=N;ee;ee=Zt(ee))E++;for(;0<b-E;)ue=Zt(ue),b--;for(;0<E-b;)N=Zt(N),E--;for(;b--;){if(ue===N||N!==null&&ue===N.alternate)break n;ue=Zt(ue),N=Zt(N)}ue=null}else ue=null;ae!==null&&Lc(Z,Q,ae,ue,!1),de!==null&&Fe!==null&&Lc(Z,Fe,de,ue,!0)}}e:{if(Q=R?ni(R):window,ae=Q.nodeName&&Q.nodeName.toLowerCase(),ae==="select"||ae==="input"&&Q.type==="file")var pe=Fh;else if(uc(Q))if(hc)pe=Yh;else{pe=Uh;var xe=qh}else(ae=Q.nodeName)&&ae.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(pe=Vh);if(pe&&(pe=pe(e,R))){pc(Z,pe,t,G);break e}xe&&xe(e,Q,R),e==="focusout"&&(xe=Q._wrapperState)&&xe.controlled&&Q.type==="number"&&Le(Q,"number",Q.value)}switch(xe=R?ni(R):window,e){case"focusin":(uc(xe)||xe.contentEditable==="true")&&(Gt=xe,zs=R,Bi=null);break;case"focusout":Bi=zs=Gt=null;break;case"mousedown":Ns=!0;break;case"contextmenu":case"mouseup":case"dragend":Ns=!1,kc(Z,t,G);break;case"selectionchange":if(Jh)break;case"keydown":case"keyup":kc(Z,t,G)}var we;if(js)e:{switch(e){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else Jt?cc(e,t)&&(be="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(be="onCompositionStart");be&&(sc&&t.locale!=="ko"&&(Jt||be!=="onCompositionStart"?be==="onCompositionEnd"&&Jt&&(we=nc()):(at=G,ms="value"in at?at.value:at.textContent,Jt=!0)),xe=Br(R,be),0<xe.length&&(be=new rc(be,e,null,t,G),Z.push({event:be,listeners:xe}),we?be.data=we:(we=dc(t),we!==null&&(be.data=we)))),(we=Mh?Oh(e,t):Wh(e,t))&&(R=Br(R,"onBeforeInput"),0<R.length&&(G=new rc("onBeforeInput","beforeinput",null,t,G),Z.push({event:G,listeners:R}),G.data=we))}Ac(Z,n)})}function Wi(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Br(e,n){for(var t=n+"Capture",r=[];e!==null;){var a=e,c=a.stateNode;a.tag===5&&c!==null&&(a=c,c=ki(e,t),c!=null&&r.unshift(Wi(e,c,a)),c=ki(e,n),c!=null&&r.push(Wi(e,c,a))),e=e.return}return r}function Zt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Lc(e,n,t,r,a){for(var c=n._reactName,h=[];t!==null&&t!==r;){var x=t,k=x.alternate,R=x.stateNode;if(k!==null&&k===r)break;x.tag===5&&R!==null&&(x=R,a?(k=ki(t,c),k!=null&&h.unshift(Wi(t,k,x))):a||(k=ki(t,c),k!=null&&h.push(Wi(t,k,x)))),t=t.return}h.length!==0&&e.push({event:n,listeners:h})}var ef=/\r\n?/g,nf=/\u0000|\uFFFD/g;function Dc(e){return(typeof e=="string"?e:""+e).replace(ef,`
`).replace(nf,"")}function Mr(e,n,t){if(n=Dc(n),Dc(e)!==n&&t)throw Error(l(425))}function Or(){}var Ds=null,Ts=null;function Rs(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var _s=typeof setTimeout=="function"?setTimeout:void 0,tf=typeof clearTimeout=="function"?clearTimeout:void 0,Tc=typeof Promise=="function"?Promise:void 0,rf=typeof queueMicrotask=="function"?queueMicrotask:typeof Tc<"u"?function(e){return Tc.resolve(null).then(e).catch(of)}:_s;function of(e){setTimeout(function(){throw e})}function Bs(e,n){var t=n,r=0;do{var a=t.nextSibling;if(e.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){e.removeChild(a),Ai(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);Ai(n)}function ct(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function Rc(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var ei=Math.random().toString(36).slice(2),$n="__reactFiber$"+ei,Pi="__reactProps$"+ei,Yn="__reactContainer$"+ei,Ms="__reactEvents$"+ei,sf="__reactListeners$"+ei,af="__reactHandles$"+ei;function Ht(e){var n=e[$n];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Yn]||t[$n]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Rc(e);e!==null;){if(t=e[$n])return t;e=Rc(e)}return n}e=t,t=e.parentNode}return null}function $i(e){return e=e[$n]||e[Yn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ni(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(l(33))}function Wr(e){return e[Pi]||null}var Os=[],ti=-1;function dt(e){return{current:e}}function _e(e){0>ti||(e.current=Os[ti],Os[ti]=null,ti--)}function Te(e,n){ti++,Os[ti]=e.current,e.current=n}var ut={},tn=dt(ut),pn=dt(!1),It=ut;function ii(e,n){var t=e.type.contextTypes;if(!t)return ut;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var a={},c;for(c in t)a[c]=n[c];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function hn(e){return e=e.childContextTypes,e!=null}function Pr(){_e(pn),_e(tn)}function _c(e,n,t){if(tn.current!==ut)throw Error(l(168));Te(tn,n),Te(pn,t)}function Bc(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in n))throw Error(l(108,ve(e)||"Unknown",a));return j({},t,r)}function $r(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ut,It=tn.current,Te(tn,e),Te(pn,pn.current),!0}function Mc(e,n,t){var r=e.stateNode;if(!r)throw Error(l(169));t?(e=Bc(e,n,It),r.__reactInternalMemoizedMergedChildContext=e,_e(pn),_e(tn),Te(tn,e)):_e(pn),Te(pn,t)}var Qn=null,Fr=!1,Ws=!1;function Oc(e){Qn===null?Qn=[e]:Qn.push(e)}function lf(e){Fr=!0,Oc(e)}function pt(){if(!Ws&&Qn!==null){Ws=!0;var e=0,n=Ee;try{var t=Qn;for(Ee=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Qn=null,Fr=!1}catch(a){throw Qn!==null&&(Qn=Qn.slice(e+1)),Pl(ls,pt),a}finally{Ee=n,Ws=!1}}return null}var ri=[],oi=0,qr=null,Ur=0,Sn=[],Cn=0,At=null,Kn=1,Jn="";function Et(e,n){ri[oi++]=Ur,ri[oi++]=qr,qr=e,Ur=n}function Wc(e,n,t){Sn[Cn++]=Kn,Sn[Cn++]=Jn,Sn[Cn++]=At,At=e;var r=Kn;e=Jn;var a=32-Tn(r)-1;r&=~(1<<a),t+=1;var c=32-Tn(n)+a;if(30<c){var h=a-a%5;c=(r&(1<<h)-1).toString(32),r>>=h,a-=h,Kn=1<<32-Tn(n)+a|t<<a|r,Jn=c+e}else Kn=1<<c|t<<a|r,Jn=e}function Ps(e){e.return!==null&&(Et(e,1),Wc(e,1,0))}function $s(e){for(;e===qr;)qr=ri[--oi],ri[oi]=null,Ur=ri[--oi],ri[oi]=null;for(;e===At;)At=Sn[--Cn],Sn[Cn]=null,Jn=Sn[--Cn],Sn[Cn]=null,Kn=Sn[--Cn],Sn[Cn]=null}var kn=null,jn=null,Be=!1,_n=null;function Pc(e,n){var t=In(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function $c(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,kn=e,jn=ct(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,kn=e,jn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=At!==null?{id:Kn,overflow:Jn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=In(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,kn=e,jn=null,!0):!1;default:return!1}}function Fs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function qs(e){if(Be){var n=jn;if(n){var t=n;if(!$c(e,n)){if(Fs(e))throw Error(l(418));n=ct(t.nextSibling);var r=kn;n&&$c(e,n)?Pc(r,t):(e.flags=e.flags&-4097|2,Be=!1,kn=e)}}else{if(Fs(e))throw Error(l(418));e.flags=e.flags&-4097|2,Be=!1,kn=e}}}function Fc(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;kn=e}function Vr(e){if(e!==kn)return!1;if(!Be)return Fc(e),Be=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Rs(e.type,e.memoizedProps)),n&&(n=jn)){if(Fs(e))throw qc(),Error(l(418));for(;n;)Pc(e,n),n=ct(n.nextSibling)}if(Fc(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(l(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){jn=ct(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}jn=null}}else jn=kn?ct(e.stateNode.nextSibling):null;return!0}function qc(){for(var e=jn;e;)e=ct(e.nextSibling)}function si(){jn=kn=null,Be=!1}function Us(e){_n===null?_n=[e]:_n.push(e)}var cf=K.ReactCurrentBatchConfig;function Fi(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(l(309));var r=t.stateNode}if(!r)throw Error(l(147,e));var a=r,c=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===c?n.ref:(n=function(h){var x=a.refs;h===null?delete x[c]:x[c]=h},n._stringRef=c,n)}if(typeof e!="string")throw Error(l(284));if(!t._owner)throw Error(l(290,e))}return e}function Yr(e,n){throw e=Object.prototype.toString.call(n),Error(l(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function Uc(e){var n=e._init;return n(e._payload)}function Vc(e){function n(N,b){if(e){var E=N.deletions;E===null?(N.deletions=[b],N.flags|=16):E.push(b)}}function t(N,b){if(!e)return null;for(;b!==null;)n(N,b),b=b.sibling;return null}function r(N,b){for(N=new Map;b!==null;)b.key!==null?N.set(b.key,b):N.set(b.index,b),b=b.sibling;return N}function a(N,b){return N=vt(N,b),N.index=0,N.sibling=null,N}function c(N,b,E){return N.index=E,e?(E=N.alternate,E!==null?(E=E.index,E<b?(N.flags|=2,b):E):(N.flags|=2,b)):(N.flags|=1048576,b)}function h(N){return e&&N.alternate===null&&(N.flags|=2),N}function x(N,b,E,ee){return b===null||b.tag!==6?(b=_a(E,N.mode,ee),b.return=N,b):(b=a(b,E),b.return=N,b)}function k(N,b,E,ee){var pe=E.type;return pe===q?G(N,b,E.props.children,ee,E.key):b!==null&&(b.elementType===pe||typeof pe=="object"&&pe!==null&&pe.$$typeof===fe&&Uc(pe)===b.type)?(ee=a(b,E.props),ee.ref=Fi(N,b,E),ee.return=N,ee):(ee=xo(E.type,E.key,E.props,null,N.mode,ee),ee.ref=Fi(N,b,E),ee.return=N,ee)}function R(N,b,E,ee){return b===null||b.tag!==4||b.stateNode.containerInfo!==E.containerInfo||b.stateNode.implementation!==E.implementation?(b=Ba(E,N.mode,ee),b.return=N,b):(b=a(b,E.children||[]),b.return=N,b)}function G(N,b,E,ee,pe){return b===null||b.tag!==7?(b=Ot(E,N.mode,ee,pe),b.return=N,b):(b=a(b,E),b.return=N,b)}function Z(N,b,E){if(typeof b=="string"&&b!==""||typeof b=="number")return b=_a(""+b,N.mode,E),b.return=N,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case M:return E=xo(b.type,b.key,b.props,null,N.mode,E),E.ref=Fi(N,null,b),E.return=N,E;case U:return b=Ba(b,N.mode,E),b.return=N,b;case fe:var ee=b._init;return Z(N,ee(b._payload),E)}if(Me(b)||F(b))return b=Ot(b,N.mode,E,null),b.return=N,b;Yr(N,b)}return null}function Q(N,b,E,ee){var pe=b!==null?b.key:null;if(typeof E=="string"&&E!==""||typeof E=="number")return pe!==null?null:x(N,b,""+E,ee);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case M:return E.key===pe?k(N,b,E,ee):null;case U:return E.key===pe?R(N,b,E,ee):null;case fe:return pe=E._init,Q(N,b,pe(E._payload),ee)}if(Me(E)||F(E))return pe!==null?null:G(N,b,E,ee,null);Yr(N,E)}return null}function ae(N,b,E,ee,pe){if(typeof ee=="string"&&ee!==""||typeof ee=="number")return N=N.get(E)||null,x(b,N,""+ee,pe);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case M:return N=N.get(ee.key===null?E:ee.key)||null,k(b,N,ee,pe);case U:return N=N.get(ee.key===null?E:ee.key)||null,R(b,N,ee,pe);case fe:var xe=ee._init;return ae(N,b,E,xe(ee._payload),pe)}if(Me(ee)||F(ee))return N=N.get(E)||null,G(b,N,ee,pe,null);Yr(b,ee)}return null}function de(N,b,E,ee){for(var pe=null,xe=null,we=b,be=b=0,Xe=null;we!==null&&be<E.length;be++){we.index>be?(Xe=we,we=null):Xe=we.sibling;var Ie=Q(N,we,E[be],ee);if(Ie===null){we===null&&(we=Xe);break}e&&we&&Ie.alternate===null&&n(N,we),b=c(Ie,b,be),xe===null?pe=Ie:xe.sibling=Ie,xe=Ie,we=Xe}if(be===E.length)return t(N,we),Be&&Et(N,be),pe;if(we===null){for(;be<E.length;be++)we=Z(N,E[be],ee),we!==null&&(b=c(we,b,be),xe===null?pe=we:xe.sibling=we,xe=we);return Be&&Et(N,be),pe}for(we=r(N,we);be<E.length;be++)Xe=ae(we,N,be,E[be],ee),Xe!==null&&(e&&Xe.alternate!==null&&we.delete(Xe.key===null?be:Xe.key),b=c(Xe,b,be),xe===null?pe=Xe:xe.sibling=Xe,xe=Xe);return e&&we.forEach(function(kt){return n(N,kt)}),Be&&Et(N,be),pe}function ue(N,b,E,ee){var pe=F(E);if(typeof pe!="function")throw Error(l(150));if(E=pe.call(E),E==null)throw Error(l(151));for(var xe=pe=null,we=b,be=b=0,Xe=null,Ie=E.next();we!==null&&!Ie.done;be++,Ie=E.next()){we.index>be?(Xe=we,we=null):Xe=we.sibling;var kt=Q(N,we,Ie.value,ee);if(kt===null){we===null&&(we=Xe);break}e&&we&&kt.alternate===null&&n(N,we),b=c(kt,b,be),xe===null?pe=kt:xe.sibling=kt,xe=kt,we=Xe}if(Ie.done)return t(N,we),Be&&Et(N,be),pe;if(we===null){for(;!Ie.done;be++,Ie=E.next())Ie=Z(N,Ie.value,ee),Ie!==null&&(b=c(Ie,b,be),xe===null?pe=Ie:xe.sibling=Ie,xe=Ie);return Be&&Et(N,be),pe}for(we=r(N,we);!Ie.done;be++,Ie=E.next())Ie=ae(we,N,be,Ie.value,ee),Ie!==null&&(e&&Ie.alternate!==null&&we.delete(Ie.key===null?be:Ie.key),b=c(Ie,b,be),xe===null?pe=Ie:xe.sibling=Ie,xe=Ie);return e&&we.forEach(function($f){return n(N,$f)}),Be&&Et(N,be),pe}function Fe(N,b,E,ee){if(typeof E=="object"&&E!==null&&E.type===q&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case M:e:{for(var pe=E.key,xe=b;xe!==null;){if(xe.key===pe){if(pe=E.type,pe===q){if(xe.tag===7){t(N,xe.sibling),b=a(xe,E.props.children),b.return=N,N=b;break e}}else if(xe.elementType===pe||typeof pe=="object"&&pe!==null&&pe.$$typeof===fe&&Uc(pe)===xe.type){t(N,xe.sibling),b=a(xe,E.props),b.ref=Fi(N,xe,E),b.return=N,N=b;break e}t(N,xe);break}else n(N,xe);xe=xe.sibling}E.type===q?(b=Ot(E.props.children,N.mode,ee,E.key),b.return=N,N=b):(ee=xo(E.type,E.key,E.props,null,N.mode,ee),ee.ref=Fi(N,b,E),ee.return=N,N=ee)}return h(N);case U:e:{for(xe=E.key;b!==null;){if(b.key===xe)if(b.tag===4&&b.stateNode.containerInfo===E.containerInfo&&b.stateNode.implementation===E.implementation){t(N,b.sibling),b=a(b,E.children||[]),b.return=N,N=b;break e}else{t(N,b);break}else n(N,b);b=b.sibling}b=Ba(E,N.mode,ee),b.return=N,N=b}return h(N);case fe:return xe=E._init,Fe(N,b,xe(E._payload),ee)}if(Me(E))return de(N,b,E,ee);if(F(E))return ue(N,b,E,ee);Yr(N,E)}return typeof E=="string"&&E!==""||typeof E=="number"?(E=""+E,b!==null&&b.tag===6?(t(N,b.sibling),b=a(b,E),b.return=N,N=b):(t(N,b),b=_a(E,N.mode,ee),b.return=N,N=b),h(N)):t(N,b)}return Fe}var ai=Vc(!0),Yc=Vc(!1),Qr=dt(null),Kr=null,li=null,Vs=null;function Ys(){Vs=li=Kr=null}function Qs(e){var n=Qr.current;_e(Qr),e._currentValue=n}function Ks(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function ci(e,n){Kr=e,Vs=li=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(fn=!0),e.firstContext=null)}function zn(e){var n=e._currentValue;if(Vs!==e)if(e={context:e,memoizedValue:n,next:null},li===null){if(Kr===null)throw Error(l(308));li=e,Kr.dependencies={lanes:0,firstContext:e}}else li=li.next=e;return n}var Lt=null;function Js(e){Lt===null?Lt=[e]:Lt.push(e)}function Qc(e,n,t,r){var a=n.interleaved;return a===null?(t.next=t,Js(n)):(t.next=a.next,a.next=t),n.interleaved=t,Gn(e,r)}function Gn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var ht=!1;function Gs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Xn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function ft(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,Gn(e,t)}return a=r.interleaved,a===null?(n.next=n,Js(r)):(n.next=a.next,a.next=n),r.interleaved=n,Gn(e,t)}function Jr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,us(e,t)}}function Jc(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,c=null;if(t=t.firstBaseUpdate,t!==null){do{var h={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};c===null?a=c=h:c=c.next=h,t=t.next}while(t!==null);c===null?a=c=n:c=c.next=n}else a=c=n;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:c,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Gr(e,n,t,r){var a=e.updateQueue;ht=!1;var c=a.firstBaseUpdate,h=a.lastBaseUpdate,x=a.shared.pending;if(x!==null){a.shared.pending=null;var k=x,R=k.next;k.next=null,h===null?c=R:h.next=R,h=k;var G=e.alternate;G!==null&&(G=G.updateQueue,x=G.lastBaseUpdate,x!==h&&(x===null?G.firstBaseUpdate=R:x.next=R,G.lastBaseUpdate=k))}if(c!==null){var Z=a.baseState;h=0,G=R=k=null,x=c;do{var Q=x.lane,ae=x.eventTime;if((r&Q)===Q){G!==null&&(G=G.next={eventTime:ae,lane:0,tag:x.tag,payload:x.payload,callback:x.callback,next:null});e:{var de=e,ue=x;switch(Q=n,ae=t,ue.tag){case 1:if(de=ue.payload,typeof de=="function"){Z=de.call(ae,Z,Q);break e}Z=de;break e;case 3:de.flags=de.flags&-65537|128;case 0:if(de=ue.payload,Q=typeof de=="function"?de.call(ae,Z,Q):de,Q==null)break e;Z=j({},Z,Q);break e;case 2:ht=!0}}x.callback!==null&&x.lane!==0&&(e.flags|=64,Q=a.effects,Q===null?a.effects=[x]:Q.push(x))}else ae={eventTime:ae,lane:Q,tag:x.tag,payload:x.payload,callback:x.callback,next:null},G===null?(R=G=ae,k=Z):G=G.next=ae,h|=Q;if(x=x.next,x===null){if(x=a.shared.pending,x===null)break;Q=x,x=Q.next,Q.next=null,a.lastBaseUpdate=Q,a.shared.pending=null}}while(!0);if(G===null&&(k=Z),a.baseState=k,a.firstBaseUpdate=R,a.lastBaseUpdate=G,n=a.shared.interleaved,n!==null){a=n;do h|=a.lane,a=a.next;while(a!==n)}else c===null&&(a.shared.lanes=0);Rt|=h,e.lanes=h,e.memoizedState=Z}}function Gc(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(l(191,a));a.call(r)}}}var qi={},Fn=dt(qi),Ui=dt(qi),Vi=dt(qi);function Dt(e){if(e===qi)throw Error(l(174));return e}function Xs(e,n){switch(Te(Vi,n),Te(Ui,e),Te(Fn,qi),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Zo(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Zo(n,e)}_e(Fn),Te(Fn,n)}function di(){_e(Fn),_e(Ui),_e(Vi)}function Xc(e){Dt(Vi.current);var n=Dt(Fn.current),t=Zo(n,e.type);n!==t&&(Te(Ui,e),Te(Fn,t))}function Zs(e){Ui.current===e&&(_e(Fn),_e(Ui))}var Oe=dt(0);function Xr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ea=[];function na(){for(var e=0;e<ea.length;e++)ea[e]._workInProgressVersionPrimary=null;ea.length=0}var Zr=K.ReactCurrentDispatcher,ta=K.ReactCurrentBatchConfig,Tt=0,We=null,Ye=null,Je=null,eo=!1,Yi=!1,Qi=0,df=0;function rn(){throw Error(l(321))}function ia(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Rn(e[t],n[t]))return!1;return!0}function ra(e,n,t,r,a,c){if(Tt=c,We=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Zr.current=e===null||e.memoizedState===null?ff:gf,e=t(r,a),Yi){c=0;do{if(Yi=!1,Qi=0,25<=c)throw Error(l(301));c+=1,Je=Ye=null,n.updateQueue=null,Zr.current=mf,e=t(r,a)}while(Yi)}if(Zr.current=io,n=Ye!==null&&Ye.next!==null,Tt=0,Je=Ye=We=null,eo=!1,n)throw Error(l(300));return e}function oa(){var e=Qi!==0;return Qi=0,e}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?We.memoizedState=Je=e:Je=Je.next=e,Je}function Nn(){if(Ye===null){var e=We.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var n=Je===null?We.memoizedState:Je.next;if(n!==null)Je=n,Ye=e;else{if(e===null)throw Error(l(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},Je===null?We.memoizedState=Je=e:Je=Je.next=e}return Je}function Ki(e,n){return typeof n=="function"?n(e):n}function sa(e){var n=Nn(),t=n.queue;if(t===null)throw Error(l(311));t.lastRenderedReducer=e;var r=Ye,a=r.baseQueue,c=t.pending;if(c!==null){if(a!==null){var h=a.next;a.next=c.next,c.next=h}r.baseQueue=a=c,t.pending=null}if(a!==null){c=a.next,r=r.baseState;var x=h=null,k=null,R=c;do{var G=R.lane;if((Tt&G)===G)k!==null&&(k=k.next={lane:0,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),r=R.hasEagerState?R.eagerState:e(r,R.action);else{var Z={lane:G,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null};k===null?(x=k=Z,h=r):k=k.next=Z,We.lanes|=G,Rt|=G}R=R.next}while(R!==null&&R!==c);k===null?h=r:k.next=x,Rn(r,n.memoizedState)||(fn=!0),n.memoizedState=r,n.baseState=h,n.baseQueue=k,t.lastRenderedState=r}if(e=t.interleaved,e!==null){a=e;do c=a.lane,We.lanes|=c,Rt|=c,a=a.next;while(a!==e)}else a===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function aa(e){var n=Nn(),t=n.queue;if(t===null)throw Error(l(311));t.lastRenderedReducer=e;var r=t.dispatch,a=t.pending,c=n.memoizedState;if(a!==null){t.pending=null;var h=a=a.next;do c=e(c,h.action),h=h.next;while(h!==a);Rn(c,n.memoizedState)||(fn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),t.lastRenderedState=c}return[c,r]}function Zc(){}function ed(e,n){var t=We,r=Nn(),a=n(),c=!Rn(r.memoizedState,a);if(c&&(r.memoizedState=a,fn=!0),r=r.queue,la(id.bind(null,t,r,e),[e]),r.getSnapshot!==n||c||Je!==null&&Je.memoizedState.tag&1){if(t.flags|=2048,Ji(9,td.bind(null,t,r,a,n),void 0,null),Ge===null)throw Error(l(349));(Tt&30)!==0||nd(t,n,a)}return a}function nd(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=We.updateQueue,n===null?(n={lastEffect:null,stores:null},We.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function td(e,n,t,r){n.value=t,n.getSnapshot=r,rd(n)&&od(e)}function id(e,n,t){return t(function(){rd(n)&&od(e)})}function rd(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Rn(e,t)}catch{return!0}}function od(e){var n=Gn(e,1);n!==null&&Wn(n,e,1,-1)}function sd(e){var n=qn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ki,lastRenderedState:e},n.queue=e,e=e.dispatch=hf.bind(null,We,e),[n.memoizedState,e]}function Ji(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=We.updateQueue,n===null?(n={lastEffect:null,stores:null},We.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function ad(){return Nn().memoizedState}function no(e,n,t,r){var a=qn();We.flags|=e,a.memoizedState=Ji(1|n,t,void 0,r===void 0?null:r)}function to(e,n,t,r){var a=Nn();r=r===void 0?null:r;var c=void 0;if(Ye!==null){var h=Ye.memoizedState;if(c=h.destroy,r!==null&&ia(r,h.deps)){a.memoizedState=Ji(n,t,c,r);return}}We.flags|=e,a.memoizedState=Ji(1|n,t,c,r)}function ld(e,n){return no(8390656,8,e,n)}function la(e,n){return to(2048,8,e,n)}function cd(e,n){return to(4,2,e,n)}function dd(e,n){return to(4,4,e,n)}function ud(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function pd(e,n,t){return t=t!=null?t.concat([e]):null,to(4,4,ud.bind(null,n,e),t)}function ca(){}function hd(e,n){var t=Nn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&ia(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function fd(e,n){var t=Nn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&ia(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function gd(e,n,t){return(Tt&21)===0?(e.baseState&&(e.baseState=!1,fn=!0),e.memoizedState=t):(Rn(t,n)||(t=Ul(),We.lanes|=t,Rt|=t,e.baseState=!0),n)}function uf(e,n){var t=Ee;Ee=t!==0&&4>t?t:4,e(!0);var r=ta.transition;ta.transition={};try{e(!1),n()}finally{Ee=t,ta.transition=r}}function md(){return Nn().memoizedState}function pf(e,n,t){var r=xt(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},yd(e))xd(n,t);else if(t=Qc(e,n,t,r),t!==null){var a=ln();Wn(t,e,r,a),wd(t,n,r)}}function hf(e,n,t){var r=xt(e),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(yd(e))xd(n,a);else{var c=e.alternate;if(e.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var h=n.lastRenderedState,x=c(h,t);if(a.hasEagerState=!0,a.eagerState=x,Rn(x,h)){var k=n.interleaved;k===null?(a.next=a,Js(n)):(a.next=k.next,k.next=a),n.interleaved=a;return}}catch{}finally{}t=Qc(e,n,a,r),t!==null&&(a=ln(),Wn(t,e,r,a),wd(t,n,r))}}function yd(e){var n=e.alternate;return e===We||n!==null&&n===We}function xd(e,n){Yi=eo=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function wd(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,us(e,t)}}var io={readContext:zn,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useInsertionEffect:rn,useLayoutEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useMutableSource:rn,useSyncExternalStore:rn,useId:rn,unstable_isNewReconciler:!1},ff={readContext:zn,useCallback:function(e,n){return qn().memoizedState=[e,n===void 0?null:n],e},useContext:zn,useEffect:ld,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,no(4194308,4,ud.bind(null,n,e),t)},useLayoutEffect:function(e,n){return no(4194308,4,e,n)},useInsertionEffect:function(e,n){return no(4,2,e,n)},useMemo:function(e,n){var t=qn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=qn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=pf.bind(null,We,e),[r.memoizedState,e]},useRef:function(e){var n=qn();return e={current:e},n.memoizedState=e},useState:sd,useDebugValue:ca,useDeferredValue:function(e){return qn().memoizedState=e},useTransition:function(){var e=sd(!1),n=e[0];return e=uf.bind(null,e[1]),qn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=We,a=qn();if(Be){if(t===void 0)throw Error(l(407));t=t()}else{if(t=n(),Ge===null)throw Error(l(349));(Tt&30)!==0||nd(r,n,t)}a.memoizedState=t;var c={value:t,getSnapshot:n};return a.queue=c,ld(id.bind(null,r,c,e),[e]),r.flags|=2048,Ji(9,td.bind(null,r,c,t,n),void 0,null),t},useId:function(){var e=qn(),n=Ge.identifierPrefix;if(Be){var t=Jn,r=Kn;t=(r&~(1<<32-Tn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Qi++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=df++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},gf={readContext:zn,useCallback:hd,useContext:zn,useEffect:la,useImperativeHandle:pd,useInsertionEffect:cd,useLayoutEffect:dd,useMemo:fd,useReducer:sa,useRef:ad,useState:function(){return sa(Ki)},useDebugValue:ca,useDeferredValue:function(e){var n=Nn();return gd(n,Ye.memoizedState,e)},useTransition:function(){var e=sa(Ki)[0],n=Nn().memoizedState;return[e,n]},useMutableSource:Zc,useSyncExternalStore:ed,useId:md,unstable_isNewReconciler:!1},mf={readContext:zn,useCallback:hd,useContext:zn,useEffect:la,useImperativeHandle:pd,useInsertionEffect:cd,useLayoutEffect:dd,useMemo:fd,useReducer:aa,useRef:ad,useState:function(){return aa(Ki)},useDebugValue:ca,useDeferredValue:function(e){var n=Nn();return Ye===null?n.memoizedState=e:gd(n,Ye.memoizedState,e)},useTransition:function(){var e=aa(Ki)[0],n=Nn().memoizedState;return[e,n]},useMutableSource:Zc,useSyncExternalStore:ed,useId:md,unstable_isNewReconciler:!1};function Bn(e,n){if(e&&e.defaultProps){n=j({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function da(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:j({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ro={isMounted:function(e){return(e=e._reactInternals)?Nt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ln(),a=xt(e),c=Xn(r,a);c.payload=n,t!=null&&(c.callback=t),n=ft(e,c,a),n!==null&&(Wn(n,e,a,r),Jr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ln(),a=xt(e),c=Xn(r,a);c.tag=1,c.payload=n,t!=null&&(c.callback=t),n=ft(e,c,a),n!==null&&(Wn(n,e,a,r),Jr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ln(),r=xt(e),a=Xn(t,r);a.tag=2,n!=null&&(a.callback=n),n=ft(e,a,r),n!==null&&(Wn(n,e,r,t),Jr(n,e,r))}};function vd(e,n,t,r,a,c,h){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,c,h):n.prototype&&n.prototype.isPureReactComponent?!_i(t,r)||!_i(a,c):!0}function kd(e,n,t){var r=!1,a=ut,c=n.contextType;return typeof c=="object"&&c!==null?c=zn(c):(a=hn(n)?It:tn.current,r=n.contextTypes,c=(r=r!=null)?ii(e,a):ut),n=new n(t,c),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ro,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=c),n}function jd(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&ro.enqueueReplaceState(n,n.state,null)}function ua(e,n,t,r){var a=e.stateNode;a.props=t,a.state=e.memoizedState,a.refs={},Gs(e);var c=n.contextType;typeof c=="object"&&c!==null?a.context=zn(c):(c=hn(n)?It:tn.current,a.context=ii(e,c)),a.state=e.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(da(e,n,c,t),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&ro.enqueueReplaceState(a,a.state,null),Gr(e,t,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function ui(e,n){try{var t="",r=n;do t+=oe(r),r=r.return;while(r);var a=t}catch(c){a=`
Error generating stack: `+c.message+`
`+c.stack}return{value:e,source:n,stack:a,digest:null}}function pa(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function ha(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var yf=typeof WeakMap=="function"?WeakMap:Map;function bd(e,n,t){t=Xn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){po||(po=!0,Ha=r),ha(e,n)},t}function Sd(e,n,t){t=Xn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=n.value;t.payload=function(){return r(a)},t.callback=function(){ha(e,n)}}var c=e.stateNode;return c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){ha(e,n),typeof r!="function"&&(mt===null?mt=new Set([this]):mt.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})}),t}function Cd(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new yf;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(t)||(a.add(t),e=Ef.bind(null,e,n,t),n.then(e,e))}function zd(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Nd(e,n,t,r,a){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Xn(-1,1),n.tag=2,ft(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var xf=K.ReactCurrentOwner,fn=!1;function an(e,n,t,r){n.child=e===null?Yc(n,null,t,r):ai(n,e.child,t,r)}function Hd(e,n,t,r,a){t=t.render;var c=n.ref;return ci(n,a),r=ra(e,n,t,r,c,a),t=oa(),e!==null&&!fn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Zn(e,n,a)):(Be&&t&&Ps(n),n.flags|=1,an(e,n,r,a),n.child)}function Id(e,n,t,r,a){if(e===null){var c=t.type;return typeof c=="function"&&!Ra(c)&&c.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=c,Ad(e,n,c,r,a)):(e=xo(t.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(c=e.child,(e.lanes&a)===0){var h=c.memoizedProps;if(t=t.compare,t=t!==null?t:_i,t(h,r)&&e.ref===n.ref)return Zn(e,n,a)}return n.flags|=1,e=vt(c,r),e.ref=n.ref,e.return=n,n.child=e}function Ad(e,n,t,r,a){if(e!==null){var c=e.memoizedProps;if(_i(c,r)&&e.ref===n.ref)if(fn=!1,n.pendingProps=r=c,(e.lanes&a)!==0)(e.flags&131072)!==0&&(fn=!0);else return n.lanes=e.lanes,Zn(e,n,a)}return fa(e,n,t,r,a)}function Ed(e,n,t){var r=n.pendingProps,a=r.children,c=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Te(hi,bn),bn|=t;else{if((t&1073741824)===0)return e=c!==null?c.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Te(hi,bn),bn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=c!==null?c.baseLanes:t,Te(hi,bn),bn|=r}else c!==null?(r=c.baseLanes|t,n.memoizedState=null):r=t,Te(hi,bn),bn|=r;return an(e,n,a,t),n.child}function Ld(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function fa(e,n,t,r,a){var c=hn(t)?It:tn.current;return c=ii(n,c),ci(n,a),t=ra(e,n,t,r,c,a),r=oa(),e!==null&&!fn?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Zn(e,n,a)):(Be&&r&&Ps(n),n.flags|=1,an(e,n,t,a),n.child)}function Dd(e,n,t,r,a){if(hn(t)){var c=!0;$r(n)}else c=!1;if(ci(n,a),n.stateNode===null)so(e,n),kd(n,t,r),ua(n,t,r,a),r=!0;else if(e===null){var h=n.stateNode,x=n.memoizedProps;h.props=x;var k=h.context,R=t.contextType;typeof R=="object"&&R!==null?R=zn(R):(R=hn(t)?It:tn.current,R=ii(n,R));var G=t.getDerivedStateFromProps,Z=typeof G=="function"||typeof h.getSnapshotBeforeUpdate=="function";Z||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(x!==r||k!==R)&&jd(n,h,r,R),ht=!1;var Q=n.memoizedState;h.state=Q,Gr(n,r,h,a),k=n.memoizedState,x!==r||Q!==k||pn.current||ht?(typeof G=="function"&&(da(n,t,G,r),k=n.memoizedState),(x=ht||vd(n,t,x,r,Q,k,R))?(Z||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=k),h.props=r,h.state=k,h.context=R,r=x):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{h=n.stateNode,Kc(e,n),x=n.memoizedProps,R=n.type===n.elementType?x:Bn(n.type,x),h.props=R,Z=n.pendingProps,Q=h.context,k=t.contextType,typeof k=="object"&&k!==null?k=zn(k):(k=hn(t)?It:tn.current,k=ii(n,k));var ae=t.getDerivedStateFromProps;(G=typeof ae=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(x!==Z||Q!==k)&&jd(n,h,r,k),ht=!1,Q=n.memoizedState,h.state=Q,Gr(n,r,h,a);var de=n.memoizedState;x!==Z||Q!==de||pn.current||ht?(typeof ae=="function"&&(da(n,t,ae,r),de=n.memoizedState),(R=ht||vd(n,t,R,r,Q,de,k)||!1)?(G||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(r,de,k),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(r,de,k)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=de),h.props=r,h.state=de,h.context=k,r=R):(typeof h.componentDidUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return ga(e,n,t,r,c,a)}function ga(e,n,t,r,a,c){Ld(e,n);var h=(n.flags&128)!==0;if(!r&&!h)return a&&Mc(n,t,!1),Zn(e,n,c);r=n.stateNode,xf.current=n;var x=h&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&h?(n.child=ai(n,e.child,null,c),n.child=ai(n,null,x,c)):an(e,n,x,c),n.memoizedState=r.state,a&&Mc(n,t,!0),n.child}function Td(e){var n=e.stateNode;n.pendingContext?_c(e,n.pendingContext,n.pendingContext!==n.context):n.context&&_c(e,n.context,!1),Xs(e,n.containerInfo)}function Rd(e,n,t,r,a){return si(),Us(a),n.flags|=256,an(e,n,t,r),n.child}var ma={dehydrated:null,treeContext:null,retryLane:0};function ya(e){return{baseLanes:e,cachePool:null,transitions:null}}function _d(e,n,t){var r=n.pendingProps,a=Oe.current,c=!1,h=(n.flags&128)!==0,x;if((x=h)||(x=e!==null&&e.memoizedState===null?!1:(a&2)!==0),x?(c=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),Te(Oe,a&1),e===null)return qs(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(h=r.children,e=r.fallback,c?(r=n.mode,c=n.child,h={mode:"hidden",children:h},(r&1)===0&&c!==null?(c.childLanes=0,c.pendingProps=h):c=wo(h,r,0,null),e=Ot(e,r,t,null),c.return=n,e.return=n,c.sibling=e,n.child=c,n.child.memoizedState=ya(t),n.memoizedState=ma,e):xa(n,h));if(a=e.memoizedState,a!==null&&(x=a.dehydrated,x!==null))return wf(e,n,h,r,x,a,t);if(c){c=r.fallback,h=n.mode,a=e.child,x=a.sibling;var k={mode:"hidden",children:r.children};return(h&1)===0&&n.child!==a?(r=n.child,r.childLanes=0,r.pendingProps=k,n.deletions=null):(r=vt(a,k),r.subtreeFlags=a.subtreeFlags&14680064),x!==null?c=vt(x,c):(c=Ot(c,h,t,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,r=c,c=n.child,h=e.child.memoizedState,h=h===null?ya(t):{baseLanes:h.baseLanes|t,cachePool:null,transitions:h.transitions},c.memoizedState=h,c.childLanes=e.childLanes&~t,n.memoizedState=ma,r}return c=e.child,e=c.sibling,r=vt(c,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function xa(e,n){return n=wo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function oo(e,n,t,r){return r!==null&&Us(r),ai(n,e.child,null,t),e=xa(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function wf(e,n,t,r,a,c,h){if(t)return n.flags&256?(n.flags&=-257,r=pa(Error(l(422))),oo(e,n,h,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(c=r.fallback,a=n.mode,r=wo({mode:"visible",children:r.children},a,0,null),c=Ot(c,a,h,null),c.flags|=2,r.return=n,c.return=n,r.sibling=c,n.child=r,(n.mode&1)!==0&&ai(n,e.child,null,h),n.child.memoizedState=ya(h),n.memoizedState=ma,c);if((n.mode&1)===0)return oo(e,n,h,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var x=r.dgst;return r=x,c=Error(l(419)),r=pa(c,r,void 0),oo(e,n,h,r)}if(x=(h&e.childLanes)!==0,fn||x){if(r=Ge,r!==null){switch(h&-h){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|h))!==0?0:a,a!==0&&a!==c.retryLane&&(c.retryLane=a,Gn(e,a),Wn(r,e,a,-1))}return Ta(),r=pa(Error(l(421))),oo(e,n,h,r)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=Lf.bind(null,e),a._reactRetry=n,null):(e=c.treeContext,jn=ct(a.nextSibling),kn=n,Be=!0,_n=null,e!==null&&(Sn[Cn++]=Kn,Sn[Cn++]=Jn,Sn[Cn++]=At,Kn=e.id,Jn=e.overflow,At=n),n=xa(n,r.children),n.flags|=4096,n)}function Bd(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Ks(e.return,n,t)}function wa(e,n,t,r,a){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(c.isBackwards=n,c.rendering=null,c.renderingStartTime=0,c.last=r,c.tail=t,c.tailMode=a)}function Md(e,n,t){var r=n.pendingProps,a=r.revealOrder,c=r.tail;if(an(e,n,r.children,t),r=Oe.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Bd(e,t,n);else if(e.tag===19)Bd(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Te(Oe,r),(n.mode&1)===0)n.memoizedState=null;else switch(a){case"forwards":for(t=n.child,a=null;t!==null;)e=t.alternate,e!==null&&Xr(e)===null&&(a=t),t=t.sibling;t=a,t===null?(a=n.child,n.child=null):(a=t.sibling,t.sibling=null),wa(n,!1,a,t,c);break;case"backwards":for(t=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&Xr(e)===null){n.child=a;break}e=a.sibling,a.sibling=t,t=a,a=e}wa(n,!0,t,null,c);break;case"together":wa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function so(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Zn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Rt|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(l(153));if(n.child!==null){for(e=n.child,t=vt(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=vt(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function vf(e,n,t){switch(n.tag){case 3:Td(n),si();break;case 5:Xc(n);break;case 1:hn(n.type)&&$r(n);break;case 4:Xs(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,a=n.memoizedProps.value;Te(Qr,r._currentValue),r._currentValue=a;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(Te(Oe,Oe.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?_d(e,n,t):(Te(Oe,Oe.current&1),e=Zn(e,n,t),e!==null?e.sibling:null);Te(Oe,Oe.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return Md(e,n,t);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Te(Oe,Oe.current),r)break;return null;case 22:case 23:return n.lanes=0,Ed(e,n,t)}return Zn(e,n,t)}var Od,va,Wd,Pd;Od=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},va=function(){},Wd=function(e,n,t,r){var a=e.memoizedProps;if(a!==r){e=n.stateNode,Dt(Fn.current);var c=null;switch(t){case"input":a=Ae(e,a),r=Ae(e,r),c=[];break;case"select":a=j({},a,{value:void 0}),r=j({},r,{value:void 0}),c=[];break;case"textarea":a=tt(e,a),r=tt(e,r),c=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Or)}es(t,r);var h;t=null;for(R in a)if(!r.hasOwnProperty(R)&&a.hasOwnProperty(R)&&a[R]!=null)if(R==="style"){var x=a[R];for(h in x)x.hasOwnProperty(h)&&(t||(t={}),t[h]="")}else R!=="dangerouslySetInnerHTML"&&R!=="children"&&R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&R!=="autoFocus"&&(u.hasOwnProperty(R)?c||(c=[]):(c=c||[]).push(R,null));for(R in r){var k=r[R];if(x=a!=null?a[R]:void 0,r.hasOwnProperty(R)&&k!==x&&(k!=null||x!=null))if(R==="style")if(x){for(h in x)!x.hasOwnProperty(h)||k&&k.hasOwnProperty(h)||(t||(t={}),t[h]="");for(h in k)k.hasOwnProperty(h)&&x[h]!==k[h]&&(t||(t={}),t[h]=k[h])}else t||(c||(c=[]),c.push(R,t)),t=k;else R==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,x=x?x.__html:void 0,k!=null&&x!==k&&(c=c||[]).push(R,k)):R==="children"?typeof k!="string"&&typeof k!="number"||(c=c||[]).push(R,""+k):R!=="suppressContentEditableWarning"&&R!=="suppressHydrationWarning"&&(u.hasOwnProperty(R)?(k!=null&&R==="onScroll"&&Re("scroll",e),c||x===k||(c=[])):(c=c||[]).push(R,k))}t&&(c=c||[]).push("style",t);var R=c;(n.updateQueue=R)&&(n.flags|=4)}},Pd=function(e,n,t,r){t!==r&&(n.flags|=4)};function Gi(e,n){if(!Be)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function on(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function kf(e,n,t){var r=n.pendingProps;switch($s(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return hn(n.type)&&Pr(),on(n),null;case 3:return r=n.stateNode,di(),_e(pn),_e(tn),na(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_n!==null&&(Ea(_n),_n=null))),va(e,n),on(n),null;case 5:Zs(n);var a=Dt(Vi.current);if(t=n.type,e!==null&&n.stateNode!=null)Wd(e,n,t,r,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(l(166));return on(n),null}if(e=Dt(Fn.current),Vr(n)){r=n.stateNode,t=n.type;var c=n.memoizedProps;switch(r[$n]=n,r[Pi]=c,e=(n.mode&1)!==0,t){case"dialog":Re("cancel",r),Re("close",r);break;case"iframe":case"object":case"embed":Re("load",r);break;case"video":case"audio":for(a=0;a<Mi.length;a++)Re(Mi[a],r);break;case"source":Re("error",r);break;case"img":case"image":case"link":Re("error",r),Re("load",r);break;case"details":Re("toggle",r);break;case"input":Se(r,c),Re("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!c.multiple},Re("invalid",r);break;case"textarea":Sl(r,c),Re("invalid",r)}es(t,c),a=null;for(var h in c)if(c.hasOwnProperty(h)){var x=c[h];h==="children"?typeof x=="string"?r.textContent!==x&&(c.suppressHydrationWarning!==!0&&Mr(r.textContent,x,e),a=["children",x]):typeof x=="number"&&r.textContent!==""+x&&(c.suppressHydrationWarning!==!0&&Mr(r.textContent,x,e),a=["children",""+x]):u.hasOwnProperty(h)&&x!=null&&h==="onScroll"&&Re("scroll",r)}switch(t){case"input":nn(r),Ve(r,c,!0);break;case"textarea":nn(r),zl(r);break;case"select":case"option":break;default:typeof c.onClick=="function"&&(r.onclick=Or)}r=a,n.updateQueue=r,r!==null&&(n.flags|=4)}else{h=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Nl(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=h.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=h.createElement(t,{is:r.is}):(e=h.createElement(t),t==="select"&&(h=e,r.multiple?h.multiple=!0:r.size&&(h.size=r.size))):e=h.createElementNS(e,t),e[$n]=n,e[Pi]=r,Od(e,n,!1,!1),n.stateNode=e;e:{switch(h=ns(t,r),t){case"dialog":Re("cancel",e),Re("close",e),a=r;break;case"iframe":case"object":case"embed":Re("load",e),a=r;break;case"video":case"audio":for(a=0;a<Mi.length;a++)Re(Mi[a],e);a=r;break;case"source":Re("error",e),a=r;break;case"img":case"image":case"link":Re("error",e),Re("load",e),a=r;break;case"details":Re("toggle",e),a=r;break;case"input":Se(e,r),a=Ae(e,r),Re("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=j({},r,{value:void 0}),Re("invalid",e);break;case"textarea":Sl(e,r),a=tt(e,r),Re("invalid",e);break;default:a=r}es(t,a),x=a;for(c in x)if(x.hasOwnProperty(c)){var k=x[c];c==="style"?Al(e,k):c==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&Hl(e,k)):c==="children"?typeof k=="string"?(t!=="textarea"||k!=="")&&wi(e,k):typeof k=="number"&&wi(e,""+k):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(u.hasOwnProperty(c)?k!=null&&c==="onScroll"&&Re("scroll",e):k!=null&&P(e,c,k,h))}switch(t){case"input":nn(e),Ve(e,r,!1);break;case"textarea":nn(e),zl(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ie(r.value));break;case"select":e.multiple=!!r.multiple,c=r.value,c!=null?wn(e,!!r.multiple,c,!1):r.defaultValue!=null&&wn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Or)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return on(n),null;case 6:if(e&&n.stateNode!=null)Pd(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(l(166));if(t=Dt(Vi.current),Dt(Fn.current),Vr(n)){if(r=n.stateNode,t=n.memoizedProps,r[$n]=n,(c=r.nodeValue!==t)&&(e=kn,e!==null))switch(e.tag){case 3:Mr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Mr(r.nodeValue,t,(e.mode&1)!==0)}c&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[$n]=n,n.stateNode=r}return on(n),null;case 13:if(_e(Oe),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Be&&jn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)qc(),si(),n.flags|=98560,c=!1;else if(c=Vr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(l(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(l(317));c[$n]=n}else si(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;on(n),c=!1}else _n!==null&&(Ea(_n),_n=null),c=!0;if(!c)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(Oe.current&1)!==0?Qe===0&&(Qe=3):Ta())),n.updateQueue!==null&&(n.flags|=4),on(n),null);case 4:return di(),va(e,n),e===null&&Oi(n.stateNode.containerInfo),on(n),null;case 10:return Qs(n.type._context),on(n),null;case 17:return hn(n.type)&&Pr(),on(n),null;case 19:if(_e(Oe),c=n.memoizedState,c===null)return on(n),null;if(r=(n.flags&128)!==0,h=c.rendering,h===null)if(r)Gi(c,!1);else{if(Qe!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=Xr(e),h!==null){for(n.flags|=128,Gi(c,!1),r=h.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)c=t,e=r,c.flags&=14680066,h=c.alternate,h===null?(c.childLanes=0,c.lanes=e,c.child=null,c.subtreeFlags=0,c.memoizedProps=null,c.memoizedState=null,c.updateQueue=null,c.dependencies=null,c.stateNode=null):(c.childLanes=h.childLanes,c.lanes=h.lanes,c.child=h.child,c.subtreeFlags=0,c.deletions=null,c.memoizedProps=h.memoizedProps,c.memoizedState=h.memoizedState,c.updateQueue=h.updateQueue,c.type=h.type,e=h.dependencies,c.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return Te(Oe,Oe.current&1|2),n.child}e=e.sibling}c.tail!==null&&$e()>fi&&(n.flags|=128,r=!0,Gi(c,!1),n.lanes=4194304)}else{if(!r)if(e=Xr(h),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Gi(c,!0),c.tail===null&&c.tailMode==="hidden"&&!h.alternate&&!Be)return on(n),null}else 2*$e()-c.renderingStartTime>fi&&t!==1073741824&&(n.flags|=128,r=!0,Gi(c,!1),n.lanes=4194304);c.isBackwards?(h.sibling=n.child,n.child=h):(t=c.last,t!==null?t.sibling=h:n.child=h,c.last=h)}return c.tail!==null?(n=c.tail,c.rendering=n,c.tail=n.sibling,c.renderingStartTime=$e(),n.sibling=null,t=Oe.current,Te(Oe,r?t&1|2:t&1),n):(on(n),null);case 22:case 23:return Da(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(bn&1073741824)!==0&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),null;case 24:return null;case 25:return null}throw Error(l(156,n.tag))}function jf(e,n){switch($s(n),n.tag){case 1:return hn(n.type)&&Pr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return di(),_e(pn),_e(tn),na(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return Zs(n),null;case 13:if(_e(Oe),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(l(340));si()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return _e(Oe),null;case 4:return di(),null;case 10:return Qs(n.type._context),null;case 22:case 23:return Da(),null;case 24:return null;default:return null}}var ao=!1,sn=!1,bf=typeof WeakSet=="function"?WeakSet:Set,ce=null;function pi(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){Pe(e,n,r)}else t.current=null}function ka(e,n,t){try{t()}catch(r){Pe(e,n,r)}}var $d=!1;function Sf(e,n){if(Ds=Nr,e=vc(),Cs(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,c=r.focusNode;r=r.focusOffset;try{t.nodeType,c.nodeType}catch{t=null;break e}var h=0,x=-1,k=-1,R=0,G=0,Z=e,Q=null;n:for(;;){for(var ae;Z!==t||a!==0&&Z.nodeType!==3||(x=h+a),Z!==c||r!==0&&Z.nodeType!==3||(k=h+r),Z.nodeType===3&&(h+=Z.nodeValue.length),(ae=Z.firstChild)!==null;)Q=Z,Z=ae;for(;;){if(Z===e)break n;if(Q===t&&++R===a&&(x=h),Q===c&&++G===r&&(k=h),(ae=Z.nextSibling)!==null)break;Z=Q,Q=Z.parentNode}Z=ae}t=x===-1||k===-1?null:{start:x,end:k}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ts={focusedElem:e,selectionRange:t},Nr=!1,ce=n;ce!==null;)if(n=ce,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,ce=e;else for(;ce!==null;){n=ce;try{var de=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(de!==null){var ue=de.memoizedProps,Fe=de.memoizedState,N=n.stateNode,b=N.getSnapshotBeforeUpdate(n.elementType===n.type?ue:Bn(n.type,ue),Fe);N.__reactInternalSnapshotBeforeUpdate=b}break;case 3:var E=n.stateNode.containerInfo;E.nodeType===1?E.textContent="":E.nodeType===9&&E.documentElement&&E.removeChild(E.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(l(163))}}catch(ee){Pe(n,n.return,ee)}if(e=n.sibling,e!==null){e.return=n.return,ce=e;break}ce=n.return}return de=$d,$d=!1,de}function Xi(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var c=a.destroy;a.destroy=void 0,c!==void 0&&ka(n,t,c)}a=a.next}while(a!==r)}}function lo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function ja(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Fd(e){var n=e.alternate;n!==null&&(e.alternate=null,Fd(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[$n],delete n[Pi],delete n[Ms],delete n[sf],delete n[af])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function qd(e){return e.tag===5||e.tag===3||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||qd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ba(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Or));else if(r!==4&&(e=e.child,e!==null))for(ba(e,n,t),e=e.sibling;e!==null;)ba(e,n,t),e=e.sibling}function Sa(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Sa(e,n,t),e=e.sibling;e!==null;)Sa(e,n,t),e=e.sibling}var Ze=null,Mn=!1;function gt(e,n,t){for(t=t.child;t!==null;)Vd(e,n,t),t=t.sibling}function Vd(e,n,t){if(Pn&&typeof Pn.onCommitFiberUnmount=="function")try{Pn.onCommitFiberUnmount(kr,t)}catch{}switch(t.tag){case 5:sn||pi(t,n);case 6:var r=Ze,a=Mn;Ze=null,gt(e,n,t),Ze=r,Mn=a,Ze!==null&&(Mn?(e=Ze,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ze.removeChild(t.stateNode));break;case 18:Ze!==null&&(Mn?(e=Ze,t=t.stateNode,e.nodeType===8?Bs(e.parentNode,t):e.nodeType===1&&Bs(e,t),Ai(e)):Bs(Ze,t.stateNode));break;case 4:r=Ze,a=Mn,Ze=t.stateNode.containerInfo,Mn=!0,gt(e,n,t),Ze=r,Mn=a;break;case 0:case 11:case 14:case 15:if(!sn&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var c=a,h=c.destroy;c=c.tag,h!==void 0&&((c&2)!==0||(c&4)!==0)&&ka(t,n,h),a=a.next}while(a!==r)}gt(e,n,t);break;case 1:if(!sn&&(pi(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(x){Pe(t,n,x)}gt(e,n,t);break;case 21:gt(e,n,t);break;case 22:t.mode&1?(sn=(r=sn)||t.memoizedState!==null,gt(e,n,t),sn=r):gt(e,n,t);break;default:gt(e,n,t)}}function Yd(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new bf),n.forEach(function(r){var a=Df.bind(null,e,r);t.has(r)||(t.add(r),r.then(a,a))})}}function On(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var c=e,h=n,x=h;e:for(;x!==null;){switch(x.tag){case 5:Ze=x.stateNode,Mn=!1;break e;case 3:Ze=x.stateNode.containerInfo,Mn=!0;break e;case 4:Ze=x.stateNode.containerInfo,Mn=!0;break e}x=x.return}if(Ze===null)throw Error(l(160));Vd(c,h,a),Ze=null,Mn=!1;var k=a.alternate;k!==null&&(k.return=null),a.return=null}catch(R){Pe(a,n,R)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Qd(n,e),n=n.sibling}function Qd(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(On(n,e),Un(e),r&4){try{Xi(3,e,e.return),lo(3,e)}catch(ue){Pe(e,e.return,ue)}try{Xi(5,e,e.return)}catch(ue){Pe(e,e.return,ue)}}break;case 1:On(n,e),Un(e),r&512&&t!==null&&pi(t,t.return);break;case 5:if(On(n,e),Un(e),r&512&&t!==null&&pi(t,t.return),e.flags&32){var a=e.stateNode;try{wi(a,"")}catch(ue){Pe(e,e.return,ue)}}if(r&4&&(a=e.stateNode,a!=null)){var c=e.memoizedProps,h=t!==null?t.memoizedProps:c,x=e.type,k=e.updateQueue;if(e.updateQueue=null,k!==null)try{x==="input"&&c.type==="radio"&&c.name!=null&&le(a,c),ns(x,h);var R=ns(x,c);for(h=0;h<k.length;h+=2){var G=k[h],Z=k[h+1];G==="style"?Al(a,Z):G==="dangerouslySetInnerHTML"?Hl(a,Z):G==="children"?wi(a,Z):P(a,G,Z,R)}switch(x){case"input":ke(a,c);break;case"textarea":Cl(a,c);break;case"select":var Q=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!c.multiple;var ae=c.value;ae!=null?wn(a,!!c.multiple,ae,!1):Q!==!!c.multiple&&(c.defaultValue!=null?wn(a,!!c.multiple,c.defaultValue,!0):wn(a,!!c.multiple,c.multiple?[]:"",!1))}a[Pi]=c}catch(ue){Pe(e,e.return,ue)}}break;case 6:if(On(n,e),Un(e),r&4){if(e.stateNode===null)throw Error(l(162));a=e.stateNode,c=e.memoizedProps;try{a.nodeValue=c}catch(ue){Pe(e,e.return,ue)}}break;case 3:if(On(n,e),Un(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Ai(n.containerInfo)}catch(ue){Pe(e,e.return,ue)}break;case 4:On(n,e),Un(e);break;case 13:On(n,e),Un(e),a=e.child,a.flags&8192&&(c=a.memoizedState!==null,a.stateNode.isHidden=c,!c||a.alternate!==null&&a.alternate.memoizedState!==null||(Na=$e())),r&4&&Yd(e);break;case 22:if(G=t!==null&&t.memoizedState!==null,e.mode&1?(sn=(R=sn)||G,On(n,e),sn=R):On(n,e),Un(e),r&8192){if(R=e.memoizedState!==null,(e.stateNode.isHidden=R)&&!G&&(e.mode&1)!==0)for(ce=e,G=e.child;G!==null;){for(Z=ce=G;ce!==null;){switch(Q=ce,ae=Q.child,Q.tag){case 0:case 11:case 14:case 15:Xi(4,Q,Q.return);break;case 1:pi(Q,Q.return);var de=Q.stateNode;if(typeof de.componentWillUnmount=="function"){r=Q,t=Q.return;try{n=r,de.props=n.memoizedProps,de.state=n.memoizedState,de.componentWillUnmount()}catch(ue){Pe(r,t,ue)}}break;case 5:pi(Q,Q.return);break;case 22:if(Q.memoizedState!==null){Gd(Z);continue}}ae!==null?(ae.return=Q,ce=ae):Gd(Z)}G=G.sibling}e:for(G=null,Z=e;;){if(Z.tag===5){if(G===null){G=Z;try{a=Z.stateNode,R?(c=a.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none"):(x=Z.stateNode,k=Z.memoizedProps.style,h=k!=null&&k.hasOwnProperty("display")?k.display:null,x.style.display=Il("display",h))}catch(ue){Pe(e,e.return,ue)}}}else if(Z.tag===6){if(G===null)try{Z.stateNode.nodeValue=R?"":Z.memoizedProps}catch(ue){Pe(e,e.return,ue)}}else if((Z.tag!==22&&Z.tag!==23||Z.memoizedState===null||Z===e)&&Z.child!==null){Z.child.return=Z,Z=Z.child;continue}if(Z===e)break e;for(;Z.sibling===null;){if(Z.return===null||Z.return===e)break e;G===Z&&(G=null),Z=Z.return}G===Z&&(G=null),Z.sibling.return=Z.return,Z=Z.sibling}}break;case 19:On(n,e),Un(e),r&4&&Yd(e);break;case 21:break;default:On(n,e),Un(e)}}function Un(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(qd(t)){var r=t;break e}t=t.return}throw Error(l(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(wi(a,""),r.flags&=-33);var c=Ud(e);Sa(e,c,a);break;case 3:case 4:var h=r.stateNode.containerInfo,x=Ud(e);ba(e,x,h);break;default:throw Error(l(161))}}catch(k){Pe(e,e.return,k)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Cf(e,n,t){ce=e,Kd(e)}function Kd(e,n,t){for(var r=(e.mode&1)!==0;ce!==null;){var a=ce,c=a.child;if(a.tag===22&&r){var h=a.memoizedState!==null||ao;if(!h){var x=a.alternate,k=x!==null&&x.memoizedState!==null||sn;x=ao;var R=sn;if(ao=h,(sn=k)&&!R)for(ce=a;ce!==null;)h=ce,k=h.child,h.tag===22&&h.memoizedState!==null?Xd(a):k!==null?(k.return=h,ce=k):Xd(a);for(;c!==null;)ce=c,Kd(c),c=c.sibling;ce=a,ao=x,sn=R}Jd(e)}else(a.subtreeFlags&8772)!==0&&c!==null?(c.return=a,ce=c):Jd(e)}}function Jd(e){for(;ce!==null;){var n=ce;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:sn||lo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!sn)if(t===null)r.componentDidMount();else{var a=n.elementType===n.type?t.memoizedProps:Bn(n.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var c=n.updateQueue;c!==null&&Gc(n,c,r);break;case 3:var h=n.updateQueue;if(h!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}Gc(n,h,t)}break;case 5:var x=n.stateNode;if(t===null&&n.flags&4){t=x;var k=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&t.focus();break;case"img":k.src&&(t.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var R=n.alternate;if(R!==null){var G=R.memoizedState;if(G!==null){var Z=G.dehydrated;Z!==null&&Ai(Z)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(l(163))}sn||n.flags&512&&ja(n)}catch(Q){Pe(n,n.return,Q)}}if(n===e){ce=null;break}if(t=n.sibling,t!==null){t.return=n.return,ce=t;break}ce=n.return}}function Gd(e){for(;ce!==null;){var n=ce;if(n===e){ce=null;break}var t=n.sibling;if(t!==null){t.return=n.return,ce=t;break}ce=n.return}}function Xd(e){for(;ce!==null;){var n=ce;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{lo(4,n)}catch(k){Pe(n,t,k)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var a=n.return;try{r.componentDidMount()}catch(k){Pe(n,a,k)}}var c=n.return;try{ja(n)}catch(k){Pe(n,c,k)}break;case 5:var h=n.return;try{ja(n)}catch(k){Pe(n,h,k)}}}catch(k){Pe(n,n.return,k)}if(n===e){ce=null;break}var x=n.sibling;if(x!==null){x.return=n.return,ce=x;break}ce=n.return}}var zf=Math.ceil,co=K.ReactCurrentDispatcher,Ca=K.ReactCurrentOwner,Hn=K.ReactCurrentBatchConfig,Ne=0,Ge=null,Ue=null,en=0,bn=0,hi=dt(0),Qe=0,Zi=null,Rt=0,uo=0,za=0,er=null,gn=null,Na=0,fi=1/0,et=null,po=!1,Ha=null,mt=null,ho=!1,yt=null,fo=0,nr=0,Ia=null,go=-1,mo=0;function ln(){return(Ne&6)!==0?$e():go!==-1?go:go=$e()}function xt(e){return(e.mode&1)===0?1:(Ne&2)!==0&&en!==0?en&-en:cf.transition!==null?(mo===0&&(mo=Ul()),mo):(e=Ee,e!==0||(e=window.event,e=e===void 0?16:ec(e.type)),e)}function Wn(e,n,t,r){if(50<nr)throw nr=0,Ia=null,Error(l(185));Ci(e,t,r),((Ne&2)===0||e!==Ge)&&(e===Ge&&((Ne&2)===0&&(uo|=t),Qe===4&&wt(e,en)),mn(e,r),t===1&&Ne===0&&(n.mode&1)===0&&(fi=$e()+500,Fr&&pt()))}function mn(e,n){var t=e.callbackNode;lh(e,n);var r=Sr(e,e===Ge?en:0);if(r===0)t!==null&&$l(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&$l(t),n===1)e.tag===0?lf(eu.bind(null,e)):Oc(eu.bind(null,e)),rf(function(){(Ne&6)===0&&pt()}),t=null;else{switch(Vl(r)){case 1:t=ls;break;case 4:t=Fl;break;case 16:t=vr;break;case 536870912:t=ql;break;default:t=vr}t=lu(t,Zd.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Zd(e,n){if(go=-1,mo=0,(Ne&6)!==0)throw Error(l(327));var t=e.callbackNode;if(gi()&&e.callbackNode!==t)return null;var r=Sr(e,e===Ge?en:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=yo(e,r);else{n=r;var a=Ne;Ne|=2;var c=tu();(Ge!==e||en!==n)&&(et=null,fi=$e()+500,Bt(e,n));do try{If();break}catch(x){nu(e,x)}while(!0);Ys(),co.current=c,Ne=a,Ue!==null?n=0:(Ge=null,en=0,n=Qe)}if(n!==0){if(n===2&&(a=cs(e),a!==0&&(r=a,n=Aa(e,a))),n===1)throw t=Zi,Bt(e,0),wt(e,r),mn(e,$e()),t;if(n===6)wt(e,r);else{if(a=e.current.alternate,(r&30)===0&&!Nf(a)&&(n=yo(e,r),n===2&&(c=cs(e),c!==0&&(r=c,n=Aa(e,c))),n===1))throw t=Zi,Bt(e,0),wt(e,r),mn(e,$e()),t;switch(e.finishedWork=a,e.finishedLanes=r,n){case 0:case 1:throw Error(l(345));case 2:Mt(e,gn,et);break;case 3:if(wt(e,r),(r&130023424)===r&&(n=Na+500-$e(),10<n)){if(Sr(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){ln(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=_s(Mt.bind(null,e,gn,et),n);break}Mt(e,gn,et);break;case 4:if(wt(e,r),(r&4194240)===r)break;for(n=e.eventTimes,a=-1;0<r;){var h=31-Tn(r);c=1<<h,h=n[h],h>a&&(a=h),r&=~c}if(r=a,r=$e()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zf(r/1960))-r,10<r){e.timeoutHandle=_s(Mt.bind(null,e,gn,et),r);break}Mt(e,gn,et);break;case 5:Mt(e,gn,et);break;default:throw Error(l(329))}}}return mn(e,$e()),e.callbackNode===t?Zd.bind(null,e):null}function Aa(e,n){var t=er;return e.current.memoizedState.isDehydrated&&(Bt(e,n).flags|=256),e=yo(e,n),e!==2&&(n=gn,gn=t,n!==null&&Ea(n)),e}function Ea(e){gn===null?gn=e:gn.push.apply(gn,e)}function Nf(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],c=a.getSnapshot;a=a.value;try{if(!Rn(c(),a))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function wt(e,n){for(n&=~za,n&=~uo,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Tn(n),r=1<<t;e[t]=-1,n&=~r}}function eu(e){if((Ne&6)!==0)throw Error(l(327));gi();var n=Sr(e,0);if((n&1)===0)return mn(e,$e()),null;var t=yo(e,n);if(e.tag!==0&&t===2){var r=cs(e);r!==0&&(n=r,t=Aa(e,r))}if(t===1)throw t=Zi,Bt(e,0),wt(e,n),mn(e,$e()),t;if(t===6)throw Error(l(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Mt(e,gn,et),mn(e,$e()),null}function La(e,n){var t=Ne;Ne|=1;try{return e(n)}finally{Ne=t,Ne===0&&(fi=$e()+500,Fr&&pt())}}function _t(e){yt!==null&&yt.tag===0&&(Ne&6)===0&&gi();var n=Ne;Ne|=1;var t=Hn.transition,r=Ee;try{if(Hn.transition=null,Ee=1,e)return e()}finally{Ee=r,Hn.transition=t,Ne=n,(Ne&6)===0&&pt()}}function Da(){bn=hi.current,_e(hi)}function Bt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,tf(t)),Ue!==null)for(t=Ue.return;t!==null;){var r=t;switch($s(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Pr();break;case 3:di(),_e(pn),_e(tn),na();break;case 5:Zs(r);break;case 4:di();break;case 13:_e(Oe);break;case 19:_e(Oe);break;case 10:Qs(r.type._context);break;case 22:case 23:Da()}t=t.return}if(Ge=e,Ue=e=vt(e.current,null),en=bn=n,Qe=0,Zi=null,za=uo=Rt=0,gn=er=null,Lt!==null){for(n=0;n<Lt.length;n++)if(t=Lt[n],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,c=t.pending;if(c!==null){var h=c.next;c.next=a,r.next=h}t.pending=r}Lt=null}return e}function nu(e,n){do{var t=Ue;try{if(Ys(),Zr.current=io,eo){for(var r=We.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}eo=!1}if(Tt=0,Je=Ye=We=null,Yi=!1,Qi=0,Ca.current=null,t===null||t.return===null){Qe=1,Zi=n,Ue=null;break}e:{var c=e,h=t.return,x=t,k=n;if(n=en,x.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var R=k,G=x,Z=G.tag;if((G.mode&1)===0&&(Z===0||Z===11||Z===15)){var Q=G.alternate;Q?(G.updateQueue=Q.updateQueue,G.memoizedState=Q.memoizedState,G.lanes=Q.lanes):(G.updateQueue=null,G.memoizedState=null)}var ae=zd(h);if(ae!==null){ae.flags&=-257,Nd(ae,h,x,c,n),ae.mode&1&&Cd(c,R,n),n=ae,k=R;var de=n.updateQueue;if(de===null){var ue=new Set;ue.add(k),n.updateQueue=ue}else de.add(k);break e}else{if((n&1)===0){Cd(c,R,n),Ta();break e}k=Error(l(426))}}else if(Be&&x.mode&1){var Fe=zd(h);if(Fe!==null){(Fe.flags&65536)===0&&(Fe.flags|=256),Nd(Fe,h,x,c,n),Us(ui(k,x));break e}}c=k=ui(k,x),Qe!==4&&(Qe=2),er===null?er=[c]:er.push(c),c=h;do{switch(c.tag){case 3:c.flags|=65536,n&=-n,c.lanes|=n;var N=bd(c,k,n);Jc(c,N);break e;case 1:x=k;var b=c.type,E=c.stateNode;if((c.flags&128)===0&&(typeof b.getDerivedStateFromError=="function"||E!==null&&typeof E.componentDidCatch=="function"&&(mt===null||!mt.has(E)))){c.flags|=65536,n&=-n,c.lanes|=n;var ee=Sd(c,x,n);Jc(c,ee);break e}}c=c.return}while(c!==null)}ru(t)}catch(pe){n=pe,Ue===t&&t!==null&&(Ue=t=t.return);continue}break}while(!0)}function tu(){var e=co.current;return co.current=io,e===null?io:e}function Ta(){(Qe===0||Qe===3||Qe===2)&&(Qe=4),Ge===null||(Rt&268435455)===0&&(uo&268435455)===0||wt(Ge,en)}function yo(e,n){var t=Ne;Ne|=2;var r=tu();(Ge!==e||en!==n)&&(et=null,Bt(e,n));do try{Hf();break}catch(a){nu(e,a)}while(!0);if(Ys(),Ne=t,co.current=r,Ue!==null)throw Error(l(261));return Ge=null,en=0,Qe}function Hf(){for(;Ue!==null;)iu(Ue)}function If(){for(;Ue!==null&&!Zp();)iu(Ue)}function iu(e){var n=au(e.alternate,e,bn);e.memoizedProps=e.pendingProps,n===null?ru(e):Ue=n,Ca.current=null}function ru(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=kf(t,n,bn),t!==null){Ue=t;return}}else{if(t=jf(t,n),t!==null){t.flags&=32767,Ue=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Qe=6,Ue=null;return}}if(n=n.sibling,n!==null){Ue=n;return}Ue=n=e}while(n!==null);Qe===0&&(Qe=5)}function Mt(e,n,t){var r=Ee,a=Hn.transition;try{Hn.transition=null,Ee=1,Af(e,n,t,r)}finally{Hn.transition=a,Ee=r}return null}function Af(e,n,t,r){do gi();while(yt!==null);if((Ne&6)!==0)throw Error(l(327));t=e.finishedWork;var a=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(l(177));e.callbackNode=null,e.callbackPriority=0;var c=t.lanes|t.childLanes;if(ch(e,c),e===Ge&&(Ue=Ge=null,en=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||ho||(ho=!0,lu(vr,function(){return gi(),null})),c=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||c){c=Hn.transition,Hn.transition=null;var h=Ee;Ee=1;var x=Ne;Ne|=4,Ca.current=null,Sf(e,t),Qd(t,e),Kh(Ts),Nr=!!Ds,Ts=Ds=null,e.current=t,Cf(t),eh(),Ne=x,Ee=h,Hn.transition=c}else e.current=t;if(ho&&(ho=!1,yt=e,fo=a),c=e.pendingLanes,c===0&&(mt=null),ih(t.stateNode),mn(e,$e()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)a=n[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(po)throw po=!1,e=Ha,Ha=null,e;return(fo&1)!==0&&e.tag!==0&&gi(),c=e.pendingLanes,(c&1)!==0?e===Ia?nr++:(nr=0,Ia=e):nr=0,pt(),null}function gi(){if(yt!==null){var e=Vl(fo),n=Hn.transition,t=Ee;try{if(Hn.transition=null,Ee=16>e?16:e,yt===null)var r=!1;else{if(e=yt,yt=null,fo=0,(Ne&6)!==0)throw Error(l(331));var a=Ne;for(Ne|=4,ce=e.current;ce!==null;){var c=ce,h=c.child;if((ce.flags&16)!==0){var x=c.deletions;if(x!==null){for(var k=0;k<x.length;k++){var R=x[k];for(ce=R;ce!==null;){var G=ce;switch(G.tag){case 0:case 11:case 15:Xi(8,G,c)}var Z=G.child;if(Z!==null)Z.return=G,ce=Z;else for(;ce!==null;){G=ce;var Q=G.sibling,ae=G.return;if(Fd(G),G===R){ce=null;break}if(Q!==null){Q.return=ae,ce=Q;break}ce=ae}}}var de=c.alternate;if(de!==null){var ue=de.child;if(ue!==null){de.child=null;do{var Fe=ue.sibling;ue.sibling=null,ue=Fe}while(ue!==null)}}ce=c}}if((c.subtreeFlags&2064)!==0&&h!==null)h.return=c,ce=h;else e:for(;ce!==null;){if(c=ce,(c.flags&2048)!==0)switch(c.tag){case 0:case 11:case 15:Xi(9,c,c.return)}var N=c.sibling;if(N!==null){N.return=c.return,ce=N;break e}ce=c.return}}var b=e.current;for(ce=b;ce!==null;){h=ce;var E=h.child;if((h.subtreeFlags&2064)!==0&&E!==null)E.return=h,ce=E;else e:for(h=b;ce!==null;){if(x=ce,(x.flags&2048)!==0)try{switch(x.tag){case 0:case 11:case 15:lo(9,x)}}catch(pe){Pe(x,x.return,pe)}if(x===h){ce=null;break e}var ee=x.sibling;if(ee!==null){ee.return=x.return,ce=ee;break e}ce=x.return}}if(Ne=a,pt(),Pn&&typeof Pn.onPostCommitFiberRoot=="function")try{Pn.onPostCommitFiberRoot(kr,e)}catch{}r=!0}return r}finally{Ee=t,Hn.transition=n}}return!1}function ou(e,n,t){n=ui(t,n),n=bd(e,n,1),e=ft(e,n,1),n=ln(),e!==null&&(Ci(e,1,n),mn(e,n))}function Pe(e,n,t){if(e.tag===3)ou(e,e,t);else for(;n!==null;){if(n.tag===3){ou(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mt===null||!mt.has(r))){e=ui(t,e),e=Sd(n,e,1),n=ft(n,e,1),e=ln(),n!==null&&(Ci(n,1,e),mn(n,e));break}}n=n.return}}function Ef(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ln(),e.pingedLanes|=e.suspendedLanes&t,Ge===e&&(en&t)===t&&(Qe===4||Qe===3&&(en&130023424)===en&&500>$e()-Na?Bt(e,0):za|=t),mn(e,n)}function su(e,n){n===0&&((e.mode&1)===0?n=1:(n=br,br<<=1,(br&130023424)===0&&(br=4194304)));var t=ln();e=Gn(e,n),e!==null&&(Ci(e,n,t),mn(e,t))}function Lf(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),su(e,t)}function Df(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(l(314))}r!==null&&r.delete(n),su(e,t)}var au;au=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||pn.current)fn=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return fn=!1,vf(e,n,t);fn=(e.flags&131072)!==0}else fn=!1,Be&&(n.flags&1048576)!==0&&Wc(n,Ur,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;so(e,n),e=n.pendingProps;var a=ii(n,tn.current);ci(n,t),a=ra(null,n,r,e,a,t);var c=oa();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,hn(r)?(c=!0,$r(n)):c=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Gs(n),a.updater=ro,n.stateNode=a,a._reactInternals=n,ua(n,r,e,t),n=ga(null,n,r,!0,c,t)):(n.tag=0,Be&&c&&Ps(n),an(null,n,a,t),n=n.child),n;case 16:r=n.elementType;e:{switch(so(e,n),e=n.pendingProps,a=r._init,r=a(r._payload),n.type=r,a=n.tag=Rf(r),e=Bn(r,e),a){case 0:n=fa(null,n,r,e,t);break e;case 1:n=Dd(null,n,r,e,t);break e;case 11:n=Hd(null,n,r,e,t);break e;case 14:n=Id(null,n,r,Bn(r.type,e),t);break e}throw Error(l(306,r,""))}return n;case 0:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Bn(r,a),fa(e,n,r,a,t);case 1:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Bn(r,a),Dd(e,n,r,a,t);case 3:e:{if(Td(n),e===null)throw Error(l(387));r=n.pendingProps,c=n.memoizedState,a=c.element,Kc(e,n),Gr(n,r,null,t);var h=n.memoizedState;if(r=h.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:h.cache,pendingSuspenseBoundaries:h.pendingSuspenseBoundaries,transitions:h.transitions},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){a=ui(Error(l(423)),n),n=Rd(e,n,r,t,a);break e}else if(r!==a){a=ui(Error(l(424)),n),n=Rd(e,n,r,t,a);break e}else for(jn=ct(n.stateNode.containerInfo.firstChild),kn=n,Be=!0,_n=null,t=Yc(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(si(),r===a){n=Zn(e,n,t);break e}an(e,n,r,t)}n=n.child}return n;case 5:return Xc(n),e===null&&qs(n),r=n.type,a=n.pendingProps,c=e!==null?e.memoizedProps:null,h=a.children,Rs(r,a)?h=null:c!==null&&Rs(r,c)&&(n.flags|=32),Ld(e,n),an(e,n,h,t),n.child;case 6:return e===null&&qs(n),null;case 13:return _d(e,n,t);case 4:return Xs(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=ai(n,null,r,t):an(e,n,r,t),n.child;case 11:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Bn(r,a),Hd(e,n,r,a,t);case 7:return an(e,n,n.pendingProps,t),n.child;case 8:return an(e,n,n.pendingProps.children,t),n.child;case 12:return an(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,a=n.pendingProps,c=n.memoizedProps,h=a.value,Te(Qr,r._currentValue),r._currentValue=h,c!==null)if(Rn(c.value,h)){if(c.children===a.children&&!pn.current){n=Zn(e,n,t);break e}}else for(c=n.child,c!==null&&(c.return=n);c!==null;){var x=c.dependencies;if(x!==null){h=c.child;for(var k=x.firstContext;k!==null;){if(k.context===r){if(c.tag===1){k=Xn(-1,t&-t),k.tag=2;var R=c.updateQueue;if(R!==null){R=R.shared;var G=R.pending;G===null?k.next=k:(k.next=G.next,G.next=k),R.pending=k}}c.lanes|=t,k=c.alternate,k!==null&&(k.lanes|=t),Ks(c.return,t,n),x.lanes|=t;break}k=k.next}}else if(c.tag===10)h=c.type===n.type?null:c.child;else if(c.tag===18){if(h=c.return,h===null)throw Error(l(341));h.lanes|=t,x=h.alternate,x!==null&&(x.lanes|=t),Ks(h,t,n),h=c.sibling}else h=c.child;if(h!==null)h.return=c;else for(h=c;h!==null;){if(h===n){h=null;break}if(c=h.sibling,c!==null){c.return=h.return,h=c;break}h=h.return}c=h}an(e,n,a.children,t),n=n.child}return n;case 9:return a=n.type,r=n.pendingProps.children,ci(n,t),a=zn(a),r=r(a),n.flags|=1,an(e,n,r,t),n.child;case 14:return r=n.type,a=Bn(r,n.pendingProps),a=Bn(r.type,a),Id(e,n,r,a,t);case 15:return Ad(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Bn(r,a),so(e,n),n.tag=1,hn(r)?(e=!0,$r(n)):e=!1,ci(n,t),kd(n,r,a),ua(n,r,a,t),ga(null,n,r,!0,e,t);case 19:return Md(e,n,t);case 22:return Ed(e,n,t)}throw Error(l(156,n.tag))};function lu(e,n){return Pl(e,n)}function Tf(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function In(e,n,t,r){return new Tf(e,n,t,r)}function Ra(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rf(e){if(typeof e=="function")return Ra(e)?1:0;if(e!=null){if(e=e.$$typeof,e===re)return 11;if(e===se)return 14}return 2}function vt(e,n){var t=e.alternate;return t===null?(t=In(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function xo(e,n,t,r,a,c){var h=2;if(r=e,typeof e=="function")Ra(e)&&(h=1);else if(typeof e=="string")h=5;else e:switch(e){case q:return Ot(t.children,a,c,n);case W:h=8,a|=8;break;case $:return e=In(12,t,n,a|2),e.elementType=$,e.lanes=c,e;case he:return e=In(13,t,n,a),e.elementType=he,e.lanes=c,e;case te:return e=In(19,t,n,a),e.elementType=te,e.lanes=c,e;case X:return wo(t,a,c,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case J:h=10;break e;case ne:h=9;break e;case re:h=11;break e;case se:h=14;break e;case fe:h=16,r=null;break e}throw Error(l(130,e==null?e:typeof e,""))}return n=In(h,t,n,a),n.elementType=e,n.type=r,n.lanes=c,n}function Ot(e,n,t,r){return e=In(7,e,r,n),e.lanes=t,e}function wo(e,n,t,r){return e=In(22,e,r,n),e.elementType=X,e.lanes=t,e.stateNode={isHidden:!1},e}function _a(e,n,t){return e=In(6,e,null,n),e.lanes=t,e}function Ba(e,n,t){return n=In(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function _f(e,n,t,r,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ds(0),this.expirationTimes=ds(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ma(e,n,t,r,a,c,h,x,k){return e=new _f(e,n,t,x,k),n===1?(n=1,c===!0&&(n|=8)):n=0,c=In(3,null,null,n),e.current=c,c.stateNode=e,c.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gs(c),e}function Bf(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function cu(e){if(!e)return ut;e=e._reactInternals;e:{if(Nt(e)!==e||e.tag!==1)throw Error(l(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(hn(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(l(171))}if(e.tag===1){var t=e.type;if(hn(t))return Bc(e,t,n)}return n}function du(e,n,t,r,a,c,h,x,k){return e=Ma(t,r,!0,e,a,c,h,x,k),e.context=cu(null),t=e.current,r=ln(),a=xt(t),c=Xn(r,a),c.callback=n??null,ft(t,c,a),e.current.lanes=a,Ci(e,a,r),mn(e,r),e}function vo(e,n,t,r){var a=n.current,c=ln(),h=xt(a);return t=cu(t),n.context===null?n.context=t:n.pendingContext=t,n=Xn(c,h),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=ft(a,n,h),e!==null&&(Wn(e,a,h,c),Jr(e,a,h)),h}function ko(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function uu(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Oa(e,n){uu(e,n),(e=e.alternate)&&uu(e,n)}function Mf(){return null}var pu=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wa(e){this._internalRoot=e}jo.prototype.render=Wa.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(l(409));vo(e,n,null,null)},jo.prototype.unmount=Wa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;_t(function(){vo(null,e,null,null)}),n[Yn]=null}};function jo(e){this._internalRoot=e}jo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Kl();e={blockedOn:null,target:e,priority:n};for(var t=0;t<st.length&&n!==0&&n<st[t].priority;t++);st.splice(t,0,e),t===0&&Xl(e)}};function Pa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function hu(){}function Of(e,n,t,r,a){if(a){if(typeof r=="function"){var c=r;r=function(){var R=ko(h);c.call(R)}}var h=du(n,r,e,0,null,!1,!1,"",hu);return e._reactRootContainer=h,e[Yn]=h.current,Oi(e.nodeType===8?e.parentNode:e),_t(),h}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var x=r;r=function(){var R=ko(k);x.call(R)}}var k=Ma(e,0,!1,null,null,!1,!1,"",hu);return e._reactRootContainer=k,e[Yn]=k.current,Oi(e.nodeType===8?e.parentNode:e),_t(function(){vo(n,k,t,r)}),k}function So(e,n,t,r,a){var c=t._reactRootContainer;if(c){var h=c;if(typeof a=="function"){var x=a;a=function(){var k=ko(h);x.call(k)}}vo(n,h,e,a)}else h=Of(t,n,e,a,r);return ko(h)}Yl=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Si(n.pendingLanes);t!==0&&(us(n,t|1),mn(n,$e()),(Ne&6)===0&&(fi=$e()+500,pt()))}break;case 13:_t(function(){var r=Gn(e,1);if(r!==null){var a=ln();Wn(r,e,1,a)}}),Oa(e,1)}},ps=function(e){if(e.tag===13){var n=Gn(e,134217728);if(n!==null){var t=ln();Wn(n,e,134217728,t)}Oa(e,134217728)}},Ql=function(e){if(e.tag===13){var n=xt(e),t=Gn(e,n);if(t!==null){var r=ln();Wn(t,e,n,r)}Oa(e,n)}},Kl=function(){return Ee},Jl=function(e,n){var t=Ee;try{return Ee=e,n()}finally{Ee=t}},rs=function(e,n,t){switch(n){case"input":if(ke(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var a=Wr(r);if(!a)throw Error(l(90));xn(r),ke(r,a)}}}break;case"textarea":Cl(e,t);break;case"select":n=t.value,n!=null&&wn(e,!!t.multiple,n,!1)}},Tl=La,Rl=_t;var Wf={usingClientEntryPoint:!1,Events:[$i,ni,Wr,Ll,Dl,La]},tr={findFiberByHostInstance:Ht,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pf={bundleType:tr.bundleType,version:tr.version,rendererPackageName:tr.rendererPackageName,rendererConfig:tr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:K.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ol(e),e===null?null:e.stateNode},findFiberByHostInstance:tr.findFiberByHostInstance||Mf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Co=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Co.isDisabled&&Co.supportsFiber)try{kr=Co.inject(Pf),Pn=Co}catch{}}return yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wf,yn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pa(n))throw Error(l(200));return Bf(e,n,null,t)},yn.createRoot=function(e,n){if(!Pa(e))throw Error(l(299));var t=!1,r="",a=pu;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=Ma(e,1,!1,null,null,t,!1,r,a),e[Yn]=n.current,Oi(e.nodeType===8?e.parentNode:e),new Wa(n)},yn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(l(188)):(e=Object.keys(e).join(","),Error(l(268,e)));return e=Ol(n),e=e===null?null:e.stateNode,e},yn.flushSync=function(e){return _t(e)},yn.hydrate=function(e,n,t){if(!bo(n))throw Error(l(200));return So(null,e,n,!0,t)},yn.hydrateRoot=function(e,n,t){if(!Pa(e))throw Error(l(405));var r=t!=null&&t.hydratedSources||null,a=!1,c="",h=pu;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(c=t.identifierPrefix),t.onRecoverableError!==void 0&&(h=t.onRecoverableError)),n=du(n,null,e,1,t??null,a,!1,c,h),e[Yn]=n.current,Oi(e),r)for(e=0;e<r.length;e++)t=r[e],a=t._getVersion,a=a(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,a]:n.mutableSourceEagerHydrationData.push(t,a);return new jo(n)},yn.render=function(e,n,t){if(!bo(n))throw Error(l(200));return So(null,e,n,!1,t)},yn.unmountComponentAtNode=function(e){if(!bo(e))throw Error(l(40));return e._reactRootContainer?(_t(function(){So(null,null,e,!1,function(){e._reactRootContainer=null,e[Yn]=null})}),!0):!1},yn.unstable_batchedUpdates=La,yn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!bo(t))throw Error(l(200));if(e==null||e._reactInternals===void 0)throw Error(l(38));return So(e,n,t,!1,r)},yn.version="18.3.1-next-f1338f8080-20240426",yn}var ku;function Jf(){if(ku)return qa.exports;ku=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(s){console.error(s)}}return o(),qa.exports=Kf(),qa.exports}var ju;function Gf(){if(ju)return zo;ju=1;var o=Jf();return zo.createRoot=o.createRoot,zo.hydrateRoot=o.hydrateRoot,zo}var Xf=Gf();const Zf=up(Xf);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),pp=(...o)=>o.filter((s,l,d)=>!!s&&s.trim()!==""&&d.indexOf(s)===l).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ng={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=S.forwardRef(({color:o="currentColor",size:s=24,strokeWidth:l=2,absoluteStrokeWidth:d,className:u="",children:p,iconNode:g,...f},y)=>S.createElement("svg",{ref:y,...ng,width:s,height:s,stroke:o,strokeWidth:d?Number(l)*24/Number(s):l,className:pp("lucide",u),...f},[...g.map(([w,v])=>S.createElement(w,v)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=(o,s)=>{const l=S.forwardRef(({className:d,...u},p)=>S.createElement(tg,{ref:p,iconNode:s,className:pp(`lucide-${eg(o)}`,d),...u}));return l.displayName=`${o}`,l};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=ye("ArrowDownUp",[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"m21 8-4-4-4 4",key:"1c9v7m"}],["path",{d:"M17 4v16",key:"7dpous"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=ye("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=ye("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=ye("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=ye("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oo=ye("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=ye("Bug",[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=ye("CalendarCheck",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tl=ye("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=ye("CalendarPlus",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",key:"3spt84"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M16 19h6",key:"xwg31i"}],["path",{d:"M19 16v6",key:"tddt3s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=ye("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=ye("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=ye("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wo=ye("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=ye("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=ye("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=ye("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=ye("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=ye("Clock3",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=ye("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=ye("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=ye("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const il=ye("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=ye("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=ye("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=ye("FileUp",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=ye("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=ye("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mp=ye("Folder",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=ye("Headphones",[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=ye("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dr=ye("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=ye("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=ye("Library",[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=ye("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=ye("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=ye("ListOrdered",[["path",{d:"M10 12h11",key:"6m4ad9"}],["path",{d:"M10 18h11",key:"11hvi2"}],["path",{d:"M10 6h11",key:"c7qv1k"}],["path",{d:"M4 10h2",key:"16xx2s"}],["path",{d:"M4 6h1v4",key:"cnovpq"}],["path",{d:"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",key:"m9a95d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lr=ye("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=ye("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=ye("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=ye("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ur=ye("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=ye("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=ye("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=ye("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rl=ye("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qo=ye("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=ye("StickyNote",[["path",{d:"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",key:"qazsjp"}],["path",{d:"M15 3v4a2 2 0 0 0 2 2h4",key:"40519r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=ye("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uo=ye("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=ye("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=ye("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=ye("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Hu=[{id:"home",label:"首页",icon:mg},{id:"categories",label:"分类",icon:mp},{id:"library",label:"词库",icon:un},{id:"mine",label:"我的",icon:wg}];function jg({activePage:o,onNavigate:s,showMobileNav:l,children:d}){return i.jsxs("div",{className:"app-shell",children:[i.jsxs("aside",{className:"sidebar",children:[i.jsxs("div",{className:"brand-lockup",children:[i.jsx("div",{className:"brand-icon",children:i.jsx(un,{size:23})}),i.jsxs("div",{children:[i.jsx("div",{className:"brand-name",children:"轻学单词"}),i.jsx("div",{className:"brand-subtitle",children:"QINGXUE WORDS"})]})]}),i.jsx("div",{className:"sidebar-label",children:"学习空间"}),i.jsx("nav",{className:"side-nav","aria-label":"主导航",children:Hu.map(({id:u,label:p,icon:g})=>i.jsxs("button",{className:`nav-item ${o===u?"active":""}`,onClick:()=>s(u),children:[i.jsx(g,{size:19,strokeWidth:1.9}),i.jsx("span",{children:p}),o===u&&i.jsx("span",{className:"active-dot"})]},u))}),i.jsxs("div",{className:"sidebar-bottom",children:[i.jsxs("div",{className:"sidebar-note",children:[i.jsx("div",{className:"note-mark",children:"✦"}),i.jsxs("p",{children:["每天一点点，",i.jsx("br",{}),"慢慢记住更多。"]})]}),i.jsx("div",{className:"version-text",children:"轻学单词 · 初版 0.1"})]})]}),i.jsxs("div",{className:"main-column",children:[i.jsx("main",{className:"page-content",children:d}),l&&i.jsx("nav",{className:"mobile-nav","aria-label":"底部导航",children:Hu.map(({id:u,label:p,icon:g})=>i.jsxs("button",{className:`mobile-nav-item ${o===u?"active":""}`,onClick:()=>s(u),children:[i.jsx(g,{size:21,strokeWidth:1.9}),i.jsx("span",{children:p})]},u))})]})]})}const bg="qingxue-words",Sg=8,B={dictionaries:"dictionaries",words:"words",categories:"categories",wordCategories:"wordCategories",reviewRecords:"reviewRecords",learningSessions:"learningSessions",learningHistory:"learningHistory",dailyRecords:"dailyRecords",learningDictionaries:"learningDictionaries",learningDictionaryWords:"learningDictionaryWords"},Cg="personal",ol="unfiled";function kp(o){if(o.objectStoreNames.contains(B.learningDictionaries))return;const s=o.createObjectStore(B.learningDictionaries,{keyPath:"id"});s.createIndex("dictionaryId","dictionaryId",{unique:!1}),s.createIndex("dictionaryType","dictionaryType",{unique:!1}),s.createIndex("dictionaryType_dictionaryId",["dictionaryType","dictionaryId"],{unique:!0}),s.createIndex("addedAt","addedAt",{unique:!1})}function jp(o){if(o.objectStoreNames.contains(B.learningDictionaryWords))return;const s=o.createObjectStore(B.learningDictionaryWords,{keyPath:"id"});s.createIndex("wordId","wordId",{unique:!1}),s.createIndex("dictionaryId","dictionaryId",{unique:!1}),s.createIndex("dictionaryType","dictionaryType",{unique:!1}),s.createIndex("dictionaryType_dictionaryId",["dictionaryType","dictionaryId"],{unique:!1}),s.createIndex("dictionaryType_dictionaryId_wordId",["dictionaryType","dictionaryId","wordId"],{unique:!0}),s.createIndex("addedAt","addedAt",{unique:!1})}function bp(o){return{id:ol,name:"未命名词库",type:"unfiled",status:"active",description:"默认收纳尚未归类的单词",isSystem:!0,createdAt:o,updatedAt:o}}function zg(o){const s=o.get(ol);s.onsuccess=()=>{const l=s.result,d=Date.now();if(!l){o.add(bp(d));return}const u={...l,id:ol,name:"未命名词库",type:"unfiled",status:"active",description:l.description||"默认收纳尚未归类的单词",isSystem:!0,createdAt:l.createdAt||d,updatedAt:l.type!=="unfiled"||l.name!=="未命名词库"||l.status!=="active"||!l.isSystem?d:l.updatedAt||d};o.put(u)}}function Iu(o){const s=o.createObjectStore(B.dictionaries,{keyPath:"id"});s.createIndex("type","type",{unique:!1}),s.createIndex("status","status",{unique:!1});const l=o.createObjectStore(B.words,{keyPath:"wordId"});l.createIndex("dictionaryId","dictionaryId",{unique:!1}),l.createIndex("word","word",{unique:!1}),l.createIndex("createdAt","createdAt",{unique:!1}),l.createIndex("dictionaryId_normalizedWord",["dictionaryId","normalizedWord"],{unique:!0});const d=o.createObjectStore(B.categories,{keyPath:"categoryId"});d.createIndex("name","name",{unique:!1}),d.createIndex("createdAt","createdAt",{unique:!1});const u=o.createObjectStore(B.wordCategories,{keyPath:"id"});u.createIndex("wordId","wordId",{unique:!1}),u.createIndex("categoryId","categoryId",{unique:!1}),u.createIndex("wordId_categoryId",["wordId","categoryId"],{unique:!0});const p=o.createObjectStore(B.reviewRecords,{keyPath:"wordId"});p.createIndex("nextReviewAt","nextReviewAt",{unique:!1}),p.createIndex("masteryStatus","masteryStatus",{unique:!1});const g=o.createObjectStore(B.learningSessions,{keyPath:"id"});g.createIndex("status","status",{unique:!1}),g.createIndex("updatedAt","updatedAt",{unique:!1});const f=o.createObjectStore(B.learningHistory,{keyPath:"id"});f.createIndex("completedAt","completedAt",{unique:!1}),f.createIndex("dictionaryId","dictionaryId",{unique:!1}),o.createObjectStore(B.dailyRecords,{keyPath:"date"}).createIndex("completedAt","completedAt",{unique:!1}),kp(o),jp(o);const w=Date.now();s.add({id:Cg,name:"我的词库",type:"personal",status:"active",description:"个人学习单词汇总",isSystem:!0,createdAt:w,updatedAt:w}),s.add(bp(w))}function fr(){return new Promise((o,s)=>{if(typeof indexedDB>"u"){s(new Error("当前浏览器不支持本地数据库"));return}let l=!1;const d=indexedDB.open(bg,Sg);d.onupgradeneeded=u=>{var f;const p=d.result,g=u.oldVersion;try{if(g===0){Iu(p);return}if(g<5){Array.from(p.objectStoreNames).forEach(y=>{p.deleteObjectStore(y)}),Iu(p);return}if(g<6&&kp(p),g<7&&jp(p),g<8){if(!p.objectStoreNames.contains(B.dictionaries))throw new Error("词库数据表不存在，无法初始化未命名词库");const y=d.transaction.objectStore(B.dictionaries);zg(y)}}catch(y){(f=d.transaction)==null||f.abort(),console.error("数据库结构升级失败：",y)}},d.onsuccess=()=>{const u=d.result;if(l){u.close();return}l=!0,u.onversionchange=()=>{u.close()},o(u)},d.onerror=()=>{l||(l=!0,s(d.error||new Error("数据库打开失败")))},d.onblocked=()=>{l||(l=!0,s(new Error("数据库升级被其他页面阻止，请关闭其他轻学单词页面后重试")))}})}async function He(o,s,l,d){const u=await fr();return new Promise((p,g)=>{let f=!1,y;const w=()=>f?!1:(f=!0,u.close(),!0);try{y=u.transaction(o,s)}catch(v){w(),g(v instanceof Error?v:new Error("数据库事务创建失败"));return}y.oncomplete=()=>{if(w())try{p(d?d():void 0)}catch(v){g(v instanceof Error?v:new Error("获取数据库操作结果失败"))}},y.onerror=()=>{w()&&g(y.error||new Error("数据库事务执行失败"))},y.onabort=()=>{w()&&g(y.error||new Error("数据库事务已中止"))};try{l(y)}catch(v){try{y.abort()}catch{}w()&&g(v instanceof Error?v:new Error("数据库操作初始化失败"))}})}const Ng=[{name:"OpenDictionary",url:"https://api.opendictionary.dev/api/v2/entries/en/"},{name:"DictionaryAPI",url:"https://api.dictionaryapi.dev/api/v2/entries/en/"}];async function Hg(o){const s=o.trim().toLowerCase();if(!s)return[];const l=await Promise.all(Ng.map(async p=>{try{const g=await fetch(`${p.url}${encodeURIComponent(s)}`);if(!g.ok)return{name:p.name,success:!1,data:[]};const f=await g.json(),y=Array.isArray(f)?f:[];return{name:p.name,success:y.length>0,data:y}}catch(g){return console.warn(`${p.name} 查询失败：`,g),{name:p.name,success:!1,data:[]}}}));console.group(`双词典合并查询：${s}`),l.forEach(p=>{console.log(p.name,p.success,p.data)}),console.groupEnd();const d=l.filter(p=>p.success);if(d.length===0)throw new Error("两个免费词典都没有查询到这个单词");return d.flatMap(p=>p.data.map(g=>({entry:g,apiName:p.name})))}function Ig(o){if(!o||!o.trim())return"";let s=o.trim();return s=s.replace(/ɹ/g,"r"),s=s.replace(/^\/+|\/+$/g,""),s?`/${s}/`:""}function Ag(o){return/(?:en[-_]us|(?:^|[\/_.-])us(?:[\/_.-]|$)|-us\.)/i.test(o)}function Eg(o){if(o)return o.startsWith("//")?`https:${o}`:o}function Lg(o){var l,d,u;const s=o.find(p=>!!(p.item.audio&&Ag(p.item.audio)));return s?{phonetic:Ig(s.item.text),audioUrl:Eg(s.item.audio),pronunciationSource:s.item.sourceUrl||((l=s.entry.sourceUrls)==null?void 0:l[0])||void 0,pronunciationLicense:((d=s.item.license)==null?void 0:d.name)||((u=s.entry.license)==null?void 0:u.name)||void 0}:{phonetic:"",audioUrl:void 0,pronunciationSource:void 0,pronunciationLicense:void 0}}function sl(o){return o.trim().toLowerCase().replace(/\s+/g," ")}function jt(o){const s=new Map;return o.forEach(l=>{if(!l||!l.trim())return;const d=l.trim(),u=sl(d);s.has(u)||s.set(u,d)}),Array.from(s.values())}function Wt(o){return Array.isArray(o)?o.filter(s=>typeof s=="string"&&s.trim().length>0):[]}function Dg(o){var g,f,y;const s=new Map,l=[],d=[],u=new Map;for(const{entry:w,apiName:v}of o){l.push(...Wt(w.synonyms)),d.push(...Wt(w.antonyms));const C=Wt(w.sourceUrls),D=((g=w.license)==null?void 0:g.name)||void 0,H=`${v}:${C.join("|")}`;u.has(H)||u.set(H,{api:v,sourceUrls:C,license:D});for(const _ of w.meanings||[]){const I=_.partOfSpeech||"其他",O=sl(I);s.has(O)||s.set(O,{partOfSpeech:I,definitions:new Map,synonyms:[],antonyms:[]});const Y=s.get(O);Y.synonyms.push(...Wt(_.synonyms)),Y.antonyms.push(...Wt(_.antonyms));for(const V of _.definitions||[]){const P=((f=V.definition)==null?void 0:f.trim())||"";if(!P)continue;const K=sl(P);Y.definitions.has(K)||Y.definitions.set(K,{text:P,examples:[],synonyms:[],antonyms:[],sources:[]});const M=Y.definitions.get(K);M.synonyms.push(...Wt(V.synonyms)),M.antonyms.push(...Wt(V.antonyms)),M.sources.push(v);const U=(y=V.example)==null?void 0:y.trim();U&&M.examples.push(U)}}}return{meanings:Array.from(s.values()).map(w=>({partOfSpeech:w.partOfSpeech,synonyms:jt(w.synonyms),antonyms:jt(w.antonyms),definitions:Array.from(w.definitions.values()).map(v=>({text:v.text,translation:"",examples:jt(v.examples).map(C=>({english:C,chinese:""})),synonyms:jt(v.synonyms),antonyms:jt(v.antonyms),sources:jt(v.sources)}))})),synonyms:jt(l),antonyms:jt(d),sources:Array.from(u.values())}}function Tg(){const o=new Map,s=d=>d.trim().toLowerCase().replace(/\s+/g," ");async function l(d){const u=d.trim();if(!u)return"";const p=s(u),g=o.get(p);if(g)return g;const f=(async()=>{var y;try{const w=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(u)}&langpair=en|zh-CN`,v=await fetch(w);if(!v.ok)throw new Error("翻译请求失败");const C=await v.json();if(C.responseStatus!==200)throw new Error("翻译服务暂时不可用");return((y=C.responseData)==null?void 0:y.translatedText)||u}catch(w){return console.warn("翻译失败：",u,w),u}})();return o.set(p,f),f}return l}async function Sp(o){var l,d;const s=o.trim().toLowerCase();if(!s)return null;try{const u=await Hg(s),p=u.flatMap(({entry:M})=>(M.phonetics||[]).filter(U=>!!U.audio).map(U=>({item:U,entry:M}))),g=Lg(p),{phonetic:f,audioUrl:y,pronunciationSource:w,pronunciationLicense:v}=g,C=Dg(u),{meanings:D,synonyms:H,antonyms:_,sources:I}=C,O=Tg();await Promise.all(D.flatMap(M=>M.definitions.map(async U=>{U.translation=await O(U.text),U.examples=await Promise.all(U.examples.map(async q=>({english:q.english,chinese:await O(q.english)})))})));const Y=D[0],V=Y==null?void 0:Y.definitions[0],P=V==null?void 0:V.examples[0],K={word:((d=(l=u[0])==null?void 0:l.entry)==null?void 0:d.word)||s,phonetic:f,meaning:(V==null?void 0:V.translation)||"",partOfSpeech:(Y==null?void 0:Y.partOfSpeech)||"",example:(P==null?void 0:P.english)||"",exampleTranslation:(P==null?void 0:P.chinese)||"",audioUrl:y,meanings:D,synonyms:H,antonyms:_,pronunciationSource:w,pronunciationLicense:v,sources:I};return console.log("最终合并词条：",K),K}catch(u){return console.error("单词查询失败：",u),null}}const Ke="unfiled",qt="personal";function Rg(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`dictionary_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function _g(o){if(o.type!=="topic"||o.isSystem)throw new Error("该词库不允许修改")}async function St(){let o=[];return He(B.dictionaries,"readonly",s=>{const l=s.objectStore(B.dictionaries).getAll();l.onsuccess=()=>{o=l.result}},()=>o.sort((s,l)=>s.createdAt-l.createdAt))}async function En(o){let s;return He(B.dictionaries,"readonly",l=>{const d=l.objectStore(B.dictionaries).get(o);d.onsuccess=()=>{s=d.result}},()=>s)}async function Bg(){let o=[];return He(B.dictionaries,"readonly",s=>{const l=s.objectStore(B.dictionaries).index("status").getAll("active");l.onsuccess=()=>{o=l.result}},()=>o.sort((s,l)=>s.createdAt-l.createdAt))}async function hl(o){var u;const s=o.name.trim();if(!s)throw new Error("词库名称不能为空");const l=Date.now(),d={id:Rg(),name:s,type:"topic",status:"active",description:((u=o.description)==null?void 0:u.trim())??"",isSystem:!1,createdAt:l,updatedAt:l};return He(B.dictionaries,"readwrite",p=>{p.objectStore(B.dictionaries).add(d)},()=>d)}async function Mg(o,s){if(s.name!==void 0&&!s.name.trim())throw new Error("词库名称不能为空");let l;return He(B.dictionaries,"readwrite",d=>{const u=d.objectStore(B.dictionaries),p=u.get(o);p.onsuccess=()=>{const g=p.result;g&&(_g(g),l={...g,name:s.name!==void 0?s.name.trim():g.name,description:s.description!==void 0?s.description.trim():g.description,updatedAt:Date.now()},u.put(l))}},()=>{if(!l)throw new Error("词库不存在或无法修改");return l})}async function Cp(o,s){let l,d;return He(B.dictionaries,"readwrite",u=>{const p=u.objectStore(B.dictionaries),g=p.get(o);g.onsuccess=()=>{const f=g.result;if(!f){d="词库不存在";return}if(f.type==="personal"){if(s==="inactive"){d="个人词库不能停用";return}l=f;return}if(f.type==="unfiled"){if(s==="inactive"){d="未命名词库不能停用";return}if(f.status==="active"){l=f;return}l={...f,status:"active",updatedAt:Date.now()},p.put(l);return}if(f.type!=="topic"||f.isSystem){d="该词库不允许修改状态";return}if(f.status===s){l=f;return}l={...f,status:s,updatedAt:Date.now()},p.put(l)}},()=>{if(d)throw new Error(d);if(!l)throw new Error("词库状态修改失败");return l})}async function Og(o){return Cp(o,"inactive")}async function Wg(o){return Cp(o,"active")}async function Pg(o){let s,l;return He(B.dictionaries,"readwrite",d=>{const u=d.objectStore(B.dictionaries),p=u.get(o);p.onsuccess=()=>{const g=p.result;if(!g){l="测试词库不存在";return}if(g.type!=="topic"||g.isSystem){l="禁止删除个人词库、未命名词库或系统词库";return}if(g.name!=="Storage测试词库"||g.description!=="用于验证词库 Storage 的创建、修改和状态管理"){l="该词库不是指定的测试词库，禁止删除";return}s=g,u.delete(o)}},()=>{if(l)throw new Error(l);if(!s)throw new Error("测试词库清理失败");return s})}function $g(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`word_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function fl(o){return o.trim().toLowerCase()}function Fg(o){if(o.status!=="active")throw new Error("该词库已停用，不能添加单词");if(o.type!=="unfiled"&&o.type!=="topic")throw new Error("该词库不允许直接添加单词")}async function gl(o){const s=o.data.word.trim(),l=fl(s),d=o.dictionaryId??Ke;if(!l)throw new Error("单词不能为空");let u="added",p;const g=Date.now(),f=o.data,y={...o.data,word:s,wordId:$g(),dictionaryId:d,normalizedWord:l,pronunciationHint:f.pronunciationHint??"",visualHint:f.visualHint??"",notes:f.notes??"",createdAt:g,updatedAt:g};return He([B.dictionaries,B.words],"readwrite",w=>{const v=w.objectStore(B.dictionaries),C=w.objectStore(B.words),D=v.get(d);D.onsuccess=()=>{const H=D.result;if(!H){p="指定的词库不存在";return}try{Fg(H)}catch(I){p=I instanceof Error?I.message:"该词库不允许添加单词";return}const _=C.add(y);_.onerror=I=>{var O;((O=_.error)==null?void 0:O.name)==="ConstraintError"&&(I.preventDefault(),I.stopPropagation(),u="exists")}}},()=>{if(p)throw new Error(p);return u})}async function Au(o){let s;return He(B.words,"readonly",l=>{const d=l.objectStore(B.words).get(o);d.onsuccess=()=>{s=d.result}},()=>s)}async function mi(o,s){const l=fl(s);if(!l)return;let d;return He(B.words,"readonly",u=>{const p=u.objectStore(B.words).index("dictionaryId_normalizedWord").get([o,l]);p.onsuccess=()=>{d=p.result}},()=>d)}async function yi(o){let s=[];return He(B.words,"readonly",l=>{const d=l.objectStore(B.words).index("dictionaryId").getAll(o);d.onsuccess=()=>{s=d.result}},()=>s.sort((l,d)=>l.createdAt-d.createdAt))}async function Ft(){let o=[];return He(B.words,"readonly",s=>{const l=s.objectStore(B.words).getAll();l.onsuccess=()=>{o=l.result}},()=>o.sort((s,l)=>s.createdAt-l.createdAt))}async function pr(o,s){let l,d;return He(B.words,"readwrite",u=>{const p=u.objectStore(B.words),g=p.get(o);g.onsuccess=()=>{var v,C,D,H;const f=g.result;if(!f){d="单词不存在";return}const y=((v=s.data)==null?void 0:v.word)!==void 0?s.data.word.trim():f.word,w=fl(y);if(!w){d="单词不能为空";return}l={...f,...s.data,wordId:f.wordId,dictionaryId:f.dictionaryId,createdAt:f.createdAt,word:y,normalizedWord:w,pronunciationHint:s.pronunciationHint??((C=s.data)==null?void 0:C.pronunciationHint)??f.pronunciationHint,visualHint:s.visualHint??((D=s.data)==null?void 0:D.visualHint)??f.visualHint,notes:s.notes??((H=s.data)==null?void 0:H.notes)??f.notes,updatedAt:Date.now()},p.put(l)}},()=>{if(d)throw new Error(d);if(!l)throw new Error("单词修改失败");return l})}function qg(o,s,l){const d=o.get(l);return d.onsuccess=()=>{if(!d.result)return;o.delete(l);const p=s.index("wordId").getAllKeys(l);p.onsuccess=()=>{p.result.forEach(g=>{s.delete(g)})}},d}async function Ug(o){let s;return He([B.words,B.wordCategories],"readwrite",l=>{const d=l.objectStore(B.words),u=l.objectStore(B.wordCategories),p=qg(d,u,o);p.addEventListener("success",()=>{p.result||(s="单词不存在")})},()=>{if(s)throw new Error(s)})}async function Vg(o){let s=0;return He(B.words,"readonly",l=>{const d=l.objectStore(B.words).index("dictionaryId").count(o);d.onsuccess=()=>{s=d.result}},()=>s)}function Yg(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`relation_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}async function ml(o,s,l="common"){let d,u;const p=Date.now(),g={id:Yg(),wordId:o,categoryId:s,level:l,createdAt:p,updatedAt:p};return He([B.words,B.categories,B.wordCategories],"readwrite",f=>{const y=f.objectStore(B.words),w=f.objectStore(B.categories),v=f.objectStore(B.wordCategories),C=y.get(o);C.onsuccess=()=>{if(!C.result){u="单词不存在";return}const D=w.get(s);D.onsuccess=()=>{if(!D.result){u="分类不存在";return}const H=v.index("wordId_categoryId").get([o,s]);H.onsuccess=()=>{if(H.result){u="该单词已经关联此分类";return}d=g,v.add(g)}}}},()=>{if(u)throw new Error(u);if(!d)throw new Error("添加分类关联失败");return d})}async function gr(o){let s=[];return He(B.wordCategories,"readonly",l=>{const d=l.objectStore(B.wordCategories).index("wordId").getAll(o);d.onsuccess=()=>{s=d.result}},()=>s.sort((l,d)=>l.createdAt-d.createdAt))}async function zp(o){let s=[];return He(B.wordCategories,"readonly",l=>{const d=l.objectStore(B.wordCategories).index("categoryId").getAll(o);d.onsuccess=()=>{s=d.result}},()=>s.sort((l,d)=>l.createdAt-d.createdAt))}async function Qg(o,s,l){let d,u;return He(B.wordCategories,"readwrite",p=>{const g=p.objectStore(B.wordCategories),f=g.index("wordId_categoryId").get([o,s]);f.onsuccess=()=>{const y=f.result;if(!y){u="单词分类关联不存在";return}if(y.level===l){d=y;return}d={...y,level:l,updatedAt:Date.now()},g.put(d)}},()=>{if(u)throw new Error(u);if(!d)throw new Error("修改分类关联等级失败");return d})}async function Kg(o,s){let l;return He(B.wordCategories,"readwrite",d=>{const u=d.objectStore(B.wordCategories),p=u.index("wordId_categoryId").getKey([o,s]);p.onsuccess=()=>{if(p.result===void 0){l="单词分类关联不存在";return}u.delete(p.result)}},()=>{if(l)throw new Error(l)})}const Jg=JSON.parse(`[{"mainCategory":"数字","subCategory":"基数词","word":"zero","phonetic":"/ˈzɪroʊ/","meaning":"零","partOfSpeech":"numeral","pronunciationHint":"贼柔","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问比分","dialogue":[{"speaker":"A","english":"What's the score?","chinese":"比分是多少？","phonetic":"/wʌts ðə skɔːr/","pronunciationHint":"沃茨 德 斯考儿"},{"speaker":"B","english":"It's three to zero.","chinese":"三比零。","phonetic":"/ɪts θriː tə ˈzɪroʊ/","pronunciationHint":"伊茨 思瑞 特 贼柔"}]},{"scene":"手机电量","dialogue":[{"speaker":"A","english":"How much battery do you have?","chinese":"你的手机还剩多少电？","phonetic":"/haʊ mʌtʃ ˈbætəri də juː hæv/","pronunciationHint":"好 马奇 拜特瑞 德优 海夫"},{"speaker":"B","english":"Zero. My phone just died.","chinese":"零了，我手机刚刚没电了。","phonetic":"/ˈzɪroʊ maɪ foʊn dʒʌst daɪd/","pronunciationHint":"贼柔 麦 佛恩 贾斯特 戴德"}]},{"scene":"价格确认","dialogue":[{"speaker":"A","english":"How much is the delivery fee?","chinese":"配送费是多少？","phonetic":"/haʊ mʌtʃ ɪz ðə dɪˈlɪvəri fiː/","pronunciationHint":"好 马奇 伊兹 德 迪利佛瑞 菲"},{"speaker":"B","english":"It's zero dollars.","chinese":"免费，不收钱。","phonetic":"/ɪts ˈzɪroʊ ˈdɑːlərz/","pronunciationHint":"伊茨 贼柔 达勒儿兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"one","phonetic":"/wʌn/","meaning":"一","partOfSpeech":"numeral","pronunciationHint":"万","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"点一杯咖啡","dialogue":[{"speaker":"A","english":"What would you like?","chinese":"你想要什么？","phonetic":"/wʌt wʊd juː laɪk/","pronunciationHint":"沃特 沃德优 莱克"},{"speaker":"B","english":"One coffee, please.","chinese":"请给我一杯咖啡。","phonetic":"/wʌn ˈkɔːfi pliːz/","pronunciationHint":"万 考菲 普利兹"}]},{"scene":"询问人数","dialogue":[{"speaker":"A","english":"How many people are coming?","chinese":"有多少人要来？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ˈkʌmɪŋ/","pronunciationHint":"好 梅尼 批破 儿 卡明"},{"speaker":"B","english":"Just one.","chinese":"就一个人。","phonetic":"/dʒʌst wʌn/","pronunciationHint":"贾斯特 万"}]},{"scene":"购物数量","dialogue":[{"speaker":"A","english":"Do you need a bag?","chinese":"你需要袋子吗？","phonetic":"/də juː niːd ə bæɡ/","pronunciationHint":"德优 尼德 呃 拜格"},{"speaker":"B","english":"Yes, just one, please.","chinese":"需要，请给我一个。","phonetic":"/jɛs dʒʌst wʌn pliːz/","pronunciationHint":"耶斯 贾斯特 万 普利兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"two","phonetic":"/tuː/","meaning":"二","partOfSpeech":"numeral","pronunciationHint":"兔","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"订餐","dialogue":[{"speaker":"A","english":"A table for how many?","chinese":"请问几位？","phonetic":"/ə ˈteɪbəl fər haʊ ˈmɛni/","pronunciationHint":"呃 忒波儿 佛 好 梅尼"},{"speaker":"B","english":"A table for two, please.","chinese":"两位，谢谢。","phonetic":"/ə ˈteɪbəl fər tuː pliːz/","pronunciationHint":"呃 忒波儿 佛 兔 普利兹"}]},{"scene":"买票","dialogue":[{"speaker":"A","english":"How many tickets do you need?","chinese":"你需要几张票？","phonetic":"/haʊ ˈmɛni ˈtɪkɪts də juː niːd/","pronunciationHint":"好 梅尼 提克茨 德优 尼德"},{"speaker":"B","english":"Two tickets, please.","chinese":"请给我两张票。","phonetic":"/tuː ˈtɪkɪts pliːz/","pronunciationHint":"兔 提克茨 普利兹"}]},{"scene":"安排时间","dialogue":[{"speaker":"A","english":"How long will it take?","chinese":"需要多长时间？","phonetic":"/haʊ lɔːŋ wɪl ɪt teɪk/","pronunciationHint":"好 隆 威尔 伊特 忒克"},{"speaker":"B","english":"About two hours.","chinese":"大约两个小时。","phonetic":"/əˈbaʊt tuː ˈaʊərz/","pronunciationHint":"呃包特 兔 奥尔兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"three","phonetic":"/θriː/","meaning":"三","partOfSpeech":"numeral","pronunciationHint":"思瑞（舌尖轻咬）","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many apples do you want?","chinese":"你想要几个苹果？","phonetic":"/haʊ ˈmɛni ˈæpəlz də juː wɑːnt/","pronunciationHint":"好 梅尼 艾破兹 德优 旺特"},{"speaker":"B","english":"Three, please.","chinese":"请给我三个。","phonetic":"/θriː pliːz/","pronunciationHint":"舌尖轻咬的 思瑞 普利兹"}]},{"scene":"约定见面","dialogue":[{"speaker":"A","english":"What time should we meet?","chinese":"我们几点见面？","phonetic":"/wʌt taɪm ʃʊd wiː miːt/","pronunciationHint":"沃特 太姆 舒德 威 米特"},{"speaker":"B","english":"Let's meet at three.","chinese":"我们三点见吧。","phonetic":"/lɛts miːt æt θriː/","pronunciationHint":"莱茨 米特 艾特 思瑞"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many classes do you have today?","chinese":"你今天有几节课？","phonetic":"/haʊ ˈmɛni ˈklæsɪz də juː hæv təˈdeɪ/","pronunciationHint":"好 梅尼 克莱西兹 德优 海夫 特得诶"},{"speaker":"B","english":"I have three.","chinese":"我有三节。","phonetic":"/aɪ hæv θriː/","pronunciationHint":"爱 海夫 思瑞"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"four","phonetic":"/fɔːr/","meaning":"四","partOfSpeech":"numeral","pronunciationHint":"佛儿","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问房间号","dialogue":[{"speaker":"A","english":"What's your room number?","chinese":"你的房间号是多少？","phonetic":"/wʌts jər ruːm ˈnʌmbər/","pronunciationHint":"沃茨 耶儿 入姆 南波儿"},{"speaker":"B","english":"It's room four.","chinese":"四号房间。","phonetic":"/ɪts ruːm fɔːr/","pronunciationHint":"伊茨 入姆 佛儿"}]},{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"How many bottles do you need?","chinese":"你需要几瓶？","phonetic":"/haʊ ˈmɛni ˈbɑːtəlz də juː niːd/","pronunciationHint":"好 梅尼 巴特尔兹 德优 尼德"},{"speaker":"B","english":"Four bottles.","chinese":"四瓶。","phonetic":"/fɔːr ˈbɑːtəlz/","pronunciationHint":"佛儿 巴特尔兹"}]},{"scene":"家庭成员","dialogue":[{"speaker":"A","english":"How many people are in your family?","chinese":"你家有几口人？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ɪn jər ˈfæməli/","pronunciationHint":"好 梅尼 批破 儿 因 耶儿 费么利"},{"speaker":"B","english":"There are four of us.","chinese":"我们家有四口人。","phonetic":"/ðɛr ər fɔːr əv ʌs/","pronunciationHint":"泽儿 儿 佛儿 呃夫 阿斯"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"five","phonetic":"/faɪv/","meaning":"五","partOfSpeech":"numeral","pronunciationHint":"发艾夫","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"等待时间","dialogue":[{"speaker":"A","english":"Can you wait a minute?","chinese":"你能等一下吗？","phonetic":"/kæn juː weɪt ə ˈmɪnɪt/","pronunciationHint":"肯优 威特 呃 米尼特"},{"speaker":"B","english":"Sure, I'll be there in five minutes.","chinese":"当然，我五分钟后到。","phonetic":"/ʃʊr aɪl bi ðɛr ɪn faɪv ˈmɪnɪts/","pronunciationHint":"舒儿 艾欧 比 泽儿 因 发艾夫 米尼茨"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"How many eggs would you like?","chinese":"你想要几个鸡蛋？","phonetic":"/haʊ ˈmɛni ɛɡz wʊd juː laɪk/","pronunciationHint":"好 梅尼 艾格兹 沃德优 莱克"},{"speaker":"B","english":"Five eggs, please.","chinese":"请给我五个鸡蛋。","phonetic":"/faɪv ɛɡz pliːz/","pronunciationHint":"发艾夫 艾格兹 普利兹"}]},{"scene":"工作日安排","dialogue":[{"speaker":"A","english":"How many days do you work a week?","chinese":"你一周工作几天？","phonetic":"/haʊ ˈmɛni deɪz də juː wɝːk ə wiːk/","pronunciationHint":"好 梅尼 得兹 德优 沃儿克 呃 威克"},{"speaker":"B","english":"Five days a week.","chinese":"一周五天。","phonetic":"/faɪv deɪz ə wiːk/","pronunciationHint":"发艾夫 得兹 呃 威克"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"six","phonetic":"/sɪks/","meaning":"六","partOfSpeech":"numeral","pronunciationHint":"塞克斯","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问起床时间","dialogue":[{"speaker":"A","english":"What time do you get up?","chinese":"你几点起床？","phonetic":"/wʌt taɪm də juː ɡɛt ʌp/","pronunciationHint":"沃特 太姆 德优 盖特 阿普"},{"speaker":"B","english":"I get up at six.","chinese":"我六点起床。","phonetic":"/aɪ ɡɛt ʌp æt sɪks/","pronunciationHint":"爱 盖特 阿普 艾特 塞克斯"}]},{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"Would you like some bottles of water?","chinese":"你想要几瓶水吗？","phonetic":"/wʊd juː laɪk sʌm ˈbɑːtəlz əv ˈwɔːtər/","pronunciationHint":"沃德优 莱克 萨姆 巴特尔兹 呃夫 沃特儿"},{"speaker":"B","english":"Yes, six bottles, please.","chinese":"要的，请给我六瓶。","phonetic":"/jɛs sɪks ˈbɑːtəlz pliːz/","pronunciationHint":"耶斯 塞克斯 巴特尔兹 普利兹"}]},{"scene":"询问课程数量","dialogue":[{"speaker":"A","english":"How many lessons are there?","chinese":"一共有多少节课？","phonetic":"/haʊ ˈmɛni ˈlɛsənz ər ðɛr/","pronunciationHint":"好 梅尼 莱森兹 儿 泽儿"},{"speaker":"B","english":"There are six lessons.","chinese":"一共有六节课。","phonetic":"/ðɛr ər sɪks ˈlɛsənz/","pronunciationHint":"泽儿 儿 塞克斯 莱森兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"seven","phonetic":"/ˈsɛvən/","meaning":"七","partOfSpeech":"numeral","pronunciationHint":"塞文","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"预约时间","dialogue":[{"speaker":"A","english":"What time does the movie start?","chinese":"电影几点开始？","phonetic":"/wʌt taɪm dəz ðə ˈmuːvi stɑːrt/","pronunciationHint":"沃特 太姆 达兹 德 穆维 斯达儿特"},{"speaker":"B","english":"It starts at seven.","chinese":"七点开始。","phonetic":"/ɪt stɑːrts æt ˈsɛvən/","pronunciationHint":"伊特 斯达儿茨 艾特 塞文"}]},{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many oranges do you want?","chinese":"你想要几个橙子？","phonetic":"/haʊ ˈmɛni ˈɔːrɪndʒɪz də juː wɑːnt/","pronunciationHint":"好 梅尼 奥润吉兹 德优 旺特"},{"speaker":"B","english":"Seven, please.","chinese":"请给我七个。","phonetic":"/ˈsɛvən pliːz/","pronunciationHint":"塞文 普利兹"}]},{"scene":"一周安排","dialogue":[{"speaker":"A","english":"How many days are there in a week?","chinese":"一周有多少天？","phonetic":"/haʊ ˈmɛni deɪz ər ðɛr ɪn ə wiːk/","pronunciationHint":"好 梅尼 得兹 儿 泽儿 因 呃 威克"},{"speaker":"B","english":"There are seven days.","chinese":"一周有七天。","phonetic":"/ðɛr ər ˈsɛvən deɪz/","pronunciationHint":"泽儿 儿 塞文 得兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eight","phonetic":"/eɪt/","meaning":"八","partOfSpeech":"numeral","pronunciationHint":"诶特","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问上班时间","dialogue":[{"speaker":"A","english":"What time do you start work?","chinese":"你几点开始上班？","phonetic":"/wʌt taɪm də juː stɑːrt wɝːk/","pronunciationHint":"沃特 太姆 德优 斯达儿特 沃儿克"},{"speaker":"B","english":"I start work at eight.","chinese":"我八点开始上班。","phonetic":"/aɪ stɑːrt wɝːk æt eɪt/","pronunciationHint":"爱 斯达儿特 沃儿克 艾特 诶特"}]},{"scene":"购买面包","dialogue":[{"speaker":"A","english":"How many rolls would you like?","chinese":"你想要几个小面包？","phonetic":"/haʊ ˈmɛni roʊlz wʊd juː laɪk/","pronunciationHint":"好 梅尼 柔欧兹 沃德优 莱克"},{"speaker":"B","english":"Eight, please.","chinese":"请给我八个。","phonetic":"/eɪt pliːz/","pronunciationHint":"诶特 普利兹"}]},{"scene":"询问人数","dialogue":[{"speaker":"A","english":"How many people are in the group?","chinese":"这个小组有多少人？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ɪn ðə ɡruːp/","pronunciationHint":"好 梅尼 批破 儿 因 德 格鲁普"},{"speaker":"B","english":"There are eight people.","chinese":"有八个人。","phonetic":"/ðɛr ər eɪt ˈpiːpəl/","pronunciationHint":"泽儿 儿 诶特 批破"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"nine","phonetic":"/naɪn/","meaning":"九","partOfSpeech":"numeral","pronunciationHint":"乃恩","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问营业时间","dialogue":[{"speaker":"A","english":"What time does the store open?","chinese":"商店几点开门？","phonetic":"/wʌt taɪm dəz ðə stɔːr ˈoʊpən/","pronunciationHint":"沃特 太姆 达兹 德 斯多儿 欧喷"},{"speaker":"B","english":"It opens at nine.","chinese":"九点开门。","phonetic":"/ɪt ˈoʊpənz æt naɪn/","pronunciationHint":"伊特 欧喷兹 艾特 乃恩"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"Do you need more eggs?","chinese":"你还需要鸡蛋吗？","phonetic":"/də juː niːd mɔːr ɛɡz/","pronunciationHint":"德优 尼德 莫儿 艾格兹"},{"speaker":"B","english":"Yes, I need nine.","chinese":"需要，我还要九个。","phonetic":"/jɛs aɪ niːd naɪn/","pronunciationHint":"耶斯 爱 尼德 乃恩"}]},{"scene":"询问电话号码","dialogue":[{"speaker":"A","english":"What's the last digit?","chinese":"最后一位数字是多少？","phonetic":"/wʌts ðə læst ˈdɪdʒɪt/","pronunciationHint":"沃茨 德 莱斯特 迪吉特"},{"speaker":"B","english":"It's nine.","chinese":"是九。","phonetic":"/ɪts naɪn/","pronunciationHint":"伊茨 乃恩"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"ten","phonetic":"/tɛn/","meaning":"十","partOfSpeech":"numeral","pronunciationHint":"滕","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买饮料","dialogue":[{"speaker":"A","english":"How much is this drink?","chinese":"这瓶饮料多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs drɪŋk/","pronunciationHint":"好 马奇 伊兹 迪斯 追恩克"},{"speaker":"B","english":"It's ten dollars.","chinese":"十美元。","phonetic":"/ɪts tɛn ˈdɑːlərz/","pronunciationHint":"伊茨 滕 达勒儿兹"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many do we need?","chinese":"我们需要多少个？","phonetic":"/haʊ ˈmɛni də wiː niːd/","pronunciationHint":"好 梅尼 德 威 尼德"},{"speaker":"B","english":"We need ten.","chinese":"我们需要十个。","phonetic":"/wiː niːd tɛn/","pronunciationHint":"威 尼德 滕"}]},{"scene":"询问距离","dialogue":[{"speaker":"A","english":"How far is the station?","chinese":"车站有多远？","phonetic":"/haʊ fɑːr ɪz ðə ˈsteɪʃən/","pronunciationHint":"好 发儿 伊兹 德 斯得申"},{"speaker":"B","english":"About ten minutes away.","chinese":"大约十分钟的路程。","phonetic":"/əˈbaʊt tɛn ˈmɪnɪts əˈweɪ/","pronunciationHint":"呃包特 滕 米尼茨 呃威"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eleven","phonetic":"/ɪˈlɛvən/","meaning":"十一","partOfSpeech":"numeral","pronunciationHint":"伊莱文","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many bananas should I buy?","chinese":"我应该买多少根香蕉？","phonetic":"/haʊ ˈmɛni bəˈnænəz ʃʊd aɪ baɪ/","pronunciationHint":"好 梅尼 波南呢兹 舒德 爱 拜"},{"speaker":"B","english":"Buy eleven.","chinese":"买十一根吧。","phonetic":"/baɪ ɪˈlɛvən/","pronunciationHint":"拜 伊莱文"}]},{"scene":"询问时间","dialogue":[{"speaker":"A","english":"What time is your flight?","chinese":"你的航班几点？","phonetic":"/wʌt taɪm ɪz jər flaɪt/","pronunciationHint":"沃特 太姆 伊兹 耶儿 弗莱特"},{"speaker":"B","english":"It's at eleven.","chinese":"十一点。","phonetic":"/ɪts æt ɪˈlɛvən/","pronunciationHint":"伊茨 艾特 伊莱文"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old is your brother?","chinese":"你弟弟多大了？","phonetic":"/haʊ oʊld ɪz jər ˈbrʌðər/","pronunciationHint":"好 欧欧德 伊兹 耶儿 布拉泽儿"},{"speaker":"B","english":"He's eleven years old.","chinese":"他十一岁。","phonetic":"/hiːz ɪˈlɛvən jɪrz oʊld/","pronunciationHint":"希兹 伊莱文 耶儿兹 欧欧德"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"twelve","phonetic":"/twɛlv/","meaning":"十二","partOfSpeech":"numeral","pronunciationHint":"特威尔夫","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"午餐时间","dialogue":[{"speaker":"A","english":"What time do you have lunch?","chinese":"你几点吃午饭？","phonetic":"/wʌt taɪm də juː hæv lʌntʃ/","pronunciationHint":"沃特 太姆 德优 海夫 朗奇"},{"speaker":"B","english":"At twelve.","chinese":"十二点。","phonetic":"/æt twɛlv/","pronunciationHint":"艾特 特威尔夫"}]},{"scene":"购买鸡蛋","dialogue":[{"speaker":"A","english":"How many eggs are in the box?","chinese":"盒子里有多少个鸡蛋？","phonetic":"/haʊ ˈmɛni ɛɡz ər ɪn ðə bɑːks/","pronunciationHint":"好 梅尼 艾格兹 儿 因 德 巴克斯"},{"speaker":"B","english":"There are twelve.","chinese":"有十二个。","phonetic":"/ðɛr ər twɛlv/","pronunciationHint":"泽儿 儿 特威尔夫"}]},{"scene":"询问月份","dialogue":[{"speaker":"A","english":"How many months are there in a year?","chinese":"一年有多少个月？","phonetic":"/haʊ ˈmɛni mʌnθs ər ðɛr ɪn ə jɪr/","pronunciationHint":"好 梅尼 芒斯 儿 泽儿 因 呃 耶儿"},{"speaker":"B","english":"There are twelve months.","chinese":"一年有十二个月。","phonetic":"/ðɛr ər twɛlv mʌnθs/","pronunciationHint":"泽儿 儿 特威尔夫 芒斯"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"thirteen","phonetic":"/ˌθɝːˈtiːn/","meaning":"十三","partOfSpeech":"numeral","pronunciationHint":"瑟儿听（舌尖轻咬）","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买午餐","dialogue":[{"speaker":"A","english":"How much is the lunch?","chinese":"这份午餐多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðə lʌntʃ/","pronunciationHint":"好 马奇 伊兹 德 朗奇"},{"speaker":"B","english":"It's thirteen dollars.","chinese":"十三美元。","phonetic":"/ɪts ˌθɝːˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 瑟儿听 达勒儿兹"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old is your sister?","chinese":"你妹妹多大了？","phonetic":"/haʊ oʊld ɪz jər ˈsɪstər/","pronunciationHint":"好 欧欧德 伊兹 耶儿 西斯特儿"},{"speaker":"B","english":"She's thirteen.","chinese":"她十三岁。","phonetic":"/ʃiːz ˌθɝːˈtiːn/","pronunciationHint":"希兹 瑟儿听"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many students are in your class?","chinese":"你们班有多少名学生？","phonetic":"/haʊ ˈmɛni ˈstuːdənts ər ɪn jər klæs/","pronunciationHint":"好 梅尼 斯图登茨 儿 因 耶儿 克莱斯"},{"speaker":"B","english":"Thirteen students.","chinese":"十三名学生。","phonetic":"/ˌθɝːˈtiːn ˈstuːdənts/","pronunciationHint":"瑟儿听 斯图登茨"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"fourteen","phonetic":"/ˌfɔːrˈtiːn/","meaning":"十四","partOfSpeech":"numeral","pronunciationHint":"佛儿听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买衣服","dialogue":[{"speaker":"A","english":"How much is this shirt?","chinese":"这件衬衫多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs ʃɝːt/","pronunciationHint":"好 马奇 伊兹 迪斯 舍儿特"},{"speaker":"B","english":"It's fourteen dollars.","chinese":"十四美元。","phonetic":"/ɪts ˌfɔːrˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 佛儿听 达勒儿兹"}]},{"scene":"询问日期","dialogue":[{"speaker":"A","english":"What's the date today?","chinese":"今天几号？","phonetic":"/wʌts ðə deɪt təˈdeɪ/","pronunciationHint":"沃茨 德 得特 特得诶"},{"speaker":"B","english":"It's the fourteenth.","chinese":"今天是十四号。","phonetic":"/ɪts ðə ˌfɔːrˈtiːnθ/","pronunciationHint":"伊茨 德 佛儿听斯"}]},{"scene":"安排活动","dialogue":[{"speaker":"A","english":"How many people are coming?","chinese":"有多少人要来？","phonetic":"/haʊ ˈmɛni ˈpiːpəl ər ˈkʌmɪŋ/","pronunciationHint":"好 梅尼 批破 儿 卡明"},{"speaker":"B","english":"Fourteen people.","chinese":"十四个人。","phonetic":"/ˌfɔːrˈtiːn ˈpiːpəl/","pronunciationHint":"佛儿听 批破"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"fifteen","phonetic":"/ˌfɪfˈtiːn/","meaning":"十五","partOfSpeech":"numeral","pronunciationHint":"菲夫听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"等待时间","dialogue":[{"speaker":"A","english":"How long do we have to wait?","chinese":"我们还要等多久？","phonetic":"/haʊ lɔːŋ də wiː hæv tə weɪt/","pronunciationHint":"好 隆 德 威 海夫 特 威特"},{"speaker":"B","english":"About fifteen minutes.","chinese":"大约十五分钟。","phonetic":"/əˈbaʊt ˌfɪfˈtiːn ˈmɪnɪts/","pronunciationHint":"呃包特 菲夫听 米尼茨"}]},{"scene":"运动时间","dialogue":[{"speaker":"A","english":"How long do you run every day?","chinese":"你每天跑步多长时间？","phonetic":"/haʊ lɔːŋ də juː rʌn ˈɛvri deɪ/","pronunciationHint":"好 隆 德优 然 恶弗瑞 得诶"},{"speaker":"B","english":"I run for fifteen minutes.","chinese":"我跑十五分钟。","phonetic":"/aɪ rʌn fər ˌfɪfˈtiːn ˈmɪnɪts/","pronunciationHint":"爱 然 佛 菲夫听 米尼茨"}]},{"scene":"购买水果","dialogue":[{"speaker":"A","english":"How many strawberries do you need?","chinese":"你需要多少颗草莓？","phonetic":"/haʊ ˈmɛni ˈstrɔːˌbɛriz də juː niːd/","pronunciationHint":"好 梅尼 斯追奥贝瑞兹 德优 尼德"},{"speaker":"B","english":"Fifteen, please.","chinese":"请给我十五颗。","phonetic":"/ˌfɪfˈtiːn pliːz/","pronunciationHint":"菲夫听 普利兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"sixteen","phonetic":"/ˌsɪkˈstiːn/","meaning":"十六","partOfSpeech":"numeral","pronunciationHint":"塞克斯听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"How old are you now?","chinese":"你现在多大了？","phonetic":"/haʊ oʊld ər juː naʊ/","pronunciationHint":"好 欧欧德 儿优 瑙"},{"speaker":"B","english":"I'm sixteen.","chinese":"我十六岁。","phonetic":"/aɪm ˌsɪkˈstiːn/","pronunciationHint":"爱姆 塞克斯听"}]},{"scene":"购买门票","dialogue":[{"speaker":"A","english":"How much are the tickets?","chinese":"门票多少钱？","phonetic":"/haʊ mʌtʃ ər ðə ˈtɪkɪts/","pronunciationHint":"好 马奇 儿 德 提克茨"},{"speaker":"B","english":"Sixteen dollars each.","chinese":"每张十六美元。","phonetic":"/ˌsɪkˈstiːn ˈdɑːlərz iːtʃ/","pronunciationHint":"塞克斯听 达勒儿兹 伊奇"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many chairs do we need?","chinese":"我们需要多少把椅子？","phonetic":"/haʊ ˈmɛni tʃɛrz də wiː niːd/","pronunciationHint":"好 梅尼 切儿兹 德 威 尼德"},{"speaker":"B","english":"We need sixteen.","chinese":"我们需要十六把。","phonetic":"/wiː niːd ˌsɪkˈstiːn/","pronunciationHint":"威 尼德 塞克斯听"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"seventeen","phonetic":"/ˌsɛvənˈtiːn/","meaning":"十七","partOfSpeech":"numeral","pronunciationHint":"塞文听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"Is your brother seventeen?","chinese":"你哥哥十七岁吗？","phonetic":"/ɪz jər ˈbrʌðər ˌsɛvənˈtiːn/","pronunciationHint":"伊兹 耶儿 布拉泽儿 塞文听"},{"speaker":"B","english":"Yes, he is.","chinese":"是的，他十七岁。","phonetic":"/jɛs hiː ɪz/","pronunciationHint":"耶斯 希 伊兹"}]},{"scene":"购买食物","dialogue":[{"speaker":"A","english":"How many sandwiches should I make?","chinese":"我应该做多少个三明治？","phonetic":"/haʊ ˈmɛni ˈsænwɪtʃɪz ʃʊd aɪ meɪk/","pronunciationHint":"好 梅尼 三威奇兹 舒德 爱 梅克"},{"speaker":"B","english":"Seventeen should be enough.","chinese":"十七个应该够了。","phonetic":"/ˌsɛvənˈtiːn ʃʊd bi ɪˈnʌf/","pronunciationHint":"塞文听 舒德 比 伊纳夫"}]},{"scene":"询问房间数量","dialogue":[{"speaker":"A","english":"How many rooms does the hotel have?","chinese":"这家酒店有多少个房间？","phonetic":"/haʊ ˈmɛni ruːmz dəz ðə hoʊˈtɛl hæv/","pronunciationHint":"好 梅尼 入姆兹 达兹 德 后泰欧 海夫"},{"speaker":"B","english":"It has seventeen rooms.","chinese":"它有十七个房间。","phonetic":"/ɪt hæz ˌsɛvənˈtiːn ruːmz/","pronunciationHint":"伊特 海兹 塞文听 入姆兹"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"eighteen","phonetic":"/ˌeɪˈtiːn/","meaning":"十八","partOfSpeech":"numeral","pronunciationHint":"诶听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买衣服","dialogue":[{"speaker":"A","english":"How much are these shoes?","chinese":"这双鞋多少钱？","phonetic":"/haʊ mʌtʃ ər ðiːz ʃuːz/","pronunciationHint":"好 马奇 儿 迪兹 舒兹"},{"speaker":"B","english":"They're eighteen dollars.","chinese":"十八美元。","phonetic":"/ðɛr ˌeɪˈtiːn ˈdɑːlərz/","pronunciationHint":"泽儿 诶听 达勒儿兹"}]},{"scene":"询问年龄","dialogue":[{"speaker":"A","english":"Are you eighteen yet?","chinese":"你满十八岁了吗？","phonetic":"/ər juː ˌeɪˈtiːn jɛt/","pronunciationHint":"儿优 诶听 耶特"},{"speaker":"B","english":"Yes, I turned eighteen last month.","chinese":"是的，我上个月满十八岁。","phonetic":"/jɛs aɪ tɝːnd ˌeɪˈtiːn læst mʌnθ/","pronunciationHint":"耶斯 爱 特恩德 诶听 莱斯特 芒斯"}]},{"scene":"预约人数","dialogue":[{"speaker":"A","english":"How many seats should I reserve?","chinese":"我应该预订多少个座位？","phonetic":"/haʊ ˈmɛni siːts ʃʊd aɪ rɪˈzɝːv/","pronunciationHint":"好 梅尼 西茨 舒德 爱 瑞泽儿夫"},{"speaker":"B","english":"Please reserve eighteen seats.","chinese":"请预订十八个座位。","phonetic":"/pliːz rɪˈzɝːv ˌeɪˈtiːn siːts/","pronunciationHint":"普利兹 瑞泽儿夫 诶听 西茨"}]}]},{"mainCategory":"数字","subCategory":"基数词","word":"nineteen","phonetic":"/ˌnaɪnˈtiːn/","meaning":"十九","partOfSpeech":"numeral","pronunciationHint":"乃恩听","frequencyLevel":"high","image":"","categories":[{"name":"数字","level":"common"},{"name":"基数词","level":"common"}],"conversations":[{"scene":"购买早餐","dialogue":[{"speaker":"A","english":"How much is breakfast for everyone?","chinese":"大家的早餐一共多少钱？","phonetic":"/haʊ mʌtʃ ɪz ˈbrɛkfəst fər ˈɛvriwʌn/","pronunciationHint":"好 马奇 伊兹 布瑞克佛斯特 佛 恶弗瑞万"},{"speaker":"B","english":"It's nineteen dollars.","chinese":"十九美元。","phonetic":"/ɪts ˌnaɪnˈtiːn ˈdɑːlərz/","pronunciationHint":"伊茨 乃恩听 达勒儿兹"}]},{"scene":"询问数量","dialogue":[{"speaker":"A","english":"How many pages are left?","chinese":"还剩多少页？","phonetic":"/haʊ ˈmɛni ˈpeɪdʒɪz ər lɛft/","pronunciationHint":"好 梅尼 配吉兹 儿 莱夫特"},{"speaker":"B","english":"Nineteen pages.","chinese":"十九页。","phonetic":"/ˌnaɪnˈtiːn ˈpeɪdʒɪz/","pronunciationHint":"乃恩听 配吉兹"}]},{"scene":"询问房间号","dialogue":[{"speaker":"A","english":"What's your apartment number?","chinese":"你的公寓房号是多少？","phonetic":"/wʌts jər əˈpɑːrtmənt ˈnʌmbər/","pronunciationHint":"沃茨 耶儿 呃帕儿特门特 南波儿"},{"speaker":"B","english":"It's apartment nineteen.","chinese":"十九号公寓。","phonetic":"/ɪts əˈpɑːrtmənt ˌnaɪnˈtiːn/","pronunciationHint":"伊茨 呃帕儿特门特 乃恩听"}]}]},{"word":"twenty","phonetic":"/ˈtwɛnti/","meaning":"二十","partOfSpeech":"numeral","pronunciationHint":"推恩提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"I'm twenty years old.","chinese":"我二十岁。","phonetic":"/aɪm ˈtwɛnti jɪrz oʊld/","pronunciationHint":"爱姆 推恩提 耶尔兹 欧欧德","linking":[{"text":"I'm","rule":"I'm 是 I am 的缩写，/aɪ/ 与 /m/ 自然连贯发音。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"The tickets are twenty dollars each.","chinese":"每张票二十美元。","phonetic":"/ðə ˈtɪkɪts ɑr ˈtwɛnti ˈdɑlərz iːtʃ/","pronunciationHint":"泽 提凯茨 阿尔 推恩提 达勒尔兹 伊奇","linking":[{"text":"tickets are","rule":"tickets 末尾的 /s/ 与 are 开头的 /ɑr/ 自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are twenty people in the room.","chinese":"房间里有二十个人。","phonetic":"/ðɛr ɑr ˈtwɛnti ˈpiːpəl ɪn ðə ruːm/","pronunciationHint":"泽尔 阿尔 推恩提 批剖 因 泽 鲁姆","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 自然衔接，连贯读作一个语流。"},{"text":"people in","rule":"people 末尾的元音与 in 自然衔接，不需要停顿。"}]}]}]},{"word":"thirty","phonetic":"/ˈθɝːti/","meaning":"三十","partOfSpeech":"numeral","pronunciationHint":"瑟儿提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"家庭","dialogue":[{"speaker":"A","english":"My dad is thirty years old.","chinese":"我爸爸三十岁。","phonetic":"/maɪ dæd ɪz ˈθɝːti jɪrz oʊld/","pronunciationHint":"麦 爹德 伊兹 瑟儿提 耶尔兹 欧欧德","linking":[{"text":"dad is","rule":"dad 末尾的 /d/ 与 is 开头的 /ɪ/ 自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"时间","dialogue":[{"speaker":"A","english":"It takes thirty minutes to get there.","chinese":"到那里需要三十分钟。","phonetic":"/ɪt teɪks ˈθɝːti ˈmɪnɪts tə ɡɛt ðɛr/","pronunciationHint":"伊特 泰克斯 瑟儿提 米尼茨 特 盖特 泽尔","linking":[{"text":"minutes to","rule":"minutes 末尾的 /s/ 与弱读的 to /tə/ 自然衔接。"},{"text":"get there","rule":"get 末尾的 /t/ 与 there 开头的 /ð/ 连贯过渡。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"I need thirty eggs.","chinese":"我需要三十个鸡蛋。","phonetic":"/aɪ niːd ˈθɝːti ɛɡz/","pronunciationHint":"爱 尼德 瑟儿提 艾格兹","linking":[{"text":"thirty eggs","rule":"thirty 末尾的元音 /i/ 与 eggs 开头的元音 /ɛ/ 自然衔接。"}]}]}]},{"word":"forty","phonetic":"/ˈfɔːrti/","meaning":"四十","partOfSpeech":"numeral","pronunciationHint":"佛儿提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandfather is forty years old.","chinese":"我爷爷四十岁。","phonetic":"/maɪ ˈɡrændˌfɑðɚ ɪz ˈfɔːrti jɪrz oʊld/","pronunciationHint":"麦 格软德发泽 伊兹 佛儿提 耶尔兹 欧欧德","linking":[{"text":"grandfather is","rule":"grandfather 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"距离","dialogue":[{"speaker":"A","english":"The hotel is forty miles away.","chinese":"酒店距离这里四十英里。","phonetic":"/ðə hoʊˈtɛl ɪz ˈfɔːrti maɪlz əˈweɪ/","pronunciationHint":"泽 后泰欧 伊兹 佛儿提 麦欧兹 呃威","linking":[{"text":"miles away","rule":"miles 末尾的 /z/ 与 away 开头的元音自然衔接。"}]}]},{"scene":"时间","dialogue":[{"speaker":"A","english":"We have forty minutes left.","chinese":"我们还剩四十分钟。","phonetic":"/wi hæv ˈfɔːrti ˈmɪnɪts lɛft/","pronunciationHint":"威 海夫 佛儿提 米尼茨 莱夫特","linking":[]}]}]},{"word":"fifty","phonetic":"/ˈfɪfti/","meaning":"五十","partOfSpeech":"numeral","pronunciationHint":"菲夫提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"购物","dialogue":[{"speaker":"A","english":"The shirt costs fifty dollars.","chinese":"这件衬衫五十美元。","phonetic":"/ðə ʃɝːt kɔːsts ˈfɪfti ˈdɑlərz/","pronunciationHint":"泽 舍尔特 考斯茨 菲夫提 达勒尔兹","linking":[]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are fifty students in the school.","chinese":"学校里有五十名学生。","phonetic":"/ðɛr ɑr ˈfɪfti ˈstuːdənts ɪn ðə skuːl/","pronunciationHint":"泽尔 阿尔 菲夫提 斯图登茨 因 泽 斯库欧","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"students in","rule":"students 末尾的 /s/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"金钱","dialogue":[{"speaker":"A","english":"I can give you fifty dollars.","chinese":"我可以给你五十美元。","phonetic":"/aɪ kən ɡɪv ju ˈfɪfti ˈdɑlərz/","pronunciationHint":"爱 肯 给夫 优 菲夫提 达勒尔兹","linking":[{"text":"give you","rule":"give you 在自然口语中可以连贯读，you 的 /j/ 与前面的 /v/ 平滑衔接。"}]}]}]},{"word":"sixty","phonetic":"/ˈsɪksti/","meaning":"六十","partOfSpeech":"numeral","pronunciationHint":"西克斯提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My mother is sixty years old.","chinese":"我妈妈六十岁。","phonetic":"/maɪ ˈmʌðɚ ɪz ˈsɪksti jɪrz oʊld/","pronunciationHint":"麦 马泽 伊兹 西克斯提 耶尔兹 欧欧德","linking":[{"text":"mother is","rule":"mother 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"交通","dialogue":[{"speaker":"A","english":"The speed limit is sixty miles per hour.","chinese":"限速是每小时六十英里。","phonetic":"/ðə spiːd ˈlɪmɪt ɪz ˈsɪksti maɪlz pɚ ˈaʊɚ/","pronunciationHint":"泽 斯皮德 利米特 伊兹 西克斯提 麦欧兹 珀尔 奥尔","linking":[{"text":"limit is","rule":"limit 末尾的 /t/ 与 is 开头的元音自然衔接。"},{"text":"miles per","rule":"miles 末尾的 /z/ 与 per 开头的 /p/ 连贯过渡。"},{"text":"per hour","rule":"per 末尾的 /r/ 与 hour 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"We need sixty plates for dinner.","chinese":"晚餐我们需要六十个盘子。","phonetic":"/wi niːd ˈsɪksti pleɪts fɚ ˈdɪnɚ/","pronunciationHint":"威 尼德 西克斯提 普雷茨 佛尔 迪纳","linking":[{"text":"plates for","rule":"plates 末尾的 /s/ 与弱读的 for /fɚ/ 连贯衔接。"}]}]}]},{"word":"seventy","phonetic":"/ˈsɛvənti/","meaning":"七十","partOfSpeech":"numeral","pronunciationHint":"塞文提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandmother is seventy years old.","chinese":"我奶奶七十岁。","phonetic":"/maɪ ˈɡrænˌmʌðɚ ɪz ˈsɛvənti jɪrz oʊld/","pronunciationHint":"麦 格软马泽 伊兹 塞文提 耶尔兹 欧欧德","linking":[{"text":"grandmother is","rule":"grandmother 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"交通","dialogue":[{"speaker":"A","english":"The bus arrives in seventy minutes.","chinese":"公交车七十分钟后到。","phonetic":"/ðə bʌs əˈraɪvz ɪn ˈsɛvənti ˈmɪnɪts/","pronunciationHint":"泽 巴斯 呃赖夫兹 因 塞文提 米尼茨","linking":[{"text":"bus arrives","rule":"bus 末尾的 /s/ 与 arrives 开头的元音自然衔接。"},{"text":"arrives in","rule":"arrives 末尾的 /z/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"I have seventy photos on my phone.","chinese":"我的手机里有七十张照片。","phonetic":"/aɪ hæv ˈsɛvənti ˈfoʊtoʊz ɑn maɪ foʊn/","pronunciationHint":"爱 海夫 塞文提 佛欧投兹 昂 麦 佛欧恩","linking":[{"text":"photos on","rule":"photos 末尾的 /z/ 与 on 开头的元音自然衔接。"},{"text":"on my","rule":"on 末尾的 /n/ 与 my 开头的 /m/ 连贯过渡。"}]}]}]},{"word":"eighty","phonetic":"/ˈeɪti/","meaning":"八十","partOfSpeech":"numeral","pronunciationHint":"诶提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"房间号","dialogue":[{"speaker":"A","english":"The room number is eighty.","chinese":"房间号是八十。","phonetic":"/ðə ruːm ˈnʌmbɚ ɪz ˈeɪti/","pronunciationHint":"泽 鲁姆 南波尔 伊兹 诶提","linking":[{"text":"number is","rule":"number 末尾的 /r/ 与 is 开头的元音自然衔接。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are eighty pages in this book.","chinese":"这本书有八十页。","phonetic":"/ðɛr ɑr ˈeɪti ˈpeɪdʒɪz ɪn ðɪs bʊk/","pronunciationHint":"泽尔 阿尔 诶提 配吉兹 因 迪斯 布克","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"pages in","rule":"pages 末尾的 /z/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"购物","dialogue":[{"speaker":"A","english":"The jacket is eighty dollars.","chinese":"这件夹克八十美元。","phonetic":"/ðə ˈdʒækɪt ɪz ˈeɪti ˈdɑlərz/","pronunciationHint":"泽 杰凯特 伊兹 诶提 达勒尔兹","linking":[{"text":"jacket is","rule":"jacket 末尾的 /t/ 与 is 开头的元音自然衔接。"}]}]}]},{"word":"ninety","phonetic":"/ˈnaɪnti/","meaning":"九十","partOfSpeech":"numeral","pronunciationHint":"奈恩提","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"年龄","dialogue":[{"speaker":"A","english":"My grandfather is ninety years old.","chinese":"我爷爷九十岁。","phonetic":"/maɪ ˈɡrænˌfɑðɚ ɪz ˈnaɪnti jɪrz oʊld/","pronunciationHint":"麦 格软发泽 伊兹 奈恩提 耶尔兹 欧欧德","linking":[{"text":"grandfather is","rule":"grandfather 末尾的 /r/ 与 is 开头的元音自然衔接。"},{"text":"years old","rule":"years 末尾的 /z/ 与 old 开头的元音自然衔接。"}]}]},{"scene":"学习","dialogue":[{"speaker":"A","english":"The test has ninety questions.","chinese":"这场考试有九十道题。","phonetic":"/ðə tɛst hæz ˈnaɪnti ˈkwɛstʃənz/","pronunciationHint":"泽 泰斯特 海兹 奈恩提 奎斯晨兹","linking":[{"text":"test has","rule":"test 末尾的 /t/ 与 has 开头的 /h/ 连贯过渡。"}]}]},{"scene":"运动","dialogue":[{"speaker":"A","english":"We walked ninety minutes today.","chinese":"我们今天走了九十分钟。","phonetic":"/wi wɔkt ˈnaɪnti ˈmɪnɪts təˈdeɪ/","pronunciationHint":"威 沃克特 奈恩提 米尼茨 特得诶","linking":[]}]}]},{"word":"hundred","phonetic":"/ˈhʌndrəd/","meaning":"一百；百","partOfSpeech":"numeral","pronunciationHint":"汉德惹德","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"金钱","dialogue":[{"speaker":"A","english":"I have one hundred dollars.","chinese":"我有一百美元。","phonetic":"/aɪ hæv wʌn ˈhʌndrəd ˈdɑlərz/","pronunciationHint":"爱 海夫 万 汉德惹德 达勒尔兹","linking":[{"text":"hundred dollars","rule":"hundred 末尾的 /d/ 与 dollars 开头的 /d/ 连贯衔接，发音时不必刻意停顿。"}]}]},{"scene":"数量","dialogue":[{"speaker":"A","english":"There are one hundred students in the school.","chinese":"学校里有一百名学生。","phonetic":"/ðɛr ɑr wʌn ˈhʌndrəd ˈstuːdənts ɪn ðə skuːl/","pronunciationHint":"泽尔 阿尔 万 汉德惹德 斯图登茨 因 泽 斯库欧","linking":[{"text":"There are","rule":"There 末尾的 /r/ 与 are 开头的元音自然衔接。"},{"text":"students in","rule":"students 末尾的 /s/ 与 in 开头的元音自然衔接。"}]}]},{"scene":"距离","dialogue":[{"speaker":"A","english":"The hotel is one hundred miles away.","chinese":"酒店距离这里一百英里。","phonetic":"/ðə hoʊˈtɛl ɪz wʌn ˈhʌndrəd maɪlz əˈweɪ/","pronunciationHint":"泽 后泰欧 伊兹 万 汉德惹德 麦欧兹 呃威","linking":[{"text":"hotel is","rule":"hotel 末尾的 /l/ 与 is 开头的元音自然衔接。"},{"text":"miles away","rule":"miles 末尾的 /z/ 与 away 开头的元音自然衔接。"}]}]}]},{"word":"thousand","phonetic":"/ˈθaʊzənd/","meaning":"一千；千","partOfSpeech":"numeral","pronunciationHint":"骚怎德","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"购物","dialogue":[{"speaker":"A","english":"This computer costs one thousand dollars.","chinese":"这台电脑一千美元。","phonetic":"/ðɪs kəmˈpjuːtɚ kɔːsts wʌn ˈθaʊzənd ˈdɑlərz/","pronunciationHint":"迪斯 肯姆皮尤特尔 考斯茨 万 骚怎德 达勒尔兹","linking":[]}]},{"scene":"人口","dialogue":[{"speaker":"A","english":"The town has about three thousand people.","chinese":"这个小镇大约有三千人。","phonetic":"/ðə taʊn hæz əˈbaʊt θriː ˈθaʊzənd ˈpiːpəl/","pronunciationHint":"泽 汤 海兹 呃包特 思瑞 骚怎德 批剖","linking":[{"text":"about three","rule":"about 末尾的 /t/ 与 three 开头的 /θ/ 连贯过渡。"}]}]},{"scene":"储蓄","dialogue":[{"speaker":"A","english":"I saved five thousand dollars last year.","chinese":"去年我存了五千美元。","phonetic":"/aɪ seɪvd faɪv ˈθaʊzənd ˈdɑlərz læst jɪr/","pronunciationHint":"爱 塞夫德 法伊夫 骚怎德 达勒尔兹 莱斯特 耶尔","linking":[{"text":"saved five","rule":"saved 末尾的 /d/ 与 five 开头的 /f/ 连贯过渡。"}]}]}]},{"word":"million","phonetic":"/ˈmɪljən/","meaning":"一百万；百万","partOfSpeech":"numeral","pronunciationHint":"米利恩","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"人口","dialogue":[{"speaker":"A","english":"The city has one million people.","chinese":"这座城市有一百万人。","phonetic":"/ðə ˈsɪti hæz wʌn ˈmɪljən ˈpiːpəl/","pronunciationHint":"泽 西提 海兹 万 米利恩 批剖","linking":[{"text":"million people","rule":"million 末尾的 /n/ 与 people 开头的 /p/ 连贯过渡。"}]}]},{"scene":"商业","dialogue":[{"speaker":"A","english":"That company made ten million dollars.","chinese":"那家公司赚了一千万美元。","phonetic":"/ðæt ˈkʌmpəni meɪd tɛn ˈmɪljən ˈdɑlərz/","pronunciationHint":"泽特 康帕尼 梅德 滕 米利恩 达勒尔兹","linking":[{"text":"made ten","rule":"made 末尾的 /d/ 与 ten 开头的 /t/ 连贯衔接，不必刻意停顿。"}]}]},{"scene":"日常生活","dialogue":[{"speaker":"A","english":"Millions of people use the internet every day.","chinese":"每天有数百万人使用互联网。","phonetic":"/ˈmɪljənz əv ˈpiːpəl juːz ði ˈɪntɚˌnɛt ˈɛvri deɪ/","pronunciationHint":"米利恩兹 呃夫 批剖 优兹 迪 因特尔奈特 艾夫瑞 得诶","linking":[{"text":"millions of","rule":"millions 末尾的 /z/ 与弱读的 of /əv/ 自然衔接。"},{"text":"use the","rule":"use 末尾的 /z/ 与 the 开头的 /ð/ 连贯衔接。"}]}]}]},{"word":"billion","phonetic":"/ˈbɪljən/","meaning":"十亿；十亿","partOfSpeech":"numeral","pronunciationHint":"比利恩","frequencyLevel":"medium","mainCategory":"数字","subCategory":"基数词","image":"","categories":[],"conversations":[{"scene":"人口","dialogue":[{"speaker":"A","english":"The country has over one billion people.","chinese":"这个国家有超过十亿人口。","phonetic":"/ðə ˈkʌntri hæz ˈoʊvɚ wʌn ˈbɪljən ˈpiːpəl/","pronunciationHint":"泽 康吹 海兹 欧沃 万 比利恩 批剖","linking":[{"text":"over one","rule":"over 末尾的 /r/ 与 one 开头的 /w/ 连贯过渡。"}]}]},{"scene":"商业","dialogue":[{"speaker":"A","english":"The business is worth two billion dollars.","chinese":"这家企业价值二十亿美元。","phonetic":"/ðə ˈbɪznəs ɪz wɝːθ tuː ˈbɪljən ˈdɑlərz/","pronunciationHint":"泽 比兹尼斯 伊兹 沃斯 图 比利恩 达勒尔兹","linking":[{"text":"business is","rule":"business 末尾的 /s/ 与 is 开头的元音自然衔接。"},{"text":"worth two","rule":"worth 末尾的 /θ/ 与 two 开头的 /t/ 连贯过渡。"}]}]},{"scene":"科技","dialogue":[{"speaker":"A","english":"The app has one billion downloads worldwide.","chinese":"这款应用在全球有十亿次下载。","phonetic":"/ði æp hæz wʌn ˈbɪljən ˈdaʊnˌloʊdz ˌwɝːldˈwaɪd/","pronunciationHint":"迪 艾普 海兹 万 比利恩 当楼兹 沃尔德外德","linking":[{"text":"The app","rule":"The /ði/ 末尾的元音与 app 开头的元音自然衔接。"},{"text":"downloads worldwide","rule":"downloads 末尾的 /z/ 与 worldwide 开头的 /w/ 连贯过渡。"}]}]}]}]`),Gg=JSON.parse(`[{"word":"apple","phonetic":"/ˈæpəl/","meaning":"苹果","partOfSpeech":"noun","pronunciationHint":"艾-破（轻读）","frequencyLevel":"high","image":"fruits/apple.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"在水果店买苹果","dialogue":[{"speaker":"A","english":"I'd like some apples, please.","chinese":"我想买一些苹果。","phonetic":"/aɪd laɪk səm ˈæpəlz pliːz/","pronunciationHint":"爱德 莱克 瑟姆 艾破尔兹，普利兹","linking":[{"text":"like some","rule":"/k/ 与 /s/ 自然衔接，连贯读出"}]},{"speaker":"B","english":"Sure. How many would you like?","chinese":"好的。你想要多少？","phonetic":"/ʃʊr haʊ ˈmɛni wʊdʒə laɪk/","pronunciationHint":"舒尔，豪 梅尼，乌居 莱克","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，听起来接近 /dʒ/"}]}]},{"scene":"在家分享水果","dialogue":[{"speaker":"A","english":"Do you want an apple?","chinese":"你想吃一个苹果吗？","phonetic":"/də jə wɑnt ən ˈæpəl/","pronunciationHint":"德耶 旺特 恩 艾破","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"want an","rule":"/t/ 与后面的元音自然衔接"}]},{"speaker":"B","english":"Yes, I'll have one.","chinese":"好啊，我吃一个。","phonetic":"/jɛs aɪl hæv wʌn/","pronunciationHint":"耶斯，爱尔 海夫 万","linking":[]}]},{"scene":"讨论苹果的味道","dialogue":[{"speaker":"A","english":"This apple is really sweet.","chinese":"这个苹果真的很甜。","phonetic":"/ðɪs ˈæpəl ɪz ˈrɪli swiːt/","pronunciationHint":"迪斯 艾破尔 伊兹 瑞利 斯威特","linking":[{"text":"apple is","rule":"词尾元音与后面的 /ɪ/ 自然衔接"}]},{"speaker":"B","english":"I know. It's my favorite.","chinese":"我知道，这是我的最爱。","phonetic":"/aɪ noʊ ɪts maɪ ˈfeɪvərɪt/","pronunciationHint":"爱 诺，伊茨 麦 费沃瑞特","linking":[]}]}]},{"word":"banana","phonetic":"/bəˈnænə/","meaning":"香蕉","partOfSpeech":"noun","pronunciationHint":"波-奈-呢","frequencyLevel":"high","image":"fruits/banana.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃香蕉","dialogue":[{"speaker":"A","english":"Would you like a banana?","chinese":"你想吃根香蕉吗？","phonetic":"/wʊdʒə laɪk ə bəˈnænə/","pronunciationHint":"乌居 莱克 呃 波奈呢","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"},{"text":"like a","rule":"词尾辅音与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Yes, I eat one every morning.","chinese":"好啊，我每天早上都吃一根。","phonetic":"/jɛs aɪ iːt wʌn ˈɛvri ˈmɔrnɪŋ/","pronunciationHint":"耶斯，爱 伊特 万 艾弗瑞 莫宁","linking":[]}]},{"scene":"香蕉熟了吗","dialogue":[{"speaker":"A","english":"Are these bananas ripe?","chinese":"这些香蕉熟了吗？","phonetic":"/ɑr ðiz bəˈnænəz raɪp/","pronunciationHint":"阿尔 迪兹 波奈呢兹，赖普","linking":[]},{"speaker":"B","english":"Yes, they're ready to eat.","chinese":"熟了，可以吃了。","phonetic":"/jɛs ðɛr ˈrɛdi tə iːt/","pronunciationHint":"耶斯，泽尔 瑞迪 特 伊特","linking":[{"text":"to eat","rule":"to 弱读为 /tə/，与 eat 连贯衔接"}]}]},{"scene":"做香蕉奶昔","dialogue":[{"speaker":"A","english":"Can we make a banana smoothie?","chinese":"我们可以做香蕉奶昔吗？","phonetic":"/kən wi meɪk ə bəˈnænə ˈsmuːði/","pronunciationHint":"肯 威 梅克 呃 波奈呢 斯穆迪","linking":[{"text":"make a","rule":"/k/ 与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Sure. I'll get the milk.","chinese":"当然。我去拿牛奶。","phonetic":"/ʃʊr aɪl ɡɛt ðə mɪlk/","pronunciationHint":"舒尔，爱尔 盖特 泽 米尔克","linking":[]}]}]},{"word":"orange","phonetic":"/ˈɔrɪndʒ/","meaning":"橙子；橙色","partOfSpeech":"noun","pronunciationHint":"奥-润居","frequencyLevel":"high","image":"fruits/orange.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"挑选橙子","dialogue":[{"speaker":"A","english":"Are the oranges fresh?","chinese":"这些橙子新鲜吗？","phonetic":"/ɑr ði ˈɔrɪndʒɪz frɛʃ/","pronunciationHint":"阿尔 迪 奥润吉兹，弗瑞什","linking":[]},{"speaker":"B","english":"Yes, they came in this morning.","chinese":"是的，它们今天早上刚到。","phonetic":"/jɛs ðeɪ keɪm ɪn ðɪs ˈmɔrnɪŋ/","pronunciationHint":"耶斯，贼 凯姆 因 迪斯 莫宁","linking":[{"text":"came in","rule":"词尾辅音与后面的元音连读"}]}]},{"scene":"喝橙汁","dialogue":[{"speaker":"A","english":"Would you like some orange juice?","chinese":"你想喝点橙汁吗？","phonetic":"/wʊdʒə laɪk səm ˈɔrɪndʒ dʒuːs/","pronunciationHint":"乌居 莱克 瑟姆 奥润居 朱斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please. I love it.","chinese":"好啊，谢谢。我很喜欢。","phonetic":"/jɛs pliːz aɪ lʌv ɪt/","pronunciationHint":"耶斯 普利兹，爱 拉夫 伊特","linking":[]}]},{"scene":"剥橙子","dialogue":[{"speaker":"A","english":"Can you peel this orange for me?","chinese":"你能帮我剥一下这个橙子吗？","phonetic":"/kən jə piːl ðɪs ˈɔrɪndʒ fər mi/","pronunciationHint":"肯耶 皮尔 迪斯 奥润居 佛 米","linking":[{"text":"can you","rule":"can 弱读，常听起来接近 /kən jə/"}]},{"speaker":"B","english":"Of course. Here you go.","chinese":"当然。给你。","phonetic":"/əv kɔrs hɪr jə ɡoʊ/","pronunciationHint":"呃夫 科尔斯，希尔耶 勾","linking":[]}]}]},{"word":"grape","phonetic":"/ɡreɪp/","meaning":"葡萄","partOfSpeech":"noun","pronunciationHint":"格瑞普","frequencyLevel":"high","image":"fruits/grape.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享葡萄","dialogue":[{"speaker":"A","english":"Do you want some grapes?","chinese":"你想吃点葡萄吗？","phonetic":"/də jə wɑnt səm ɡreɪps/","pronunciationHint":"德耶 旺特 瑟姆 格瑞普斯","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Sure. They look delicious.","chinese":"好啊。看起来很好吃。","phonetic":"/ʃʊr ðeɪ lʊk dɪˈlɪʃəs/","pronunciationHint":"舒尔，贼 鲁克 迪利舍斯","linking":[]}]},{"scene":"清洗葡萄","dialogue":[{"speaker":"A","english":"Have you washed the grapes?","chinese":"你洗过葡萄了吗？","phonetic":"/hæv jə wɑʃt ðə ɡreɪps/","pronunciationHint":"海夫耶 瓦什特 泽 格瑞普斯","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Not yet. I'll wash them now.","chinese":"还没有。我现在就洗。","phonetic":"/nɑt jɛt aɪl wɑʃ ðəm naʊ/","pronunciationHint":"纳特 耶特，爱尔 瓦什 泽姆 瑙","linking":[]}]},{"scene":"买葡萄","dialogue":[{"speaker":"A","english":"How much are these grapes?","chinese":"这些葡萄多少钱？","phonetic":"/haʊ mʌtʃ ɑr ðiz ɡreɪps/","pronunciationHint":"豪 马奇 阿尔 迪兹 格瑞普斯","linking":[]},{"speaker":"B","english":"They're three dollars a pound.","chinese":"每磅三美元。","phonetic":"/ðɛr θri ˈdɑlərz ə paʊnd/","pronunciationHint":"泽尔 思瑞 达勒兹 呃 庞德","linking":[]}]}]},{"word":"watermelon","phonetic":"/ˈwɔtərˌmɛlən/","meaning":"西瓜","partOfSpeech":"noun","pronunciationHint":"沃特儿-梅-冷","frequencyLevel":"high","image":"fruits/watermelon.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"夏天吃西瓜","dialogue":[{"speaker":"A","english":"Watermelon is perfect for summer.","chinese":"西瓜特别适合夏天吃。","phonetic":"/ˈwɔtərˌmɛlən ɪz ˈpɜrfɪkt fər ˈsʌmər/","pronunciationHint":"沃特儿梅冷 伊兹 泼菲克特 佛 萨默","linking":[{"text":"watermelon is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"I love eating it when it's hot.","chinese":"天气热的时候我最喜欢吃西瓜。","phonetic":"/aɪ lʌv ˈiːtɪŋ ɪt wɛn ɪts hɑt/","pronunciationHint":"爱 拉夫 伊廷 伊特，温 伊茨 哈特","linking":[]}]},{"scene":"切西瓜","dialogue":[{"speaker":"A","english":"Can you cut the watermelon?","chinese":"你能把西瓜切开吗？","phonetic":"/kən jə kʌt ðə ˈwɔtərˌmɛlən/","pronunciationHint":"肯耶 卡特 泽 沃特儿梅冷","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. Do you want a big slice?","chinese":"当然。你想要一大块吗？","phonetic":"/ʃʊr də jə wɑnt ə bɪɡ slaɪs/","pronunciationHint":"舒尔，德耶 旺特 呃 比格 斯莱斯","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]}]},{"scene":"挑选西瓜","dialogue":[{"speaker":"A","english":"This watermelon feels heavy.","chinese":"这个西瓜拿起来很沉。","phonetic":"/ðɪs ˈwɔtərˌmɛlən fiːlz ˈhɛvi/","pronunciationHint":"迪斯 沃特儿梅冷 菲尔兹 海维","linking":[]},{"speaker":"B","english":"That's usually a good sign.","chinese":"这通常是个好迹象。","phonetic":"/ðæts ˈjuːʒuəli ə ɡʊd saɪn/","pronunciationHint":"泽茨 优如厄利 呃 古德 赛恩","linking":[]}]}]},{"word":"strawberry","phonetic":"/ˈstrɔˌbɛri/","meaning":"草莓","partOfSpeech":"noun","pronunciationHint":"斯抓-贝瑞","frequencyLevel":"high","image":"fruits/strawberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"买草莓","dialogue":[{"speaker":"A","english":"These strawberries look so fresh.","chinese":"这些草莓看起来真新鲜。","phonetic":"/ðiz ˈstrɔˌbɛriz lʊk soʊ frɛʃ/","pronunciationHint":"迪兹 斯抓贝瑞兹 鲁克 搜 弗瑞什","linking":[]},{"speaker":"B","english":"Let's get a box.","chinese":"我们买一盒吧。","phonetic":"/lɛts ɡɛt ə bɑks/","pronunciationHint":"莱茨 盖特 呃 巴克斯","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"做草莓蛋糕","dialogue":[{"speaker":"A","english":"Can we put strawberries on the cake?","chinese":"我们可以在蛋糕上放草莓吗？","phonetic":"/kən wi pʊt ˈstrɔˌbɛriz ɑn ðə keɪk/","pronunciationHint":"肯 威 普特 斯抓贝瑞兹 昂 泽 凯克","linking":[]},{"speaker":"B","english":"That's a great idea.","chinese":"这是个好主意。","phonetic":"/ðæts ə ɡreɪt aɪˈdiə/","pronunciationHint":"泽茨 呃 格瑞特 爱迪厄","linking":[{"text":"great idea","rule":"词尾 /t/ 与后面的元音自然衔接"}]}]},{"scene":"询问草莓口味","dialogue":[{"speaker":"A","english":"Do you like strawberry ice cream?","chinese":"你喜欢草莓冰淇淋吗？","phonetic":"/də jə laɪk ˈstrɔˌbɛri aɪs kriːm/","pronunciationHint":"德耶 莱克 斯抓贝瑞 艾斯 克里姆","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, it's my favorite flavor.","chinese":"喜欢，这是我最爱的口味。","phonetic":"/jɛs ɪts maɪ ˈfeɪvərɪt ˈfleɪvər/","pronunciationHint":"耶斯，伊茨 麦 费沃瑞特 弗雷沃","linking":[]}]}]},{"word":"mango","phonetic":"/ˈmæŋɡoʊ/","meaning":"芒果","partOfSpeech":"noun","pronunciationHint":"曼-够","frequencyLevel":"high","image":"fruits/mango.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃芒果","dialogue":[{"speaker":"A","english":"This mango is really sweet.","chinese":"这个芒果真的很甜。","phonetic":"/ðɪs ˈmæŋɡoʊ ɪz ˈrɪli swiːt/","pronunciationHint":"迪斯 曼够 伊兹 瑞利 斯威特","linking":[{"text":"mango is","rule":"词尾元音与后面的 /ɪ/ 自然衔接"}]},{"speaker":"B","english":"I know. It's perfectly ripe.","chinese":"是啊，它熟得刚刚好。","phonetic":"/aɪ noʊ ɪts ˈpɜrfɪktli raɪp/","pronunciationHint":"爱 诺，伊茨 泼菲克特利 赖普","linking":[]}]},{"scene":"做芒果沙拉","dialogue":[{"speaker":"A","english":"Let's add some mango to the salad.","chinese":"我们往沙拉里加点芒果吧。","phonetic":"/lɛts æd səm ˈmæŋɡoʊ tə ðə ˈsæləd/","pronunciationHint":"莱茨 艾德 瑟姆 曼够 特 泽 萨勒德","linking":[{"text":"add some","rule":"/d/ 与 /s/ 连贯衔接"}]},{"speaker":"B","english":"That sounds delicious.","chinese":"听起来很好吃。","phonetic":"/ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"泽特 桑兹 迪利舍斯","linking":[]}]},{"scene":"购买芒果","dialogue":[{"speaker":"A","english":"How many mangoes should we get?","chinese":"我们应该买多少个芒果？","phonetic":"/haʊ ˈmɛni ˈmæŋɡoʊz ʃʊd wi ɡɛt/","pronunciationHint":"豪 梅尼 曼够兹，舒德 威 盖特","linking":[]},{"speaker":"B","english":"Let's get three.","chinese":"买三个吧。","phonetic":"/lɛts ɡɛt θri/","pronunciationHint":"莱茨 盖特 思瑞","linking":[]}]}]},{"word":"peach","phonetic":"/piːtʃ/","meaning":"桃子","partOfSpeech":"noun","pronunciationHint":"屁-吃（连成一个音节）","frequencyLevel":"high","image":"fruits/peach.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"挑选桃子","dialogue":[{"speaker":"A","english":"Are these peaches ripe?","chinese":"这些桃子熟了吗？","phonetic":"/ɑr ðiz ˈpiːtʃɪz raɪp/","pronunciationHint":"阿尔 迪兹 皮奇兹 赖普","linking":[]},{"speaker":"B","english":"Yes, they're soft and sweet.","chinese":"熟了，它们又软又甜。","phonetic":"/jɛs ðɛr sɔft ən swiːt/","pronunciationHint":"耶斯，泽尔 索夫特 恩 斯威特","linking":[{"text":"soft and","rule":"and 弱读为 /ən/，与前后词连贯衔接"}]}]},{"scene":"吃桃子","dialogue":[{"speaker":"A","english":"Would you like a peach?","chinese":"你想吃个桃子吗？","phonetic":"/wʊdʒə laɪk ə piːtʃ/","pronunciationHint":"乌居 莱克 呃 皮奇","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, thank you.","chinese":"好啊，谢谢。","phonetic":"/jɛs θæŋk ju/","pronunciationHint":"耶斯，桑克 优","linking":[]}]},{"scene":"制作桃子甜点","dialogue":[{"speaker":"A","english":"We can use peaches for dessert.","chinese":"我们可以用桃子做甜点。","phonetic":"/wi kən juːz ˈpiːtʃɪz fər dɪˈzɜrt/","pronunciationHint":"威 肯 优兹 皮奇兹 佛 迪泽特","linking":[]},{"speaker":"B","english":"Great. Let's make peach pie.","chinese":"好主意。我们做桃子派吧。","phonetic":"/ɡreɪt lɛts meɪk piːtʃ paɪ/","pronunciationHint":"格瑞特，莱茨 梅克 皮奇 派","linking":[]}]}]},{"word":"pear","phonetic":"/pɛr/","meaning":"梨","partOfSpeech":"noun","pronunciationHint":"佩尔","frequencyLevel":"high","image":"fruits/pear.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"拿一个梨","dialogue":[{"speaker":"A","english":"Can I have a pear?","chinese":"我可以拿一个梨吗？","phonetic":"/kən aɪ hæv ə pɛr/","pronunciationHint":"肯 爱 海夫 呃 佩尔","linking":[{"text":"have a","rule":"词尾辅音与弱读 /ə/ 连读"}]},{"speaker":"B","english":"Of course. Take this one.","chinese":"当然可以。拿这个吧。","phonetic":"/əv kɔrs teɪk ðɪs wʌn/","pronunciationHint":"呃夫 科尔斯，忒克 迪斯 万","linking":[]}]},{"scene":"比较水果","dialogue":[{"speaker":"A","english":"Do you prefer pears or apples?","chinese":"你更喜欢梨还是苹果？","phonetic":"/də jə prɪˈfɜr pɛrz ɔr ˈæpəlz/","pronunciationHint":"德耶 普瑞佛 佩尔兹 奥尔 艾破尔兹","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"I like both, but pears are sweeter.","chinese":"我都喜欢，不过梨更甜。","phonetic":"/aɪ laɪk boʊθ bət pɛrz ɑr ˈswiːtər/","pronunciationHint":"爱 莱克 波思，波特 佩尔兹 阿尔 斯威特儿","linking":[]}]},{"scene":"削梨","dialogue":[{"speaker":"A","english":"Should I peel the pear?","chinese":"我需要把梨削皮吗？","phonetic":"/ʃʊd aɪ piːl ðə pɛr/","pronunciationHint":"舒德 爱 皮尔 泽 佩尔","linking":[]},{"speaker":"B","english":"No, you can eat the skin.","chinese":"不用，梨皮也可以吃。","phonetic":"/noʊ jə kən iːt ðə skɪn/","pronunciationHint":"诺，耶 肯 伊特 泽 斯金","linking":[{"text":"you can","rule":"you 与弱读 can 连贯衔接"}]}]}]},{"word":"pineapple","phonetic":"/ˈpaɪnˌæpəl/","meaning":"菠萝；凤梨","partOfSpeech":"noun","pronunciationHint":"派恩-艾破","frequencyLevel":"high","image":"fruits/pineapple.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"切菠萝","dialogue":[{"speaker":"A","english":"Can you cut the pineapple?","chinese":"你能把菠萝切开吗？","phonetic":"/kən jə kʌt ðə ˈpaɪnˌæpəl/","pronunciationHint":"肯耶 卡特 泽 派恩艾破","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. I'll get a knife.","chinese":"当然。我去拿刀。","phonetic":"/ʃʊr aɪl ɡɛt ə naɪf/","pronunciationHint":"舒尔，爱尔 盖特 呃 奈夫","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"询问菠萝味道","dialogue":[{"speaker":"A","english":"Is this pineapple sour?","chinese":"这个菠萝酸吗？","phonetic":"/ɪz ðɪs ˈpaɪnˌæpəl ˈsaʊər/","pronunciationHint":"伊兹 迪斯 派恩艾破 萨沃","linking":[]},{"speaker":"B","english":"No, it's sweet and juicy.","chinese":"不酸，它又甜汁又多。","phonetic":"/noʊ ɪts swiːt ən ˈdʒuːsi/","pronunciationHint":"诺，伊茨 斯威特 恩 朱西","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]}]},{"scene":"做水果沙拉","dialogue":[{"speaker":"A","english":"Let's add some pineapple.","chinese":"我们加点菠萝吧。","phonetic":"/lɛts æd səm ˈpaɪnˌæpəl/","pronunciationHint":"莱茨 艾德 瑟姆 派恩艾破","linking":[{"text":"add some","rule":"/d/ 与 /s/ 自然衔接"}]},{"speaker":"B","english":"Good idea. It goes well with mango.","chinese":"好主意。它和芒果很搭。","phonetic":"/ɡʊd aɪˈdiə ɪt ɡoʊz wɛl wɪð ˈmæŋɡoʊ/","pronunciationHint":"古德 爱迪厄，伊特 够兹 威尔 威兹 曼够","linking":[]}]}]},{"word":"lemon","phonetic":"/ˈlɛmən/","meaning":"柠檬","partOfSpeech":"noun","pronunciationHint":"莱-门（轻读）","frequencyLevel":"high","image":"fruits/lemon.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"泡柠檬水","dialogue":[{"speaker":"A","english":"Can I have some lemon water?","chinese":"可以给我一些柠檬水吗？","phonetic":"/kən aɪ hæv səm ˈlɛmən ˈwɔtər/","pronunciationHint":"肯 爱 海夫 瑟姆 莱门 沃特儿","linking":[]},{"speaker":"B","english":"Sure. I'll make some for you.","chinese":"当然。我给你做一些。","phonetic":"/ʃʊr aɪl meɪk səm fər ju/","pronunciationHint":"舒尔，爱尔 梅克 瑟姆 佛 优","linking":[]}]},{"scene":"柠檬太酸了","dialogue":[{"speaker":"A","english":"This lemon is very sour.","chinese":"这个柠檬非常酸。","phonetic":"/ðɪs ˈlɛmən ɪz ˈvɛri ˈsaʊər/","pronunciationHint":"迪斯 莱门 伊兹 维瑞 萨沃","linking":[{"text":"lemon is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Add a little sugar.","chinese":"加一点糖吧。","phonetic":"/æd ə ˈlɪtəl ˈʃʊɡər/","pronunciationHint":"艾德 呃 利特尔 舒格儿","linking":[{"text":"add a","rule":"/d/ 与弱读 /ə/ 连读"}]}]},{"scene":"做柠檬茶","dialogue":[{"speaker":"A","english":"Would you like lemon tea?","chinese":"你想喝柠檬茶吗？","phonetic":"/wʊdʒə laɪk ˈlɛmən tiː/","pronunciationHint":"乌居 莱克 莱门 提","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, that sounds nice.","chinese":"好啊，听起来不错。","phonetic":"/jɛs ðæt saʊndz naɪs/","pronunciationHint":"耶斯，泽特 桑兹 奈斯","linking":[]}]}]},{"word":"cherry","phonetic":"/ˈtʃɛri/","meaning":"樱桃","partOfSpeech":"noun","pronunciationHint":"切-瑞","frequencyLevel":"high","image":"fruits/cherry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃樱桃","dialogue":[{"speaker":"A","english":"Would you like some cherries?","chinese":"你想吃点樱桃吗？","phonetic":"/wʊdʒə laɪk səm ˈtʃɛriz/","pronunciationHint":"乌居 莱克 瑟姆 切瑞兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, they're my favorite.","chinese":"好啊，樱桃是我的最爱。","phonetic":"/jɛs ðɛr maɪ ˈfeɪvərɪt/","pronunciationHint":"耶斯，泽尔 麦 费沃瑞特","linking":[]}]},{"scene":"清洗樱桃","dialogue":[{"speaker":"A","english":"Don't forget to wash the cherries.","chinese":"别忘了洗樱桃。","phonetic":"/doʊnt fərˈɡɛt tə wɑʃ ðə ˈtʃɛriz/","pronunciationHint":"东特 佛盖特 特 沃什 泽 切瑞兹","linking":[{"text":"forget to","rule":"to 弱读为 /tə/，与前后词连贯衔接"}]},{"speaker":"B","english":"I already washed them.","chinese":"我已经洗过了。","phonetic":"/aɪ ɔlˈrɛdi wɑʃt ðəm/","pronunciationHint":"爱 奥尔瑞迪 沃什特 泽姆","linking":[]}]},{"scene":"樱桃做甜点","dialogue":[{"speaker":"A","english":"These cherries would look great on the cake.","chinese":"这些樱桃放在蛋糕上会很好看。","phonetic":"/ðiz ˈtʃɛriz wʊd lʊk ɡreɪt ɑn ðə keɪk/","pronunciationHint":"迪兹 切瑞兹，伍德 鲁克 格瑞特 昂 泽 凯克","linking":[]},{"speaker":"B","english":"Let's save a few for later.","chinese":"我们留几个等会儿吃吧。","phonetic":"/lɛts seɪv ə fju fər ˈleɪtər/","pronunciationHint":"莱茨 塞伊夫 呃 菲尤 佛 雷特儿","linking":[{"text":"save a","rule":"词尾 /v/ 与弱读 /ə/ 连读"}]}]}]},{"word":"blueberry","phonetic":"/ˈbluːˌbɛri/","meaning":"蓝莓","partOfSpeech":"noun","pronunciationHint":"布鲁-贝瑞","frequencyLevel":"medium","image":"fruits/blueberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃蓝莓","dialogue":[{"speaker":"A","english":"Would you like some blueberries?","chinese":"你想吃点蓝莓吗？","phonetic":"/wʊdʒə laɪk səm ˈbluːˌbɛriz/","pronunciationHint":"乌居 莱克 瑟姆 布鲁贝瑞兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure. They're really sweet.","chinese":"好啊。它们真的很甜。","phonetic":"/ʃʊr ðɛr ˈrɪli swiːt/","pronunciationHint":"舒尔，泽尔 瑞利 斯威特","linking":[]}]},{"scene":"做蓝莓酸奶","dialogue":[{"speaker":"A","english":"Can I add blueberries to my yogurt?","chinese":"我可以在酸奶里加点蓝莓吗？","phonetic":"/kən aɪ æd ˈbluːˌbɛriz tə maɪ ˈjoʊɡərt/","pronunciationHint":"肯 爱 艾德 布鲁贝瑞兹 特 麦 优格特","linking":[{"text":"add blueberries","rule":"/d/ 与后面的 /b/ 自然衔接"}]},{"speaker":"B","english":"Of course. That sounds delicious.","chinese":"当然。听起来很好吃。","phonetic":"/əv kɔrs ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"呃夫 科尔斯，泽特 桑兹 迪利舍斯","linking":[]}]},{"scene":"购买蓝莓","dialogue":[{"speaker":"A","english":"How much is a box of blueberries?","chinese":"一盒蓝莓多少钱？","phonetic":"/haʊ mʌtʃ ɪz ə bɑks əv ˈbluːˌbɛriz/","pronunciationHint":"豪 马奇 伊兹 呃 巴克斯 呃夫 布鲁贝瑞兹","linking":[{"text":"box of","rule":"词尾 /s/ 与弱读 /əv/ 连贯衔接"}]},{"speaker":"B","english":"It's five dollars.","chinese":"五美元。","phonetic":"/ɪts faɪv ˈdɑlərz/","pronunciationHint":"伊茨 法伊夫 达勒兹","linking":[]}]}]},{"word":"raspberry","phonetic":"/ˈræzˌbɛri/","meaning":"覆盆子；树莓","partOfSpeech":"noun","pronunciationHint":"瑞兹-贝瑞","frequencyLevel":"medium","image":"fruits/raspberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"品尝覆盆子","dialogue":[{"speaker":"A","english":"Have you tried raspberries before?","chinese":"你以前吃过覆盆子吗？","phonetic":"/hæv jə traɪd ˈræzˌbɛriz bɪˈfɔr/","pronunciationHint":"海夫耶 赖德 瑞兹贝瑞兹 比佛","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, they're a little sour.","chinese":"吃过，它们有一点酸。","phonetic":"/jɛs ðɛr ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"耶斯，泽尔 呃 利特尔 萨沃","linking":[]}]},{"scene":"制作果酱","dialogue":[{"speaker":"A","english":"Let's make raspberry jam.","chinese":"我们做覆盆子果酱吧。","phonetic":"/lɛts meɪk ˈræzˌbɛri dʒæm/","pronunciationHint":"莱茨 梅克 瑞兹贝瑞 贾姆","linking":[]},{"speaker":"B","english":"Great. We need some sugar.","chinese":"好啊。我们需要一些糖。","phonetic":"/ɡreɪt wi niːd səm ˈʃʊɡər/","pronunciationHint":"格瑞特，威 尼德 瑟姆 舒格儿","linking":[]}]},{"scene":"选择酸奶口味","dialogue":[{"speaker":"A","english":"Do you want raspberry or strawberry yogurt?","chinese":"你想要覆盆子味还是草莓味酸奶？","phonetic":"/də jə wɑnt ˈræzˌbɛri ɔr ˈstrɔˌbɛri ˈjoʊɡərt/","pronunciationHint":"德耶 旺特 瑞兹贝瑞 奥尔 斯抓贝瑞 优格特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"I'll take raspberry.","chinese":"我要覆盆子味的。","phonetic":"/aɪl teɪk ˈræzˌbɛri/","pronunciationHint":"爱尔 忒克 瑞兹贝瑞","linking":[]}]}]},{"word":"kiwi","phonetic":"/ˈkiːwi/","meaning":"猕猴桃；奇异果","partOfSpeech":"noun","pronunciationHint":"ki-威","frequencyLevel":"medium","image":"fruits/kiwi.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃猕猴桃","dialogue":[{"speaker":"A","english":"Do you like kiwi?","chinese":"你喜欢吃猕猴桃吗？","phonetic":"/də jə laɪk ˈkiːwi/","pronunciationHint":"德耶 莱克 ki威","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, it's sweet and a little sour.","chinese":"喜欢，它又甜又有一点酸。","phonetic":"/jɛs ɪts swiːt ən ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"耶斯，伊茨 斯威特 恩 呃 利特尔 萨沃","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]}]},{"scene":"切猕猴桃","dialogue":[{"speaker":"A","english":"Should I peel the kiwi?","chinese":"我需要给猕猴桃削皮吗？","phonetic":"/ʃʊd aɪ piːl ðə ˈkiːwi/","pronunciationHint":"舒德 爱 皮尔 泽 ki威","linking":[]},{"speaker":"B","english":"Yes, then cut it in half.","chinese":"需要，然后把它切成两半。","phonetic":"/jɛs ðɛn kʌt ɪt ɪn hæf/","pronunciationHint":"耶斯，泽恩 卡特 伊特 因 海夫","linking":[{"text":"cut it","rule":"美式口语中 /t/ 在两个元音之间常发生闪音化，接近 /ɾ/"}]}]},{"scene":"购买猕猴桃","dialogue":[{"speaker":"A","english":"Are these kiwis ripe?","chinese":"这些猕猴桃熟了吗？","phonetic":"/ɑr ðiz ˈkiːwiz raɪp/","pronunciationHint":"阿尔 迪兹 ki威兹 赖普","linking":[]},{"speaker":"B","english":"They'll be ready tomorrow.","chinese":"它们明天就可以吃了。","phonetic":"/ðeɪl bi ˈrɛdi təˈmɑroʊ/","pronunciationHint":"贼尔 比 瑞迪 特马柔","linking":[]}]}]},{"word":"papaya","phonetic":"/pəˈpaɪə/","meaning":"木瓜","partOfSpeech":"noun","pronunciationHint":"坡-派-厄","frequencyLevel":"medium","image":"fruits/papaya.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃木瓜","dialogue":[{"speaker":"A","english":"Would you like some papaya?","chinese":"你想吃点木瓜吗？","phonetic":"/wʊdʒə laɪk səm pəˈpaɪə/","pronunciationHint":"乌居 莱克 瑟姆 坡派厄","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, it's one of my favorites.","chinese":"好啊，这是我最喜欢的水果之一。","phonetic":"/jɛs ɪts wʌn əv maɪ ˈfeɪvərɪts/","pronunciationHint":"耶斯，伊茨 万 呃夫 麦 费沃瑞茨","linking":[]}]},{"scene":"切木瓜","dialogue":[{"speaker":"A","english":"Can you cut the papaya for me?","chinese":"你能帮我把木瓜切开吗？","phonetic":"/kən jə kʌt ðə pəˈpaɪə fər mi/","pronunciationHint":"肯耶 卡特 泽 坡派厄 佛 米","linking":[{"text":"can you","rule":"can 弱读，常接近 /kən jə/"}]},{"speaker":"B","english":"Sure. I'll remove the seeds.","chinese":"当然。我来把籽去掉。","phonetic":"/ʃʊr aɪl rɪˈmuːv ðə siːdz/","pronunciationHint":"舒尔，爱尔 瑞穆夫 泽 西兹","linking":[]}]},{"scene":"木瓜是否成熟","dialogue":[{"speaker":"A","english":"Is this papaya ripe yet?","chinese":"这个木瓜熟了吗？","phonetic":"/ɪz ðɪs pəˈpaɪə raɪp jɛt/","pronunciationHint":"伊兹 迪斯 坡派厄 赖普 耶特","linking":[]},{"speaker":"B","english":"Yes, it's soft and sweet.","chinese":"熟了，又软又甜。","phonetic":"/jɛs ɪts sɔft ən swiːt/","pronunciationHint":"耶斯，伊茨 索夫特 恩 斯威特","linking":[{"text":"soft and","rule":"and 弱读为 /ən/"}]}]}]},{"word":"coconut","phonetic":"/ˈkoʊkəˌnʌt/","meaning":"椰子","partOfSpeech":"noun","pronunciationHint":"扣-可-纳特","frequencyLevel":"medium","image":"fruits/coconut.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"喝椰子水","dialogue":[{"speaker":"A","english":"Would you like some coconut water?","chinese":"你想喝点椰子水吗？","phonetic":"/wʊdʒə laɪk səm ˈkoʊkəˌnʌt ˈwɔtər/","pronunciationHint":"乌居 莱克 瑟姆 扣可纳特 沃特儿","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure. It's very refreshing.","chinese":"好啊，喝起来很清爽。","phonetic":"/ʃʊr ɪts ˈvɛri rɪˈfrɛʃɪŋ/","pronunciationHint":"舒尔，伊茨 维瑞 瑞弗瑞兴","linking":[]}]},{"scene":"打开椰子","dialogue":[{"speaker":"A","english":"How do we open this coconut?","chinese":"我们怎么打开这个椰子？","phonetic":"/haʊ də wi ˈoʊpən ðɪs ˈkoʊkəˌnʌt/","pronunciationHint":"豪 德 威 欧盆 迪斯 扣可纳特","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Let's ask someone to help.","chinese":"我们找个人帮忙吧。","phonetic":"/lɛts æsk ˈsʌmwʌn tə hɛlp/","pronunciationHint":"莱茨 艾斯克 萨姆万 特 海尔普","linking":[]}]},{"scene":"制作椰子甜点","dialogue":[{"speaker":"A","english":"Can we use coconut milk?","chinese":"我们可以用椰奶吗？","phonetic":"/kən wi juːz ˈkoʊkəˌnʌt mɪlk/","pronunciationHint":"肯 威 优兹 扣可纳特 米尔克","linking":[]},{"speaker":"B","english":"Yes, it'll taste great.","chinese":"可以，味道会很棒。","phonetic":"/jɛs ˈɪtəl teɪst ɡreɪt/","pronunciationHint":"耶斯，伊特尔 忒斯特 格瑞特","linking":[]}]}]},{"word":"avocado","phonetic":"/ˌævəˈkɑdoʊ/","meaning":"牛油果；鳄梨","partOfSpeech":"noun","pronunciationHint":"艾-沃-卡-豆","frequencyLevel":"medium","image":"fruits/avocado.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"做牛油果吐司","dialogue":[{"speaker":"A","english":"I want avocado toast for breakfast.","chinese":"我早餐想吃牛油果吐司。","phonetic":"/aɪ wɑnt ˌævəˈkɑdoʊ toʊst fər ˈbrɛkfəst/","pronunciationHint":"爱 旺特 艾沃卡豆 托斯特 佛 布瑞克弗斯特","linking":[]},{"speaker":"B","english":"I'll make some for you.","chinese":"我给你做一些。","phonetic":"/aɪl meɪk səm fər ju/","pronunciationHint":"爱尔 梅克 瑟姆 佛 优","linking":[]}]},{"scene":"挑选牛油果","dialogue":[{"speaker":"A","english":"Is this avocado ripe?","chinese":"这个牛油果熟了吗？","phonetic":"/ɪz ðɪs ˌævəˈkɑdoʊ raɪp/","pronunciationHint":"伊兹 迪斯 艾沃卡豆 赖普","linking":[]},{"speaker":"B","english":"It should be ready tomorrow.","chinese":"它明天应该就熟了。","phonetic":"/ɪt ʃʊd bi ˈrɛdi təˈmɑroʊ/","pronunciationHint":"伊特 舒德 比 瑞迪 特马柔","linking":[]}]},{"scene":"制作牛油果沙拉","dialogue":[{"speaker":"A","english":"Let's add avocado to the salad.","chinese":"我们往沙拉里加点牛油果吧。","phonetic":"/lɛts æd ˌævəˈkɑdoʊ tə ðə ˈsæləd/","pronunciationHint":"莱茨 艾德 艾沃卡豆 特 泽 萨勒德","linking":[]},{"speaker":"B","english":"Good idea. It tastes great.","chinese":"好主意，味道很棒。","phonetic":"/ɡʊd aɪˈdiə ɪt teɪsts ɡreɪt/","pronunciationHint":"古德 爱迪厄，伊特 忒斯茨 格瑞特","linking":[]}]}]},{"word":"grapefruit","phonetic":"/ˈɡreɪpˌfruːt/","meaning":"葡萄柚；西柚","partOfSpeech":"noun","pronunciationHint":"格瑞普-弗鲁特","frequencyLevel":"medium","image":"fruits/grapefruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"早餐吃西柚","dialogue":[{"speaker":"A","english":"Do you want half a grapefruit?","chinese":"你想吃半个西柚吗？","phonetic":"/də jə wɑnt hæf ə ˈɡreɪpˌfruːt/","pronunciationHint":"德耶 旺特 海夫 呃 格瑞普弗鲁特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"No, it's a little too bitter for me.","chinese":"不了，对我来说有点太苦了。","phonetic":"/noʊ ɪts ə ˈlɪtəl tu ˈbɪtər fər mi/","pronunciationHint":"诺，伊茨 呃 利特尔 图 比特儿 佛 米","linking":[]}]},{"scene":"购买西柚","dialogue":[{"speaker":"A","english":"How many grapefruits do we need?","chinese":"我们需要几个西柚？","phonetic":"/haʊ ˈmɛni ˈɡreɪpˌfruːts də wi niːd/","pronunciationHint":"豪 梅尼 格瑞普弗鲁茨 德 威 尼德","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Just two, please.","chinese":"两个就好，谢谢。","phonetic":"/dʒʌst tu pliːz/","pronunciationHint":"贾斯特 图 普利兹","linking":[]}]},{"scene":"制作西柚果汁","dialogue":[{"speaker":"A","english":"Can we make grapefruit juice?","chinese":"我们可以榨西柚汁吗？","phonetic":"/kən wi meɪk ˈɡreɪpˌfruːt dʒuːs/","pronunciationHint":"肯 威 梅克 格瑞普弗鲁特 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some honey.","chinese":"当然。我们加点蜂蜜吧。","phonetic":"/ʃʊr lɛts æd səm ˈhʌni/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 哈尼","linking":[]}]}]},{"word":"plum","phonetic":"/plʌm/","meaning":"李子；梅子","partOfSpeech":"noun","pronunciationHint":"普拉姆","frequencyLevel":"medium","image":"fruits/plum.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享李子","dialogue":[{"speaker":"A","english":"Would you like a plum?","chinese":"你想吃一个李子吗？","phonetic":"/wʊdʒə laɪk ə plʌm/","pronunciationHint":"乌居 莱克 呃 普拉姆","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, thank you.","chinese":"好啊，谢谢。","phonetic":"/jɛs θæŋk ju/","pronunciationHint":"耶斯，桑克 优","linking":[]}]},{"scene":"李子太酸","dialogue":[{"speaker":"A","english":"This plum tastes a little sour.","chinese":"这个李子吃起来有点酸。","phonetic":"/ðɪs plʌm teɪsts ə ˈlɪtəl ˈsaʊər/","pronunciationHint":"迪斯 普拉姆 忒斯茨 呃 利特尔 萨沃","linking":[]},{"speaker":"B","english":"Maybe it's not ripe yet.","chinese":"也许它还没熟。","phonetic":"/ˈmeɪbi ɪts nɑt raɪp jɛt/","pronunciationHint":"梅比，伊茨 纳特 赖普 耶特","linking":[]}]},{"scene":"做李子甜点","dialogue":[{"speaker":"A","english":"Can we bake a plum cake?","chinese":"我们可以烤一个李子蛋糕吗？","phonetic":"/kən wi beɪk ə plʌm keɪk/","pronunciationHint":"肯 威 贝克 呃 普拉姆 凯克","linking":[]},{"speaker":"B","english":"That sounds wonderful.","chinese":"听起来太棒了。","phonetic":"/ðæt saʊndz ˈwʌndərfəl/","pronunciationHint":"泽特 桑兹 旺德佛","linking":[]}]}]},{"word":"pomegranate","phonetic":"/ˈpɑmˌɡrænɪt/","meaning":"石榴","partOfSpeech":"noun","pronunciationHint":"帕姆-格瑞-尼特","frequencyLevel":"medium","image":"fruits/pomegranate.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"剥石榴","dialogue":[{"speaker":"A","english":"Do you know how to open a pomegranate?","chinese":"你知道怎么剥石榴吗？","phonetic":"/də jə noʊ haʊ tə ˈoʊpən ə ˈpɑmˌɡrænɪt/","pronunciationHint":"德耶 诺 豪 特 欧盆 呃 帕姆格瑞尼特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"how to","rule":"to 常弱读为 /tə/"}]},{"speaker":"B","english":"It's easier than you think.","chinese":"其实比你想象的简单。","phonetic":"/ɪts ˈiziər ðæn jə θɪŋk/","pronunciationHint":"伊茨 伊兹尔 泽恩耶 思英克","linking":[{"text":"than you","rule":"you 弱读，常接近 /jə/"}]}]},{"scene":"吃石榴籽","dialogue":[{"speaker":"A","english":"Can I put pomegranate seeds in the salad?","chinese":"我可以在沙拉里放石榴籽吗？","phonetic":"/kən aɪ pʊt ˈpɑmˌɡrænɪt siːdz ɪn ðə ˈsæləd/","pronunciationHint":"肯 爱 普特 帕姆格瑞尼特 西兹 因 泽 萨勒德","linking":[]},{"speaker":"B","english":"Absolutely. They'll add a nice crunch.","chinese":"当然可以。这样吃起来会更爽脆。","phonetic":"/ˌæbsəˈluːtli ðeɪl æd ə naɪs krʌntʃ/","pronunciationHint":"艾布瑟卢特利，贼尔 艾德 呃 奈斯 克朗奇","linking":[{"text":"add a","rule":"/d/ 与弱读 /ə/ 连读"}]}]},{"scene":"购买石榴","dialogue":[{"speaker":"A","english":"Are pomegranates in season now?","chinese":"现在是石榴的季节吗？","phonetic":"/ɑr ˈpɑmˌɡrænɪts ɪn ˈsiːzən naʊ/","pronunciationHint":"阿尔 帕姆格瑞尼茨 因 西怎 瑙","linking":[]},{"speaker":"B","english":"Yes, they're easy to find.","chinese":"是的，现在很容易买到。","phonetic":"/jɛs ðɛr ˈizi tə faɪnd/","pronunciationHint":"耶斯，泽尔 伊兹 特 法因德","linking":[{"text":"easy to","rule":"to 弱读为 /tə/"}]}]}]},{"word":"cantaloupe","phonetic":"/ˈkæntəˌloʊp/","meaning":"哈密瓜；网纹甜瓜","partOfSpeech":"noun","pronunciationHint":"肯-特-漏普","frequencyLevel":"medium","image":"fruits/cantaloupe.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"吃哈密瓜","dialogue":[{"speaker":"A","english":"This cantaloupe is so sweet.","chinese":"这个哈密瓜真甜。","phonetic":"/ðɪs ˈkæntəˌloʊp ɪz soʊ swiːt/","pronunciationHint":"迪斯 肯特漏普 伊兹 搜 斯威特","linking":[{"text":"cantaloupe is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Yes, it's perfectly ripe.","chinese":"是啊，熟得刚刚好。","phonetic":"/jɛs ɪts ˈpɜrfɪktli raɪp/","pronunciationHint":"耶斯，伊茨 泼菲克特利 赖普","linking":[]}]},{"scene":"准备水果拼盘","dialogue":[{"speaker":"A","english":"Let's cut the cantaloupe into cubes.","chinese":"我们把哈密瓜切成小方块吧。","phonetic":"/lɛts kʌt ðə ˈkæntəˌloʊp ˈɪntu kuːbz/","pronunciationHint":"莱茨 卡特 泽 肯特漏普 因图 库布兹","linking":[]},{"speaker":"B","english":"Good idea. I'll get a plate.","chinese":"好主意。我去拿个盘子。","phonetic":"/ɡʊd aɪˈdiə aɪl ɡɛt ə pleɪt/","pronunciationHint":"古德 爱迪厄，爱尔 盖特 呃 普雷特","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"}]}]},{"scene":"购买哈密瓜","dialogue":[{"speaker":"A","english":"How can I tell if a cantaloupe is ripe?","chinese":"我怎么判断哈密瓜熟没熟？","phonetic":"/haʊ kən aɪ tɛl ɪf ə ˈkæntəˌloʊp ɪz raɪp/","pronunciationHint":"豪 肯 爱 特尔 伊夫 呃 肯特漏普 伊兹 赖普","linking":[{"text":"tell if","rule":"词尾 /l/ 与后面的元音自然衔接"}]},{"speaker":"B","english":"It should smell sweet.","chinese":"它闻起来应该有甜香味。","phonetic":"/ɪt ʃʊd smɛl swiːt/","pronunciationHint":"伊特 舒德 斯梅尔 斯威特","linking":[]}]}]},{"word":"dragon fruit","phonetic":"/ˈdræɡən ˌfruːt/","meaning":"火龙果","partOfSpeech":"noun","pronunciationHint":"抓-根 弗鲁特","frequencyLevel":"low","image":"fruits/dragon fruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"购买火龙果","dialogue":[{"speaker":"A","english":"Have you tried dragon fruit?","chinese":"你吃过火龙果吗？","phonetic":"/hæv jə traɪd ˈdræɡən ˌfruːt/","pronunciationHint":"海夫耶 赖德 抓根 弗鲁特","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, it's mild and refreshing.","chinese":"吃过，味道清淡又清爽。","phonetic":"/jɛs ɪts maɪld ən rɪˈfrɛʃɪŋ/","pronunciationHint":"耶斯，伊茨 麦尔德 恩 瑞弗瑞兴","linking":[{"text":"mild and","rule":"and 弱读为 /ən/"}]}]},{"scene":"切火龙果","dialogue":[{"speaker":"A","english":"How do you cut a dragon fruit?","chinese":"火龙果应该怎么切？","phonetic":"/haʊ də jə kʌt ə ˈdræɡən ˌfruːt/","pronunciationHint":"豪 德耶 卡特 呃 抓根 弗鲁特","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"cut a","rule":"词尾 /t/ 与弱读 /ə/ 连贯衔接"}]},{"speaker":"B","english":"Just cut it in half.","chinese":"直接把它切成两半就行。","phonetic":"/dʒʌst kʌt ɪt ɪn hæf/","pronunciationHint":"贾斯特 卡特 伊特 因 海夫","linking":[{"text":"cut it","rule":"美式口语中 /t/ 在两个元音之间常发生闪音化，接近 /ɾ/"}]}]},{"scene":"分享火龙果","dialogue":[{"speaker":"A","english":"Would you like a piece?","chinese":"你想尝一块吗？","phonetic":"/wʊdʒə laɪk ə piːs/","pronunciationHint":"乌居 莱克 呃 皮斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure, thank you.","chinese":"好啊，谢谢。","phonetic":"/ʃʊr θæŋk ju/","pronunciationHint":"舒尔，桑克 优","linking":[]}]}]},{"word":"passion fruit","phonetic":"/ˈpæʃən ˌfruːt/","meaning":"百香果；西番莲果","partOfSpeech":"noun","pronunciationHint":"派-神 弗鲁特","frequencyLevel":"low","image":"fruits/passion fruit.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"品尝百香果","dialogue":[{"speaker":"A","english":"This passion fruit smells amazing.","chinese":"这个百香果闻起来特别香。","phonetic":"/ðɪs ˈpæʃən ˌfruːt smɛlz əˈmeɪzɪŋ/","pronunciationHint":"迪斯 派神 弗鲁特 斯梅尔兹 呃梅兹英","linking":[]},{"speaker":"B","english":"Yes, but it's quite sour.","chinese":"是啊，不过它相当酸。","phonetic":"/jɛs bət ɪts kwaɪt ˈsaʊər/","pronunciationHint":"耶斯，波特 伊茨 快特 萨沃","linking":[]}]},{"scene":"制作百香果饮料","dialogue":[{"speaker":"A","english":"Can we make passion fruit juice?","chinese":"我们可以做百香果汁吗？","phonetic":"/kən wi meɪk ˈpæʃən ˌfruːt dʒuːs/","pronunciationHint":"肯 威 梅克 派神 弗鲁特 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some honey.","chinese":"当然。我们加点蜂蜜吧。","phonetic":"/ʃʊr lɛts æd səm ˈhʌni/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 哈尼","linking":[]}]},{"scene":"购买百香果","dialogue":[{"speaker":"A","english":"How many passion fruits do we need?","chinese":"我们需要多少个百香果？","phonetic":"/haʊ ˈmɛni ˈpæʃən ˌfruːts də wi niːd/","pronunciationHint":"豪 梅尼 派神 弗鲁茨 德 威 尼德","linking":[{"text":"do we","rule":"do 在非重读位置常弱读为 /də/"}]},{"speaker":"B","english":"Just three should be enough.","chinese":"三个应该就够了。","phonetic":"/dʒʌst θri ʃʊd bi ɪˈnʌf/","pronunciationHint":"贾斯特 思瑞 舒德 比 伊纳夫","linking":[]}]}]},{"word":"lychee","phonetic":"/ˈliːtʃi/","meaning":"荔枝","partOfSpeech":"noun","pronunciationHint":"利-奇","frequencyLevel":"low","image":"fruits/lychee.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"分享荔枝","dialogue":[{"speaker":"A","english":"Would you like some lychees?","chinese":"你想吃点荔枝吗？","phonetic":"/wʊdʒə laɪk səm ˈliːtʃiz/","pronunciationHint":"乌居 莱克 瑟姆 利奇兹","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, they're so juicy.","chinese":"好啊，荔枝汁水真多。","phonetic":"/jɛs ðɛr soʊ ˈdʒuːsi/","pronunciationHint":"耶斯，泽尔 搜 朱西","linking":[]}]},{"scene":"剥荔枝","dialogue":[{"speaker":"A","english":"Do you know how to peel a lychee?","chinese":"你知道怎么剥荔枝吗？","phonetic":"/də jə noʊ haʊ tə piːl ə ˈliːtʃi/","pronunciationHint":"德耶 诺 豪 特 皮尔 呃 利奇","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"},{"text":"how to","rule":"to 常弱读为 /tə/"}]},{"speaker":"B","english":"It's easy. Just remove the skin.","chinese":"很简单，把外皮剥掉就行。","phonetic":"/ɪts ˈizi dʒʌst rɪˈmuːv ðə skɪn/","pronunciationHint":"伊茨 伊兹，贾斯特 瑞穆夫 泽 斯金","linking":[]}]},{"scene":"询问荔枝季节","dialogue":[{"speaker":"A","english":"Are lychees in season now?","chinese":"现在是荔枝的季节吗？","phonetic":"/ɑr ˈliːtʃiz ɪn ˈsiːzən naʊ/","pronunciationHint":"阿尔 利奇兹 因 西怎 瑙","linking":[]},{"speaker":"B","english":"Yes, they're available at the market.","chinese":"是的，市场里可以买到。","phonetic":"/jɛs ðɛr əˈveɪləbəl æt ðə ˈmɑrkɪt/","pronunciationHint":"耶斯，泽尔 呃维勒伯尔 艾特 泽 马尔基特","linking":[]}]}]},{"word":"longan","phonetic":"/ˈlɔŋɡən/","meaning":"龙眼；桂圆","partOfSpeech":"noun","pronunciationHint":"朗-根","frequencyLevel":"low","image":"fruits/longan.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"介绍龙眼","dialogue":[{"speaker":"A","english":"Have you ever eaten longan?","chinese":"你吃过龙眼吗？","phonetic":"/hæv jə ˈɛvər ˈiːtən ˈlɔŋɡən/","pronunciationHint":"海夫耶 艾沃 伊腾 朗根","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"No, what does it taste like?","chinese":"没有，它是什么味道？","phonetic":"/noʊ wʌt dəz ɪt teɪst laɪk/","pronunciationHint":"诺，沃特 德兹 伊特 忒斯特 莱克","linking":[]}]},{"scene":"吃龙眼","dialogue":[{"speaker":"A","english":"Longan is sweet and juicy.","chinese":"龙眼又甜又多汁。","phonetic":"/ˈlɔŋɡən ɪz swiːt ən ˈdʒuːsi/","pronunciationHint":"朗根 伊兹 斯威特 恩 朱西","linking":[{"text":"sweet and","rule":"and 弱读为 /ən/"}]},{"speaker":"B","english":"That sounds really good.","chinese":"听起来真的很好吃。","phonetic":"/ðæt saʊndz ˈrɪli ɡʊd/","pronunciationHint":"泽特 桑兹 瑞利 古德","linking":[]}]},{"scene":"购买龙眼","dialogue":[{"speaker":"A","english":"Let's get a bag of longan.","chinese":"我们买一袋龙眼吧。","phonetic":"/lɛts ɡɛt ə bæɡ əv ˈlɔŋɡən/","pronunciationHint":"莱茨 盖特 呃 贝格 呃夫 朗根","linking":[{"text":"get a","rule":"/t/ 与弱读 /ə/ 连贯衔接"},{"text":"bag of","rule":"词尾 /ɡ/ 与弱读 /əv/ 连贯衔接"}]},{"speaker":"B","english":"Good idea. They're in season.","chinese":"好主意。现在正当季。","phonetic":"/ɡʊd aɪˈdiə ðɛr ɪn ˈsiːzən/","pronunciationHint":"古德 爱迪厄，泽尔 因 西怎","linking":[]}]}]},{"word":"guava","phonetic":"/ˈɡwɑvə/","meaning":"番石榴；芭乐","partOfSpeech":"noun","pronunciationHint":"瓜-沃","frequencyLevel":"low","image":"fruits/guava.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"第一次吃番石榴","dialogue":[{"speaker":"A","english":"Have you tried guava before?","chinese":"你以前吃过番石榴吗？","phonetic":"/hæv jə traɪd ˈɡwɑvə bɪˈfɔr/","pronunciationHint":"海夫耶 赖德 瓜沃 比佛","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"}]},{"speaker":"B","english":"Yes, it has a unique flavor.","chinese":"吃过，它有一种独特的味道。","phonetic":"/jɛs ɪt hæz ə juˈniːk ˈfleɪvər/","pronunciationHint":"耶斯，伊特 海兹 呃 优尼克 弗雷沃","linking":[{"text":"has a","rule":"词尾 /z/ 与弱读 /ə/ 连读"}]}]},{"scene":"制作番石榴果汁","dialogue":[{"speaker":"A","english":"Can we make guava juice?","chinese":"我们可以做番石榴汁吗？","phonetic":"/kən wi meɪk ˈɡwɑvə dʒuːs/","pronunciationHint":"肯 威 梅克 瓜沃 朱斯","linking":[]},{"speaker":"B","english":"Sure. Let's add some ice.","chinese":"当然。我们加点冰吧。","phonetic":"/ʃʊr lɛts æd səm aɪs/","pronunciationHint":"舒尔，莱茨 艾德 瑟姆 艾斯","linking":[{"text":"some ice","rule":"词尾 /m/ 与后面的元音连贯衔接"}]}]},{"scene":"购买番石榴","dialogue":[{"speaker":"A","english":"Are these guavas ripe?","chinese":"这些番石榴熟了吗？","phonetic":"/ɑr ðiz ˈɡwɑvəz raɪp/","pronunciationHint":"阿尔 迪兹 瓜沃兹 赖普","linking":[]},{"speaker":"B","english":"Yes, you can eat them now.","chinese":"熟了，现在就可以吃。","phonetic":"/jɛs jə kən iːt ðəm naʊ/","pronunciationHint":"耶斯，耶 肯 伊特 泽姆 瑙","linking":[{"text":"you can","rule":"you 与弱读 can 连贯衔接"}]}]}]},{"word":"fig","phonetic":"/fɪɡ/","meaning":"无花果","partOfSpeech":"noun","pronunciationHint":"费格","frequencyLevel":"low","image":"fruits/fig.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"尝试无花果","dialogue":[{"speaker":"A","english":"Have you ever tried a fresh fig?","chinese":"你吃过新鲜的无花果吗？","phonetic":"/hæv jə ˈɛvər traɪd ə frɛʃ fɪɡ/","pronunciationHint":"海夫耶 艾沃 赖德 呃 弗瑞什 费格","linking":[{"text":"have you","rule":"have 弱读后与 you 连贯衔接"},{"text":"tried a","rule":"词尾 /d/ 与弱读 /ə/ 连贯衔接"}]},{"speaker":"B","english":"No, what does it taste like?","chinese":"没有，它是什么味道？","phonetic":"/noʊ wʌt dəz ɪt teɪst laɪk/","pronunciationHint":"诺，沃特 德兹 伊特 忒斯特 莱克","linking":[]}]},{"scene":"吃无花果","dialogue":[{"speaker":"A","english":"Figs are naturally very sweet.","chinese":"无花果天然就很甜。","phonetic":"/fɪɡz ɑr ˈnætʃərəli ˈvɛri swiːt/","pronunciationHint":"费格兹 阿尔 奈彻若利 维瑞 斯威特","linking":[]},{"speaker":"B","english":"I think I'll try one.","chinese":"我想尝一个。","phonetic":"/aɪ θɪŋk aɪl traɪ wʌn/","pronunciationHint":"爱 思英克 爱尔 赖 万","linking":[]}]},{"scene":"购买无花果","dialogue":[{"speaker":"A","english":"Do you sell dried figs here?","chinese":"你们这里卖无花果干吗？","phonetic":"/də jə sɛl draɪd fɪɡz hɪr/","pronunciationHint":"德耶 塞尔 德赖德 费格兹 希尔","linking":[{"text":"do you","rule":"口语中常弱读为 /də jə/"}]},{"speaker":"B","english":"Yes, they're right over there.","chinese":"有，就在那边。","phonetic":"/jɛs ðɛr raɪt ˈoʊvər ðɛr/","pronunciationHint":"耶斯，泽尔 赖特 欧沃 泽尔","linking":[]}]}]},{"word":"apricot","phonetic":"/ˈæprɪˌkɑt/","meaning":"杏子；杏","partOfSpeech":"noun","pronunciationHint":"艾普-瑞-卡特","frequencyLevel":"low","image":"fruits/apricot.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"购买杏子","dialogue":[{"speaker":"A","english":"Are these apricots fresh?","chinese":"这些杏子新鲜吗？","phonetic":"/ɑr ðiz ˈæprɪˌkɑts frɛʃ/","pronunciationHint":"阿尔 迪兹 艾普瑞卡茨 弗瑞什","linking":[]},{"speaker":"B","english":"Yes, they were picked yesterday.","chinese":"是的，它们是昨天采摘的。","phonetic":"/jɛs ðeɪ wər pɪkt ˈjɛstərdeɪ/","pronunciationHint":"耶斯，贼 沃尔 皮克特 耶斯特戴","linking":[]}]},{"scene":"品尝杏子","dialogue":[{"speaker":"A","english":"This apricot is a little tart.","chinese":"这个杏子有一点酸。","phonetic":"/ðɪs ˈæprɪˌkɑt ɪz ə ˈlɪtəl tɑrt/","pronunciationHint":"迪斯 艾普瑞卡特 伊兹 呃 利特尔 塔特","linking":[{"text":"apricot is","rule":"词尾辅音与后面的元音自然衔接"}]},{"speaker":"B","english":"Try a sweeter one.","chinese":"试试一个更甜的。","phonetic":"/traɪ ə ˈswiːtər wʌn/","pronunciationHint":"赖 呃 斯威特儿 万","linking":[{"text":"try a","rule":"词尾元音与弱读 /ə/ 自然衔接"}]}]},{"scene":"制作杏子果酱","dialogue":[{"speaker":"A","english":"Can we make apricot jam?","chinese":"我们可以做杏子果酱吗？","phonetic":"/kən wi meɪk ˈæprɪˌkɑt dʒæm/","pronunciationHint":"肯 威 梅克 艾普瑞卡特 贾姆","linking":[]},{"speaker":"B","english":"Yes, we just need some sugar.","chinese":"可以，我们只需要一些糖。","phonetic":"/jɛs wi dʒʌst niːd səm ˈʃʊɡər/","pronunciationHint":"耶斯，威 贾斯特 尼德 瑟姆 舒格儿","linking":[]}]}]},{"word":"cranberry","phonetic":"/ˈkrænˌbɛri/","meaning":"蔓越莓","partOfSpeech":"noun","pronunciationHint":"克瑞恩-贝瑞","frequencyLevel":"low","image":"fruits/cranberry.png","categories":[{"name":"水果类","level":"common"}],"conversations":[{"scene":"喝蔓越莓汁","dialogue":[{"speaker":"A","english":"Would you like some cranberry juice?","chinese":"你想喝点蔓越莓汁吗？","phonetic":"/wʊdʒə laɪk səm ˈkrænˌbɛri dʒuːs/","pronunciationHint":"乌居 莱克 瑟姆 克瑞恩贝瑞 朱斯","linking":[{"text":"would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Sure, but please add some water.","chinese":"好啊，不过请加点水。","phonetic":"/ʃʊr bət pliːz æd səm ˈwɔtər/","pronunciationHint":"舒尔，波特 普利兹 艾德 瑟姆 沃特儿","linking":[]}]},{"scene":"制作蔓越莓酱","dialogue":[{"speaker":"A","english":"Can we use cranberries for the sauce?","chinese":"我们可以用蔓越莓做酱汁吗？","phonetic":"/kən wi juːz ˈkrænˌbɛriz fər ðə sɔs/","pronunciationHint":"肯 威 优兹 克瑞恩贝瑞兹 佛 泽 索斯","linking":[]},{"speaker":"B","english":"Yes, they'll give it a nice flavor.","chinese":"可以，它们会让酱汁味道更好。","phonetic":"/jɛs ðeɪl ɡɪv ɪt ə naɪs ˈfleɪvər/","pronunciationHint":"耶斯，贼尔 吉夫 伊特 呃 奈斯 弗雷沃","linking":[{"text":"give it","rule":"词尾 /v/ 与后面的元音连贯衔接"}]}]},{"scene":"购买蔓越莓","dialogue":[{"speaker":"A","english":"Are cranberries very sour?","chinese":"蔓越莓很酸吗？","phonetic":"/ɑr ˈkrænˌbɛriz ˈvɛri ˈsaʊər/","pronunciationHint":"阿尔 克瑞恩贝瑞兹 维瑞 萨沃","linking":[]},{"speaker":"B","english":"Yes, they're often used in juice.","chinese":"是的，它们经常被用来制作果汁。","phonetic":"/jɛs ðɛr ˈɔfən juːzd ɪn dʒuːs/","pronunciationHint":"耶斯，泽尔 奥芬 优兹德 因 朱斯","linking":[]}]}]}]`),Xg=JSON.parse(`[{"word":"potato","phonetic":"/pəˈteɪtoʊ/","meaning":"土豆；马铃薯","partOfSpeech":"noun","pronunciationHint":"破-TAY-偷","frequencyLevel":"high","image":"vegetables/potato.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"在餐厅点餐","dialogue":[{"speaker":"A","english":"Would you like some potatoes?","chinese":"你想吃一些土豆吗？","phonetic":"/wʊdʒə laɪk səm pəˈteɪtoʊz/","pronunciationHint":"乌居 莱克 瑟姆 破-TAY-偷兹","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，听起来接近 /dʒ/"}]},{"speaker":"B","english":"Sure, I'd love some.","chinese":"当然，我很想吃一些。","phonetic":"/ʃʊr aɪd lʌv səm/","pronunciationHint":"舒尔，爱德 拉夫 瑟姆","linking":[]}]},{"scene":"在家做饭","dialogue":[{"speaker":"A","english":"Can you peel the potatoes?","chinese":"你能把土豆削皮吗？","phonetic":"/kən jə piːl ðə pəˈteɪtoʊz/","pronunciationHint":"肯耶 皮尔 泽 破-TAY-偷兹","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 自然衔接"}]},{"speaker":"B","english":"Sure, I'll do it now.","chinese":"当然，我现在就做。","phonetic":"/ʃʊr aɪl du ɪt naʊ/","pronunciationHint":"舒尔，艾尔 杜 伊特 闹","linking":[]}]},{"scene":"去超市购物","dialogue":[{"speaker":"A","english":"We need more potatoes.","chinese":"我们需要再买些土豆。","phonetic":"/wi niːd mɔr pəˈteɪtoʊz/","pronunciationHint":"威 尼德 莫尔 破-TAY-偷兹","linking":[]},{"speaker":"B","english":"I'll get a bag.","chinese":"我去拿一袋。","phonetic":"/aɪl ɡɛt ə bæɡ/","pronunciationHint":"艾尔 盖特呃 拜格","linking":[{"text":"get a","rule":"末尾 /t/ 与弱读的 a 自然衔接"}]}]}]},{"word":"tomato","phonetic":"/təˈmeɪtoʊ/","meaning":"西红柿；番茄","partOfSpeech":"noun","pronunciationHint":"特-MAY-偷","frequencyLevel":"high","image":"vegetables/tomato.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you cut the tomatoes?","chinese":"你能把西红柿切一下吗？","phonetic":"/kən jə kʌt ðə təˈmeɪtoʊz/","pronunciationHint":"肯耶 卡特 泽 特-MAY-偷兹","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 连贯衔接"}]},{"speaker":"B","english":"Sure, I'll cut them.","chinese":"当然，我来切。","phonetic":"/ʃʊr aɪl kʌt ðəm/","pronunciationHint":"舒尔，艾尔 卡特 泽姆","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Are these tomatoes fresh?","chinese":"这些西红柿新鲜吗？","phonetic":"/ər ðiz təˈmeɪtoʊz frɛʃ/","pronunciationHint":"儿 迪兹 特-MAY-偷兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they look great.","chinese":"是的，它们看起来很好。","phonetic":"/jɛs ðeɪ lʊk ɡreɪt/","pronunciationHint":"耶斯，贼 鲁克 格瑞特","linking":[]}]},{"scene":"做三明治","dialogue":[{"speaker":"A","english":"I'd like a tomato sandwich.","chinese":"我想要一个番茄三明治。","phonetic":"/aɪd laɪk ə təˈmeɪtoʊ ˈsænwɪtʃ/","pronunciationHint":"爱德 莱克 呃 特-MAY-偷 三明威奇","linking":[{"text":"like a","rule":"/k/ 与弱读的 a 自然衔接"}]},{"speaker":"B","english":"I'll make one for you.","chinese":"我给你做一个。","phonetic":"/aɪl meɪk wʌn fər ju/","pronunciationHint":"艾尔 梅克 万 佛儿 优","linking":[]}]}]},{"word":"carrot","phonetic":"/ˈkærət/","meaning":"胡萝卜","partOfSpeech":"noun","pronunciationHint":"开-热特","frequencyLevel":"high","image":"vegetables/carrot.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the carrots.","chinese":"请把胡萝卜洗一下。","phonetic":"/pliːz wɑʃ ðə ˈkærəts/","pronunciationHint":"普利兹 瓦什 泽 开-热茨","linking":[]},{"speaker":"B","english":"Okay, I'll do that.","chinese":"好的，我来洗。","phonetic":"/oʊˈkeɪ aɪl du ðæt/","pronunciationHint":"欧-KAY，艾尔 杜 贼特","linking":[]}]},{"scene":"给孩子准备零食","dialogue":[{"speaker":"A","english":"Do you want a carrot?","chinese":"你想吃一根胡萝卜吗？","phonetic":"/də jə wɑnt ə ˈkærət/","pronunciationHint":"德耶 旺特 呃 开-热特","linking":[{"text":"Do you","rule":"快速口语中 do you 常自然连读"}]},{"speaker":"B","english":"Yes, I like carrots.","chinese":"想，我喜欢胡萝卜。","phonetic":"/jɛs aɪ laɪk ˈkærəts/","pronunciationHint":"耶斯，爱 莱克 开-热茨","linking":[]}]},{"scene":"做蔬菜汤","dialogue":[{"speaker":"A","english":"Add some carrots to the soup.","chinese":"往汤里加一些胡萝卜。","phonetic":"/æd səm ˈkærəts tə ðə suːp/","pronunciationHint":"艾德 瑟姆 开-热茨 特 泽 苏普","linking":[]},{"speaker":"B","english":"That sounds delicious.","chinese":"听起来很好吃。","phonetic":"/ðæt saʊndz dɪˈlɪʃəs/","pronunciationHint":"贼特 骚恩兹 迪-LISH-厄斯","linking":[]}]}]},{"word":"onion","phonetic":"/ˈʌnjən/","meaning":"洋葱","partOfSpeech":"noun","pronunciationHint":"安-年","frequencyLevel":"high","image":"vegetables/onion.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"切洋葱","dialogue":[{"speaker":"A","english":"Can you chop the onion?","chinese":"你能把洋葱切碎吗？","phonetic":"/kən jə tʃɑp ði ˈʌnjən/","pronunciationHint":"肯耶 恰普 迪 安-年","linking":[{"text":"Can you","rule":"can 弱读后与 you 自然衔接"}]},{"speaker":"B","english":"Sure, but it makes me cry.","chinese":"当然，不过它会让我流眼泪。","phonetic":"/ʃʊr bət ɪt meɪks mi kraɪ/","pronunciationHint":"舒尔，巴特 伊特 梅克斯 米 克赖","linking":[]}]},{"scene":"做汉堡","dialogue":[{"speaker":"A","english":"Would you like onions on your burger?","chinese":"你的汉堡要加洋葱吗？","phonetic":"/wʊdʒə laɪk ˈʌnjənz ɑn jər ˈbɜrɡər/","pronunciationHint":"乌居 莱克 安-年兹 昂 耶儿 伯格儿","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"No onions, please.","chinese":"请不要加洋葱。","phonetic":"/noʊ ˈʌnjənz pliːz/","pronunciationHint":"诺 安-年兹 普利兹","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need two onions.","chinese":"我们需要两个洋葱。","phonetic":"/wi niːd tu ˈʌnjənz/","pronunciationHint":"威 尼德 图 安-年兹","linking":[]},{"speaker":"B","english":"I'll put them on the list.","chinese":"我把它们写进清单。","phonetic":"/aɪl pʊt ðəm ɑn ðə lɪst/","pronunciationHint":"艾尔 普特 泽姆 昂 泽 利斯特","linking":[]}]}]},{"word":"cucumber","phonetic":"/ˈkjuːkʌmbər/","meaning":"黄瓜","partOfSpeech":"noun","pronunciationHint":"Q-康-伯","frequencyLevel":"high","image":"vegetables/cucumber.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做沙拉","dialogue":[{"speaker":"A","english":"Do we have a cucumber?","chinese":"我们有黄瓜吗？","phonetic":"/də wi hæv ə ˈkjuːkʌmbər/","pronunciationHint":"德威 哈夫 呃 Q-康-伯","linking":[]},{"speaker":"B","english":"Yes, it's in the fridge.","chinese":"有，在冰箱里。","phonetic":"/jɛs ɪts ɪn ðə frɪdʒ/","pronunciationHint":"耶斯，伊茨 因 泽 弗瑞吉","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Can I have cucumber salad?","chinese":"我可以要一份黄瓜沙拉吗？","phonetic":"/kən aɪ hæv ˈkjuːkʌmbər ˈsæləd/","pronunciationHint":"肯 爱 哈夫 Q-康-伯 萨-勒德","linking":[]},{"speaker":"B","english":"Of course.","chinese":"当然可以。","phonetic":"/əv kɔrs/","pronunciationHint":"呃夫 科尔斯","linking":[]}]},{"scene":"准备午餐","dialogue":[{"speaker":"A","english":"Slice the cucumber thinly.","chinese":"把黄瓜切成薄片。","phonetic":"/slaɪs ðə ˈkjuːkʌmbər ˈθɪnli/","pronunciationHint":"斯莱斯 泽 Q-康-伯 思因-利","linking":[]},{"speaker":"B","english":"Okay, just a minute.","chinese":"好的，等一下。","phonetic":"/oʊˈkeɪ dʒʌst ə ˈmɪnɪt/","pronunciationHint":"欧-KAY，贾斯特 呃 米-尼特","linking":[{"text":"just a","rule":"词尾 /t/ 与弱读的 a 连贯衔接"}]}]}]},{"word":"cabbage","phonetic":"/ˈkæbɪdʒ/","meaning":"卷心菜；甘蓝","partOfSpeech":"noun","pronunciationHint":"开-比吉","frequencyLevel":"high","image":"vegetables/cabbage.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"We need some cabbage.","chinese":"我们需要一些卷心菜。","phonetic":"/wi niːd səm ˈkæbɪdʒ/","pronunciationHint":"威 尼德 瑟姆 开-比吉","linking":[]},{"speaker":"B","english":"I'll buy it today.","chinese":"我今天去买。","phonetic":"/aɪl baɪ ɪt təˈdeɪ/","pronunciationHint":"艾尔 拜 伊特 特-DAY","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"How long should I cook the cabbage?","chinese":"卷心菜应该炒多久？","phonetic":"/haʊ lɔŋ ʃəd aɪ kʊk ðə ˈkæbɪdʒ/","pronunciationHint":"豪 隆 许德 爱 库克 泽 开-比吉","linking":[]},{"speaker":"B","english":"Just a few minutes.","chinese":"几分钟就可以。","phonetic":"/dʒʌst ə fju ˈmɪnɪts/","pronunciationHint":"贾斯特 呃 菲尤 米-尼茨","linking":[{"text":"just a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]}]},{"scene":"讨论饮食","dialogue":[{"speaker":"A","english":"Do you eat cabbage often?","chinese":"你经常吃卷心菜吗？","phonetic":"/də jə iːt ˈkæbɪdʒ ˈɔfən/","pronunciationHint":"德耶 伊特 开-比吉 奥-芬","linking":[{"text":"Do you","rule":"快速口语中 do you 自然连读"}]},{"speaker":"B","english":"Yes, especially in soup.","chinese":"是的，尤其喜欢放在汤里。","phonetic":"/jɛs ɪˈspɛʃəli ɪn suːp/","pronunciationHint":"耶斯，伊-SPE-舍利 因 苏普","linking":[]}]}]},{"word":"lettuce","phonetic":"/ˈlɛtɪs/","meaning":"生菜；莴苣","partOfSpeech":"noun","pronunciationHint":"莱-特斯","frequencyLevel":"high","image":"vegetables/lettuce.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做沙拉","dialogue":[{"speaker":"A","english":"Please add some lettuce.","chinese":"请加一些生菜。","phonetic":"/pliːz æd səm ˈlɛtɪs/","pronunciationHint":"普利兹 艾德 瑟姆 莱-特斯","linking":[]},{"speaker":"B","english":"How much do you need?","chinese":"你需要多少？","phonetic":"/haʊ mʌtʃ də jə niːd/","pronunciationHint":"豪 马奇 德耶 尼德","linking":[{"text":"do you","rule":"快速语流中自然连读"}]}]},{"scene":"点汉堡","dialogue":[{"speaker":"A","english":"Does this burger have lettuce?","chinese":"这个汉堡里有生菜吗？","phonetic":"/dəz ðɪs ˈbɜrɡər hæv ˈlɛtɪs/","pronunciationHint":"德兹 迪斯 伯格儿 哈夫 莱-特斯","linking":[]},{"speaker":"B","english":"Yes, it does.","chinese":"有的。","phonetic":"/jɛs ɪt dʌz/","pronunciationHint":"耶斯，伊特 达兹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This lettuce looks fresh.","chinese":"这生菜看起来很新鲜。","phonetic":"/ðɪs ˈlɛtɪs lʊks frɛʃ/","pronunciationHint":"迪斯 莱-特斯 鲁克斯 弗瑞许","linking":[]},{"speaker":"B","english":"Let's get it.","chinese":"我们买下来吧。","phonetic":"/lɛts ɡɛt ɪt/","pronunciationHint":"莱茨 盖特 伊特","linking":[]}]}]},{"word":"spinach","phonetic":"/ˈspɪnɪtʃ/","meaning":"菠菜","partOfSpeech":"noun","pronunciationHint":"斯皮-尼奇","frequencyLevel":"high","image":"vegetables/spinach.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做早餐","dialogue":[{"speaker":"A","english":"Would you like some spinach?","chinese":"你想吃点菠菜吗？","phonetic":"/wʊdʒə laɪk səm ˈspɪnɪtʃ/","pronunciationHint":"乌居 莱克 瑟姆 斯皮-尼奇","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please.","chinese":"好的，请给我一些。","phonetic":"/jɛs pliːz/","pronunciationHint":"耶斯 普利兹","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Add the spinach at the end.","chinese":"最后再加入菠菜。","phonetic":"/æd ðə ˈspɪnɪtʃ æt ði ɛnd/","pronunciationHint":"艾德 泽 斯皮-尼奇 艾特 迪 恩德","linking":[]},{"speaker":"B","english":"Got it.","chinese":"明白了。","phonetic":"/ɡɑt ɪt/","pronunciationHint":"嘎特 伊特","linking":[]}]},{"scene":"谈论健康饮食","dialogue":[{"speaker":"A","english":"Spinach is good for you.","chinese":"菠菜对你有好处。","phonetic":"/ˈspɪnɪtʃ ɪz ɡʊd fər ju/","pronunciationHint":"斯皮-尼奇 伊兹 古德 佛儿 优","linking":[]},{"speaker":"B","english":"I know. I eat it every week.","chinese":"我知道，我每周都吃。","phonetic":"/aɪ noʊ aɪ iːt ɪt ˈɛvri wiːk/","pronunciationHint":"爱 诺，爱 伊特 伊特 艾弗里 威克","linking":[]}]}]},{"word":"broccoli","phonetic":"/ˈbrɑkəli/","meaning":"西兰花；绿花椰菜","partOfSpeech":"noun","pronunciationHint":"布拉-克利","frequencyLevel":"high","image":"vegetables/broccoli.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Do you like broccoli?","chinese":"你喜欢西兰花吗？","phonetic":"/də jə laɪk ˈbrɑkəli/","pronunciationHint":"德耶 莱克 布拉-克利","linking":[{"text":"Do you","rule":"快速语流中自然连读"}]},{"speaker":"B","english":"Yes, especially steamed broccoli.","chinese":"喜欢，尤其是蒸西兰花。","phonetic":"/jɛs ɪˈspɛʃəli stiːmd ˈbrɑkəli/","pronunciationHint":"耶斯，伊-SPE-舍利 斯蒂姆德 布拉-克利","linking":[]}]},{"scene":"点餐","dialogue":[{"speaker":"A","english":"Can I get broccoli instead?","chinese":"我可以换成西兰花吗？","phonetic":"/kən aɪ ɡɛt ˈbrɑkəli ɪnˈstɛd/","pronunciationHint":"肯 爱 盖特 布拉-克利 因-斯泰德","linking":[]},{"speaker":"B","english":"Of course.","chinese":"当然可以。","phonetic":"/əv kɔrs/","pronunciationHint":"呃夫 科尔斯","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"The broccoli is ready.","chinese":"西兰花做好了。","phonetic":"/ðə ˈbrɑkəli ɪz ˈrɛdi/","pronunciationHint":"泽 布拉-克利 伊兹 瑞-迪","linking":[]},{"speaker":"B","english":"It smells great.","chinese":"闻起来真香。","phonetic":"/ɪt smɛlz ɡreɪt/","pronunciationHint":"伊特 斯梅尔兹 格瑞特","linking":[]}]}]},{"word":"corn","phonetic":"/kɔrn/","meaning":"玉米","partOfSpeech":"noun","pronunciationHint":"科恩","frequencyLevel":"high","image":"vegetables/corn.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"烧烤","dialogue":[{"speaker":"A","english":"Do you want some corn?","chinese":"你想吃点玉米吗？","phonetic":"/də jə wɑnt səm kɔrn/","pronunciationHint":"德耶 旺特 瑟姆 科恩","linking":[{"text":"Do you","rule":"快速口语中自然连读"}]},{"speaker":"B","english":"Yes, I love corn.","chinese":"想，我很喜欢玉米。","phonetic":"/jɛs aɪ lʌv kɔrn/","pronunciationHint":"耶斯，爱 拉夫 科恩","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Put the corn in the soup.","chinese":"把玉米放进汤里。","phonetic":"/pʊt ðə kɔrn ɪn ðə suːp/","pronunciationHint":"普特 泽 科恩 因 泽 苏普","linking":[]},{"speaker":"B","english":"Okay, I'm doing it.","chinese":"好的，我正在放。","phonetic":"/oʊˈkeɪ aɪm ˈduɪŋ ɪt/","pronunciationHint":"欧-KAY，艾姆 杜-英 伊特","linking":[]}]},{"scene":"买玉米","dialogue":[{"speaker":"A","english":"How much is this corn?","chinese":"这个玉米多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðɪs kɔrn/","pronunciationHint":"豪 马奇 伊兹 迪斯 科恩","linking":[]},{"speaker":"B","english":"It's two dollars.","chinese":"两美元。","phonetic":"/ɪts tu ˈdɑlərz/","pronunciationHint":"伊茨 图 达-勒兹","linking":[]}]}]},{"word":"mushroom","phonetic":"/ˈmʌʃruːm/","meaning":"蘑菇；菌菇","partOfSpeech":"noun","pronunciationHint":"马什-鲁姆","frequencyLevel":"high","image":"vegetables/mushroom.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"点披萨","dialogue":[{"speaker":"A","english":"Can I add mushrooms to my pizza?","chinese":"我的披萨可以加蘑菇吗？","phonetic":"/kən aɪ æd ˈmʌʃruːmz tə maɪ ˈpiːtsə/","pronunciationHint":"肯 爱 艾德 马什-鲁姆兹 特 麦 披-策","linking":[]},{"speaker":"B","english":"Sure, no problem.","chinese":"当然，没问题。","phonetic":"/ʃʊr noʊ ˈprɑbləm/","pronunciationHint":"舒尔，诺 普拉-布勒姆","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Wash the mushrooms first.","chinese":"先把蘑菇洗干净。","phonetic":"/wɑʃ ðə ˈmʌʃruːmz fɜrst/","pronunciationHint":"瓦什 泽 马什-鲁姆兹 弗尔斯特","linking":[]},{"speaker":"B","english":"Then I'll slice them.","chinese":"然后我来切片。","phonetic":"/ðɛn aɪl slaɪs ðəm/","pronunciationHint":"泽恩，艾尔 斯莱斯 泽姆","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Are the mushrooms fresh?","chinese":"这些蘑菇新鲜吗？","phonetic":"/ər ðə ˈmʌʃruːmz frɛʃ/","pronunciationHint":"儿 泽 马什-鲁姆兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they're fresh today.","chinese":"是的，今天很新鲜。","phonetic":"/jɛs ðer frɛʃ təˈdeɪ/","pronunciationHint":"耶斯，泽儿 弗瑞许 特-DAY","linking":[]}]}]},{"word":"garlic","phonetic":"/ˈɡɑrlɪk/","meaning":"大蒜；蒜","partOfSpeech":"noun","pronunciationHint":"嘎儿-利克","frequencyLevel":"high","image":"vegetables/garlic.png","categories":[{"name":"蔬菜类","level":"common"}],"conversations":[{"scene":"做饭调味","dialogue":[{"speaker":"A","english":"Add some garlic to the pan.","chinese":"往锅里加一些大蒜。","phonetic":"/æd səm ˈɡɑrlɪk tə ðə pæn/","pronunciationHint":"艾德 瑟姆 嘎儿-利克 特 泽 潘","linking":[]},{"speaker":"B","english":"How much should I add?","chinese":"我应该加多少？","phonetic":"/haʊ mʌtʃ ʃəd aɪ æd/","pronunciationHint":"豪 马奇 许德 爱 艾德","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need a head of garlic.","chinese":"我们需要一整头大蒜。","phonetic":"/wi niːd ə hɛd əv ˈɡɑrlɪk/","pronunciationHint":"威 尼德 呃 黑德 呃夫 嘎儿-利克","linking":[]},{"speaker":"B","english":"I'll get one.","chinese":"我去拿一头。","phonetic":"/aɪl ɡɛt wʌn/","pronunciationHint":"艾尔 盖特 万","linking":[]}]},{"scene":"讨论口味","dialogue":[{"speaker":"A","english":"This sauce has too much garlic.","chinese":"这个酱里的大蒜放太多了。","phonetic":"/ðɪs sɔs hæz tu mʌtʃ ˈɡɑrlɪk/","pronunciationHint":"迪斯 索斯 哈兹 图 马奇 嘎儿-利克","linking":[]},{"speaker":"B","english":"I think it's just right.","chinese":"我觉得刚刚好。","phonetic":"/aɪ θɪŋk ɪts dʒʌst raɪt/","pronunciationHint":"爱 思因克 伊茨 贾斯特 莱特","linking":[]}]}]},{"word":"pumpkin","phonetic":"/ˈpʌmpkɪn/","meaning":"南瓜","partOfSpeech":"noun","pronunciationHint":"庞普-肯","frequencyLevel":"medium","image":"vegetables/pumpkin.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备秋季晚餐","dialogue":[{"speaker":"A","english":"Let's make pumpkin soup.","chinese":"我们来做南瓜汤吧。","phonetic":"/lɛts meɪk ˈpʌmpkɪn suːp/","pronunciationHint":"莱茨 梅克 庞普-肯 苏普","linking":[]},{"speaker":"B","english":"That sounds wonderful.","chinese":"听起来很棒。","phonetic":"/ðæt saʊndz ˈwʌndərfəl/","pronunciationHint":"贼特 骚恩兹 万-德儿-佛","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"We need a small pumpkin.","chinese":"我们需要一个小南瓜。","phonetic":"/wi niːd ə smɔl ˈpʌmpkɪn/","pronunciationHint":"威 尼德 呃 斯莫尔 庞普-肯","linking":[]},{"speaker":"B","english":"I'll look for one.","chinese":"我去找一个。","phonetic":"/aɪl lʊk fər wʌn/","pronunciationHint":"艾尔 鲁克 佛儿 万","linking":[]}]},{"scene":"万圣节装饰","dialogue":[{"speaker":"A","english":"Can we carve this pumpkin?","chinese":"我们可以把这个南瓜雕刻一下吗？","phonetic":"/kən wi kɑrv ðɪs ˈpʌmpkɪn/","pronunciationHint":"肯 威 卡尔夫 迪斯 庞普-肯","linking":[]},{"speaker":"B","english":"Yes, let's make a face.","chinese":"可以，我们刻一张脸吧。","phonetic":"/jɛs lɛts meɪk ə feɪs/","pronunciationHint":"耶斯，莱茨 梅克 呃 费斯","linking":[]}]}]},{"word":"cauliflower","phonetic":"/ˈkɑlɪˌflaʊər/","meaning":"花椰菜；菜花","partOfSpeech":"noun","pronunciationHint":"卡-利-弗劳-儿","frequencyLevel":"medium","image":"vegetables/cauliflower.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"How should we cook the cauliflower?","chinese":"我们应该怎么做花椰菜？","phonetic":"/haʊ ʃəd wi kʊk ðə ˈkɑlɪˌflaʊər/","pronunciationHint":"豪 许德 威 库克 泽 卡-利-弗劳-儿","linking":[]},{"speaker":"B","english":"Let's roast it.","chinese":"我们烤着吃吧。","phonetic":"/lɛts roʊst ɪt/","pronunciationHint":"莱茨 柔斯特 伊特","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Is the cauliflower on sale?","chinese":"花椰菜在打折吗？","phonetic":"/ɪz ðə ˈkɑlɪˌflaʊər ɑn seɪl/","pronunciationHint":"伊兹 泽 卡-利-弗劳-儿 昂 塞尔","linking":[]},{"speaker":"B","english":"Yes, it's cheaper today.","chinese":"是的，今天便宜一些。","phonetic":"/jɛs ɪts ˈtʃiːpər təˈdeɪ/","pronunciationHint":"耶斯，伊茨 奇-珀儿 特-DAY","linking":[]}]},{"scene":"健康饮食","dialogue":[{"speaker":"A","english":"Cauliflower is low in calories.","chinese":"花椰菜的热量很低。","phonetic":"/ˈkɑlɪˌflaʊər ɪz loʊ ɪn ˈkæləriz/","pronunciationHint":"卡-利-弗劳-儿 伊兹 楼 因 卡-勒-瑞兹","linking":[]},{"speaker":"B","english":"That's good to know.","chinese":"知道这一点真好。","phonetic":"/ðæts ɡʊd tə noʊ/","pronunciationHint":"贼茨 古德 特 诺","linking":[]}]}]},{"word":"eggplant","phonetic":"/ˈɛɡˌplænt/","meaning":"茄子","partOfSpeech":"noun","pronunciationHint":"艾格-普兰特","frequencyLevel":"medium","image":"vegetables/eggplant.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"做晚餐","dialogue":[{"speaker":"A","english":"Do you want grilled eggplant?","chinese":"你想吃烤茄子吗？","phonetic":"/də jə wɑnt ɡrɪld ˈɛɡˌplænt/","pronunciationHint":"德耶 旺特 格瑞尔德 艾格-普兰特","linking":[{"text":"Do you","rule":"快速口语中自然连读"}]},{"speaker":"B","english":"Yes, that sounds good.","chinese":"想，听起来不错。","phonetic":"/jɛs ðæt saʊndz ɡʊd/","pronunciationHint":"耶斯，贼特 骚恩兹 古德","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"We need two eggplants.","chinese":"我们需要两个茄子。","phonetic":"/wi niːd tu ˈɛɡˌplænts/","pronunciationHint":"威 尼德 图 艾格-普兰茨","linking":[]},{"speaker":"B","english":"I'll put them in the cart.","chinese":"我把它们放进购物车。","phonetic":"/aɪl pʊt ðəm ɪn ðə kɑrt/","pronunciationHint":"艾尔 普特 泽姆 因 泽 卡尔特","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Is the eggplant dish spicy?","chinese":"这道茄子菜辣吗？","phonetic":"/ɪz ði ˈɛɡˌplænt dɪʃ ˈspaɪsi/","pronunciationHint":"伊兹 迪 艾格-普兰特 迪什 斯派-西","linking":[]},{"speaker":"B","english":"No, it's mild.","chinese":"不辣，味道比较温和。","phonetic":"/noʊ ɪts maɪld/","pronunciationHint":"诺，伊茨 麦尔德","linking":[]}]}]},{"word":"bell pepper","phonetic":"/ˈbɛl ˌpɛpər/","meaning":"甜椒；灯笼椒","partOfSpeech":"noun","pronunciationHint":"贝尔-佩-珀儿","frequencyLevel":"medium","image":"vegetables/bell pepper.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you slice the bell pepper?","chinese":"你能把甜椒切片吗？","phonetic":"/kən jə slaɪs ðə ˈbɛl ˌpɛpər/","pronunciationHint":"肯耶 斯莱斯 泽 贝尔-佩-珀儿","linking":[{"text":"Can you","rule":"can 弱读为 /kən/，与 you 自然衔接"}]},{"speaker":"B","english":"Sure, which color?","chinese":"当然，要哪种颜色？","phonetic":"/ʃʊr wɪtʃ ˈkʌlər/","pronunciationHint":"舒尔，威奇 卡-勒儿","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Let's get a red bell pepper.","chinese":"我们买一个红甜椒吧。","phonetic":"/lɛts ɡɛt ə rɛd ˈbɛl ˌpɛpər/","pronunciationHint":"莱茨 盖特呃 瑞德 贝尔-佩-珀儿","linking":[{"text":"get a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]},{"speaker":"B","english":"And a green one, too.","chinese":"再买一个绿色的。","phonetic":"/ænd ə ɡriːn wʌn tu/","pronunciationHint":"安德 呃 格林 万 图","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"The bell pepper adds color to the dish.","chinese":"甜椒能让这道菜颜色更丰富。","phonetic":"/ðə ˈbɛl ˌpɛpər ædz ˈkʌlər tə ðə dɪʃ/","pronunciationHint":"泽 贝尔-佩-珀儿 艾兹 卡-勒儿 特 泽 迪什","linking":[]},{"speaker":"B","english":"It also tastes sweet.","chinese":"而且吃起来很甜。","phonetic":"/ɪt ˈɔlsoʊ teɪsts swiːt/","pronunciationHint":"伊特 奥尔-搜 泰斯茨 斯威特","linking":[]}]}]},{"word":"sweet potato","phonetic":"/ˌswiːt pəˈteɪtoʊ/","meaning":"红薯；甘薯","partOfSpeech":"noun","pronunciationHint":"斯威特 破-TAY-偷","frequencyLevel":"medium","image":"vegetables/sweet potato.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备早餐","dialogue":[{"speaker":"A","english":"Would you like a baked sweet potato?","chinese":"你想吃一个烤红薯吗？","phonetic":"/wʊdʒə laɪk ə beɪkt ˌswiːt pəˈteɪtoʊ/","pronunciationHint":"乌居 莱克 呃 贝克特 斯威特 破-TAY-偷","linking":[{"text":"Would you","rule":"/d/ 与 /j/ 融合，接近 /dʒ/"}]},{"speaker":"B","english":"Yes, please.","chinese":"好的，请给我一个。","phonetic":"/jɛs pliːz/","pronunciationHint":"耶斯 普利兹","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"Are sweet potatoes on sale?","chinese":"红薯在打折吗？","phonetic":"/ər ˌswiːt pəˈteɪtoʊz ɑn seɪl/","pronunciationHint":"儿 斯威特 破-TAY-偷兹 昂 塞尔","linking":[]},{"speaker":"B","english":"Yes, they're on sale today.","chinese":"是的，今天打折。","phonetic":"/jɛs ðer ɑn seɪl təˈdeɪ/","pronunciationHint":"耶斯，泽儿 昂 塞尔 特-DAY","linking":[]}]},{"scene":"讨论做法","dialogue":[{"speaker":"A","english":"Can we make sweet potato fries?","chinese":"我们可以做红薯薯条吗？","phonetic":"/kən wi meɪk ˌswiːt pəˈteɪtoʊ fraɪz/","pronunciationHint":"肯 威 梅克 斯威特 破-TAY-偷 弗赖兹","linking":[]},{"speaker":"B","english":"Great idea!","chinese":"好主意！","phonetic":"/ɡreɪt aɪˈdiːə/","pronunciationHint":"格瑞特 爱-DI-呃","linking":[]}]}]},{"word":"green bean","phonetic":"/ˈɡriːn ˌbiːn/","meaning":"四季豆；青豆角","partOfSpeech":"noun","pronunciationHint":"格林-宾","frequencyLevel":"medium","image":"vegetables/green bean.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the green beans.","chinese":"请把四季豆洗一下。","phonetic":"/pliːz wɑʃ ðə ˈɡriːn ˌbiːnz/","pronunciationHint":"普利兹 瓦什 泽 格林-宾兹","linking":[]},{"speaker":"B","english":"Okay, I'll wash them.","chinese":"好的，我来洗。","phonetic":"/oʊˈkeɪ aɪl wɑʃ ðəm/","pronunciationHint":"欧-KAY，艾尔 瓦什 泽姆","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Are the green beans cooked?","chinese":"四季豆煮熟了吗？","phonetic":"/ər ðə ˈɡriːn ˌbiːnz kʊkt/","pronunciationHint":"儿 泽 格林-宾兹 库克特","linking":[]},{"speaker":"B","english":"Almost. Give them one more minute.","chinese":"快好了，再煮一分钟。","phonetic":"/ˈɔlmoʊst ɡɪv ðəm wʌn mɔr ˈmɪnɪt/","pronunciationHint":"奥尔-莫斯特 给夫 泽姆 万 莫尔 米-尼特","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Can I have green beans instead of fries?","chinese":"我可以用四季豆代替薯条吗？","phonetic":"/kən aɪ hæv ˈɡriːn ˌbiːnz ɪnˈstɛd əv fraɪz/","pronunciationHint":"肯 爱 哈夫 格林-宾兹 因-斯泰德 呃夫 弗赖兹","linking":[]},{"speaker":"B","english":"Absolutely.","chinese":"当然可以。","phonetic":"/ˌæbsəˈluːtli/","pronunciationHint":"艾布-瑟-卢特-利","linking":[]}]}]},{"word":"pea","phonetic":"/piː/","meaning":"豌豆","partOfSpeech":"noun","pronunciationHint":"皮","frequencyLevel":"medium","image":"vegetables/pea.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"做汤","dialogue":[{"speaker":"A","english":"Can you add some peas?","chinese":"你能加一些豌豆吗？","phonetic":"/kən jə æd səm piːz/","pronunciationHint":"肯耶 艾德 瑟姆 皮兹","linking":[{"text":"Can you","rule":"can 弱读后与 you 自然衔接"}]},{"speaker":"B","english":"Sure, how many?","chinese":"当然，要加多少？","phonetic":"/ʃʊr haʊ ˈmɛni/","pronunciationHint":"舒尔，豪 梅-尼","linking":[]}]},{"scene":"吃晚餐","dialogue":[{"speaker":"A","english":"Do you want peas with your rice?","chinese":"你想在米饭里加豌豆吗？","phonetic":"/də jə wɑnt piːz wɪð jər raɪs/","pronunciationHint":"德耶 旺特 皮兹 威兹 耶儿 莱斯","linking":[]},{"speaker":"B","english":"Yes, that would be nice.","chinese":"想，那样不错。","phonetic":"/jɛs ðæt wʊd bi naɪs/","pronunciationHint":"耶斯，贼特 乌德 比 奈斯","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Let's buy a bag of peas.","chinese":"我们买一袋豌豆吧。","phonetic":"/lɛts baɪ ə bæɡ əv piːz/","pronunciationHint":"莱茨 拜 呃 拜格 呃夫 皮兹","linking":[]},{"speaker":"B","english":"Good idea.","chinese":"好主意。","phonetic":"/ɡʊd aɪˈdiːə/","pronunciationHint":"古德 爱-DI-呃","linking":[]}]}]},{"word":"celery","phonetic":"/ˈsɛləri/","meaning":"芹菜","partOfSpeech":"noun","pronunciationHint":"塞-勒-瑞","frequencyLevel":"medium","image":"vegetables/celery.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备蔬菜汁","dialogue":[{"speaker":"A","english":"Do we have any celery?","chinese":"我们还有芹菜吗？","phonetic":"/də wi hæv ˈɛni ˈsɛləri/","pronunciationHint":"德威 哈夫 艾-尼 塞-勒-瑞","linking":[]},{"speaker":"B","english":"Yes, it's in the fridge.","chinese":"有，在冰箱里。","phonetic":"/jɛs ɪts ɪn ðə frɪdʒ/","pronunciationHint":"耶斯，伊茨 因 泽 弗瑞吉","linking":[]}]},{"scene":"做汤","dialogue":[{"speaker":"A","english":"Chop the celery into small pieces.","chinese":"把芹菜切成小段。","phonetic":"/tʃɑp ðə ˈsɛləri ˈɪntu smɔl ˈpiːsɪz/","pronunciationHint":"恰普 泽 塞-勒-瑞 因图 斯莫尔 皮-西兹","linking":[]},{"speaker":"B","english":"Okay, I'll chop it now.","chinese":"好的，我现在就切。","phonetic":"/oʊˈkeɪ aɪl tʃɑp ɪt naʊ/","pronunciationHint":"欧-KAY，艾尔 恰普 伊特 闹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This celery looks fresh.","chinese":"这芹菜看起来很新鲜。","phonetic":"/ðɪs ˈsɛləri lʊks frɛʃ/","pronunciationHint":"迪斯 塞-勒-瑞 鲁克斯 弗瑞许","linking":[]},{"speaker":"B","english":"Let's get a bunch.","chinese":"我们买一把吧。","phonetic":"/lɛts ɡɛt ə bʌntʃ/","pronunciationHint":"莱茨 盖特呃 班奇","linking":[{"text":"get a","rule":"词尾 /t/ 与弱读的 a 自然衔接"}]}]}]},{"word":"radish","phonetic":"/ˈrædɪʃ/","meaning":"萝卜；小红萝卜","partOfSpeech":"noun","pronunciationHint":"瑞-迪什","frequencyLevel":"medium","image":"vegetables/radish.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备沙拉","dialogue":[{"speaker":"A","english":"Can you slice the radishes?","chinese":"你能把小萝卜切片吗？","phonetic":"/kən jə slaɪs ðə ˈrædɪʃɪz/","pronunciationHint":"肯耶 斯莱斯 泽 瑞-迪-希兹","linking":[]},{"speaker":"B","english":"Sure, I'll do it.","chinese":"当然，我来切。","phonetic":"/ʃʊr aɪl du ɪt/","pronunciationHint":"舒尔，艾尔 杜 伊特","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Are these radishes fresh?","chinese":"这些小萝卜新鲜吗？","phonetic":"/ər ðiz ˈrædɪʃɪz frɛʃ/","pronunciationHint":"儿 迪兹 瑞-迪-希兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they were picked today.","chinese":"是的，它们是今天采摘的。","phonetic":"/jɛs ðeɪ wər pɪkt təˈdeɪ/","pronunciationHint":"耶斯，贼 沃儿 皮克特 特-DAY","linking":[]}]},{"scene":"做三明治","dialogue":[{"speaker":"A","english":"Add a few radishes to the sandwich.","chinese":"在三明治里加几片小萝卜。","phonetic":"/æd ə fju ˈrædɪʃɪz tə ðə ˈsænwɪtʃ/","pronunciationHint":"艾德 呃 菲尤 瑞-迪-希兹 特 泽 三明威奇","linking":[]},{"speaker":"B","english":"That sounds interesting.","chinese":"听起来挺特别的。","phonetic":"/ðæt saʊndz ˈɪntrəstɪŋ/","pronunciationHint":"贼特 骚恩兹 因-特瑞斯-听","linking":[]}]}]},{"word":"zucchini","phonetic":"/zuˈkiːni/","meaning":"西葫芦","partOfSpeech":"noun","pronunciationHint":"祖-KI-尼","frequencyLevel":"medium","image":"vegetables/zucchini.png","categories":[{"name":"蔬菜类","level":"uncommon"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Let's cook some zucchini.","chinese":"我们做点西葫芦吧。","phonetic":"/lɛts kʊk səm zuˈkiːni/","pronunciationHint":"莱茨 库克 瑟姆 祖-KI-尼","linking":[]},{"speaker":"B","english":"Should I cut it into slices?","chinese":"我应该把它切成片吗？","phonetic":"/ʃəd aɪ kʌt ɪt ˈɪntu ˈslaɪsɪz/","pronunciationHint":"许德 爱 卡特 伊特 因图 斯莱-西兹","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"How much is the zucchini?","chinese":"西葫芦多少钱？","phonetic":"/haʊ mʌtʃ ɪz ðə zuˈkiːni/","pronunciationHint":"豪 马奇 伊兹 泽 祖-KI-尼","linking":[]},{"speaker":"B","english":"It's three dollars a pound.","chinese":"每磅三美元。","phonetic":"/ɪts θri ˈdɑlərz ə paʊnd/","pronunciationHint":"伊茨 思瑞 达-勒兹 呃 庞德","linking":[]}]},{"scene":"做烤蔬菜","dialogue":[{"speaker":"A","english":"The zucchini is ready to roast.","chinese":"西葫芦可以拿去烤了。","phonetic":"/ðə zuˈkiːni ɪz ˈrɛdi tə roʊst/","pronunciationHint":"泽 祖-KI-尼 伊兹 瑞-迪 特 柔斯特","linking":[]},{"speaker":"B","english":"Put it in the oven.","chinese":"把它放进烤箱。","phonetic":"/pʊt ɪt ɪn ði ˈʌvən/","pronunciationHint":"普特 伊特 因 迪 阿-文","linking":[]}]}]},{"word":"ginger","phonetic":"/ˈdʒɪndʒər/","meaning":"生姜；姜","partOfSpeech":"noun","pronunciationHint":"金-杰儿","frequencyLevel":"low","image":"vegetables/ginger.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"煮姜茶","dialogue":[{"speaker":"A","english":"Do we have fresh ginger?","chinese":"我们有新鲜生姜吗？","phonetic":"/də wi hæv frɛʃ ˈdʒɪndʒər/","pronunciationHint":"德威 哈夫 弗瑞许 金-杰儿","linking":[]},{"speaker":"B","english":"Yes, it's on the counter.","chinese":"有，在厨房台面上。","phonetic":"/jɛs ɪts ɑn ðə ˈkaʊntər/","pronunciationHint":"耶斯，伊茨 昂 泽 康-特儿","linking":[]}]},{"scene":"做饭调味","dialogue":[{"speaker":"A","english":"Add a little ginger to the soup.","chinese":"往汤里加一点生姜。","phonetic":"/æd ə ˈlɪtəl ˈdʒɪndʒər tə ðə suːp/","pronunciationHint":"艾德 呃 利-特尔 金-杰儿 特 泽 苏普","linking":[]},{"speaker":"B","english":"It will add a nice flavor.","chinese":"这样会增加不错的风味。","phonetic":"/ɪt wɪl æd ə naɪs ˈfleɪvər/","pronunciationHint":"伊特 威尔 艾德 呃 奈斯 弗雷-沃儿","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"We need a piece of ginger.","chinese":"我们需要一块生姜。","phonetic":"/wi niːd ə piːs əv ˈdʒɪndʒər/","pronunciationHint":"威 尼德 呃 皮斯 呃夫 金-杰儿","linking":[]},{"speaker":"B","english":"I'll pick one out.","chinese":"我挑一块。","phonetic":"/aɪl pɪk wʌn aʊt/","pronunciationHint":"艾尔 皮克 万 奥特","linking":[]}]}]},{"word":"leek","phonetic":"/liːk/","meaning":"韭葱；大葱类蔬菜","partOfSpeech":"noun","pronunciationHint":"利克","frequencyLevel":"low","image":"vegetables/leek.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"做蔬菜汤","dialogue":[{"speaker":"A","english":"Have you ever cooked with leeks?","chinese":"你做饭用过韭葱吗？","phonetic":"/hæv jə ˈɛvər kʊkt wɪð liːks/","pronunciationHint":"哈夫耶 艾-沃儿 库克特 威兹 利克斯","linking":[]},{"speaker":"B","english":"Yes, they're great in soup.","chinese":"用过，放在汤里很好吃。","phonetic":"/jɛs ðer ɡreɪt ɪn suːp/","pronunciationHint":"耶斯，泽儿 格瑞特 因 苏普","linking":[]}]},{"scene":"超市买菜","dialogue":[{"speaker":"A","english":"Where can I find leeks?","chinese":"我在哪里能找到韭葱？","phonetic":"/wɛr kən aɪ faɪnd liːks/","pronunciationHint":"威尔 肯 爱 发现 利克斯","linking":[]},{"speaker":"B","english":"They're next to the onions.","chinese":"它们在洋葱旁边。","phonetic":"/ðer nɛkst tə ði ˈʌnjənz/","pronunciationHint":"泽儿 内克斯特 特 迪 安-年兹","linking":[]}]},{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Please wash the leeks carefully.","chinese":"请仔细清洗韭葱。","phonetic":"/pliːz wɑʃ ðə liːks ˈkɛrfəli/","pronunciationHint":"普利兹 瓦什 泽 利克斯 凯尔-佛-利","linking":[]},{"speaker":"B","english":"There's dirt between the layers.","chinese":"叶层之间有泥土。","phonetic":"/ðerz dɜrt bɪˈtwiːn ðə ˈleɪərz/","pronunciationHint":"泽尔兹 德尔特 比-TWEEN 泽 雷-儿兹","linking":[]}]}]},{"word":"asparagus","phonetic":"/əˈspærəɡəs/","meaning":"芦笋","partOfSpeech":"noun","pronunciationHint":"呃-斯佩-瑞-格斯","frequencyLevel":"low","image":"vegetables/asparagus.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Let's roast some asparagus.","chinese":"我们烤一些芦笋吧。","phonetic":"/lɛts roʊst səm əˈspærəɡəs/","pronunciationHint":"莱茨 柔斯特 瑟姆 呃-斯佩-瑞-格斯","linking":[]},{"speaker":"B","english":"How long should it cook?","chinese":"应该烤多久？","phonetic":"/haʊ lɔŋ ʃəd ɪt kʊk/","pronunciationHint":"豪 隆 许德 伊特 库克","linking":[]}]},{"scene":"餐厅点餐","dialogue":[{"speaker":"A","english":"Does this dish come with asparagus?","chinese":"这道菜配芦笋吗？","phonetic":"/dəz ðɪs dɪʃ kʌm wɪð əˈspærəɡəs/","pronunciationHint":"德兹 迪斯 迪什 卡姆 威兹 呃-斯佩-瑞-格斯","linking":[]},{"speaker":"B","english":"Yes, it comes with a side of asparagus.","chinese":"是的，会配一份芦笋。","phonetic":"/jɛs ɪt kʌmz wɪð ə saɪd əv əˈspærəɡəs/","pronunciationHint":"耶斯，伊特 卡姆兹 威兹 呃 赛德 呃夫 呃-斯佩-瑞-格斯","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"This asparagus looks good.","chinese":"这芦笋看起来不错。","phonetic":"/ðɪs əˈspærəɡəs lʊks ɡʊd/","pronunciationHint":"迪斯 呃-斯佩-瑞-格斯 鲁克斯 古德","linking":[]},{"speaker":"B","english":"Let's buy a bunch.","chinese":"我们买一把吧。","phonetic":"/lɛts baɪ ə bʌntʃ/","pronunciationHint":"莱茨 拜 呃 班奇","linking":[]}]}]},{"word":"yam","phonetic":"/jæm/","meaning":"山药；薯蓣","partOfSpeech":"noun","pronunciationHint":"耶姆","frequencyLevel":"low","image":"vegetables/yam.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Have you tried yam soup?","chinese":"你喝过山药汤吗？","phonetic":"/hæv jə traɪd jæm suːp/","pronunciationHint":"哈夫耶 特赖德 耶姆 苏普","linking":[]},{"speaker":"B","english":"Yes, it's very comforting.","chinese":"喝过，感觉很暖胃。","phonetic":"/jɛs ɪts ˈvɛri ˈkʌmfərtɪŋ/","pronunciationHint":"耶斯，伊茨 维-瑞 康-佛儿-听","linking":[]}]},{"scene":"买菜","dialogue":[{"speaker":"A","english":"Are these yams fresh?","chinese":"这些山药新鲜吗？","phonetic":"/ər ðiz jæmz frɛʃ/","pronunciationHint":"儿 迪兹 耶姆兹 弗瑞许","linking":[]},{"speaker":"B","english":"Yes, they came in this morning.","chinese":"是的，今天早上刚到。","phonetic":"/jɛs ðeɪ keɪm ɪn ðɪs ˈmɔrnɪŋ/","pronunciationHint":"耶斯，贼 凯姆 因 迪斯 莫尔-宁","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"Peel the yam before cooking.","chinese":"烹饪前先把山药削皮。","phonetic":"/piːl ðə jæm bɪˈfɔr ˈkʊkɪŋ/","pronunciationHint":"皮尔 泽 耶姆 比-FOR 库-肯","linking":[]},{"speaker":"B","english":"Okay, I'll peel it now.","chinese":"好的，我现在就削皮。","phonetic":"/oʊˈkeɪ aɪl piːl ɪt naʊ/","pronunciationHint":"欧-KAY，艾尔 皮尔 伊特 闹","linking":[]}]}]},{"word":"bitter melon","phonetic":"/ˌbɪtər ˈmɛlən/","meaning":"苦瓜","partOfSpeech":"noun","pronunciationHint":"比-特儿 梅-伦","frequencyLevel":"low","image":"vegetables/bitter melon.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Do you like bitter melon?","chinese":"你喜欢苦瓜吗？","phonetic":"/də jə laɪk ˌbɪtər ˈmɛlən/","pronunciationHint":"德耶 莱克 比-特儿 梅-伦","linking":[]},{"speaker":"B","english":"It's a little bitter for me.","chinese":"对我来说有点苦。","phonetic":"/ɪts ə ˈlɪtəl ˈbɪtər fər mi/","pronunciationHint":"伊茨 呃 利-特尔 比-特儿 佛儿 米","linking":[]}]},{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Should we remove the seeds?","chinese":"我们要把籽去掉吗？","phonetic":"/ʃəd wi rɪˈmuːv ðə siːdz/","pronunciationHint":"许德 威 瑞-MOOV 泽 西兹","linking":[]},{"speaker":"B","english":"Yes, cut it in half first.","chinese":"要，先把它切成两半。","phonetic":"/jɛs kʌt ɪt ɪn hæf fɜrst/","pronunciationHint":"耶斯，卡特 伊特 因 哈夫 弗尔斯特","linking":[]}]},{"scene":"介绍家常菜","dialogue":[{"speaker":"A","english":"My family cooks bitter melon with eggs.","chinese":"我家会用苦瓜炒鸡蛋。","phonetic":"/maɪ ˈfæməli kʊks ˌbɪtər ˈmɛlən wɪð ɛɡz/","pronunciationHint":"麦 法-么-利 库克斯 比-特儿 梅-伦 威兹 艾格兹","linking":[]},{"speaker":"B","english":"I'd like to try that.","chinese":"我想尝尝那道菜。","phonetic":"/aɪd laɪk tə traɪ ðæt/","pronunciationHint":"爱德 莱克 特 特赖 贼特","linking":[]}]}]},{"word":"okra","phonetic":"/ˈoʊkrə/","meaning":"秋葵","partOfSpeech":"noun","pronunciationHint":"欧-克若","frequencyLevel":"low","image":"vegetables/okra.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备晚餐","dialogue":[{"speaker":"A","english":"Have you ever tried okra?","chinese":"你吃过秋葵吗？","phonetic":"/hæv jə ˈɛvər traɪd ˈoʊkrə/","pronunciationHint":"哈夫耶 艾-沃儿 特赖德 欧-克若","linking":[]},{"speaker":"B","english":"Yes, I like it grilled.","chinese":"吃过，我喜欢烤着吃。","phonetic":"/jɛs aɪ laɪk ɪt ɡrɪld/","pronunciationHint":"耶斯，爱 莱克 伊特 格瑞尔德","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Where is the okra?","chinese":"秋葵在哪里？","phonetic":"/wɛr ɪz ði ˈoʊkrə/","pronunciationHint":"威尔 伊兹 迪 欧-克若","linking":[]},{"speaker":"B","english":"It's in the vegetable section.","chinese":"在蔬菜区。","phonetic":"/ɪts ɪn ðə ˈvɛdʒtəbəl ˈsɛkʃən/","pronunciationHint":"伊茨 因 泽 VEJ-特-伯尔 塞克-申","linking":[]}]},{"scene":"做饭","dialogue":[{"speaker":"A","english":"How should I cook the okra?","chinese":"我应该怎么做秋葵？","phonetic":"/haʊ ʃəd aɪ kʊk ði ˈoʊkrə/","pronunciationHint":"豪 许德 爱 库克 迪 欧-克若","linking":[]},{"speaker":"B","english":"You can steam it or fry it.","chinese":"你可以蒸，也可以炒。","phonetic":"/ju kən stiːm ɪt ɔr fraɪ ɪt/","pronunciationHint":"优 肯 斯蒂姆 伊特 奥儿 弗赖 伊特","linking":[]}]}]},{"word":"lotus root","phonetic":"/ˈloʊtəs ˌruːt/","meaning":"莲藕","partOfSpeech":"noun","pronunciationHint":"楼-特斯 鲁特","frequencyLevel":"low","image":"vegetables/lotus root.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"准备汤品","dialogue":[{"speaker":"A","english":"Let's add lotus root to the soup.","chinese":"我们在汤里加些莲藕吧。","phonetic":"/lɛts æd ˈloʊtəs ˌruːt tə ðə suːp/","pronunciationHint":"莱茨 艾德 楼-特斯 鲁特 特 泽 苏普","linking":[]},{"speaker":"B","english":"Good idea. It adds a nice crunch.","chinese":"好主意，吃起来很爽脆。","phonetic":"/ɡʊd aɪˈdiːə ɪt ædz ə naɪs krʌntʃ/","pronunciationHint":"古德 爱-DI-呃，伊特 艾兹 呃 奈斯 克朗奇","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Do you know where to find lotus root?","chinese":"你知道在哪里能找到莲藕吗？","phonetic":"/də jə noʊ wɛr tə faɪnd ˈloʊtəs ˌruːt/","pronunciationHint":"德耶 诺 威尔 特 发现 楼-特斯 鲁特","linking":[]},{"speaker":"B","english":"Try the Asian food section.","chinese":"去亚洲食品区找找看。","phonetic":"/traɪ ði ˈeɪʒən fuːd ˈsɛkʃən/","pronunciationHint":"特赖 迪 AY-任 富德 塞克-申","linking":[]}]},{"scene":"准备炒菜","dialogue":[{"speaker":"A","english":"Should I peel the lotus root?","chinese":"我需要给莲藕削皮吗？","phonetic":"/ʃəd aɪ piːl ðə ˈloʊtəs ˌruːt/","pronunciationHint":"许德 爱 皮尔 泽 楼-特斯 鲁特","linking":[]},{"speaker":"B","english":"Yes, then slice it thinly.","chinese":"需要，然后切成薄片。","phonetic":"/jɛs ðɛn slaɪs ɪt ˈθɪnli/","pronunciationHint":"耶斯，泽恩 斯莱斯 伊特 思因-利","linking":[]}]}]},{"word":"bamboo shoot","phonetic":"/ˌbæmˈbuː ˌʃuːt/","meaning":"竹笋","partOfSpeech":"noun","pronunciationHint":"班-布 休特","frequencyLevel":"low","image":"vegetables/bamboo shoot.png","categories":[{"name":"蔬菜类","level":"rare"}],"conversations":[{"scene":"做炒菜","dialogue":[{"speaker":"A","english":"Can we add bamboo shoots to this dish?","chinese":"这道菜可以加竹笋吗？","phonetic":"/kən wi æd ˌbæmˈbuː ʃuːts tə ðɪs dɪʃ/","pronunciationHint":"肯 威 艾德 班-布 休茨 特 迪斯 迪什","linking":[]},{"speaker":"B","english":"Yes, they'll taste great.","chinese":"可以，味道会很好。","phonetic":"/jɛs ðeɪl teɪst ɡreɪt/","pronunciationHint":"耶斯，贼尔 泰斯特 格瑞特","linking":[]}]},{"scene":"超市购物","dialogue":[{"speaker":"A","english":"Are these bamboo shoots fresh?","chinese":"这些竹笋新鲜吗？","phonetic":"/ər ðiz ˌbæmˈbuː ʃuːts frɛʃ/","pronunciationHint":"儿 迪兹 班-布 休茨 弗瑞许","linking":[]},{"speaker":"B","english":"They're already peeled.","chinese":"它们已经削好皮了。","phonetic":"/ðer ɔlˈrɛdi piːld/","pronunciationHint":"泽儿 奥尔-瑞-迪 皮尔德","linking":[]}]},{"scene":"点餐","dialogue":[{"speaker":"A","english":"Does this soup have bamboo shoots?","chinese":"这汤里有竹笋吗？","phonetic":"/dəz ðɪs suːp hæv ˌbæmˈbuː ʃuːts/","pronunciationHint":"德兹 迪斯 苏普 哈夫 班-布 休茨","linking":[]},{"speaker":"B","english":"Yes, they're one of the main ingredients.","chinese":"有，它们是主要食材之一。","phonetic":"/jɛs ðer wʌn əv ðə meɪn ɪnˈɡriːdiənts/","pronunciationHint":"耶斯，泽儿 万 呃夫 泽 梅恩 因-GREE-迪-恩茨","linking":[]}]}]}]`),Zg=Object.assign({"./数字-基数词.json":Jg,"./水果-Fruits.json":Gg,"./蔬菜-Vegetables.json":Xg});function em(){return Object.entries(Zg).map(([o,s])=>({fileName:o.split("/").pop()??"",data:s})).sort((o,s)=>o.fileName.localeCompare(s.fileName))}function ar(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function cn(o){return typeof o=="string"}function nm(o){return o.linking===void 0?(o.linking=[],!0):Array.isArray(o.linking)?o.linking.every(s=>ar(s)&&cn(s.text)&&cn(s.rule)):!1}function tm(o){return!(!ar(o)||!cn(o.word)||!cn(o.phonetic)||!cn(o.meaning)||!cn(o.partOfSpeech)||!cn(o.pronunciationHint)||!["high","medium","low"].includes(String(o.frequencyLevel))||!Array.isArray(o.categories)||!o.categories.every(d=>ar(d)?cn(d.name)&&["common","uncommon","rare"].includes(String(d.level)):!1)||!Array.isArray(o.conversations)||!o.conversations.every(d=>!ar(d)||!cn(d.scene)||!Array.isArray(d.dialogue)?!1:d.dialogue.every(u=>!ar(u)||!cn(u.speaker)||!cn(u.english)||!cn(u.chinese)||!cn(u.phonetic)||!cn(u.pronunciationHint)?!1:nm(u)))||o.image!==void 0&&!cn(o.image))}function im(o){return o.replace(/\.json$/i,"")}function rm(o){return`builtin:${o.replace(/\.json$/i,"")}`}function Np(){return em().map(s=>{const l=im(s.fileName);if(!Array.isArray(s.data))throw new Error(`内置词库 ${s.fileName} 格式错误：顶层必须是数组`);const d=s.data.findIndex(p=>!tm(p));if(d!==-1)throw new Error(`内置词库 ${s.fileName} 格式错误：第 ${d+1} 个单词的数据不完整`);const u=s.data;return{id:rm(s.fileName),name:l,fileName:s.fileName,description:"APP 内置 JSON 词库",wordCount:u.length,words:u}})}function om(o){return Np().find(s=>s.id===o)}function Dn(o){return o.trim().toLowerCase()}function Vo(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`word_${Date.now()}_${Math.random().toString(36).slice(2)}`}function Yo(o,s){return o==="unfiled"?Ke:o==="builtin"?s.startsWith("builtin:")?s:`builtin:${s}`:`topic:${s}`}function Qo(o,s){return`${o}:${s}`}function Ko(o,s,l){return JSON.stringify([o,s,l])}function sm(o,s){const{categories:l,...d}=o;return{...d,word:o.word.trim(),wordId:Vo(),dictionaryId:qt,normalizedWord:Dn(o.word),createdAt:s,updatedAt:s}}function Hp(o,s){const{wordId:l,dictionaryId:d,normalizedWord:u,createdAt:p,updatedAt:g,...f}=o;return{...f,word:o.word.trim(),wordId:Vo(),dictionaryId:qt,normalizedWord:Dn(o.word),createdAt:s,updatedAt:s}}function am(o,s){const{wordId:l,dictionaryId:d,normalizedWord:u,createdAt:p,updatedAt:g,...f}=o;return{...f,word:o.word.trim(),wordId:Vo(),dictionaryId:Ke,normalizedWord:Dn(o.word),createdAt:o.createdAt||s,updatedAt:s}}async function yl(){let o=0;return await He([B.words,B.learningDictionaries,B.learningDictionaryWords],"readwrite",s=>{const l=s.objectStore(B.words),d=s.objectStore(B.learningDictionaries),u=s.objectStore(B.learningDictionaryWords),p=l.index("dictionaryId").getAll(qt),g=l.index("dictionaryId").getAll(Ke),f=u.getAll(),y=d.get(Ke);let w,v,C,D;function H(){if(w===void 0||v===void 0||C===void 0||D===void 0)return;const _=new Set(C.map(P=>P.wordId)),I=new Map;for(const P of v)I.set(Dn(P.word),P);const O=new Set(C.map(P=>P.id)),Y=Date.now();let V=0;for(const P of w){if(_.has(P.wordId))continue;const K=Dn(P.word);if(!K)continue;if(!I.has(K)){const U=am(P,Y);l.add(U),I.set(K,U)}const M=Ko("unfiled",Ke,P.wordId);O.has(M)||(u.add({id:M,dictionaryId:Ke,dictionaryType:"unfiled",wordId:P.wordId,addedAt:Y}),O.add(M)),V+=1}V>0&&d.put({id:Ke,dictionaryId:Ke,dictionaryType:"unfiled",addedAt:(D==null?void 0:D.addedAt)||Y}),o=V}p.onsuccess=()=>{w=p.result,H()},g.onsuccess=()=>{v=g.result,H()},f.onsuccess=()=>{C=f.result,H()},y.onsuccess=()=>{D=y.result,D??(D=null),H()}},()=>o),o}async function xl(o,s,l){const d=Yo(o,s),u=Qo(o,s);let p={addedCount:0,skippedCount:0,alreadyAdded:!1};return await He([B.words,B.learningDictionaries,B.learningDictionaryWords],"readwrite",g=>{const f=g.objectStore(B.words),y=g.objectStore(B.learningDictionaries),w=g.objectStore(B.learningDictionaryWords),v=f.index("dictionaryId").getAll(qt),C=y.get(d),D=u===d?null:y.get(u),H=w.getAll();let _,I,O,Y,V=!1;function P(){if(_===void 0||I===void 0||!V||Y===void 0)return;const K=new Map;for(const ne of _)K.set(Dn(ne.word),ne);const M=new Set(Y.map(ne=>ne.id)),U=new Map;for(const ne of Y){const re=U.get(ne.wordId)??[];re.push(ne),U.set(ne.wordId,re)}let q=0,W=0;const $=new Set;for(const ne of l){const re=Dn(ne.word);if(!re){W+=1;continue}if($.has(re)){W+=1;continue}$.add(re);let he=K.get(re);if(he)W+=1;else{const X=Date.now();he=o==="builtin"?sm(ne,X):Hp(ne,X),f.add(he),K.set(re,he),q+=1}const te=Ko(o,s,he.wordId);if(M.has(te))continue;const se={id:te,dictionaryId:s,dictionaryType:o,wordId:he.wordId,addedAt:Date.now()};w.add(se),M.add(te);const fe=U.get(he.wordId)??[];fe.push(se),U.set(he.wordId,fe)}const J=Date.now();!I&&O?y.put({id:d,dictionaryId:s,dictionaryType:o,addedAt:O.addedAt||J}):I||y.add({id:d,dictionaryId:s,dictionaryType:o,addedAt:J}),O&&u!==d&&y.delete(u),p={addedCount:q,skippedCount:W,alreadyAdded:!!(I||O)}}v.onsuccess=()=>{_=v.result,P()},C.onsuccess=()=>{I=C.result,I??(I=null),P()},H.onsuccess=()=>{Y=H.result,P()},D?D.onsuccess=()=>{O=D.result,O??(O=null),V=!0,P()}:V=!0},()=>p),p}async function lm(o,s,l){if(o!=="unfiled"&&o!=="topic")throw new Error("该来源词库类型不支持单词级同步");const d=Yo(o,s),u=Qo(o,s);await He([B.words,B.learningDictionaries,B.learningDictionaryWords],"readwrite",p=>{const g=p.objectStore(B.words),f=p.objectStore(B.learningDictionaries),y=p.objectStore(B.learningDictionaryWords),w=g.index("dictionaryId").getAll(qt),v=f.get(d),C=u===d?null:f.get(u);let D,H,_,I=!1,O=!1,Y=C===null;function V(){if(!I||!O||!Y||!H&&!_)return;const P=Dn(l.word);if(!P)return;let K=D.find(q=>Dn(q.word)===P);K||(K=Hp(l,Date.now()),g.add(K));const M=Ko(o,s,K.wordId),U=y.get(M);U.onsuccess=()=>{if(U.result)return;const q={id:M,dictionaryId:s,dictionaryType:o,wordId:K.wordId,addedAt:Date.now()};y.add(q)}}w.onsuccess=()=>{D=w.result,I=!0,V()},v.onsuccess=()=>{H=v.result,O=!0,V()},C&&(C.onsuccess=()=>{_=C.result,Y=!0,V()})})}async function cm(){const o=await En(Ke);if(!o)throw new Error("未命名词库不存在");if(o.type!=="unfiled"||o.status!=="active")throw new Error("未命名词库当前不可用");await yl();const s=await yi(Ke),l=await xl("unfiled",Ke,s);return{dictionaryId:Ke,dictionaryType:"unfiled",...l}}async function dm(o){const s=o.trim();if(!s)throw new Error("词库 ID 不能为空");await yl();const l=await En(s);if(!l)throw new Error("自建词库不存在");if(l.type!=="topic"||l.isSystem)throw new Error("只能加入自建词库");if(l.status!=="active")throw new Error("该词库当前不可用");const d=await yi(s),u=await xl("topic",s,d);return{dictionaryId:s,dictionaryType:"topic",...u}}async function um(o){const s=o.trim();if(!s)throw new Error("词库 ID 不能为空");await yl();const l=om(s);if(!l)throw new Error("系统词库不存在");const d=l.words.map(p=>({...p,wordId:"",dictionaryId:"",normalizedWord:"",createdAt:0,updatedAt:0})),u=await xl("builtin",s,d);return{dictionaryId:s,dictionaryType:"builtin",...u}}async function pm(o,s){const l=s.trim();if(!l)throw new Error("词库 ID 不能为空");const d=Yo(o,l),u=Qo(o,l);await He([B.learningDictionaries,B.learningDictionaryWords,B.words,B.wordCategories],"readwrite",p=>{const g=p.objectStore(B.learningDictionaries),f=p.objectStore(B.learningDictionaryWords),y=p.objectStore(B.words),w=p.objectStore(B.wordCategories),v=f.getAll(),C=y.index("dictionaryId").getAll(qt),D=w.getAll();let H,_,I;function O(){if(H===void 0||_===void 0||I===void 0)return;const Y=H.filter(U=>U.dictionaryType===o&&U.dictionaryId===l),V=new Set(Y.map(U=>U.id));for(const U of Y)f.delete(U.id);const P=new Map;for(const U of H){if(V.has(U.id))continue;const q=P.get(U.wordId)??[];q.push(U),P.set(U.wordId,q)}const K=new Set(_.map(U=>U.wordId)),M=new Set;for(const U of Y){const q=U.wordId;!K.has(q)||(P.get(q)??[]).length>0||M.add(q)}for(const U of M)y.delete(U);for(const U of I)M.has(U.wordId)&&w.delete(U.id);g.delete(d),u!==d&&g.delete(u)}v.onsuccess=()=>{H=v.result,O()},C.onsuccess=()=>{_=C.result,O()},D.onsuccess=()=>{I=D.result,O()}})}function hm(o,s){const{wordId:l,dictionaryId:d,normalizedWord:u,createdAt:p,updatedAt:g,...f}=o;return{...f,word:o.word.trim(),wordId:Vo(),dictionaryId:Ke,normalizedWord:Dn(o.word),createdAt:o.createdAt||s,updatedAt:s}}function fm(o){if(!(typeof localStorage>"u"))try{const s="qingxue-memory-modes",l=localStorage.getItem(s);if(!l)return;const d=JSON.parse(l);if(!Array.isArray(d)){console.warn("记忆模式数据格式不正确，未能清理分类 ID");return}const u=d.map(p=>{if(typeof p!="object"||p===null||Array.isArray(p))return p;const g=p;return Array.isArray(g.categoryIds)?{...g,categoryIds:g.categoryIds.filter(f=>f!==o)}:p});localStorage.setItem(s,JSON.stringify(u))}catch(s){console.warn("记忆模式分类 ID 清理失败：",s)}}async function gm(o,s){if(s!=="move-to-unfiled"&&s!=="delete-words")throw new Error("无效的分类删除方式");let l,d;if(await He([B.categories,B.dictionaries,B.words,B.learningDictionaries,B.learningDictionaryWords,B.wordCategories,B.reviewRecords],"readwrite",u=>{const p=u.objectStore(B.categories),g=u.objectStore(B.dictionaries),f=u.objectStore(B.words),y=u.objectStore(B.learningDictionaries),w=u.objectStore(B.learningDictionaryWords),v=u.objectStore(B.wordCategories),C=u.objectStore(B.reviewRecords),D=p.get(o);D.onsuccess=()=>{const H=D.result;if(!H){d="分类不存在";try{u.abort()}catch{}return}if(!H.dictionaryId){d="该分类缺少关联词库 ID，暂时无法安全删除";try{u.abort()}catch{}return}l=H;const _=H.dictionaryId,I=g.get(_);I.onsuccess=()=>{const O=I.result;if(!O||O.type!=="topic"||O.isSystem){d="分类对应的自建主题词库不存在";try{u.abort()}catch{}return}const Y=f.index("dictionaryId").getAll(_),V=f.index("dictionaryId").getAll(Ke),P=f.index("dictionaryId").getAll(qt),K=w.getAll(),M=v.getAll();let U,q,W,$,J;const ne=()=>{if(U===void 0||q===void 0||W===void 0||$===void 0||J===void 0)return;const re=Date.now(),he=$.filter(F=>F.dictionaryType==="topic"&&F.dictionaryId===_),te=new Set(he.map(F=>F.id)),se=$.filter(F=>!te.has(F.id)),fe=new Set(se.map(F=>F.wordId)),X=new Set(W.map(F=>F.wordId));if(s==="move-to-unfiled"){const F=new Map;for(const m of q)F.set(Dn(m.word),m);for(const m of U){const A=Dn(m.word);if(A&&!F.has(A)){const L=hm(m,re);f.add(L),F.set(A,L)}}const j=new Set(se.filter(m=>m.dictionaryType==="unfiled"&&m.dictionaryId===Ke).map(m=>m.id));for(const m of he){const A=Ko("unfiled",Ke,m.wordId);j.has(A)||(w.add({id:A,dictionaryId:Ke,dictionaryType:"unfiled",wordId:m.wordId,addedAt:re}),j.add(A)),w.delete(m.id)}}if(s==="delete-words"){const F=new Set;for(const j of he)w.delete(j.id),X.has(j.wordId)&&(fe.has(j.wordId)||F.add(j.wordId));for(const j of F)f.delete(j),C.delete(j);for(const j of J)F.has(j.wordId)&&v.delete(j.id)}for(const F of J)F.categoryId===o&&v.delete(F.id);for(const F of U)f.delete(F.wordId);y.delete(Yo("topic",_));const z=Qo("topic",_);z!==`topic:${_}`&&y.delete(z),g.delete(_),p.delete(o)};Y.onsuccess=()=>{U=Y.result,ne()},V.onsuccess=()=>{q=V.result,ne()},P.onsuccess=()=>{W=P.result,ne()},K.onsuccess=()=>{$=K.result,ne()},M.onsuccess=()=>{J=M.result,ne()}}}}),!l)throw new Error(d||"分类删除失败");return fm(o),l}function mm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`category_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function ym(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`dictionary_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function Eu(o){return o.trim().toLowerCase()}async function wl(o){var y,w;const s=o.name.trim(),l=Eu(s);if(!l)throw new Error("分类名称不能为空");const d=Date.now(),u=ym(),p={categoryId:mm(),dictionaryId:u,name:s,normalizedName:l,description:((y=o.description)==null?void 0:y.trim())??"",createdAt:d,updatedAt:d},g={id:u,name:s,type:"topic",status:"active",description:((w=o.description)==null?void 0:w.trim())??"",isSystem:!1,createdAt:d,updatedAt:d};let f;return He([B.categories,B.dictionaries],"readwrite",v=>{const C=v.objectStore(B.categories),D=v.objectStore(B.dictionaries),H=C.getAll();H.onsuccess=()=>{if(H.result.some(O=>Eu(O.name)===l)){f="该分类名称已经存在";try{v.abort()}catch{}return}C.add(p),D.add(g)}},()=>{if(f)throw new Error(f);return p}).catch(v=>{throw f?new Error(f):v})}async function nt(){let o=[];return He(B.categories,"readonly",s=>{const l=s.objectStore(B.categories).getAll();l.onsuccess=()=>{o=l.result}},()=>o.sort((s,l)=>s.createdAt-l.createdAt))}async function Ip(o){let s;return He(B.categories,"readonly",l=>{const d=l.objectStore(B.categories).get(o);d.onsuccess=()=>{s=d.result}},()=>s)}async function xm(o,s){if(s!=="move-to-unfiled"&&s!=="delete-words")throw new Error("无效的分类删除方式");await gm(o,s)}async function wm(){let o=[];return He([B.categories,B.wordCategories],"readonly",s=>{const l=s.objectStore(B.categories),d=s.objectStore(B.wordCategories),u=l.getAll(),p=d.getAll();let g=!1,f=!1,y=[],w=[];const v=()=>{!g||!f||(o=y.map(C=>({categoryId:C.categoryId,count:w.filter(D=>D.categoryId===C.categoryId).length})))};u.onsuccess=()=>{y=u.result,g=!0,v()},p.onsuccess=()=>{w=p.result,f=!0,v()}},()=>o)}async function vm(){let o=[];return He(B.learningDictionaries,"readonly",s=>{const l=s.objectStore(B.learningDictionaries).getAll();l.onsuccess=()=>{o=l.result}},()=>o.sort((s,l)=>s.addedAt-l.addedAt))}async function km(o,s){let l=Ke;if(s){const f=await Ip(s);if(!f)throw new Error("指定的分类不存在");l=f.dictionaryId}const d=await En(l);if(!d)throw new Error("目标词库不存在");if(d.status!=="active")throw new Error("目标词库当前不可用");if(d.type!=="unfiled"&&d.type!=="topic")throw new Error("该词库不允许直接导入单词");if(s&&d.type!=="topic")throw new Error("指定分类不属于可导入的主题词库");const u=await gl({data:o,dictionaryId:l}),p=await mi(l,o.word);if(!p)throw new Error("单词添加后未能找到对应记录");let g=!1;return s&&((await gr(p.wordId)).some(w=>w.categoryId===s)||(await ml(p.wordId,s),g=!0)),await lm(d.type,l,p),u==="added"?"added":g?"linked":"exists"}function jm(o,s){return o.get(s)}function bm(o){return o.getAll()}function Sm(o,s){return o.put(s)}async function Jo(){const o=await fr();try{return await new Promise((s,l)=>{const d=o.transaction(B.reviewRecords,"readonly"),u=d.objectStore(B.reviewRecords),p=bm(u);p.onsuccess=()=>{s(p.result)},p.onerror=()=>{l(p.error??new Error("查询全部复习记录失败"))},d.onerror=()=>{l(d.error??new Error("查询复习记录事务失败"))},d.onabort=()=>{l(d.error??new Error("查询复习记录事务已中止"))}})}finally{o.close()}}function Cm(o){const s=Date.now();return{id:crypto.randomUUID(),wordIds:[...new Set(o.wordIds)],currentIndex:0,answers:{},reviewSnapshots:{},mode:o.mode,source:o.source,categoryIds:[...o.categoryIds??[]],order:o.order,targetCount:o.targetCount,wordTypes:o.wordTypes??{},status:"active",startedAt:s,updatedAt:s}}function vl(o,s){return o.get(s)}function zm(o){return o.getAll()}function Nm(o,s){return o.add(s)}function Hm(o,s,l,d){return fr().then(u=>new Promise((p,g)=>{let f;try{f=u.transaction(o,s)}catch(y){u.close(),g(y);return}f.oncomplete=()=>{try{p(d?d():void 0)}catch(y){g(y)}finally{u.close()}},f.onerror=()=>{g(f.error??new Error("学习任务事务执行失败"))},f.onabort=()=>{g(f.error??new Error("学习任务事务已中止")),u.close()};try{l(f)}catch(y){try{f.abort()}catch{u.close()}g(y)}}))}async function Im(o){const s=Cm(o);return await Hm([B.learningSessions],"readwrite",l=>{const d=l.objectStore(B.learningSessions);Nm(d,s)}),s}async function Ap(){const o=await fr();try{return await new Promise((s,l)=>{const d=o.transaction(B.learningSessions,"readonly"),u=d.objectStore(B.learningSessions),p=zm(u);p.onsuccess=()=>{const f=p.result.filter(y=>y.status==="active").sort((y,w)=>w.updatedAt-y.updatedAt);s(f[0])},p.onerror=()=>{l(p.error??new Error("查询当前学习任务失败"))},d.onerror=()=>{l(d.error??new Error("查询学习任务事务失败"))},d.onabort=()=>{l(d.error??new Error("查询学习任务事务已中止"))}})}finally{o.close()}}function kl(){const o=new Date,s=o.getFullYear(),l=String(o.getMonth()+1).padStart(2,"0"),d=String(o.getDate()).padStart(2,"0");return`${s}-${l}-${d}`}function Am(o,s,l,d){const u=o.get(s);return u.onsuccess=()=>{const p=u.result,g=Date.now(),f=p?{...p,[l]:p[l]+1,updatedAt:g}:{date:s,newWords:l==="newWords"?1:0,reviewCount:l==="reviewCount"?1:0,updatedAt:g},y=o.put(f);y.onsuccess=()=>{}},u}function Em(o,s,l){const d=kl(),u=o.get(d);return u.onsuccess=()=>{const p=u.result;if((p==null?void 0:p.completedAt)!==void 0)return;const g=Date.now(),f={...p??{date:d,newWords:0,reviewCount:0},date:d,completed:!0,targetCount:s.targetCount,completedCount:s.completedCount,wordIds:[...s.wordIds],completedAt:s.completedAt??g,updatedAt:g},y=o.put(f);y.onsuccess=()=>{}},u}async function Lm(o){const s=await fr();try{return await new Promise((l,d)=>{const u=s.transaction(B.dailyRecords,"readonly"),g=u.objectStore(B.dailyRecords).get(o);let f;g.onsuccess=()=>{f=g.result},u.oncomplete=()=>{l(f)},u.onerror=()=>{d(u.error??new Error("查询每日学习记录失败"))},u.onabort=()=>{d(u.error??new Error("查询每日学习记录事务已中止"))}})}finally{s.close()}}async function Go(){return Lm(kl())}function Dm(o,s){return o.add(s)}const Lu=[1,3,7,15,30],Du=1440*60*1e3;function Ep(o,s){return Object.prototype.hasOwnProperty.call(o,s)}function Tm(o){const s=[...o];for(let l=s.length-1;l>0;l--){const d=Math.floor(Math.random()*(l+1));[s[l],s[d]]=[s[d],s[l]]}return s}function Tu(o,s=!1){if(!o)return null;const l=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o);if(!l)return null;const d=Number(l[1]),u=Number(l[2]),p=Number(l[3]),g=s?new Date(d,u-1,p,23,59,59,999):new Date(d,u-1,p,0,0,0,0);return g.getFullYear()!==d||g.getMonth()!==u-1||g.getDate()!==p?null:g.getTime()}function Ru(o){if(!o.config.useDailyTarget)return Math.max(1,o.config.customCount||20);try{const s=localStorage.getItem("qingxue-daily-target"),l=Number(s);if(Number.isFinite(l)&&l>0)return l}catch{}return 20}async function Rm(o){const[s,l]=await Promise.all([Ft(),Jo()]),d=new Map(l.map(C=>[C.wordId,C]));let u=[...s];if(o.config.source==="categories"){const C=o.config.categoryIds??[];if(C.length===0)return{words:[],wordTypes:{},targetCount:Ru(o)};const D=await Promise.all(C.map(_=>zp(_))),H=new Set(D.flatMap(_=>_.map(I=>I.wordId)));u=u.filter(_=>H.has(_.wordId))}if(o.config.source==="recent"){u=u.filter(_=>_.dictionaryId==="personal");const C=Tu(o.config.recentStartDate),D=Tu(o.config.recentEndDate,!0);u=u.filter(_=>!(C!==null&&_.createdAt<C||D!==null&&_.createdAt>D)),u.sort((_,I)=>I.createdAt-_.createdAt);const H=o.config.recentFilter==="custom"?Math.max(1,o.config.recentCount||20):Number(o.config.recentFilter);u=u.slice(0,Number.isFinite(H)&&H>0?H:20)}const p=Date.now(),g=[],f={};for(const C of u){const D=d.get(C.wordId);if(!D){g.push(C),f[C.wordId]="new";continue}D.masteryStatus!=="familiar"&&(D.nextReviewAt===null||D.nextReviewAt>p||(g.push(C),f[C.wordId]="review"))}if(o.config.order==="random"){const C=Tm(g);g.length=0,g.push(...C)}else o.config.source!=="recent"&&g.sort((C,D)=>C.createdAt-D.createdAt);const y=Ru(o),w=g.slice(0,y),v={};for(const C of w)v[C.wordId]=f[C.wordId];return{words:w,wordTypes:v,targetCount:y}}async function _m(){const o=await Go();return(o==null?void 0:o.completedAt)!==void 0?null:await Ap()??null}async function Bm(o){const s=await Go();if((s==null?void 0:s.completedAt)!==void 0)throw new Error("今天已经完成正式学习，请使用自由记忆模式");const l=await Ap();if(l)return l;const d=await Rm(o);if(d.words.length===0)throw new Error("当前没有符合条件的学习单词");return Im({wordIds:d.words.map(u=>u.wordId),mode:o.config.mode,source:o.config.source,categoryIds:o.config.categoryIds,order:o.config.order,targetCount:d.targetCount,wordTypes:d.wordTypes})}async function Lp(o,s){await He(B.learningSessions,"readwrite",l=>{const d=l.objectStore(B.learningSessions),u=vl(d,o);u.onsuccess=()=>{const p=u.result;if(!p||p.status!=="active"){l.abort();return}p.currentIndex=Math.max(0,Math.min(Math.floor(s),p.wordIds.length)),p.updatedAt=Date.now(),d.put(p)}})}async function Mm(o,s,l){let d;return await He([B.learningSessions,B.words,B.reviewRecords,B.dailyRecords],"readwrite",u=>{const p=u.objectStore(B.learningSessions),g=u.objectStore(B.words),f=u.objectStore(B.reviewRecords),y=u.objectStore(B.dailyRecords),w=vl(p,o);w.onsuccess=()=>{const v=w.result;if(!v||v.status!=="active"){u.abort();return}const C=v.wordIds.indexOf(s);if(C===-1||C>v.currentIndex){u.abort();return}const D=g.get(s),H=jm(f,s);let _=!1,I=!1,O,Y;const V=()=>{var re;if(!_||!I)return;if(!O){u.abort();return}const P=Date.now(),K=!Ep(v.answers,s);K&&(v.reviewSnapshots||(v.reviewSnapshots={}),v.reviewSnapshots[s]=Y?{...Y}:null);const M=((re=v.reviewSnapshots)==null?void 0:re[s])??null,U=(M==null?void 0:M.reviewCount)||0;let q,W=(M==null?void 0:M.intervalIndex)||0,$;l==="familiar"?(q="familiar",$=null):l==="known"?(q="review",W=Math.min(((M==null?void 0:M.intervalIndex)||0)+1,Lu.length-1),$=P+Lu[W]*Du):(q="learning",W=0,$=P+Du);const J=U+(M?1:0),ne={wordId:s,firstLearnedAt:(M==null?void 0:M.firstLearnedAt)||P,lastLearnedAt:P,reviewCount:J,intervalIndex:W,nextReviewAt:$,masteryStatus:q};Sm(f,ne),K&&Am(y,kl(),M?"reviewCount":"newWords"),v.answers[s]=l,C===v.currentIndex&&(v.currentIndex=Math.min(v.currentIndex+1,v.wordIds.length)),v.updatedAt=P,p.put(v),d=v};D.onsuccess=()=>{O=D.result,_=!0,V()},H.onsuccess=()=>{Y=H.result,I=!0,V()},D.onerror=()=>{u.abort()},H.onerror=()=>{u.abort()}},w.onerror=()=>{u.abort()}},()=>{if(!d)throw new Error("学习反馈保存失败");return d}),d}async function _u(o){let s;return await He([B.learningSessions,B.learningHistory,B.dailyRecords],"readwrite",l=>{const d=l.objectStore(B.learningSessions),u=l.objectStore(B.learningHistory),p=l.objectStore(B.dailyRecords),g=vl(d,o);g.onsuccess=()=>{const f=g.result;if(!f||f.status!=="active"){l.abort();return}const y=f.wordIds.every(H=>Ep(f.answers,H));if(f.currentIndex<f.wordIds.length||!y){l.abort();return}const w=f.wordIds.map(H=>f.answers[H]),v=Date.now(),C=f.wordIds.filter(H=>f.wordTypes[H]==="new").length,D=f.wordIds.filter(H=>f.wordTypes[H]==="review").length;s={id:f.id,totalWords:f.wordIds.length,newWords:C,reviewWords:D,familiarCount:w.filter(H=>H==="familiar").length,knownCount:w.filter(H=>H==="known").length,forgottenCount:w.filter(H=>H==="forgotten").length,startedAt:f.startedAt,completedAt:v,durationMs:v-f.startedAt},f.status="completed",f.updatedAt=v,f.completedAt=v,d.put(f),Dm(u,s),Em(p,{targetCount:f.targetCount,completedCount:f.wordIds.length,wordIds:[...f.wordIds],completedAt:v})},g.onerror=()=>{l.abort()}},()=>{if(!s)throw new Error("学习结果保存失败");return s}),s}async function Om(o,s){await Lp(o,s)}async function Wm(){const o=await Go();if((o==null?void 0:o.completedAt)===void 0||!o.wordIds||o.wordIds.length===0)return[];const s=await Ft(),l=new Map(s.map(d=>[d.wordId,d]));return o.wordIds.map(d=>l.get(d)).filter(d=>d!==void 0)}async function jl(){const[o,s,l]=await Promise.all([Ft(),Jo(),Go()]),d=new Set(o.map(p=>p.wordId)),u=s.filter(p=>d.has(p.wordId)).length;return{totalWords:o.length,learnedWords:u,todayNewWords:(l==null?void 0:l.newWords)??0,todayReviewCount:(l==null?void 0:l.reviewCount)??0,todayTargetCount:(l==null?void 0:l.targetCount)??0,todayCompletedCount:(l==null?void 0:l.completedCount)??0,todayCompleted:(l==null?void 0:l.completedAt)!==void 0}}const Dp="qingxue-memory-modes";function Pm(){const o=localStorage.getItem(Dp);if(!o)return[];try{const s=JSON.parse(o);if(!Array.isArray(s))throw new Error("记忆模式数据格式不正确");return s}catch(s){throw s instanceof SyntaxError?new Error("记忆模式数据解析失败，请检查本地存储"):s}}function Ct(o){if(!Array.isArray(o))throw new Error("记忆模式数据必须是数组");localStorage.setItem(Dp,JSON.stringify(o))}const An=5,Tp={mode:"image",source:"all",categoryIds:[],order:"random",useDailyTarget:!0,customCount:20,recentFilter:"20",recentCount:20,recentStartDate:"",recentEndDate:""},$m="默认记忆模式";function Rp(){const o=Date.now();return{id:crypto.randomUUID(),name:$m,isDefault:!0,config:{...Tp,categoryIds:[]},createdAt:o,updatedAt:o}}function Xo(o){if(o.length===0)return[];const s=o.findIndex(l=>l.isDefault);return o.map((l,d)=>({...l,isDefault:s===-1?d===0:d===s,config:{...l.config,categoryIds:[...l.config.categoryIds]}}))}function Ut(){const o=Pm();if(o.length===0){const d=Rp();return Ct([d]),[d]}const s=Xo(o);return s.some((d,u)=>d.isDefault!==o[u].isDefault)&&Ct(s),s}function Fm(){const o=Ut();return o.find(s=>s.isDefault)??o[0]}function qm(o,s=Tp){const l=o.trim();if(!l)throw new Error("记忆模式名称不能为空");const d=Ut();if(d.length>=An)throw new Error(`最多只能创建 ${An} 个记忆模式`);if(d.some(f=>f.name===l))throw new Error("记忆模式名称已存在");const u=Date.now(),p={id:crypto.randomUUID(),name:l,isDefault:d.length===0,config:{...s,categoryIds:[...s.categoryIds]},createdAt:u,updatedAt:u},g=Xo([...d,p]);return Ct(g),g.find(f=>f.id===p.id)}function Um(o,s){const l=Ut(),d=l.findIndex(y=>y.id===o);if(d===-1)throw new Error("记忆模式不存在");const u=l[d],p=s.name===void 0?u.name:s.name.trim();if(!p)throw new Error("记忆模式名称不能为空");if(l.some(y=>y.id!==o&&y.name===p))throw new Error("记忆模式名称已存在");const g={...u,name:p,config:s.config?{...u.config,...s.config,categoryIds:s.config.categoryIds?[...s.config.categoryIds]:[...u.config.categoryIds]}:{...u.config,categoryIds:[...u.config.categoryIds]},updatedAt:Date.now()},f=[...l];return f[d]=g,Ct(Xo(f)),g}function Vm(o){const s=Ut(),l=s.find(w=>w.id===o);if(!l)throw new Error("要复制的记忆模式不存在");if(s.length>=An)throw new Error(`最多只能创建 ${An} 个记忆模式`);const d=`${l.name}（副本）`;let u=d,p=2;for(;s.some(w=>w.name===u);)u=`${d}${p}`,p+=1;const g=Date.now(),f={...l,id:crypto.randomUUID(),name:u,isDefault:!1,config:{...l.config,categoryIds:[...l.config.categoryIds]},createdAt:g,updatedAt:g},y=[...s,f];return Ct(y),f}function Ym(o){const s=Ut();if(!s.find(p=>p.id===o))throw new Error("记忆模式不存在");const d=Date.now(),u=s.map(p=>({...p,isDefault:p.id===o,updatedAt:p.id===o?d:p.updatedAt}));return Ct(u),u.find(p=>p.id===o)}function Qm(o){const s=Ut(),l=s.find(u=>u.id===o);if(!l)throw new Error("记忆模式不存在");const d=s.filter(u=>u.id!==o);if(d.length>0){l.isDefault&&(d[0]={...d[0],isDefault:!0}),Ct(Xo(d));return}Ct([Rp()])}function Km({onNavigate:o}){const[s,l]=S.useState({totalWords:0,learnedWords:0,todayNewWords:0,todayReviewCount:0,todayTargetCount:0,todayCompletedCount:0,todayCompleted:!1}),[d,u]=S.useState(()=>{const w=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(w)&&w>=1&&w<=1e3?w:10});S.useEffect(()=>{let w=!1;const v=async()=>{try{const C=await jl();w||l(C)}catch(C){console.error("首页统计读取失败：",C)}};return v(),window.addEventListener("focus",v),window.addEventListener("qingxue:words-change",v),window.addEventListener("qingxue:learning-change",v),()=>{w=!0,window.removeEventListener("focus",v),window.removeEventListener("qingxue:words-change",v),window.removeEventListener("qingxue:learning-change",v)}},[]),S.useEffect(()=>{const w=()=>{const v=Number(localStorage.getItem("qingxue-daily-target"));Number.isInteger(v)&&v>=1&&v<=1e3&&u(v)};return window.addEventListener("focus",w),window.addEventListener("qingxue:daily-target-change",w),()=>{window.removeEventListener("focus",w),window.removeEventListener("qingxue:daily-target-change",w)}},[]);const p=s.todayCompleted?s.todayCompletedCount:0,g=s.todayCompleted&&s.todayTargetCount>0?s.todayTargetCount:d,f=Math.min(p/Math.max(g,1)*100,100),y=s.todayCompleted;return i.jsxs("div",{className:"home-page",children:[i.jsxs("section",{className:"home-stats",children:[i.jsxs("div",{className:"home-stat",children:[i.jsx("div",{className:"stat-icon purple",children:i.jsx(un,{size:17})}),i.jsxs("div",{children:[i.jsx("strong",{children:s.totalWords}),i.jsx("span",{children:"词库单词"})]})]}),i.jsx("div",{className:"stat-divider"}),i.jsxs("div",{className:"home-stat",children:[i.jsx("div",{className:"stat-icon green",children:i.jsx(Po,{size:17})}),i.jsxs("div",{children:[i.jsx("strong",{children:s.learnedWords}),i.jsx("span",{children:"已学习单词"})]})]})]}),i.jsxs("section",{className:"daily-card",children:[i.jsxs("div",{className:"daily-top",children:[i.jsxs("div",{children:[i.jsxs("div",{className:"daily-kicker",children:[i.jsx(kg,{size:14}),"DAILY GOAL"]}),i.jsx("h2",{children:"今日学习计划"})]}),i.jsx("div",{className:"daily-date-icon",children:i.jsx(fg,{size:19})})]}),i.jsxs("div",{className:"daily-number-row",children:[i.jsxs("div",{className:"daily-number",children:[i.jsx("strong",{children:p}),i.jsxs("span",{children:["/ ",g," 个"]})]}),i.jsxs("span",{className:"daily-percent",children:[Math.round(f),"%"]})]}),i.jsx("div",{className:"daily-progress",children:i.jsx("div",{className:"daily-progress-inner",style:{width:`${f}%`}})}),i.jsxs("div",{className:"daily-bottom",children:[i.jsx("span",{children:y?"太棒了，今天的计划已经完成！":`今天还需要学习 ${Math.max(g-p,0)} 个单词`}),y&&i.jsx(Po,{size:16})]})]}),i.jsxs("button",{className:"home-start-button",onClick:()=>o("learning"),children:[i.jsx("span",{className:"start-icon",children:i.jsx(un,{size:21})}),i.jsxs("span",{className:"start-text",children:[i.jsx("strong",{children:"开始背单词"}),i.jsx("small",{children:"Let's start learning"})]}),i.jsx(bu,{size:21,className:"start-arrow"})]}),i.jsxs("button",{className:"home-import",onClick:()=>o("import"),children:[i.jsx(vp,{size:14}),i.jsx("span",{children:"导入单词"}),i.jsx(bu,{size:13})]}),i.jsxs("div",{className:"home-footer",children:["轻学单词 ",i.jsx("span",{children:"·"})," 不求快，只求记得住。"]}),i.jsx("style",{children:`
        .home-page {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding: 0 0 24px;
          color: #29283a;
          box-sizing: border-box;
        }

        .home-page * {
          box-sizing: border-box;
        }

        /* 词库统计 */
        .home-stats {
          display: flex;
          align-items: center;
          background: #fff;
          border: 1px solid #f0eef6;
          border-radius: 19px;
          padding: 17px 20px;
          margin-bottom: 17px;
          box-shadow: 0 5px 20px rgba(52,44,90,.035);
        }

        .home-stat {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .stat-icon {
          width: 37px;
          height: 37px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-icon.purple {
          background: #f1edff;
          color: #8d78d2;
        }

        .stat-icon.green {
          background: #eaf7f0;
          color: #64a98a;
        }

        .home-stat strong {
          display: block;
          font-size: 20px;
          font-weight: 800;
          line-height: 1.2;
        }

        .home-stat span {
          display: block;
          color: #a09eae;
          font-size: 11px;
          margin-top: 3px;
        }

        .stat-divider {
          width: 1px;
          height: 35px;
          background: #efedf4;
          margin: 0 18px;
        }

        /* 今日任务 */
        .daily-card {
          background: linear-gradient(120deg, #f0edff 0%, #f8f5ff 55%, #f1f5ff 100%);
          border: 1px solid #ebe5fc;
          border-radius: 22px;
          padding: 22px 23px 19px;
          margin-bottom: 20px;
          position: relative;
          overflow: hidden;
        }

        .daily-card::after {
          content: '';
          position: absolute;
          width: 130px;
          height: 130px;
          border-radius: 50%;
          background: rgba(255,255,255,.32);
          right: -50px;
          top: -65px;
        }

        .daily-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .daily-kicker {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #9482d2;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .daily-card h2 {
          font-size: 17px;
          margin: 8px 0 0;
          font-weight: 750;
        }

        .daily-date-icon {
          width: 40px;
          height: 40px;
          border-radius: 14px;
          background: rgba(255,255,255,.7);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #9a86d9;
        }

        .daily-number-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-top: 22px;
          margin-bottom: 12px;
        }

        .daily-number strong {
          font-size: 35px;
          letter-spacing: -1px;
          font-weight: 850;
          color: #514477;
        }

        .daily-number span {
          font-size: 13px;
          color: #9992b0;
          margin-left: 5px;
        }

        .daily-percent {
          font-size: 14px;
          font-weight: 800;
          color: #8b77cf;
        }

        .daily-progress {
          height: 8px;
          border-radius: 20px;
          background: rgba(155,137,208,.17);
          overflow: hidden;
        }

        .daily-progress-inner {
          height: 100%;
          border-radius: 20px;
          background: linear-gradient(90deg, #9d89df, #b6a7ef);
          transition: width .3s ease;
        }

        .daily-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #9690ac;
          font-size: 11px;
          margin-top: 12px;
        }

        .daily-bottom svg {
          color: #79ad92;
        }

        /* 开始学习 */
        .home-start-button {
          width: 100%;
          min-height: 67px;
          border: none;
          border-radius: 17px;
          background: linear-gradient(110deg, #8975d0, #a18ce3);
          color: #fff;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 11px 18px;
          cursor: pointer;
          box-shadow: 0 9px 22px rgba(137,117,208,.22);
          transition: transform .2s ease, box-shadow .2s ease;
          font-family: inherit;
          text-align: left;
        }

        .home-start-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(137,117,208,.28);
        }

        .start-icon {
          width: 40px;
          height: 40px;
          border-radius: 13px;
          background: rgba(255,255,255,.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .start-text {
          flex: 1;
        }

        .start-text strong {
          display: block;
          font-size: 15px;
          font-weight: 800;
        }

        .start-text small {
          display: block;
          font-size: 10px;
          opacity: .75;
          margin-top: 3px;
        }

        .start-arrow {
          margin-right: 3px;
        }

        /* 导入单词 */
        .home-import {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin: 19px auto 0;
          padding: 8px 12px;
          border: none;
          background: transparent;
          color: #9995a8;
          font-family: inherit;
          font-size: 11px;
          cursor: pointer;
        }

        .home-import:hover {
          color: #8b77ce;
        }

        .home-footer {
          text-align: center;
          color: #c0bdc9;
          font-size: 10px;
          margin-top: 19px;
          letter-spacing: .4px;
        }

        .home-footer span {
          margin: 0 5px;
          color: #b6a5e6;
        }

        /* 手机端 */
        @media (max-width: 480px) {
          .home-page {
            padding-top: 2px;
          }

          .home-stats {
            padding: 15px;
          }

          .stat-divider {
            margin: 0 12px;
          }

          .daily-card {
            padding: 19px;
          }

          .learning-settings {
            padding: 10px 11px;
          }

          .settings-compact-row {
            gap: 8px;
          }

          .setting-options {
            gap: 4px;
          }

          .setting-option {
            padding: 5px 8px;
            font-size: 10px;
          }
        }
      `})]})}function Jm({onOpenCategory:o}){const[s,l]=S.useState([]),[d,u]=S.useState(!1),[p,g]=S.useState(""),[f,y]=S.useState(""),[w,v]=S.useState(""),[C,D]=S.useState(!0),[H,_]=S.useState(null),[I,O]=S.useState(""),[Y,V]=S.useState(!1),P=async()=>{try{D(!0);const[q,W]=await Promise.all([nt(),wm()]),$=new Map(W.map(J=>[J.categoryId,J.count]));l(q.map(J=>({id:J.categoryId,name:J.name,wordCount:$.get(J.categoryId)??0})))}catch(q){console.error("加载分类失败：",q),v("分类加载失败，请刷新页面重试。")}finally{D(!1)}};S.useEffect(()=>{P()},[]);const K=async()=>{const q=p.trim();if(!q){v("请先输入分类名称。");return}try{await wl({name:q}),g(""),v(""),u(!1),await P()}catch(W){console.error("创建分类失败：",W),v(W instanceof Error?W.message:"创建失败，请稍后重试。")}},M=async q=>{if(!(!H||Y))try{V(!0),O(""),await xm(H.id,q),_(null),await P()}catch(W){console.error("删除分类失败：",W),O(W instanceof Error?W.message:"删除失败，请稍后重试。")}finally{V(!1)}},U=s.filter(q=>q.name.toLowerCase().includes(f.toLowerCase()));return i.jsxs("div",{className:"page-stack",children:[i.jsxs("div",{className:"page-title-row",children:[i.jsxs("div",{children:[i.jsx("div",{className:"eyebrow",children:"MY VOCABULARY"}),i.jsx("h1",{children:"我的分类"}),i.jsx("p",{className:"page-description",children:"按主题整理单词，让学习更有条理。"})]}),i.jsxs("button",{className:"primary-button title-action",onClick:()=>{g(""),v(""),u(!0)},children:[i.jsx(ur,{size:17})," 新建分类"]})]}),i.jsxs("div",{className:"category-toolbar",children:[i.jsxs("div",{className:"search-box",children:[i.jsx($t,{size:17}),i.jsx("input",{value:f,onChange:q=>y(q.target.value),placeholder:"搜索分类"})]}),i.jsxs("span",{className:"muted-count",children:[s.length," 个分类"]})]}),C?i.jsx("section",{className:"empty-panel",children:i.jsx("p",{children:"正在加载分类..."})}):w&&!d?i.jsx("section",{className:"empty-panel",children:i.jsx("p",{children:w})}):U.length===0?i.jsxs("section",{className:"empty-panel",children:[i.jsxs("div",{className:"empty-art",children:[i.jsx("div",{className:"empty-folder",children:i.jsx(mp,{size:42,strokeWidth:1.4})}),i.jsx("span",{className:"empty-leaf",children:"✦"})]}),i.jsx("h2",{children:f?"没有找到这个分类":"还没有创建分类"}),!f&&i.jsxs("button",{className:"outline-button",onClick:()=>{g(""),v(""),u(!0)},children:[i.jsx(ur,{size:16})," 创建第一个分类"]})]}):i.jsx("div",{className:"category-grid",children:U.map(q=>i.jsxs("article",{className:"category-card",onClick:()=>o(q.id),role:"button",tabIndex:0,onKeyDown:W=>{W.target===W.currentTarget&&(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),o(q.id))},children:[i.jsxs("div",{className:"category-card-content",children:[i.jsx("div",{className:"category-card-name",children:q.name}),i.jsxs("div",{className:"category-card-meta",children:[q.wordCount," 个单词"]})]}),i.jsx("button",{className:"category-delete-button","aria-label":`删除分类 ${q.name}`,title:"删除分类",onClick:W=>{W.stopPropagation(),O(""),_(q)},children:i.jsx(Uo,{size:17})})]},q.id))}),d&&i.jsx("div",{className:"modal-backdrop",role:"presentation",onMouseDown:q=>{q.target===q.currentTarget&&u(!1)},children:i.jsxs("section",{className:"modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"new-category-title",children:[i.jsxs("div",{className:"modal-heading",children:[i.jsxs("div",{children:[i.jsx("div",{className:"eyebrow",children:"NEW COLLECTION"}),i.jsx("h2",{id:"new-category-title",children:"创建分类"})]}),i.jsx("button",{className:"icon-button","aria-label":"关闭",onClick:()=>u(!1),children:i.jsx(bt,{size:20})})]}),i.jsx("label",{className:"field-label",htmlFor:"category-name",children:"分类名称"}),i.jsx("input",{id:"category-name",className:"text-input",value:p,onChange:q=>{g(q.target.value),v("")},placeholder:"例如：蔬菜",autoFocus:!0,onKeyDown:q=>{q.key==="Enter"&&K()}}),i.jsx("div",{className:"modal-hint",children:"创建后，可以向这个分类添加单词。"}),w&&i.jsx("div",{className:"form-error",children:w}),i.jsxs("div",{className:"modal-actions",children:[i.jsx("button",{className:"outline-button",onClick:()=>u(!1),children:"取消"}),i.jsx("button",{className:"primary-button",onClick:K,children:"创建分类"})]})]})}),H&&i.jsx("div",{className:"modal-backdrop",role:"presentation",onMouseDown:q=>{q.target===q.currentTarget&&!Y&&(_(null),O(""))},children:i.jsxs("section",{className:"modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"delete-category-title",children:[i.jsxs("div",{className:"modal-heading",children:[i.jsxs("div",{children:[i.jsx("div",{className:"eyebrow",children:"DELETE COLLECTION"}),i.jsx("h2",{id:"delete-category-title",children:"删除分类"})]}),i.jsx("button",{className:"icon-button","aria-label":"关闭",disabled:Y,onClick:()=>{_(null),O("")},children:i.jsx(bt,{size:20})})]}),i.jsxs("div",{className:"delete-category-info",children:["确定删除「",H.name,"」吗？",i.jsxs("div",{className:"delete-category-count",children:["当前分类包含 ",H.wordCount," 个单词"]})]}),i.jsxs("div",{className:"delete-options",children:[i.jsxs("button",{className:"delete-option-button",disabled:Y,onClick:()=>M("move-to-unfiled"),children:[i.jsx("span",{className:"delete-option-title",children:"移入未命名词库"}),i.jsx("span",{className:"delete-option-description",children:"保留单词和个人复习记录，将分类中的单词迁移到未命名词库。"})]}),i.jsxs("button",{className:"delete-option-button danger",disabled:Y,onClick:()=>M("delete-words"),children:[i.jsx("span",{className:"delete-option-title",children:"删除分类单词"}),i.jsx("span",{className:"delete-option-description",children:"删除该分类的单词来源。仍有其他来源的个人词条会保留。"})]})]}),I&&i.jsx("div",{className:"form-error",children:I}),i.jsx("div",{className:"modal-actions",children:i.jsx("button",{className:"outline-button",disabled:Y,onClick:()=>{_(null),O("")},children:"取消"})})]})}),i.jsx("style",{children:`
        .category-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .category-card {
          min-height: 100px;
          padding: 20px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          border-radius: 16px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .category-card:hover {
          transform: translateY(-2px);
        }

        .category-card:focus-visible {
          outline: 2px solid #8e7ad1;
          outline-offset: 3px;
        }

        .category-card-content {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .category-card-name {
          font-size: 16px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .category-card-meta {
          font-size: 12px;
          color: #9994a8;
        }

        .category-delete-button {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 9px;
          background: transparent;
          color: #9994a8;
          cursor: pointer;
          opacity: 0;
          transition: background 0.2s ease, color 0.2s ease, opacity 0.2s ease;
        }

        .category-card:hover .category-delete-button,
        .category-card:focus-within .category-delete-button {
          opacity: 1;
        }

        .category-delete-button:hover {
          background: #fff0f0;
          color: #d9534f;
        }

        .category-delete-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .delete-category-info {
          margin-top: 20px;
          font-size: 14px;
          line-height: 1.7;
        }

        .delete-category-count {
          margin-top: 5px;
          color: #9994a8;
          font-size: 12px;
        }

        .delete-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 22px;
        }

        .delete-option-button {
          width: 100%;
          padding: 15px 16px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 7px;
          border: 1px solid #e7e3ef;
          border-radius: 12px;
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .delete-option-button:hover:not(:disabled) {
          background: #f8f6fc;
          border-color: #b8a9dc;
        }

        .delete-option-button.danger:hover:not(:disabled) {
          background: #fff8f7;
          border-color: #e3aaa5;
        }

        .delete-option-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .delete-option-title {
          font-size: 14px;
          font-weight: 700;
          color: inherit;
        }

        .delete-option-description {
          font-size: 12px;
          line-height: 1.6;
          color: #9994a8;
        }

        @media (max-width: 768px) {
          .category-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .category-card {
            min-height: 90px;
            padding: 15px;
          }

          .category-delete-button {
            opacity: 1;
          }
        }
      `})]})}const Gm=[{key:"all",label:"全部"},{key:"common",label:"常用"},{key:"uncommon",label:"不常用"},{key:"rare",label:"生僻"}],Bu=[{value:null,label:"未分类"},{value:"common",label:"常用"},{value:"uncommon",label:"不常用"},{value:"rare",label:"生僻"}];function Xm({categoryId:o,onBack:s,onImport:l}){const[d,u]=S.useState(""),[p,g]=S.useState([]),[f,y]=S.useState({}),[w,v]=S.useState("all"),[C,D]=S.useState(!1),[H,_]=S.useState(null),[I,O]=S.useState(!0),Y=async()=>{try{O(!0);const[W,$,J]=await Promise.all([nt(),Ft(),zp(o)]),ne=W.find(se=>se.categoryId===o);u((ne==null?void 0:ne.name)||"分类详情");const re=new Map(J.map(se=>[se.wordId,se])),he=$.filter(se=>re.has(se.wordId)),te={};J.forEach(se=>{te[se.wordId]=se.level}),g(he),y(te)}catch(W){console.error("加载分类单词失败：",W)}finally{O(!1)}};S.useEffect(()=>{Y()},[o]);const V=W=>f[W.wordId]||null,P=S.useMemo(()=>({all:p.length,common:p.filter(W=>f[W.wordId]==="common").length,uncommon:p.filter(W=>f[W.wordId]==="uncommon").length,rare:p.filter(W=>f[W.wordId]==="rare").length}),[p,f]),K=S.useMemo(()=>w==="all"?p:p.filter(W=>f[W.wordId]===w),[p,w,f]),M=async(W,$)=>{try{$===null?(await Kg(W.wordId,o),g(J=>J.filter(ne=>ne.wordId!==W.wordId)),y(J=>{const ne={...J};return delete ne[W.wordId],ne})):(await Qg(W.wordId,o,$),y(J=>({...J,[W.wordId]:$}))),_(null)}catch(J){console.error("修改单词等级失败：",J),alert("修改失败，请重试")}},U=W=>{if(W.audioUrl){new Audio(W.audioUrl).play().catch(J=>{console.error("播放发音失败：",J)});return}if("speechSynthesis"in window){window.speechSynthesis.cancel();const $=new SpeechSynthesisUtterance(W.word);$.lang="en-US",$.rate=.9,window.speechSynthesis.speak($)}},q=W=>{var $;return(($=Bu.find(J=>J.value===W))==null?void 0:$.label)||"未分类"};return i.jsxs("div",{className:"category-detail-page",children:[i.jsxs("header",{className:"detail-header",children:[i.jsx("button",{className:"back-button",onClick:s,"aria-label":"返回",children:i.jsx(zt,{size:20})}),i.jsx("h2",{children:d}),i.jsxs("button",{className:"add-word-button",onClick:l,children:[i.jsx(ur,{size:17}),"添加单词"]})]}),i.jsxs("div",{className:"detail-toolbar",children:[i.jsx("div",{className:"filter-tabs",children:Gm.map(W=>i.jsxs("button",{className:`filter-tab ${w===W.key?"active":""}`,onClick:()=>v(W.key),children:[W.label,i.jsx("span",{children:P[W.key]})]},W.key))}),i.jsxs("button",{className:`chinese-toggle ${C?"enabled":""}`,onClick:()=>D(W=>!W),children:[C&&i.jsx(dn,{size:14}),"显示中文"]})]}),I?i.jsx("div",{className:"empty-state",children:"正在加载..."}):K.length===0?i.jsx("div",{className:"empty-state",children:p.length===0?"这个分类还没有单词，点击添加单词开始学习。":"当前分类下还没有对应等级的单词。"}):i.jsx("div",{className:"word-list",children:K.map(W=>{const $=V(W);return i.jsxs("div",{className:"word-row",children:[i.jsx("button",{className:"pronunciation-button",onClick:()=>U(W),"aria-label":`播放 ${W.word} 的发音`,title:"播放美式发音",children:i.jsx(Ln,{size:21})}),i.jsxs("div",{className:"word-main",children:[i.jsx("div",{className:"english-word",children:W.word}),W.phonetic&&i.jsx("div",{className:"word-phonetic",children:W.phonetic})]}),i.jsxs("div",{className:"word-level-area",children:[i.jsxs("button",{className:`word-level-button ${$?`level-${$}`:""}`,onClick:()=>_(H===W.wordId?null:W.wordId),children:[q($),i.jsx(hp,{size:14})]}),C&&i.jsx("div",{className:"word-meaning",children:W.meaning||"暂无中文释义"}),H===W.wordId&&i.jsx("div",{className:"level-menu",children:Bu.map(J=>i.jsxs("button",{className:`level-option ${$===J.value?"selected":""}`,onClick:()=>M(W,J.value),children:[J.label,$===J.value&&i.jsx(dn,{size:15})]},J.label))})]})]},W.wordId)})}),i.jsx("style",{children:`
        .category-detail-page {
          width: 100%;
          max-width: 100%;
          padding-bottom: 30px;
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .detail-header h2 {
          flex: 1;
          min-width: 0;
          margin: 0;
          font-size: 20px;
          font-weight: 650;
        }

        .back-button,
        .add-word-button,
        .pronunciation-button,
        .filter-tab,
        .chinese-toggle,
        .word-level-button,
        .level-option {
          font: inherit;
          cursor: pointer;
        }

        .back-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 10px;
          background: #f3f4f6;
          color: #374151;
        }

        .add-word-button {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 9px 13px;
          border: none;
          border-radius: 9px;
          background: #2563eb;
          color: white;
          font-size: 13px;
          white-space: nowrap;
        }

        .detail-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
          flex-wrap: wrap;
        }

        .filter-tabs {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 4px;
          background: #f3f4f6;
          border-radius: 10px;
        }

        .filter-tab {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: #6b7280;
          font-size: 13px;
          white-space: nowrap;
        }

        .filter-tab span {
          font-size: 11px;
          opacity: 0.7;
        }

        .filter-tab.active {
          background: white;
          color: #2563eb;
          box-shadow: 0 1px 3px rgba(0,0,0,0.08);
          font-weight: 600;
        }

        .chinese-toggle {
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 4px 2px;
          border: none;
          border-radius: 0;
          background: transparent;
          color: #9ca3af;
          font-size: 11px;
          white-space: nowrap;
        }

        .chinese-toggle.enabled {
          color: #2563eb;
        }

        .word-list {
          display: flex;
          flex-direction: column;
        }

        .word-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 14px;
          min-height: 76px;
          padding: 12px 8px;
          border-bottom: 1px solid #eeeeee;
        }

        .pronunciation-button {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 50%;
          background: #f3f4f6;
          color: #64748b;
        }

        .pronunciation-button:hover {
          background: #e8efff;
          color: #2563eb;
        }

        .word-main {
          flex: 1;
          min-width: 0;
        }

        .english-word {
          color: #1f2937;
          font-size: 16px;
          font-weight: 600;
          overflow-wrap: anywhere;
        }

        .word-phonetic {
          margin-top: 4px;
          color: #9299a5;
          font-size: 12px;
        }

        .word-level-area {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5px;
          flex-shrink: 0;
        }

        .word-level-button {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 9px;
          border: 1px solid #e5e7eb;
          border-radius: 7px;
          background: white;
          color: #6b7280;
          font-size: 12px;
          white-space: nowrap;
        }

        .word-level-button.level-common {
          color: #15803d;
          border-color: #bbf7d0;
          background: #f0fdf4;
        }

        .word-level-button.level-uncommon {
          color: #b45309;
          border-color: #fde68a;
          background: #fffbeb;
        }

        .word-level-button.level-rare {
          color: #7c3aed;
          border-color: #ddd6fe;
          background: #f5f3ff;
        }

        .word-meaning {
          max-width: 160px;
          color: #8b929e;
          font-size: 12px;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .level-menu {
          position: absolute;
          z-index: 20;
          top: calc(100% + 6px);
          right: 0;
          width: 120px;
          padding: 5px;
          border: 1px solid #e5e7eb;
          border-radius: 9px;
          background: white;
          box-shadow: 0 6px 20px rgba(0,0,0,0.12);
        }

        .level-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 9px 8px;
          border: none;
          border-radius: 6px;
          background: white;
          color: #374151;
          font-size: 13px;
          text-align: left;
        }

        .level-option:hover,
        .level-option.selected {
          background: #f3f6ff;
          color: #2563eb;
        }

        .empty-state {
          padding: 55px 15px;
          color: #9ca3af;
          font-size: 14px;
          text-align: center;
          line-height: 1.7;
        }

        @media (max-width: 600px) {
          .detail-header {
            margin-bottom: 18px;
          }

          .detail-toolbar {
            align-items: flex-start;
          }

          .filter-tabs {
            max-width: 100%;
            overflow-x: auto;
          }

          .filter-tab {
            padding: 7px 8px;
          }

          .word-row {
            gap: 10px;
          }

          .pronunciation-button {
            width: 34px;
            height: 34px;
          }

          .english-word {
            font-size: 15px;
          }
        }
      `})]})}function No({icon:o,label:s,page:l,color:d="blue"}){const u=()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:l}))};return i.jsxs(i.Fragment,{children:[i.jsxs("button",{type:"button",className:"setting-menu-item",onClick:u,children:[i.jsxs("div",{className:"setting-item-left",children:[i.jsx("div",{className:`setting-icon ${d}`,children:i.jsx(o,{size:18})}),i.jsx("span",{children:s})]}),i.jsx(Wo,{size:18,className:"menu-arrow"})]}),i.jsx("style",{children:`
        .setting-menu-item {
          width: 100%;
          min-height: 62px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0;
          background: transparent;
          border: none;
          border-top: 1px solid #f1f3f6;
          text-align: left;
          cursor: pointer;
        }

        .setting-item-left {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #344054;
          font-size: 14px;
          font-weight: 500;
        }

        .setting-icon {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
        }

        .setting-icon.blue {
          color: #5788dc;
          background: #edf4ff;
        }

        .setting-icon.purple {
          color: #9275d5;
          background: #f3efff;
        }

        .setting-icon.green {
          color: #51a98a;
          background: #eaf7f1;
        }

        .setting-icon.orange {
          color: #d89a50;
          background: #fff5e9;
        }

        .menu-arrow {
          color: #b3bdca;
          flex-shrink: 0;
        }

        .setting-menu-item:hover {
          background: #fafbfc;
        }
      `})]})}const Mu="qingxue-daily-target";function Zm(){const[o,s]=S.useState(10),[l,d]=S.useState(!1),[u,p]=S.useState("10");S.useEffect(()=>{const w=localStorage.getItem(Mu);if(w){const v=Number(w);Number.isInteger(v)&&v>=1&&v<=1e3&&(s(v),p(String(v)))}},[]);const g=()=>{p(String(o)),d(!0)},f=()=>{const w=Number(u);!Number.isInteger(w)||w<1||w>1e3||(s(w),localStorage.setItem(Mu,String(w)),d(!1),window.dispatchEvent(new Event("qingxue:daily-target-change")))},y=u.trim()!==""&&Number.isInteger(Number(u))&&Number(u)>=1&&Number(u)<=1e3;return i.jsxs("div",{className:"page-stack settings-page",children:[i.jsx("div",{className:"settings-header",children:i.jsxs("div",{children:[i.jsx("div",{className:"settings-eyebrow",children:"PERSONAL"}),i.jsx("p",{children:"学习偏好与个人管理"})]})}),i.jsxs("section",{className:"settings-card",children:[i.jsx("div",{className:"settings-section-title",children:i.jsx("span",{children:"词库管理"})}),i.jsx(No,{icon:Pt,label:"词库管理",page:"dictionaryManagement",color:"green"}),i.jsx(No,{icon:gp,label:"导入管理",page:"importManagement",color:"purple"})]}),i.jsxs("section",{className:"settings-card",children:[i.jsx("div",{className:"settings-section-title",children:i.jsx("span",{children:"学习设置"})}),i.jsxs("div",{className:"setting-item",children:[i.jsxs("div",{className:"setting-item-left",children:[i.jsx("div",{className:"setting-icon blue",children:i.jsx(Ln,{size:18})}),i.jsx("span",{children:"发音偏好"})]}),i.jsx("span",{className:"setting-muted",children:"美式发音"})]}),i.jsxs("div",{className:"setting-item",children:[i.jsxs("div",{className:"setting-item-left",children:[i.jsx("div",{className:"setting-icon purple",children:i.jsx(tl,{size:18})}),i.jsx("span",{children:"每日学习数量"})]}),i.jsxs("button",{type:"button",className:"target-display",onClick:g,children:[i.jsx("strong",{children:o}),i.jsx("span",{children:"个"}),i.jsx(Wo,{size:15})]})]})]}),i.jsxs("section",{className:"settings-card",children:[i.jsx("div",{className:"settings-section-title",children:i.jsx("span",{children:"学习管理"})}),i.jsx(No,{icon:Oo,label:"记忆管理",page:"memoryManagement",color:"blue"}),i.jsx(No,{icon:tl,label:"学习日历",page:"calendar",color:"orange"})]}),!1,l&&i.jsx("div",{className:"target-modal-mask",onClick:()=>d(!1),children:i.jsxs("div",{className:"target-modal",onClick:w=>w.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsxs("div",{children:[i.jsx("h3",{children:"每日学习数量"}),i.jsx("p",{children:"设置每天计划学习的单词数量"})]}),i.jsx("button",{type:"button",className:"modal-close",onClick:()=>d(!1),children:i.jsx(bt,{size:19})})]}),i.jsxs("div",{className:"modal-input-area",children:[i.jsx("input",{autoFocus:!0,type:"number",min:"1",max:"1000",value:u,onChange:w=>p(w.target.value),onKeyDown:w=>{w.key==="Enter"&&y&&f(),w.key==="Escape"&&d(!1)},placeholder:"请输入数量"}),i.jsx("span",{children:"个 / 天"})]}),i.jsx("div",{className:"modal-tip",children:"可设置 1 至 1000 个单词"}),i.jsxs("div",{className:"modal-actions",children:[i.jsx("button",{type:"button",className:"modal-cancel",onClick:()=>d(!1),children:"取消"}),i.jsxs("button",{type:"button",className:"modal-save",onClick:f,disabled:!y,children:[i.jsx(dn,{size:16}),"保存"]})]})]})}),i.jsx("style",{children:`
        .settings-page {
          gap: 20px;
        }

        .settings-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 5px 2px 8px;
        }

        .settings-eyebrow {
          color: #91a0b5;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 7px;
        }

        .settings-header p {
          margin: 6px 0 0;
          color: #929baa;
          font-size: 13px;
        }

        .settings-card {
          background: #fff;
          border: 1px solid #edf0f5;
          border-radius: 15px;
          padding: 5px 17px;
          box-shadow: 0 3px 14px rgba(30, 50, 80, 0.035);
        }

        .settings-section-title {
          padding: 14px 0 9px;
          color: #9aa4b2;
          font-size: 12px;
          font-weight: 600;
        }

        .setting-item {
          min-height: 62px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f1f3f6;
        }

        .setting-item-left {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #344054;
          font-size: 14px;
          font-weight: 500;
        }

        .setting-icon {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
        }

        .setting-icon.blue {
          color: #5788dc;
          background: #edf4ff;
        }

        .setting-icon.purple {
          color: #9275d5;
          background: #f3efff;
        }

        .setting-muted {
          color: #8993a2;
          font-size: 13px;
        }

        .target-display {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 9px;
          border: 1px solid #e7edfa;
          border-radius: 9px;
          background: #f6f8ff;
          color: #6285ca;
          cursor: pointer;
        }

        .target-display strong {
          font-size: 16px;
        }

        .target-display span {
          font-size: 12px;
        }

        .target-display svg {
          color: #a1aec2;
        }

        .target-modal-mask {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(25, 35, 50, 0.38);
          backdrop-filter: blur(3px);
        }

        .target-modal {
          width: 100%;
          max-width: 360px;
          padding: 22px;
          border-radius: 18px;
          background: #fff;
          box-shadow: 0 15px 50px rgba(20, 35, 60, 0.16);
          animation: modalIn 0.18s ease-out;
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .modal-header h3 {
          margin: 0;
          color: #263448;
          font-size: 17px;
        }

        .modal-header p {
          margin: 7px 0 0;
          color: #98a1af;
          font-size: 12px;
        }

        .modal-close {
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 8px;
          background: #f4f6f9;
          color: #8993a2;
          cursor: pointer;
        }

        .modal-input-area {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 27px;
          padding: 17px;
          border: 1px solid #e8edf5;
          border-radius: 12px;
          background: #fafbfe;
        }

        .modal-input-area input {
          width: 110px;
          border: none;
          outline: none;
          background: transparent;
          color: #477bd0;
          font-size: 32px;
          font-weight: 700;
          text-align: center;
        }

        .modal-input-area span {
          color: #929baa;
          font-size: 13px;
        }

        .modal-tip {
          margin-top: 10px;
          color: #a2aab6;
          font-size: 11px;
          text-align: center;
        }

        .modal-actions {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .modal-actions button {
          height: 42px;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: none;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
        }

        .modal-cancel {
          background: #f2f4f7;
          color: #697586;
        }

        .modal-save {
          background: #527fc9;
          color: #fff;
        }

        .modal-save:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
      `})]})}const ey="/qingxue/assets/ecdict-DmjliAE0.csv";let Ho=null,cr=null;function Ou(o){const s=[];let l="",d=!1;for(let u=0;u<o.length;u++){const p=o[u];p==='"'?d&&o[u+1]==='"'?(l+='"',u++):d=!d:p===","&&!d?(s.push(l),l=""):l+=p}return s.push(l),s}async function ny(){if(Ho)return Ho;const o=await fetch(ey);if(!o.ok)throw new Error("ECDICT 词典文件读取失败");const s=await o.arrayBuffer(),d=new TextDecoder("utf-8").decode(s).split(/\r?\n/).filter(Boolean);if(d.length<2)throw new Error("ECDICT CSV 文件内容为空");const u=Ou(d[0]).map(g=>g.trim().replace(/^\uFEFF/,"")),p=[];for(const g of d.slice(1)){const f=Ou(g),y={};u.forEach((v,C)=>{y[v]=f[C]??""});const w=(y.word??"").trim();w&&p.push({word:w,phonetic:y.phonetic??"",definition:y.definition??"",translation:y.translation??"",pos:y.pos??"",exchange:y.exchange??"",tag:y.tag??"",collins:y.collins??"",oxford:y.oxford??"",bnc:y.bnc??"",frq:y.frq??"",detail:y.detail??"",audio:y.audio??""})}Ho=p,cr=new Map;for(const g of p){const f=g.word.toLowerCase(),y=cr.get(f);y?y.push(g):cr.set(f,[g])}return Ho}async function Wu(o){await ny();const s=o.trim().toLowerCase();return!cr||!s?[]:cr.get(s)??[]}function Ka(o){return Array.from(new Set(o.split(/[\s,，;；]+/).map(s=>s.trim().toLowerCase()).filter(s=>/^[a-z]+(?:['-][a-z]+)*$/i.test(s))))}function ty({onBack:o,onLookup:s,onAddWord:l,categoryId:d}){const[u,p]=S.useState(""),[g,f]=S.useState([]),[y,w]=S.useState(!1),[v,C]=S.useState({}),D=Ka(u).length,H=g.filter(j=>["ready","added","linked","exists"].includes(j.status)).length,_=g.filter(j=>j.status==="error").length,I=()=>{y||p("")},O=()=>{if(y)return;const j=Ka(u);p(j.join(" "))},[Y,V]=S.useState(!1),[P,K]=S.useState(!1),M=S.useRef(null),[U,q]=S.useState(null),[W,$]=S.useState(null),J=()=>{M.current&&(M.current.pause(),M.current.currentTime=0,M.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),q(null)},ne=j=>{if(!("speechSynthesis"in window)){q(null),$(j);return}J();const m=new SpeechSynthesisUtterance(j);m.lang="en-US",m.rate=.85,m.pitch=1,m.volume=1;const A=window.speechSynthesis.getVoices(),L=A.find(T=>T.lang.toLowerCase()==="en-us")||A.find(T=>T.lang.toLowerCase().startsWith("en-us"));L&&(m.voice=L),m.onstart=()=>{q(j),$(null)},m.onend=()=>{q(null)},m.onerror=T=>{T.error==="canceled"||T.error==="interrupted"||(console.error("浏览器语音合成失败：",T),q(null),$(j))},q(j),$(null),window.speechSynthesis.speak(m)},re=async(j,m)=>{if(U===j){J();return}if(J(),$(null),!m){ne(j);return}try{const A=m.startsWith("//")?`https:${m}`:m,L=new Audio(A);M.current=L,L.onended=()=>{M.current===L&&(M.current=null,q(null))},L.onerror=()=>{M.current===L&&(M.current=null,console.warn("词典音频无法播放，切换浏览器语音：",j),ne(j))},q(j),await L.play()}catch(A){M.current&&(M.current=null,console.warn("词典音频播放失败，切换浏览器语音：",A),ne(j))}},he=async()=>{const j=Ka(u);if(!j.length||y)return;J(),$(null),w(!0),f([]),C({}),K(!1);const m=j.map(A=>({id:A,data:{word:A,phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:""},status:"pending"}));f(m);for(const A of j){try{const L=await Wu(A);C(T=>({...T,[A]:L}))}catch(L){console.error("ECDICT 本地词典查询失败：",L),C(T=>({...T,[A]:[]}))}try{const L=await s(A);f(T=>T.map(oe=>oe.id===A?{...oe,data:L||oe.data,status:L?"ready":"error"}:oe))}catch{f(L=>L.map(T=>T.id===A?{...T,status:"error"}:T))}}w(!1)},te=async j=>{if(j.status==="ready")try{const m=await l(j.data,d);f(A=>A.map(L=>L.id===j.id?{...L,status:m}:L))}catch(m){console.error("添加单词失败：",m)}},se=g.filter(j=>j.status==="ready"),fe=y?[]:g.filter(j=>j.status==="error"),X=async()=>{if(!(Y||se.length===0)){V(!0);try{for(const j of se)try{const m=await l(j.data,d);f(A=>A.map(L=>L.id===j.id?{...L,status:m}:L))}catch(m){console.error(`添加单词 ${j.data.word} 失败：`,m)}}finally{V(!1)}}},z=async j=>{try{const m=await Wu(j);C(A=>({...A,[j]:m}))}catch(m){console.error("ECDICT 本地词典查询失败：",m),C(A=>({...A,[j]:[]}))}try{const m=await s(j);f(A=>A.map(L=>L.id===j?{...L,data:m||L.data,status:m?"ready":"error"}:L))}catch{f(m=>m.map(A=>A.id===j?{...A,status:"error"}:A))}},F=j=>{var L,T,oe,ge,ve;const m=(oe=(T=(L=v[j.id])==null?void 0:L.find(ie=>typeof ie.translation=="string"&&ie.translation.trim()!==""))==null?void 0:T.translation)==null?void 0:oe.trim();if(m)return m;const A=(ge=j.data.meanings)==null?void 0:ge.flatMap(ie=>ie.definitions.map(je=>je.translation)).filter(ie=>ie==null?void 0:ie.trim());return A!=null&&A.length?A.join("；"):((ve=j.data.meaning)==null?void 0:ve.trim())||""};return i.jsxs("div",{className:"import-page",children:[i.jsxs("header",{className:"import-header",children:[i.jsx("button",{className:"back-button",onClick:o,children:i.jsx(zt,{size:20})}),i.jsx("h2",{children:"导入单词"})]}),i.jsxs("section",{className:"import-input-card",children:[i.jsx("div",{className:"input-card-header",children:i.jsxs("div",{className:"input-tools",children:[i.jsx("button",{className:"filter-button",onClick:O,disabled:y||!u.trim(),children:"过滤英文"}),i.jsx("button",{className:"clear-button",onClick:I,disabled:y||!u.trim(),children:"清空"})]})}),i.jsx("textarea",{value:u,onChange:j=>p(j.target.value),placeholder:`可输入多个单词：
vegetable
potato
tomato`,rows:5}),i.jsxs("div",{className:"input-bottom",children:[i.jsxs("span",{children:["当前英文单词：",D," 个"]}),i.jsxs("button",{className:"search-button",onClick:he,disabled:y||D===0,children:[i.jsx($t,{size:15}),y?"查询中...":"开始查询"]})]})]}),g.length>0&&i.jsxs("section",{className:"results-section",children:[i.jsxs("div",{className:"results-title",children:[i.jsxs("div",{className:"results-summary",children:[i.jsx("strong",{children:"查询结果"}),i.jsxs("div",{className:"query-statistics",children:[i.jsxs("span",{children:["输入 ",g.length]}),i.jsxs("span",{className:"stat-success",children:["正确 ",H]}),i.jsxs("span",{className:"stat-error",children:["错误 ",_]}),y&&i.jsx("span",{children:"查询中..."})]})]}),!y&&i.jsx("div",{className:"results-batch-actions",children:i.jsx("button",{className:"add-all-button",onClick:X,disabled:Y||se.length===0,children:Y?"正在添加...":d?`全部添加到分类 (${se.length})`:`全部添加 (${se.length})`})})]}),!y&&fe.length>0&&i.jsxs("div",{className:"failed-words-panel",children:[i.jsxs("button",{className:"failed-toggle-button",onClick:()=>K(j=>!j),children:[P?"收起失败名单":"查看未查询成功的单词","（",fe.length,"）"]}),P&&i.jsx("div",{className:"failed-words-list",children:fe.map(j=>i.jsxs("div",{className:"failed-word-item",children:[i.jsx("span",{children:j.data.word}),i.jsx("button",{onClick:()=>z(j.id),children:"重新查询"})]},j.id))})]}),i.jsx("div",{className:"results-list",children:g.map(j=>i.jsxs("article",{className:"word-result",children:[i.jsxs("div",{className:"word-info",children:[i.jsx("div",{className:"word-name",children:j.data.word}),j.status==="ready"||j.status==="added"||j.status==="linked"||j.status==="exists"?i.jsxs(i.Fragment,{children:[j.data.phonetic&&i.jsx("div",{className:"word-phonetic",children:j.data.phonetic}),i.jsxs("button",{className:"audio-button",onClick:()=>re(j.data.word,j.data.audioUrl),children:[i.jsx(Ln,{size:14}),U===j.data.word?"播放中...":"美式发音"]}),W===j.data.word&&i.jsx("div",{className:"audio-error",children:"暂时无法播放发音，请检查浏览器语音设置"}),i.jsx("div",{className:"word-chinese-meaning",title:F(j)||"暂无中文释义",children:F(j)||"暂无中文释义"})]}):i.jsxs("div",{className:"word-error",children:[j.status==="pending"?"等待查询...":"查询失败",j.status==="error"&&i.jsx("button",{onClick:()=>z(j.id),children:"重新查询"})]})]}),i.jsxs("div",{className:"word-action",children:[j.status==="ready"&&i.jsx("button",{className:"add-button",onClick:()=>te(j),disabled:Y,children:d?"添加到分类":"添加"}),j.status==="added"&&i.jsxs("span",{className:"added-status",children:[i.jsx(dn,{size:14}),"已导入并添加"]}),j.status==="linked"&&i.jsxs("span",{className:"added-status",children:[i.jsx(dn,{size:14}),"已加入分类"]}),j.status==="exists"&&i.jsx("span",{className:"exists-status",children:"已在当前分类"})]})]},j.id))})]}),i.jsx("style",{children:`
        .import-page {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding-bottom: 30px;
          color: #29283a;
        }

        .import-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .import-header h2 {
          font-size: 19px;
          margin: 0;
          font-weight: 750;
        }

        .back-button {
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 10px;
          background: #f5f3fa;
          color: #777386;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .import-input-card {
          padding: 17px;
          border: 1px solid #efedf5;
          border-radius: 17px;
          background: #fff;
          margin-bottom: 24px;
        }

        .input-title {
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .import-input-card textarea {
          width: 100%;
          resize: vertical;
          border: 1px solid #eeecf3;
          border-radius: 11px;
          padding: 12px;
          font-family: inherit;
          font-size: 13px;
          line-height: 1.8;
          outline: none;
          color: #333;
        }

        .import-input-card textarea:focus {
          border-color: #b4a4e6;
        }

        .input-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.input-tools {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-button,
.clear-button {
  border: 1px solid #e9e5f2;
  border-radius: 7px;
  padding: 6px 10px;
  background: #fff;
  color: #806cc5;
  font-size: 11px;
  cursor: pointer;
}

.clear-button {
  color: #9994a8;
}

.filter-button:disabled,
.clear-button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

        .input-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: 12px;
        }

        .input-bottom span {
          color: #aaa6b5;
          font-size: 11px;
        }

        .input-info {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.input-tools {
  display: flex;
  gap: 8px;
}

.filter-button,
.clear-button {
  border: 1px solid #e9e5f2;
  border-radius: 7px;
  padding: 6px 10px;
  background: #fff;
  color: #806cc5;
  font-size: 11px;
  cursor: pointer;
}

.clear-button {
  color: #9994a8;
}

.filter-button:disabled,
.clear-button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

.query-statistics {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
}

.query-statistics .stat-success {
  color: #64a98a;
}

.query-statistics .stat-error {
  color: #c18b78;
}

        .search-button {
          display: flex;
          align-items: center;
          gap: 6px;
          border: none;
          border-radius: 9px;
          padding: 9px 13px;
          background: #8e7ad1;
          color: #fff;
          font-size: 12px;
          cursor: pointer;
        }

        .search-button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .results-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .results-title strong {
          font-size: 14px;
        }

        .results-title span {
          color: #aaa6b5;
          font-size: 11px;
        }

        .results-summary {
  display: flex;
  align-items: center;
  gap: 10px;
}

.results-batch-actions {
  display: flex;
  align-items: center;
}

.add-all-button {
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  background: #8e7ad1;
  color: #fff;
  font-size: 11px;
  cursor: pointer;
  white-space: nowrap;
}

.add-all-button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

.failed-words-panel {
  margin-bottom: 12px;
  padding: 11px 13px;
  border: 1px solid #f0e8e3;
  border-radius: 10px;
  background: #fffaf7;
}

.failed-toggle-button {
  border: none;
  background: transparent;
  color: #bd876e;
  font-size: 12px;
  cursor: pointer;
  padding: 0;
}

.failed-words-list {
  margin-top: 10px;
  border-top: 1px solid #f0e8e3;
}

.failed-word-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  color: #777386;
  font-size: 12px;
}

.failed-word-item button {
  border: none;
  background: transparent;
  color: #8c79ce;
  font-size: 11px;
  cursor: pointer;
}

        .results-list {
          background: #fff;
          border: 1px solid #efedf5;
          border-radius: 15px;
          overflow: hidden;
        }

        .word-result {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 15px;
          border-bottom: 1px solid #f1eff5;
        }

        .word-result:last-child {
          border-bottom: none;
        }

        .word-info {
          flex: 1;
          min-width: 0;
        }

        .word-name {
          font-size: 15px;
          font-weight: 750;
          color: #353247;
        }

        .word-phonetic {
          color: #9994a8;
          font-size: 11px;
          margin-top: 4px;
        }

        .word-chinese-meaning {
  width: 100%;
  min-width: 0;
  margin-top: 9px;
  color: #686477;
  font-size: 12px;
  line-height: 1.6;

  /* 单行显示，超出部分省略 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

        .word-meaning {
          font-size: 12px;
          color: #686477;
          margin-top: 5px;
        }

        .word-example {
          font-size: 11px;
          color: #777386;
          margin-top: 8px;
        }

        .word-translation {
          font-size: 11px;
          color: #aaa6b5;
          margin-top: 3px;
        }

        .audio-button {
          display: flex;
          align-items: center;
          gap: 5px;
          border: none;
          padding: 0;
          margin-top: 8px;
          background: transparent;
          color: #8c79ce;
          font-size: 11px;
          cursor: pointer;
        }

        .audio-button:disabled {
          opacity: .5;
        }

        .audio-error {
          color: #c18b78;
          font-size: 11px;
          margin-top: 5px;
        }

        .word-action {
          flex-shrink: 0;
        }

        .add-button {
          border: none;
          border-radius: 7px;
          padding: 6px 11px;
          background: #f0ecff;
          color: #806cc5;
          font-size: 11px;
          cursor: pointer;
        }

        .add-button:disabled {
  opacity: .45;
  cursor: not-allowed;
}

        .added-status {
          display: flex;
          align-items: center;
          gap: 3px;
          color: #64a98a;
          font-size: 11px;
        }

        .exists-status {
          color: #aaa6b5;
          font-size: 11px;
        }

        .word-error {
          color: #c18b78;
          font-size: 11px;
          margin-top: 5px;
        }

        .word-error button {
          border: none;
          background: transparent;
          color: #8c79ce;
          margin-left: 8px;
          font-size: 11px;
          cursor: pointer;
        }
          .merged-meanings {
  margin-top: 14px;
}

.merged-meaning-group {
  padding: 12px 0;
  border-top: 1px solid #f0eef5;
}

.merged-pos {
  display: inline-block;
  margin-bottom: 10px;
  padding: 4px 9px;
  border-radius: 6px;
  background: #f1edff;
  color: #806cc5;
  font-size: 12px;
  font-weight: 700;
}

.merged-definition {
  display: flex;
  gap: 7px;
  margin-bottom: 13px;
}

.definition-number {
  flex-shrink: 0;
  color: #9994a8;
  font-size: 12px;
}

.definition-content {
  flex: 1;
  min-width: 0;
}

.definition-english {
  color: #555166;
  font-size: 12px;
  line-height: 1.65;
}

.definition-chinese {
  margin-top: 3px;
  color: #29283a;
  font-size: 13px;
  line-height: 1.7;
  font-weight: 600;
}

.definition-examples {
  margin-top: 8px;
  padding-left: 10px;
  border-left: 2px solid #eeeaf8;
}

.definition-example {
  margin-bottom: 8px;
}

.example-english {
  color: #777386;
  font-size: 11px;
  line-height: 1.6;
}

.example-chinese {
  margin-top: 2px;
  color: #aaa6b5;
  font-size: 11px;
  line-height: 1.6;
}

.related-words {
  margin-top: 7px;
  color: #858093;
  font-size: 11px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.related-words span {
  color: #8c79ce;
  font-weight: 600;
}

.group-related {
  margin-top: 5px;
}

.word-sources {
  margin-top: 7px;
  color: #aaa6b5;
  font-size: 10px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
  .ecdict-panel {
  margin-top: 15px;
  padding: 12px;
  border: 1px solid #e7e0f8;
  border-radius: 10px;
  background: #faf9ff;
}

.ecdict-title {
  margin-bottom: 10px;
  color: #806cc5;
  font-size: 12px;
  font-weight: 750;
}

.ecdict-entry {
  padding: 9px 0;
  border-top: 1px solid #eeeaf7;
}

.ecdict-phonetic {
  color: #9994a8;
  font-size: 11px;
  margin-bottom: 4px;
}

.ecdict-pos {
  color: #806cc5;
  font-size: 11px;
  margin-bottom: 5px;
}

.ecdict-translation {
  color: #29283a;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.ecdict-definition {
  margin-top: 5px;
  color: #777386;
  font-size: 11px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.ecdict-extra {
  margin-top: 5px;
  color: #aaa6b5;
  font-size: 10px;
}

.ecdict-empty {
  color: #aaa6b5;
  font-size: 11px;
}
      `})]})}function iy({title:o}){const s=()=>{window.dispatchEvent(new Event("qingxue:back"))};return i.jsxs("header",{className:"sub-page-header",children:[i.jsx("button",{type:"button",className:"sub-page-header__back",onClick:s,"aria-label":"返回上一页",children:i.jsx(zt,{size:20})}),i.jsx("h1",{className:"sub-page-header__title",children:o}),i.jsx("style",{children:`
        .sub-page-header {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 52px;
          width: 100%;
        }

        .sub-page-header__back {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          padding: 0;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: #374151;
          cursor: pointer;
          flex-shrink: 0;
        }

        .sub-page-header__back:hover {
          background: #f3f4f6;
        }

        .sub-page-header__title {
          margin: 0;
          font-size: 18px;
          line-height: 1.4;
          font-weight: 650;
          color: #111827;
        }
      `})]})}function bl({title:o,children:s,className:l="",headerRight:d}){return i.jsxs("div",{className:l,style:{width:"100%",maxWidth:960,minHeight:"100%",margin:"0 auto",boxSizing:"border-box"},children:[i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12},children:[i.jsx("div",{style:{flex:1,minWidth:0},children:i.jsx(iy,{title:o})}),d&&i.jsx("div",{style:{flexShrink:0},children:d})]}),i.jsx("main",{style:{width:"100%"},children:s})]})}function ry({value:o,onChange:s,placeholder:l="搜索内容"}){const[d,u]=S.useState(!1);return i.jsxs("div",{style:{...oy,...d?sy:{}},children:[i.jsx($t,{size:17,color:d?"#8065c9":"#aaa5b3",strokeWidth:1.8}),i.jsx("input",{type:"text",value:o,placeholder:l,onChange:p=>s(p.target.value),onFocus:()=>u(!0),onBlur:()=>u(!1),style:ay}),o&&i.jsx("button",{type:"button",onClick:()=>s(""),style:ly,"aria-label":"清空搜索",title:"清空",children:i.jsx(bt,{size:15})})]})}const oy={height:42,display:"flex",alignItems:"center",gap:10,padding:"0 12px",border:"1px solid #f2eff6",borderRadius:10,background:"#fff",boxSizing:"border-box",transition:"border-color 0.2s, box-shadow 0.2s"},sy={borderColor:"#b8a8e3",boxShadow:"0 0 0 3px rgba(128, 101, 201, 0.08)"},ay={flex:1,minWidth:0,height:"100%",padding:0,border:"none",outline:"none",background:"transparent",color:"#333",fontSize:12},ly={width:23,height:23,display:"flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",borderRadius:6,background:"#f3f1f6",color:"#9993a3",cursor:"pointer",flexShrink:0};function cy({word:o,onSpeak:s,onDelete:l,onClick:d,playing:u=!1,showFavorite:p=!1,onToggleFavorite:g}){const f=o.isFavorite===!0,y=()=>{d==null||d(o)},w=v=>{v.target===v.currentTarget&&(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),y())};return i.jsxs("article",{style:{...dy,...d?uy:{}},onClick:d?y:void 0,onKeyDown:d?w:void 0,tabIndex:d?0:void 0,role:d?"button":void 0,"aria-label":d?`查看 ${o.word} 的单词详情`:void 0,title:d?`查看 ${o.word} 详情`:void 0,children:[i.jsxs("div",{style:py,children:[i.jsxs("div",{style:hy,children:[i.jsx("h3",{style:fy,children:o.word}),o.phonetic&&i.jsx("span",{style:gy,children:o.phonetic})]}),o.meaning&&i.jsx("div",{style:my,children:o.meaning})]}),i.jsxs("div",{style:yy,children:[p&&g&&i.jsx("button",{type:"button",style:{...xy,...f?wy:{}},onClick:v=>{v.stopPropagation(),g(o)},title:f?"取消收藏":"收藏","aria-label":f?`取消收藏 ${o.word}`:`收藏 ${o.word}`,children:i.jsx(qo,{size:17,fill:f?"currentColor":"none"})}),s&&i.jsx("button",{type:"button",style:{...vy,...u?ky:{}},onClick:v=>{v.stopPropagation(),s(o)},title:"美式发音","aria-label":`播放 ${o.word} 的美式发音`,children:i.jsx(Ln,{size:17})}),l&&i.jsx("button",{type:"button",style:jy,onClick:v=>{v.stopPropagation(),l(o)},title:"从个人词库移除","aria-label":`从个人词库移除 ${o.word}`,children:i.jsx(Uo,{size:16})})]})]})}const dy={display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,padding:"8px 2px",borderBottom:"1px solid #eeeeee"},uy={cursor:"pointer"},py={flex:1,minWidth:0},hy={display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:9,minWidth:0},fy={margin:0,fontSize:15,lineHeight:1.3,fontWeight:500,color:"#333",overflowWrap:"anywhere"},gy={color:"#888",fontSize:13,lineHeight:1.3,whiteSpace:"nowrap"},my={marginTop:2,color:"#555",fontSize:12,lineHeight:1.35},yy={display:"flex",alignItems:"center",gap:7,flexShrink:0},xy={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#f5f3fa",color:"#aaa",cursor:"pointer"},wy={background:"#fff5df",color:"#e5a52f"},vy={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#eef1ff",color:"#536bd3",cursor:"pointer"},ky={background:"#dce3ff"},jy={width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",border:"none",borderRadius:8,background:"#fff1f0",color:"#d66b65",cursor:"pointer"},Ja=10,by="unfiled",Sy="personal",_p={all:"全部",todayAdded:"今日添加",todayLearned:"今日学习",due:"需复习",unlearned:"未学习",known:"已认识",learning:"不认识",familiar:"很熟悉",favorite:"已收藏"};function Io(o){const s=new Date(o),l=s.getFullYear(),d=String(s.getMonth()+1).padStart(2,"0"),u=String(s.getDate()).padStart(2,"0");return`${l}-${d}-${u}`}function Cy(o){const[s,l,d]=o.split("-");return`${s}年${Number(l)}月${Number(d)}日`}function zy(o){return!!(o&&Object.prototype.hasOwnProperty.call(_p,o))}function Ny({dateKey:o,categoryKey:s,onViewWord:l}){const[d,u]=S.useState([]),[p,g]=S.useState([]),[f,y]=S.useState(!0),[w,v]=S.useState(""),[C,D]=S.useState("newest"),[H,_]=S.useState(1),[I,O]=S.useState(null),Y=S.useRef(null),V=s!==null,P=zy(s)?s:"all",K=S.useCallback(async()=>{y(!0);try{const z=await yi(V?Sy:by);if(u(z),V){const F=await Jo();g(F)}else g([])}catch(X){console.error("加载单词列表失败：",X),u([]),g([])}finally{y(!1)}},[V]);S.useEffect(()=>{K()},[K]),S.useEffect(()=>{const X=()=>{K()};return window.addEventListener("qingxue:words-change",X),()=>{window.removeEventListener("qingxue:words-change",X)}},[K]),S.useEffect(()=>{v(""),_(1)},[o,s]);const M=S.useCallback(()=>{Y.current&&(Y.current.pause(),Y.current.currentTime=0,Y.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),O(null)},[]);S.useEffect(()=>()=>{var X;(X=Y.current)==null||X.pause(),"speechSynthesis"in window&&window.speechSynthesis.cancel()},[]);const U=S.useMemo(()=>new Map(p.map(X=>[X.wordId,X])),[p]),q=S.useMemo(()=>{let X=[...d];const z=Io(Date.now());V?X=X.filter(j=>{const m=U.get(j.wordId);switch(P){case"all":return!0;case"todayAdded":return Io(j.createdAt)===z;case"todayLearned":return!!(m&&Io(m.lastLearnedAt)===z);case"due":return!!(m&&m.nextReviewAt!==null&&m.nextReviewAt<=Date.now());case"unlearned":return!m;case"known":return(m==null?void 0:m.masteryStatus)==="review";case"learning":return(m==null?void 0:m.masteryStatus)==="learning";case"familiar":return(m==null?void 0:m.masteryStatus)==="familiar";case"favorite":return j.isFavorite===!0;default:return!0}}):o&&(X=X.filter(j=>Io(j.createdAt)===o));const F=w.trim().toLowerCase();return F&&(X=X.filter(j=>[j.word,j.meaning,j.phonetic,j.partOfSpeech].filter(Boolean).join(" ").toLowerCase().includes(F))),C==="alphabetical"?X.sort((j,m)=>j.word.localeCompare(m.word,"en",{sensitivity:"base"})):X.sort((j,m)=>m.createdAt-j.createdAt),X},[d,U,o,s,V,P,w,C]),W=Math.max(1,Math.ceil(q.length/Ja)),$=S.useMemo(()=>{const X=(H-1)*Ja;return q.slice(X,X+Ja)},[q,H]);S.useEffect(()=>{_(1)},[w,C]),S.useEffect(()=>{H>W&&_(W)},[H,W]);const J=S.useCallback(X=>{if(!("speechSynthesis"in window)){O(null);return}window.speechSynthesis.cancel();const z=new SpeechSynthesisUtterance(X.word);z.lang="en-US",z.rate=.9;const j=window.speechSynthesis.getVoices().find(m=>m.lang.toLowerCase()==="en-us");j&&(z.voice=j),z.onend=()=>{O(null)},z.onerror=()=>{O(null)},O(X.wordId),window.speechSynthesis.speak(z)},[]),ne=S.useCallback(X=>{if(M(),!X.audioUrl){J(X);return}const z=new Audio(X.audioUrl);Y.current=z,z.onplay=()=>{O(X.wordId)},z.onended=()=>{O(null),Y.current=null},z.onerror=()=>{Y.current===z&&(Y.current=null,J(X))},O(X.wordId),z.play().catch(()=>{Y.current===z&&(Y.current=null,J(X))})},[M,J]),re=S.useCallback(async X=>{if(!V)return;const z=X.isFavorite!==!0;try{await pr(X.wordId,{data:{isFavorite:z}}),u(F=>F.map(j=>j.wordId===X.wordId?{...j,isFavorite:z}:j)),window.dispatchEvent(new Event("qingxue:words-change"))}catch(F){console.error("更新收藏状态失败：",F),window.alert("收藏状态更新失败，请稍后重试。")}},[V]),he=S.useCallback(X=>{M(),l(X)},[M,l]),te=V?_p[P]:o?Cy(o):"全部单词",se=w?"没有找到相关单词":V?"这里还没有单词":o?"这一天还没有添加单词":"未命名词库还是空的",fe=w?"试试其他英文单词或中文关键词":"";return i.jsx(bl,{title:te,children:i.jsxs("div",{style:Hy,children:[i.jsx(ry,{value:w,onChange:v,placeholder:"搜索英文、中文释义或音标"}),i.jsxs("div",{style:Iy,children:[i.jsx("span",{children:w?`找到 ${q.length} 个单词`:`共 ${q.length} 个单词`}),i.jsxs("div",{style:Ay,children:[i.jsx(ig,{size:14,color:"#888"}),i.jsx("button",{type:"button",onClick:()=>D("newest"),style:C==="newest"?Pu:al,children:"最新"}),i.jsx("button",{type:"button",onClick:()=>D("alphabetical"),style:C==="alphabetical"?Pu:al,children:"A-Z"})]})]}),f?i.jsx("div",{style:_y,children:"正在加载单词..."}):q.length===0?i.jsxs("div",{style:Dy,children:[i.jsx(un,{size:38,strokeWidth:1.4,color:"#b5adca"}),i.jsx("div",{style:Ty,children:se}),fe&&i.jsx("div",{style:Ry,children:fe})]}):i.jsxs("div",{style:Ey,children:[i.jsx("div",{style:Ly,children:$.map(X=>i.jsx(cy,{word:X,onSpeak:ne,playing:I===X.wordId,showFavorite:V,onToggleFavorite:re,onClick:()=>he(X)},X.wordId))}),W>1&&i.jsxs("div",{style:By,children:[i.jsx("button",{type:"button",disabled:H===1,onClick:()=>_(X=>X-1),style:$u,children:"上一页"}),i.jsxs("span",{style:My,children:["第 ",i.jsx("strong",{children:H})," /"," ",W," 页"]}),i.jsx("button",{type:"button",disabled:H===W,onClick:()=>_(X=>X+1),style:$u,children:"下一页"})]})]})]})})}const Hy={display:"flex",flexDirection:"column",gap:14,paddingBottom:30,boxSizing:"border-box"},Iy={display:"flex",alignItems:"center",justifyContent:"space-between",color:"#888",fontSize:12},Ay={display:"flex",alignItems:"center",gap:5},al={padding:"5px 9px",border:"none",borderRadius:6,background:"transparent",color:"#888",fontSize:12,cursor:"pointer"},Pu={...al,color:"#526bdc",background:"#edf0ff",fontWeight:600},Ey={padding:"8px 14px",border:"1px solid #f0edf4",borderRadius:12,background:"#fff",boxSizing:"border-box"},Ly={display:"flex",flexDirection:"column"},Dy={padding:"65px 15px",textAlign:"center",color:"#aaa"},Ty={color:"#999",fontSize:12,fontWeight:400,marginTop:12},Ry={marginTop:7,color:"#999",fontSize:12,lineHeight:1.6},_y={display:"flex",alignItems:"center",justifyContent:"center",padding:30,color:"#898594",fontSize:12},By={display:"flex",alignItems:"center",justifyContent:"center",gap:20,padding:"22px 0 10px"},$u={padding:"8px 14px",border:"1px solid #e8eaf0",borderRadius:8,background:"#fff",color:"#526bdc",fontSize:12,cursor:"pointer"},My={color:"#888",fontSize:12};function Oy({onImport:o}){const[s,l]=S.useState([]),[d,u]=S.useState(""),[p,g]=S.useState("newest"),[f,y]=S.useState(!0),[w,v]=S.useState(""),[C,D]=S.useState(null),[H,_]=S.useState(null),[I,O]=S.useState(1),Y=10,V=async()=>{try{y(!0),v("");const $=await Ft();l($)}catch($){console.error("读取词库失败：",$),v("读取词库失败，请稍后重试")}finally{y(!1)}},P=S.useRef(null);S.useEffect(()=>{V()},[]);const K=S.useMemo(()=>{const $=d.trim().toLowerCase();let J=s.filter(ne=>$?ne.word.toLowerCase().includes($)||ne.meaning.toLowerCase().includes($)||ne.phonetic.toLowerCase().includes($)||ne.partOfSpeech.toLowerCase().includes($)||(ne.pronunciationHint??"").toLowerCase().includes($):!0);return p==="alphabetical"?J=[...J].sort((ne,re)=>ne.word.localeCompare(re.word)):J=[...J].sort((ne,re)=>re.createdAt-ne.createdAt),J},[s,d,p]);S.useEffect(()=>{O(1)},[d,p]);const M=Math.max(1,Math.ceil(K.length/Y));S.useEffect(()=>{I>M&&O(M)},[I,M]);const U=S.useMemo(()=>{const $=(I-1)*Y;return K.slice($,$+Y)},[K,I]),q=$=>{const J=$.word;P.current&&(P.current.pause(),P.current.currentTime=0,P.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel();const ne=()=>{if(!("speechSynthesis"in window)){_(null),alert("当前浏览器不支持语音朗读");return}const re=new SpeechSynthesisUtterance(J);re.lang="en-US",re.rate=.85,re.pitch=1;const te=window.speechSynthesis.getVoices().find(se=>se.lang.toLowerCase()==="en-us");te&&(re.voice=te),re.onstart=()=>{_(J)},re.onend=()=>{_(null)},re.onerror=se=>{se.error!=="canceled"&&se.error!=="interrupted"&&console.error("语音播放失败：",se.error),_(null)},_(J),window.speechSynthesis.speak(re)};if($.audioUrl){const re=new Audio($.audioUrl);P.current=re,re.onplay=()=>{_(J)},re.onended=()=>{_(null),P.current=null},re.onerror=()=>{P.current===re&&(P.current=null,ne())},re.play().catch(()=>{P.current===re&&(P.current=null,ne())});return}ne()},W=async $=>{if(window.confirm(`确定要从词库中删除 "${$}" 吗？`))try{D($),await Ug($),l(ne=>ne.filter(re=>re.word.toLowerCase()!==$.toLowerCase()))}catch(ne){console.error("删除单词失败：",ne),alert("删除失败，请重试")}finally{D(null)}};return i.jsxs("div",{className:"word-library",children:[i.jsxs("header",{className:"library-header",children:[i.jsx("div",{children:i.jsx("h1",{children:"我的词库"})}),i.jsxs("div",{className:"header-actions",children:[i.jsxs("button",{className:"import-button",onClick:o,children:[i.jsx(ur,{size:15}),i.jsx("span",{children:"导入单词"})]}),i.jsx("button",{className:"refresh-button",onClick:V,disabled:f,title:"刷新词库",children:i.jsx($o,{size:17})})]})]}),i.jsxs("section",{className:"library-summary",children:[i.jsx("div",{className:"summary-icon",children:i.jsx(un,{size:22})}),i.jsx("div",{className:"summary-info",children:i.jsx("span",{children:"全部单词"})}),i.jsxs("div",{className:"summary-info summary-unit",children:[i.jsx("strong",{children:s.length}),i.jsx("span",{children:"个单词"})]})]}),i.jsxs("div",{className:"library-search",children:[i.jsx($t,{size:18}),i.jsx("input",{type:"text",placeholder:"搜索英文、中文释义或音标",value:d,onChange:$=>u($.target.value)}),d&&i.jsx("button",{className:"clear-search",onClick:()=>u(""),children:"清空"})]}),i.jsxs("div",{className:"library-toolbar",children:[i.jsx("span",{children:d?`找到 ${K.length} 个单词`:`共 ${s.length} 个单词`}),i.jsxs("div",{className:"sort-options",children:[i.jsx(rg,{size:14}),i.jsx("button",{className:p==="newest"?"active":"",onClick:()=>g("newest"),children:"最新"}),i.jsx("button",{className:p==="alphabetical"?"active":"",onClick:()=>g("alphabetical"),children:"A-Z"})]})]}),i.jsx("section",{className:"word-list",children:f?i.jsxs("div",{className:"library-state",children:[i.jsx($o,{size:24,className:"loading-icon"}),i.jsx("p",{children:"正在读取词库..."})]}):w?i.jsxs("div",{className:"library-state",children:[i.jsx("p",{children:w}),i.jsx("button",{onClick:V,children:"重新加载"})]}):K.length===0?i.jsxs("div",{className:"library-empty",children:[i.jsx(un,{size:38,strokeWidth:1.4}),i.jsx("h3",{children:d?"没有找到相关单词":"词库还是空的"}),i.jsx("p",{children:d?"试试其他英文单词或中文关键词":"先去导入单词，建立自己的英语词库吧"})]}):U.map($=>i.jsxs("article",{className:"word-item",children:[i.jsxs("div",{className:"word-content",children:[i.jsxs("div",{className:"word-title-row",children:[i.jsx("h3",{children:$.word}),$.partOfSpeech&&i.jsx("span",{className:"word-type",children:$.partOfSpeech})]}),$.phonetic&&i.jsx("div",{className:"word-phonetic",children:$.phonetic}),$.meaning&&i.jsx("div",{className:"word-meaning",children:$.meaning}),$.pronunciationHint&&i.jsxs("div",{className:"word-hint",children:["谐音：",$.pronunciationHint]})]}),i.jsxs("div",{className:"word-actions",children:[i.jsx("button",{className:`word-action audio ${H===$.word?"playing":""}`,onClick:()=>q($),title:"美式发音",children:i.jsx(Ln,{size:17})}),i.jsx("button",{className:"word-action delete",onClick:()=>W($.word),disabled:C===$.word,title:"删除单词",children:i.jsx(Uo,{size:16})})]})]},$.wordId))}),!f&&!w&&K.length>0&&M>1&&i.jsxs("div",{className:"library-pagination",children:[i.jsx("button",{disabled:I===1,onClick:()=>O($=>$-1),children:"上一页"}),i.jsxs("span",{children:["第 ",i.jsx("strong",{children:I})," / ",M," 页"]}),i.jsx("button",{disabled:I===M,onClick:()=>O($=>$+1),children:"下一页"})]}),i.jsx("style",{children:`
        .word-library {
          width: 100%;
          padding: 22px 20px 30px;
          box-sizing: border-box;
          color: var(--text-primary, #202124);
        }

        .library-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .library-header h1 {
          margin: 0;
          font-size: 23px;
          font-weight: 700;
        }

        .library-header p {
          margin: 6px 0 0;
          color: #929292;
          font-size: 13px;
        }

        .header-actions {
  display: flex;
  align-items: center;
  gap: 9px;
}

.import-button {
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 11px;
  border: none;
  border-radius: 9px;
  background: #edf1ff;
  color: #526bdc;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.import-button:hover {
  background: #e1e7ff;
}

        .refresh-button {
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 10px;
          background: #f3f4f6;
          color: #666;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .library-summary {
            display: flex;
            align-items: center;
            padding: 14px 18px;
            margin-bottom: 20px;
            background: #ffffff;
            border: 1px solid #edf0f5;
            border-radius: 14px;
        }

        .summary-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            margin-right: 12px;
            color: #4f75e8;
            background: #eef2ff;
            border-radius: 12px;
            flex-shrink: 0;
        }

        .summary-info {
            display: flex;
            align-items: center;
        }

        .summary-info span {
            color: #59647a;
            font-size: 14px;
        }

        .summary-unit {
            margin-left: auto;
            gap: 6px;
        }

        .summary-unit strong {
            color: #20283a;
            font-size: 22px;
            font-weight: 700;
        }

        .summary-unit span {
            color: #8a91a2;
            font-size: 13px;
        }

        .library-search {
          height: 44px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 13px;
          background: #f5f5f5;
          border-radius: 11px;
          color: #888;
          margin-bottom: 17px;
        }

        .library-search input {
          flex: 1;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
          color: inherit;
        }

        .library-search input::placeholder {
          color: #aaa;
        }

        .clear-search {
          border: none;
          background: transparent;
          color: #777;
          font-size: 12px;
          cursor: pointer;
        }

        .library-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          color: #888;
          font-size: 12px;
        }

        .sort-options {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .sort-options button {
          padding: 5px 9px;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: #888;
          font-size: 12px;
          cursor: pointer;
        }

        .sort-options button.active {
          color: #526bdc;
          background: #edf0ff;
          font-weight: 600;
        }

        .word-list {
          display: flex;
          flex-direction: column;
        }

        .library-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 22px 0 10px;
}

.library-pagination button {
  padding: 8px 14px;
  border: 1px solid #e8eaf0;
  border-radius: 8px;
  background: #ffffff;
  color: #526bdc;
  font-size: 12px;
  cursor: pointer;
}

.library-pagination button:disabled {
  color: #bbb;
  background: #f7f7f7;
  cursor: not-allowed;
}

.library-pagination span {
  color: #888;
  font-size: 12px;
}

.library-pagination strong {
  color: #526bdc;
  font-weight: 600;
}

        .word-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 16px 2px;
          border-bottom: 1px solid #eeeeee;
        }

        .word-content {
          flex: 1;
          min-width: 0;
        }

        .word-title-row {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .word-title-row h3 {
          margin: 0;
          font-size: 17px;
          font-weight: 650;
          color: #252525;
          overflow-wrap: anywhere;
        }

        .word-type {
          padding: 3px 7px;
          border-radius: 5px;
          background: #f1f2f4;
          color: #777;
          font-size: 10px;
        }

        .word-phonetic {
          margin-top: 5px;
          color: #999;
          font-size: 12px;
        }

        .word-meaning {
            margin-top: 7px;
            color: #555;
            font-size: 13px;
            line-height: 1.5;

            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            }

        .word-hint {
          margin-top: 5px;
          color: #8290b8;
          font-size: 12px;
        }

        .word-actions {
          display: flex;
          align-items: center;
          gap: 7px;
          flex-shrink: 0;
        }

        .word-action {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 9px;
          cursor: pointer;
        }

        .word-action.audio {
          background: #eef1ff;
          color: #536bd3;
        }

        .word-action.audio.playing {
          background: #dce3ff;
        }

        .word-action.delete {
          background: #f7f7f7;
          color: #999;
        }

        .word-action.delete:hover {
          background: #fff0f0;
          color: #e45b5b;
        }

        .word-action:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .library-empty,
        .library-state {
          padding: 65px 15px;
          text-align: center;
          color: #aaa;
        }

        .library-empty h3 {
          margin: 15px 0 7px;
          color: #555;
          font-size: 15px;
        }

        .library-empty p,
        .library-state p {
          margin: 0;
          font-size: 12px;
          line-height: 1.6;
        }

        .library-state button {
          margin-top: 12px;
          padding: 7px 15px;
          border: none;
          border-radius: 7px;
          background: #edf0ff;
          color: #526bdc;
          cursor: pointer;
        }

        .loading-icon {
          animation: library-spin 1s linear infinite;
        }

        @keyframes library-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 480px) {
          .word-library {
            padding: 18px 15px 25px;
          }

          .word-title-row h3 {
            font-size: 16px;
          }
        }
      `})]})}function Wy(){const[o,s]=S.useState(""),[l,d]=S.useState(!1),[u,p]=S.useState(""),g=async(D,H)=>{if(!l){d(!0),p(D),s("正在查询...");try{const _=await H();s(JSON.stringify(_,null,2))}catch(_){s(_ instanceof Error?`查询失败：${_.message}`:`查询失败：${String(_)}`)}finally{d(!1)}}},f=async()=>{const H=(await St()).find(I=>I.type==="topic"&&I.name==="Storage测试词库"&&I.description==="用于验证词库 Storage 的创建、修改和状态管理"&&!I.isSystem);return H?{message:"测试词库已经存在，本次复用现有记录。",dictionary:H}:{message:"测试词库创建成功。",dictionary:await hl({name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},y=async()=>{const D="ba9f2dc7-e76a-407c-8ab8-a2147d131162";if(!await En(D))throw new Error("测试词库不存在");return{message:"测试词库原始信息恢复成功。",dictionary:await Mg(D,{name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},w=async()=>{const D="ba9f2dc7-e76a-407c-8ab8-a2147d131162",H=await En(D);if(!H||H.type!=="topic"||H.name!=="Storage测试词库"||H.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库停用成功。",dictionary:await Og(D)}},v=async()=>{const D="ba9f2dc7-e76a-407c-8ab8-a2147d131162",H=await En(D);if(!H||H.type!=="topic"||H.name!=="Storage测试词库"||H.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库重新启用成功。",dictionary:await Wg(D)}},C=async()=>{const D="ba9f2dc7-e76a-407c-8ab8-a2147d131162",H=await En(D);if(!H||H.id!==D||H.type!=="topic"||H.name!=="Storage测试词库"||H.description!=="用于验证词库 Storage 的创建、修改和状态管理"||H.isSystem!==!1)throw new Error("测试词库不存在或不符合删除安全条件，已取消删除");await Pg(D);const _=await En(D),I=await St();if(_)throw new Error("删除后仍能查询到测试词库");return{message:"测试词库删除成功，删除结果验证通过。",deletedId:D,deletedDictionary:_,remainingDictionaries:I}};return i.jsxs("div",{className:"page-stack dev-tools-page",children:[i.jsxs("div",{className:"dev-tools-header",children:[i.jsx("button",{className:"dev-tools-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:i.jsx(zt,{size:19})}),i.jsx("div",{className:"dev-tools-header-icon",children:i.jsx(og,{size:22})}),i.jsxs("div",{children:[i.jsx("h2",{children:"开发测试工具"}),i.jsx("p",{children:"开发阶段使用的数据与功能测试入口"})]})]}),i.jsxs("section",{className:"dev-tools-section",children:[i.jsx("h3",{children:"数据存储测试"}),i.jsxs("div",{className:"dev-tools-card",children:[i.jsxs("div",{className:"dev-tools-card-title",children:[i.jsx(Pt,{size:19}),i.jsx("strong",{children:"词库 Storage"})]}),i.jsx("p",{className:"dev-tools-description",children:"测试词库数据的查询、创建、修改和状态管理。"}),i.jsxs("div",{className:"dev-tools-actions",children:[i.jsxs("button",{disabled:l,onClick:()=>g("查询全部词库",St),children:[i.jsx($t,{size:16}),"查询全部词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("查询启用词库",Bg),children:[i.jsx($t,{size:16}),"查询启用词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("按 ID 查询个人词库",()=>En("personal")),children:[i.jsx($t,{size:16}),"查询个人词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("创建测试词库",f),children:[i.jsx(Pt,{size:16}),"创建测试词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("修改测试词库",y),children:[i.jsx(Pt,{size:16}),"修改测试词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("停用测试词库",w),children:[i.jsx(Pt,{size:16}),"停用测试词库"]}),i.jsxs("button",{disabled:l,onClick:()=>g("重新启用测试词库",v),children:[i.jsx(Pt,{size:16}),"重新启用测试词库"]}),i.jsxs("button",{disabled:l,onClick:()=>{window.confirm("确定删除 Storage测试词库吗？此操作不可恢复。")&&g("删除测试词库",C)},children:[i.jsx(Pt,{size:16}),"删除测试词库"]})]})]})]}),i.jsxs("section",{className:"dev-tools-section",children:[i.jsx("h3",{children:"测试结果"}),i.jsxs("div",{className:"dev-tools-result",children:[i.jsxs("div",{className:"dev-tools-result-header",children:[i.jsx("span",{children:u||"等待执行测试"}),l&&i.jsx(lr,{size:16,className:"loading-icon"})]}),i.jsx("pre",{children:o||"点击上方查询按钮，结果将在这里显示。"})]})]}),i.jsx("style",{children:`
        .dev-tools-page {
          gap: 20px;
        }

        .dev-tools-header {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 5px 2px 8px;
        }

        .dev-tools-header-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: #edf3ff;
          color: #527fc9;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dev-tools-header h2 {
          margin: 0 0 6px;
          font-size: 21px;
          color: #263448;
        }

        .dev-tools-header p {
          margin: 0;
          font-size: 13px;
          color: #929baa;
        }

        .dev-tools-section h3 {
          margin: 0 0 12px;
          font-size: 15px;
          color: #344054;
        }

        .dev-tools-card {
          padding: 17px;
          border: 1px solid #edf0f5;
          border-radius: 14px;
          background: #fff;
        }

        .dev-tools-card-title {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #527fc9;
          font-size: 15px;
        }

        .dev-tools-description {
          margin: 12px 0 16px;
          color: #929baa;
          font-size: 13px;
        }

        .dev-tools-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .dev-tools-actions button {
          min-height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 13px;
          border: 1px solid #e2eaf7;
          border-radius: 9px;
          background: #f6f8ff;
          color: #527fc9;
          font-size: 13px;
          cursor: pointer;
        }

        .dev-tools-actions button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .dev-tools-result {
          overflow: hidden;
          border: 1px solid #e8edf5;
          border-radius: 12px;
          background: #fff;
        }

        .dev-tools-result-header {
          min-height: 42px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 14px;
          border-bottom: 1px solid #edf0f5;
          color: #667085;
          font-size: 12px;
        }

        .dev-tools-result pre {
          min-height: 100px;
          max-height: 420px;
          overflow: auto;
          margin: 0;
          padding: 14px;
          color: #475467;
          font-size: 12px;
          line-height: 1.7;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .loading-icon {
          animation: devToolsSpin 1s linear infinite;
        }

        @keyframes devToolsSpin {
          to {
            transform: rotate(360deg);
          }
        }
      `})]})}function Py({word:o,isImageMode:s,onPronunciation:l,onFlip:d}){function u(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}return i.jsx("div",{className:"study-front",children:i.jsxs("div",{className:"study-front-card",role:"button",tabIndex:0,"aria-label":"点击翻转记忆卡片",onClick:d,onKeyDown:u,children:[s?i.jsxs("div",{className:"study-front-image",children:[i.jsx(dr,{size:38}),i.jsx("span",{children:"暂无图片"})]}):i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"study-front-word",children:o.word}),i.jsxs("div",{className:"study-front-pronunciation",children:[i.jsx("span",{children:o.phonetic||"暂无音标"}),i.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),l()},title:"播放美式发音",className:"study-speak-button",children:i.jsx(Ln,{size:21})})]})]}),s&&i.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),l()},title:"播放美式发音",className:"study-speak-button",children:i.jsx(Ln,{size:21})})]})})}function $y({word:o,isImageMode:s,onPronunciation:l,onFlip:d}){function u(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}return i.jsx("div",{className:"study-back",children:i.jsx("div",{className:"study-back-card",role:"button",tabIndex:0,"aria-label":"点击翻回记忆卡片",onClick:d,onKeyDown:u,children:s?i.jsxs("div",{className:"study-back-word-content",children:[i.jsx("div",{className:"study-back-word",children:o.word}),i.jsx("div",{className:"study-back-phonetic",children:o.phonetic||"暂无音标"}),i.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),l()},title:"播放美式发音",className:"study-speak-button",children:i.jsx(Ln,{size:21})})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"study-back-image",children:[i.jsx(dr,{size:38}),i.jsx("span",{children:"暂无图片"})]}),i.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),l()},title:"播放美式发音",className:"study-speak-button",children:i.jsx(Ln,{size:21})})]})})})}function Fy({mode:o,wordKeys:s,onBack:l,onViewWord:d}){const[u,p]=S.useState(null),[g,f]=S.useState([]),[y,w]=S.useState(0),[v,C]=S.useState(!1),[D,H]=S.useState(!0),[_,I]=S.useState(!1),[O,Y]=S.useState(!1),[V,P]=S.useState(!1),[K,M]=S.useState(""),[U,q]=S.useState(o==="free"),[W,$]=S.useState("image");S.useEffect(()=>{let ie=!1;async function je(){try{H(!0),M("");const ze=Fm();ze&&$(ze.config.mode);const nn=await jl();if(ie)return;const xn=o==="free"||nn.todayCompleted;if(q(xn),xn){let ke;if(s&&s.length>0?ke=(await Promise.all(s.map(async Le=>{const Me=await Au(Le);return Me||mi("personal",Le)}))).filter(Le=>!!Le):ke=await Wm(),ie)return;if(ke.length===0)throw new Error("当前没有可以记忆的单词。");p(null),f(ke),w(0),C(!1);return}let qe=await _m();if(!qe){if(!ze)throw new Error("暂时没有默认记忆模式，请先创建一个记忆模式。");qe=await Bm(ze)}const Ae=await Promise.all(qe.wordIds.map(ke=>Au(ke)));if(Ae.some(ke=>!ke))throw new Error("部分单词数据不存在，请检查词库。");const Se=Ae;if(ie)return;p(qe),f(Se),$(qe.mode);const le=Math.min(qe.currentIndex,Se.length);w(le),C(!1),le>=Se.length&&(await _u(qe.id),ie||(window.dispatchEvent(new Event("qingxue:learning-change")),Y(!0)))}catch(ze){ie||M(ze instanceof Error?ze.message:"学习内容加载失败")}finally{ie||H(!1)}}return je(),()=>{ie=!0}},[]);const J=g[y],ne=g.length,re=ne>0?Math.min(y/ne*100,100):0,he=J&&u?u.answers[J.wordId]:void 0,te=W==="image";async function se(){if(!J)return;const ie=()=>{if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const je=new SpeechSynthesisUtterance(J.word);je.lang="en-US",je.rate=.85;const nn=window.speechSynthesis.getVoices().find(xn=>xn.lang==="en-US");nn&&(je.voice=nn),window.speechSynthesis.speak(je)};if(J.audioUrl)try{await new Audio(J.audioUrl).play();return}catch{ie();return}ie()}async function fe(ie){if(!(U||!u||!J||_)&&he!==ie)try{I(!0);const je=await Mm(u.id,J.wordId,ie);p(je);const ze=je.currentIndex;ze>=ne?(await _u(u.id),window.dispatchEvent(new Event("qingxue:learning-change")),Y(!0)):(w(ze),C(!1))}catch(je){M(je instanceof Error?je.message:"保存学习反馈失败")}finally{I(!1)}}function X(){if(_)return;const ie=y+1;if(ie>=ne){P(!0);return}w(ie),C(!1)}async function z(){if(y<=0||_)return;const ie=y-1;if(U){w(ie),C(!1);return}if(u)try{await Lp(u.id,ie),w(ie),C(!1)}catch{M("返回上一个失败，请重试。")}}function F(){C(ie=>!ie)}async function j(){if(U){l();return}if(u)try{await Om(u.id,y)}catch{M("保存学习进度失败，请稍后重试。");return}l()}function m(){l()}const A=u?Object.keys(u.answers).length:0,L=u?Object.values(u.answers).filter(ie=>ie==="familiar").length:0,T=u?Object.values(u.answers).filter(ie=>ie==="known").length:0,oe=u?Object.values(u.answers).filter(ie=>ie==="forgotten").length:0,ge=u?Object.entries(u.answers).filter(([ie])=>u.wordTypes[ie]==="new").length:0,ve=u?Object.entries(u.answers).filter(([ie])=>u.wordTypes[ie]==="review").length:0;return D?i.jsx("div",{className:"study-page study-loading",children:i.jsxs("div",{className:"study-loading-content",children:[i.jsx("div",{className:"study-loading-icon",children:"📖"}),i.jsx("p",{children:"正在准备学习内容..."})]})}):K&&(U||!u)?i.jsx("div",{className:"study-page study-empty",children:i.jsxs("div",{className:"study-empty-content",children:[i.jsx(un,{size:36,color:"#a394d5",strokeWidth:1.5}),i.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),i.jsx("p",{className:"study-empty-description",children:K}),i.jsx("button",{onClick:l,className:"study-back-button",children:"返回首页"})]})}):V?i.jsx("div",{className:"study-page study-completed",children:i.jsxs("div",{className:"study-complete-card",children:[i.jsx("div",{className:"study-complete-icon",children:i.jsx(dn,{size:34})}),i.jsx("h1",{className:"study-complete-title",children:"自由记忆完成"}),i.jsx("p",{className:"study-complete-description",children:"本次记忆已经结束，继续保持学习习惯。"}),i.jsx("div",{className:"study-stat-grid",children:i.jsxs("div",{className:"study-stat-item",children:[i.jsx("div",{className:"study-stat-number",children:ne}),i.jsx("div",{className:"study-stat-label",children:"记忆单词"})]})}),i.jsx("button",{onClick:m,className:"study-home-button",children:"返回首页"})]})}):O?i.jsx("div",{className:"study-page study-completed",children:i.jsxs("div",{className:"study-complete-card",children:[i.jsx("div",{className:"study-complete-icon",children:i.jsx(dn,{size:34})}),i.jsx("h1",{className:"study-complete-title",children:"今日学习完成"}),i.jsx("p",{className:"study-complete-description",children:"坚持每天学习，让记忆更加牢固。"}),i.jsxs("div",{className:"study-stat-grid",children:[i.jsxs("div",{className:"study-stat-item",children:[i.jsx("div",{className:"study-stat-number",children:A}),i.jsx("div",{className:"study-stat-label",children:"已反馈单词"})]}),i.jsxs("div",{className:"study-stat-item",children:[i.jsx("div",{className:"study-stat-number",children:ne}),i.jsx("div",{className:"study-stat-label",children:"本次学习数量"})]}),i.jsxs("div",{className:"study-stat-item",children:[i.jsx("div",{className:"study-stat-number",children:L}),i.jsx("div",{className:"study-stat-label",children:"很熟悉"})]}),i.jsxs("div",{className:"study-stat-item",children:[i.jsx("div",{className:"study-stat-number",children:T+oe}),i.jsx("div",{className:"study-stat-label",children:"需要继续记忆"})]})]}),i.jsxs("div",{className:"study-complete-detail",children:["新单词 ",ge," 个 · 复习单词 ",ve," 个"]}),i.jsx("button",{onClick:m,className:"study-home-button",children:"返回首页"})]})}):J?i.jsxs("div",{className:"study-page study-layout",children:[i.jsx("header",{className:"study-fixed-header",children:i.jsxs("div",{className:"study-fixed-header-inner",children:[i.jsxs("div",{className:"study-toolbar",children:[i.jsxs("button",{type:"button",onClick:j,className:"study-toolbar-back",disabled:_,children:[i.jsx(lg,{size:20}),i.jsx("span",{children:"返回"})]}),i.jsxs("div",{className:"study-toolbar-progress",children:[i.jsx("span",{className:"study-toolbar-current",children:Math.min(y+1,ne)}),i.jsx("span",{className:"study-toolbar-separator",children:"/"}),i.jsx("span",{className:"study-toolbar-total",children:ne})]}),i.jsx("button",{type:"button",onClick:z,disabled:y===0||_,className:"study-toolbar-previous",children:"上一个"})]}),i.jsx("div",{className:"study-progress",children:i.jsx("div",{className:"study-progress-inner",style:{width:`${re}%`}})})]})}),i.jsx("div",{className:"study-detail-toolbar",children:i.jsx("button",{type:"button",className:"study-detail-button",onClick:()=>d(J),title:"查看单词详情","aria-label":"查看单词详情",children:i.jsx(xp,{size:19})})}),i.jsx("main",{className:"study-main study-middle",children:i.jsx("div",{className:"study-content",children:i.jsx("div",{className:"study-flip-container",children:i.jsxs("div",{className:`study-flip-inner ${v?"is-flipped":""}`,children:[i.jsx("div",{className:"study-flip-face study-flip-front",children:i.jsx(Py,{word:J,isImageMode:te,onPronunciation:se,onFlip:F})}),i.jsx("div",{className:"study-flip-face study-flip-back",children:i.jsx($y,{word:J,isImageMode:te,onPronunciation:se,onFlip:F})})]})})})}),!v&&i.jsx("footer",{className:"study-fixed-footer",children:i.jsx("div",{className:"study-footer-inner",children:U?i.jsx("button",{type:"button",onClick:X,disabled:_,className:"study-rating-button",style:{width:"100%"},children:"下一个"}):i.jsxs("div",{className:"study-rating-grid",children:[i.jsx("button",{type:"button",onClick:()=>fe("familiar"),disabled:_,className:"study-rating-button",children:"很熟悉"}),i.jsx("button",{type:"button",onClick:()=>fe("known"),disabled:_,className:"study-rating-button",children:"认识"}),i.jsx("button",{type:"button",onClick:()=>fe("forgotten"),disabled:_,className:"study-rating-button",children:"不认识"})]})})}),K&&i.jsxs("div",{className:"study-error-toast",children:[i.jsx("span",{children:K}),i.jsx("button",{onClick:()=>M(""),children:"关闭"})]})]}):i.jsx("div",{className:"study-page study-empty",children:i.jsxs("div",{className:"study-empty-content",children:[i.jsx(un,{size:36,color:"#a394d5",strokeWidth:1.5}),i.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),i.jsx("p",{className:"study-empty-description",children:"请先添加新单词，或等待复习时间到达"}),i.jsx("button",{onClick:l,className:"study-back-button",children:"返回首页"})]})})}const qy=()=>{const o=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(o)&&o>=1&&o<=1e3?o:10};function Uy({onBack:o,initialMode:s,onSave:l}){const[d,u]=S.useState([]),[p,g]=S.useState(!0),[f,y]=S.useState((s==null?void 0:s.name)||""),[w,v]=S.useState((s==null?void 0:s.config.source)||"all"),[C,D]=S.useState((s==null?void 0:s.config.categoryIds)||[]),[H,_]=S.useState((s==null?void 0:s.config.order)||"sequential"),[I,O]=S.useState((s==null?void 0:s.config.mode)||"image"),[Y,V]=S.useState((s==null?void 0:s.config.useDailyTarget)??!0),[P]=S.useState(qy),[K,M]=S.useState((s==null?void 0:s.config.customCount)||20),[U,q]=S.useState((s==null?void 0:s.config.recentFilter)||"20"),[W,$]=S.useState((s==null?void 0:s.config.recentCount)||20),[J,ne]=S.useState((s==null?void 0:s.config.recentStartDate)||""),[re,he]=S.useState((s==null?void 0:s.config.recentEndDate)||"");S.useEffect(()=>{(async()=>{var F;try{const j=await nt();if(u(j),(F=s==null?void 0:s.config.categoryIds)!=null&&F.length){const m=j.map(A=>A.categoryId);D(s.config.categoryIds.filter(A=>m.includes(A)))}}catch(j){console.error("读取分类失败：",j)}finally{g(!1)}})()},[s]);const te=z=>{D(F=>F.includes(z)?F.filter(j=>j!==z):[...F,z])},se=z=>{q(z),z!=="custom"&&$(Number(z))},fe=f.trim().length>0&&(w!=="categories"||C.length>0)&&K>=1&&W>=1,X=()=>{if(!fe)return;const z={mode:I,source:w,categoryIds:w==="categories"?C:[],order:H,useDailyTarget:Y,customCount:K,recentFilter:U,recentCount:W,recentStartDate:J,recentEndDate:re};l(f.trim(),z)};return i.jsxs("div",{className:"learning-setup",children:[i.jsxs("header",{className:"setup-header",children:[i.jsx("button",{className:"back-button",onClick:o,children:i.jsx(zt,{size:19})}),i.jsxs("div",{children:[i.jsx("h1",{children:s?"编辑记忆模式":"创建记忆模式"}),i.jsx("p",{children:"设置这个模式的学习规则"})]})]}),i.jsxs("section",{className:"setup-section mode-name-section",children:[i.jsxs("div",{className:"section-heading",children:[i.jsx(un,{size:17}),i.jsx("h2",{children:"记忆模式名称"})]}),i.jsx("input",{className:"mode-name-input",type:"text",maxLength:20,placeholder:"例如：日常背单词、商务英语",value:f,onChange:z=>y(z.target.value)}),i.jsx("p",{className:"mode-name-tip",children:"给这个记忆模式起一个容易辨认的名字。"})]}),i.jsxs("section",{className:"setup-section",children:[i.jsxs("div",{className:"section-heading",children:[i.jsx(un,{size:17}),i.jsx("h2",{children:"学习范围"})]}),i.jsxs("div",{className:"source-options",children:[i.jsxs("button",{className:`source-option ${w==="all"?"active":""}`,onClick:()=>v("all"),children:[i.jsx("span",{className:"source-icon",children:"📚"}),i.jsx("strong",{children:"全部词库"}),i.jsx("small",{children:"学习所有单词"}),w==="all"&&i.jsx(dn,{className:"selected-check",size:17})]}),i.jsxs("button",{className:`source-option ${w==="categories"?"active":""}`,onClick:()=>v("categories"),children:[i.jsx("span",{className:"source-icon",children:"🗂️"}),i.jsx("strong",{children:"选择分类"}),i.jsx("small",{children:"自主选择学习内容"}),w==="categories"&&i.jsx(dn,{className:"selected-check",size:17})]}),i.jsxs("button",{className:`source-option ${w==="recent"?"active":""}`,onClick:()=>v("recent"),children:[i.jsx("span",{className:"source-icon",children:"🆕"}),i.jsx("strong",{children:"最近新增"}),i.jsx("small",{children:"复习新录入的单词"}),w==="recent"&&i.jsx(dn,{className:"selected-check",size:17})]})]}),w==="categories"&&i.jsxs("div",{className:"category-panel",children:[i.jsxs("div",{className:"panel-title",children:[i.jsx("span",{children:"选择分类"}),i.jsx("small",{children:"可多选"})]}),p?i.jsx("p",{className:"empty-tip",children:"正在读取分类..."}):d.length===0?i.jsx("p",{className:"empty-tip",children:"还没有分类，请先创建分类。"}):i.jsx("div",{className:"category-list",children:d.map(z=>{const F=C.includes(z.categoryId);return i.jsxs("button",{className:`category-item ${F?"selected":""}`,onClick:()=>te(z.categoryId),children:[i.jsx("span",{className:"category-emoji",children:"📁"}),i.jsx("span",{className:"category-name",children:z.name}),i.jsx("span",{className:`category-check ${F?"checked":""}`,children:F&&i.jsx(dn,{size:13})})]},z.categoryId)})})]}),w==="recent"&&i.jsxs("div",{className:"category-panel",children:[i.jsx("div",{className:"panel-title",children:i.jsx("span",{children:"新增范围"})}),i.jsxs("div",{className:"filter-label",children:[i.jsx(tl,{size:14}),"按新增数量"]}),i.jsx("div",{className:"choice-row",children:["10","20","50","custom"].map(z=>i.jsx("button",{className:`choice-button ${U===z?"active":""}`,onClick:()=>se(z),children:z==="custom"?"自定义":`最近 ${z} 个`},z))}),U==="custom"&&i.jsxs("div",{className:"custom-count",children:[i.jsx("span",{children:"单词数量"}),i.jsx("input",{type:"number",min:1,max:1e3,value:W,onChange:z=>$(Math.max(1,Math.min(1e3,Number(z.target.value)||1)))})]}),i.jsxs("div",{className:"filter-label date-label",children:[i.jsx(Ya,{size:14}),"或按新增日期"]}),i.jsxs("div",{className:"date-fields",children:[i.jsxs("label",{children:[i.jsx("span",{children:"开始日期"}),i.jsx("input",{type:"date",value:J,onChange:z=>ne(z.target.value)})]}),i.jsxs("label",{children:[i.jsx("span",{children:"结束日期"}),i.jsx("input",{type:"date",value:re,onChange:z=>he(z.target.value),min:J||void 0})]})]}),i.jsx("p",{className:"filter-tip",children:"不设置日期时，按最近新增数量筛选；设置日期时，按日期范围筛选。"})]})]}),i.jsxs("section",{className:"setup-section",children:[i.jsxs("div",{className:"section-heading",children:[i.jsx(dr,{size:17}),i.jsx("h2",{children:"记忆方式"})]}),i.jsxs("div",{className:"segmented-options",children:[i.jsxs("button",{className:I==="image"?"active":"",onClick:()=>O("image"),children:[i.jsx(dr,{size:16}),"图片记忆"]}),i.jsxs("button",{className:I==="english"?"active":"",onClick:()=>O("english"),children:[i.jsx(yp,{size:16}),"英文记忆"]})]})]}),i.jsxs("section",{className:"setup-section",children:[i.jsxs("div",{className:"section-heading",children:[i.jsx(rl,{size:17}),i.jsx("h2",{children:"学习顺序"})]}),i.jsxs("div",{className:"segmented-options",children:[i.jsxs("button",{className:H==="sequential"?"active":"",onClick:()=>_("sequential"),children:[i.jsx(wp,{size:16}),"顺序学习"]}),i.jsxs("button",{className:H==="random"?"active":"",onClick:()=>_("random"),children:[i.jsx(rl,{size:16}),"随机学习"]})]})]}),i.jsxs("section",{className:"setup-section",children:[i.jsxs("div",{className:"section-heading",children:[i.jsx(Ya,{size:17}),i.jsx("h2",{children:"学习数量"})]}),i.jsxs("div",{className:"segmented-options",children:[i.jsxs("button",{className:Y?"active":"",onClick:()=>V(!0),children:[i.jsx(Ya,{size:16}),"每日目标（",P,"）"]}),i.jsxs("button",{className:Y?"":"active",onClick:()=>V(!1),children:[i.jsx(dn,{size:16}),"自定义数量"]})]}),!Y&&i.jsxs("div",{className:"custom-quantity",children:[i.jsx("button",{onClick:()=>M(z=>Math.max(1,z-5)),disabled:K<=1,children:"−"}),i.jsx("strong",{children:K}),i.jsx("button",{onClick:()=>M(z=>Math.min(1e3,z+5)),disabled:K>=1e3,children:"+"}),i.jsx("span",{children:"个单词"})]})]}),i.jsxs("button",{className:"setup-start-button",onClick:X,disabled:!fe,children:[i.jsx(dn,{size:18}),s?"保存修改":"创建记忆模式"]}),!f.trim()&&i.jsx("p",{className:"start-tip",children:"请先填写记忆模式名称"}),w==="categories"&&C.length===0&&i.jsx("p",{className:"start-tip",children:"请至少选择一个分类"}),i.jsx("style",{children:`
        .learning-setup {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding: 2px 0 30px;
          color: #302d40;
        }

        .learning-setup * { box-sizing: border-box; }

        .setup-header {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 23px;
        }

        .back-button {
          width: 38px;
          height: 38px;
          border: 1px solid #eeeaf5;
          border-radius: 12px;
          background: white;
          color: #777187;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .setup-header h1 {
          font-size: 20px;
          margin: 0;
          font-weight: 800;
        }

        .setup-header p {
          margin: 4px 0 0;
          font-size: 11px;
          color: #aaa5b7;
        }

        .setup-section {
          background: white;
          border: 1px solid #f0edf5;
          border-radius: 18px;
          padding: 17px;
          margin-bottom: 13px;
          box-shadow: 0 4px 16px rgba(50,40,80,.025);
        }

        .section-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #8b77ce;
          margin-bottom: 14px;
        }

        .section-heading h2 {
          margin: 0;
          font-size: 14px;
          color: #393548;
          font-weight: 750;
        }

        .source-options {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }

        .source-option {
          position: relative;
          min-width: 0;
          padding: 13px 7px 12px;
          border: 1px solid #eeeaf4;
          border-radius: 13px;
          background: #fff;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
        }

        .source-option.active {
          border-color: #a895e5;
          background: #f8f6ff;
        }

        .source-icon { font-size: 20px; margin-bottom: 8px; }
        .source-option strong { font-size: 12px; color: #49445b; }
        .source-option small { font-size: 10px; color: #aaa5b5; margin-top: 5px; }

        .selected-check {
          position: absolute;
          top: 9px;
          right: 8px;
          color: #8b77ce;
        }

        .category-panel {
          margin-top: 14px;
          padding: 13px;
          border-radius: 12px;
          background: #faf9fc;
        }

        .panel-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 11px;
        }

        .panel-title small { color: #aaa5b5; font-weight: 400; }

        .category-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .category-item {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 10px;
          border: 1px solid #eeeaf4;
          border-radius: 9px;
          background: white;
          cursor: pointer;
          font-family: inherit;
        }

        .category-item.selected {
          border-color: #a895e5;
          background: #f4f0ff;
        }

        .category-emoji { font-size: 14px; }
        .category-name { font-size: 11px; color: #625d70; }

        .category-check {
          width: 15px;
          height: 15px;
          border: 1px solid #ddd8e8;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-check.checked {
          color: white;
          background: #9480d6;
          border-color: #9480d6;
        }

        .empty-tip { color: #aaa5b5; font-size: 11px; }

        .filter-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #777187;
          margin-bottom: 9px;
        }

        .choice-row {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 15px;
        }

        .choice-button {
          padding: 7px 10px;
          border: 1px solid #eeeaf4;
          border-radius: 8px;
          background: white;
          color: #8d879b;
          font-size: 10px;
          cursor: pointer;
        }

        .choice-button.active {
          color: #806bc7;
          border-color: #aa98e6;
          background: #f5f2ff;
        }

        .custom-count {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: -5px 0 14px;
          font-size: 11px;
        }

        .custom-count input {
          width: 90px;
          padding: 7px;
          border: 1px solid #e9e5f0;
          border-radius: 8px;
          font-size: 12px;
        }

        .date-label { margin-top: 4px; }

        .date-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .date-fields label {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 10px;
          color: #aaa5b5;
        }

        .date-fields input {
          width: 100%;
          min-width: 0;
          padding: 8px;
          border: 1px solid #e9e5f0;
          border-radius: 8px;
          color: #625d70;
          font-size: 11px;
          font-family: inherit;
        }

        .filter-tip {
          margin: 10px 0 0;
          color: #aaa5b5;
          font-size: 10px;
          line-height: 1.6;
        }

        .segmented-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .segmented-options button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 11px;
          border: 1px solid #eeeaf4;
          border-radius: 10px;
          background: white;
          color: #9690a2;
          font-size: 11px;
          cursor: pointer;
          font-family: inherit;
        }

        .segmented-options button.active {
          color: #806bc7;
          border-color: #aa98e6;
          background: #f5f2ff;
        }

        .quantity-option b {
          color: #806bc7;
          font-size: 13px;
        }

        .custom-quantity {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 12px;
          background: #faf9fc;
          border-radius: 11px;
        }

        .custom-quantity button {
          width: 30px;
          height: 30px;
          border: 1px solid #e8e3f1;
          border-radius: 9px;
          background: white;
          color: #806bc7;
          font-size: 18px;
          cursor: pointer;
        }

        .custom-quantity button:disabled {
          opacity: .35;
          cursor: not-allowed;
        }

        .custom-quantity strong {
          min-width: 35px;
          text-align: center;
          font-size: 19px;
          color: #514477;
        }

        .custom-quantity span {
          font-size: 11px;
          color: #aaa5b5;
        }

        .setup-start-button {
          width: 100%;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 18px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(110deg, #8975d0, #a18ce3);
          color: white;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          font-family: inherit;
          box-shadow: 0 7px 18px rgba(137,117,208,.2);
        }

        .setup-start-button:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .start-tip {
          text-align: center;
          color: #b48b8b;
          font-size: 10px;
        }

        @media (max-width: 480px) {
          .setup-section { padding: 14px; }
          .source-options { gap: 6px; }
          .source-option { padding: 11px 6px; }
          .source-option strong { font-size: 11px; }
          .source-option small { font-size: 9px; }
        }

        .mode-name-input {
          width: 100%;
          height: 42px;
          padding: 0 12px;
          border: 1px solid #e9e5f0;
          border-radius: 10px;
          background: #fff;
          color: #514c60;
          font-size: 13px;
          font-family: inherit;
          outline: none;
        }

        .mode-name-input:focus {
          border-color: #aa98e6;
        }

        .mode-name-tip {
          margin: 8px 0 0;
          color: #aaa5b5;
          font-size: 10px;
        }
      `})]})}function Vy(){const[o,s]=S.useState([]),[l,d]=S.useState(!1),[u,p]=S.useState(null),g=()=>{s(Ut())};S.useEffect(()=>{g()},[]);const f=()=>{if(o.length>=An){window.alert(`最多只能创建 ${An} 个记忆模式`);return}p(null),d(!0)},y=I=>{p(I),d(!0)},w=()=>{p(null),d(!1)},v=(I,O)=>{try{if(u){if(!Um(u.id,{name:I,config:O})){window.alert("保存失败，请重新尝试");return}}else if(!qm(I,O)){window.alert(`最多只能创建 ${An} 个记忆模式`);return}p(null),d(!1),g()}catch(Y){console.error("保存记忆模式失败：",Y),window.alert(Y instanceof Error?Y.message:"保存失败，请重新尝试")}},C=I=>{Ym(I)&&g()},D=I=>{if(o.length>=An){window.alert("最多只能保存 5 个记忆模式，请先删除一个模式。");return}Vm(I)&&g()},H=I=>{if(o.length<=1){window.alert("至少需要保留一个记忆模式。");return}window.confirm(`确定删除「${I.name}」吗？删除后无法恢复。`)&&(Qm(I.id),g())},_=I=>{const O=I.config;return O.source==="all"?"全部词库":O.source==="categories"?`选择分类 · ${O.categoryIds.length} 个`:O.source==="recent"?"最近新增":"未设置"};return l?i.jsx(Uy,{onBack:w,initialMode:u,onSave:v}):i.jsxs("div",{className:"memory-management-page",children:[i.jsxs("header",{className:"memory-header",children:[i.jsx("button",{className:"memory-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:i.jsx(zt,{size:19})}),i.jsxs("div",{children:[i.jsx("h1",{children:"记忆管理"}),i.jsx("p",{children:"管理不同场景下的单词记忆方式"})]})]}),i.jsxs("div",{className:"memory-count-card",children:[i.jsx("div",{className:"memory-count-icon",children:i.jsx(Oo,{size:22})}),i.jsxs("div",{className:"memory-count-info",children:[i.jsx("strong",{children:"我的记忆模式"}),i.jsx("span",{children:"可以根据不同学习目标创建专属模式"})]}),i.jsxs("div",{className:"memory-count-number",children:[i.jsx("strong",{children:o.length}),i.jsxs("span",{children:[" / ",An]})]})]}),i.jsxs("div",{className:"memory-list-heading",children:[i.jsx("h2",{children:"已保存的模式"}),i.jsxs("span",{children:[o.length," 个模式"]})]}),i.jsx("div",{className:"memory-mode-list",children:o.map(I=>i.jsxs("section",{className:`memory-mode-card ${I.isDefault?"default-mode":""}`,children:[i.jsxs("div",{className:"memory-mode-top",children:[i.jsxs("div",{className:"memory-mode-title",children:[i.jsx("div",{className:"memory-mode-icon",children:i.jsx(Oo,{size:19})}),i.jsxs("div",{children:[i.jsx("h3",{children:I.name}),I.isDefault&&i.jsxs("span",{className:"default-label",children:[i.jsx(dn,{size:12}),"当前默认模式"]})]})]}),!I.isDefault&&i.jsxs("button",{className:"set-default-button",onClick:()=>C(I.id),children:[i.jsx(qo,{size:14}),"设为默认"]})]}),i.jsxs("div",{className:"memory-mode-details",children:[i.jsxs("div",{className:"memory-detail-item",children:[i.jsx(un,{size:14}),i.jsx("span",{children:_(I)})]}),i.jsxs("div",{className:"memory-detail-item",children:[I.config.mode==="image"?i.jsx(dr,{size:14}):i.jsx(yp,{size:14}),i.jsx("span",{children:I.config.mode==="image"?"图片记忆":"英文记忆"})]}),i.jsxs("div",{className:"memory-detail-item",children:[I.config.order==="random"?i.jsx(rl,{size:14}):i.jsx(wp,{size:14}),i.jsx("span",{children:I.config.order==="random"?"随机学习":"顺序学习"})]}),i.jsxs("div",{className:"memory-detail-item",children:[i.jsx(dn,{size:14}),i.jsx("span",{children:I.config.useDailyTarget?"跟随每日目标":`自定义 ${I.config.customCount} 个`})]})]}),I.config.source==="recent"&&i.jsx("div",{className:"memory-recent-info",children:I.config.recentStartDate||I.config.recentEndDate?`日期范围：${I.config.recentStartDate||"不限"} 至 ${I.config.recentEndDate||"不限"}`:`最近新增 ${I.config.recentCount} 个单词`}),i.jsxs("div",{className:"memory-mode-actions",children:[i.jsxs("button",{onClick:()=>y(I),children:[i.jsx(xg,{size:15}),"编辑"]}),i.jsxs("button",{onClick:()=>D(I.id),disabled:o.length>=An,children:[i.jsx(fp,{size:15}),"复制"]}),i.jsxs("button",{className:"delete-mode-button",onClick:()=>H(I),disabled:o.length<=1,children:[i.jsx(Uo,{size:15}),"删除"]})]})]},I.id))}),i.jsxs("button",{className:"create-memory-button",onClick:f,disabled:o.length>=An,children:[i.jsx(ur,{size:19}),o.length>=An?"已达到 5 个模式上限":"新建记忆模式"]}),i.jsx("p",{className:"memory-bottom-tip",children:"每个记忆模式都可以独立设置学习范围、记忆方式和学习数量。"}),i.jsx("style",{children:`
        .memory-management-page {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding: 2px 0 30px;
          color: #302d40;
        }

        .memory-management-page * {
          box-sizing: border-box;
        }

        .memory-header {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 22px;
        }

        .memory-back-button {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #eeeaf5;
          border-radius: 12px;
          background: white;
          color: #777187;
          cursor: pointer;
        }

        .memory-header h1 {
          margin: 0;
          font-size: 20px;
          font-weight: 800;
        }

        .memory-header p {
          margin: 5px 0 0;
          color: #aaa5b7;
          font-size: 11px;
        }

        .memory-count-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 17px;
          margin-bottom: 24px;
          border: 1px solid #eeeaf5;
          border-radius: 16px;
          background: white;
          box-shadow: 0 4px 16px rgba(50,40,80,.025);
        }

        .memory-count-icon {
          width: 43px;
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #f1edff;
          color: #8975d0;
        }

        .memory-count-info {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 5px;
          min-width: 0;
        }

        .memory-count-info strong {
          color: #393548;
          font-size: 13px;
        }

        .memory-count-info span {
          color: #aaa5b5;
          font-size: 10px;
        }

        .memory-count-number {
          color: #aaa5b5;
          font-size: 12px;
        }

        .memory-count-number strong {
          color: #8975d0;
          font-size: 23px;
        }

        .memory-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .memory-list-heading h2 {
          margin: 0;
          font-size: 14px;
          color: #393548;
        }

        .memory-list-heading span {
          font-size: 11px;
          color: #aaa5b5;
        }

        .memory-mode-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .memory-mode-card {
          padding: 16px;
          border: 1px solid #eeeaf5;
          border-radius: 16px;
          background: white;
          box-shadow: 0 4px 16px rgba(50,40,80,.025);
        }

        .memory-mode-card.default-mode {
          border-color: #b6a7e8;
          background: #fdfcff;
        }

        .memory-mode-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .memory-mode-title {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .memory-mode-icon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 11px;
          background: #f2efff;
          color: #8975d0;
        }

        .memory-mode-title h3 {
          margin: 0;
          font-size: 14px;
          color: #393548;
        }

        .default-label {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          margin-top: 5px;
          color: #7e6ac2;
          font-size: 10px;
        }

        .set-default-button {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 9px;
          flex-shrink: 0;
          border: 1px solid #eeeaf5;
          border-radius: 8px;
          background: white;
          color: #8975d0;
          font-size: 10px;
          cursor: pointer;
        }

        .memory-mode-details {
          display: flex;
          flex-wrap: wrap;
          gap: 9px 14px;
          margin-top: 15px;
          padding: 12px 0;
          border-top: 1px solid #f1eef5;
          border-bottom: 1px solid #f1eef5;
        }

        .memory-detail-item {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #8c8799;
          font-size: 10px;
        }

        .memory-detail-item svg {
          color: #9b89d6;
        }

        .memory-recent-info {
          margin-top: 10px;
          color: #9992a8;
          font-size: 10px;
        }

        .memory-mode-actions {
          display: flex;
          gap: 8px;
          margin-top: 12px;
        }

        .memory-mode-actions button {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 9px 5px;
          border: 1px solid #eeeaf5;
          border-radius: 9px;
          background: white;
          color: #777187;
          font-size: 11px;
          cursor: pointer;
        }

        .memory-mode-actions button:disabled {
          opacity: .35;
          cursor: not-allowed;
        }

        .memory-mode-actions .delete-mode-button {
          color: #d17d83;
        }

        .create-memory-button {
          width: 100%;
          height: 49px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 17px;
          border: 1px dashed #a895e5;
          border-radius: 13px;
          background: #faf8ff;
          color: #806bc7;
          font-size: 13px;
          font-weight: 650;
          cursor: pointer;
        }

        .create-memory-button:disabled {
          border-color: #e7e3ed;
          background: #f8f7fa;
          color: #aaa5b5;
          cursor: not-allowed;
        }

        .memory-bottom-tip {
          margin: 13px 0 0;
          text-align: center;
          color: #aaa5b5;
          font-size: 10px;
          line-height: 1.7;
        }
      `})]})}const Yy={high:"常用",medium:"不常用",low:"生僻"},Qy=`
.wd-page {
  min-height: 100%;
  padding-bottom: 40px;
  background: #f6f7f9;
  color: #252a34;
}

.wd-page,
.wd-page * {
  box-sizing: border-box;
}

.wd-header {
  height: 58px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 28px;
  background: #fff;
  border-bottom: 1px solid #edf0f3;
}

.wd-back-button {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 7px;
  padding: 8px 0;
  border: 0;
  background: transparent;
  color: #687181;
  font-size: 14px;
  cursor: pointer;
  transition: color .2s;
}

.wd-back-button:hover {
  color: #3869d4;
}

.wd-header-title {
  margin: 0;
  color: #303744;
  font-size: 16px;
  font-weight: 600;
}

.wd-header-placeholder {
  justify-self: end;
}

.wd-main {
  width: min(100% - 40px, 850px);
  margin: 28px auto 0;
}

/* 顶部单词信息 */

.wd-word-card {
  position: relative;
  overflow: hidden;
  padding: 28px 30px 24px;
  background: #fff;
  border: 1px solid #edf0f4;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(30,45,75,.035);
}

.wd-word-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.wd-word-main {
  min-width: 0;
}

.wd-word-title {
  margin: 0;
  color: #202938;
  font-size: 36px;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -.8px;
  overflow-wrap: anywhere;
}

.wd-pronunciation {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 12px;
}

.wd-phonetic {
  color: #788294;
  font-size: 15px;
}

.wd-pronunciation-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border: 1px solid #e5ebf8;
  border-radius: 20px;
  background: #f4f7ff;
  color: #4771c9;
  font-size: 12px;
  cursor: pointer;
  transition: all .2s;
}

.wd-pronunciation-button:hover {
  background: #eaf0ff;
  border-color: #cbd8f5;
}

.wd-pronunciation-button:disabled {
  opacity: .65;
  cursor: wait;
}

.wd-word-divider {
  height: 1px;
  margin: 22px 0 17px;
  background: #edf0f4;
}

.wd-word-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.wd-pos-tag,
.wd-favorite-tag,
.wd-normal-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 500;
}

.wd-pos-tag {
  background: #f0f3f8;
  color: #657184;
}

.wd-favorite-tag {
  background: #fff7e8;
  color: #d69b37;
}

.wd-normal-tag {
  background: #f5f6f8;
  color: #9098a5;
}

.wd-favorite-status {
  flex-shrink: 0;
  margin-left: auto;
}

.wd-frequency-tag {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
}

.wd-frequency-high {
  background: #eaf7ef;
  color: #399568;
}

.wd-frequency-medium {
  background: #fff5e7;
  color: #c58b36;
}

.wd-frequency-low {
  background: #f1f2f5;
  color: #7f8795;
}

.wd-word-meaning {
  margin: 13px 0 0;
  color: #343d4c;
  font-size: 16px;
  line-height: 1.8;
  font-weight: 500;
}

/* Segment */

.wd-detail-area {
  margin-top: 22px;
}

.wd-segment {
  width: fit-content;
  max-width: 100%;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px;
  overflow-x: auto;
  background: #e9edf2;
  border: 1px solid #e5e9ef;
  border-radius: 12px;
  scrollbar-width: none;
}

.wd-segment::-webkit-scrollbar {
  display: none;
}

.wd-segment-button {
  min-height: 39px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 0 20px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: #7b8492;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color .2s, background .2s, box-shadow .2s;
}

.wd-segment-button:hover {
  color: #45546a;
}

.wd-segment-button.active {
  background: #fff;
  color: #3869ca;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(35,50,75,.08);
}

.wd-tab-count {
  min-width: 19px;
  height: 19px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
  border-radius: 10px;
  background: #edf2ff;
  color: #5278c9;
  font-size: 11px;
  font-weight: 600;
}

/* 内容面板 */

.wd-panel {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 17px;
  animation: wd-fade-in .22s ease;
}

@keyframes wd-fade-in {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 基本信息卡片 */

.wd-info-card {
  padding: 22px 24px;
  background: #fff;
  border: 1px solid #edf0f4;
  border-radius: 15px;
  box-shadow: 0 3px 12px rgba(30,45,75,.025);
}

.wd-section-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 17px;
}

.wd-section-icon {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
}

.wd-icon-purple {
  background: #f3efff;
  color: #9478d4;
}

.wd-icon-yellow {
  background: #fff7e7;
  color: #d9a13d;
}

.wd-icon-orange {
  background: #fff1e8;
  color: #d58a56;
}

.wd-icon-gray {
  background: #f0f2f5;
  color: #7e8998;
}

/* 图片：有图片才显示 */

.wd-image-wrapper {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  overflow: hidden;
  border: 1px solid #edf0f4;
  border-radius: 15px;
  background: #fff;
}

.wd-word-image {
  display: block;
  max-width: 100%;
  max-height: 320px;
  object-fit: contain;
  border-radius: 8px;
}

/* 信息内容 */

.wd-info-content {
  min-height: 45px;
  display: flex;
  align-items: center;
  padding: 13px 15px;
  border-radius: 10px;
  background: #f8f9fb;
  color: #596476;
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.wd-hint-content {
  color: #8066bd;
  background: #f8f5ff;
}

/* 例句 */

.wd-example-card {
  padding: 16px 17px;
  border-radius: 11px;
  background: #f8f9fc;
}

.wd-example-english {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
}

.wd-example-english p {
  margin: 0;
  color: #303b4d;
  font-size: 15px;
  line-height: 1.7;
}

.wd-example-chinese {
  margin: 9px 0 0;
  color: #8993a2;
  font-size: 13px;
  line-height: 1.7;
}

.wd-small-audio {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 9px;
  background: #edf2ff;
  color: #5c7fca;
  cursor: pointer;
  transition: all .2s;
}

.wd-small-audio:hover {
  background: #dfe8ff;
  color: #345fb6;
}

/* 情景对话 */

.wd-conversation-panel {
  gap: 15px;
}

.wd-conversation-toolbar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -2px;
}

.wd-translation-toggle {
  padding: 6px 2px;
  border: 0;
  background: transparent;
  color: #5278c9;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color .2s;
}

.wd-translation-toggle:hover {
  color: #315eb5;
}

.wd-conversation-list {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.wd-scene-card {
  padding: 23px 24px;
  border: 1px solid #edf0f4;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 3px 12px rgba(30,45,75,.025);
}

.wd-scene-heading {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 11px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #edf0f4;
}

.wd-scene-number {
  padding: 5px 9px;
  border-radius: 6px;
  background: #eef3ff;
  color: #6685cb;
  font-size: 11px;
  font-weight: 600;
}

.wd-scene-heading h3 {
  margin: 0;
  color: #303b4b;
  font-size: 16px;
  font-weight: 600;
}

.wd-dialogue-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.wd-dialogue-item {
  padding: 17px 18px;
  border: 1px solid #eef1f5;
  border-radius: 12px;
  background: #fbfcfd;
}

.wd-dialogue-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.wd-speaker {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 7px;
  background: #edf3ff;
  color: #5579c4;
  font-size: 12px;
  font-weight: 600;
}

.wd-dialogue-english {
  margin: 0;
  color: #303b4b;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.wd-dialogue-phonetic {
  margin: 7px 0 0;
  color: #929baa;
  font-size: 13px;
  line-height: 1.7;
}

.wd-dialogue-hint {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
  color: #8a70c2;
  font-size: 13px;
  line-height: 1.7;
}

.wd-dialogue-hint span {
  padding: 3px 7px;
  border-radius: 5px;
  background: #f3efff;
  font-size: 11px;
  font-weight: 600;
}

.wd-dialogue-chinese {
  margin: 10px 0 0;
  color: #778293;
  font-size: 13px;
  line-height: 1.8;
}

/* 联读规则 */

.wd-linking-box {
  margin-top: 15px;
  padding: 13px 14px;
  border-radius: 10px;
  background: #f1f7f5;
}

.wd-linking-heading {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 10px;
  color: #4f9479;
  font-size: 12px;
  font-weight: 600;
}

.wd-linking-rule + .wd-linking-rule {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #e0eee8;
}

.wd-linking-text {
  margin: 0;
  color: #477d68;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.7;
}

.wd-linking-description {
  margin: 4px 0 0;
  color: #789488;
  font-size: 12px;
  line-height: 1.7;
}

.wd-empty-content {
  padding: 16px;
  border-radius: 9px;
  background: #f8f9fb;
  color: #a1a9b5;
  font-size: 13px;
  text-align: center;
}

.wd-empty-conversation {
  min-height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  border: 1px dashed #dfe4ec;
  border-radius: 15px;
  background: #fff;
  text-align: center;
}

.wd-empty-conversation-icon {
  width: 62px;
  height: 62px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  background: #f0f4ff;
  color: #829bd2;
}

.wd-empty-conversation h3 {
  margin: 16px 0 0;
  color: #536074;
  font-size: 15px;
  font-weight: 600;
}

.wd-empty-conversation p {
  margin: 8px 0 0;
  color: #a0a8b5;
  font-size: 13px;
}

/* 手机端 */

@media (max-width: 640px) {
  .wd-header {
    height: 54px;
    padding: 0 16px;
  }

  .wd-main {
    width: calc(100% - 28px);
    margin-top: 17px;
  }

  .wd-word-card {
    padding: 21px 19px;
    border-radius: 15px;
  }

  .wd-word-title {
    font-size: 30px;
  }

  .wd-word-meaning {
    font-size: 15px;
  }

  .wd-detail-area {
    margin-top: 17px;
  }

  .wd-segment {
    width: 100%;
  }

  .wd-segment-button {
    flex: 1;
    padding: 0 12px;
    font-size: 13px;
  }

  .wd-info-card {
    padding: 18px 17px;
  }

  .wd-scene-card {
    padding: 18px 15px;
  }

  .wd-dialogue-item {
    padding: 14px 13px;
  }

  .wd-dialogue-english {
    font-size: 15px;
  }
}

@media (max-width: 380px) {
  .wd-word-title {
    font-size: 27px;
  }

  .wd-pronunciation {
    gap: 8px;
  }

  .wd-segment-button {
    gap: 5px;
    padding: 0 9px;
    font-size: 12px;
  }
}
`;function Ky({word:o,onBack:s}){var O,Y;const[l,d]=S.useState("basic"),[u,p]=S.useState(!1),[g,f]=S.useState(o.audioUrl),[y,w]=S.useState(!1),v=S.useRef(!1);S.useEffect(()=>{f(o.audioUrl)},[o.wordId,o.audioUrl]);function C(V){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const P=new SpeechSynthesisUtterance(V);P.lang="en-US",P.rate=.85;const M=window.speechSynthesis.getVoices().find(U=>U.lang.toLowerCase()==="en-us");M&&(P.voice=M),window.speechSynthesis.speak(P)}function D(V){return new Promise(P=>{const K=new Audio(V);K.onerror=()=>{P(!1)},K.play().then(()=>{P(!0)}).catch(()=>{P(!1)})})}async function H(){if(!v.current){v.current=!0,w(!0);try{if(g){if(await D(g))return;f(void 0)}const V=await Sp(o.word),P=V==null?void 0:V.audioUrl;if(!P){C(o.word);return}if(!await D(P)){C(o.word);return}f(P);try{await pr(o.wordId,{data:{audioUrl:P}})}catch(M){console.error("缓存单词发音失败：",M)}}catch(V){console.error("获取单词发音失败：",V),C(o.word)}finally{v.current=!1,w(!1)}}}function _(){o.example&&C(o.example)}function I(V){C(V)}return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:Qy}),i.jsxs("div",{className:"wd-page",children:[i.jsxs("header",{className:"wd-header",children:[i.jsxs("button",{type:"button",className:"wd-back-button",onClick:s,"aria-label":"返回",children:[i.jsx(zt,{size:19}),i.jsx("span",{children:"返回"})]}),i.jsx("h2",{className:"wd-header-title",children:"单词详情"}),i.jsx("div",{className:"wd-header-placeholder"})]}),i.jsxs("main",{className:"wd-main",children:[i.jsxs("section",{className:"wd-word-card",children:[i.jsxs("div",{className:"wd-word-card-top",children:[i.jsxs("div",{className:"wd-word-main",children:[i.jsx("h1",{className:"wd-word-title",children:o.word}),i.jsxs("div",{className:"wd-pronunciation",children:[i.jsx("span",{className:"wd-phonetic",children:o.phonetic||"暂无音标"}),i.jsxs("button",{type:"button",className:"wd-pronunciation-button",onClick:H,disabled:y,"aria-label":"播放美式发音","aria-busy":y,children:[i.jsx(Ln,{size:17}),i.jsx("span",{children:y?"正在获取发音...":"美式发音"})]})]})]}),i.jsx("div",{className:"wd-favorite-status",children:o.isFavorite?i.jsxs("span",{className:"wd-favorite-tag",children:[i.jsx(qo,{size:14,fill:"currentColor"}),"已收藏"]}):i.jsx("span",{className:"wd-normal-tag",children:"未收藏"})})]}),i.jsx("div",{className:"wd-word-divider"}),i.jsxs("div",{className:"wd-word-meta",children:[o.partOfSpeech&&i.jsx("span",{className:"wd-pos-tag",children:o.partOfSpeech}),o.frequencyLevel&&i.jsx("span",{className:`wd-frequency-tag wd-frequency-${o.frequencyLevel}`,children:Yy[o.frequencyLevel]})]}),i.jsx("p",{className:"wd-word-meaning",children:o.meaning||"暂无中文释义"})]}),i.jsxs("section",{className:"wd-detail-area",children:[i.jsxs("div",{className:"wd-segment",children:[i.jsxs("button",{type:"button",className:`wd-segment-button ${l==="basic"?"active":""}`,onClick:()=>d("basic"),children:[i.jsx(un,{size:16}),i.jsx("span",{children:"基本信息"})]}),i.jsxs("button",{type:"button",className:`wd-segment-button ${l==="conversation"?"active":""}`,onClick:()=>d("conversation"),children:[i.jsx(zu,{size:16}),i.jsx("span",{children:"情景对话"}),(O=o.conversations)!=null&&O.length?i.jsx("span",{className:"wd-tab-count",children:o.conversations.length}):null]})]}),l==="basic"&&i.jsxs("div",{className:"wd-panel",children:[typeof o.image=="string"&&o.image.trim()!==""&&i.jsx("div",{className:"wd-image-wrapper",children:i.jsx("img",{src:o.image,alt:o.word,className:"wd-word-image",onError:V=>{var P;(P=V.currentTarget.parentElement)==null||P.remove()}})}),i.jsxs("section",{className:"wd-info-card",children:[i.jsxs("div",{className:"wd-section-heading",children:[i.jsx("div",{className:"wd-section-icon wd-icon-purple",children:i.jsx(gg,{size:18})}),i.jsx("div",{children:i.jsx("h3",{children:"中文谐音"})})]}),i.jsx("div",{className:"wd-info-content wd-hint-content",children:o.pronunciationHint||"还没有录入中文谐音"})]}),i.jsxs("section",{className:"wd-info-card",children:[i.jsxs("div",{className:"wd-section-heading",children:[i.jsx("div",{className:"wd-section-icon wd-icon-yellow",children:i.jsx(xp,{size:18})}),i.jsx("div",{children:i.jsx("h3",{children:"记忆提示"})})]}),i.jsx("div",{className:"wd-info-content",children:o.visualHint||"还没有录入记忆提示"})]}),i.jsxs("section",{className:"wd-info-card",children:[i.jsxs("div",{className:"wd-section-heading",children:[i.jsx("div",{className:"wd-section-icon wd-icon-orange",children:i.jsx(un,{size:18})}),i.jsx("div",{children:i.jsx("h3",{children:"常用例句"})})]}),o.example?i.jsxs("div",{className:"wd-example-card",children:[i.jsxs("div",{className:"wd-example-english",children:[i.jsx("p",{children:o.example}),i.jsx("button",{type:"button",className:"wd-small-audio",onClick:_,"aria-label":"播放例句",children:i.jsx(Ln,{size:17})})]}),o.exampleTranslation&&i.jsx("p",{className:"wd-example-chinese",children:o.exampleTranslation})]}):i.jsx("div",{className:"wd-info-content",children:"暂无常用例句"})]}),i.jsxs("section",{className:"wd-info-card",children:[i.jsxs("div",{className:"wd-section-heading",children:[i.jsx("div",{className:"wd-section-icon wd-icon-gray",children:i.jsx(vg,{size:18})}),i.jsx("div",{children:i.jsx("h3",{children:"我的备注"})})]}),i.jsx("div",{className:"wd-info-content",children:o.notes||"还没有添加备注"})]})]}),l==="conversation"&&i.jsx("div",{className:"wd-panel wd-conversation-panel",children:(Y=o.conversations)!=null&&Y.length?i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"wd-conversation-toolbar",children:i.jsx("button",{type:"button",className:"wd-translation-toggle",onClick:()=>p(V=>!V),children:u?"隐藏中文":"显示中文"})}),i.jsx("div",{className:"wd-conversation-list",children:o.conversations.map((V,P)=>{var K;return i.jsxs("section",{className:"wd-scene-card",children:[i.jsxs("div",{className:"wd-scene-heading",children:[i.jsxs("span",{className:"wd-scene-number",children:["场景 ",String(P+1).padStart(2,"0")]}),i.jsx("h3",{children:V.scene||`场景 ${P+1}`})]}),(K=V.dialogue)!=null&&K.length?i.jsx("div",{className:"wd-dialogue-list",children:V.dialogue.map((M,U)=>{var q;return i.jsxs("div",{className:"wd-dialogue-item",children:[i.jsxs("div",{className:"wd-dialogue-top",children:[i.jsx("span",{className:"wd-speaker",children:M.speaker||"对话"}),i.jsx("button",{type:"button",className:"wd-small-audio",onClick:()=>I(M.english),"aria-label":`播放对话：${M.english}`,children:i.jsx(Ln,{size:17})})]}),i.jsx("p",{className:"wd-dialogue-english",children:M.english}),M.phonetic&&i.jsx("p",{className:"wd-dialogue-phonetic",children:M.phonetic}),u&&M.pronunciationHint&&i.jsxs("div",{className:"wd-dialogue-hint",children:[i.jsx("span",{children:"谐音"}),M.pronunciationHint]}),u&&M.chinese&&i.jsx("p",{className:"wd-dialogue-chinese",children:M.chinese}),(q=M.linking)!=null&&q.length?i.jsxs("div",{className:"wd-linking-box",children:[i.jsxs("div",{className:"wd-linking-heading",children:[i.jsx(yg,{size:15}),i.jsx("span",{children:"联读规则"})]}),M.linking.map((W,$)=>i.jsxs("div",{className:"wd-linking-rule",children:[i.jsx("p",{className:"wd-linking-text",children:W.text}),i.jsx("p",{className:"wd-linking-description",children:W.rule})]},$))]}):null]},U)})}):i.jsx("div",{className:"wd-empty-content",children:"暂无对话内容"})]},P)})})]}):i.jsxs("div",{className:"wd-empty-conversation",children:[i.jsx("div",{className:"wd-empty-conversation-icon",children:i.jsx(zu,{size:32})}),i.jsx("h3",{children:"暂无情景对话"}),i.jsx("p",{children:"这个单词还没有添加情景对话内容"})]})})]})]})]})]})}const Fu=["dictionaryName","dictionaryType","word","phonetic","meaning","partOfSpeech","example","exampleTranslation","audioUrl","meanings","synonyms","antonyms","pronunciationHint","visualHint","notes","categories"];function Jy(){return{dictionaryName:"",dictionaryType:"",word:"",phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:"",audioUrl:"",meanings:"",synonyms:"",antonyms:"",pronunciationHint:"",visualHint:"",notes:"",categories:""}}function ll(o){return o==null?"":String(o).trim()}function Ao(o,s){return o.trim()?JSON.parse(o):s}function Gy(o){const s=[];let l=[],d="",u=!1;for(let p=0;p<o.length;p++){const g=o[p],f=o[p+1];if(u){g==='"'&&f==='"'?(d+='"',p++):g==='"'?u=!1:d+=g;continue}if(g==='"'){u=!0;continue}if(g===","){l.push(d),d="";continue}if(g===`
`){l.push(d),s.push(l),l=[],d="";continue}if(g==="\r"){f===`
`&&p++,l.push(d),s.push(l),l=[],d="";continue}d+=g}if(u)throw new Error("CSV 文件存在未闭合的双引号");return(d!==""||l.length>0)&&(l.push(d),s.push(l)),s.filter(p=>p.some(g=>g.trim()!==""))}function Xy(o){const s=o.replace(/^\uFEFF/,""),l=Gy(s);if(l.length<2)throw new Error("CSV 文件没有有效的数据行");const d=l[0].map(p=>ll(p));if(!d.includes("word"))throw new Error("CSV 文件缺少必需字段：word");const u=[];for(let p=1;p<l.length;p++){const g=l[p],f=Jy();d.forEach((y,w)=>{if(y in f){const v=y;f[v]=ll(g[w]??"")}}),u.push(f)}return{headers:d,records:u,totalRows:u.length}}async function Bp(o){if(!o.name.toLowerCase().endsWith(".csv"))throw new Error("请选择 CSV 文件");const s=await o.text();return Xy(s)}function Eo(o,s,l,d){if(o.trim())try{JSON.parse(o)}catch{d.push({rowNumber:s,field:l,message:`${l} 不是有效的 JSON 格式`})}}function Lo(o,s,l,d){if(o.trim())try{const u=JSON.parse(o);Array.isArray(u)||d.push({rowNumber:s,field:l,message:`${l} 必须是 JSON 数组`})}catch{}}function Zy(o,s){const l=[];return ll(o.word)||l.push({rowNumber:s,field:"word",message:"单词不能为空"}),o.dictionaryType&&o.dictionaryType!=="personal"&&o.dictionaryType!=="topic"&&l.push({rowNumber:s,field:"dictionaryType",message:"词库类型只能是 personal 或 topic"}),Eo(o.meanings,s,"meanings",l),Eo(o.synonyms,s,"synonyms",l),Eo(o.antonyms,s,"antonyms",l),Eo(o.categories,s,"categories",l),Lo(o.meanings,s,"meanings",l),Lo(o.synonyms,s,"synonyms",l),Lo(o.antonyms,s,"antonyms",l),Lo(o.categories,s,"categories",l),l}function Mp(o){return o.flatMap((s,l)=>Zy(s,l+2))}function Op(o){return{...o,meanings:Ao(o.meanings,[]),synonyms:Ao(o.synonyms,[]),antonyms:Ao(o.antonyms,[]),categories:Ao(o.categories,[])}}function cl(o){return typeof o!="string"?"":o.trim().toLocaleLowerCase()}function Vn(o){return o==null?!0:typeof o=="string"?o.trim()==="":Array.isArray(o)?o.length===0:!1}function ex(o,s){return Object.entries(s).some(([l,d])=>Vn(o[l])&&!Vn(d))}function nx(o,s){const l={...o};return Object.keys(s).forEach(d=>{Vn(o[d])&&!Vn(s[d])&&(l[d]=s[d])}),l}function tx(o,s=[]){const l=Mp(o),d=new Set(l.map(f=>f.rowNumber)),u=new Set(s.map(cl).filter(Boolean));let p=0,g=0;return o.forEach((f,y)=>{if(d.has(y+2))return;const w=cl(f.word);w&&(u.has(w)?g++:(p++,u.add(w)))}),{total:o.length,valid:o.length-d.size,invalid:d.size,newWords:p,duplicateWords:g,errors:l}}function ix(o){const s=Op(o);if(typeof s.word!="string"||!s.word.trim())throw new Error("单词不能为空");return{word:s.word.trim(),phonetic:s.phonetic,meaning:s.meaning,partOfSpeech:s.partOfSpeech,example:s.example,exampleTranslation:s.exampleTranslation,audioUrl:s.audioUrl||void 0,meanings:s.meanings,synonyms:s.synonyms,antonyms:s.antonyms}}function rx(o,s){const l={};return Vn(o.pronunciationHint)&&!Vn(s.pronunciationHint)&&(l.pronunciationHint=s.pronunciationHint),Vn(o.visualHint)&&!Vn(s.visualHint)&&(l.visualHint=s.visualHint),Vn(o.notes)&&!Vn(s.notes)&&(l.notes=s.notes),l}async function qu(o,s,l){if(!o)return!1;const d=o,u=s,p=ex(d,u),g=rx(o,l),f=Object.keys(g).length>0;if(!p&&!f)return!1;const y=nx(d,u);return await pr(o.wordId,{data:y,...g}),!0}async function ox(o,s){const d=Op(s).categories;if(!Array.isArray(d)||d.length===0)return;let u=await nt();const p=await gr(o),g=new Set(p.map(f=>f.categoryId));for(const f of d){if(!f||typeof f.name!="string")continue;const y=f.name.trim();if(!y)continue;let w=u.find(v=>typeof v.name=="string"&&v.name.trim().toLocaleLowerCase()===y.toLocaleLowerCase());if(!w)try{w=await wl({name:y}),u.push(w)}catch{if(u=await nt(),w=u.find(v=>typeof v.name=="string"&&v.name.trim().toLocaleLowerCase()===y.toLocaleLowerCase()),!w)throw new Error(`分类创建失败：${y}`)}g.has(w.categoryId)||(await ml(o,w.categoryId,f.level||"common"),g.add(w.categoryId))}}async function sx(o){if(o.target.type==="personal"){const l=await En(o.target.dictionaryId);if(!l)throw new Error("目标个人词库不存在");if(l.status!=="active")throw new Error("目标词库已停用，不能导入");return l.id}if(typeof o.target.name!="string"||!o.target.name.trim())throw new Error("新词库名称不能为空");return(await hl({name:o.target.name.trim(),description:o.target.description})).id}async function Wp(o,s){const l=Mp(o),d=new Set(l.map(v=>v.rowNumber)),u=await sx(s);let p=0,g=0,f=0,y=0,w=0;for(let v=0;v<o.length;v++){const C=o[v],D=v+2;if(d.has(D)){y++;continue}try{const H=ix(C);if(!cl(H.word)){y++;continue}let I=await mi(u,H.word.trim()),O;if(I){const Y=await qu(I,H,C);O=I.wordId,Y?g++:f++}else{const Y=await gl({data:H,dictionaryId:u});if(I=await mi(u,H.word.trim()),!I)throw new Error("单词写入后无法读取");O=I.wordId,Y==="added"?p++:await qu(I,H,C)?g++:f++}s.importCategories&&await ox(O,C)}catch(H){w++,l.push({rowNumber:D,field:"",message:H instanceof Error?H.message:"导入失败"})}}return{dictionaryId:u,total:o.length,added:p,merged:g,duplicated:f,skipped:y,failed:w,errors:l}}function Uu(o){if(o==null)return"";const s=String(o);return/[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}function ax(o){const s=Fu.join(","),l=o.map(d=>Fu.map(u=>{const p=d[u];return Uu(u==="meanings"||u==="synonyms"||u==="antonyms"||u==="categories"?typeof p=="string"?p:JSON.stringify(p??[]):p)}).join(","));return[s,...l].join(`\r
`)}function lx(o){const s=ax(o);return new Blob(["\uFEFF",s],{type:"text/csv;charset=utf-8;"})}function cx(o,s){const l=lx(o),d=URL.createObjectURL(l),u=document.createElement("a");u.href=d,u.download=s.toLowerCase().endsWith(".csv")?s:`${s}.csv`,document.body.appendChild(u),u.click(),document.body.removeChild(u),URL.revokeObjectURL(d)}async function dx(o){const s=await gr(o),l=await nt();return s.flatMap(d=>{const u=l.find(p=>p.categoryId===d.categoryId);return u?[{name:u.name,level:d.level}]:[]})}async function ux(o,s,l){const d=o,u=await dx(o.wordId);return{dictionaryName:s,dictionaryType:l,word:d.word,phonetic:d.phonetic,meaning:d.meaning,partOfSpeech:d.partOfSpeech,example:d.example??"",exampleTranslation:d.exampleTranslation??"",audioUrl:d.audioUrl||"",meanings:JSON.stringify(d.meanings??[]),synonyms:JSON.stringify(d.synonyms??[]),antonyms:JSON.stringify(d.antonyms??[]),pronunciationHint:o.pronunciationHint??"",visualHint:o.visualHint??"",notes:o.notes??"",categories:JSON.stringify(u)}}function px(o){return`${o.trim().replace(/[\\/:*?"<>|]/g,"_")||"words"}_${Date.now()}.csv`}async function Ga(o,s){const l=await St(),d=new Map(l.map(f=>[f.id,f]));let u=[],p="words";if(o==="dictionary"){if(!s)throw new Error("请指定要导出的词库");const f=await En(s);if(!f)throw new Error("指定的词库不存在");u=await yi(s),p=f.name}if(o==="category"){if(!s)throw new Error("请指定要导出的分类");const f=await Ip(s);if(!f)throw new Error("指定的分类不存在");const y=await Ft(),w=[];for(const v of y)(await gr(v.wordId)).some(D=>D.categoryId===s)&&w.push(v);u=w,p=f.name}o==="all"&&(u=await Ft(),p="全部自有词库");const g=[];for(const f of u){const y=d.get(f.dictionaryId);y&&g.push(await ux(f,y.name,y.type))}if(g.length===0)throw new Error("没有可导出的单词");cx(g,px(p))}function hx({onBack:o}){const s=S.useRef(null),[l,d]=S.useState("import"),[u,p]=S.useState(!1),[g,f]=S.useState(""),[y,w]=S.useState(""),[v,C]=S.useState([]),[D,H]=S.useState([]),[_,I]=S.useState("personal"),[O,Y]=S.useState("personal"),[V,P]=S.useState(""),[K,M]=S.useState(""),[U,q]=S.useState(!0),[W,$]=S.useState(null),[J,ne]=S.useState([]),[re,he]=S.useState(null),[te,se]=S.useState("personal"),[fe,X]=S.useState(""),[z,F]=S.useState("dictionary");S.useEffect(()=>{j()},[]);async function j(){try{const[T,oe]=await Promise.all([St(),nt()]),ge=T.filter(ve=>ve.status==="active");C(ge),H(oe),ge.some(ve=>ve.id===te)||se("personal")}catch(T){console.error(T),w("加载词库和分类失败")}}async function m(T){var ge;const oe=(ge=T.target.files)==null?void 0:ge[0];if(oe){if(w(""),f(""),he(null),ne([]),$(oe),!oe.name.toLowerCase().endsWith(".csv")){w("请选择 CSV 格式文件");return}p(!0);try{const ve=await Bp(oe),ie=await tx(ve.records);ne(ve.records),he(ie)}catch(ve){console.error(ve),w(ve instanceof Error?ve.message:"CSV 文件解析失败")}finally{p(!1)}}}async function A(){if(!re||!W||re.valid===0){w("请先选择有效的 CSV 文件");return}if(_==="new"&&!V.trim()){w("请输入新词库名称");return}if(_==="existing"&&!O){w("请选择目标词库");return}p(!0),w(""),f("");try{const T=_==="new"?{type:"topic",name:V.trim(),description:K.trim()}:{type:"personal",dictionaryId:_==="personal"?"personal":O};await Wp(J,{target:T,importCategories:U}),f("CSV 导入成功"),$(null),ne([]),he(null),s.current&&(s.current.value=""),window.dispatchEvent(new Event("qingxue:words-change")),await j()}catch(T){console.error(T),w(T instanceof Error?T.message:"CSV 导入失败")}finally{p(!1)}}async function L(){p(!0),w(""),f("");try{z==="all"?await Ga("all"):z==="category"?await Ga("category",fe):await Ga("dictionary",te),f("CSV 导出成功")}catch(T){console.error(T),w(T instanceof Error?T.message:"CSV 导出失败")}finally{p(!1)}}return i.jsxs("div",{className:"page-container",children:[i.jsxs("div",{className:"page-header",children:[i.jsx("button",{type:"button",className:"icon-button",onClick:o,"aria-label":"返回",children:i.jsx(zt,{size:20})}),i.jsxs("div",{children:[i.jsx("h1",{children:"CSV 导入 / 导出"}),i.jsx("p",{children:"管理你的单词数据"})]})]}),i.jsxs("div",{className:"csv-tabs",children:[i.jsxs("button",{type:"button",className:l==="import"?"active":"",onClick:()=>{d("import"),w(""),f("")},children:[i.jsx(vp,{size:17}),"导入"]}),i.jsxs("button",{type:"button",className:l==="export"?"active":"",onClick:()=>{d("export"),w(""),f("")},children:[i.jsx(il,{size:17}),"导出"]})]}),g&&i.jsxs("div",{className:"csv-message success",children:[i.jsx(Po,{size:18}),g]}),y&&i.jsxs("div",{className:"csv-message error",children:[i.jsx(cg,{size:18}),y]}),l==="import"&&i.jsxs("section",{className:"csv-section",children:[i.jsx("h2",{children:"导入单词"}),i.jsx("p",{className:"csv-description",children:"选择 CSV 文件，预览数据后确认导入。"}),i.jsxs("button",{type:"button",className:"csv-upload",onClick:()=>{var T;return(T=s.current)==null?void 0:T.click()},disabled:u,children:[u?i.jsx(lr,{size:24,className:"spin"}):i.jsx(gp,{size:28}),i.jsx("strong",{children:W?W.name:"点击选择 CSV 文件"}),i.jsx("span",{children:"支持轻学单词标准 CSV 格式"})]}),i.jsx("input",{ref:s,type:"file",accept:".csv,text/csv",hidden:!0,onChange:m}),i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"导入目标"}),i.jsxs("div",{className:"csv-radio-list",children:[i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:_==="personal",onChange:()=>I("personal")}),"个人词库"]}),i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:_==="existing",onChange:()=>I("existing")}),"已有主题词库"]}),i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:_==="new",onChange:()=>I("new")}),"新建主题词库"]})]})]}),_==="existing"&&i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"选择主题词库"}),i.jsx("select",{value:O,onChange:T=>Y(T.target.value),children:v.filter(T=>T.type==="topic").map(T=>i.jsx("option",{value:T.id,children:T.name},T.id))})]}),_==="new"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"新词库名称"}),i.jsx("input",{value:V,onChange:T=>P(T.target.value),placeholder:"例如：商务英语",maxLength:50})]}),i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"词库描述（选填）"}),i.jsx("textarea",{value:K,onChange:T=>M(T.target.value),placeholder:"简单介绍这个词库",rows:3})]})]}),i.jsxs("label",{className:"csv-checkbox",children:[i.jsx("input",{type:"checkbox",checked:U,onChange:T=>q(T.target.checked)}),"同时导入分类及单词分类关联"]}),re&&i.jsxs("div",{className:"csv-preview",children:[i.jsx("h3",{children:"导入预览"}),i.jsxs("div",{className:"csv-stat-grid",children:[i.jsxs("div",{children:[i.jsx("strong",{children:re.total}),i.jsx("span",{children:"总记录"})]}),i.jsxs("div",{children:[i.jsx("strong",{children:re.valid}),i.jsx("span",{children:"有效记录"})]}),i.jsxs("div",{children:[i.jsx("strong",{children:re.newWords}),i.jsx("span",{children:"新单词"})]}),i.jsxs("div",{children:[i.jsx("strong",{children:re.duplicateWords}),i.jsx("span",{children:"重复单词"})]})]}),re.invalid>0&&i.jsxs("div",{className:"csv-errors",children:[i.jsxs("strong",{children:[re.invalid," 条记录存在问题"]}),re.errors.map((T,oe)=>i.jsxs("p",{children:["第 ",T.rowNumber," 行",T.field?`（${T.field}）`:"","：",T.message]},`${T.rowNumber}-${oe}`))]}),i.jsx("p",{className:"csv-hint",children:"重复单词将自动合并。已有非空字段会保留， CSV 只补充已有数据中为空的字段。"})]}),i.jsx("button",{type:"button",className:"csv-primary-button",onClick:A,disabled:u||!re||re.valid===0||_==="new"&&!V.trim()||_==="existing"&&!v.some(T=>T.id===O&&T.type==="topic"),children:u?i.jsxs(i.Fragment,{children:[i.jsx(lr,{size:18,className:"spin"}),"正在导入..."]}):"确认导入"})]}),l==="export"&&i.jsxs("section",{className:"csv-section",children:[i.jsx("h2",{children:"导出单词"}),i.jsx("p",{className:"csv-description",children:"将词库数据导出为 CSV 文件，可使用 Excel 打开。"}),i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"导出范围"}),i.jsxs("div",{className:"csv-radio-list",children:[i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:z==="dictionary",onChange:()=>F("dictionary")}),"整个词库"]}),i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:z==="category",onChange:()=>F("category")}),"按分类导出"]}),i.jsxs("label",{children:[i.jsx("input",{type:"radio",checked:z==="all",onChange:()=>F("all")}),"全部自有词库"]})]})]}),z==="dictionary"&&i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"选择词库"}),i.jsx("select",{value:te,onChange:T=>se(T.target.value),children:v.map(T=>i.jsx("option",{value:T.id,children:T.name},T.id))})]}),z==="category"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"csv-field",children:[i.jsx("label",{children:"选择分类"}),i.jsxs("select",{value:fe,onChange:T=>X(T.target.value),children:[i.jsx("option",{value:"",children:"请选择分类"}),D.map(T=>i.jsx("option",{value:T.categoryId,children:T.name},T.categoryId))]})]}),i.jsx("p",{className:"csv-hint",children:"按分类导出时，将导出该分类关联的单词。"})]}),z==="all"&&i.jsx("p",{className:"csv-hint",children:"导出个人词库和所有主题词库，并保留词库名称及类型信息。"}),i.jsx("button",{type:"button",className:"csv-primary-button",onClick:L,disabled:u||z==="category"&&!fe||z==="dictionary"&&!v.some(T=>T.id===te),children:u?i.jsxs(i.Fragment,{children:[i.jsx(lr,{size:18,className:"spin"}),"正在生成..."]}):i.jsxs(i.Fragment,{children:[i.jsx(il,{size:18}),"导出 CSV 文件"]})})]})]})}function Pp({tabs:o,value:s,onChange:l,className:d=""}){const u={display:"flex",alignItems:"center",width:"100%",gap:3,padding:3,borderRadius:9,background:"#f3efff",boxSizing:"border-box"},p=g=>({flex:1,minWidth:0,padding:"7px 8px",border:"none",borderRadius:7,background:g?"#ffffff":"transparent",color:g?"#7658c5":"#89819e",fontSize:13,fontWeight:g?600:400,cursor:"pointer",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",transition:"all 0.18s ease",boxShadow:g?"0 1px 3px rgba(104, 78, 165, 0.10)":"none"});return i.jsx("div",{className:d,style:u,role:"tablist",children:o.map(g=>{const f=s===g.value;return i.jsx("button",{type:"button",role:"tab","aria-selected":f,disabled:g.disabled,onClick:()=>l(g.value),style:{...p(f),opacity:g.disabled?.4:1,cursor:g.disabled?"not-allowed":"pointer"},children:g.label},g.value)})})}const Vu=`\uFEFFword,phonetic,meaning,partOfSpeech,pronunciationHint,frequencyLevel,image\r
potato,/pəˈteɪtoʊ/,土豆；马铃薯,noun,破-TAY-偷,high,vegetables/potato.png`,Yu=`[
    {
      "word": "potato",
      "phonetic": "/pəˈteɪtoʊ/",
      "meaning": "土豆；马铃薯",
      "partOfSpeech": "noun",
      "pronunciationHint": "破-TAY-偷",
      "frequencyLevel": "high",
      "image": "vegetables/potato.png",
      "categories": [
        {
          "name": "蔬菜类",
          "level": "common"
        }
      ],
      "conversations": [
        {
          "scene": "在餐厅点餐",
          "dialogue": [
            {
              "speaker": "A",
              "english": "Would you like some potatoes?",
              "chinese": "你想吃一些土豆吗？",
              "phonetic": "/wʊdʒə laɪk səm pəˈteɪtoʊz/",
              "pronunciationHint": "乌居 莱克 瑟姆 破-TAY-偷兹",
              "linking": [
                {
                  "text": "Would you",
                  "rule": "/d/ 与 /j/ 融合，听起来接近 /dʒ/"
                }
              ]
            },
            {
              "speaker": "B",
              "english": "Sure, I'd love some.",
              "chinese": "当然，我很想吃一些。",
              "phonetic": "/ʃʊr aɪd lʌv səm/",
              "pronunciationHint": "舒尔，爱德 拉夫 瑟姆",
              "linking": []
            }
          ]
        },
        {
          "scene": "在家做饭",
          "dialogue": [
            {
              "speaker": "A",
              "english": "Can you peel the potatoes?",
              "chinese": "你能把土豆削皮吗？",
              "phonetic": "/kən jə piːl ðə pəˈteɪtoʊz/",
              "pronunciationHint": "肯耶 皮尔 泽 破-TAY-偷兹",
              "linking": [
                {
                  "text": "Can you",
                  "rule": "can 弱读为 /kən/，与 you 自然衔接"
                }
              ]
            },
            {
              "speaker": "B",
              "english": "Sure, I'll do it now.",
              "chinese": "当然，我现在就做。",
              "phonetic": "/ʃʊr aɪl du ɪt naʊ/",
              "pronunciationHint": "舒尔，艾尔 杜 伊特 闹",
              "linking": []
            }
          ]
        },
        {
          "scene": "去超市购物",
          "dialogue": [
            {
              "speaker": "A",
              "english": "We need more potatoes.",
              "chinese": "我们需要再买些土豆。",
              "phonetic": "/wi niːd mɔr pəˈteɪtoʊz/",
              "pronunciationHint": "威 尼德 莫尔 破-TAY-偷兹",
              "linking": []
            },
            {
              "speaker": "B",
              "english": "I'll get a bag.",
              "chinese": "我去拿一袋。",
              "phonetic": "/aɪl ɡɛt ə bæɡ/",
              "pronunciationHint": "艾尔 盖特-呃 拜格",
              "linking": [
                {
                  "text": "get a",
                  "rule": "get 末尾的 /t/ 与 a 自然衔接"
                }
              ]
            }
          ]
        }
      ]
    }
  ]`;function fx(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}const gx={async parse(o){if(!o.file)throw new Error("请选择 CSV 文件");const l=(await Bp(o.file)).records.filter(fx);return{total:l.length,records:l,errors:[]}}};function mx(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function yx(o){if(!o.trim())throw new Error("JSON 内容不能为空");let s;try{s=JSON.parse(o)}catch{throw new Error("JSON 格式不正确，请检查内容")}if(!Array.isArray(s))throw new Error('JSON 根节点必须是数组，例如 [{ "word": "potato" }]');const l=[],d=[];return s.forEach((u,p)=>{mx(u)?l.push(u):d.push({row:p+1,message:"该条数据不是有效的单词对象"})}),{total:s.length,records:l,errors:d}}function mr(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function xi(o){return typeof o=="string"&&o.trim().length>0}function $p(o){return o==="high"||o==="medium"||o==="low"}function xx(o){return o==="common"||o==="uncommon"||o==="rare"}function wx(o,s,l){if(o===void 0)return!0;if(!Array.isArray(o))return l.push({row:s,field:"categories",message:"必须是数组"}),!1;let d=!0;return o.forEach((u,p)=>{const g=`categories[${p}]`;if(!mr(u)){l.push({row:s,field:g,message:"分类必须是对象"}),d=!1;return}xi(u.name)||(l.push({row:s,field:`${g}.name`,message:"分类名称不能为空"}),d=!1),xx(u.level)||(l.push({row:s,field:`${g}.level`,message:"分类等级只能是 common、uncommon 或 rare"}),d=!1)}),d}function vx(o,s,l,d){if(o===void 0)return!0;if(!Array.isArray(o))return d.push({row:l,field:s,message:"必须是数组"}),!1;let u=!0;return o.forEach((p,g)=>{const f=`${s}[${g}]`;if(!mr(p)){d.push({row:l,field:f,message:"必须是对象"}),u=!1;return}xi(p.text)||(d.push({row:l,field:`${f}.text`,message:"联读内容不能为空"}),u=!1),xi(p.rule)||(d.push({row:l,field:`${f}.rule`,message:"联读规则不能为空"}),u=!1)}),u}function kx(o,s,l,d){if(!Array.isArray(o))return d.push({row:l,field:s,message:"必须是数组"}),!1;if(o.length===0)return d.push({row:l,field:s,message:"对话内容不能为空"}),!1;let u=!0;return o.forEach((p,g)=>{const f=`${s}[${g}]`;if(!mr(p)){d.push({row:l,field:f,message:"必须是对象"}),u=!1;return}["speaker","english","chinese"].forEach(w=>{xi(p[w])||(d.push({row:l,field:`${f}.${w}`,message:"字段不能为空"}),u=!1)}),p.phonetic!==void 0&&typeof p.phonetic!="string"&&(d.push({row:l,field:`${f}.phonetic`,message:"必须是字符串"}),u=!1),p.pronunciationHint!==void 0&&typeof p.pronunciationHint!="string"&&(d.push({row:l,field:`${f}.pronunciationHint`,message:"必须是字符串"}),u=!1),vx(p.linking,`${f}.linking`,l,d)||(u=!1)}),u}function jx(o,s,l){if(o===void 0)return!0;if(!Array.isArray(o))return l.push({row:s,field:"conversations",message:"必须是数组"}),!1;let d=!0;return o.forEach((u,p)=>{const g=`conversations[${p}]`;if(!mr(u)){l.push({row:s,field:g,message:"必须是对象"}),d=!1;return}xi(u.scene)||(l.push({row:s,field:`${g}.scene`,message:"场景名称不能为空"}),d=!1),kx(u.dialogue,`${g}.dialogue`,s,l)||(d=!1)}),d}function bx(o,s,l){if(!mr(o))return l.push({row:s,message:"单词记录必须是对象"}),!1;const d=l.length,u={...o};return $p(u.frequencyLevel)||delete u.frequencyLevel,["word","phonetic","meaning","partOfSpeech"].forEach(f=>{xi(u[f])||l.push({row:s,field:f,message:"必填字段不能为空"})}),["example","exampleTranslation","audioUrl","pronunciationHint","visualHint","notes"].forEach(f=>{u[f]!==void 0&&typeof u[f]!="string"&&l.push({row:s,field:f,message:"必须是字符串"})}),u.image!==void 0&&typeof u.image!="string"&&l.push({row:s,field:"image",message:"必须是图片相对路径字符串，例如 vegetables/potato.png"}),wx(u.categories,s,l),jx(u.conversations,s,l),l.length===d}function Sx(o){const s=[],l=[];return o.forEach((d,u)=>{if(!bx(d,u+1,l))return;const p={...d};$p(p.frequencyLevel)||delete p.frequencyLevel,s.push(p)}),{records:s,errors:l}}function Fp(o){const s=yx(o),l=Sx(s.records),d=s.errors.map(u=>({row:u.row??0,message:u.message}));return{total:s.total,records:l.records,errors:[...d,...l.errors]}}const Cx={async parse(o){if(!o.file&&!o.text)throw new Error("请选择 JSON 文件");const s=o.text??await o.file.text(),l=Fp(s);return{total:l.total,records:l.records,errors:l.errors.map(d=>({row:d.row,message:d.field?`${d.field}：${d.message}`:d.message}))}}},zx={async parse(o){var l;if(!((l=o.text)!=null&&l.trim()))throw new Error("JSON 文本内容不能为空");const s=Fp(o.text);return{total:s.total,records:s.records,errors:s.errors.map(d=>({row:d.row,message:d.field?`${d.field}：${d.message}`:d.message}))}}},Nx={csv:gx,json:Cx,text:zx};async function qp(o){const s=Nx[o.format];if(!s)throw new Error(`暂不支持 ${o.format} 格式`);return s.parse(o)}function Hx(o){const s=o.total,l=o.records.length,d=Math.max(0,s-l);return{total:s,valid:l,invalid:d,newWords:0,duplicateWords:0,errors:o.errors}}const Ix={async adapt(o,s){return{records:o.map(l=>({...l})),errors:[]}}};async function Ax(o,s){return Ix.adapt(o)}function Fo(o){return o==null?!0:typeof o=="string"?o.trim()==="":Array.isArray(o)?o.length===0:!1}function hr(o){return typeof o=="object"&&o!==null&&!Array.isArray(o)}function dl(o,s){for(const[l,d]of Object.entries(s)){const u=o[l];if(Fo(u)&&!Fo(d)||hr(u)&&hr(d)&&dl(u,d))return!0}return!1}function ul(o,s){const l={...o};for(const[d,u]of Object.entries(s)){const p=l[d];if(Fo(p)){Fo(u)||(l[d]=u);continue}hr(p)&&hr(u)&&(l[d]=ul(p,u))}return l}function Ex(o){const s={...o};return delete s.categories,s}async function Lx(o){if(o.type==="personal"){const l=await En(o.dictionaryId);if(!l)throw new Error("指定的个人词库不存在");if(l.status!=="active")throw new Error("目标词库已停用，不能导入");return l.id}if(typeof o.name!="string"||!o.name.trim())throw new Error("新词库名称不能为空");return(await hl({name:o.name.trim(),description:o.description})).id}async function Dx(o){const s=o.records,l=o.target,d=await Wp(s,{target:l,importCategories:o.importCategories});return{importedCount:d.added+d.merged,addedCount:d.added,mergedCount:d.merged,duplicatedCount:d.duplicated,skippedCount:d.skipped,failedCount:d.failed,errors:d.errors.map(u=>({row:u.rowNumber,message:u.field?`${u.field}：${u.message}`:u.message}))}}function Tx(o){return!(!hr(o)||typeof o.name!="string"||!o.name.trim()||o.level!==void 0&&o.level!=="common"&&o.level!=="uncommon"&&o.level!=="rare")}async function Rx(o,s){const l=s.categories;if(!Array.isArray(l))return;const d=[];for(const f of l){if(!Tx(f))throw new Error("分类数据格式不正确");d.push(f)}if(d.length===0)return;let u=await nt();const p=await gr(o),g=new Set(p.map(f=>f.categoryId));for(const f of d){const y=f.name.trim();let w=u.find(C=>typeof C.name=="string"&&C.name.trim().toLowerCase()===y.toLowerCase());if(!w)try{w=await wl({name:y}),u=[...u,w]}catch{if(u=await nt(),w=u.find(C=>typeof C.name=="string"&&C.name.trim().toLowerCase()===y.toLowerCase()),!w)throw new Error(`创建分类失败：${y}`)}if(g.has(w.categoryId))continue;const v=f.level==="uncommon"||f.level==="rare"?f.level:"common";await ml(o,w.categoryId,v),g.add(w.categoryId)}}function Up(o){if(typeof o.word!="string"||!o.word.trim())return"单词不能为空";if(typeof o.phonetic!="string"||typeof o.meaning!="string"||typeof o.partOfSpeech!="string")return"单词必须包含 phonetic、meaning、partOfSpeech 字段";if(o.categories!==void 0&&!Array.isArray(o.categories))return"categories 必须是数组"}async function _x(o,s){const l=Up(o);if(l)throw new Error(l);const d=o.word.trim(),u=Ex(o),p=await mi(s,d);if(p){const D=p;if(!dl(D,u))return{wordId:p.wordId,status:"duplicated"};const _=ul(D,u);return{wordId:(await pr(p.wordId,{data:_})).wordId,status:"merged"}}const g=await gl({data:u,dictionaryId:s}),f=await mi(s,d);if(!f)throw new Error(`单词保存失败：${d}`);if(g==="added")return{wordId:f.wordId,status:"added"};const y=f;if(!dl(y,u))return{wordId:f.wordId,status:"duplicated"};const v=ul(y,u);return{wordId:(await pr(f.wordId,{data:v})).wordId,status:"merged"}}async function Bx(o){const s=await Lx(o.target);let l=0,d=0,u=0,p=0,g=0;const f=[];for(let y=0;y<o.records.length;y++){const w=o.records[y],v=y+1,C=Up(w);if(C){p++,f.push({row:v,message:C});continue}let D;try{D=await _x(w,s),D.status==="added"?l++:D.status==="merged"?d++:u++}catch(H){g++,f.push({row:v,message:H instanceof Error?H.message:"单词保存失败"});continue}if(o.importCategories)try{await Rx(D.wordId,w)}catch(H){g++,f.push({row:v,message:H instanceof Error?`单词已保存，但分类处理失败：${H.message}`:"单词已保存，但分类处理失败"})}}return{importedCount:l+d,addedCount:l,mergedCount:d,duplicatedCount:u,skippedCount:p,failedCount:g,errors:f}}const Mx={async save(o){if(o.format==="csv")return Dx(o);if(o.format==="json"||o.format==="text")return Bx(o);throw new Error("不支持的导入格式")}};async function Ox(o){return Mx.save(o)}async function Wx(o){const s=await qp({format:o.format,file:o.file,text:o.text}),l=Hx(s);return{parsed:s,preview:l}}function Xa(o){return{message:o}}function Do(o){return{success:(o==null?void 0:o.success)??!1,importedCount:(o==null?void 0:o.importedCount)??0,addedCount:(o==null?void 0:o.addedCount)??0,mergedCount:(o==null?void 0:o.mergedCount)??0,duplicatedCount:(o==null?void 0:o.duplicatedCount)??0,skippedCount:(o==null?void 0:o.skippedCount)??0,failedCount:(o==null?void 0:o.failedCount)??0,errors:(o==null?void 0:o.errors)??[]}}async function Px(o){const s=[];let l=0,d=0,u=0,p=0,g=0;try{const f=await qp({format:o.format,file:o.file,text:o.text});if(s.push(...f.errors),f.records.length===0)return Do({success:!1,skippedCount:f.total,failedCount:0,errors:s.length>0?s:[Xa("没有可导入的数据")]});const y=await Ax(f.records,o.target);s.push(...y.errors);const w=f.records.length-y.records.length;if(y.records.length===0)return Do({success:!1,skippedCount:f.total,errors:s.length>0?s:[Xa("没有符合导入条件的数据")]});const v=await Ox({format:o.format,records:y.records,target:o.target,importCategories:o.importCategories??!0});l=v.addedCount,d=v.mergedCount,u=v.duplicatedCount,p=v.skippedCount+w,g=v.failedCount,s.push(...v.errors);const C=l+d;return Do({success:!0,importedCount:C,addedCount:l,mergedCount:d,duplicatedCount:u,skippedCount:p,failedCount:g,errors:s})}catch(f){return s.push(Xa(f instanceof Error?f.message:"导入过程中发生未知错误")),Do({success:!1,importedCount:l+d,addedCount:l,mergedCount:d,duplicatedCount:u,skippedCount:p,failedCount:g+1,errors:s})}}const To="personal",$x=[{label:"CSV 文件",value:"csv"},{label:"JSON 文件",value:"json"},{label:"JSON 文本",value:"text"}],me={purple:"#8065c9",purpleDark:"#7054ba",purpleBg:"#f4f0ff",purpleBorder:"#e8e0fb",text:"#292633",secondary:"#898594",border:"#eeeaf3",surface:"#ffffff"},Mo={border:"none",borderRadius:8,padding:"9px 16px",fontSize:13,fontWeight:500,cursor:"pointer"},Qu={...Mo,color:"#686273",background:"#f4f2f7"};function Fx(o,s,l){const d=new Blob([s],{type:l}),u=URL.createObjectURL(d),p=document.createElement("a");p.href=u,p.download=o,p.click(),URL.revokeObjectURL(u)}function qx(o){return o.map(s=>({word:typeof s.word=="string"?s.word:"",meaning:typeof s.meaning=="string"?s.meaning:typeof s.translation=="string"?s.translation:typeof s.chinese=="string"?s.chinese:""}))}function Za(o){return o instanceof Error?o.message:"发生未知错误"}function Ux(){const o=S.useRef(null),[s,l]=S.useState("csv"),[d,u]=S.useState(null),[p,g]=S.useState(""),[f,y]=S.useState(!1),[w,v]=S.useState(!1),[C,D]=S.useState(null),[H,_]=S.useState(!1),[I,O]=S.useState(""),[Y,V]=S.useState([]),[P,K]=S.useState(!1),[M,U]=S.useState("personal"),[q,W]=S.useState(""),[$,J]=S.useState(""),[ne,re]=S.useState(!0),[he,te]=S.useState(!1),[se,fe]=S.useState(null),[X,z]=S.useState(""),F=s==="text",j=F?p.trim().length>0:d!==null,m=s==="csv"?Vu:Yu,A=s==="csv"?"democsv.csv":"demojson.json",L=C?qx(C.records):[],T=Y.filter(le=>le.id!==To&&le.status==="active");S.useEffect(()=>{let le=!1;async function ke(){K(!0);try{const Ve=await St();if(le)return;const Le=Ve.map(Me=>({id:Me.id,name:Me.name,status:Me.status}));V(Le),Le.length>0&&W(Me=>{var wn;return Me&&Le.some(tt=>tt.id===Me)?Me:((wn=Le.find(tt=>tt.id!==To&&tt.status==="active"))==null?void 0:wn.id)??""})}catch(Ve){le||z(`读取词库失败：${Za(Ve)}`)}finally{le||K(!1)}}return ke(),()=>{le=!0}},[]),S.useEffect(()=>{let le=!1;async function ke(){if(!j){D(null),O(""),_(!1);return}D(null),O(""),_(!0);try{const Ve={format:s,file:F?void 0:d??void 0,text:F?p:void 0,target:{type:"personal",dictionaryId:To}},Le=await Wx(Ve);if(le)return;D({records:Le.parsed.records,preview:Le.preview}),Le.parsed.records.length===0&&Le.parsed.errors.length===0&&O("没有读取到有效单词数据")}catch(Ve){le||O(Za(Ve))}finally{le||_(!1)}}return ke(),()=>{le=!0}},[s,d,p,j,F]);const oe=le=>{l(le),u(null),g(""),D(null),O(""),v(!1),fe(null),z(""),o.current&&(o.current.value="")},ge=le=>{var Ve;const ke=((Ve=le.target.files)==null?void 0:Ve[0])??null;u(ke),D(null),O(""),fe(null),z("")},ve=()=>{u(null),D(null),O(""),fe(null),o.current&&(o.current.value="")},ie=async()=>{try{await navigator.clipboard.writeText(m),z("模板已复制")}catch{z("复制失败，请手动复制")}},je=()=>{if(s==="text")return;const le=s==="csv"?"\uFEFF"+Vu:Yu;Fx(A,le,s==="csv"?"text/csv;charset=utf-8":"application/json;charset=utf-8")};function ze(){let le;if(M==="personal")le={type:"personal",dictionaryId:To};else if(M==="existing"){if(!q)return z("请选择一个已有词库"),null;le={type:"personal",dictionaryId:q}}else{const ke=$.trim();if(!ke)return z("请输入新词库名称"),null;le={type:"topic",name:ke}}return{format:s,file:F?void 0:d??void 0,text:F?p:void 0,target:le,importCategories:ne}}const nn=()=>{!j||H||!C||C.records.length===0||(z(""),v(!0))},xn=async()=>{if(he||!C)return;const le=ze();if(le){te(!0),z(""),fe(null);try{const ke=await Px(le);fe(ke),v(!1);const Le=[{label:"新增",count:ke.addedCount},{label:"补充",count:ke.mergedCount},{label:"重复",count:ke.duplicatedCount},{label:"跳过",count:ke.skippedCount},{label:"失败",count:ke.failedCount}].filter(Me=>Me.count>0).map(Me=>`导入结果：${Me.label} ${Me.count} 个`);if(z(Le.length>0?Le.join(" · "):"没有需要处理的记录"),M==="create"&&(ke.importedCount>0||ke.duplicatedCount>0||ke.success)){const Me=await St();V(Me.map(wn=>({id:wn.id,name:wn.name,status:wn.status})))}}catch(ke){z(`导入失败：${Za(ke)}`)}finally{te(!1)}}},qe=(le,ke,Ve)=>i.jsx("button",{type:"button",onClick:Ve,style:{flex:1,minWidth:0,padding:"8px 9px",borderRadius:7,border:ke?`1px solid ${me.purpleBorder}`:"1px solid transparent",background:ke?me.purpleBg:"#f7f6f9",color:ke?me.purpleDark:"#777282",fontSize:12,fontWeight:ke?600:400,whiteSpace:"nowrap",cursor:"pointer"},children:le},le),Ae=(le,ke,Ve)=>i.jsxs("div",{style:{position:"relative",minWidth:0},children:[i.jsx("select",{value:le,onChange:Le=>Ve(Le.target.value),style:{width:"100%",appearance:"none",padding:"8px 28px 8px 10px",border:`1px solid ${me.border}`,borderRadius:7,background:"#fff",color:me.text,fontSize:12,outline:"none"},children:ke.map(Le=>i.jsx("option",{value:Le.value,children:Le.label},Le.value))}),i.jsx(hp,{size:13,color:me.secondary,style:{position:"absolute",right:9,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}})]}),Se=j&&!H&&!!C&&C.records.length>0;return i.jsxs(bl,{title:"导入管理",children:[i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:18,paddingBottom:90,boxSizing:"border-box"},children:[i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[i.jsx(Pp,{tabs:$x,value:s,onChange:oe}),i.jsx("div",{style:{display:"flex",justifyContent:"flex-end"},children:i.jsx("button",{type:"button",onClick:()=>y(!0),style:{border:"none",background:"transparent",color:me.purple,fontSize:12,padding:"2px 0",cursor:"pointer"},children:"查看模板"})})]}),i.jsx("div",{style:{border:`1px solid ${me.border}`,borderRadius:10,background:me.surface,padding:14},children:F?i.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9},children:[i.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[i.jsx("span",{style:{fontSize:13,color:me.text},children:"粘贴 JSON 内容"}),p.length>0&&i.jsx("button",{type:"button",onClick:()=>{g(""),D(null),O(""),fe(null),z("")},style:{border:"none",background:"transparent",color:me.secondary,fontSize:12,padding:"3px 0",cursor:"pointer"},children:"清空"})]}),i.jsx("textarea",{value:p,onChange:le=>{g(le.target.value),fe(null),z("")},placeholder:"请在这里粘贴 JSON 数据...",rows:5,style:{width:"100%",boxSizing:"border-box",resize:"vertical",border:`1px solid ${me.border}`,borderRadius:8,padding:10,fontSize:13,lineHeight:1.6,outlineColor:me.purple,color:me.text}})]}):i.jsxs(i.Fragment,{children:[i.jsx("input",{ref:o,type:"file",accept:s==="csv"?".csv,text/csv":".json,application/json",onChange:ge,style:{display:"none"}}),d?i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[i.jsx("div",{style:{width:34,height:34,borderRadius:8,background:me.purpleBg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:i.jsx(pg,{size:17,color:me.purple})}),i.jsxs("div",{style:{flex:1,minWidth:0},children:[i.jsx("div",{style:{fontSize:13,color:me.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:d.name}),i.jsxs("div",{style:{fontSize:11,color:me.secondary,marginTop:3},children:[(d.size/1024).toFixed(1)," KB"]})]}),i.jsx("button",{type:"button",onClick:ve,"aria-label":"移除文件",style:{border:"none",background:"transparent",color:me.secondary,padding:5,cursor:"pointer"},children:i.jsx(bt,{size:17})})]}):i.jsxs("button",{type:"button",onClick:()=>{var le;return(le=o.current)==null?void 0:le.click()},style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"17px 10px",border:"1px dashed #dcd4ed",borderRadius:8,background:"#fcfbff",color:"#6f6680",fontSize:14,fontWeight:400,cursor:"pointer"},children:[i.jsx(hg,{size:17,color:me.purple}),"选择 ",s==="csv"?"CSV":"JSON"," 文件"]})]})}),H&&i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,color:me.secondary,fontSize:12},children:[i.jsx(lr,{size:15,style:{animation:"spin 1s linear infinite"}}),"正在解析数据..."]}),I&&i.jsx("div",{style:{padding:"10px 12px",borderRadius:8,background:"#fff5f4",color:"#bd5b55",fontSize:12},children:I}),j&&C&&i.jsxs("section",{style:{border:`1px solid ${me.border}`,borderRadius:10,background:me.surface,overflow:"hidden"},children:[i.jsxs("div",{style:{padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${me.border}`,flexWrap:"wrap",gap:8},children:[i.jsx("span",{style:{fontSize:13,fontWeight:500,color:me.text},children:"数据预览"}),i.jsxs("div",{style:{display:"flex",gap:10,fontSize:11},children:[i.jsxs("span",{style:{color:"#469b75"},children:["有效 ",C.preview.valid]}),i.jsxs("span",{style:{color:"#cf7070"},children:["错误 ",C.preview.invalid]})]})]}),i.jsx("div",{style:{height:280,overflowY:"auto",overscrollBehavior:"contain"},children:i.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",tableLayout:"fixed"},children:[i.jsx("thead",{style:{position:"sticky",top:0,background:"#faf9fc",zIndex:1},children:i.jsxs("tr",{children:[i.jsx("th",{style:Ku,children:"单词"}),i.jsx("th",{style:Ku,children:"中文翻译"})]})}),i.jsxs("tbody",{children:[L.map((le,ke)=>i.jsxs("tr",{children:[i.jsx("td",{style:el,children:le.word||"—"}),i.jsx("td",{style:el,children:le.meaning||"—"})]},`${le.word}-${ke}`)),L.length===0&&i.jsx("tr",{children:i.jsx("td",{colSpan:2,style:{...el,textAlign:"center",color:me.secondary},children:"没有可预览的数据"})})]})]})}),i.jsxs("div",{style:{padding:"8px 14px",borderTop:`1px solid ${me.border}`,color:me.secondary,fontSize:11,background:"#fcfbfd"},children:["共 ",C.preview.total," 条记录",C.preview.invalid>0&&`，其中 ${C.preview.invalid} 条存在错误`]}),C.preview.errors.length>0&&i.jsxs("div",{style:{padding:"10px 14px",borderTop:`1px solid ${me.border}`,background:"#fffafa",maxHeight:150,overflowY:"auto"},children:[i.jsx("div",{style:{color:"#bd5b55",fontSize:12,fontWeight:600,marginBottom:7},children:"解析错误"}),C.preview.errors.map((le,ke)=>i.jsxs("div",{style:{fontSize:11,color:"#a65e59",lineHeight:1.7},children:[le.row?`第 ${le.row} 条：`:"",le.message]},`${le.row??"x"}-${ke}`))]})]}),se&&se.errors.length>0&&i.jsxs("section",{style:{border:"1px solid #f0dede",borderRadius:9,padding:12,background:"#fffafa"},children:[i.jsx("div",{style:{color:"#bd5b55",fontSize:12,fontWeight:600,marginBottom:8},children:"导入错误详情"}),i.jsx("div",{style:{maxHeight:180,overflowY:"auto"},children:se.errors.map((le,ke)=>i.jsxs("div",{style:{fontSize:11,color:"#a65e59",lineHeight:1.8},children:[le.row?`第 ${le.row} 条：`:"",le.message]},`${le.row??"x"}-${ke}`))})]})]}),j&&i.jsxs("div",{style:{position:"fixed",left:0,right:0,bottom:0,zIndex:900,display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,padding:"12px 24px",paddingBottom:"calc(12px + env(safe-area-inset-bottom))",background:"rgba(255, 255, 255, 0.97)",backdropFilter:"blur(12px)",borderTop:`1px solid ${me.border}`,boxShadow:"0 -3px 14px rgba(40, 30, 65, 0.06)",boxSizing:"border-box"},children:[i.jsx("div",{style:{flex:1,minWidth:0,fontSize:12,color:he?me.secondary:se?se.failedCount>0?"#bd5b55":se.skippedCount>0?"#b58a45":"#469b75":me.secondary,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:X,children:he?"正在导入，请稍候...":X||" "}),!se&&i.jsx("button",{type:"button",onClick:nn,disabled:!Se||he,style:{...Mo,background:Se&&!he?me.purple:"#c8c1d6",color:"#fff",minWidth:100,flexShrink:0,cursor:Se&&!he?"pointer":"not-allowed"},children:"下一步"})]}),f&&i.jsx("div",{style:Ju,onClick:()=>y(!1),children:i.jsxs("div",{style:Gu,onClick:le=>le.stopPropagation(),children:[i.jsxs("div",{style:Xu,children:[i.jsx("span",{style:{fontSize:15,fontWeight:600,color:me.text},children:s==="csv"?"CSV 模板":"JSON 模板"}),i.jsx("button",{type:"button",onClick:()=>y(!1),style:Zu,children:i.jsx(bt,{size:18})})]}),i.jsx("pre",{style:{margin:0,padding:12,borderRadius:8,background:"#f8f7fa",border:`1px solid ${me.border}`,fontSize:11,lineHeight:1.6,color:"#55515f",whiteSpace:"pre-wrap",overflow:"auto",maxHeight:"55vh"},children:m}),i.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,marginTop:12},children:[s!=="text"&&i.jsxs("button",{type:"button",onClick:je,style:{...Qu,display:"flex",alignItems:"center",gap:6},children:[i.jsx(il,{size:14}),"下载模板"]}),i.jsxs("button",{type:"button",onClick:ie,style:{...Mo,display:"flex",alignItems:"center",gap:6,background:me.purple,color:"#fff"},children:[i.jsx(fp,{size:14}),"复制模板"]})]})]})}),w&&i.jsx("div",{style:Ju,onClick:()=>{he||v(!1)},children:i.jsxs("div",{style:{...Gu,maxWidth:560,maxHeight:"min(82vh, 720px)",display:"flex",flexDirection:"column"},onClick:le=>le.stopPropagation(),children:[i.jsxs("div",{style:Xu,children:[i.jsxs("div",{children:[i.jsx("div",{style:{fontSize:15,fontWeight:600,color:me.text},children:"导入设置"}),i.jsx("div",{style:{fontSize:11,color:me.secondary,marginTop:4},children:"确认词库位置和分类处理方式"})]}),i.jsx("button",{type:"button",disabled:he,onClick:()=>v(!1),style:Zu,children:i.jsx(bt,{size:18})})]}),i.jsxs("div",{style:{overflowY:"auto",overscrollBehavior:"contain",paddingRight:2,display:"flex",flexDirection:"column",gap:18},children:[i.jsxs("section",{children:[i.jsx("div",{style:nl,children:"词库目标"}),i.jsxs("div",{style:{display:"flex",gap:6},children:[qe("我的词库",M==="personal",()=>U("personal")),qe("已有词库",M==="existing",()=>U("existing")),qe("新建词库",M==="create",()=>U("create"))]}),M==="existing"&&i.jsx("div",{style:{marginTop:9},children:P?i.jsx("div",{style:{color:me.secondary,fontSize:12},children:"正在读取词库..."}):T.length>0?Ae(q,T.map(le=>({label:le.name,value:le.id})),W):i.jsx("div",{style:{color:me.secondary,fontSize:12},children:"暂无可用的已有词库，请先新建词库。"})}),M==="create"&&i.jsx("input",{value:$,onChange:le=>J(le.target.value),placeholder:"输入新词库名称",style:Vx})]}),i.jsxs("section",{children:[i.jsx("div",{style:nl,children:"分类处理"}),i.jsxs("label",{style:{display:"flex",alignItems:"flex-start",gap:9,cursor:"pointer",padding:"10px 11px",borderRadius:8,background:"#faf9fc",border:`1px solid ${me.border}`},children:[i.jsx("input",{type:"checkbox",checked:ne,onChange:le=>re(le.target.checked),style:{marginTop:2,accentColor:me.purple}}),i.jsxs("div",{children:[i.jsx("div",{style:{color:me.text,fontSize:12,fontWeight:500},children:"同时导入文件中的分类"}),i.jsx("div",{style:{color:me.secondary,fontSize:11,lineHeight:1.6,marginTop:4},children:"按分类名称自动匹配已有分类；不存在的分类会自动创建。 取消勾选则只导入单词，不建立分类关联。"})]})]})]}),i.jsxs("section",{children:[i.jsx("div",{style:nl,children:"本次导入"}),i.jsxs("div",{style:{display:"flex",gap:8},children:[i.jsxs("div",{style:ep,children:[i.jsx("div",{style:np,children:(C==null?void 0:C.preview.valid)??0}),i.jsx("div",{style:tp,children:"有效记录"})]}),i.jsxs("div",{style:ep,children:[i.jsx("div",{style:np,children:(C==null?void 0:C.preview.invalid)??0}),i.jsx("div",{style:tp,children:"解析错误"})]})]})]})]}),i.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,paddingTop:14,marginTop:14,borderTop:`1px solid ${me.border}`,flexShrink:0},children:[i.jsx("button",{type:"button",disabled:he,onClick:()=>v(!1),style:Qu,children:"取消"}),i.jsx("button",{type:"button",disabled:he||M==="existing"&&!q||M==="create"&&!$.trim(),onClick:xn,style:{...Mo,background:he?"#b9acd8":me.purple,color:"#fff",cursor:he?"not-allowed":"pointer"},children:he?"正在导入...":"确认导入"})]})]})})]})}const Ku={padding:"9px 14px",textAlign:"left",fontSize:11,fontWeight:500,color:"#898594",borderBottom:`1px solid ${me.border}`},el={padding:"10px 14px",textAlign:"left",fontSize:12,color:"#514d5b",borderBottom:"1px solid #f2eff5",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},Ju={position:"fixed",inset:0,zIndex:1e3,background:"rgba(32, 27, 43, 0.32)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},Gu={width:"100%",maxWidth:520,background:"#fff",borderRadius:13,padding:16,boxSizing:"border-box",boxShadow:"0 12px 40px rgba(40, 30, 65, 0.16)"},Xu={display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},Zu={display:"flex",alignItems:"center",justifyContent:"center",border:"none",background:"transparent",color:"#898594",padding:5,cursor:"pointer"},nl={fontSize:13,fontWeight:600,color:me.text,marginBottom:9},Vx={width:"100%",boxSizing:"border-box",marginTop:8,padding:"8px 10px",border:`1px solid ${me.border}`,borderRadius:7,fontSize:12,outlineColor:me.purple},ep={flex:1,padding:10,borderRadius:8,background:"#faf9fc",border:`1px solid ${me.border}`},np={fontSize:18,fontWeight:600,color:me.text},tp={fontSize:11,color:me.secondary,marginTop:3},Yx=[{label:"个人词库",value:"personal"},{label:"主题词库",value:"topic"},{label:"未命名词库",value:"unfiled"},{label:"系统词库",value:"builtin"}],De={purple:"#8065c9",purpleDark:"#7054ba",purpleBg:"#f4f0ff",text:"#292633",secondary:"#898594",border:"#eeeaf3",surface:"#ffffff"};function ip(o){return o instanceof Error?o.message:"发生未知错误"}function Ro(o){const s=new Date(o),l=s.getFullYear(),d=String(s.getMonth()+1).padStart(2,"0"),u=String(s.getDate()).padStart(2,"0");return`${l}-${d}-${u}`}function Qx(o){const[s,l,d]=o.split("-");return`${s}年${Number(l)}月${Number(d)}日`}function Kx({onOpenWordList:o,onOpenPersonalCategory:s}){const[l,d]=S.useState("personal"),[u,p]=S.useState([]),[g,f]=S.useState([]),[y,w]=S.useState([]),[v,C]=S.useState(null),[D,H]=S.useState([]),[_,I]=S.useState([]),[O,Y]=S.useState([]),[V,P]=S.useState(!0),[K,M]=S.useState(""),[U,q]=S.useState(""),[W,$]=S.useState(!1),J=S.useCallback(async(L=!0)=>{L&&P(!0),M("");try{const[T,oe,ge,ve,ie,je]=await Promise.all([yi("personal"),yi("unfiled"),Jo(),Promise.resolve(Np()),St(),vm()]),ze=ie.find(Se=>Se.type==="unfiled"&&Se.id==="unfiled"),nn=ie.filter(Se=>Se.type==="topic"&&!Se.isSystem),xn=await Promise.all(nn.map(Se=>Vg(Se.id))),qe=nn.map((Se,le)=>({id:Se.id,name:Se.name,wordCount:xn[le],dictionaryType:"topic",status:Se.status,isLearning:je.some(ke=>ke.dictionaryType==="topic"&&ke.dictionaryId===Se.id)}));let Ae=null;ze&&(Ae={id:ze.id,name:ze.name,wordCount:oe.length,dictionaryType:"unfiled",status:ze.status,isLearning:je.some(Se=>Se.dictionaryType==="unfiled"&&Se.dictionaryId===ze.id)}),p(T),f(ge),w(oe),I(ve),H(qe),C(Ae),Y(je)}catch(T){M(`读取词库失败：${ip(T)}`)}finally{P(!1)}},[]);S.useEffect(()=>{J()},[J]),S.useEffect(()=>{const L=()=>{J(!1)};return window.addEventListener("qingxue:words-change",L),()=>{window.removeEventListener("qingxue:words-change",L)}},[J]),S.useEffect(()=>{const L=()=>{J(!1)};return window.addEventListener("qingxue:review-change",L),()=>{window.removeEventListener("qingxue:review-change",L)}},[J]);const ne=S.useMemo(()=>_.map(L=>({id:L.id,name:L.name,wordCount:L.wordCount,dictionaryType:"builtin",isLearning:O.some(T=>T.dictionaryType==="builtin"&&T.dictionaryId===L.id)})),[_,O]),re=S.useMemo(()=>l==="topic"?D:l==="unfiled"?v?[v]:[]:l==="builtin"?ne:[],[l,D,v,ne]),he=S.useMemo(()=>{const L=new Map;return y.forEach(T=>{const oe=Ro(T.createdAt),ge=L.get(oe)??[];ge.push(T),L.set(oe,ge)}),Array.from(L.entries()).map(([T,oe])=>({date:T,words:oe,count:oe.length})).sort((T,oe)=>oe.date.localeCompare(T.date))},[y]),te=S.useMemo(()=>{const L=Ro(Date.now()),T=Date.now(),oe=new Map(g.map(Ae=>[Ae.wordId,Ae])),ge=u.filter(Ae=>Ro(Ae.createdAt)===L).length,ve=g.filter(Ae=>Ro(Ae.lastLearnedAt)===L&&u.some(Se=>Se.wordId===Ae.wordId)).length,ie=u.filter(Ae=>{const Se=oe.get(Ae.wordId);return(Se==null?void 0:Se.nextReviewAt)!==null&&(Se==null?void 0:Se.nextReviewAt)!==void 0&&Se.nextReviewAt<=T}).length,je=u.filter(Ae=>!oe.has(Ae.wordId)).length,ze=u.filter(Ae=>{var Se;return((Se=oe.get(Ae.wordId))==null?void 0:Se.masteryStatus)==="review"}).length,nn=u.filter(Ae=>{var Se;return((Se=oe.get(Ae.wordId))==null?void 0:Se.masteryStatus)==="learning"}).length,xn=u.filter(Ae=>{var Se;return((Se=oe.get(Ae.wordId))==null?void 0:Se.masteryStatus)==="familiar"}).length,qe=u.filter(Ae=>Ae.isFavorite===!0).length;return[{key:"all",name:"全部",wordCount:u.length,icon:un},{key:"todayAdded",name:"今日添加",wordCount:ge,icon:ag},{key:"todayLearned",name:"今日学习",wordCount:ve,icon:sg},{key:"due",name:"需复习",wordCount:ie,icon:ug},{key:"unlearned",name:"未学习",wordCount:je,icon:Su},{key:"known",name:"已认识",wordCount:ze,icon:Po},{key:"learning",name:"不认识",wordCount:nn,icon:dg},{key:"familiar",name:"很熟悉",wordCount:xn,icon:Oo},{key:"favorite",name:"已收藏",wordCount:qe,icon:qo}]},[u,g]),se=async L=>{const T=`${L.dictionaryType}:${L.id}`;if(!U){if(!L.isLearning&&L.status==="inactive"){M("该词库已停用，无法加入学习");return}q(T),M("");try{L.isLearning?await pm(L.dictionaryType,L.id):L.dictionaryType==="unfiled"?await cm():L.dictionaryType==="topic"?await dm(L.id):L.dictionaryType==="builtin"&&await um(L.id),await J(!1)}catch(oe){M(`操作失败：${ip(oe)}`)}finally{q("")}}},fe=()=>{if(!v)return null;const L=v,T=`unfiled:${L.id}`,oe=U===T;return i.jsx("button",{type:"button",disabled:!!U,onClick:()=>void se(L),style:L.isLearning?dp:cp,children:oe?"处理中...":L.isLearning?"移除学习":"加入学习"})},X=L=>L==="builtin"?i.jsx("div",{style:{..._o,background:"#f1f0fa"},children:i.jsx(Nu,{size:19,color:"#8175a8"})}):L==="topic"?i.jsx("div",{style:{..._o,background:"#f4f0ff"},children:i.jsx(Cu,{size:19,color:"#8065c9"})}):i.jsx("div",{style:{..._o,background:"#eef6f8"},children:i.jsx(Qa,{size:19,color:"#6196a4"})}),z=L=>{const T=`${L.dictionaryType}:${L.id}`,oe=U===T,ge=L.status==="inactive",ve=ge&&!L.isLearning;return i.jsx("div",{style:op,children:i.jsxs("div",{style:sp,children:[X(L.dictionaryType),i.jsxs("div",{style:aw,children:[i.jsx("div",{style:ap,children:L.name}),i.jsxs("div",{style:lp,children:[L.wordCount," 个单词"]})]}),ge&&i.jsx("span",{style:lw,children:"已停用"}),i.jsx("button",{type:"button",disabled:!!U||ve,onClick:()=>void se(L),style:L.isLearning?dp:cp,children:oe?"处理中...":L.isLearning?"移除学习":"加入学习"})]})},T)},F=()=>i.jsx("div",{style:ew,children:te.map(L=>{const T=L.icon;return i.jsxs("button",{type:"button",onClick:()=>s(L.key),style:nw,children:[i.jsxs("div",{style:tw,children:[i.jsx("div",{style:iw,children:i.jsx(T,{size:18,strokeWidth:1.8,color:"#8065c9"})}),i.jsx("span",{style:rw,children:L.name})]}),i.jsxs("div",{style:ow,children:[i.jsxs("span",{style:sw,children:[L.wordCount," 个单词"]}),i.jsx(Wo,{size:18,color:"#aaa5b3"})]})]},L.key)})}),j=()=>i.jsxs("div",{style:rp,children:[i.jsx("div",{style:op,children:i.jsxs("div",{style:sp,children:[i.jsx("div",{style:{..._o,background:"#eef6f8"},children:i.jsx(Qa,{size:19,color:"#6196a4"})}),i.jsxs("button",{type:"button",onClick:()=>o(null),style:cw,children:[i.jsx("span",{style:ap,children:"全部单词"}),i.jsxs("span",{style:lp,children:[y.length," 个单词"]})]}),fe()]})}),he.map(L=>i.jsxs("button",{type:"button",onClick:()=>o(L.date),style:dw,children:[i.jsx("span",{style:uw,children:Qx(L.date)}),i.jsxs("span",{style:pw,children:[i.jsxs("span",{style:hw,children:[L.count," 个单词"]}),i.jsx(Wo,{size:17,color:"#aaa5b3"})]})]},L.date))]}),m=()=>{let L=Nu,T="暂无系统词库";return l==="topic"?(L=Cu,T="暂无主题词库"):l==="unfiled"&&(L=Qa,T="未找到未命名词库"),i.jsxs("div",{style:fw,children:[i.jsx(L,{size:30,color:"#b5adca"}),i.jsx("div",{style:gw,children:T})]})},A=()=>W?i.jsx("div",{style:ww,onClick:()=>$(!1),children:i.jsxs("div",{style:vw,onClick:L=>L.stopPropagation(),role:"dialog","aria-modal":"true","aria-labelledby":"dictionary-help-title",children:[i.jsxs("div",{style:kw,children:[i.jsx("div",{id:"dictionary-help-title",style:jw,children:"词库说明"}),i.jsx("button",{type:"button",onClick:()=>$(!1),style:bw,"aria-label":"关闭",children:i.jsx(bt,{size:19})})]}),i.jsxs("div",{style:Sw,children:[i.jsxs("div",{style:rr,children:[i.jsx("div",{style:or,children:"个人词库"}),i.jsx("div",{style:sr,children:"个人词库是唯一的学习汇总词库。 只有加入学习的主题词库、未命名词库和系统词库， 其中的单词才会汇总到这里。 同一个英文单词即使来自多个词库，在个人词库中也只保留一份。"})]}),i.jsx("div",{style:Bo}),i.jsxs("div",{style:rr,children:[i.jsx("div",{style:or,children:"主题词库"}),i.jsx("div",{style:sr,children:"自己创建和管理的分类词库，例如蔬菜、水果等。 可以创建、编辑、停用或删除主题词库。 添加单词时可以选择放入指定主题词库。"})]}),i.jsx("div",{style:Bo}),i.jsxs("div",{style:rr,children:[i.jsx("div",{style:or,children:"未命名词库"}),i.jsx("div",{style:sr,children:"默认自建词库，永久保留，不能删除或停用。 手动添加单词或导入单词时，如果没有指定其他自建词库， 单词默认进入未命名词库。"})]}),i.jsx("div",{style:Bo}),i.jsxs("div",{style:rr,children:[i.jsx("div",{style:or,children:"系统词库"}),i.jsx("div",{style:sr,children:"APP 内置的 JSON 词库，例如不同主题的单词集合。 系统词库作为单词来源，可以选择需要的词库加入学习。"})]}),i.jsx("div",{style:Bo}),i.jsxs("div",{style:rr,children:[i.jsx("div",{style:or,children:"加入学习与移除学习"}),i.jsx("div",{style:sr,children:"加入学习后，该来源词库中的单词会汇总到个人词库， 并纳入学习范围。 移除学习只会取消该来源与个人词库的关联， 不会删除主题词库或未命名词库中的原始单词， 也不会删除系统词库文件。 如果同一个单词仍存在于其他已加入学习的来源中， 它会继续保留在个人词库中。"})]})]}),i.jsx("button",{type:"button",onClick:()=>$(!1),style:Cw,children:"我知道了"})]})}):null;return i.jsxs(bl,{title:"词库管理",headerRight:i.jsxs("div",{style:Gx,children:[i.jsx("button",{type:"button",onClick:()=>$(!0),style:Xx,title:"词库说明","aria-label":"词库说明",children:i.jsx(Su,{size:19})}),i.jsx("button",{type:"button",onClick:()=>void J(),disabled:V,style:Zx,title:"刷新词库","aria-label":"刷新词库",children:i.jsx($o,{size:16,style:{animation:V?"spin 1s linear infinite":void 0}})})]}),children:[i.jsxs("div",{style:Jx,children:[i.jsx(Pp,{tabs:Yx,value:l,onChange:L=>{d(L)}}),V&&i.jsxs("div",{style:mw,children:[i.jsx($o,{size:20,style:{animation:"spin 1s linear infinite"}}),i.jsx("span",{children:"正在读取词库..."})]}),!V&&K&&i.jsxs("div",{style:yw,children:[K,i.jsx("button",{type:"button",onClick:()=>void J(),style:xw,children:"重试"})]}),!V&&!K&&(l==="personal"?F():l==="unfiled"?j():re.length>0?i.jsx("div",{style:rp,children:re.map(z)}):m())]}),A(),i.jsx("style",{children:`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `})]})}const Jx={display:"flex",flexDirection:"column",gap:16,paddingBottom:30,boxSizing:"border-box"},Gx={display:"flex",alignItems:"center",gap:8},Xx={width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,padding:0,border:"none",borderRadius:9,background:"transparent",color:De.secondary,cursor:"pointer"},Zx={width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,padding:0,border:"1px solid #f2eff6",borderRadius:9,background:"#fff",color:De.secondary,cursor:"pointer"},ew={display:"flex",flexDirection:"column",gap:9},nw={width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 13px",border:`1px solid ${De.border}`,borderRadius:10,background:De.surface,cursor:"pointer",textAlign:"left"},tw={display:"flex",alignItems:"center",gap:11,minWidth:0},iw={width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,borderRadius:9,background:De.purpleBg},rw={color:De.text,fontSize:13,fontWeight:500},ow={display:"flex",alignItems:"center",gap:9,flexShrink:0},sw={color:De.secondary,fontSize:11},rp={display:"flex",flexDirection:"column",gap:9},op={padding:"13px",border:`1px solid ${De.border}`,borderRadius:10,background:De.surface},sp={display:"flex",alignItems:"center",gap:10},_o={width:38,height:38,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},aw={flex:1,minWidth:0},ap={color:De.text,fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},lw={flexShrink:0,padding:"4px 7px",borderRadius:5,fontSize:10,color:"#b58a45",background:"#fbf5e9"},lp={color:De.secondary,fontSize:10,marginTop:5},cp={flexShrink:0,padding:"7px 10px",border:"1px solid #e4dcf5",borderRadius:7,background:De.purpleBg,color:De.purpleDark,fontSize:11,cursor:"pointer"},dp={flexShrink:0,padding:"7px 10px",border:`1px solid ${De.border}`,borderRadius:7,background:"#fff",color:De.secondary,fontSize:11,cursor:"pointer"},cw={flex:1,minWidth:0,display:"flex",flexDirection:"column",alignItems:"flex-start",gap:5,padding:0,border:"none",background:"transparent",textAlign:"left",cursor:"pointer"},dw={width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 13px",border:`1px solid ${De.border}`,borderRadius:10,background:De.surface,cursor:"pointer",textAlign:"left"},uw={color:De.text,fontSize:13,fontWeight:500},pw={display:"flex",alignItems:"center",gap:8},hw={color:De.secondary,fontSize:11},fw={display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 20px",border:`1px dashed ${De.border}`,borderRadius:10,background:"#fff",textAlign:"center"},gw={color:De.text,fontSize:13,fontWeight:500,marginTop:12},mw={display:"flex",alignItems:"center",justifyContent:"center",gap:9,padding:30,color:De.secondary,fontSize:12},yw={padding:13,borderRadius:8,background:"#fff5f4",color:"#bd5b55",fontSize:12,lineHeight:1.7},xw={display:"block",marginTop:8,padding:"5px 10px",border:"1px solid #ead6d4",borderRadius:6,background:"#fff",color:"#a65e59",fontSize:11,cursor:"pointer"},ww={position:"fixed",inset:0,zIndex:1e3,display:"flex",alignItems:"center",justifyContent:"center",padding:20,background:"rgba(28, 24, 38, 0.42)",boxSizing:"border-box"},vw={width:"100%",maxWidth:420,maxHeight:"min(80vh, 620px)",display:"flex",flexDirection:"column",padding:20,borderRadius:14,background:"#fff",boxShadow:"0 12px 40px rgba(30, 20, 50, 0.16)",boxSizing:"border-box",overflow:"hidden"},kw={display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,paddingBottom:14,borderBottom:`1px solid ${De.border}`},jw={color:De.text,fontSize:16,fontWeight:600},bw={width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",padding:0,border:"none",borderRadius:7,background:"#f7f6f9",color:De.secondary,cursor:"pointer"},Sw={overflowY:"auto",padding:"4px 2px"},rr={padding:"13px 0"},or={marginBottom:7,color:De.text,fontSize:13,fontWeight:600},sr={color:"#777381",fontSize:12,lineHeight:1.8},Bo={height:1,background:"#f0edf4"},Cw={flexShrink:0,width:"100%",marginTop:12,padding:"11px 14px",border:"none",borderRadius:8,background:De.purple,color:"#fff",fontSize:13,fontWeight:500,cursor:"pointer"},zw=async(o,s)=>{const l=await km(o,s);return window.dispatchEvent(new Event("qingxue:words-change")),l};function Nw(){const[o,s]=S.useState("home"),[l,d]=S.useState("formal"),[u,p]=S.useState(null),[g,f]=S.useState("home"),[y,w]=S.useState(null),[v,C]=S.useState(null),[D,H]=S.useState(null),[_,I]=S.useState(null),[O,Y]=S.useState([]),V=()=>({page:o,categoryId:y,selectedWord:u,detailReturnPage:g,importReturnCategoryId:v,selectedWordListDate:D,selectedPersonalCategoryKey:_}),P=()=>{const te=V();Y(se=>{var X,z;const fe=se[se.length-1];return fe&&fe.page===te.page&&fe.categoryId===te.categoryId&&((X=fe.selectedWord)==null?void 0:X.wordId)===((z=te.selectedWord)==null?void 0:z.wordId)&&fe.selectedWordListDate===te.selectedWordListDate&&fe.selectedPersonalCategoryKey===te.selectedPersonalCategoryKey?se:[...se,te]})},K=()=>{if(O.length===0){s("mine"),w(null),p(null),H(null),I(null);return}const te=O[O.length-1];Y(se=>se.slice(0,-1)),s(te.page),w(te.categoryId),p(te.selectedWord),f(te.detailReturnPage),C(te.importReturnCategoryId),H(te.selectedWordListDate),I(te.selectedPersonalCategoryKey)},M=te=>{te===o&&te!=="categories"||(P(),te==="categories"&&w(null),s(te))},U=te=>{P(),w(te)},q=(te,se)=>{P(),p(te),f(se),s("wordDetail")},W=te=>{P(),H(te),I(null),s("wordListDisplay")},$=te=>{P(),H(null),I(te),s("wordListDisplay")},J=async()=>{try{const te=await jl();d(te.todayCompleted?"free":"formal"),P(),s("learning")}catch(te){console.error("进入学习页面失败：",te),window.alert("暂时无法进入学习，请稍后重试。")}},ne=(te,se)=>{P(),C(se||null),w(se||null),s("import")},re=()=>{K()},he=()=>{K()};return S.useEffect(()=>{const te=fe=>{const X=fe.detail;X&&M(X)},se=()=>{K()};return window.addEventListener("qingxue:navigate",te),window.addEventListener("qingxue:back",se),()=>{window.removeEventListener("qingxue:navigate",te),window.removeEventListener("qingxue:back",se)}}),i.jsxs(jg,{activePage:o,onNavigate:M,showMobileNav:o==="home"||o==="library"||o==="mine"||o==="categories"&&!y,children:[o==="home"&&i.jsx(Km,{onNavigate:te=>{te==="import"?ne():te==="learning"?J():M(te)}}),o==="categories"&&(y?i.jsx(Xm,{categoryId:y,onBack:re,onImport:()=>ne("categories",y)}):i.jsx(Jm,{onOpenCategory:U})),(o==="learning"||o==="wordDetail"&&g==="learning")&&i.jsx(Fy,{mode:l,onBack:K,onViewWord:te=>q(te,"learning")}),o==="mine"&&i.jsx(Zm,{}),o==="devTools"&&i.jsx(Wy,{}),o==="memoryManagement"&&i.jsx(Vy,{}),o==="importManagement"&&i.jsx(Ux,{}),o==="csv"&&i.jsx(hx,{onBack:K}),o==="dictionaryManagement"&&i.jsx(Kx,{onOpenWordList:W,onOpenPersonalCategory:$}),o==="wordListDisplay"&&i.jsx(Ny,{dateKey:D,categoryKey:_,onViewWord:te=>q(te,"wordListDisplay")}),o==="import"&&i.jsx(ty,{onBack:he,onLookup:Sp,onAddWord:zw,categoryId:v||void 0}),o==="library"&&i.jsx(Oy,{onImport:()=>ne()}),o==="wordDetail"&&u&&i.jsx("div",{className:"word-detail-overlay",children:i.jsx(Ky,{word:u,onBack:K})})]})}Zf.createRoot(document.getElementById("root")).render(i.jsx(Vf.StrictMode,{children:i.jsx(Nw,{})}));
