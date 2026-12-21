(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))f(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&f(h)}).observe(document,{childList:!0,subtree:!0});function c(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function f(d){if(d.ep)return;d.ep=!0;const p=c(d);fetch(d.href,p)}})();function Bu(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var ll={exports:{}},qr={},al={exports:{}},ye={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yu;function hp(){if(yu)return ye;yu=1;var l=Symbol.for("react.element"),a=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.provider"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),j=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),I=Symbol.iterator;function P(y){return y===null||typeof y!="object"?null:(y=I&&y[I]||y["@@iterator"],typeof y=="function"?y:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},O=Object.assign,D={};function R(y,E,q){this.props=y,this.context=E,this.refs=D,this.updater=q||T}R.prototype.isReactComponent={},R.prototype.setState=function(y,E){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,E,"setState")},R.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function G(){}G.prototype=R.prototype;function ce(y,E,q){this.props=y,this.context=E,this.refs=D,this.updater=q||T}var te=ce.prototype=new G;te.constructor=ce,O(te,R.prototype),te.isPureReactComponent=!0;var oe=Array.isArray,U=Object.prototype.hasOwnProperty,re={current:null},de={key:!0,ref:!0,__self:!0,__source:!0};function H(y,E,q){var _,ae={},fe=null,pe=null;if(E!=null)for(_ in E.ref!==void 0&&(pe=E.ref),E.key!==void 0&&(fe=""+E.key),E)U.call(E,_)&&!de.hasOwnProperty(_)&&(ae[_]=E[_]);var B=arguments.length-2;if(B===1)ae.children=q;else if(1<B){for(var he=Array(B),ze=0;ze<B;ze++)he[ze]=arguments[ze+2];ae.children=he}if(y&&y.defaultProps)for(_ in B=y.defaultProps,B)ae[_]===void 0&&(ae[_]=B[_]);return{$$typeof:l,type:y,key:fe,ref:pe,props:ae,_owner:re.current}}function W(y,E){return{$$typeof:l,type:y.type,key:E,ref:y.ref,props:y.props,_owner:y._owner}}function Y(y){return typeof y=="object"&&y!==null&&y.$$typeof===l}function se(y){var E={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(q){return E[q]})}var ne=/\/+/g;function Ne(y,E){return typeof y=="object"&&y!==null&&y.key!=null?se(""+y.key):E.toString(36)}function je(y,E,q,_,ae){var fe=typeof y;(fe==="undefined"||fe==="boolean")&&(y=null);var pe=!1;if(y===null)pe=!0;else switch(fe){case"string":case"number":pe=!0;break;case"object":switch(y.$$typeof){case l:case a:pe=!0}}if(pe)return pe=y,ae=ae(pe),y=_===""?"."+Ne(pe,0):_,oe(ae)?(q="",y!=null&&(q=y.replace(ne,"$&/")+"/"),je(ae,E,q,"",function(ze){return ze})):ae!=null&&(Y(ae)&&(ae=W(ae,q+(!ae.key||pe&&pe.key===ae.key?"":(""+ae.key).replace(ne,"$&/")+"/")+y)),E.push(ae)),1;if(pe=0,_=_===""?".":_+":",oe(y))for(var B=0;B<y.length;B++){fe=y[B];var he=_+Ne(fe,B);pe+=je(fe,E,q,he,ae)}else if(he=P(y),typeof he=="function")for(y=he.call(y),B=0;!(fe=y.next()).done;)fe=fe.value,he=_+Ne(fe,B++),pe+=je(fe,E,q,he,ae);else if(fe==="object")throw E=String(y),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.");return pe}function me(y,E,q){if(y==null)return y;var _=[],ae=0;return je(y,_,"","",function(fe){return E.call(q,fe,ae++)}),_}function ke(y){if(y._status===-1){var E=y._result;E=E(),E.then(function(q){(y._status===0||y._status===-1)&&(y._status=1,y._result=q)},function(q){(y._status===0||y._status===-1)&&(y._status=2,y._result=q)}),y._status===-1&&(y._status=0,y._result=E)}if(y._status===1)return y._result.default;throw y._result}var we={current:null},b={transition:null},Q={ReactCurrentDispatcher:we,ReactCurrentBatchConfig:b,ReactCurrentOwner:re};function N(){throw Error("act(...) is not supported in production builds of React.")}return ye.Children={map:me,forEach:function(y,E,q){me(y,function(){E.apply(this,arguments)},q)},count:function(y){var E=0;return me(y,function(){E++}),E},toArray:function(y){return me(y,function(E){return E})||[]},only:function(y){if(!Y(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},ye.Component=R,ye.Fragment=c,ye.Profiler=d,ye.PureComponent=ce,ye.StrictMode=f,ye.Suspense=v,ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,ye.act=N,ye.cloneElement=function(y,E,q){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var _=O({},y.props),ae=y.key,fe=y.ref,pe=y._owner;if(E!=null){if(E.ref!==void 0&&(fe=E.ref,pe=re.current),E.key!==void 0&&(ae=""+E.key),y.type&&y.type.defaultProps)var B=y.type.defaultProps;for(he in E)U.call(E,he)&&!de.hasOwnProperty(he)&&(_[he]=E[he]===void 0&&B!==void 0?B[he]:E[he])}var he=arguments.length-2;if(he===1)_.children=q;else if(1<he){B=Array(he);for(var ze=0;ze<he;ze++)B[ze]=arguments[ze+2];_.children=B}return{$$typeof:l,type:y.type,key:ae,ref:fe,props:_,_owner:pe}},ye.createContext=function(y){return y={$$typeof:h,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:p,_context:y},y.Consumer=y},ye.createElement=H,ye.createFactory=function(y){var E=H.bind(null,y);return E.type=y,E},ye.createRef=function(){return{current:null}},ye.forwardRef=function(y){return{$$typeof:g,render:y}},ye.isValidElement=Y,ye.lazy=function(y){return{$$typeof:z,_payload:{_status:-1,_result:y},_init:ke}},ye.memo=function(y,E){return{$$typeof:j,type:y,compare:E===void 0?null:E}},ye.startTransition=function(y){var E=b.transition;b.transition={};try{y()}finally{b.transition=E}},ye.unstable_act=N,ye.useCallback=function(y,E){return we.current.useCallback(y,E)},ye.useContext=function(y){return we.current.useContext(y)},ye.useDebugValue=function(){},ye.useDeferredValue=function(y){return we.current.useDeferredValue(y)},ye.useEffect=function(y,E){return we.current.useEffect(y,E)},ye.useId=function(){return we.current.useId()},ye.useImperativeHandle=function(y,E,q){return we.current.useImperativeHandle(y,E,q)},ye.useInsertionEffect=function(y,E){return we.current.useInsertionEffect(y,E)},ye.useLayoutEffect=function(y,E){return we.current.useLayoutEffect(y,E)},ye.useMemo=function(y,E){return we.current.useMemo(y,E)},ye.useReducer=function(y,E,q){return we.current.useReducer(y,E,q)},ye.useRef=function(y){return we.current.useRef(y)},ye.useState=function(y){return we.current.useState(y)},ye.useSyncExternalStore=function(y,E,q){return we.current.useSyncExternalStore(y,E,q)},ye.useTransition=function(){return we.current.useTransition()},ye.version="18.3.1",ye}var xu;function jl(){return xu||(xu=1,al.exports=hp()),al.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vu;function gp(){if(vu)return qr;vu=1;var l=jl(),a=Symbol.for("react.element"),c=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,d=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};function h(g,v,j){var z,I={},P=null,T=null;j!==void 0&&(P=""+j),v.key!==void 0&&(P=""+v.key),v.ref!==void 0&&(T=v.ref);for(z in v)f.call(v,z)&&!p.hasOwnProperty(z)&&(I[z]=v[z]);if(g&&g.defaultProps)for(z in v=g.defaultProps,v)I[z]===void 0&&(I[z]=v[z]);return{$$typeof:a,type:g,key:P,ref:T,props:I,_owner:d.current}}return qr.Fragment=c,qr.jsx=h,qr.jsxs=h,qr}var wu;function yp(){return wu||(wu=1,ll.exports=gp()),ll.exports}var o=yp(),L=jl();const xp=Bu(L);var is={},cl={exports:{}},nt={},ul={exports:{}},dl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ju;function vp(){return ju||(ju=1,(function(l){function a(b,Q){var N=b.length;b.push(Q);e:for(;0<N;){var y=N-1>>>1,E=b[y];if(0<d(E,Q))b[y]=Q,b[N]=E,N=y;else break e}}function c(b){return b.length===0?null:b[0]}function f(b){if(b.length===0)return null;var Q=b[0],N=b.pop();if(N!==Q){b[0]=N;e:for(var y=0,E=b.length,q=E>>>1;y<q;){var _=2*(y+1)-1,ae=b[_],fe=_+1,pe=b[fe];if(0>d(ae,N))fe<E&&0>d(pe,ae)?(b[y]=pe,b[fe]=N,y=fe):(b[y]=ae,b[_]=N,y=_);else if(fe<E&&0>d(pe,N))b[y]=pe,b[fe]=N,y=fe;else break e}}return Q}function d(b,Q){var N=b.sortIndex-Q.sortIndex;return N!==0?N:b.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var p=performance;l.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();l.unstable_now=function(){return h.now()-g}}var v=[],j=[],z=1,I=null,P=3,T=!1,O=!1,D=!1,R=typeof setTimeout=="function"?setTimeout:null,G=typeof clearTimeout=="function"?clearTimeout:null,ce=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function te(b){for(var Q=c(j);Q!==null;){if(Q.callback===null)f(j);else if(Q.startTime<=b)f(j),Q.sortIndex=Q.expirationTime,a(v,Q);else break;Q=c(j)}}function oe(b){if(D=!1,te(b),!O)if(c(v)!==null)O=!0,ke(U);else{var Q=c(j);Q!==null&&we(oe,Q.startTime-b)}}function U(b,Q){O=!1,D&&(D=!1,G(H),H=-1),T=!0;var N=P;try{for(te(Q),I=c(v);I!==null&&(!(I.expirationTime>Q)||b&&!se());){var y=I.callback;if(typeof y=="function"){I.callback=null,P=I.priorityLevel;var E=y(I.expirationTime<=Q);Q=l.unstable_now(),typeof E=="function"?I.callback=E:I===c(v)&&f(v),te(Q)}else f(v);I=c(v)}if(I!==null)var q=!0;else{var _=c(j);_!==null&&we(oe,_.startTime-Q),q=!1}return q}finally{I=null,P=N,T=!1}}var re=!1,de=null,H=-1,W=5,Y=-1;function se(){return!(l.unstable_now()-Y<W)}function ne(){if(de!==null){var b=l.unstable_now();Y=b;var Q=!0;try{Q=de(!0,b)}finally{Q?Ne():(re=!1,de=null)}}else re=!1}var Ne;if(typeof ce=="function")Ne=function(){ce(ne)};else if(typeof MessageChannel<"u"){var je=new MessageChannel,me=je.port2;je.port1.onmessage=ne,Ne=function(){me.postMessage(null)}}else Ne=function(){R(ne,0)};function ke(b){de=b,re||(re=!0,Ne())}function we(b,Q){H=R(function(){b(l.unstable_now())},Q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(b){b.callback=null},l.unstable_continueExecution=function(){O||T||(O=!0,ke(U))},l.unstable_forceFrameRate=function(b){0>b||125<b?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<b?Math.floor(1e3/b):5},l.unstable_getCurrentPriorityLevel=function(){return P},l.unstable_getFirstCallbackNode=function(){return c(v)},l.unstable_next=function(b){switch(P){case 1:case 2:case 3:var Q=3;break;default:Q=P}var N=P;P=Q;try{return b()}finally{P=N}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(b,Q){switch(b){case 1:case 2:case 3:case 4:case 5:break;default:b=3}var N=P;P=b;try{return Q()}finally{P=N}},l.unstable_scheduleCallback=function(b,Q,N){var y=l.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?y+N:y):N=y,b){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=N+E,b={id:z++,callback:Q,priorityLevel:b,startTime:N,expirationTime:E,sortIndex:-1},N>y?(b.sortIndex=N,a(j,b),c(v)===null&&b===c(j)&&(D?(G(H),H=-1):D=!0,we(oe,N-y))):(b.sortIndex=E,a(v,b),O||T||(O=!0,ke(U))),b},l.unstable_shouldYield=se,l.unstable_wrapCallback=function(b){var Q=P;return function(){var N=P;P=Q;try{return b.apply(this,arguments)}finally{P=N}}}})(dl)),dl}var ku;function wp(){return ku||(ku=1,ul.exports=vp()),ul.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Su;function jp(){if(Su)return nt;Su=1;var l=jl(),a=wp();function c(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,d={};function p(e,t){h(e,t),h(e+"Capture",t)}function h(e,t){for(d[e]=t,e=0;e<t.length;e++)f.add(t[e])}var g=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,j=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,z={},I={};function P(e){return v.call(I,e)?!0:v.call(z,e)?!1:j.test(e)?I[e]=!0:(z[e]=!0,!1)}function T(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function O(e,t,n,r){if(t===null||typeof t>"u"||T(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function D(e,t,n,r,s,i,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=u}var R={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){R[e]=new D(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];R[t]=new D(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){R[e]=new D(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){R[e]=new D(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){R[e]=new D(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){R[e]=new D(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){R[e]=new D(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){R[e]=new D(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){R[e]=new D(e,5,!1,e.toLowerCase(),null,!1,!1)});var G=/[\-:]([a-z])/g;function ce(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(G,ce);R[t]=new D(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(G,ce);R[t]=new D(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(G,ce);R[t]=new D(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){R[e]=new D(e,1,!1,e.toLowerCase(),null,!1,!1)}),R.xlinkHref=new D("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){R[e]=new D(e,1,!1,e.toLowerCase(),null,!0,!0)});function te(e,t,n,r){var s=R.hasOwnProperty(t)?R[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(O(t,n,s,r)&&(n=null),r||s===null?P(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var oe=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,U=Symbol.for("react.element"),re=Symbol.for("react.portal"),de=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),Y=Symbol.for("react.provider"),se=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),Ne=Symbol.for("react.suspense"),je=Symbol.for("react.suspense_list"),me=Symbol.for("react.memo"),ke=Symbol.for("react.lazy"),we=Symbol.for("react.offscreen"),b=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=b&&e[b]||e["@@iterator"],typeof e=="function"?e:null)}var N=Object.assign,y;function E(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var q=!1;function _(e,t){if(!e||q)return"";q=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(C){var r=C}Reflect.construct(e,[],t)}else{try{t.call()}catch(C){r=C}e.call(t.prototype)}else{try{throw Error()}catch(C){r=C}e()}}catch(C){if(C&&r&&typeof C.stack=="string"){for(var s=C.stack.split(`
`),i=r.stack.split(`
`),u=s.length-1,m=i.length-1;1<=u&&0<=m&&s[u]!==i[m];)m--;for(;1<=u&&0<=m;u--,m--)if(s[u]!==i[m]){if(u!==1||m!==1)do if(u--,m--,0>m||s[u]!==i[m]){var x=`
`+s[u].replace(" at new "," at ");return e.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",e.displayName)),x}while(1<=u&&0<=m);break}}}finally{q=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?E(e):""}function ae(e){switch(e.tag){case 5:return E(e.type);case 16:return E("Lazy");case 13:return E("Suspense");case 19:return E("SuspenseList");case 0:case 2:case 15:return e=_(e.type,!1),e;case 11:return e=_(e.type.render,!1),e;case 1:return e=_(e.type,!0),e;default:return""}}function fe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case de:return"Fragment";case re:return"Portal";case W:return"Profiler";case H:return"StrictMode";case Ne:return"Suspense";case je:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case se:return(e.displayName||"Context")+".Consumer";case Y:return(e._context.displayName||"Context")+".Provider";case ne:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case me:return t=e.displayName||null,t!==null?t:fe(e.type)||"Memo";case ke:t=e._payload,e=e._init;try{return fe(e(t))}catch{}}return null}function pe(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fe(t);case 8:return t===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function B(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function he(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ze(e){var t=he(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(u){r=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function It(e){e._valueTracker||(e._valueTracker=ze(e))}function dn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=he(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function lt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _n(e,t){var n=t.checked;return N({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Dn(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=B(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ir(e,t){t=t.checked,t!=null&&te(e,"checked",t,!1)}function at(e,t){ir(e,t);var n=B(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ft(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ft(e,t.type,B(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function gs(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ft(e,t,n){(t!=="number"||lt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Wt=Array.isArray;function Ln(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+B(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function ys(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(c(91));return N({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function zl(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(c(92));if(Wt(n)){if(1<n.length)throw Error(c(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:B(n)}}function bl(e,t){var n=B(t.value),r=B(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Il(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function _l(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?_l(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Gr,Dl=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Gr=Gr||document.createElement("div"),Gr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Gr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function lr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ar={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xd=["Webkit","ms","Moz","O"];Object.keys(ar).forEach(function(e){xd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ar[t]=ar[e]})});function Ll(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ar.hasOwnProperty(e)&&ar[e]?(""+t).trim():t+"px"}function Pl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=Ll(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var vd=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vs(e,t){if(t){if(vd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(c(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(c(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(c(61))}if(t.style!=null&&typeof t.style!="object")throw Error(c(62))}}function ws(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var js=null;function ks(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ss=null,Pn=null,Tn=null;function Tl(e){if(e=_r(e)){if(typeof Ss!="function")throw Error(c(280));var t=e.stateNode;t&&(t=jo(t),Ss(e.stateNode,e.type,t))}}function Ml(e){Pn?Tn?Tn.push(e):Tn=[e]:Pn=e}function Rl(){if(Pn){var e=Pn,t=Tn;if(Tn=Pn=null,Tl(e),t)for(e=0;e<t.length;e++)Tl(t[e])}}function Al(e,t){return e(t)}function Ol(){}var Ns=!1;function Fl(e,t,n){if(Ns)return e(t,n);Ns=!0;try{return Al(e,t,n)}finally{Ns=!1,(Pn!==null||Tn!==null)&&(Ol(),Rl())}}function cr(e,t){var n=e.stateNode;if(n===null)return null;var r=jo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,t,typeof n));return n}var Cs=!1;if(g)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){Cs=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{Cs=!1}function wd(e,t,n,r,s,i,u,m,x){var C=Array.prototype.slice.call(arguments,3);try{t.apply(n,C)}catch(A){this.onError(A)}}var dr=!1,Jr=null,Zr=!1,Es=null,jd={onError:function(e){dr=!0,Jr=e}};function kd(e,t,n,r,s,i,u,m,x){dr=!1,Jr=null,wd.apply(jd,arguments)}function Sd(e,t,n,r,s,i,u,m,x){if(kd.apply(this,arguments),dr){if(dr){var C=Jr;dr=!1,Jr=null}else throw Error(c(198));Zr||(Zr=!0,Es=C)}}function fn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Wl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ul(e){if(fn(e)!==e)throw Error(c(188))}function Nd(e){var t=e.alternate;if(!t){if(t=fn(e),t===null)throw Error(c(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return Ul(s),e;if(i===r)return Ul(s),t;i=i.sibling}throw Error(c(188))}if(n.return!==r.return)n=s,r=i;else{for(var u=!1,m=s.child;m;){if(m===n){u=!0,n=s,r=i;break}if(m===r){u=!0,r=s,n=i;break}m=m.sibling}if(!u){for(m=i.child;m;){if(m===n){u=!0,n=i,r=s;break}if(m===r){u=!0,r=i,n=s;break}m=m.sibling}if(!u)throw Error(c(189))}}if(n.alternate!==r)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:t}function $l(e){return e=Nd(e),e!==null?Vl(e):null}function Vl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Vl(e);if(t!==null)return t;e=e.sibling}return null}var Hl=a.unstable_scheduleCallback,ql=a.unstable_cancelCallback,Cd=a.unstable_shouldYield,Ed=a.unstable_requestPaint,Te=a.unstable_now,zd=a.unstable_getCurrentPriorityLevel,zs=a.unstable_ImmediatePriority,Bl=a.unstable_UserBlockingPriority,eo=a.unstable_NormalPriority,bd=a.unstable_LowPriority,Ql=a.unstable_IdlePriority,to=null,Nt=null;function Id(e){if(Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(to,e,void 0,(e.current.flags&128)===128)}catch{}}var yt=Math.clz32?Math.clz32:Ld,_d=Math.log,Dd=Math.LN2;function Ld(e){return e>>>=0,e===0?32:31-(_d(e)/Dd|0)|0}var no=64,ro=4194304;function fr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function oo(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,i=e.pingedLanes,u=n&268435455;if(u!==0){var m=u&~s;m!==0?r=fr(m):(i&=u,i!==0&&(r=fr(i)))}else u=n&~s,u!==0?r=fr(u):i!==0&&(r=fr(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&s)===0&&(s=r&-r,i=t&-t,s>=i||s===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-yt(t),s=1<<n,r|=e[n],t&=~s;return r}function Pd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Td(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,i=e.pendingLanes;0<i;){var u=31-yt(i),m=1<<u,x=s[u];x===-1?((m&n)===0||(m&r)!==0)&&(s[u]=Pd(m,t)):x<=t&&(e.expiredLanes|=m),i&=~m}}function bs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Kl(){var e=no;return no<<=1,(no&4194240)===0&&(no=64),e}function Is(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-yt(t),e[t]=n}function Md(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-yt(n),i=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~i}}function _s(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-yt(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var Se=0;function Yl(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Xl,Ds,Gl,Jl,Zl,Ls=!1,so=[],Ut=null,$t=null,Vt=null,mr=new Map,hr=new Map,Ht=[],Rd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ea(e,t){switch(e){case"focusin":case"focusout":Ut=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":Vt=null;break;case"pointerover":case"pointerout":mr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hr.delete(t.pointerId)}}function gr(e,t,n,r,s,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},t!==null&&(t=_r(t),t!==null&&Ds(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Ad(e,t,n,r,s){switch(t){case"focusin":return Ut=gr(Ut,e,t,n,r,s),!0;case"dragenter":return $t=gr($t,e,t,n,r,s),!0;case"mouseover":return Vt=gr(Vt,e,t,n,r,s),!0;case"pointerover":var i=s.pointerId;return mr.set(i,gr(mr.get(i)||null,e,t,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,hr.set(i,gr(hr.get(i)||null,e,t,n,r,s)),!0}return!1}function ta(e){var t=pn(e.target);if(t!==null){var n=fn(t);if(n!==null){if(t=n.tag,t===13){if(t=Wl(n),t!==null){e.blockedOn=t,Zl(e.priority,function(){Gl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function io(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ts(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);js=r,n.target.dispatchEvent(r),js=null}else return t=_r(n),t!==null&&Ds(t),e.blockedOn=n,!1;t.shift()}return!0}function na(e,t,n){io(e)&&n.delete(t)}function Od(){Ls=!1,Ut!==null&&io(Ut)&&(Ut=null),$t!==null&&io($t)&&($t=null),Vt!==null&&io(Vt)&&(Vt=null),mr.forEach(na),hr.forEach(na)}function yr(e,t){e.blockedOn===t&&(e.blockedOn=null,Ls||(Ls=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Od)))}function xr(e){function t(s){return yr(s,e)}if(0<so.length){yr(so[0],e);for(var n=1;n<so.length;n++){var r=so[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ut!==null&&yr(Ut,e),$t!==null&&yr($t,e),Vt!==null&&yr(Vt,e),mr.forEach(t),hr.forEach(t),n=0;n<Ht.length;n++)r=Ht[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ht.length&&(n=Ht[0],n.blockedOn===null);)ta(n),n.blockedOn===null&&Ht.shift()}var Mn=oe.ReactCurrentBatchConfig,lo=!0;function Fd(e,t,n,r){var s=Se,i=Mn.transition;Mn.transition=null;try{Se=1,Ps(e,t,n,r)}finally{Se=s,Mn.transition=i}}function Wd(e,t,n,r){var s=Se,i=Mn.transition;Mn.transition=null;try{Se=4,Ps(e,t,n,r)}finally{Se=s,Mn.transition=i}}function Ps(e,t,n,r){if(lo){var s=Ts(e,t,n,r);if(s===null)Gs(e,t,r,ao,n),ea(e,r);else if(Ad(s,e,t,n,r))r.stopPropagation();else if(ea(e,r),t&4&&-1<Rd.indexOf(e)){for(;s!==null;){var i=_r(s);if(i!==null&&Xl(i),i=Ts(e,t,n,r),i===null&&Gs(e,t,r,ao,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Gs(e,t,r,null,n)}}var ao=null;function Ts(e,t,n,r){if(ao=null,e=ks(r),e=pn(e),e!==null)if(t=fn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Wl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ao=e,null}function ra(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(zd()){case zs:return 1;case Bl:return 4;case eo:case bd:return 16;case Ql:return 536870912;default:return 16}default:return 16}}var qt=null,Ms=null,co=null;function oa(){if(co)return co;var e,t=Ms,n=t.length,r,s="value"in qt?qt.value:qt.textContent,i=s.length;for(e=0;e<n&&t[e]===s[e];e++);var u=n-e;for(r=1;r<=u&&t[n-r]===s[i-r];r++);return co=s.slice(e,1<r?1-r:void 0)}function uo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fo(){return!0}function sa(){return!1}function rt(e){function t(n,r,s,i,u){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(n=e[m],this[m]=n?n(i):i[m]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?fo:sa,this.isPropagationStopped=sa,this}return N(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fo)},persist:function(){},isPersistent:fo}),t}var Rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rs=rt(Rn),vr=N({},Rn,{view:0,detail:0}),Ud=rt(vr),As,Os,wr,po=N({},vr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ws,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wr&&(wr&&e.type==="mousemove"?(As=e.screenX-wr.screenX,Os=e.screenY-wr.screenY):Os=As=0,wr=e),As)},movementY:function(e){return"movementY"in e?e.movementY:Os}}),ia=rt(po),$d=N({},po,{dataTransfer:0}),Vd=rt($d),Hd=N({},vr,{relatedTarget:0}),Fs=rt(Hd),qd=N({},Rn,{animationName:0,elapsedTime:0,pseudoElement:0}),Bd=rt(qd),Qd=N({},Rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Kd=rt(Qd),Yd=N({},Rn,{data:0}),la=rt(Yd),Xd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Jd[e])?!!t[e]:!1}function Ws(){return Zd}var ef=N({},vr,{key:function(e){if(e.key){var t=Xd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=uo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ws,charCode:function(e){return e.type==="keypress"?uo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),tf=rt(ef),nf=N({},po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),aa=rt(nf),rf=N({},vr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ws}),of=rt(rf),sf=N({},Rn,{propertyName:0,elapsedTime:0,pseudoElement:0}),lf=rt(sf),af=N({},po,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cf=rt(af),uf=[9,13,27,32],Us=g&&"CompositionEvent"in window,jr=null;g&&"documentMode"in document&&(jr=document.documentMode);var df=g&&"TextEvent"in window&&!jr,ca=g&&(!Us||jr&&8<jr&&11>=jr),ua=" ",da=!1;function fa(e,t){switch(e){case"keyup":return uf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var An=!1;function ff(e,t){switch(e){case"compositionend":return pa(t);case"keypress":return t.which!==32?null:(da=!0,ua);case"textInput":return e=t.data,e===ua&&da?null:e;default:return null}}function pf(e,t){if(An)return e==="compositionend"||!Us&&fa(e,t)?(e=oa(),co=Ms=qt=null,An=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ca&&t.locale!=="ko"?null:t.data;default:return null}}var mf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ma(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!mf[e.type]:t==="textarea"}function ha(e,t,n,r){Ml(r),t=xo(t,"onChange"),0<t.length&&(n=new Rs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var kr=null,Sr=null;function hf(e){Pa(e,0)}function mo(e){var t=$n(e);if(dn(t))return e}function gf(e,t){if(e==="change")return t}var ga=!1;if(g){var $s;if(g){var Vs="oninput"in document;if(!Vs){var ya=document.createElement("div");ya.setAttribute("oninput","return;"),Vs=typeof ya.oninput=="function"}$s=Vs}else $s=!1;ga=$s&&(!document.documentMode||9<document.documentMode)}function xa(){kr&&(kr.detachEvent("onpropertychange",va),Sr=kr=null)}function va(e){if(e.propertyName==="value"&&mo(Sr)){var t=[];ha(t,Sr,e,ks(e)),Fl(hf,t)}}function yf(e,t,n){e==="focusin"?(xa(),kr=t,Sr=n,kr.attachEvent("onpropertychange",va)):e==="focusout"&&xa()}function xf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mo(Sr)}function vf(e,t){if(e==="click")return mo(t)}function wf(e,t){if(e==="input"||e==="change")return mo(t)}function jf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var xt=typeof Object.is=="function"?Object.is:jf;function Nr(e,t){if(xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!v.call(t,s)||!xt(e[s],t[s]))return!1}return!0}function wa(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ja(e,t){var n=wa(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wa(n)}}function ka(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ka(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sa(){for(var e=window,t=lt();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lt(e.document)}return t}function Hs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function kf(e){var t=Sa(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ka(n.ownerDocument.documentElement,n)){if(r!==null&&Hs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!e.extend&&i>r&&(s=r,r=i,i=s),s=ja(n,i);var u=ja(n,r);s&&u&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Sf=g&&"documentMode"in document&&11>=document.documentMode,On=null,qs=null,Cr=null,Bs=!1;function Na(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bs||On==null||On!==lt(r)||(r=On,"selectionStart"in r&&Hs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cr&&Nr(Cr,r)||(Cr=r,r=xo(qs,"onSelect"),0<r.length&&(t=new Rs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=On)))}function ho(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Fn={animationend:ho("Animation","AnimationEnd"),animationiteration:ho("Animation","AnimationIteration"),animationstart:ho("Animation","AnimationStart"),transitionend:ho("Transition","TransitionEnd")},Qs={},Ca={};g&&(Ca=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function go(e){if(Qs[e])return Qs[e];if(!Fn[e])return e;var t=Fn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ca)return Qs[e]=t[n];return e}var Ea=go("animationend"),za=go("animationiteration"),ba=go("animationstart"),Ia=go("transitionend"),_a=new Map,Da="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Bt(e,t){_a.set(e,t),p(t,[e])}for(var Ks=0;Ks<Da.length;Ks++){var Ys=Da[Ks],Nf=Ys.toLowerCase(),Cf=Ys[0].toUpperCase()+Ys.slice(1);Bt(Nf,"on"+Cf)}Bt(Ea,"onAnimationEnd"),Bt(za,"onAnimationIteration"),Bt(ba,"onAnimationStart"),Bt("dblclick","onDoubleClick"),Bt("focusin","onFocus"),Bt("focusout","onBlur"),Bt(Ia,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),p("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),p("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),p("onBeforeInput",["compositionend","keypress","textInput","paste"]),p("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),p("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ef=new Set("cancel close invalid load scroll toggle".split(" ").concat(Er));function La(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Sd(r,t,void 0,e),e.currentTarget=null}function Pa(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var u=r.length-1;0<=u;u--){var m=r[u],x=m.instance,C=m.currentTarget;if(m=m.listener,x!==i&&s.isPropagationStopped())break e;La(s,m,C),i=x}else for(u=0;u<r.length;u++){if(m=r[u],x=m.instance,C=m.currentTarget,m=m.listener,x!==i&&s.isPropagationStopped())break e;La(s,m,C),i=x}}}if(Zr)throw e=Es,Zr=!1,Es=null,e}function be(e,t){var n=t[ri];n===void 0&&(n=t[ri]=new Set);var r=e+"__bubble";n.has(r)||(Ta(t,e,2,!1),n.add(r))}function Xs(e,t,n){var r=0;t&&(r|=4),Ta(n,e,r,t)}var yo="_reactListening"+Math.random().toString(36).slice(2);function zr(e){if(!e[yo]){e[yo]=!0,f.forEach(function(n){n!=="selectionchange"&&(Ef.has(n)||Xs(n,!1,e),Xs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yo]||(t[yo]=!0,Xs("selectionchange",!1,t))}}function Ta(e,t,n,r){switch(ra(t)){case 1:var s=Fd;break;case 4:s=Wd;break;default:s=Ps}n=s.bind(null,t,n,e),s=void 0,!Cs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Gs(e,t,n,r,s){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var m=r.stateNode.containerInfo;if(m===s||m.nodeType===8&&m.parentNode===s)break;if(u===4)for(u=r.return;u!==null;){var x=u.tag;if((x===3||x===4)&&(x=u.stateNode.containerInfo,x===s||x.nodeType===8&&x.parentNode===s))return;u=u.return}for(;m!==null;){if(u=pn(m),u===null)return;if(x=u.tag,x===5||x===6){r=i=u;continue e}m=m.parentNode}}r=r.return}Fl(function(){var C=i,A=ks(n),F=[];e:{var M=_a.get(e);if(M!==void 0){var K=Rs,J=e;switch(e){case"keypress":if(uo(n)===0)break e;case"keydown":case"keyup":K=tf;break;case"focusin":J="focus",K=Fs;break;case"focusout":J="blur",K=Fs;break;case"beforeblur":case"afterblur":K=Fs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":K=ia;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":K=Vd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":K=of;break;case Ea:case za:case ba:K=Bd;break;case Ia:K=lf;break;case"scroll":K=Ud;break;case"wheel":K=cf;break;case"copy":case"cut":case"paste":K=Kd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":K=aa}var Z=(t&4)!==0,Me=!Z&&e==="scroll",k=Z?M!==null?M+"Capture":null:M;Z=[];for(var w=C,S;w!==null;){S=w;var $=S.stateNode;if(S.tag===5&&$!==null&&(S=$,k!==null&&($=cr(w,k),$!=null&&Z.push(br(w,$,S)))),Me)break;w=w.return}0<Z.length&&(M=new K(M,J,null,n,A),F.push({event:M,listeners:Z}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",M&&n!==js&&(J=n.relatedTarget||n.fromElement)&&(pn(J)||J[_t]))break e;if((K||M)&&(M=A.window===A?A:(M=A.ownerDocument)?M.defaultView||M.parentWindow:window,K?(J=n.relatedTarget||n.toElement,K=C,J=J?pn(J):null,J!==null&&(Me=fn(J),J!==Me||J.tag!==5&&J.tag!==6)&&(J=null)):(K=null,J=C),K!==J)){if(Z=ia,$="onMouseLeave",k="onMouseEnter",w="mouse",(e==="pointerout"||e==="pointerover")&&(Z=aa,$="onPointerLeave",k="onPointerEnter",w="pointer"),Me=K==null?M:$n(K),S=J==null?M:$n(J),M=new Z($,w+"leave",K,n,A),M.target=Me,M.relatedTarget=S,$=null,pn(A)===C&&(Z=new Z(k,w+"enter",J,n,A),Z.target=S,Z.relatedTarget=Me,$=Z),Me=$,K&&J)t:{for(Z=K,k=J,w=0,S=Z;S;S=Wn(S))w++;for(S=0,$=k;$;$=Wn($))S++;for(;0<w-S;)Z=Wn(Z),w--;for(;0<S-w;)k=Wn(k),S--;for(;w--;){if(Z===k||k!==null&&Z===k.alternate)break t;Z=Wn(Z),k=Wn(k)}Z=null}else Z=null;K!==null&&Ma(F,M,K,Z,!1),J!==null&&Me!==null&&Ma(F,Me,J,Z,!0)}}e:{if(M=C?$n(C):window,K=M.nodeName&&M.nodeName.toLowerCase(),K==="select"||K==="input"&&M.type==="file")var ee=gf;else if(ma(M))if(ga)ee=wf;else{ee=xf;var ie=yf}else(K=M.nodeName)&&K.toLowerCase()==="input"&&(M.type==="checkbox"||M.type==="radio")&&(ee=vf);if(ee&&(ee=ee(e,C))){ha(F,ee,n,A);break e}ie&&ie(e,M,C),e==="focusout"&&(ie=M._wrapperState)&&ie.controlled&&M.type==="number"&&Ft(M,"number",M.value)}switch(ie=C?$n(C):window,e){case"focusin":(ma(ie)||ie.contentEditable==="true")&&(On=ie,qs=C,Cr=null);break;case"focusout":Cr=qs=On=null;break;case"mousedown":Bs=!0;break;case"contextmenu":case"mouseup":case"dragend":Bs=!1,Na(F,n,A);break;case"selectionchange":if(Sf)break;case"keydown":case"keyup":Na(F,n,A)}var le;if(Us)e:{switch(e){case"compositionstart":var ue="onCompositionStart";break e;case"compositionend":ue="onCompositionEnd";break e;case"compositionupdate":ue="onCompositionUpdate";break e}ue=void 0}else An?fa(e,n)&&(ue="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ue="onCompositionStart");ue&&(ca&&n.locale!=="ko"&&(An||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&An&&(le=oa()):(qt=A,Ms="value"in qt?qt.value:qt.textContent,An=!0)),ie=xo(C,ue),0<ie.length&&(ue=new la(ue,e,null,n,A),F.push({event:ue,listeners:ie}),le?ue.data=le:(le=pa(n),le!==null&&(ue.data=le)))),(le=df?ff(e,n):pf(e,n))&&(C=xo(C,"onBeforeInput"),0<C.length&&(A=new la("onBeforeInput","beforeinput",null,n,A),F.push({event:A,listeners:C}),A.data=le))}Pa(F,t)})}function br(e,t,n){return{instance:e,listener:t,currentTarget:n}}function xo(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=cr(e,n),i!=null&&r.unshift(br(e,i,s)),i=cr(e,t),i!=null&&r.push(br(e,i,s))),e=e.return}return r}function Wn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ma(e,t,n,r,s){for(var i=t._reactName,u=[];n!==null&&n!==r;){var m=n,x=m.alternate,C=m.stateNode;if(x!==null&&x===r)break;m.tag===5&&C!==null&&(m=C,s?(x=cr(n,i),x!=null&&u.unshift(br(n,x,m))):s||(x=cr(n,i),x!=null&&u.push(br(n,x,m)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var zf=/\r\n?/g,bf=/\u0000|\uFFFD/g;function Ra(e){return(typeof e=="string"?e:""+e).replace(zf,`
`).replace(bf,"")}function vo(e,t,n){if(t=Ra(t),Ra(e)!==t&&n)throw Error(c(425))}function wo(){}var Js=null,Zs=null;function ei(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ti=typeof setTimeout=="function"?setTimeout:void 0,If=typeof clearTimeout=="function"?clearTimeout:void 0,Aa=typeof Promise=="function"?Promise:void 0,_f=typeof queueMicrotask=="function"?queueMicrotask:typeof Aa<"u"?function(e){return Aa.resolve(null).then(e).catch(Df)}:ti;function Df(e){setTimeout(function(){throw e})}function ni(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),xr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);xr(t)}function Qt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Oa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Un=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Un,Ir="__reactProps$"+Un,_t="__reactContainer$"+Un,ri="__reactEvents$"+Un,Lf="__reactListeners$"+Un,Pf="__reactHandles$"+Un;function pn(e){var t=e[Ct];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[Ct]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Oa(e);e!==null;){if(n=e[Ct])return n;e=Oa(e)}return t}e=n,n=e.parentNode}return null}function _r(e){return e=e[Ct]||e[_t],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $n(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(c(33))}function jo(e){return e[Ir]||null}var oi=[],Vn=-1;function Kt(e){return{current:e}}function Ie(e){0>Vn||(e.current=oi[Vn],oi[Vn]=null,Vn--)}function Ce(e,t){Vn++,oi[Vn]=e.current,e.current=t}var Yt={},He=Kt(Yt),Ge=Kt(!1),mn=Yt;function Hn(e,t){var n=e.type.contextTypes;if(!n)return Yt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Je(e){return e=e.childContextTypes,e!=null}function ko(){Ie(Ge),Ie(He)}function Fa(e,t,n){if(He.current!==Yt)throw Error(c(168));Ce(He,t),Ce(Ge,n)}function Wa(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(c(108,pe(e)||"Unknown",s));return N({},n,r)}function So(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Yt,mn=He.current,Ce(He,e),Ce(Ge,Ge.current),!0}function Ua(e,t,n){var r=e.stateNode;if(!r)throw Error(c(169));n?(e=Wa(e,t,mn),r.__reactInternalMemoizedMergedChildContext=e,Ie(Ge),Ie(He),Ce(He,e)):Ie(Ge),Ce(Ge,n)}var Dt=null,No=!1,si=!1;function $a(e){Dt===null?Dt=[e]:Dt.push(e)}function Tf(e){No=!0,$a(e)}function Xt(){if(!si&&Dt!==null){si=!0;var e=0,t=Se;try{var n=Dt;for(Se=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Dt=null,No=!1}catch(s){throw Dt!==null&&(Dt=Dt.slice(e+1)),Hl(zs,Xt),s}finally{Se=t,si=!1}}return null}var qn=[],Bn=0,Co=null,Eo=0,ct=[],ut=0,hn=null,Lt=1,Pt="";function gn(e,t){qn[Bn++]=Eo,qn[Bn++]=Co,Co=e,Eo=t}function Va(e,t,n){ct[ut++]=Lt,ct[ut++]=Pt,ct[ut++]=hn,hn=e;var r=Lt;e=Pt;var s=32-yt(r)-1;r&=~(1<<s),n+=1;var i=32-yt(t)+s;if(30<i){var u=s-s%5;i=(r&(1<<u)-1).toString(32),r>>=u,s-=u,Lt=1<<32-yt(t)+s|n<<s|r,Pt=i+e}else Lt=1<<i|n<<s|r,Pt=e}function ii(e){e.return!==null&&(gn(e,1),Va(e,1,0))}function li(e){for(;e===Co;)Co=qn[--Bn],qn[Bn]=null,Eo=qn[--Bn],qn[Bn]=null;for(;e===hn;)hn=ct[--ut],ct[ut]=null,Pt=ct[--ut],ct[ut]=null,Lt=ct[--ut],ct[ut]=null}var ot=null,st=null,_e=!1,vt=null;function Ha(e,t){var n=mt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function qa(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ot=e,st=Qt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ot=e,st=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=hn!==null?{id:Lt,overflow:Pt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=mt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ot=e,st=null,!0):!1;default:return!1}}function ai(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ci(e){if(_e){var t=st;if(t){var n=t;if(!qa(e,t)){if(ai(e))throw Error(c(418));t=Qt(n.nextSibling);var r=ot;t&&qa(e,t)?Ha(r,n):(e.flags=e.flags&-4097|2,_e=!1,ot=e)}}else{if(ai(e))throw Error(c(418));e.flags=e.flags&-4097|2,_e=!1,ot=e}}}function Ba(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ot=e}function zo(e){if(e!==ot)return!1;if(!_e)return Ba(e),_e=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ei(e.type,e.memoizedProps)),t&&(t=st)){if(ai(e))throw Qa(),Error(c(418));for(;t;)Ha(e,t),t=Qt(t.nextSibling)}if(Ba(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){st=Qt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}st=null}}else st=ot?Qt(e.stateNode.nextSibling):null;return!0}function Qa(){for(var e=st;e;)e=Qt(e.nextSibling)}function Qn(){st=ot=null,_e=!1}function ui(e){vt===null?vt=[e]:vt.push(e)}var Mf=oe.ReactCurrentBatchConfig;function Dr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(c(309));var r=n.stateNode}if(!r)throw Error(c(147,e));var s=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(u){var m=s.refs;u===null?delete m[i]:m[i]=u},t._stringRef=i,t)}if(typeof e!="string")throw Error(c(284));if(!n._owner)throw Error(c(290,e))}return e}function bo(e,t){throw e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ka(e){var t=e._init;return t(e._payload)}function Ya(e){function t(k,w){if(e){var S=k.deletions;S===null?(k.deletions=[w],k.flags|=16):S.push(w)}}function n(k,w){if(!e)return null;for(;w!==null;)t(k,w),w=w.sibling;return null}function r(k,w){for(k=new Map;w!==null;)w.key!==null?k.set(w.key,w):k.set(w.index,w),w=w.sibling;return k}function s(k,w){return k=on(k,w),k.index=0,k.sibling=null,k}function i(k,w,S){return k.index=S,e?(S=k.alternate,S!==null?(S=S.index,S<w?(k.flags|=2,w):S):(k.flags|=2,w)):(k.flags|=1048576,w)}function u(k){return e&&k.alternate===null&&(k.flags|=2),k}function m(k,w,S,$){return w===null||w.tag!==6?(w=tl(S,k.mode,$),w.return=k,w):(w=s(w,S),w.return=k,w)}function x(k,w,S,$){var ee=S.type;return ee===de?A(k,w,S.props.children,$,S.key):w!==null&&(w.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===ke&&Ka(ee)===w.type)?($=s(w,S.props),$.ref=Dr(k,w,S),$.return=k,$):($=Jo(S.type,S.key,S.props,null,k.mode,$),$.ref=Dr(k,w,S),$.return=k,$)}function C(k,w,S,$){return w===null||w.tag!==4||w.stateNode.containerInfo!==S.containerInfo||w.stateNode.implementation!==S.implementation?(w=nl(S,k.mode,$),w.return=k,w):(w=s(w,S.children||[]),w.return=k,w)}function A(k,w,S,$,ee){return w===null||w.tag!==7?(w=Nn(S,k.mode,$,ee),w.return=k,w):(w=s(w,S),w.return=k,w)}function F(k,w,S){if(typeof w=="string"&&w!==""||typeof w=="number")return w=tl(""+w,k.mode,S),w.return=k,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case U:return S=Jo(w.type,w.key,w.props,null,k.mode,S),S.ref=Dr(k,null,w),S.return=k,S;case re:return w=nl(w,k.mode,S),w.return=k,w;case ke:var $=w._init;return F(k,$(w._payload),S)}if(Wt(w)||Q(w))return w=Nn(w,k.mode,S,null),w.return=k,w;bo(k,w)}return null}function M(k,w,S,$){var ee=w!==null?w.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return ee!==null?null:m(k,w,""+S,$);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case U:return S.key===ee?x(k,w,S,$):null;case re:return S.key===ee?C(k,w,S,$):null;case ke:return ee=S._init,M(k,w,ee(S._payload),$)}if(Wt(S)||Q(S))return ee!==null?null:A(k,w,S,$,null);bo(k,S)}return null}function K(k,w,S,$,ee){if(typeof $=="string"&&$!==""||typeof $=="number")return k=k.get(S)||null,m(w,k,""+$,ee);if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return k=k.get($.key===null?S:$.key)||null,x(w,k,$,ee);case re:return k=k.get($.key===null?S:$.key)||null,C(w,k,$,ee);case ke:var ie=$._init;return K(k,w,S,ie($._payload),ee)}if(Wt($)||Q($))return k=k.get(S)||null,A(w,k,$,ee,null);bo(w,$)}return null}function J(k,w,S,$){for(var ee=null,ie=null,le=w,ue=w=0,Ue=null;le!==null&&ue<S.length;ue++){le.index>ue?(Ue=le,le=null):Ue=le.sibling;var ve=M(k,le,S[ue],$);if(ve===null){le===null&&(le=Ue);break}e&&le&&ve.alternate===null&&t(k,le),w=i(ve,w,ue),ie===null?ee=ve:ie.sibling=ve,ie=ve,le=Ue}if(ue===S.length)return n(k,le),_e&&gn(k,ue),ee;if(le===null){for(;ue<S.length;ue++)le=F(k,S[ue],$),le!==null&&(w=i(le,w,ue),ie===null?ee=le:ie.sibling=le,ie=le);return _e&&gn(k,ue),ee}for(le=r(k,le);ue<S.length;ue++)Ue=K(le,k,ue,S[ue],$),Ue!==null&&(e&&Ue.alternate!==null&&le.delete(Ue.key===null?ue:Ue.key),w=i(Ue,w,ue),ie===null?ee=Ue:ie.sibling=Ue,ie=Ue);return e&&le.forEach(function(sn){return t(k,sn)}),_e&&gn(k,ue),ee}function Z(k,w,S,$){var ee=Q(S);if(typeof ee!="function")throw Error(c(150));if(S=ee.call(S),S==null)throw Error(c(151));for(var ie=ee=null,le=w,ue=w=0,Ue=null,ve=S.next();le!==null&&!ve.done;ue++,ve=S.next()){le.index>ue?(Ue=le,le=null):Ue=le.sibling;var sn=M(k,le,ve.value,$);if(sn===null){le===null&&(le=Ue);break}e&&le&&sn.alternate===null&&t(k,le),w=i(sn,w,ue),ie===null?ee=sn:ie.sibling=sn,ie=sn,le=Ue}if(ve.done)return n(k,le),_e&&gn(k,ue),ee;if(le===null){for(;!ve.done;ue++,ve=S.next())ve=F(k,ve.value,$),ve!==null&&(w=i(ve,w,ue),ie===null?ee=ve:ie.sibling=ve,ie=ve);return _e&&gn(k,ue),ee}for(le=r(k,le);!ve.done;ue++,ve=S.next())ve=K(le,k,ue,ve.value,$),ve!==null&&(e&&ve.alternate!==null&&le.delete(ve.key===null?ue:ve.key),w=i(ve,w,ue),ie===null?ee=ve:ie.sibling=ve,ie=ve);return e&&le.forEach(function(mp){return t(k,mp)}),_e&&gn(k,ue),ee}function Me(k,w,S,$){if(typeof S=="object"&&S!==null&&S.type===de&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case U:e:{for(var ee=S.key,ie=w;ie!==null;){if(ie.key===ee){if(ee=S.type,ee===de){if(ie.tag===7){n(k,ie.sibling),w=s(ie,S.props.children),w.return=k,k=w;break e}}else if(ie.elementType===ee||typeof ee=="object"&&ee!==null&&ee.$$typeof===ke&&Ka(ee)===ie.type){n(k,ie.sibling),w=s(ie,S.props),w.ref=Dr(k,ie,S),w.return=k,k=w;break e}n(k,ie);break}else t(k,ie);ie=ie.sibling}S.type===de?(w=Nn(S.props.children,k.mode,$,S.key),w.return=k,k=w):($=Jo(S.type,S.key,S.props,null,k.mode,$),$.ref=Dr(k,w,S),$.return=k,k=$)}return u(k);case re:e:{for(ie=S.key;w!==null;){if(w.key===ie)if(w.tag===4&&w.stateNode.containerInfo===S.containerInfo&&w.stateNode.implementation===S.implementation){n(k,w.sibling),w=s(w,S.children||[]),w.return=k,k=w;break e}else{n(k,w);break}else t(k,w);w=w.sibling}w=nl(S,k.mode,$),w.return=k,k=w}return u(k);case ke:return ie=S._init,Me(k,w,ie(S._payload),$)}if(Wt(S))return J(k,w,S,$);if(Q(S))return Z(k,w,S,$);bo(k,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,w!==null&&w.tag===6?(n(k,w.sibling),w=s(w,S),w.return=k,k=w):(n(k,w),w=tl(S,k.mode,$),w.return=k,k=w),u(k)):n(k,w)}return Me}var Kn=Ya(!0),Xa=Ya(!1),Io=Kt(null),_o=null,Yn=null,di=null;function fi(){di=Yn=_o=null}function pi(e){var t=Io.current;Ie(Io),e._currentValue=t}function mi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Xn(e,t){_o=e,di=Yn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ze=!0),e.firstContext=null)}function dt(e){var t=e._currentValue;if(di!==e)if(e={context:e,memoizedValue:t,next:null},Yn===null){if(_o===null)throw Error(c(308));Yn=e,_o.dependencies={lanes:0,firstContext:e}}else Yn=Yn.next=e;return t}var yn=null;function hi(e){yn===null?yn=[e]:yn.push(e)}function Ga(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,hi(t)):(n.next=s.next,s.next=n),t.interleaved=n,Tt(e,r)}function Tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Gt=!1;function gi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ja(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Mt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(xe&2)!==0){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,Tt(e,n)}return s=r.interleaved,s===null?(t.next=t,hi(r)):(t.next=s.next,s.next=t),r.interleaved=t,Tt(e,n)}function Do(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_s(e,n)}}function Za(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?s=i=t:i=i.next=t}else s=i=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Lo(e,t,n,r){var s=e.updateQueue;Gt=!1;var i=s.firstBaseUpdate,u=s.lastBaseUpdate,m=s.shared.pending;if(m!==null){s.shared.pending=null;var x=m,C=x.next;x.next=null,u===null?i=C:u.next=C,u=x;var A=e.alternate;A!==null&&(A=A.updateQueue,m=A.lastBaseUpdate,m!==u&&(m===null?A.firstBaseUpdate=C:m.next=C,A.lastBaseUpdate=x))}if(i!==null){var F=s.baseState;u=0,A=C=x=null,m=i;do{var M=m.lane,K=m.eventTime;if((r&M)===M){A!==null&&(A=A.next={eventTime:K,lane:0,tag:m.tag,payload:m.payload,callback:m.callback,next:null});e:{var J=e,Z=m;switch(M=t,K=n,Z.tag){case 1:if(J=Z.payload,typeof J=="function"){F=J.call(K,F,M);break e}F=J;break e;case 3:J.flags=J.flags&-65537|128;case 0:if(J=Z.payload,M=typeof J=="function"?J.call(K,F,M):J,M==null)break e;F=N({},F,M);break e;case 2:Gt=!0}}m.callback!==null&&m.lane!==0&&(e.flags|=64,M=s.effects,M===null?s.effects=[m]:M.push(m))}else K={eventTime:K,lane:M,tag:m.tag,payload:m.payload,callback:m.callback,next:null},A===null?(C=A=K,x=F):A=A.next=K,u|=M;if(m=m.next,m===null){if(m=s.shared.pending,m===null)break;M=m,m=M.next,M.next=null,s.lastBaseUpdate=M,s.shared.pending=null}}while(!0);if(A===null&&(x=F),s.baseState=x,s.firstBaseUpdate=C,s.lastBaseUpdate=A,t=s.shared.interleaved,t!==null){s=t;do u|=s.lane,s=s.next;while(s!==t)}else i===null&&(s.shared.lanes=0);wn|=u,e.lanes=u,e.memoizedState=F}}function ec(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(c(191,s));s.call(r)}}}var Lr={},Et=Kt(Lr),Pr=Kt(Lr),Tr=Kt(Lr);function xn(e){if(e===Lr)throw Error(c(174));return e}function yi(e,t){switch(Ce(Tr,t),Ce(Pr,e),Ce(Et,Lr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:xs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=xs(t,e)}Ie(Et),Ce(Et,t)}function Gn(){Ie(Et),Ie(Pr),Ie(Tr)}function tc(e){xn(Tr.current);var t=xn(Et.current),n=xs(t,e.type);t!==n&&(Ce(Pr,e),Ce(Et,n))}function xi(e){Pr.current===e&&(Ie(Et),Ie(Pr))}var De=Kt(0);function Po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var vi=[];function wi(){for(var e=0;e<vi.length;e++)vi[e]._workInProgressVersionPrimary=null;vi.length=0}var To=oe.ReactCurrentDispatcher,ji=oe.ReactCurrentBatchConfig,vn=0,Le=null,Ae=null,Fe=null,Mo=!1,Mr=!1,Rr=0,Rf=0;function qe(){throw Error(c(321))}function ki(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!xt(e[n],t[n]))return!1;return!0}function Si(e,t,n,r,s,i){if(vn=i,Le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,To.current=e===null||e.memoizedState===null?Wf:Uf,e=n(r,s),Mr){i=0;do{if(Mr=!1,Rr=0,25<=i)throw Error(c(301));i+=1,Fe=Ae=null,t.updateQueue=null,To.current=$f,e=n(r,s)}while(Mr)}if(To.current=Oo,t=Ae!==null&&Ae.next!==null,vn=0,Fe=Ae=Le=null,Mo=!1,t)throw Error(c(300));return e}function Ni(){var e=Rr!==0;return Rr=0,e}function zt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?Le.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function ft(){if(Ae===null){var e=Le.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Fe===null?Le.memoizedState:Fe.next;if(t!==null)Fe=t,Ae=e;else{if(e===null)throw Error(c(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Fe===null?Le.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function Ar(e,t){return typeof t=="function"?t(e):t}function Ci(e){var t=ft(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var r=Ae,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var u=s.next;s.next=i.next,i.next=u}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var m=u=null,x=null,C=i;do{var A=C.lane;if((vn&A)===A)x!==null&&(x=x.next={lane:0,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),r=C.hasEagerState?C.eagerState:e(r,C.action);else{var F={lane:A,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null};x===null?(m=x=F,u=r):x=x.next=F,Le.lanes|=A,wn|=A}C=C.next}while(C!==null&&C!==i);x===null?u=r:x.next=m,xt(r,t.memoizedState)||(Ze=!0),t.memoizedState=r,t.baseState=u,t.baseQueue=x,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do i=s.lane,Le.lanes|=i,wn|=i,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ei(e){var t=ft(),n=t.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,i=t.memoizedState;if(s!==null){n.pending=null;var u=s=s.next;do i=e(i,u.action),u=u.next;while(u!==s);xt(i,t.memoizedState)||(Ze=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function nc(){}function rc(e,t){var n=Le,r=ft(),s=t(),i=!xt(r.memoizedState,s);if(i&&(r.memoizedState=s,Ze=!0),r=r.queue,zi(ic.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Fe!==null&&Fe.memoizedState.tag&1){if(n.flags|=2048,Or(9,sc.bind(null,n,r,s,t),void 0,null),We===null)throw Error(c(349));(vn&30)!==0||oc(n,t,s)}return s}function oc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Le.updateQueue,t===null?(t={lastEffect:null,stores:null},Le.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function sc(e,t,n,r){t.value=n,t.getSnapshot=r,lc(t)&&ac(e)}function ic(e,t,n){return n(function(){lc(t)&&ac(e)})}function lc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!xt(e,n)}catch{return!0}}function ac(e){var t=Tt(e,1);t!==null&&St(t,e,1,-1)}function cc(e){var t=zt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:e},t.queue=e,e=e.dispatch=Ff.bind(null,Le,e),[t.memoizedState,e]}function Or(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Le.updateQueue,t===null?(t={lastEffect:null,stores:null},Le.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function uc(){return ft().memoizedState}function Ro(e,t,n,r){var s=zt();Le.flags|=e,s.memoizedState=Or(1|t,n,void 0,r===void 0?null:r)}function Ao(e,t,n,r){var s=ft();r=r===void 0?null:r;var i=void 0;if(Ae!==null){var u=Ae.memoizedState;if(i=u.destroy,r!==null&&ki(r,u.deps)){s.memoizedState=Or(t,n,i,r);return}}Le.flags|=e,s.memoizedState=Or(1|t,n,i,r)}function dc(e,t){return Ro(8390656,8,e,t)}function zi(e,t){return Ao(2048,8,e,t)}function fc(e,t){return Ao(4,2,e,t)}function pc(e,t){return Ao(4,4,e,t)}function mc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hc(e,t,n){return n=n!=null?n.concat([e]):null,Ao(4,4,mc.bind(null,t,e),n)}function bi(){}function gc(e,t){var n=ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ki(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function yc(e,t){var n=ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ki(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function xc(e,t,n){return(vn&21)===0?(e.baseState&&(e.baseState=!1,Ze=!0),e.memoizedState=n):(xt(n,t)||(n=Kl(),Le.lanes|=n,wn|=n,e.baseState=!0),t)}function Af(e,t){var n=Se;Se=n!==0&&4>n?n:4,e(!0);var r=ji.transition;ji.transition={};try{e(!1),t()}finally{Se=n,ji.transition=r}}function vc(){return ft().memoizedState}function Of(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},wc(e))jc(t,n);else if(n=Ga(e,t,n,r),n!==null){var s=Ye();St(n,e,r,s),kc(n,t,r)}}function Ff(e,t,n){var r=nn(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(wc(e))jc(t,s);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,m=i(u,n);if(s.hasEagerState=!0,s.eagerState=m,xt(m,u)){var x=t.interleaved;x===null?(s.next=s,hi(t)):(s.next=x.next,x.next=s),t.interleaved=s;return}}catch{}finally{}n=Ga(e,t,s,r),n!==null&&(s=Ye(),St(n,e,r,s),kc(n,t,r))}}function wc(e){var t=e.alternate;return e===Le||t!==null&&t===Le}function jc(e,t){Mr=Mo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kc(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_s(e,n)}}var Oo={readContext:dt,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useInsertionEffect:qe,useLayoutEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useMutableSource:qe,useSyncExternalStore:qe,useId:qe,unstable_isNewReconciler:!1},Wf={readContext:dt,useCallback:function(e,t){return zt().memoizedState=[e,t===void 0?null:t],e},useContext:dt,useEffect:dc,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ro(4194308,4,mc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ro(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ro(4,2,e,t)},useMemo:function(e,t){var n=zt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=zt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Of.bind(null,Le,e),[r.memoizedState,e]},useRef:function(e){var t=zt();return e={current:e},t.memoizedState=e},useState:cc,useDebugValue:bi,useDeferredValue:function(e){return zt().memoizedState=e},useTransition:function(){var e=cc(!1),t=e[0];return e=Af.bind(null,e[1]),zt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Le,s=zt();if(_e){if(n===void 0)throw Error(c(407));n=n()}else{if(n=t(),We===null)throw Error(c(349));(vn&30)!==0||oc(r,t,n)}s.memoizedState=n;var i={value:n,getSnapshot:t};return s.queue=i,dc(ic.bind(null,r,i,e),[e]),r.flags|=2048,Or(9,sc.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=zt(),t=We.identifierPrefix;if(_e){var n=Pt,r=Lt;n=(r&~(1<<32-yt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Rr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Rf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Uf={readContext:dt,useCallback:gc,useContext:dt,useEffect:zi,useImperativeHandle:hc,useInsertionEffect:fc,useLayoutEffect:pc,useMemo:yc,useReducer:Ci,useRef:uc,useState:function(){return Ci(Ar)},useDebugValue:bi,useDeferredValue:function(e){var t=ft();return xc(t,Ae.memoizedState,e)},useTransition:function(){var e=Ci(Ar)[0],t=ft().memoizedState;return[e,t]},useMutableSource:nc,useSyncExternalStore:rc,useId:vc,unstable_isNewReconciler:!1},$f={readContext:dt,useCallback:gc,useContext:dt,useEffect:zi,useImperativeHandle:hc,useInsertionEffect:fc,useLayoutEffect:pc,useMemo:yc,useReducer:Ei,useRef:uc,useState:function(){return Ei(Ar)},useDebugValue:bi,useDeferredValue:function(e){var t=ft();return Ae===null?t.memoizedState=e:xc(t,Ae.memoizedState,e)},useTransition:function(){var e=Ei(Ar)[0],t=ft().memoizedState;return[e,t]},useMutableSource:nc,useSyncExternalStore:rc,useId:vc,unstable_isNewReconciler:!1};function wt(e,t){if(e&&e.defaultProps){t=N({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ii(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:N({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Fo={isMounted:function(e){return(e=e._reactInternals)?fn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ye(),s=nn(e),i=Mt(r,s);i.payload=t,n!=null&&(i.callback=n),t=Jt(e,i,s),t!==null&&(St(t,e,s,r),Do(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ye(),s=nn(e),i=Mt(r,s);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Jt(e,i,s),t!==null&&(St(t,e,s,r),Do(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ye(),r=nn(e),s=Mt(n,r);s.tag=2,t!=null&&(s.callback=t),t=Jt(e,s,r),t!==null&&(St(t,e,r,n),Do(t,e,r))}};function Sc(e,t,n,r,s,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,u):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(s,i):!0}function Nc(e,t,n){var r=!1,s=Yt,i=t.contextType;return typeof i=="object"&&i!==null?i=dt(i):(s=Je(t)?mn:He.current,r=t.contextTypes,i=(r=r!=null)?Hn(e,s):Yt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Fo,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=i),t}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Fo.enqueueReplaceState(t,t.state,null)}function _i(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},gi(e);var i=t.contextType;typeof i=="object"&&i!==null?s.context=dt(i):(i=Je(t)?mn:He.current,s.context=Hn(e,i)),s.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Ii(e,t,i,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&Fo.enqueueReplaceState(s,s.state,null),Lo(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Jn(e,t){try{var n="",r=t;do n+=ae(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:s,digest:null}}function Di(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Li(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Vf=typeof WeakMap=="function"?WeakMap:Map;function Ec(e,t,n){n=Mt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Bo||(Bo=!0,Qi=r),Li(e,t)},n}function zc(e,t,n){n=Mt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){Li(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Li(e,t),typeof r!="function"&&(en===null?en=new Set([this]):en.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function bc(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Vf;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=rp.bind(null,e,t,n),t.then(e,e))}function Ic(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function _c(e,t,n,r,s){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Mt(-1,1),t.tag=2,Jt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=s,e)}var Hf=oe.ReactCurrentOwner,Ze=!1;function Ke(e,t,n,r){t.child=e===null?Xa(t,null,n,r):Kn(t,e.child,n,r)}function Dc(e,t,n,r,s){n=n.render;var i=t.ref;return Xn(t,s),r=Si(e,t,n,r,i,s),n=Ni(),e!==null&&!Ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Rt(e,t,s)):(_e&&n&&ii(t),t.flags|=1,Ke(e,t,r,s),t.child)}function Lc(e,t,n,r,s){if(e===null){var i=n.type;return typeof i=="function"&&!el(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Pc(e,t,i,r,s)):(e=Jo(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&s)===0){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Nr,n(u,r)&&e.ref===t.ref)return Rt(e,t,s)}return t.flags|=1,e=on(i,r),e.ref=t.ref,e.return=t,t.child=e}function Pc(e,t,n,r,s){if(e!==null){var i=e.memoizedProps;if(Nr(i,r)&&e.ref===t.ref)if(Ze=!1,t.pendingProps=r=i,(e.lanes&s)!==0)(e.flags&131072)!==0&&(Ze=!0);else return t.lanes=e.lanes,Rt(e,t,s)}return Pi(e,t,n,r,s)}function Tc(e,t,n){var r=t.pendingProps,s=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ce(er,it),it|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Ce(er,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ce(er,it),it|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Ce(er,it),it|=r;return Ke(e,t,s,n),t.child}function Mc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Pi(e,t,n,r,s){var i=Je(n)?mn:He.current;return i=Hn(t,i),Xn(t,s),n=Si(e,t,n,r,i,s),r=Ni(),e!==null&&!Ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,Rt(e,t,s)):(_e&&r&&ii(t),t.flags|=1,Ke(e,t,n,s),t.child)}function Rc(e,t,n,r,s){if(Je(n)){var i=!0;So(t)}else i=!1;if(Xn(t,s),t.stateNode===null)Uo(e,t),Nc(t,n,r),_i(t,n,r,s),r=!0;else if(e===null){var u=t.stateNode,m=t.memoizedProps;u.props=m;var x=u.context,C=n.contextType;typeof C=="object"&&C!==null?C=dt(C):(C=Je(n)?mn:He.current,C=Hn(t,C));var A=n.getDerivedStateFromProps,F=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function";F||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==r||x!==C)&&Cc(t,u,r,C),Gt=!1;var M=t.memoizedState;u.state=M,Lo(t,r,u,s),x=t.memoizedState,m!==r||M!==x||Ge.current||Gt?(typeof A=="function"&&(Ii(t,n,A,r),x=t.memoizedState),(m=Gt||Sc(t,n,m,r,M,x,C))?(F||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=x),u.props=r,u.state=x,u.context=C,r=m):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,Ja(e,t),m=t.memoizedProps,C=t.type===t.elementType?m:wt(t.type,m),u.props=C,F=t.pendingProps,M=u.context,x=n.contextType,typeof x=="object"&&x!==null?x=dt(x):(x=Je(n)?mn:He.current,x=Hn(t,x));var K=n.getDerivedStateFromProps;(A=typeof K=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==F||M!==x)&&Cc(t,u,r,x),Gt=!1,M=t.memoizedState,u.state=M,Lo(t,r,u,s);var J=t.memoizedState;m!==F||M!==J||Ge.current||Gt?(typeof K=="function"&&(Ii(t,n,K,r),J=t.memoizedState),(C=Gt||Sc(t,n,C,r,M,J,x)||!1)?(A||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,J,x),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,J,x)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=J),u.props=r,u.state=J,u.context=x,r=C):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),r=!1)}return Ti(e,t,n,r,i,s)}function Ti(e,t,n,r,s,i){Mc(e,t);var u=(t.flags&128)!==0;if(!r&&!u)return s&&Ua(t,n,!1),Rt(e,t,i);r=t.stateNode,Hf.current=t;var m=u&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&u?(t.child=Kn(t,e.child,null,i),t.child=Kn(t,null,m,i)):Ke(e,t,m,i),t.memoizedState=r.state,s&&Ua(t,n,!0),t.child}function Ac(e){var t=e.stateNode;t.pendingContext?Fa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Fa(e,t.context,!1),yi(e,t.containerInfo)}function Oc(e,t,n,r,s){return Qn(),ui(s),t.flags|=256,Ke(e,t,n,r),t.child}var Mi={dehydrated:null,treeContext:null,retryLane:0};function Ri(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fc(e,t,n){var r=t.pendingProps,s=De.current,i=!1,u=(t.flags&128)!==0,m;if((m=u)||(m=e!==null&&e.memoizedState===null?!1:(s&2)!==0),m?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),Ce(De,s&1),e===null)return ci(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=r.children,e=r.fallback,i?(r=t.mode,i=t.child,u={mode:"hidden",children:u},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=u):i=Zo(u,r,0,null),e=Nn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Ri(n),t.memoizedState=Mi,e):Ai(t,u));if(s=e.memoizedState,s!==null&&(m=s.dehydrated,m!==null))return qf(e,t,u,r,m,s,n);if(i){i=r.fallback,u=t.mode,s=e.child,m=s.sibling;var x={mode:"hidden",children:r.children};return(u&1)===0&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=x,t.deletions=null):(r=on(s,x),r.subtreeFlags=s.subtreeFlags&14680064),m!==null?i=on(m,i):(i=Nn(i,u,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,u=e.child.memoizedState,u=u===null?Ri(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},i.memoizedState=u,i.childLanes=e.childLanes&~n,t.memoizedState=Mi,r}return i=e.child,e=i.sibling,r=on(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ai(e,t){return t=Zo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Wo(e,t,n,r){return r!==null&&ui(r),Kn(t,e.child,null,n),e=Ai(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qf(e,t,n,r,s,i,u){if(n)return t.flags&256?(t.flags&=-257,r=Di(Error(c(422))),Wo(e,t,u,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,s=t.mode,r=Zo({mode:"visible",children:r.children},s,0,null),i=Nn(i,s,u,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Kn(t,e.child,null,u),t.child.memoizedState=Ri(u),t.memoizedState=Mi,i);if((t.mode&1)===0)return Wo(e,t,u,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var m=r.dgst;return r=m,i=Error(c(419)),r=Di(i,r,void 0),Wo(e,t,u,r)}if(m=(u&e.childLanes)!==0,Ze||m){if(r=We,r!==null){switch(u&-u){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=(s&(r.suspendedLanes|u))!==0?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Tt(e,s),St(r,e,s,-1))}return Zi(),r=Di(Error(c(421))),Wo(e,t,u,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=op.bind(null,e),s._reactRetry=t,null):(e=i.treeContext,st=Qt(s.nextSibling),ot=t,_e=!0,vt=null,e!==null&&(ct[ut++]=Lt,ct[ut++]=Pt,ct[ut++]=hn,Lt=e.id,Pt=e.overflow,hn=t),t=Ai(t,r.children),t.flags|=4096,t)}function Wc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),mi(e.return,t,n)}function Oi(e,t,n,r,s){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function Uc(e,t,n){var r=t.pendingProps,s=r.revealOrder,i=r.tail;if(Ke(e,t,r.children,n),r=De.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wc(e,n,t);else if(e.tag===19)Wc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Ce(De,r),(t.mode&1)===0)t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&Po(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Oi(t,!1,s,n,i);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Po(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Oi(t,!0,n,null,i);break;case"together":Oi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Uo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),wn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,n=on(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=on(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Bf(e,t,n){switch(t.tag){case 3:Ac(t),Qn();break;case 5:tc(t);break;case 1:Je(t.type)&&So(t);break;case 4:yi(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;Ce(Io,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Ce(De,De.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Fc(e,t,n):(Ce(De,De.current&1),e=Rt(e,t,n),e!==null?e.sibling:null);Ce(De,De.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Uc(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ce(De,De.current),r)break;return null;case 22:case 23:return t.lanes=0,Tc(e,t,n)}return Rt(e,t,n)}var $c,Fi,Vc,Hc;$c=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Fi=function(){},Vc=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,xn(Et.current);var i=null;switch(n){case"input":s=_n(e,s),r=_n(e,r),i=[];break;case"select":s=N({},s,{value:void 0}),r=N({},r,{value:void 0}),i=[];break;case"textarea":s=ys(e,s),r=ys(e,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=wo)}vs(n,r);var u;n=null;for(C in s)if(!r.hasOwnProperty(C)&&s.hasOwnProperty(C)&&s[C]!=null)if(C==="style"){var m=s[C];for(u in m)m.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else C!=="dangerouslySetInnerHTML"&&C!=="children"&&C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&C!=="autoFocus"&&(d.hasOwnProperty(C)?i||(i=[]):(i=i||[]).push(C,null));for(C in r){var x=r[C];if(m=s!=null?s[C]:void 0,r.hasOwnProperty(C)&&x!==m&&(x!=null||m!=null))if(C==="style")if(m){for(u in m)!m.hasOwnProperty(u)||x&&x.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in x)x.hasOwnProperty(u)&&m[u]!==x[u]&&(n||(n={}),n[u]=x[u])}else n||(i||(i=[]),i.push(C,n)),n=x;else C==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,m=m?m.__html:void 0,x!=null&&m!==x&&(i=i||[]).push(C,x)):C==="children"?typeof x!="string"&&typeof x!="number"||(i=i||[]).push(C,""+x):C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&(d.hasOwnProperty(C)?(x!=null&&C==="onScroll"&&be("scroll",e),i||m===x||(i=[])):(i=i||[]).push(C,x))}n&&(i=i||[]).push("style",n);var C=i;(t.updateQueue=C)&&(t.flags|=4)}},Hc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Fr(e,t){if(!_e)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Be(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Qf(e,t,n){var r=t.pendingProps;switch(li(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(t),null;case 1:return Je(t.type)&&ko(),Be(t),null;case 3:return r=t.stateNode,Gn(),Ie(Ge),Ie(He),wi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(zo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vt!==null&&(Xi(vt),vt=null))),Fi(e,t),Be(t),null;case 5:xi(t);var s=xn(Tr.current);if(n=t.type,e!==null&&t.stateNode!=null)Vc(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(c(166));return Be(t),null}if(e=xn(Et.current),zo(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Ct]=t,r[Ir]=i,e=(t.mode&1)!==0,n){case"dialog":be("cancel",r),be("close",r);break;case"iframe":case"object":case"embed":be("load",r);break;case"video":case"audio":for(s=0;s<Er.length;s++)be(Er[s],r);break;case"source":be("error",r);break;case"img":case"image":case"link":be("error",r),be("load",r);break;case"details":be("toggle",r);break;case"input":Dn(r,i),be("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},be("invalid",r);break;case"textarea":zl(r,i),be("invalid",r)}vs(n,i),s=null;for(var u in i)if(i.hasOwnProperty(u)){var m=i[u];u==="children"?typeof m=="string"?r.textContent!==m&&(i.suppressHydrationWarning!==!0&&vo(r.textContent,m,e),s=["children",m]):typeof m=="number"&&r.textContent!==""+m&&(i.suppressHydrationWarning!==!0&&vo(r.textContent,m,e),s=["children",""+m]):d.hasOwnProperty(u)&&m!=null&&u==="onScroll"&&be("scroll",r)}switch(n){case"input":It(r),gs(r,i,!0);break;case"textarea":It(r),Il(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=wo)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{u=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=_l(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(n,{is:r.is}):(e=u.createElement(n),n==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,n),e[Ct]=t,e[Ir]=r,$c(e,t,!1,!1),t.stateNode=e;e:{switch(u=ws(n,r),n){case"dialog":be("cancel",e),be("close",e),s=r;break;case"iframe":case"object":case"embed":be("load",e),s=r;break;case"video":case"audio":for(s=0;s<Er.length;s++)be(Er[s],e);s=r;break;case"source":be("error",e),s=r;break;case"img":case"image":case"link":be("error",e),be("load",e),s=r;break;case"details":be("toggle",e),s=r;break;case"input":Dn(e,r),s=_n(e,r),be("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=N({},r,{value:void 0}),be("invalid",e);break;case"textarea":zl(e,r),s=ys(e,r),be("invalid",e);break;default:s=r}vs(n,s),m=s;for(i in m)if(m.hasOwnProperty(i)){var x=m[i];i==="style"?Pl(e,x):i==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&Dl(e,x)):i==="children"?typeof x=="string"?(n!=="textarea"||x!=="")&&lr(e,x):typeof x=="number"&&lr(e,""+x):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(d.hasOwnProperty(i)?x!=null&&i==="onScroll"&&be("scroll",e):x!=null&&te(e,i,x,u))}switch(n){case"input":It(e),gs(e,r,!1);break;case"textarea":It(e),Il(e);break;case"option":r.value!=null&&e.setAttribute("value",""+B(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Ln(e,!!r.multiple,i,!1):r.defaultValue!=null&&Ln(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=wo)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Be(t),null;case 6:if(e&&t.stateNode!=null)Hc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(c(166));if(n=xn(Tr.current),xn(Et.current),zo(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ct]=t,(i=r.nodeValue!==n)&&(e=ot,e!==null))switch(e.tag){case 3:vo(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vo(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ct]=t,t.stateNode=r}return Be(t),null;case 13:if(Ie(De),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(_e&&st!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Qa(),Qn(),t.flags|=98560,i=!1;else if(i=zo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(c(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(c(317));i[Ct]=t}else Qn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Be(t),i=!1}else vt!==null&&(Xi(vt),vt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(De.current&1)!==0?Oe===0&&(Oe=3):Zi())),t.updateQueue!==null&&(t.flags|=4),Be(t),null);case 4:return Gn(),Fi(e,t),e===null&&zr(t.stateNode.containerInfo),Be(t),null;case 10:return pi(t.type._context),Be(t),null;case 17:return Je(t.type)&&ko(),Be(t),null;case 19:if(Ie(De),i=t.memoizedState,i===null)return Be(t),null;if(r=(t.flags&128)!==0,u=i.rendering,u===null)if(r)Fr(i,!1);else{if(Oe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Po(e),u!==null){for(t.flags|=128,Fr(i,!1),r=u.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,u=i.alternate,u===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=u.childLanes,i.lanes=u.lanes,i.child=u.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=u.memoizedProps,i.memoizedState=u.memoizedState,i.updateQueue=u.updateQueue,i.type=u.type,e=u.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Ce(De,De.current&1|2),t.child}e=e.sibling}i.tail!==null&&Te()>tr&&(t.flags|=128,r=!0,Fr(i,!1),t.lanes=4194304)}else{if(!r)if(e=Po(u),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Fr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!u.alternate&&!_e)return Be(t),null}else 2*Te()-i.renderingStartTime>tr&&n!==1073741824&&(t.flags|=128,r=!0,Fr(i,!1),t.lanes=4194304);i.isBackwards?(u.sibling=t.child,t.child=u):(n=i.last,n!==null?n.sibling=u:t.child=u,i.last=u)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Te(),t.sibling=null,n=De.current,Ce(De,r?n&1|2:n&1),t):(Be(t),null);case 22:case 23:return Ji(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(it&1073741824)!==0&&(Be(t),t.subtreeFlags&6&&(t.flags|=8192)):Be(t),null;case 24:return null;case 25:return null}throw Error(c(156,t.tag))}function Kf(e,t){switch(li(t),t.tag){case 1:return Je(t.type)&&ko(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Gn(),Ie(Ge),Ie(He),wi(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return xi(t),null;case 13:if(Ie(De),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Qn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ie(De),null;case 4:return Gn(),null;case 10:return pi(t.type._context),null;case 22:case 23:return Ji(),null;case 24:return null;default:return null}}var $o=!1,Qe=!1,Yf=typeof WeakSet=="function"?WeakSet:Set,X=null;function Zn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Pe(e,t,r)}else n.current=null}function Wi(e,t,n){try{n()}catch(r){Pe(e,t,r)}}var qc=!1;function Xf(e,t){if(Js=lo,e=Sa(),Hs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var u=0,m=-1,x=-1,C=0,A=0,F=e,M=null;t:for(;;){for(var K;F!==n||s!==0&&F.nodeType!==3||(m=u+s),F!==i||r!==0&&F.nodeType!==3||(x=u+r),F.nodeType===3&&(u+=F.nodeValue.length),(K=F.firstChild)!==null;)M=F,F=K;for(;;){if(F===e)break t;if(M===n&&++C===s&&(m=u),M===i&&++A===r&&(x=u),(K=F.nextSibling)!==null)break;F=M,M=F.parentNode}F=K}n=m===-1||x===-1?null:{start:m,end:x}}else n=null}n=n||{start:0,end:0}}else n=null;for(Zs={focusedElem:e,selectionRange:n},lo=!1,X=t;X!==null;)if(t=X,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,X=e;else for(;X!==null;){t=X;try{var J=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(J!==null){var Z=J.memoizedProps,Me=J.memoizedState,k=t.stateNode,w=k.getSnapshotBeforeUpdate(t.elementType===t.type?Z:wt(t.type,Z),Me);k.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var S=t.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(c(163))}}catch($){Pe(t,t.return,$)}if(e=t.sibling,e!==null){e.return=t.return,X=e;break}X=t.return}return J=qc,qc=!1,J}function Wr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var i=s.destroy;s.destroy=void 0,i!==void 0&&Wi(t,n,i)}s=s.next}while(s!==r)}}function Vo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ui(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Bc(e){var t=e.alternate;t!==null&&(e.alternate=null,Bc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ct],delete t[Ir],delete t[ri],delete t[Lf],delete t[Pf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qc(e){return e.tag===5||e.tag===3||e.tag===4}function Kc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $i(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wo));else if(r!==4&&(e=e.child,e!==null))for($i(e,t,n),e=e.sibling;e!==null;)$i(e,t,n),e=e.sibling}function Vi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Vi(e,t,n),e=e.sibling;e!==null;)Vi(e,t,n),e=e.sibling}var $e=null,jt=!1;function Zt(e,t,n){for(n=n.child;n!==null;)Yc(e,t,n),n=n.sibling}function Yc(e,t,n){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(to,n)}catch{}switch(n.tag){case 5:Qe||Zn(n,t);case 6:var r=$e,s=jt;$e=null,Zt(e,t,n),$e=r,jt=s,$e!==null&&(jt?(e=$e,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):$e.removeChild(n.stateNode));break;case 18:$e!==null&&(jt?(e=$e,n=n.stateNode,e.nodeType===8?ni(e.parentNode,n):e.nodeType===1&&ni(e,n),xr(e)):ni($e,n.stateNode));break;case 4:r=$e,s=jt,$e=n.stateNode.containerInfo,jt=!0,Zt(e,t,n),$e=r,jt=s;break;case 0:case 11:case 14:case 15:if(!Qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,u=i.destroy;i=i.tag,u!==void 0&&((i&2)!==0||(i&4)!==0)&&Wi(n,t,u),s=s.next}while(s!==r)}Zt(e,t,n);break;case 1:if(!Qe&&(Zn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(m){Pe(n,t,m)}Zt(e,t,n);break;case 21:Zt(e,t,n);break;case 22:n.mode&1?(Qe=(r=Qe)||n.memoizedState!==null,Zt(e,t,n),Qe=r):Zt(e,t,n);break;default:Zt(e,t,n)}}function Xc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Yf),t.forEach(function(r){var s=sp.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function kt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=e,u=t,m=u;e:for(;m!==null;){switch(m.tag){case 5:$e=m.stateNode,jt=!1;break e;case 3:$e=m.stateNode.containerInfo,jt=!0;break e;case 4:$e=m.stateNode.containerInfo,jt=!0;break e}m=m.return}if($e===null)throw Error(c(160));Yc(i,u,s),$e=null,jt=!1;var x=s.alternate;x!==null&&(x.return=null),s.return=null}catch(C){Pe(s,t,C)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Gc(t,e),t=t.sibling}function Gc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(kt(t,e),bt(e),r&4){try{Wr(3,e,e.return),Vo(3,e)}catch(Z){Pe(e,e.return,Z)}try{Wr(5,e,e.return)}catch(Z){Pe(e,e.return,Z)}}break;case 1:kt(t,e),bt(e),r&512&&n!==null&&Zn(n,n.return);break;case 5:if(kt(t,e),bt(e),r&512&&n!==null&&Zn(n,n.return),e.flags&32){var s=e.stateNode;try{lr(s,"")}catch(Z){Pe(e,e.return,Z)}}if(r&4&&(s=e.stateNode,s!=null)){var i=e.memoizedProps,u=n!==null?n.memoizedProps:i,m=e.type,x=e.updateQueue;if(e.updateQueue=null,x!==null)try{m==="input"&&i.type==="radio"&&i.name!=null&&ir(s,i),ws(m,u);var C=ws(m,i);for(u=0;u<x.length;u+=2){var A=x[u],F=x[u+1];A==="style"?Pl(s,F):A==="dangerouslySetInnerHTML"?Dl(s,F):A==="children"?lr(s,F):te(s,A,F,C)}switch(m){case"input":at(s,i);break;case"textarea":bl(s,i);break;case"select":var M=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var K=i.value;K!=null?Ln(s,!!i.multiple,K,!1):M!==!!i.multiple&&(i.defaultValue!=null?Ln(s,!!i.multiple,i.defaultValue,!0):Ln(s,!!i.multiple,i.multiple?[]:"",!1))}s[Ir]=i}catch(Z){Pe(e,e.return,Z)}}break;case 6:if(kt(t,e),bt(e),r&4){if(e.stateNode===null)throw Error(c(162));s=e.stateNode,i=e.memoizedProps;try{s.nodeValue=i}catch(Z){Pe(e,e.return,Z)}}break;case 3:if(kt(t,e),bt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{xr(t.containerInfo)}catch(Z){Pe(e,e.return,Z)}break;case 4:kt(t,e),bt(e);break;case 13:kt(t,e),bt(e),s=e.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Bi=Te())),r&4&&Xc(e);break;case 22:if(A=n!==null&&n.memoizedState!==null,e.mode&1?(Qe=(C=Qe)||A,kt(t,e),Qe=C):kt(t,e),bt(e),r&8192){if(C=e.memoizedState!==null,(e.stateNode.isHidden=C)&&!A&&(e.mode&1)!==0)for(X=e,A=e.child;A!==null;){for(F=X=A;X!==null;){switch(M=X,K=M.child,M.tag){case 0:case 11:case 14:case 15:Wr(4,M,M.return);break;case 1:Zn(M,M.return);var J=M.stateNode;if(typeof J.componentWillUnmount=="function"){r=M,n=M.return;try{t=r,J.props=t.memoizedProps,J.state=t.memoizedState,J.componentWillUnmount()}catch(Z){Pe(r,n,Z)}}break;case 5:Zn(M,M.return);break;case 22:if(M.memoizedState!==null){eu(F);continue}}K!==null?(K.return=M,X=K):eu(F)}A=A.sibling}e:for(A=null,F=e;;){if(F.tag===5){if(A===null){A=F;try{s=F.stateNode,C?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(m=F.stateNode,x=F.memoizedProps.style,u=x!=null&&x.hasOwnProperty("display")?x.display:null,m.style.display=Ll("display",u))}catch(Z){Pe(e,e.return,Z)}}}else if(F.tag===6){if(A===null)try{F.stateNode.nodeValue=C?"":F.memoizedProps}catch(Z){Pe(e,e.return,Z)}}else if((F.tag!==22&&F.tag!==23||F.memoizedState===null||F===e)&&F.child!==null){F.child.return=F,F=F.child;continue}if(F===e)break e;for(;F.sibling===null;){if(F.return===null||F.return===e)break e;A===F&&(A=null),F=F.return}A===F&&(A=null),F.sibling.return=F.return,F=F.sibling}}break;case 19:kt(t,e),bt(e),r&4&&Xc(e);break;case 21:break;default:kt(t,e),bt(e)}}function bt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Qc(n)){var r=n;break e}n=n.return}throw Error(c(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(lr(s,""),r.flags&=-33);var i=Kc(e);Vi(e,i,s);break;case 3:case 4:var u=r.stateNode.containerInfo,m=Kc(e);$i(e,m,u);break;default:throw Error(c(161))}}catch(x){Pe(e,e.return,x)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Gf(e,t,n){X=e,Jc(e)}function Jc(e,t,n){for(var r=(e.mode&1)!==0;X!==null;){var s=X,i=s.child;if(s.tag===22&&r){var u=s.memoizedState!==null||$o;if(!u){var m=s.alternate,x=m!==null&&m.memoizedState!==null||Qe;m=$o;var C=Qe;if($o=u,(Qe=x)&&!C)for(X=s;X!==null;)u=X,x=u.child,u.tag===22&&u.memoizedState!==null?tu(s):x!==null?(x.return=u,X=x):tu(s);for(;i!==null;)X=i,Jc(i),i=i.sibling;X=s,$o=m,Qe=C}Zc(e)}else(s.subtreeFlags&8772)!==0&&i!==null?(i.return=s,X=i):Zc(e)}}function Zc(e){for(;X!==null;){var t=X;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Qe||Vo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Qe)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:wt(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ec(t,i,r);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ec(t,u,n)}break;case 5:var m=t.stateNode;if(n===null&&t.flags&4){n=m;var x=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&n.focus();break;case"img":x.src&&(n.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var C=t.alternate;if(C!==null){var A=C.memoizedState;if(A!==null){var F=A.dehydrated;F!==null&&xr(F)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(c(163))}Qe||t.flags&512&&Ui(t)}catch(M){Pe(t,t.return,M)}}if(t===e){X=null;break}if(n=t.sibling,n!==null){n.return=t.return,X=n;break}X=t.return}}function eu(e){for(;X!==null;){var t=X;if(t===e){X=null;break}var n=t.sibling;if(n!==null){n.return=t.return,X=n;break}X=t.return}}function tu(e){for(;X!==null;){var t=X;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Vo(4,t)}catch(x){Pe(t,n,x)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(x){Pe(t,s,x)}}var i=t.return;try{Ui(t)}catch(x){Pe(t,i,x)}break;case 5:var u=t.return;try{Ui(t)}catch(x){Pe(t,u,x)}}}catch(x){Pe(t,t.return,x)}if(t===e){X=null;break}var m=t.sibling;if(m!==null){m.return=t.return,X=m;break}X=t.return}}var Jf=Math.ceil,Ho=oe.ReactCurrentDispatcher,Hi=oe.ReactCurrentOwner,pt=oe.ReactCurrentBatchConfig,xe=0,We=null,Re=null,Ve=0,it=0,er=Kt(0),Oe=0,Ur=null,wn=0,qo=0,qi=0,$r=null,et=null,Bi=0,tr=1/0,At=null,Bo=!1,Qi=null,en=null,Qo=!1,tn=null,Ko=0,Vr=0,Ki=null,Yo=-1,Xo=0;function Ye(){return(xe&6)!==0?Te():Yo!==-1?Yo:Yo=Te()}function nn(e){return(e.mode&1)===0?1:(xe&2)!==0&&Ve!==0?Ve&-Ve:Mf.transition!==null?(Xo===0&&(Xo=Kl()),Xo):(e=Se,e!==0||(e=window.event,e=e===void 0?16:ra(e.type)),e)}function St(e,t,n,r){if(50<Vr)throw Vr=0,Ki=null,Error(c(185));pr(e,n,r),((xe&2)===0||e!==We)&&(e===We&&((xe&2)===0&&(qo|=n),Oe===4&&rn(e,Ve)),tt(e,r),n===1&&xe===0&&(t.mode&1)===0&&(tr=Te()+500,No&&Xt()))}function tt(e,t){var n=e.callbackNode;Td(e,t);var r=oo(e,e===We?Ve:0);if(r===0)n!==null&&ql(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ql(n),t===1)e.tag===0?Tf(ru.bind(null,e)):$a(ru.bind(null,e)),_f(function(){(xe&6)===0&&Xt()}),n=null;else{switch(Yl(r)){case 1:n=zs;break;case 4:n=Bl;break;case 16:n=eo;break;case 536870912:n=Ql;break;default:n=eo}n=du(n,nu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function nu(e,t){if(Yo=-1,Xo=0,(xe&6)!==0)throw Error(c(327));var n=e.callbackNode;if(nr()&&e.callbackNode!==n)return null;var r=oo(e,e===We?Ve:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Go(e,r);else{t=r;var s=xe;xe|=2;var i=su();(We!==e||Ve!==t)&&(At=null,tr=Te()+500,kn(e,t));do try{tp();break}catch(m){ou(e,m)}while(!0);fi(),Ho.current=i,xe=s,Re!==null?t=0:(We=null,Ve=0,t=Oe)}if(t!==0){if(t===2&&(s=bs(e),s!==0&&(r=s,t=Yi(e,s))),t===1)throw n=Ur,kn(e,0),rn(e,r),tt(e,Te()),n;if(t===6)rn(e,r);else{if(s=e.current.alternate,(r&30)===0&&!Zf(s)&&(t=Go(e,r),t===2&&(i=bs(e),i!==0&&(r=i,t=Yi(e,i))),t===1))throw n=Ur,kn(e,0),rn(e,r),tt(e,Te()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(c(345));case 2:Sn(e,et,At);break;case 3:if(rn(e,r),(r&130023424)===r&&(t=Bi+500-Te(),10<t)){if(oo(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){Ye(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=ti(Sn.bind(null,e,et,At),t);break}Sn(e,et,At);break;case 4:if(rn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var u=31-yt(r);i=1<<u,u=t[u],u>s&&(s=u),r&=~i}if(r=s,r=Te()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Jf(r/1960))-r,10<r){e.timeoutHandle=ti(Sn.bind(null,e,et,At),r);break}Sn(e,et,At);break;case 5:Sn(e,et,At);break;default:throw Error(c(329))}}}return tt(e,Te()),e.callbackNode===n?nu.bind(null,e):null}function Yi(e,t){var n=$r;return e.current.memoizedState.isDehydrated&&(kn(e,t).flags|=256),e=Go(e,t),e!==2&&(t=et,et=n,t!==null&&Xi(t)),e}function Xi(e){et===null?et=e:et.push.apply(et,e)}function Zf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!xt(i(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rn(e,t){for(t&=~qi,t&=~qo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-yt(t),r=1<<n;e[n]=-1,t&=~r}}function ru(e){if((xe&6)!==0)throw Error(c(327));nr();var t=oo(e,0);if((t&1)===0)return tt(e,Te()),null;var n=Go(e,t);if(e.tag!==0&&n===2){var r=bs(e);r!==0&&(t=r,n=Yi(e,r))}if(n===1)throw n=Ur,kn(e,0),rn(e,t),tt(e,Te()),n;if(n===6)throw Error(c(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Sn(e,et,At),tt(e,Te()),null}function Gi(e,t){var n=xe;xe|=1;try{return e(t)}finally{xe=n,xe===0&&(tr=Te()+500,No&&Xt())}}function jn(e){tn!==null&&tn.tag===0&&(xe&6)===0&&nr();var t=xe;xe|=1;var n=pt.transition,r=Se;try{if(pt.transition=null,Se=1,e)return e()}finally{Se=r,pt.transition=n,xe=t,(xe&6)===0&&Xt()}}function Ji(){it=er.current,Ie(er)}function kn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,If(n)),Re!==null)for(n=Re.return;n!==null;){var r=n;switch(li(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ko();break;case 3:Gn(),Ie(Ge),Ie(He),wi();break;case 5:xi(r);break;case 4:Gn();break;case 13:Ie(De);break;case 19:Ie(De);break;case 10:pi(r.type._context);break;case 22:case 23:Ji()}n=n.return}if(We=e,Re=e=on(e.current,null),Ve=it=t,Oe=0,Ur=null,qi=qo=wn=0,et=$r=null,yn!==null){for(t=0;t<yn.length;t++)if(n=yn[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var u=i.next;i.next=s,r.next=u}n.pending=r}yn=null}return e}function ou(e,t){do{var n=Re;try{if(fi(),To.current=Oo,Mo){for(var r=Le.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Mo=!1}if(vn=0,Fe=Ae=Le=null,Mr=!1,Rr=0,Hi.current=null,n===null||n.return===null){Oe=1,Ur=t,Re=null;break}e:{var i=e,u=n.return,m=n,x=t;if(t=Ve,m.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var C=x,A=m,F=A.tag;if((A.mode&1)===0&&(F===0||F===11||F===15)){var M=A.alternate;M?(A.updateQueue=M.updateQueue,A.memoizedState=M.memoizedState,A.lanes=M.lanes):(A.updateQueue=null,A.memoizedState=null)}var K=Ic(u);if(K!==null){K.flags&=-257,_c(K,u,m,i,t),K.mode&1&&bc(i,C,t),t=K,x=C;var J=t.updateQueue;if(J===null){var Z=new Set;Z.add(x),t.updateQueue=Z}else J.add(x);break e}else{if((t&1)===0){bc(i,C,t),Zi();break e}x=Error(c(426))}}else if(_e&&m.mode&1){var Me=Ic(u);if(Me!==null){(Me.flags&65536)===0&&(Me.flags|=256),_c(Me,u,m,i,t),ui(Jn(x,m));break e}}i=x=Jn(x,m),Oe!==4&&(Oe=2),$r===null?$r=[i]:$r.push(i),i=u;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var k=Ec(i,x,t);Za(i,k);break e;case 1:m=x;var w=i.type,S=i.stateNode;if((i.flags&128)===0&&(typeof w.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(en===null||!en.has(S)))){i.flags|=65536,t&=-t,i.lanes|=t;var $=zc(i,m,t);Za(i,$);break e}}i=i.return}while(i!==null)}lu(n)}catch(ee){t=ee,Re===n&&n!==null&&(Re=n=n.return);continue}break}while(!0)}function su(){var e=Ho.current;return Ho.current=Oo,e===null?Oo:e}function Zi(){(Oe===0||Oe===3||Oe===2)&&(Oe=4),We===null||(wn&268435455)===0&&(qo&268435455)===0||rn(We,Ve)}function Go(e,t){var n=xe;xe|=2;var r=su();(We!==e||Ve!==t)&&(At=null,kn(e,t));do try{ep();break}catch(s){ou(e,s)}while(!0);if(fi(),xe=n,Ho.current=r,Re!==null)throw Error(c(261));return We=null,Ve=0,Oe}function ep(){for(;Re!==null;)iu(Re)}function tp(){for(;Re!==null&&!Cd();)iu(Re)}function iu(e){var t=uu(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?lu(e):Re=t,Hi.current=null}function lu(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Qf(n,t,it),n!==null){Re=n;return}}else{if(n=Kf(n,t),n!==null){n.flags&=32767,Re=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Oe=6,Re=null;return}}if(t=t.sibling,t!==null){Re=t;return}Re=t=e}while(t!==null);Oe===0&&(Oe=5)}function Sn(e,t,n){var r=Se,s=pt.transition;try{pt.transition=null,Se=1,np(e,t,n,r)}finally{pt.transition=s,Se=r}return null}function np(e,t,n,r){do nr();while(tn!==null);if((xe&6)!==0)throw Error(c(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(c(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Md(e,i),e===We&&(Re=We=null,Ve=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Qo||(Qo=!0,du(eo,function(){return nr(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=pt.transition,pt.transition=null;var u=Se;Se=1;var m=xe;xe|=4,Hi.current=null,Xf(e,n),Gc(n,e),kf(Zs),lo=!!Js,Zs=Js=null,e.current=n,Gf(n),Ed(),xe=m,Se=u,pt.transition=i}else e.current=n;if(Qo&&(Qo=!1,tn=e,Ko=s),i=e.pendingLanes,i===0&&(en=null),Id(n.stateNode),tt(e,Te()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Bo)throw Bo=!1,e=Qi,Qi=null,e;return(Ko&1)!==0&&e.tag!==0&&nr(),i=e.pendingLanes,(i&1)!==0?e===Ki?Vr++:(Vr=0,Ki=e):Vr=0,Xt(),null}function nr(){if(tn!==null){var e=Yl(Ko),t=pt.transition,n=Se;try{if(pt.transition=null,Se=16>e?16:e,tn===null)var r=!1;else{if(e=tn,tn=null,Ko=0,(xe&6)!==0)throw Error(c(331));var s=xe;for(xe|=4,X=e.current;X!==null;){var i=X,u=i.child;if((X.flags&16)!==0){var m=i.deletions;if(m!==null){for(var x=0;x<m.length;x++){var C=m[x];for(X=C;X!==null;){var A=X;switch(A.tag){case 0:case 11:case 15:Wr(8,A,i)}var F=A.child;if(F!==null)F.return=A,X=F;else for(;X!==null;){A=X;var M=A.sibling,K=A.return;if(Bc(A),A===C){X=null;break}if(M!==null){M.return=K,X=M;break}X=K}}}var J=i.alternate;if(J!==null){var Z=J.child;if(Z!==null){J.child=null;do{var Me=Z.sibling;Z.sibling=null,Z=Me}while(Z!==null)}}X=i}}if((i.subtreeFlags&2064)!==0&&u!==null)u.return=i,X=u;else e:for(;X!==null;){if(i=X,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Wr(9,i,i.return)}var k=i.sibling;if(k!==null){k.return=i.return,X=k;break e}X=i.return}}var w=e.current;for(X=w;X!==null;){u=X;var S=u.child;if((u.subtreeFlags&2064)!==0&&S!==null)S.return=u,X=S;else e:for(u=w;X!==null;){if(m=X,(m.flags&2048)!==0)try{switch(m.tag){case 0:case 11:case 15:Vo(9,m)}}catch(ee){Pe(m,m.return,ee)}if(m===u){X=null;break e}var $=m.sibling;if($!==null){$.return=m.return,X=$;break e}X=m.return}}if(xe=s,Xt(),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(to,e)}catch{}r=!0}return r}finally{Se=n,pt.transition=t}}return!1}function au(e,t,n){t=Jn(n,t),t=Ec(e,t,1),e=Jt(e,t,1),t=Ye(),e!==null&&(pr(e,1,t),tt(e,t))}function Pe(e,t,n){if(e.tag===3)au(e,e,n);else for(;t!==null;){if(t.tag===3){au(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(en===null||!en.has(r))){e=Jn(n,e),e=zc(t,e,1),t=Jt(t,e,1),e=Ye(),t!==null&&(pr(t,1,e),tt(t,e));break}}t=t.return}}function rp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ye(),e.pingedLanes|=e.suspendedLanes&n,We===e&&(Ve&n)===n&&(Oe===4||Oe===3&&(Ve&130023424)===Ve&&500>Te()-Bi?kn(e,0):qi|=n),tt(e,t)}function cu(e,t){t===0&&((e.mode&1)===0?t=1:(t=ro,ro<<=1,(ro&130023424)===0&&(ro=4194304)));var n=Ye();e=Tt(e,t),e!==null&&(pr(e,t,n),tt(e,n))}function op(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cu(e,n)}function sp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(c(314))}r!==null&&r.delete(t),cu(e,n)}var uu;uu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)Ze=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ze=!1,Bf(e,t,n);Ze=(e.flags&131072)!==0}else Ze=!1,_e&&(t.flags&1048576)!==0&&Va(t,Eo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Uo(e,t),e=t.pendingProps;var s=Hn(t,He.current);Xn(t,n),s=Si(null,t,r,e,s,n);var i=Ni();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Je(r)?(i=!0,So(t)):i=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,gi(t),s.updater=Fo,t.stateNode=s,s._reactInternals=t,_i(t,r,e,n),t=Ti(null,t,r,!0,i,n)):(t.tag=0,_e&&i&&ii(t),Ke(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Uo(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=lp(r),e=wt(r,e),s){case 0:t=Pi(null,t,r,e,n);break e;case 1:t=Rc(null,t,r,e,n);break e;case 11:t=Dc(null,t,r,e,n);break e;case 14:t=Lc(null,t,r,wt(r.type,e),n);break e}throw Error(c(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:wt(r,s),Pi(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:wt(r,s),Rc(e,t,r,s,n);case 3:e:{if(Ac(t),e===null)throw Error(c(387));r=t.pendingProps,i=t.memoizedState,s=i.element,Ja(e,t),Lo(t,r,null,n);var u=t.memoizedState;if(r=u.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){s=Jn(Error(c(423)),t),t=Oc(e,t,r,n,s);break e}else if(r!==s){s=Jn(Error(c(424)),t),t=Oc(e,t,r,n,s);break e}else for(st=Qt(t.stateNode.containerInfo.firstChild),ot=t,_e=!0,vt=null,n=Xa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Qn(),r===s){t=Rt(e,t,n);break e}Ke(e,t,r,n)}t=t.child}return t;case 5:return tc(t),e===null&&ci(t),r=t.type,s=t.pendingProps,i=e!==null?e.memoizedProps:null,u=s.children,ei(r,s)?u=null:i!==null&&ei(r,i)&&(t.flags|=32),Mc(e,t),Ke(e,t,u,n),t.child;case 6:return e===null&&ci(t),null;case 13:return Fc(e,t,n);case 4:return yi(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Kn(t,null,r,n):Ke(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:wt(r,s),Dc(e,t,r,s,n);case 7:return Ke(e,t,t.pendingProps,n),t.child;case 8:return Ke(e,t,t.pendingProps.children,n),t.child;case 12:return Ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,i=t.memoizedProps,u=s.value,Ce(Io,r._currentValue),r._currentValue=u,i!==null)if(xt(i.value,u)){if(i.children===s.children&&!Ge.current){t=Rt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var m=i.dependencies;if(m!==null){u=i.child;for(var x=m.firstContext;x!==null;){if(x.context===r){if(i.tag===1){x=Mt(-1,n&-n),x.tag=2;var C=i.updateQueue;if(C!==null){C=C.shared;var A=C.pending;A===null?x.next=x:(x.next=A.next,A.next=x),C.pending=x}}i.lanes|=n,x=i.alternate,x!==null&&(x.lanes|=n),mi(i.return,n,t),m.lanes|=n;break}x=x.next}}else if(i.tag===10)u=i.type===t.type?null:i.child;else if(i.tag===18){if(u=i.return,u===null)throw Error(c(341));u.lanes|=n,m=u.alternate,m!==null&&(m.lanes|=n),mi(u,n,t),u=i.sibling}else u=i.child;if(u!==null)u.return=i;else for(u=i;u!==null;){if(u===t){u=null;break}if(i=u.sibling,i!==null){i.return=u.return,u=i;break}u=u.return}i=u}Ke(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,Xn(t,n),s=dt(s),r=r(s),t.flags|=1,Ke(e,t,r,n),t.child;case 14:return r=t.type,s=wt(r,t.pendingProps),s=wt(r.type,s),Lc(e,t,r,s,n);case 15:return Pc(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:wt(r,s),Uo(e,t),t.tag=1,Je(r)?(e=!0,So(t)):e=!1,Xn(t,n),Nc(t,r,s),_i(t,r,s,n),Ti(null,t,r,!0,e,n);case 19:return Uc(e,t,n);case 22:return Tc(e,t,n)}throw Error(c(156,t.tag))};function du(e,t){return Hl(e,t)}function ip(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mt(e,t,n,r){return new ip(e,t,n,r)}function el(e){return e=e.prototype,!(!e||!e.isReactComponent)}function lp(e){if(typeof e=="function")return el(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ne)return 11;if(e===me)return 14}return 2}function on(e,t){var n=e.alternate;return n===null?(n=mt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Jo(e,t,n,r,s,i){var u=2;if(r=e,typeof e=="function")el(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case de:return Nn(n.children,s,i,t);case H:u=8,s|=8;break;case W:return e=mt(12,n,t,s|2),e.elementType=W,e.lanes=i,e;case Ne:return e=mt(13,n,t,s),e.elementType=Ne,e.lanes=i,e;case je:return e=mt(19,n,t,s),e.elementType=je,e.lanes=i,e;case we:return Zo(n,s,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Y:u=10;break e;case se:u=9;break e;case ne:u=11;break e;case me:u=14;break e;case ke:u=16,r=null;break e}throw Error(c(130,e==null?e:typeof e,""))}return t=mt(u,n,t,s),t.elementType=e,t.type=r,t.lanes=i,t}function Nn(e,t,n,r){return e=mt(7,e,r,t),e.lanes=n,e}function Zo(e,t,n,r){return e=mt(22,e,r,t),e.elementType=we,e.lanes=n,e.stateNode={isHidden:!1},e}function tl(e,t,n){return e=mt(6,e,null,t),e.lanes=n,e}function nl(e,t,n){return t=mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function ap(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Is(0),this.expirationTimes=Is(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Is(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function rl(e,t,n,r,s,i,u,m,x){return e=new ap(e,t,n,m,x),t===1?(t=1,i===!0&&(t|=8)):t=0,i=mt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},gi(i),e}function cp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:re,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function fu(e){if(!e)return Yt;e=e._reactInternals;e:{if(fn(e)!==e||e.tag!==1)throw Error(c(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Je(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(c(171))}if(e.tag===1){var n=e.type;if(Je(n))return Wa(e,n,t)}return t}function pu(e,t,n,r,s,i,u,m,x){return e=rl(n,r,!0,e,s,i,u,m,x),e.context=fu(null),n=e.current,r=Ye(),s=nn(n),i=Mt(r,s),i.callback=t??null,Jt(n,i,s),e.current.lanes=s,pr(e,s,r),tt(e,r),e}function es(e,t,n,r){var s=t.current,i=Ye(),u=nn(s);return n=fu(n),t.context===null?t.context=n:t.pendingContext=n,t=Mt(i,u),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Jt(s,t,u),e!==null&&(St(e,s,u,i),Do(e,s,u)),u}function ts(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function mu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ol(e,t){mu(e,t),(e=e.alternate)&&mu(e,t)}function up(){return null}var hu=typeof reportError=="function"?reportError:function(e){console.error(e)};function sl(e){this._internalRoot=e}ns.prototype.render=sl.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));es(e,t,null,null)},ns.prototype.unmount=sl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;jn(function(){es(null,e,null,null)}),t[_t]=null}};function ns(e){this._internalRoot=e}ns.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ht.length&&t!==0&&t<Ht[n].priority;n++);Ht.splice(n,0,e),n===0&&ta(e)}};function il(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function rs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function gu(){}function dp(e,t,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var C=ts(u);i.call(C)}}var u=pu(t,r,e,0,null,!1,!1,"",gu);return e._reactRootContainer=u,e[_t]=u.current,zr(e.nodeType===8?e.parentNode:e),jn(),u}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var m=r;r=function(){var C=ts(x);m.call(C)}}var x=rl(e,0,!1,null,null,!1,!1,"",gu);return e._reactRootContainer=x,e[_t]=x.current,zr(e.nodeType===8?e.parentNode:e),jn(function(){es(t,x,n,r)}),x}function os(e,t,n,r,s){var i=n._reactRootContainer;if(i){var u=i;if(typeof s=="function"){var m=s;s=function(){var x=ts(u);m.call(x)}}es(t,u,e,s)}else u=dp(n,t,e,s,r);return ts(u)}Xl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=fr(t.pendingLanes);n!==0&&(_s(t,n|1),tt(t,Te()),(xe&6)===0&&(tr=Te()+500,Xt()))}break;case 13:jn(function(){var r=Tt(e,1);if(r!==null){var s=Ye();St(r,e,1,s)}}),ol(e,1)}},Ds=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var n=Ye();St(t,e,134217728,n)}ol(e,134217728)}},Gl=function(e){if(e.tag===13){var t=nn(e),n=Tt(e,t);if(n!==null){var r=Ye();St(n,e,t,r)}ol(e,t)}},Jl=function(){return Se},Zl=function(e,t){var n=Se;try{return Se=e,t()}finally{Se=n}},Ss=function(e,t,n){switch(t){case"input":if(at(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=jo(r);if(!s)throw Error(c(90));dn(r),at(r,s)}}}break;case"textarea":bl(e,n);break;case"select":t=n.value,t!=null&&Ln(e,!!n.multiple,t,!1)}},Al=Gi,Ol=jn;var fp={usingClientEntryPoint:!1,Events:[_r,$n,jo,Ml,Rl,Gi]},Hr={findFiberByHostInstance:pn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pp={bundleType:Hr.bundleType,version:Hr.version,rendererPackageName:Hr.rendererPackageName,rendererConfig:Hr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=$l(e),e===null?null:e.stateNode},findFiberByHostInstance:Hr.findFiberByHostInstance||up,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ss=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ss.isDisabled&&ss.supportsFiber)try{to=ss.inject(pp),Nt=ss}catch{}}return nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fp,nt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!il(t))throw Error(c(200));return cp(e,t,null,n)},nt.createRoot=function(e,t){if(!il(e))throw Error(c(299));var n=!1,r="",s=hu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=rl(e,1,!1,null,null,n,!1,r,s),e[_t]=t.current,zr(e.nodeType===8?e.parentNode:e),new sl(t)},nt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=$l(t),e=e===null?null:e.stateNode,e},nt.flushSync=function(e){return jn(e)},nt.hydrate=function(e,t,n){if(!rs(t))throw Error(c(200));return os(null,e,t,!0,n)},nt.hydrateRoot=function(e,t,n){if(!il(e))throw Error(c(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",u=hu;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=pu(t,null,e,1,n??null,s,!1,i,u),e[_t]=t.current,zr(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new ns(t)},nt.render=function(e,t,n){if(!rs(t))throw Error(c(200));return os(null,e,t,!1,n)},nt.unmountComponentAtNode=function(e){if(!rs(e))throw Error(c(40));return e._reactRootContainer?(jn(function(){os(null,null,e,!1,function(){e._reactRootContainer=null,e[_t]=null})}),!0):!1},nt.unstable_batchedUpdates=Gi,nt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!rs(n))throw Error(c(200));if(e==null||e._reactInternals===void 0)throw Error(c(38));return os(e,t,n,!1,r)},nt.version="18.3.1-next-f1338f8080-20240426",nt}var Nu;function kp(){if(Nu)return cl.exports;Nu=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(a){console.error(a)}}return l(),cl.exports=jp(),cl.exports}var Cu;function Sp(){if(Cu)return is;Cu=1;var l=kp();return is.createRoot=l.createRoot,is.hydrateRoot=l.hydrateRoot,is}var Np=Sp();const Cp=Bu(Np);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Qu=(...l)=>l.filter((a,c,f)=>!!a&&a.trim()!==""&&f.indexOf(a)===c).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=L.forwardRef(({color:l="currentColor",size:a=24,strokeWidth:c=2,absoluteStrokeWidth:f,className:d="",children:p,iconNode:h,...g},v)=>L.createElement("svg",{ref:v,...zp,width:a,height:a,stroke:l,strokeWidth:f?Number(c)*24/Number(a):c,className:Qu("lucide",d),...g},[...h.map(([j,z])=>L.createElement(j,z)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=(l,a)=>{const c=L.forwardRef(({className:f,...d},p)=>L.createElement(bp,{ref:p,iconNode:a,className:Qu(`lucide-${Ep(l)}`,f),...d}));return c.displayName=`${l}`,c};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=ge("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=ge("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=ge("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=ge("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hl=ge("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=ge("Bug",[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gl=ge("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=ge("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=ge("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=ge("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Br=ge("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=ge("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yl=ge("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fl=ge("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=ge("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=ge("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=ge("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=ge("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=ge("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=ge("Folder",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=ge("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const or=ge("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=ge("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=ge("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=ge("ListOrdered",[["path",{d:"M10 12h11",key:"6m4ad9"}],["path",{d:"M10 18h11",key:"11hvi2"}],["path",{d:"M10 6h11",key:"c7qv1k"}],["path",{d:"M4 10h2",key:"16xx2s"}],["path",{d:"M4 6h1v4",key:"cnovpq"}],["path",{d:"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",key:"m9a95d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ds=ge("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=ge("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yr=ge("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=ge("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rr=ge("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=ge("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xl=ge("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=ge("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=ge("StickyNote",[["path",{d:"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",key:"qazsjp"}],["path",{d:"M15 3v4a2 2 0 0 0 2 2h4",key:"40519r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=ge("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=ge("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ed=ge("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=ge("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=ge("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Iu=[{id:"home",label:"首页",icon:Rp},{id:"categories",label:"分类",icon:Yu},{id:"library",label:"词库",icon:gt},{id:"mine",label:"我的",icon:Op}];function $p({activePage:l,onNavigate:a,showMobileNav:c,children:f}){return o.jsxs("div",{className:"app-shell",children:[o.jsxs("aside",{className:"sidebar",children:[o.jsxs("div",{className:"brand-lockup",children:[o.jsx("div",{className:"brand-icon",children:o.jsx(gt,{size:23})}),o.jsxs("div",{children:[o.jsx("div",{className:"brand-name",children:"轻学单词"}),o.jsx("div",{className:"brand-subtitle",children:"QINGXUE WORDS"})]})]}),o.jsx("div",{className:"sidebar-label",children:"学习空间"}),o.jsx("nav",{className:"side-nav","aria-label":"主导航",children:Iu.map(({id:d,label:p,icon:h})=>o.jsxs("button",{className:`nav-item ${l===d?"active":""}`,onClick:()=>a(d),children:[o.jsx(h,{size:19,strokeWidth:1.9}),o.jsx("span",{children:p}),l===d&&o.jsx("span",{className:"active-dot"})]},d))}),o.jsxs("div",{className:"sidebar-bottom",children:[o.jsxs("div",{className:"sidebar-note",children:[o.jsx("div",{className:"note-mark",children:"✦"}),o.jsxs("p",{children:["每天一点点，",o.jsx("br",{}),"慢慢记住更多。"]})]}),o.jsx("div",{className:"version-text",children:"轻学单词 · 初版 0.1"})]})]}),o.jsxs("div",{className:"main-column",children:[o.jsx("main",{className:"page-content",children:f}),c&&o.jsx("nav",{className:"mobile-nav","aria-label":"底部导航",children:Iu.map(({id:d,label:p,icon:h})=>o.jsxs("button",{className:`mobile-nav-item ${l===d?"active":""}`,onClick:()=>a(d),children:[o.jsx(h,{size:21,strokeWidth:1.9}),o.jsx("span",{children:p})]},d))})]})]})}const Vp="qingxue-words",Hp=5,V={dictionaries:"dictionaries",words:"words",categories:"categories",wordCategories:"wordCategories",reviewRecords:"reviewRecords",learningSessions:"learningSessions",learningHistory:"learningHistory",dailyRecords:"dailyRecords"};function qp(l){const a=l.createObjectStore(V.dictionaries,{keyPath:"id"});a.createIndex("type","type",{unique:!1}),a.createIndex("status","status",{unique:!1});const c=l.createObjectStore(V.words,{keyPath:"wordId"});c.createIndex("dictionaryId","dictionaryId",{unique:!1}),c.createIndex("word","word",{unique:!1}),c.createIndex("createdAt","createdAt",{unique:!1}),c.createIndex("dictionaryId_normalizedWord",["dictionaryId","normalizedWord"],{unique:!0});const f=l.createObjectStore(V.categories,{keyPath:"categoryId"});f.createIndex("name","name",{unique:!1}),f.createIndex("createdAt","createdAt",{unique:!1});const d=l.createObjectStore(V.wordCategories,{keyPath:"id"});d.createIndex("wordId","wordId",{unique:!1}),d.createIndex("categoryId","categoryId",{unique:!1}),d.createIndex("wordId_categoryId",["wordId","categoryId"],{unique:!0});const p=l.createObjectStore(V.reviewRecords,{keyPath:"wordId"});p.createIndex("nextReviewAt","nextReviewAt",{unique:!1}),p.createIndex("masteryStatus","masteryStatus",{unique:!1});const h=l.createObjectStore(V.learningSessions,{keyPath:"id"});h.createIndex("status","status",{unique:!1}),h.createIndex("updatedAt","updatedAt",{unique:!1});const g=l.createObjectStore(V.learningHistory,{keyPath:"id"});g.createIndex("completedAt","completedAt",{unique:!1}),g.createIndex("dictionaryId","dictionaryId",{unique:!1}),l.createObjectStore(V.dailyRecords,{keyPath:"date"}).createIndex("completedAt","completedAt",{unique:!1}),a.add({id:"personal",name:"我的词库",type:"personal",status:"active",description:"个人收藏和整理的英语单词",isSystem:!0,createdAt:Date.now(),updatedAt:Date.now()})}function Xr(){return new Promise((l,a)=>{if(typeof indexedDB>"u"){a(new Error("当前浏览器不支持本地数据库"));return}let c=!1;const f=indexedDB.open(Vp,Hp);f.onupgradeneeded=()=>{var p;const d=f.result;try{Array.from(d.objectStoreNames).forEach(h=>{d.deleteObjectStore(h)}),qp(d)}catch(h){(p=f.transaction)==null||p.abort(),console.error("数据库结构初始化失败：",h)}},f.onsuccess=()=>{const d=f.result;if(c){d.close();return}c=!0,d.onversionchange=()=>{d.close()},l(d)},f.onerror=()=>{c||(c=!0,a(f.error||new Error("数据库打开失败")))},f.onblocked=()=>{c||(c=!0,a(new Error("数据库升级被其他页面阻止，请关闭其他轻学单词页面后重试")))}})}async function Ee(l,a,c,f){const d=await Xr();return new Promise((p,h)=>{let g=!1,v;const j=()=>g?!1:(g=!0,d.close(),!0);try{v=d.transaction(l,a)}catch(z){j(),h(z instanceof Error?z:new Error("数据库事务创建失败"));return}v.oncomplete=()=>{if(j())try{p(f?f():void 0)}catch(z){h(z instanceof Error?z:new Error("获取数据库操作结果失败"))}},v.onerror=()=>{j()&&h(v.error||new Error("数据库事务执行失败"))},v.onabort=()=>{j()&&h(v.error||new Error("数据库事务已中止"))};try{c(v)}catch(z){try{v.abort()}catch{}j()&&h(z instanceof Error?z:new Error("数据库操作初始化失败"))}})}const Bp=[{name:"OpenDictionary",url:"https://api.opendictionary.dev/api/v2/entries/en/"},{name:"DictionaryAPI",url:"https://api.dictionaryapi.dev/api/v2/entries/en/"}];async function Qp(l){const a=l.trim().toLowerCase();if(!a)return[];const c=await Promise.all(Bp.map(async p=>{try{const h=await fetch(`${p.url}${encodeURIComponent(a)}`);if(!h.ok)return{name:p.name,success:!1,data:[]};const g=await h.json(),v=Array.isArray(g)?g:[];return{name:p.name,success:v.length>0,data:v}}catch(h){return console.warn(`${p.name} 查询失败：`,h),{name:p.name,success:!1,data:[]}}}));console.group(`双词典合并查询：${a}`),c.forEach(p=>{console.log(p.name,p.success,p.data)}),console.groupEnd();const f=c.filter(p=>p.success);if(f.length===0)throw new Error("两个免费词典都没有查询到这个单词");return f.flatMap(p=>p.data.map(h=>({entry:h,apiName:p.name})))}function Kp(l){if(!l||!l.trim())return"";let a=l.trim();return a=a.replace(/ɹ/g,"r"),a=a.replace(/^\/+|\/+$/g,""),a?`/${a}/`:""}function Yp(l){return/(?:en[-_]us|(?:^|[\/_.-])us(?:[\/_.-]|$)|-us\.)/i.test(l)}function Xp(l){if(l)return l.startsWith("//")?`https:${l}`:l}function Gp(l){var c,f,d;const a=l.find(p=>!!(p.item.audio&&Yp(p.item.audio)));return a?{phonetic:Kp(a.item.text),audioUrl:Xp(a.item.audio),pronunciationSource:a.item.sourceUrl||((c=a.entry.sourceUrls)==null?void 0:c[0])||void 0,pronunciationLicense:((f=a.item.license)==null?void 0:f.name)||((d=a.entry.license)==null?void 0:d.name)||void 0}:{phonetic:"",audioUrl:void 0,pronunciationSource:void 0,pronunciationLicense:void 0}}function vl(l){return l.trim().toLowerCase().replace(/\s+/g," ")}function ln(l){const a=new Map;return l.forEach(c=>{if(!c||!c.trim())return;const f=c.trim(),d=vl(f);a.has(d)||a.set(d,f)}),Array.from(a.values())}function Cn(l){return Array.isArray(l)?l.filter(a=>typeof a=="string"&&a.trim().length>0):[]}function Jp(l){var h,g,v;const a=new Map,c=[],f=[],d=new Map;for(const{entry:j,apiName:z}of l){c.push(...Cn(j.synonyms)),f.push(...Cn(j.antonyms));const I=Cn(j.sourceUrls),P=((h=j.license)==null?void 0:h.name)||void 0,T=`${z}:${I.join("|")}`;d.has(T)||d.set(T,{api:z,sourceUrls:I,license:P});for(const O of j.meanings||[]){const D=O.partOfSpeech||"其他",R=vl(D);a.has(R)||a.set(R,{partOfSpeech:D,definitions:new Map,synonyms:[],antonyms:[]});const G=a.get(R);G.synonyms.push(...Cn(O.synonyms)),G.antonyms.push(...Cn(O.antonyms));for(const ce of O.definitions||[]){const te=((g=ce.definition)==null?void 0:g.trim())||"";if(!te)continue;const oe=vl(te);G.definitions.has(oe)||G.definitions.set(oe,{text:te,examples:[],synonyms:[],antonyms:[],sources:[]});const U=G.definitions.get(oe);U.synonyms.push(...Cn(ce.synonyms)),U.antonyms.push(...Cn(ce.antonyms)),U.sources.push(z);const re=(v=ce.example)==null?void 0:v.trim();re&&U.examples.push(re)}}}return{meanings:Array.from(a.values()).map(j=>({partOfSpeech:j.partOfSpeech,synonyms:ln(j.synonyms),antonyms:ln(j.antonyms),definitions:Array.from(j.definitions.values()).map(z=>({text:z.text,translation:"",examples:ln(z.examples).map(I=>({english:I,chinese:""})),synonyms:ln(z.synonyms),antonyms:ln(z.antonyms),sources:ln(z.sources)}))})),synonyms:ln(c),antonyms:ln(f),sources:Array.from(d.values())}}function Zp(){const l=new Map,a=f=>f.trim().toLowerCase().replace(/\s+/g," ");async function c(f){const d=f.trim();if(!d)return"";const p=a(d),h=l.get(p);if(h)return h;const g=(async()=>{var v;try{const j=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(d)}&langpair=en|zh-CN`,z=await fetch(j);if(!z.ok)throw new Error("翻译请求失败");const I=await z.json();if(I.responseStatus!==200)throw new Error("翻译服务暂时不可用");return((v=I.responseData)==null?void 0:v.translatedText)||d}catch(j){return console.warn("翻译失败：",d,j),d}})();return l.set(p,g),g}return c}async function em(l){var c,f;const a=l.trim().toLowerCase();if(!a)return null;try{const d=await Qp(a),p=d.flatMap(({entry:U})=>(U.phonetics||[]).filter(re=>!!re.audio).map(re=>({item:re,entry:U}))),h=Gp(p),{phonetic:g,audioUrl:v,pronunciationSource:j,pronunciationLicense:z}=h,I=Jp(d),{meanings:P,synonyms:T,antonyms:O,sources:D}=I,R=Zp();await Promise.all(P.flatMap(U=>U.definitions.map(async re=>{re.translation=await R(re.text),re.examples=await Promise.all(re.examples.map(async de=>({english:de.english,chinese:await R(de.english)})))})));const G=P[0],ce=G==null?void 0:G.definitions[0],te=ce==null?void 0:ce.examples[0],oe={word:((f=(c=d[0])==null?void 0:c.entry)==null?void 0:f.word)||a,phonetic:g,meaning:(ce==null?void 0:ce.translation)||"",partOfSpeech:(G==null?void 0:G.partOfSpeech)||"",example:(te==null?void 0:te.english)||"",exampleTranslation:(te==null?void 0:te.chinese)||"",audioUrl:v,meanings:P,synonyms:T,antonyms:O,pronunciationSource:j,pronunciationLicense:z,sources:D};return console.log("最终合并词条：",oe),oe}catch(d){return console.error("单词查询失败：",d),null}}const kl="personal";function tm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`dictionary_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function nm(l){if(l.id===kl||l.type==="personal"||l.isSystem)throw new Error("系统词库不允许修改")}async function Qr(){let l=[];return Ee(V.dictionaries,"readonly",a=>{const c=a.objectStore(V.dictionaries).getAll();c.onsuccess=()=>{l=c.result}},()=>l.sort((a,c)=>a.createdAt-c.createdAt))}async function an(l){let a;return Ee(V.dictionaries,"readonly",c=>{const f=c.objectStore(V.dictionaries).get(l);f.onsuccess=()=>{a=f.result}},()=>a)}async function rm(){let l=[];return Ee(V.dictionaries,"readonly",a=>{const c=a.objectStore(V.dictionaries).index("status").getAll("active");c.onsuccess=()=>{l=c.result}},()=>l.sort((a,c)=>a.createdAt-c.createdAt))}async function nd(l){var d;const a=l.name.trim();if(!a)throw new Error("词库名称不能为空");const c=Date.now(),f={id:tm(),name:a,type:"topic",status:"active",description:((d=l.description)==null?void 0:d.trim())??"",isSystem:!1,createdAt:c,updatedAt:c};return Ee(V.dictionaries,"readwrite",p=>{p.objectStore(V.dictionaries).add(f)},()=>f)}async function om(l,a){if(a.name!==void 0&&!a.name.trim())throw new Error("词库名称不能为空");let c;return Ee(V.dictionaries,"readwrite",f=>{const d=f.objectStore(V.dictionaries),p=d.get(l);p.onsuccess=()=>{const h=p.result;h&&(nm(h),c={...h,name:a.name!==void 0?a.name.trim():h.name,description:a.description!==void 0?a.description.trim():h.description,updatedAt:Date.now()},d.put(c))}},()=>{if(!c)throw new Error("词库不存在或无法修改");return c})}async function rd(l,a){let c,f;return Ee(V.dictionaries,"readwrite",d=>{const p=d.objectStore(V.dictionaries),h=p.get(l);h.onsuccess=()=>{const g=h.result;if(!g){f="词库不存在";return}if(g.id===kl||g.type==="personal"||g.isSystem){if(a==="inactive"){f="我的词库不能停用";return}c=g;return}if(g.status===a){c=g;return}c={...g,status:a,updatedAt:Date.now()},p.put(c)}},()=>{if(f)throw new Error(f);if(!c)throw new Error("词库状态修改失败");return c})}async function sm(l){return rd(l,"inactive")}async function im(l){return rd(l,"active")}async function lm(l){let a,c;return Ee(V.dictionaries,"readwrite",f=>{const d=f.objectStore(V.dictionaries),p=d.get(l);p.onsuccess=()=>{const h=p.result;if(!h){c="测试词库不存在";return}if(h.id===kl||h.type!=="topic"||h.isSystem){c="禁止删除系统词库或非主题词库";return}if(h.name!=="Storage测试词库"||h.description!=="用于验证词库 Storage 的创建、修改和状态管理"){c="该词库不是指定的测试词库，禁止删除";return}a=h,d.delete(l)}},()=>{if(c)throw new Error(c);if(!a)throw new Error("测试词库清理失败");return a})}const am="personal";function cm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`word_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function Sl(l){return l.trim().toLowerCase()}async function od(l){const a=l.data.word.trim(),c=Sl(a),f=l.dictionaryId??am;if(!c)throw new Error("单词不能为空");let d="added",p;const h=Date.now(),g={...l.data,word:a,wordId:cm(),dictionaryId:f,normalizedWord:c,pronunciationHint:"",visualHint:"",notes:"",createdAt:h,updatedAt:h};return Ee([V.dictionaries,V.words],"readwrite",v=>{const j=v.objectStore(V.dictionaries),z=v.objectStore(V.words),I=j.get(f);I.onsuccess=()=>{const P=I.result;if(!P){p="指定的词库不存在";return}if(P.status!=="active"){p="该词库已停用，不能添加单词";return}const T=z.add(g);T.onerror=O=>{var D;((D=T.error)==null?void 0:D.name)==="ConstraintError"&&(O.preventDefault(),O.stopPropagation(),d="exists")}}},()=>{if(p)throw new Error(p);return d})}async function _u(l){let a;return Ee(V.words,"readonly",c=>{const f=c.objectStore(V.words).get(l);f.onsuccess=()=>{a=f.result}},()=>a)}async function fs(l,a){const c=Sl(a);if(!c)return;let f;return Ee(V.words,"readonly",d=>{const p=d.objectStore(V.words).index("dictionaryId_normalizedWord").get([l,c]);p.onsuccess=()=>{f=p.result}},()=>f)}async function um(l){let a=[];return Ee(V.words,"readonly",c=>{const f=c.objectStore(V.words).index("dictionaryId").getAll(l);f.onsuccess=()=>{a=f.result}},()=>a.sort((c,f)=>c.createdAt-f.createdAt))}async function zn(){let l=[];return Ee(V.words,"readonly",a=>{const c=a.objectStore(V.words).getAll();c.onsuccess=()=>{l=c.result}},()=>l.sort((a,c)=>a.createdAt-c.createdAt))}async function Du(l,a){let c,f;return Ee(V.words,"readwrite",d=>{const p=d.objectStore(V.words),h=p.get(l);h.onsuccess=()=>{var z;const g=h.result;if(!g){f="单词不存在";return}const v=((z=a.data)==null?void 0:z.word)!==void 0?a.data.word.trim():g.word,j=Sl(v);if(!j){f="单词不能为空";return}c={...g,...a.data,word:v,normalizedWord:j,pronunciationHint:a.pronunciationHint??g.pronunciationHint,visualHint:a.visualHint??g.visualHint,notes:a.notes??g.notes,updatedAt:Date.now()},p.put(c)}},()=>{if(f)throw new Error(f);if(!c)throw new Error("单词修改失败");return c})}function dm(l,a,c){const f=l.get(c);return f.onsuccess=()=>{if(!f.result)return;l.delete(c);const p=a.index("wordId").getAllKeys(c);p.onsuccess=()=>{p.result.forEach(h=>{a.delete(h)})}},f}async function fm(l){let a;return Ee([V.words,V.wordCategories],"readwrite",c=>{const f=c.objectStore(V.words),d=c.objectStore(V.wordCategories),p=dm(f,d,l);p.addEventListener("success",()=>{p.result||(a="单词不存在")})},()=>{if(a)throw new Error(a)})}function pm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`relation_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}async function sd(l,a,c="common"){let f,d;const p=Date.now(),h={id:pm(),wordId:l,categoryId:a,level:c,createdAt:p,updatedAt:p};return Ee([V.words,V.categories,V.wordCategories],"readwrite",g=>{const v=g.objectStore(V.words),j=g.objectStore(V.categories),z=g.objectStore(V.wordCategories),I=v.get(l);I.onsuccess=()=>{if(!I.result){d="单词不存在";return}const P=j.get(a);P.onsuccess=()=>{if(!P.result){d="分类不存在";return}const T=z.index("wordId_categoryId").get([l,a]);T.onsuccess=()=>{if(T.result){d="该单词已经关联此分类";return}f=h,z.add(h)}}}},()=>{if(d)throw new Error(d);if(!f)throw new Error("添加分类关联失败");return f})}async function ps(l){let a=[];return Ee(V.wordCategories,"readonly",c=>{const f=c.objectStore(V.wordCategories).index("wordId").getAll(l);f.onsuccess=()=>{a=f.result}},()=>a.sort((c,f)=>c.createdAt-f.createdAt))}async function id(l){let a=[];return Ee(V.wordCategories,"readonly",c=>{const f=c.objectStore(V.wordCategories).index("categoryId").getAll(l);f.onsuccess=()=>{a=f.result}},()=>a.sort((c,f)=>c.createdAt-f.createdAt))}async function mm(l,a,c){let f,d;return Ee(V.wordCategories,"readwrite",p=>{const h=p.objectStore(V.wordCategories),g=h.index("wordId_categoryId").get([l,a]);g.onsuccess=()=>{const v=g.result;if(!v){d="单词分类关联不存在";return}if(v.level===c){f=v;return}f={...v,level:c,updatedAt:Date.now()},h.put(f)}},()=>{if(d)throw new Error(d);if(!f)throw new Error("修改分类关联等级失败");return f})}async function hm(l,a){let c;return Ee(V.wordCategories,"readwrite",f=>{const d=f.objectStore(V.wordCategories),p=d.index("wordId_categoryId").getKey([l,a]);p.onsuccess=()=>{if(p.result===void 0){c="单词分类关联不存在";return}d.delete(p.result)}},()=>{if(c)throw new Error(c)})}function gm(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`category_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function ym(l){return l.trim().toLowerCase()}async function ld(l){var h;const a=l.name.trim(),c=ym(a);if(!c)throw new Error("分类名称不能为空");const f=Date.now(),d={categoryId:gm(),name:a,normalizedName:c,description:((h=l.description)==null?void 0:h.trim())??"",createdAt:f,updatedAt:f};let p;return Ee(V.categories,"readwrite",g=>{const v=g.objectStore(V.categories),j=v.getAll();j.onsuccess=()=>{if(j.result.some(P=>P.normalizedName===c)){p="该分类名称已经存在";return}v.add(d)}},()=>{if(p)throw new Error(p);return d})}async function sr(){let l=[];return Ee(V.categories,"readonly",a=>{const c=a.objectStore(V.categories).getAll();c.onsuccess=()=>{l=c.result}},()=>l.sort((a,c)=>a.createdAt-c.createdAt))}async function ad(l){let a;return Ee(V.categories,"readonly",c=>{const f=c.objectStore(V.categories).get(l);f.onsuccess=()=>{a=f.result}},()=>a)}async function xm(){let l=[];return Ee([V.categories,V.wordCategories],"readonly",a=>{const c=a.objectStore(V.categories),f=a.objectStore(V.wordCategories),d=c.getAll(),p=f.getAll();let h=!1,g=!1,v=[],j=[];const z=()=>{!h||!g||(l=v.map(I=>({categoryId:I.categoryId,count:j.filter(P=>P.categoryId===I.categoryId).length})))};d.onsuccess=()=>{v=d.result,h=!0,z()},p.onsuccess=()=>{j=p.result,g=!0,z()}},()=>l)}function vm(l,a){return l.get(a)}function wm(l){return l.getAll()}function jm(l,a){return l.put(a)}async function cd(){const l=await Xr();try{return await new Promise((a,c)=>{const f=l.transaction(V.reviewRecords,"readonly"),d=f.objectStore(V.reviewRecords),p=wm(d);p.onsuccess=()=>{a(p.result)},p.onerror=()=>{c(p.error??new Error("查询全部复习记录失败"))},f.onerror=()=>{c(f.error??new Error("查询复习记录事务失败"))},f.onabort=()=>{c(f.error??new Error("查询复习记录事务已中止"))}})}finally{l.close()}}function km(l){const a=Date.now();return{id:crypto.randomUUID(),wordIds:[...new Set(l.wordIds)],currentIndex:0,answers:{},reviewSnapshots:{},mode:l.mode,source:l.source,categoryIds:[...l.categoryIds??[]],order:l.order,targetCount:l.targetCount,wordTypes:l.wordTypes??{},status:"active",startedAt:a,updatedAt:a}}function Nl(l,a){return l.get(a)}function Sm(l){return l.getAll()}function Nm(l,a){return l.add(a)}function Cm(l,a,c,f){return Xr().then(d=>new Promise((p,h)=>{let g;try{g=d.transaction(l,a)}catch(v){d.close(),h(v);return}g.oncomplete=()=>{try{p(f?f():void 0)}catch(v){h(v)}finally{d.close()}},g.onerror=()=>{h(g.error??new Error("学习任务事务执行失败"))},g.onabort=()=>{h(g.error??new Error("学习任务事务已中止")),d.close()};try{c(g)}catch(v){try{g.abort()}catch{d.close()}h(v)}}))}async function Em(l){const a=km(l);return await Cm([V.learningSessions],"readwrite",c=>{const f=c.objectStore(V.learningSessions);Nm(f,a)}),a}async function ud(){const l=await Xr();try{return await new Promise((a,c)=>{const f=l.transaction(V.learningSessions,"readonly"),d=f.objectStore(V.learningSessions),p=Sm(d);p.onsuccess=()=>{const g=p.result.filter(v=>v.status==="active").sort((v,j)=>j.updatedAt-v.updatedAt);a(g[0])},p.onerror=()=>{c(p.error??new Error("查询当前学习任务失败"))},f.onerror=()=>{c(f.error??new Error("查询学习任务事务失败"))},f.onabort=()=>{c(f.error??new Error("查询学习任务事务已中止"))}})}finally{l.close()}}function Cl(){const l=new Date,a=l.getFullYear(),c=String(l.getMonth()+1).padStart(2,"0"),f=String(l.getDate()).padStart(2,"0");return`${a}-${c}-${f}`}function zm(l,a,c,f){const d=l.get(a);return d.onsuccess=()=>{const p=d.result,h=Date.now(),g=p?{...p,[c]:p[c]+1,updatedAt:h}:{date:a,newWords:c==="newWords"?1:0,reviewCount:c==="reviewCount"?1:0,updatedAt:h},v=l.put(g);v.onsuccess=()=>{}},d}function bm(l,a,c){const f=Cl(),d=l.get(f);return d.onsuccess=()=>{const p=d.result;if((p==null?void 0:p.completedAt)!==void 0)return;const h=Date.now(),g={...p??{date:f,newWords:0,reviewCount:0},date:f,completed:!0,targetCount:a.targetCount,completedCount:a.completedCount,wordIds:[...a.wordIds],completedAt:a.completedAt??h,updatedAt:h},v=l.put(g);v.onsuccess=()=>{}},d}async function Im(l){const a=await Xr();try{return await new Promise((c,f)=>{const d=a.transaction(V.dailyRecords,"readonly"),h=d.objectStore(V.dailyRecords).get(l);let g;h.onsuccess=()=>{g=h.result},d.oncomplete=()=>{c(g)},d.onerror=()=>{f(d.error??new Error("查询每日学习记录失败"))},d.onabort=()=>{f(d.error??new Error("查询每日学习记录事务已中止"))}})}finally{a.close()}}async function ms(){return Im(Cl())}function _m(l,a){return l.add(a)}const Lu=[1,3,7,15,30],Pu=1440*60*1e3;function dd(l,a){return Object.prototype.hasOwnProperty.call(l,a)}function Dm(l){const a=[...l];for(let c=a.length-1;c>0;c--){const f=Math.floor(Math.random()*(c+1));[a[c],a[f]]=[a[f],a[c]]}return a}function Tu(l,a=!1){if(!l)return null;const c=/^(\d{4})-(\d{2})-(\d{2})$/.exec(l);if(!c)return null;const f=Number(c[1]),d=Number(c[2]),p=Number(c[3]),h=a?new Date(f,d-1,p,23,59,59,999):new Date(f,d-1,p,0,0,0,0);return h.getFullYear()!==f||h.getMonth()!==d-1||h.getDate()!==p?null:h.getTime()}function Mu(l){if(!l.config.useDailyTarget)return Math.max(1,l.config.customCount||20);try{const a=localStorage.getItem("qingxue-daily-target"),c=Number(a);if(Number.isFinite(c)&&c>0)return c}catch{}return 20}async function Lm(l){const[a,c]=await Promise.all([zn(),cd()]),f=new Map(c.map(I=>[I.wordId,I]));let d=[...a];if(l.config.source==="categories"){const I=l.config.categoryIds??[];if(I.length===0)return{words:[],wordTypes:{},targetCount:Mu(l)};const P=await Promise.all(I.map(O=>id(O))),T=new Set(P.flatMap(O=>O.map(D=>D.wordId)));d=d.filter(O=>T.has(O.wordId))}if(l.config.source==="recent"){d=d.filter(O=>O.dictionaryId==="personal");const I=Tu(l.config.recentStartDate),P=Tu(l.config.recentEndDate,!0);d=d.filter(O=>!(I!==null&&O.createdAt<I||P!==null&&O.createdAt>P)),d.sort((O,D)=>D.createdAt-O.createdAt);const T=l.config.recentFilter==="custom"?Math.max(1,l.config.recentCount||20):Number(l.config.recentFilter);d=d.slice(0,Number.isFinite(T)&&T>0?T:20)}const p=Date.now(),h=[],g={};for(const I of d){const P=f.get(I.wordId);if(!P){h.push(I),g[I.wordId]="new";continue}P.masteryStatus!=="familiar"&&(P.nextReviewAt===null||P.nextReviewAt>p||(h.push(I),g[I.wordId]="review"))}if(l.config.order==="random"){const I=Dm(h);h.length=0,h.push(...I)}else l.config.source!=="recent"&&h.sort((I,P)=>I.createdAt-P.createdAt);const v=Mu(l),j=h.slice(0,v),z={};for(const I of j)z[I.wordId]=g[I.wordId];return{words:j,wordTypes:z,targetCount:v}}async function Pm(){const l=await ms();return(l==null?void 0:l.completedAt)!==void 0?null:await ud()??null}async function Tm(l){const a=await ms();if((a==null?void 0:a.completedAt)!==void 0)throw new Error("今天已经完成正式学习，请使用自由记忆模式");const c=await ud();if(c)return c;const f=await Lm(l);if(f.words.length===0)throw new Error("当前没有符合条件的学习单词");return Em({wordIds:f.words.map(d=>d.wordId),mode:l.config.mode,source:l.config.source,categoryIds:l.config.categoryIds,order:l.config.order,targetCount:f.targetCount,wordTypes:f.wordTypes})}async function fd(l,a){await Ee(V.learningSessions,"readwrite",c=>{const f=c.objectStore(V.learningSessions),d=Nl(f,l);d.onsuccess=()=>{const p=d.result;if(!p||p.status!=="active"){c.abort();return}p.currentIndex=Math.max(0,Math.min(Math.floor(a),p.wordIds.length)),p.updatedAt=Date.now(),f.put(p)}})}async function Mm(l,a,c){let f;return await Ee([V.learningSessions,V.words,V.reviewRecords,V.dailyRecords],"readwrite",d=>{const p=d.objectStore(V.learningSessions),h=d.objectStore(V.words),g=d.objectStore(V.reviewRecords),v=d.objectStore(V.dailyRecords),j=Nl(p,l);j.onsuccess=()=>{const z=j.result;if(!z||z.status!=="active"){d.abort();return}const I=z.wordIds.indexOf(a);if(I===-1||I>z.currentIndex){d.abort();return}const P=h.get(a),T=vm(g,a);let O=!1,D=!1,R,G;const ce=()=>{var ne;if(!O||!D)return;if(!R){d.abort();return}const te=Date.now(),oe=!dd(z.answers,a);oe&&(z.reviewSnapshots||(z.reviewSnapshots={}),z.reviewSnapshots[a]=G?{...G}:null);const U=((ne=z.reviewSnapshots)==null?void 0:ne[a])??null,re=(U==null?void 0:U.reviewCount)||0;let de,H=(U==null?void 0:U.intervalIndex)||0,W;c==="familiar"?(de="familiar",W=null):c==="known"?(de="review",H=Math.min(((U==null?void 0:U.intervalIndex)||0)+1,Lu.length-1),W=te+Lu[H]*Pu):(de="learning",H=0,W=te+Pu);const Y=re+(U?1:0),se={wordId:a,firstLearnedAt:(U==null?void 0:U.firstLearnedAt)||te,lastLearnedAt:te,reviewCount:Y,intervalIndex:H,nextReviewAt:W,masteryStatus:de};jm(g,se),oe&&zm(v,Cl(),U?"reviewCount":"newWords"),z.answers[a]=c,I===z.currentIndex&&(z.currentIndex=Math.min(z.currentIndex+1,z.wordIds.length)),z.updatedAt=te,p.put(z),f=z};P.onsuccess=()=>{R=P.result,O=!0,ce()},T.onsuccess=()=>{G=T.result,D=!0,ce()},P.onerror=()=>{d.abort()},T.onerror=()=>{d.abort()}},j.onerror=()=>{d.abort()}},()=>{if(!f)throw new Error("学习反馈保存失败");return f}),f}async function Ru(l){let a;return await Ee([V.learningSessions,V.learningHistory,V.dailyRecords],"readwrite",c=>{const f=c.objectStore(V.learningSessions),d=c.objectStore(V.learningHistory),p=c.objectStore(V.dailyRecords),h=Nl(f,l);h.onsuccess=()=>{const g=h.result;if(!g||g.status!=="active"){c.abort();return}const v=g.wordIds.every(T=>dd(g.answers,T));if(g.currentIndex<g.wordIds.length||!v){c.abort();return}const j=g.wordIds.map(T=>g.answers[T]),z=Date.now(),I=g.wordIds.filter(T=>g.wordTypes[T]==="new").length,P=g.wordIds.filter(T=>g.wordTypes[T]==="review").length;a={id:g.id,totalWords:g.wordIds.length,newWords:I,reviewWords:P,familiarCount:j.filter(T=>T==="familiar").length,knownCount:j.filter(T=>T==="known").length,forgottenCount:j.filter(T=>T==="forgotten").length,startedAt:g.startedAt,completedAt:z,durationMs:z-g.startedAt},g.status="completed",g.updatedAt=z,g.completedAt=z,f.put(g),_m(d,a),bm(p,{targetCount:g.targetCount,completedCount:g.wordIds.length,wordIds:[...g.wordIds],completedAt:z})},h.onerror=()=>{c.abort()}},()=>{if(!a)throw new Error("学习结果保存失败");return a}),a}async function Rm(l,a){await fd(l,a)}async function Am(){const l=await ms();if((l==null?void 0:l.completedAt)===void 0||!l.wordIds||l.wordIds.length===0)return[];const a=await zn(),c=new Map(a.map(f=>[f.wordId,f]));return l.wordIds.map(f=>c.get(f)).filter(f=>f!==void 0)}async function El(){const[l,a,c]=await Promise.all([zn(),cd(),ms()]),f=new Set(l.map(p=>p.wordId)),d=a.filter(p=>f.has(p.wordId)).length;return{totalWords:l.length,learnedWords:d,todayNewWords:(c==null?void 0:c.newWords)??0,todayReviewCount:(c==null?void 0:c.reviewCount)??0,todayTargetCount:(c==null?void 0:c.targetCount)??0,todayCompletedCount:(c==null?void 0:c.completedCount)??0,todayCompleted:(c==null?void 0:c.completedAt)!==void 0}}const pd="qingxue-memory-modes";function Om(){const l=localStorage.getItem(pd);if(!l)return[];try{const a=JSON.parse(l);if(!Array.isArray(a))throw new Error("记忆模式数据格式不正确");return a}catch(a){throw a instanceof SyntaxError?new Error("记忆模式数据解析失败，请检查本地存储"):a}}function un(l){if(!Array.isArray(l))throw new Error("记忆模式数据必须是数组");localStorage.setItem(pd,JSON.stringify(l))}const ht=5,md={mode:"image",source:"all",categoryIds:[],order:"random",useDailyTarget:!0,customCount:20,recentFilter:"20",recentCount:20,recentStartDate:"",recentEndDate:""},Fm="默认记忆模式";function hd(){const l=Date.now();return{id:crypto.randomUUID(),name:Fm,isDefault:!0,config:{...md,categoryIds:[]},createdAt:l,updatedAt:l}}function hs(l){if(l.length===0)return[];const a=l.findIndex(c=>c.isDefault);return l.map((c,f)=>({...c,isDefault:a===-1?f===0:f===a,config:{...c.config,categoryIds:[...c.config.categoryIds]}}))}function In(){const l=Om();if(l.length===0){const f=hd();return un([f]),[f]}const a=hs(l);return a.some((f,d)=>f.isDefault!==l[d].isDefault)&&un(a),a}function Wm(){const l=In();return l.find(a=>a.isDefault)??l[0]}function Um(l,a=md){const c=l.trim();if(!c)throw new Error("记忆模式名称不能为空");const f=In();if(f.length>=ht)throw new Error(`最多只能创建 ${ht} 个记忆模式`);if(f.some(g=>g.name===c))throw new Error("记忆模式名称已存在");const d=Date.now(),p={id:crypto.randomUUID(),name:c,isDefault:f.length===0,config:{...a,categoryIds:[...a.categoryIds]},createdAt:d,updatedAt:d},h=hs([...f,p]);return un(h),h.find(g=>g.id===p.id)}function $m(l,a){const c=In(),f=c.findIndex(v=>v.id===l);if(f===-1)throw new Error("记忆模式不存在");const d=c[f],p=a.name===void 0?d.name:a.name.trim();if(!p)throw new Error("记忆模式名称不能为空");if(c.some(v=>v.id!==l&&v.name===p))throw new Error("记忆模式名称已存在");const h={...d,name:p,config:a.config?{...d.config,...a.config,categoryIds:a.config.categoryIds?[...a.config.categoryIds]:[...d.config.categoryIds]}:{...d.config,categoryIds:[...d.config.categoryIds]},updatedAt:Date.now()},g=[...c];return g[f]=h,un(hs(g)),h}function Vm(l){const a=In(),c=a.find(j=>j.id===l);if(!c)throw new Error("要复制的记忆模式不存在");if(a.length>=ht)throw new Error(`最多只能创建 ${ht} 个记忆模式`);const f=`${c.name}（副本）`;let d=f,p=2;for(;a.some(j=>j.name===d);)d=`${f}${p}`,p+=1;const h=Date.now(),g={...c,id:crypto.randomUUID(),name:d,isDefault:!1,config:{...c.config,categoryIds:[...c.config.categoryIds]},createdAt:h,updatedAt:h},v=[...a,g];return un(v),g}function Hm(l){const a=In();if(!a.find(p=>p.id===l))throw new Error("记忆模式不存在");const f=Date.now(),d=a.map(p=>({...p,isDefault:p.id===l,updatedAt:p.id===l?f:p.updatedAt}));return un(d),d.find(p=>p.id===l)}function qm(l){const a=In(),c=a.find(d=>d.id===l);if(!c)throw new Error("记忆模式不存在");const f=a.filter(d=>d.id!==l);if(f.length>0){c.isDefault&&(f[0]={...f[0],isDefault:!0}),un(hs(f));return}un([hd()])}function Bm({onNavigate:l}){const[a,c]=L.useState({totalWords:0,learnedWords:0,todayNewWords:0,todayReviewCount:0,todayTargetCount:0,todayCompletedCount:0,todayCompleted:!1}),[f,d]=L.useState(()=>{const j=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(j)&&j>=1&&j<=1e3?j:10});L.useEffect(()=>{let j=!1;const z=async()=>{try{const I=await El();j||c(I)}catch(I){console.error("首页统计读取失败：",I)}};return z(),window.addEventListener("focus",z),window.addEventListener("qingxue:words-change",z),window.addEventListener("qingxue:learning-change",z),()=>{j=!0,window.removeEventListener("focus",z),window.removeEventListener("qingxue:words-change",z),window.removeEventListener("qingxue:learning-change",z)}},[]),L.useEffect(()=>{const j=()=>{const z=Number(localStorage.getItem("qingxue-daily-target"));Number.isInteger(z)&&z>=1&&z<=1e3&&d(z)};return window.addEventListener("focus",j),window.addEventListener("qingxue:daily-target-change",j),()=>{window.removeEventListener("focus",j),window.removeEventListener("qingxue:daily-target-change",j)}},[]);const p=a.todayCompleted?a.todayCompletedCount:0,h=a.todayCompleted&&a.todayTargetCount>0?a.todayTargetCount:f,g=Math.min(p/Math.max(h,1)*100,100),v=a.todayCompleted;return o.jsxs("div",{className:"home-page",children:[o.jsxs("section",{className:"home-stats",children:[o.jsxs("div",{className:"home-stat",children:[o.jsx("div",{className:"stat-icon purple",children:o.jsx(gt,{size:17})}),o.jsxs("div",{children:[o.jsx("strong",{children:a.totalWords}),o.jsx("span",{children:"词库单词"})]})]}),o.jsx("div",{className:"stat-divider"}),o.jsxs("div",{className:"home-stat",children:[o.jsx("div",{className:"stat-icon green",children:o.jsx(yl,{size:17})}),o.jsxs("div",{children:[o.jsx("strong",{children:a.learnedWords}),o.jsx("span",{children:"已学习单词"})]})]})]}),o.jsxs("section",{className:"daily-card",children:[o.jsxs("div",{className:"daily-top",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"daily-kicker",children:[o.jsx(Up,{size:14}),"DAILY GOAL"]}),o.jsx("h2",{children:"今日学习计划"})]}),o.jsx("div",{className:"daily-date-icon",children:o.jsx(Mp,{size:19})})]}),o.jsxs("div",{className:"daily-number-row",children:[o.jsxs("div",{className:"daily-number",children:[o.jsx("strong",{children:p}),o.jsxs("span",{children:["/ ",h," 个"]})]}),o.jsxs("span",{className:"daily-percent",children:[Math.round(g),"%"]})]}),o.jsx("div",{className:"daily-progress",children:o.jsx("div",{className:"daily-progress-inner",style:{width:`${g}%`}})}),o.jsxs("div",{className:"daily-bottom",children:[o.jsx("span",{children:v?"太棒了，今天的计划已经完成！":`今天还需要学习 ${Math.max(h-p,0)} 个单词`}),v&&o.jsx(yl,{size:16})]})]}),o.jsxs("button",{className:"home-start-button",onClick:()=>l("learning"),children:[o.jsx("span",{className:"start-icon",children:o.jsx(gt,{size:21})}),o.jsxs("span",{className:"start-text",children:[o.jsx("strong",{children:"开始背单词"}),o.jsx("small",{children:"Let's start learning"})]}),o.jsx(Eu,{size:21,className:"start-arrow"})]}),o.jsxs("button",{className:"home-import",onClick:()=>l("import"),children:[o.jsx(ed,{size:14}),o.jsx("span",{children:"导入单词"}),o.jsx(Eu,{size:13})]}),o.jsxs("div",{className:"home-footer",children:["轻学单词 ",o.jsx("span",{children:"·"})," 不求快，只求记得住。"]}),o.jsx("style",{children:`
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
      `})]})}function Qm({onOpenCategory:l}){const[a,c]=L.useState([]),[f,d]=L.useState(!1),[p,h]=L.useState(""),[g,v]=L.useState(""),[j,z]=L.useState(""),[I,P]=L.useState(!0),T=async()=>{try{P(!0);const[R,G]=await Promise.all([sr(),xm()]),ce=new Map(G.map(te=>[te.categoryId,te.count]));c(R.map(te=>({id:te.categoryId,name:te.name,wordCount:ce.get(te.categoryId)??0})))}catch(R){console.error("加载分类失败：",R),z("分类加载失败，请刷新页面重试。")}finally{P(!1)}};L.useEffect(()=>{T()},[]);const O=async()=>{const R=p.trim();if(!R){z("请先输入分类名称。");return}try{await ld({name:R}),h(""),z(""),d(!1),await T()}catch(G){console.error("创建分类失败：",G),z(G instanceof Error?G.message:"创建失败，请稍后重试。")}},D=a.filter(R=>R.name.toLowerCase().includes(g.toLowerCase()));return o.jsxs("div",{className:"page-stack",children:[o.jsxs("div",{className:"page-title-row",children:[o.jsxs("div",{children:[o.jsx("div",{className:"eyebrow",children:"MY VOCABULARY"}),o.jsx("h1",{children:"我的分类"}),o.jsx("p",{className:"page-description",children:"按主题整理单词，让学习更有条理。"})]}),o.jsxs("button",{className:"primary-button title-action",onClick:()=>{h(""),z(""),d(!0)},children:[o.jsx(Yr,{size:17})," 新建分类"]})]}),o.jsxs("div",{className:"category-toolbar",children:[o.jsxs("div",{className:"search-box",children:[o.jsx(rr,{size:17}),o.jsx("input",{value:g,onChange:R=>v(R.target.value),placeholder:"搜索分类"})]}),o.jsxs("span",{className:"muted-count",children:[a.length," 个分类"]})]}),I?o.jsx("section",{className:"empty-panel",children:o.jsx("p",{children:"正在加载分类..."})}):j&&!f?o.jsx("section",{className:"empty-panel",children:o.jsx("p",{children:j})}):D.length===0?o.jsxs("section",{className:"empty-panel",children:[o.jsxs("div",{className:"empty-art",children:[o.jsx("div",{className:"empty-folder",children:o.jsx(Yu,{size:42,strokeWidth:1.4})}),o.jsx("span",{className:"empty-leaf",children:"✦"})]}),o.jsx("h2",{children:g?"没有找到这个分类":"还没有创建分类"}),!g&&o.jsxs("button",{className:"outline-button",onClick:()=>{h(""),z(""),d(!0)},children:[o.jsx(Yr,{size:16})," 创建第一个分类"]})]}):o.jsx("div",{className:"category-grid",children:D.map(R=>o.jsxs("article",{className:"category-card",onClick:()=>l(R.id),role:"button",tabIndex:0,onKeyDown:G=>{(G.key==="Enter"||G.key===" ")&&(G.preventDefault(),l(R.id))},children:[o.jsx("div",{className:"category-card-name",children:R.name}),o.jsxs("div",{className:"category-card-meta",children:[R.wordCount," 个单词"]})]},R.id))}),f&&o.jsx("div",{className:"modal-backdrop",role:"presentation",onMouseDown:R=>{R.target===R.currentTarget&&d(!1)},children:o.jsxs("section",{className:"modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"new-category-title",children:[o.jsxs("div",{className:"modal-heading",children:[o.jsxs("div",{children:[o.jsx("div",{className:"eyebrow",children:"NEW COLLECTION"}),o.jsx("h2",{id:"new-category-title",children:"创建分类"})]}),o.jsx("button",{className:"icon-button","aria-label":"关闭",onClick:()=>d(!1),children:o.jsx(td,{size:20})})]}),o.jsx("label",{className:"field-label",htmlFor:"category-name",children:"分类名称"}),o.jsx("input",{id:"category-name",className:"text-input",value:p,onChange:R=>{h(R.target.value),z("")},placeholder:"例如：蔬菜",autoFocus:!0,onKeyDown:R=>{R.key==="Enter"&&O()}}),o.jsx("div",{className:"modal-hint",children:"创建后，可以向这个分类添加单词。"}),j&&o.jsx("div",{className:"form-error",children:j}),o.jsxs("div",{className:"modal-actions",children:[o.jsx("button",{className:"outline-button",onClick:()=>d(!1),children:"取消"}),o.jsx("button",{className:"primary-button",onClick:O,children:"创建分类"})]})]})}),o.jsx("style",{children:`
        .category-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .category-card {
          min-height: 100px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 9px;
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

        .category-card-name {
          font-size: 16px;
          font-weight: 700;
        }

        .category-card-meta {
          font-size: 12px;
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
        }
      `})]})}const Km=[{key:"all",label:"全部"},{key:"common",label:"常用"},{key:"uncommon",label:"不常用"},{key:"rare",label:"生僻"}],Au=[{value:null,label:"未分类"},{value:"common",label:"常用"},{value:"uncommon",label:"不常用"},{value:"rare",label:"生僻"}];function Ym({categoryId:l,onBack:a,onImport:c}){const[f,d]=L.useState(""),[p,h]=L.useState([]),[g,v]=L.useState({}),[j,z]=L.useState("all"),[I,P]=L.useState(!1),[T,O]=L.useState(null),[D,R]=L.useState(!0),G=async()=>{try{R(!0);const[H,W,Y]=await Promise.all([sr(),zn(),id(l)]),se=H.find(me=>me.categoryId===l);d((se==null?void 0:se.name)||"分类详情");const ne=new Map(Y.map(me=>[me.wordId,me])),Ne=W.filter(me=>ne.has(me.wordId)),je={};Y.forEach(me=>{je[me.wordId]=me.level}),h(Ne),v(je)}catch(H){console.error("加载分类单词失败：",H)}finally{R(!1)}};L.useEffect(()=>{G()},[l]);const ce=H=>g[H.wordId]||null,te=L.useMemo(()=>({all:p.length,common:p.filter(H=>g[H.wordId]==="common").length,uncommon:p.filter(H=>g[H.wordId]==="uncommon").length,rare:p.filter(H=>g[H.wordId]==="rare").length}),[p,g]),oe=L.useMemo(()=>j==="all"?p:p.filter(H=>g[H.wordId]===j),[p,j,g]),U=async(H,W)=>{try{W===null?(await hm(H.wordId,l),h(Y=>Y.filter(se=>se.wordId!==H.wordId)),v(Y=>{const se={...Y};return delete se[H.wordId],se})):(await mm(H.wordId,l,W),v(Y=>({...Y,[H.wordId]:W}))),O(null)}catch(Y){console.error("修改单词等级失败：",Y),alert("修改失败，请重试")}},re=H=>{if(H.audioUrl){new Audio(H.audioUrl).play().catch(Y=>{console.error("播放发音失败：",Y)});return}if("speechSynthesis"in window){window.speechSynthesis.cancel();const W=new SpeechSynthesisUtterance(H.word);W.lang="en-US",W.rate=.9,window.speechSynthesis.speak(W)}},de=H=>{var W;return((W=Au.find(Y=>Y.value===H))==null?void 0:W.label)||"未分类"};return o.jsxs("div",{className:"category-detail-page",children:[o.jsxs("header",{className:"detail-header",children:[o.jsx("button",{className:"back-button",onClick:a,"aria-label":"返回",children:o.jsx(bn,{size:20})}),o.jsx("h2",{children:f}),o.jsxs("button",{className:"add-word-button",onClick:c,children:[o.jsx(Yr,{size:17}),"添加单词"]})]}),o.jsxs("div",{className:"detail-toolbar",children:[o.jsx("div",{className:"filter-tabs",children:Km.map(H=>o.jsxs("button",{className:`filter-tab ${j===H.key?"active":""}`,onClick:()=>z(H.key),children:[H.label,o.jsx("span",{children:te[H.key]})]},H.key))}),o.jsxs("button",{className:`chinese-toggle ${I?"enabled":""}`,onClick:()=>P(H=>!H),children:[I&&o.jsx(Xe,{size:14}),"显示中文"]})]}),D?o.jsx("div",{className:"empty-state",children:"正在加载..."}):oe.length===0?o.jsx("div",{className:"empty-state",children:p.length===0?"这个分类还没有单词，点击添加单词开始学习。":"当前分类下还没有对应等级的单词。"}):o.jsx("div",{className:"word-list",children:oe.map(H=>{const W=ce(H);return o.jsxs("div",{className:"word-row",children:[o.jsx("button",{className:"pronunciation-button",onClick:()=>re(H),"aria-label":`播放 ${H.word} 的发音`,title:"播放美式发音",children:o.jsx(Ot,{size:21})}),o.jsxs("div",{className:"word-main",children:[o.jsx("div",{className:"english-word",children:H.word}),H.phonetic&&o.jsx("div",{className:"word-phonetic",children:H.phonetic})]}),o.jsxs("div",{className:"word-level-area",children:[o.jsxs("button",{className:`word-level-button ${W?`level-${W}`:""}`,onClick:()=>O(T===H.wordId?null:H.wordId),children:[de(W),o.jsx(Dp,{size:14})]}),I&&o.jsx("div",{className:"word-meaning",children:H.meaning||"暂无中文释义"}),T===H.wordId&&o.jsx("div",{className:"level-menu",children:Au.map(Y=>o.jsxs("button",{className:`level-option ${W===Y.value?"selected":""}`,onClick:()=>U(H,Y.value),children:[Y.label,W===Y.value&&o.jsx(Xe,{size:15})]},Y.label))})]})]},H.wordId)})}),o.jsx("style",{children:`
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
      `})]})}const Ou="qingxue-daily-target";function Xm(){const[l,a]=L.useState(10),[c,f]=L.useState(!1),[d,p]=L.useState("10");L.useEffect(()=>{const v=localStorage.getItem(Ou);if(v){const j=Number(v);Number.isInteger(j)&&j>=1&&j<=1e3&&(a(j),p(String(j)))}},[]);const h=()=>{p(String(l)),f(!0)},g=()=>{const v=Number(d);!Number.isInteger(v)||v<1||v>1e3||(a(v),localStorage.setItem(Ou,String(v)),f(!1),window.dispatchEvent(new Event("qingxue:daily-target-change")))};return o.jsxs("div",{className:"page-stack settings-page",children:[o.jsx("div",{className:"settings-header",children:o.jsxs("div",{children:[o.jsx("div",{className:"settings-eyebrow",children:"PERSONAL"}),o.jsx("p",{children:"学习偏好与个人管理"})]})}),o.jsxs("section",{className:"settings-card",children:[o.jsx("div",{className:"settings-section-title",children:o.jsx("span",{children:"学习设置"})}),o.jsxs("div",{className:"setting-item",children:[o.jsxs("div",{className:"setting-item-left",children:[o.jsx("div",{className:"setting-icon blue",children:o.jsx(Ot,{size:18})}),o.jsx("span",{children:"发音偏好"})]}),o.jsx("span",{className:"setting-muted",children:"美式发音"})]}),o.jsxs("div",{className:"setting-item",children:[o.jsxs("div",{className:"setting-item-left",children:[o.jsx("div",{className:"setting-icon purple",children:o.jsx(gl,{size:18})}),o.jsx("span",{children:"每日学习数量"})]}),o.jsxs("button",{className:"target-display",onClick:h,children:[o.jsx("strong",{children:l}),o.jsx("span",{children:"个"}),o.jsx(Br,{size:15})]})]})]}),o.jsxs("section",{className:"settings-card",children:[o.jsx("div",{className:"settings-section-title",children:o.jsx("span",{children:"个人管理"})}),o.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"memoryManagement"}))},children:[o.jsxs("div",{className:"setting-item-left",children:[o.jsx("div",{className:"setting-icon blue",children:o.jsx(hl,{size:18})}),o.jsx("span",{children:"记忆管理"})]}),o.jsx(Br,{size:18,className:"menu-arrow"})]}),o.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"wordManagement"}))},children:[o.jsxs("div",{className:"setting-item-left",children:[o.jsx("div",{className:"setting-icon green",children:o.jsx(En,{size:18})}),o.jsx("span",{children:"词库管理"})]}),o.jsx(Br,{size:18,className:"menu-arrow"})]}),o.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"calendar"}))},children:[o.jsxs("div",{className:"setting-item-left",children:[o.jsx("div",{className:"setting-icon orange",children:o.jsx(gl,{size:18})}),o.jsx("span",{children:"学习日历"})]}),o.jsx(Br,{size:18,className:"menu-arrow"})]}),o.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"csv"}))},children:[o.jsx("span",{className:"setting-icon",children:o.jsx(Ku,{size:20})}),o.jsx("span",{children:"CSV 导入 / 导出"}),o.jsx(Br,{size:18})]}),!1]}),c&&o.jsx("div",{className:"target-modal-mask",onClick:()=>f(!1),children:o.jsxs("div",{className:"target-modal",onClick:v=>v.stopPropagation(),children:[o.jsxs("div",{className:"modal-header",children:[o.jsxs("div",{children:[o.jsx("h3",{children:"每日学习数量"}),o.jsx("p",{children:"设置每天计划学习的单词数量"})]}),o.jsx("button",{className:"modal-close",onClick:()=>f(!1),children:o.jsx(td,{size:19})})]}),o.jsxs("div",{className:"modal-input-area",children:[o.jsx("input",{autoFocus:!0,type:"number",min:"1",max:"1000",value:d,onChange:v=>p(v.target.value),onKeyDown:v=>{v.key==="Enter"&&g(),v.key==="Escape"&&f(!1)},placeholder:"请输入数量"}),o.jsx("span",{children:"个 / 天"})]}),o.jsx("div",{className:"modal-tip",children:"可设置 1 至 1000 个单词"}),o.jsxs("div",{className:"modal-actions",children:[o.jsx("button",{className:"modal-cancel",onClick:()=>f(!1),children:"取消"}),o.jsxs("button",{className:"modal-save",onClick:g,disabled:!Number.isInteger(Number(d))||Number(d)<1||Number(d)>1e3||d.trim()==="",children:[o.jsx(Xe,{size:16}),"保存"]})]})]})}),o.jsx("style",{children:`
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

        .settings-header h1 {
          margin: 0;
          font-size: 26px;
          font-weight: 700;
          color: #202b3c;
        }

        .settings-header p {
          margin: 6px 0 0;
          color: #929baa;
          font-size: 13px;
        }

        .settings-header-icon {
          width: 48px;
          height: 48px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6488cf;
          background: #edf3ff;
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

        .setting-item,
        .setting-menu-item {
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

        .setting-icon.green {
          color: #51a98a;
          background: #eaf7f1;
        }

        .setting-icon.orange {
          color: #d89a50;
          background: #fff5e9;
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

        .setting-menu-item {
          width: 100%;
          padding: 0;
          background: transparent;
          border-left: none;
          border-right: none;
          border-bottom: none;
          text-align: left;
          cursor: pointer;
        }

        .menu-arrow {
          color: #b3bdca;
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
      `})]})}const Gm="/qingxue/assets/ecdict-DmjliAE0.csv";let ls=null,Kr=null;function Fu(l){const a=[];let c="",f=!1;for(let d=0;d<l.length;d++){const p=l[d];p==='"'?f&&l[d+1]==='"'?(c+='"',d++):f=!f:p===","&&!f?(a.push(c),c=""):c+=p}return a.push(c),a}async function Jm(){if(ls)return ls;const l=await fetch(Gm);if(!l.ok)throw new Error("ECDICT 词典文件读取失败");const a=await l.arrayBuffer(),f=new TextDecoder("utf-8").decode(a).split(/\r?\n/).filter(Boolean);if(f.length<2)throw new Error("ECDICT CSV 文件内容为空");const d=Fu(f[0]).map(h=>h.trim().replace(/^\uFEFF/,"")),p=[];for(const h of f.slice(1)){const g=Fu(h),v={};d.forEach((z,I)=>{v[z]=g[I]??""});const j=(v.word??"").trim();j&&p.push({word:j,phonetic:v.phonetic??"",definition:v.definition??"",translation:v.translation??"",pos:v.pos??"",exchange:v.exchange??"",tag:v.tag??"",collins:v.collins??"",oxford:v.oxford??"",bnc:v.bnc??"",frq:v.frq??"",detail:v.detail??"",audio:v.audio??""})}ls=p,Kr=new Map;for(const h of p){const g=h.word.toLowerCase(),v=Kr.get(g);v?v.push(h):Kr.set(g,[h])}return ls}async function Wu(l){await Jm();const a=l.trim().toLowerCase();return!Kr||!a?[]:Kr.get(a)??[]}function pl(l){return Array.from(new Set(l.split(/[\s,，;；]+/).map(a=>a.trim().toLowerCase()).filter(a=>/^[a-z]+(?:['-][a-z]+)*$/i.test(a))))}function Zm({onBack:l,onLookup:a,onAddWord:c,categoryId:f}){const[d,p]=L.useState(""),[h,g]=L.useState([]),[v,j]=L.useState(!1),[z,I]=L.useState({}),P=pl(d).length,T=h.filter(N=>["ready","added","linked","exists"].includes(N.status)).length,O=h.filter(N=>N.status==="error").length,D=()=>{v||p("")},R=()=>{if(v)return;const N=pl(d);p(N.join(" "))},[G,ce]=L.useState(!1),[te,oe]=L.useState(!1),U=L.useRef(null),[re,de]=L.useState(null),[H,W]=L.useState(null),Y=()=>{U.current&&(U.current.pause(),U.current.currentTime=0,U.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),de(null)},se=N=>{if(!("speechSynthesis"in window)){de(null),W(N);return}Y();const y=new SpeechSynthesisUtterance(N);y.lang="en-US",y.rate=.85,y.pitch=1,y.volume=1;const E=window.speechSynthesis.getVoices(),q=E.find(_=>_.lang.toLowerCase()==="en-us")||E.find(_=>_.lang.toLowerCase().startsWith("en-us"));q&&(y.voice=q),y.onstart=()=>{de(N),W(null)},y.onend=()=>{de(null)},y.onerror=_=>{_.error==="canceled"||_.error==="interrupted"||(console.error("浏览器语音合成失败：",_),de(null),W(N))},de(N),W(null),window.speechSynthesis.speak(y)},ne=async(N,y)=>{if(re===N){Y();return}if(Y(),W(null),!y){se(N);return}try{const E=y.startsWith("//")?`https:${y}`:y,q=new Audio(E);U.current=q,q.onended=()=>{U.current===q&&(U.current=null,de(null))},q.onerror=()=>{U.current===q&&(U.current=null,console.warn("词典音频无法播放，切换浏览器语音：",N),se(N))},de(N),await q.play()}catch(E){U.current&&(U.current=null,console.warn("词典音频播放失败，切换浏览器语音：",E),se(N))}},Ne=async()=>{const N=pl(d);if(!N.length||v)return;Y(),W(null),j(!0),g([]),I({}),oe(!1);const y=N.map(E=>({id:E,data:{word:E,phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:""},status:"pending"}));g(y);for(const E of N){try{const q=await Wu(E);I(_=>({..._,[E]:q}))}catch(q){console.error("ECDICT 本地词典查询失败：",q),I(_=>({..._,[E]:[]}))}try{const q=await a(E);g(_=>_.map(ae=>ae.id===E?{...ae,data:q||ae.data,status:q?"ready":"error"}:ae))}catch{g(q=>q.map(_=>_.id===E?{..._,status:"error"}:_))}}j(!1)},je=async N=>{if(N.status==="ready")try{const y=await c(N.data,f);g(E=>E.map(q=>q.id===N.id?{...q,status:y}:q))}catch(y){console.error("添加单词失败：",y)}},me=h.filter(N=>N.status==="ready"),ke=v?[]:h.filter(N=>N.status==="error"),we=async()=>{if(!(G||me.length===0)){ce(!0);try{for(const N of me)try{const y=await c(N.data,f);g(E=>E.map(q=>q.id===N.id?{...q,status:y}:q))}catch(y){console.error(`添加单词 ${N.data.word} 失败：`,y)}}finally{ce(!1)}}},b=async N=>{try{const y=await Wu(N);I(E=>({...E,[N]:y}))}catch(y){console.error("ECDICT 本地词典查询失败：",y),I(E=>({...E,[N]:[]}))}try{const y=await a(N);g(E=>E.map(q=>q.id===N?{...q,data:y||q.data,status:y?"ready":"error"}:q))}catch{g(y=>y.map(E=>E.id===N?{...E,status:"error"}:E))}},Q=N=>{var q,_,ae,fe,pe;const y=(ae=(_=(q=z[N.id])==null?void 0:q.find(B=>typeof B.translation=="string"&&B.translation.trim()!==""))==null?void 0:_.translation)==null?void 0:ae.trim();if(y)return y;const E=(fe=N.data.meanings)==null?void 0:fe.flatMap(B=>B.definitions.map(he=>he.translation)).filter(B=>B==null?void 0:B.trim());return E!=null&&E.length?E.join("；"):((pe=N.data.meaning)==null?void 0:pe.trim())||""};return o.jsxs("div",{className:"import-page",children:[o.jsxs("header",{className:"import-header",children:[o.jsx("button",{className:"back-button",onClick:l,children:o.jsx(bn,{size:20})}),o.jsx("h2",{children:"导入单词"})]}),o.jsxs("section",{className:"import-input-card",children:[o.jsx("div",{className:"input-card-header",children:o.jsxs("div",{className:"input-tools",children:[o.jsx("button",{className:"filter-button",onClick:R,disabled:v||!d.trim(),children:"过滤英文"}),o.jsx("button",{className:"clear-button",onClick:D,disabled:v||!d.trim(),children:"清空"})]})}),o.jsx("textarea",{value:d,onChange:N=>p(N.target.value),placeholder:`可输入多个单词：
vegetable
potato
tomato`,rows:5}),o.jsxs("div",{className:"input-bottom",children:[o.jsxs("span",{children:["当前英文单词：",P," 个"]}),o.jsxs("button",{className:"search-button",onClick:Ne,disabled:v||P===0,children:[o.jsx(rr,{size:15}),v?"查询中...":"开始查询"]})]})]}),h.length>0&&o.jsxs("section",{className:"results-section",children:[o.jsxs("div",{className:"results-title",children:[o.jsxs("div",{className:"results-summary",children:[o.jsx("strong",{children:"查询结果"}),o.jsxs("div",{className:"query-statistics",children:[o.jsxs("span",{children:["输入 ",h.length]}),o.jsxs("span",{className:"stat-success",children:["正确 ",T]}),o.jsxs("span",{className:"stat-error",children:["错误 ",O]}),v&&o.jsx("span",{children:"查询中..."})]})]}),!v&&o.jsx("div",{className:"results-batch-actions",children:o.jsx("button",{className:"add-all-button",onClick:we,disabled:G||me.length===0,children:G?"正在添加...":f?`全部添加到分类 (${me.length})`:`全部添加 (${me.length})`})})]}),!v&&ke.length>0&&o.jsxs("div",{className:"failed-words-panel",children:[o.jsxs("button",{className:"failed-toggle-button",onClick:()=>oe(N=>!N),children:[te?"收起失败名单":"查看未查询成功的单词","（",ke.length,"）"]}),te&&o.jsx("div",{className:"failed-words-list",children:ke.map(N=>o.jsxs("div",{className:"failed-word-item",children:[o.jsx("span",{children:N.data.word}),o.jsx("button",{onClick:()=>b(N.id),children:"重新查询"})]},N.id))})]}),o.jsx("div",{className:"results-list",children:h.map(N=>o.jsxs("article",{className:"word-result",children:[o.jsxs("div",{className:"word-info",children:[o.jsx("div",{className:"word-name",children:N.data.word}),N.status==="ready"||N.status==="added"||N.status==="linked"||N.status==="exists"?o.jsxs(o.Fragment,{children:[N.data.phonetic&&o.jsx("div",{className:"word-phonetic",children:N.data.phonetic}),o.jsxs("button",{className:"audio-button",onClick:()=>ne(N.data.word,N.data.audioUrl),children:[o.jsx(Ot,{size:14}),re===N.data.word?"播放中...":"美式发音"]}),H===N.data.word&&o.jsx("div",{className:"audio-error",children:"暂时无法播放发音，请检查浏览器语音设置"}),o.jsx("div",{className:"word-chinese-meaning",title:Q(N)||"暂无中文释义",children:Q(N)||"暂无中文释义"})]}):o.jsxs("div",{className:"word-error",children:[N.status==="pending"?"等待查询...":"查询失败",N.status==="error"&&o.jsx("button",{onClick:()=>b(N.id),children:"重新查询"})]})]}),o.jsxs("div",{className:"word-action",children:[N.status==="ready"&&o.jsx("button",{className:"add-button",onClick:()=>je(N),disabled:G,children:f?"添加到分类":"添加"}),N.status==="added"&&o.jsxs("span",{className:"added-status",children:[o.jsx(Xe,{size:14}),"已导入并添加"]}),N.status==="linked"&&o.jsxs("span",{className:"added-status",children:[o.jsx(Xe,{size:14}),"已加入分类"]}),N.status==="exists"&&o.jsx("span",{className:"exists-status",children:"已在当前分类"})]})]},N.id))})]}),o.jsx("style",{children:`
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
      `})]})}function eh({onImport:l}){const[a,c]=L.useState([]),[f,d]=L.useState(""),[p,h]=L.useState("newest"),[g,v]=L.useState(!0),[j,z]=L.useState(""),[I,P]=L.useState(null),[T,O]=L.useState(null),[D,R]=L.useState(1),G=10,ce=async()=>{try{v(!0),z("");const W=await zn();c(W)}catch(W){console.error("读取词库失败：",W),z("读取词库失败，请稍后重试")}finally{v(!1)}},te=L.useRef(null);L.useEffect(()=>{ce()},[]);const oe=L.useMemo(()=>{const W=f.trim().toLowerCase();let Y=a.filter(se=>W?se.word.toLowerCase().includes(W)||se.meaning.toLowerCase().includes(W)||se.phonetic.toLowerCase().includes(W)||se.partOfSpeech.toLowerCase().includes(W)||(se.pronunciationHint??"").toLowerCase().includes(W):!0);return p==="alphabetical"?Y=[...Y].sort((se,ne)=>se.word.localeCompare(ne.word)):Y=[...Y].sort((se,ne)=>ne.createdAt-se.createdAt),Y},[a,f,p]);L.useEffect(()=>{R(1)},[f,p]);const U=Math.max(1,Math.ceil(oe.length/G));L.useEffect(()=>{D>U&&R(U)},[D,U]);const re=L.useMemo(()=>{const W=(D-1)*G;return oe.slice(W,W+G)},[oe,D]),de=W=>{const Y=W.word;te.current&&(te.current.pause(),te.current.currentTime=0,te.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel();const se=()=>{if(!("speechSynthesis"in window)){O(null),alert("当前浏览器不支持语音朗读");return}const ne=new SpeechSynthesisUtterance(Y);ne.lang="en-US",ne.rate=.85,ne.pitch=1;const je=window.speechSynthesis.getVoices().find(me=>me.lang.toLowerCase()==="en-us");je&&(ne.voice=je),ne.onstart=()=>{O(Y)},ne.onend=()=>{O(null)},ne.onerror=me=>{me.error!=="canceled"&&me.error!=="interrupted"&&console.error("语音播放失败：",me.error),O(null)},O(Y),window.speechSynthesis.speak(ne)};if(W.audioUrl){const ne=new Audio(W.audioUrl);te.current=ne,ne.onplay=()=>{O(Y)},ne.onended=()=>{O(null),te.current=null},ne.onerror=()=>{te.current===ne&&(te.current=null,se())},ne.play().catch(()=>{te.current===ne&&(te.current=null,se())});return}se()},H=async W=>{if(window.confirm(`确定要从词库中删除 "${W}" 吗？`))try{P(W),await fm(W),c(se=>se.filter(ne=>ne.word.toLowerCase()!==W.toLowerCase()))}catch(se){console.error("删除单词失败：",se),alert("删除失败，请重试")}finally{P(null)}};return o.jsxs("div",{className:"word-library",children:[o.jsxs("header",{className:"library-header",children:[o.jsx("div",{children:o.jsx("h1",{children:"我的词库"})}),o.jsxs("div",{className:"header-actions",children:[o.jsxs("button",{className:"import-button",onClick:l,children:[o.jsx(Yr,{size:15}),o.jsx("span",{children:"导入单词"})]}),o.jsx("button",{className:"refresh-button",onClick:ce,disabled:g,title:"刷新词库",children:o.jsx(bu,{size:17})})]})]}),o.jsxs("section",{className:"library-summary",children:[o.jsx("div",{className:"summary-icon",children:o.jsx(gt,{size:22})}),o.jsx("div",{className:"summary-info",children:o.jsx("span",{children:"全部单词"})}),o.jsxs("div",{className:"summary-info summary-unit",children:[o.jsx("strong",{children:a.length}),o.jsx("span",{children:"个单词"})]})]}),o.jsxs("div",{className:"library-search",children:[o.jsx(rr,{size:18}),o.jsx("input",{type:"text",placeholder:"搜索英文、中文释义或音标",value:f,onChange:W=>d(W.target.value)}),f&&o.jsx("button",{className:"clear-search",onClick:()=>d(""),children:"清空"})]}),o.jsxs("div",{className:"library-toolbar",children:[o.jsx("span",{children:f?`找到 ${oe.length} 个单词`:`共 ${a.length} 个单词`}),o.jsxs("div",{className:"sort-options",children:[o.jsx(Ip,{size:14}),o.jsx("button",{className:p==="newest"?"active":"",onClick:()=>h("newest"),children:"最新"}),o.jsx("button",{className:p==="alphabetical"?"active":"",onClick:()=>h("alphabetical"),children:"A-Z"})]})]}),o.jsx("section",{className:"word-list",children:g?o.jsxs("div",{className:"library-state",children:[o.jsx(bu,{size:24,className:"loading-icon"}),o.jsx("p",{children:"正在读取词库..."})]}):j?o.jsxs("div",{className:"library-state",children:[o.jsx("p",{children:j}),o.jsx("button",{onClick:ce,children:"重新加载"})]}):oe.length===0?o.jsxs("div",{className:"library-empty",children:[o.jsx(gt,{size:38,strokeWidth:1.4}),o.jsx("h3",{children:f?"没有找到相关单词":"词库还是空的"}),o.jsx("p",{children:f?"试试其他英文单词或中文关键词":"先去导入单词，建立自己的英语词库吧"})]}):re.map(W=>o.jsxs("article",{className:"word-item",children:[o.jsxs("div",{className:"word-content",children:[o.jsxs("div",{className:"word-title-row",children:[o.jsx("h3",{children:W.word}),W.partOfSpeech&&o.jsx("span",{className:"word-type",children:W.partOfSpeech})]}),W.phonetic&&o.jsx("div",{className:"word-phonetic",children:W.phonetic}),W.meaning&&o.jsx("div",{className:"word-meaning",children:W.meaning}),W.pronunciationHint&&o.jsxs("div",{className:"word-hint",children:["谐音：",W.pronunciationHint]})]}),o.jsxs("div",{className:"word-actions",children:[o.jsx("button",{className:`word-action audio ${T===W.word?"playing":""}`,onClick:()=>de(W),title:"美式发音",children:o.jsx(Ot,{size:17})}),o.jsx("button",{className:"word-action delete",onClick:()=>H(W.word),disabled:I===W.word,title:"删除单词",children:o.jsx(Zu,{size:16})})]})]},W.wordId))}),!g&&!j&&oe.length>0&&U>1&&o.jsxs("div",{className:"library-pagination",children:[o.jsx("button",{disabled:D===1,onClick:()=>R(W=>W-1),children:"上一页"}),o.jsxs("span",{children:["第 ",o.jsx("strong",{children:D})," / ",U," 页"]}),o.jsx("button",{disabled:D===U,onClick:()=>R(W=>W+1),children:"下一页"})]}),o.jsx("style",{children:`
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
      `})]})}function th(){const[l,a]=L.useState(""),[c,f]=L.useState(!1),[d,p]=L.useState(""),h=async(P,T)=>{if(!c){f(!0),p(P),a("正在查询...");try{const O=await T();a(JSON.stringify(O,null,2))}catch(O){a(O instanceof Error?`查询失败：${O.message}`:`查询失败：${String(O)}`)}finally{f(!1)}}},g=async()=>{const T=(await Qr()).find(D=>D.type==="topic"&&D.name==="Storage测试词库"&&D.description==="用于验证词库 Storage 的创建、修改和状态管理"&&!D.isSystem);return T?{message:"测试词库已经存在，本次复用现有记录。",dictionary:T}:{message:"测试词库创建成功。",dictionary:await nd({name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},v=async()=>{const P="ba9f2dc7-e76a-407c-8ab8-a2147d131162";if(!await an(P))throw new Error("测试词库不存在");return{message:"测试词库原始信息恢复成功。",dictionary:await om(P,{name:"Storage测试词库",description:"用于验证词库 Storage 的创建、修改和状态管理"})}},j=async()=>{const P="ba9f2dc7-e76a-407c-8ab8-a2147d131162",T=await an(P);if(!T||T.type!=="topic"||T.name!=="Storage测试词库"||T.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库停用成功。",dictionary:await sm(P)}},z=async()=>{const P="ba9f2dc7-e76a-407c-8ab8-a2147d131162",T=await an(P);if(!T||T.type!=="topic"||T.name!=="Storage测试词库"||T.isSystem)throw new Error("测试词库不存在或不符合安全条件");return{message:"测试词库重新启用成功。",dictionary:await im(P)}},I=async()=>{const P="ba9f2dc7-e76a-407c-8ab8-a2147d131162",T=await an(P);if(!T||T.id!==P||T.type!=="topic"||T.name!=="Storage测试词库"||T.description!=="用于验证词库 Storage 的创建、修改和状态管理"||T.isSystem!==!1)throw new Error("测试词库不存在或不符合删除安全条件，已取消删除");await lm(P);const O=await an(P),D=await Qr();if(O)throw new Error("删除后仍能查询到测试词库");return{message:"测试词库删除成功，删除结果验证通过。",deletedId:P,deletedDictionary:O,remainingDictionaries:D}};return o.jsxs("div",{className:"page-stack dev-tools-page",children:[o.jsxs("div",{className:"dev-tools-header",children:[o.jsx("button",{className:"dev-tools-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:o.jsx(bn,{size:19})}),o.jsx("div",{className:"dev-tools-header-icon",children:o.jsx(_p,{size:22})}),o.jsxs("div",{children:[o.jsx("h2",{children:"开发测试工具"}),o.jsx("p",{children:"开发阶段使用的数据与功能测试入口"})]})]}),o.jsxs("section",{className:"dev-tools-section",children:[o.jsx("h3",{children:"数据存储测试"}),o.jsxs("div",{className:"dev-tools-card",children:[o.jsxs("div",{className:"dev-tools-card-title",children:[o.jsx(En,{size:19}),o.jsx("strong",{children:"词库 Storage"})]}),o.jsx("p",{className:"dev-tools-description",children:"测试词库数据的查询、创建、修改和状态管理。"}),o.jsxs("div",{className:"dev-tools-actions",children:[o.jsxs("button",{disabled:c,onClick:()=>h("查询全部词库",Qr),children:[o.jsx(rr,{size:16}),"查询全部词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("查询启用词库",rm),children:[o.jsx(rr,{size:16}),"查询启用词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("按 ID 查询个人词库",()=>an("personal")),children:[o.jsx(rr,{size:16}),"查询个人词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("创建测试词库",g),children:[o.jsx(En,{size:16}),"创建测试词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("修改测试词库",v),children:[o.jsx(En,{size:16}),"修改测试词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("停用测试词库",j),children:[o.jsx(En,{size:16}),"停用测试词库"]}),o.jsxs("button",{disabled:c,onClick:()=>h("重新启用测试词库",z),children:[o.jsx(En,{size:16}),"重新启用测试词库"]}),o.jsxs("button",{disabled:c,onClick:()=>{window.confirm("确定删除 Storage测试词库吗？此操作不可恢复。")&&h("删除测试词库",I)},children:[o.jsx(En,{size:16}),"删除测试词库"]})]})]})]}),o.jsxs("section",{className:"dev-tools-section",children:[o.jsx("h3",{children:"测试结果"}),o.jsxs("div",{className:"dev-tools-result",children:[o.jsxs("div",{className:"dev-tools-result-header",children:[o.jsx("span",{children:d||"等待执行测试"}),c&&o.jsx(ds,{size:16,className:"loading-icon"})]}),o.jsx("pre",{children:l||"点击上方查询按钮，结果将在这里显示。"})]})]}),o.jsx("style",{children:`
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
      `})]})}function nh({word:l,isImageMode:a,onPronunciation:c,onFlip:f}){function d(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),f())}return o.jsx("div",{className:"study-front",children:o.jsxs("div",{className:"study-front-card",role:"button",tabIndex:0,"aria-label":"点击翻转记忆卡片",onClick:f,onKeyDown:d,children:[a?o.jsxs("div",{className:"study-front-image",children:[o.jsx(or,{size:38}),o.jsx("span",{children:"暂无图片"})]}):o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"study-front-word",children:l.word}),o.jsxs("div",{className:"study-front-pronunciation",children:[o.jsx("span",{children:l.phonetic||"暂无音标"}),o.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),c()},title:"播放美式发音",className:"study-speak-button",children:o.jsx(Ot,{size:21})})]})]}),a&&o.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),c()},title:"播放美式发音",className:"study-speak-button",children:o.jsx(Ot,{size:21})})]})})}function rh({word:l,isImageMode:a,onPronunciation:c,onFlip:f}){function d(p){(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),f())}return o.jsx("div",{className:"study-back",children:o.jsx("div",{className:"study-back-card",role:"button",tabIndex:0,"aria-label":"点击翻回记忆卡片",onClick:f,onKeyDown:d,children:a?o.jsxs("div",{className:"study-back-word-content",children:[o.jsx("div",{className:"study-back-word",children:l.word}),o.jsx("div",{className:"study-back-phonetic",children:l.phonetic||"暂无音标"}),o.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),c()},title:"播放美式发音",className:"study-speak-button",children:o.jsx(Ot,{size:21})})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"study-back-image",children:[o.jsx(or,{size:38}),o.jsx("span",{children:"暂无图片"})]}),o.jsx("button",{type:"button",onClick:p=>{p.stopPropagation(),c()},title:"播放美式发音",className:"study-speak-button",children:o.jsx(Ot,{size:21})})]})})})}function oh({mode:l,wordKeys:a,onBack:c,onViewWord:f}){const[d,p]=L.useState(null),[h,g]=L.useState([]),[v,j]=L.useState(0),[z,I]=L.useState(!1),[P,T]=L.useState(!0),[O,D]=L.useState(!1),[R,G]=L.useState(!1),[ce,te]=L.useState(!1),[oe,U]=L.useState(""),[re,de]=L.useState(l==="free"),[H,W]=L.useState("image");L.useEffect(()=>{let B=!1;async function he(){try{T(!0),U("");const ze=Wm();ze&&W(ze.config.mode);const It=await El();if(B)return;const dn=l==="free"||It.todayCompleted;if(de(dn),dn){let at;if(a&&a.length>0?at=(await Promise.all(a.map(async Ft=>{const Wt=await _u(Ft);return Wt||fs("personal",Ft)}))).filter(Ft=>!!Ft):at=await Am(),B)return;if(at.length===0)throw new Error("当前没有可以记忆的单词。");p(null),g(at),j(0),I(!1);return}let lt=await Pm();if(!lt){if(!ze)throw new Error("暂时没有默认记忆模式，请先创建一个记忆模式。");lt=await Tm(ze)}const _n=await Promise.all(lt.wordIds.map(at=>_u(at)));if(_n.some(at=>!at))throw new Error("部分单词数据不存在，请检查词库。");const Dn=_n;if(B)return;p(lt),g(Dn),W(lt.mode);const ir=Math.min(lt.currentIndex,Dn.length);j(ir),I(!1),ir>=Dn.length&&(await Ru(lt.id),B||(window.dispatchEvent(new Event("qingxue:learning-change")),G(!0)))}catch(ze){B||U(ze instanceof Error?ze.message:"学习内容加载失败")}finally{B||T(!1)}}return he(),()=>{B=!0}},[]);const Y=h[v],se=h.length,ne=se>0?Math.min(v/se*100,100):0,Ne=Y&&d?d.answers[Y.wordId]:void 0,je=H==="image";async function me(){if(!Y)return;const B=()=>{if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const he=new SpeechSynthesisUtterance(Y.word);he.lang="en-US",he.rate=.85;const It=window.speechSynthesis.getVoices().find(dn=>dn.lang==="en-US");It&&(he.voice=It),window.speechSynthesis.speak(he)};if(Y.audioUrl)try{await new Audio(Y.audioUrl).play();return}catch{B();return}B()}async function ke(B){if(!(re||!d||!Y||O)&&Ne!==B)try{D(!0);const he=await Mm(d.id,Y.wordId,B);p(he);const ze=he.currentIndex;ze>=se?(await Ru(d.id),window.dispatchEvent(new Event("qingxue:learning-change")),G(!0)):(j(ze),I(!1))}catch(he){U(he instanceof Error?he.message:"保存学习反馈失败")}finally{D(!1)}}function we(){if(O)return;const B=v+1;if(B>=se){te(!0);return}j(B),I(!1)}async function b(){if(v<=0||O)return;const B=v-1;if(re){j(B),I(!1);return}if(d)try{await fd(d.id,B),j(B),I(!1)}catch{U("返回上一个失败，请重试。")}}function Q(){I(B=>!B)}async function N(){if(re){c();return}if(d)try{await Rm(d.id,v)}catch{U("保存学习进度失败，请稍后重试。");return}c()}function y(){c()}const E=d?Object.keys(d.answers).length:0,q=d?Object.values(d.answers).filter(B=>B==="familiar").length:0,_=d?Object.values(d.answers).filter(B=>B==="known").length:0,ae=d?Object.values(d.answers).filter(B=>B==="forgotten").length:0,fe=d?Object.entries(d.answers).filter(([B])=>d.wordTypes[B]==="new").length:0,pe=d?Object.entries(d.answers).filter(([B])=>d.wordTypes[B]==="review").length:0;return P?o.jsx("div",{className:"study-page study-loading",children:o.jsxs("div",{className:"study-loading-content",children:[o.jsx("div",{className:"study-loading-icon",children:"📖"}),o.jsx("p",{children:"正在准备学习内容..."})]})}):oe&&(re||!d)?o.jsx("div",{className:"study-page study-empty",children:o.jsxs("div",{className:"study-empty-content",children:[o.jsx(gt,{size:36,color:"#a394d5",strokeWidth:1.5}),o.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),o.jsx("p",{className:"study-empty-description",children:oe}),o.jsx("button",{onClick:c,className:"study-back-button",children:"返回首页"})]})}):ce?o.jsx("div",{className:"study-page study-completed",children:o.jsxs("div",{className:"study-complete-card",children:[o.jsx("div",{className:"study-complete-icon",children:o.jsx(Xe,{size:34})}),o.jsx("h1",{className:"study-complete-title",children:"自由记忆完成"}),o.jsx("p",{className:"study-complete-description",children:"本次记忆已经结束，继续保持学习习惯。"}),o.jsx("div",{className:"study-stat-grid",children:o.jsxs("div",{className:"study-stat-item",children:[o.jsx("div",{className:"study-stat-number",children:se}),o.jsx("div",{className:"study-stat-label",children:"记忆单词"})]})}),o.jsx("button",{onClick:y,className:"study-home-button",children:"返回首页"})]})}):R?o.jsx("div",{className:"study-page study-completed",children:o.jsxs("div",{className:"study-complete-card",children:[o.jsx("div",{className:"study-complete-icon",children:o.jsx(Xe,{size:34})}),o.jsx("h1",{className:"study-complete-title",children:"今日学习完成"}),o.jsx("p",{className:"study-complete-description",children:"坚持每天学习，让记忆更加牢固。"}),o.jsxs("div",{className:"study-stat-grid",children:[o.jsxs("div",{className:"study-stat-item",children:[o.jsx("div",{className:"study-stat-number",children:E}),o.jsx("div",{className:"study-stat-label",children:"已反馈单词"})]}),o.jsxs("div",{className:"study-stat-item",children:[o.jsx("div",{className:"study-stat-number",children:se}),o.jsx("div",{className:"study-stat-label",children:"本次学习数量"})]}),o.jsxs("div",{className:"study-stat-item",children:[o.jsx("div",{className:"study-stat-number",children:q}),o.jsx("div",{className:"study-stat-label",children:"很熟悉"})]}),o.jsxs("div",{className:"study-stat-item",children:[o.jsx("div",{className:"study-stat-number",children:_+ae}),o.jsx("div",{className:"study-stat-label",children:"需要继续记忆"})]})]}),o.jsxs("div",{className:"study-complete-detail",children:["新单词 ",fe," 个 · 复习单词 ",pe," 个"]}),o.jsx("button",{onClick:y,className:"study-home-button",children:"返回首页"})]})}):Y?o.jsxs("div",{className:"study-page study-layout",children:[o.jsx("header",{className:"study-fixed-header",children:o.jsxs("div",{className:"study-fixed-header-inner",children:[o.jsxs("div",{className:"study-toolbar",children:[o.jsxs("button",{type:"button",onClick:N,className:"study-toolbar-back",disabled:O,children:[o.jsx(Lp,{size:20}),o.jsx("span",{children:"返回"})]}),o.jsxs("div",{className:"study-toolbar-progress",children:[o.jsx("span",{className:"study-toolbar-current",children:Math.min(v+1,se)}),o.jsx("span",{className:"study-toolbar-separator",children:"/"}),o.jsx("span",{className:"study-toolbar-total",children:se})]}),o.jsx("button",{type:"button",onClick:b,disabled:v===0||O,className:"study-toolbar-previous",children:"上一个"})]}),o.jsx("div",{className:"study-progress",children:o.jsx("div",{className:"study-progress-inner",style:{width:`${ne}%`}})})]})}),o.jsx("div",{className:"study-detail-toolbar",children:o.jsx("button",{type:"button",className:"study-detail-button",onClick:()=>f(Y),title:"查看单词详情","aria-label":"查看单词详情",children:o.jsx(Gu,{size:19})})}),o.jsx("main",{className:"study-main study-middle",children:o.jsx("div",{className:"study-content",children:o.jsx("div",{className:"study-flip-container",children:o.jsxs("div",{className:`study-flip-inner ${z?"is-flipped":""}`,children:[o.jsx("div",{className:"study-flip-face study-flip-front",children:o.jsx(nh,{word:Y,isImageMode:je,onPronunciation:me,onFlip:Q})}),o.jsx("div",{className:"study-flip-face study-flip-back",children:o.jsx(rh,{word:Y,isImageMode:je,onPronunciation:me,onFlip:Q})})]})})})}),!z&&o.jsx("footer",{className:"study-fixed-footer",children:o.jsx("div",{className:"study-footer-inner",children:re?o.jsx("button",{type:"button",onClick:we,disabled:O,className:"study-rating-button",style:{width:"100%"},children:"下一个"}):o.jsxs("div",{className:"study-rating-grid",children:[o.jsx("button",{type:"button",onClick:()=>ke("familiar"),disabled:O,className:"study-rating-button",children:"很熟悉"}),o.jsx("button",{type:"button",onClick:()=>ke("known"),disabled:O,className:"study-rating-button",children:"认识"}),o.jsx("button",{type:"button",onClick:()=>ke("forgotten"),disabled:O,className:"study-rating-button",children:"不认识"})]})})}),oe&&o.jsxs("div",{className:"study-error-toast",children:[o.jsx("span",{children:oe}),o.jsx("button",{onClick:()=>U(""),children:"关闭"})]})]}):o.jsx("div",{className:"study-page study-empty",children:o.jsxs("div",{className:"study-empty-content",children:[o.jsx(gt,{size:36,color:"#a394d5",strokeWidth:1.5}),o.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),o.jsx("p",{className:"study-empty-description",children:"请先添加新单词，或等待复习时间到达"}),o.jsx("button",{onClick:c,className:"study-back-button",children:"返回首页"})]})})}const sh=()=>{const l=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(l)&&l>=1&&l<=1e3?l:10};function ih({onBack:l,initialMode:a,onSave:c}){const[f,d]=L.useState([]),[p,h]=L.useState(!0),[g,v]=L.useState((a==null?void 0:a.name)||""),[j,z]=L.useState((a==null?void 0:a.config.source)||"all"),[I,P]=L.useState((a==null?void 0:a.config.categoryIds)||[]),[T,O]=L.useState((a==null?void 0:a.config.order)||"sequential"),[D,R]=L.useState((a==null?void 0:a.config.mode)||"image"),[G,ce]=L.useState((a==null?void 0:a.config.useDailyTarget)??!0),[te]=L.useState(sh),[oe,U]=L.useState((a==null?void 0:a.config.customCount)||20),[re,de]=L.useState((a==null?void 0:a.config.recentFilter)||"20"),[H,W]=L.useState((a==null?void 0:a.config.recentCount)||20),[Y,se]=L.useState((a==null?void 0:a.config.recentStartDate)||""),[ne,Ne]=L.useState((a==null?void 0:a.config.recentEndDate)||"");L.useEffect(()=>{(async()=>{var Q;try{const N=await sr();if(d(N),(Q=a==null?void 0:a.config.categoryIds)!=null&&Q.length){const y=N.map(E=>E.categoryId);P(a.config.categoryIds.filter(E=>y.includes(E)))}}catch(N){console.error("读取分类失败：",N)}finally{h(!1)}})()},[a]);const je=b=>{P(Q=>Q.includes(b)?Q.filter(N=>N!==b):[...Q,b])},me=b=>{de(b),b!=="custom"&&W(Number(b))},ke=g.trim().length>0&&(j!=="categories"||I.length>0)&&oe>=1&&H>=1,we=()=>{if(!ke)return;const b={mode:D,source:j,categoryIds:j==="categories"?I:[],order:T,useDailyTarget:G,customCount:oe,recentFilter:re,recentCount:H,recentStartDate:Y,recentEndDate:ne};c(g.trim(),b)};return o.jsxs("div",{className:"learning-setup",children:[o.jsxs("header",{className:"setup-header",children:[o.jsx("button",{className:"back-button",onClick:l,children:o.jsx(bn,{size:19})}),o.jsxs("div",{children:[o.jsx("h1",{children:a?"编辑记忆模式":"创建记忆模式"}),o.jsx("p",{children:"设置这个模式的学习规则"})]})]}),o.jsxs("section",{className:"setup-section mode-name-section",children:[o.jsxs("div",{className:"section-heading",children:[o.jsx(gt,{size:17}),o.jsx("h2",{children:"记忆模式名称"})]}),o.jsx("input",{className:"mode-name-input",type:"text",maxLength:20,placeholder:"例如：日常背单词、商务英语",value:g,onChange:b=>v(b.target.value)}),o.jsx("p",{className:"mode-name-tip",children:"给这个记忆模式起一个容易辨认的名字。"})]}),o.jsxs("section",{className:"setup-section",children:[o.jsxs("div",{className:"section-heading",children:[o.jsx(gt,{size:17}),o.jsx("h2",{children:"学习范围"})]}),o.jsxs("div",{className:"source-options",children:[o.jsxs("button",{className:`source-option ${j==="all"?"active":""}`,onClick:()=>z("all"),children:[o.jsx("span",{className:"source-icon",children:"📚"}),o.jsx("strong",{children:"全部词库"}),o.jsx("small",{children:"学习所有单词"}),j==="all"&&o.jsx(Xe,{className:"selected-check",size:17})]}),o.jsxs("button",{className:`source-option ${j==="categories"?"active":""}`,onClick:()=>z("categories"),children:[o.jsx("span",{className:"source-icon",children:"🗂️"}),o.jsx("strong",{children:"选择分类"}),o.jsx("small",{children:"自主选择学习内容"}),j==="categories"&&o.jsx(Xe,{className:"selected-check",size:17})]}),o.jsxs("button",{className:`source-option ${j==="recent"?"active":""}`,onClick:()=>z("recent"),children:[o.jsx("span",{className:"source-icon",children:"🆕"}),o.jsx("strong",{children:"最近新增"}),o.jsx("small",{children:"复习新录入的单词"}),j==="recent"&&o.jsx(Xe,{className:"selected-check",size:17})]})]}),j==="categories"&&o.jsxs("div",{className:"category-panel",children:[o.jsxs("div",{className:"panel-title",children:[o.jsx("span",{children:"选择分类"}),o.jsx("small",{children:"可多选"})]}),p?o.jsx("p",{className:"empty-tip",children:"正在读取分类..."}):f.length===0?o.jsx("p",{className:"empty-tip",children:"还没有分类，请先创建分类。"}):o.jsx("div",{className:"category-list",children:f.map(b=>{const Q=I.includes(b.categoryId);return o.jsxs("button",{className:`category-item ${Q?"selected":""}`,onClick:()=>je(b.categoryId),children:[o.jsx("span",{className:"category-emoji",children:"📁"}),o.jsx("span",{className:"category-name",children:b.name}),o.jsx("span",{className:`category-check ${Q?"checked":""}`,children:Q&&o.jsx(Xe,{size:13})})]},b.categoryId)})})]}),j==="recent"&&o.jsxs("div",{className:"category-panel",children:[o.jsx("div",{className:"panel-title",children:o.jsx("span",{children:"新增范围"})}),o.jsxs("div",{className:"filter-label",children:[o.jsx(gl,{size:14}),"按新增数量"]}),o.jsx("div",{className:"choice-row",children:["10","20","50","custom"].map(b=>o.jsx("button",{className:`choice-button ${re===b?"active":""}`,onClick:()=>me(b),children:b==="custom"?"自定义":`最近 ${b} 个`},b))}),re==="custom"&&o.jsxs("div",{className:"custom-count",children:[o.jsx("span",{children:"单词数量"}),o.jsx("input",{type:"number",min:1,max:1e3,value:H,onChange:b=>W(Math.max(1,Math.min(1e3,Number(b.target.value)||1)))})]}),o.jsxs("div",{className:"filter-label date-label",children:[o.jsx(fl,{size:14}),"或按新增日期"]}),o.jsxs("div",{className:"date-fields",children:[o.jsxs("label",{children:[o.jsx("span",{children:"开始日期"}),o.jsx("input",{type:"date",value:Y,onChange:b=>se(b.target.value)})]}),o.jsxs("label",{children:[o.jsx("span",{children:"结束日期"}),o.jsx("input",{type:"date",value:ne,onChange:b=>Ne(b.target.value),min:Y||void 0})]})]}),o.jsx("p",{className:"filter-tip",children:"不设置日期时，按最近新增数量筛选；设置日期时，按日期范围筛选。"})]})]}),o.jsxs("section",{className:"setup-section",children:[o.jsxs("div",{className:"section-heading",children:[o.jsx(or,{size:17}),o.jsx("h2",{children:"记忆方式"})]}),o.jsxs("div",{className:"segmented-options",children:[o.jsxs("button",{className:D==="image"?"active":"",onClick:()=>R("image"),children:[o.jsx(or,{size:16}),"图片记忆"]}),o.jsxs("button",{className:D==="english"?"active":"",onClick:()=>R("english"),children:[o.jsx(Xu,{size:16}),"英文记忆"]})]})]}),o.jsxs("section",{className:"setup-section",children:[o.jsxs("div",{className:"section-heading",children:[o.jsx(xl,{size:17}),o.jsx("h2",{children:"学习顺序"})]}),o.jsxs("div",{className:"segmented-options",children:[o.jsxs("button",{className:T==="sequential"?"active":"",onClick:()=>O("sequential"),children:[o.jsx(Ju,{size:16}),"顺序学习"]}),o.jsxs("button",{className:T==="random"?"active":"",onClick:()=>O("random"),children:[o.jsx(xl,{size:16}),"随机学习"]})]})]}),o.jsxs("section",{className:"setup-section",children:[o.jsxs("div",{className:"section-heading",children:[o.jsx(fl,{size:17}),o.jsx("h2",{children:"学习数量"})]}),o.jsxs("div",{className:"segmented-options",children:[o.jsxs("button",{className:G?"active":"",onClick:()=>ce(!0),children:[o.jsx(fl,{size:16}),"每日目标（",te,"）"]}),o.jsxs("button",{className:G?"":"active",onClick:()=>ce(!1),children:[o.jsx(Xe,{size:16}),"自定义数量"]})]}),!G&&o.jsxs("div",{className:"custom-quantity",children:[o.jsx("button",{onClick:()=>U(b=>Math.max(1,b-5)),disabled:oe<=1,children:"−"}),o.jsx("strong",{children:oe}),o.jsx("button",{onClick:()=>U(b=>Math.min(1e3,b+5)),disabled:oe>=1e3,children:"+"}),o.jsx("span",{children:"个单词"})]})]}),o.jsxs("button",{className:"setup-start-button",onClick:we,disabled:!ke,children:[o.jsx(Xe,{size:18}),a?"保存修改":"创建记忆模式"]}),!g.trim()&&o.jsx("p",{className:"start-tip",children:"请先填写记忆模式名称"}),j==="categories"&&I.length===0&&o.jsx("p",{className:"start-tip",children:"请至少选择一个分类"}),o.jsx("style",{children:`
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
      `})]})}function lh(){const[l,a]=L.useState([]),[c,f]=L.useState(!1),[d,p]=L.useState(null),h=()=>{a(In())};L.useEffect(()=>{h()},[]);const g=()=>{if(l.length>=ht){window.alert(`最多只能创建 ${ht} 个记忆模式`);return}p(null),f(!0)},v=D=>{p(D),f(!0)},j=()=>{p(null),f(!1)},z=(D,R)=>{try{if(d){if(!$m(d.id,{name:D,config:R})){window.alert("保存失败，请重新尝试");return}}else if(!Um(D,R)){window.alert(`最多只能创建 ${ht} 个记忆模式`);return}p(null),f(!1),h()}catch(G){console.error("保存记忆模式失败：",G),window.alert(G instanceof Error?G.message:"保存失败，请重新尝试")}},I=D=>{Hm(D)&&h()},P=D=>{if(l.length>=ht){window.alert("最多只能保存 5 个记忆模式，请先删除一个模式。");return}Vm(D)&&h()},T=D=>{if(l.length<=1){window.alert("至少需要保留一个记忆模式。");return}window.confirm(`确定删除「${D.name}」吗？删除后无法恢复。`)&&(qm(D.id),h())},O=D=>{const R=D.config;return R.source==="all"?"全部词库":R.source==="categories"?`选择分类 · ${R.categoryIds.length} 个`:R.source==="recent"?"最近新增":"未设置"};return c?o.jsx(ih,{onBack:j,initialMode:d,onSave:z}):o.jsxs("div",{className:"memory-management-page",children:[o.jsxs("header",{className:"memory-header",children:[o.jsx("button",{className:"memory-back-button",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"mine"}))},children:o.jsx(bn,{size:19})}),o.jsxs("div",{children:[o.jsx("h1",{children:"记忆管理"}),o.jsx("p",{children:"管理不同场景下的单词记忆方式"})]})]}),o.jsxs("div",{className:"memory-count-card",children:[o.jsx("div",{className:"memory-count-icon",children:o.jsx(hl,{size:22})}),o.jsxs("div",{className:"memory-count-info",children:[o.jsx("strong",{children:"我的记忆模式"}),o.jsx("span",{children:"可以根据不同学习目标创建专属模式"})]}),o.jsxs("div",{className:"memory-count-number",children:[o.jsx("strong",{children:l.length}),o.jsxs("span",{children:[" / ",ht]})]})]}),o.jsxs("div",{className:"memory-list-heading",children:[o.jsx("h2",{children:"已保存的模式"}),o.jsxs("span",{children:[l.length," 个模式"]})]}),o.jsx("div",{className:"memory-mode-list",children:l.map(D=>o.jsxs("section",{className:`memory-mode-card ${D.isDefault?"default-mode":""}`,children:[o.jsxs("div",{className:"memory-mode-top",children:[o.jsxs("div",{className:"memory-mode-title",children:[o.jsx("div",{className:"memory-mode-icon",children:o.jsx(hl,{size:19})}),o.jsxs("div",{children:[o.jsx("h3",{children:D.name}),D.isDefault&&o.jsxs("span",{className:"default-label",children:[o.jsx(Xe,{size:12}),"当前默认模式"]})]})]}),!D.isDefault&&o.jsxs("button",{className:"set-default-button",onClick:()=>I(D.id),children:[o.jsx(Fp,{size:14}),"设为默认"]})]}),o.jsxs("div",{className:"memory-mode-details",children:[o.jsxs("div",{className:"memory-detail-item",children:[o.jsx(gt,{size:14}),o.jsx("span",{children:O(D)})]}),o.jsxs("div",{className:"memory-detail-item",children:[D.config.mode==="image"?o.jsx(or,{size:14}):o.jsx(Xu,{size:14}),o.jsx("span",{children:D.config.mode==="image"?"图片记忆":"英文记忆"})]}),o.jsxs("div",{className:"memory-detail-item",children:[D.config.order==="random"?o.jsx(xl,{size:14}):o.jsx(Ju,{size:14}),o.jsx("span",{children:D.config.order==="random"?"随机学习":"顺序学习"})]}),o.jsxs("div",{className:"memory-detail-item",children:[o.jsx(Xe,{size:14}),o.jsx("span",{children:D.config.useDailyTarget?"跟随每日目标":`自定义 ${D.config.customCount} 个`})]})]}),D.config.source==="recent"&&o.jsx("div",{className:"memory-recent-info",children:D.config.recentStartDate||D.config.recentEndDate?`日期范围：${D.config.recentStartDate||"不限"} 至 ${D.config.recentEndDate||"不限"}`:`最近新增 ${D.config.recentCount} 个单词`}),o.jsxs("div",{className:"memory-mode-actions",children:[o.jsxs("button",{onClick:()=>v(D),children:[o.jsx(Ap,{size:15}),"编辑"]}),o.jsxs("button",{onClick:()=>P(D.id),disabled:l.length>=ht,children:[o.jsx(Tp,{size:15}),"复制"]}),o.jsxs("button",{className:"delete-mode-button",onClick:()=>T(D),disabled:l.length<=1,children:[o.jsx(Zu,{size:15}),"删除"]})]})]},D.id))}),o.jsxs("button",{className:"create-memory-button",onClick:g,disabled:l.length>=ht,children:[o.jsx(Yr,{size:19}),l.length>=ht?"已达到 5 个模式上限":"新建记忆模式"]}),o.jsx("p",{className:"memory-bottom-tip",children:"每个记忆模式都可以独立设置学习范围、记忆方式和学习数量。"}),o.jsx("style",{children:`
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
      `})]})}function ah({word:l,onBack:a}){function c(){if(l.audioUrl){new Audio(l.audioUrl).play().catch(()=>{f()});return}f()}function f(){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const d=new SpeechSynthesisUtterance(l.word);d.lang="en-US",d.rate=.85;const h=window.speechSynthesis.getVoices().find(g=>g.lang==="en-US");h&&(d.voice=h),window.speechSynthesis.speak(d)}return o.jsxs("div",{className:"word-detail-page",children:[o.jsxs("header",{className:"word-detail-header",children:[o.jsxs("button",{type:"button",className:"word-detail-back",onClick:a,children:[o.jsx(bn,{size:20}),o.jsx("span",{children:"返回"})]}),o.jsx("h2",{children:"单词详情"})]}),o.jsxs("main",{className:"word-detail-content",children:[o.jsxs("section",{className:"word-detail-hero",children:[o.jsx("h1",{children:l.word}),o.jsx("p",{className:"word-detail-phonetic",children:l.phonetic||"暂无音标"}),o.jsxs("button",{type:"button",className:"word-detail-audio",onClick:c,children:[o.jsx(Ot,{size:19}),o.jsx("span",{children:"美式发音"})]})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsx("h3",{children:"图片记忆"}),o.jsxs("div",{className:"word-detail-image-placeholder",children:[o.jsx(or,{size:36}),o.jsx("span",{children:"暂无图片"})]})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsx("h3",{children:"单词释义"}),o.jsxs("div",{className:"word-detail-meaning",children:[l.partOfSpeech&&o.jsx("span",{className:"word-detail-pos",children:l.partOfSpeech}),o.jsx("p",{children:l.meaning||"暂无释义"})]})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsxs("h3",{children:[o.jsx(gt,{size:17}),"常用例句"]}),o.jsxs("div",{className:"word-detail-example",children:[o.jsx("p",{children:l.example||"暂无例句"}),l.exampleTranslation&&o.jsx("p",{className:"word-detail-translation",children:l.exampleTranslation})]})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsx("h3",{children:"中文谐音"}),o.jsx("div",{className:"word-detail-info",children:l.pronunciationHint||"还没有录入中文谐音"})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsxs("h3",{children:[o.jsx(Gu,{size:17}),"记忆提示"]}),o.jsx("div",{className:"word-detail-info",children:l.visualHint||"还没有录入记忆提示"})]}),o.jsxs("section",{className:"word-detail-section",children:[o.jsxs("h3",{children:[o.jsx(Wp,{size:17}),"我的备注"]}),o.jsx("div",{className:"word-detail-info",children:l.notes||"还没有添加备注"})]})]})]})}const Uu=["dictionaryName","dictionaryType","word","phonetic","meaning","partOfSpeech","example","exampleTranslation","audioUrl","meanings","synonyms","antonyms","pronunciationHint","visualHint","notes","categories"];function ch(){return{dictionaryName:"",dictionaryType:"",word:"",phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:"",audioUrl:"",meanings:"",synonyms:"",antonyms:"",pronunciationHint:"",visualHint:"",notes:"",categories:""}}function wl(l){return l==null?"":String(l).trim()}function as(l,a){return l.trim()?JSON.parse(l):a}function uh(l){const a=[];let c=[],f="",d=!1;for(let p=0;p<l.length;p++){const h=l[p],g=l[p+1];if(d){h==='"'&&g==='"'?(f+='"',p++):h==='"'?d=!1:f+=h;continue}if(h==='"'){d=!0;continue}if(h===","){c.push(f),f="";continue}if(h===`
`){c.push(f),a.push(c),c=[],f="";continue}if(h==="\r"){g===`
`&&p++,c.push(f),a.push(c),c=[],f="";continue}f+=h}if(d)throw new Error("CSV 文件存在未闭合的双引号");return(f!==""||c.length>0)&&(c.push(f),a.push(c)),a.filter(p=>p.some(h=>h.trim()!==""))}function dh(l){const a=l.replace(/^\uFEFF/,""),c=uh(a);if(c.length<2)throw new Error("CSV 文件没有有效的数据行");const f=c[0].map(p=>wl(p));if(!f.includes("word"))throw new Error("CSV 文件缺少必需字段：word");const d=[];for(let p=1;p<c.length;p++){const h=c[p],g=ch();f.forEach((v,j)=>{if(v in g){const z=v;g[z]=wl(h[j]??"")}}),d.push(g)}return{headers:f,records:d,totalRows:d.length}}async function fh(l){if(!l.name.toLowerCase().endsWith(".csv"))throw new Error("请选择 CSV 文件");const a=await l.text();return dh(a)}function cs(l,a,c,f){if(l.trim())try{JSON.parse(l)}catch{f.push({rowNumber:a,field:c,message:`${c} 不是有效的 JSON 格式`})}}function us(l,a,c,f){if(l.trim())try{const d=JSON.parse(l);Array.isArray(d)||f.push({rowNumber:a,field:c,message:`${c} 必须是 JSON 数组`})}catch{}}function ph(l,a){const c=[];return wl(l.word)||c.push({rowNumber:a,field:"word",message:"单词不能为空"}),l.dictionaryType&&l.dictionaryType!=="personal"&&l.dictionaryType!=="topic"&&c.push({rowNumber:a,field:"dictionaryType",message:"词库类型只能是 personal 或 topic"}),cs(l.meanings,a,"meanings",c),cs(l.synonyms,a,"synonyms",c),cs(l.antonyms,a,"antonyms",c),cs(l.categories,a,"categories",c),us(l.meanings,a,"meanings",c),us(l.synonyms,a,"synonyms",c),us(l.antonyms,a,"antonyms",c),us(l.categories,a,"categories",c),c}function gd(l){return l.flatMap((a,c)=>ph(a,c+2))}function yd(l){return{...l,meanings:as(l.meanings,[]),synonyms:as(l.synonyms,[]),antonyms:as(l.antonyms,[]),categories:as(l.categories,[])}}function $u(l){return l.trim().toLocaleLowerCase()}function cn(l){return l==null?!0:typeof l=="string"?l.trim()==="":Array.isArray(l)?l.length===0:!1}function Vu(l,a){const c={...l};return Object.keys(a).forEach(f=>{cn(l[f])&&!cn(a[f])&&(c[f]=a[f])}),c}function mh(l,a=[]){const c=gd(l),f=new Set(c.map(g=>g.rowNumber)),d=new Set(a.map($u));let p=0,h=0;return l.forEach((g,v)=>{if(f.has(v+2))return;const j=$u(g.word);d.has(j)?h++:(p++,d.add(j))}),{total:l.length,valid:l.length-f.size,invalid:f.size,newWords:p,duplicateWords:h,errors:c}}function hh(l){const a=yd(l);return{word:a.word.trim(),phonetic:a.phonetic,meaning:a.meaning,partOfSpeech:a.partOfSpeech,example:a.example,exampleTranslation:a.exampleTranslation,audioUrl:a.audioUrl||void 0,meanings:a.meanings,synonyms:a.synonyms,antonyms:a.antonyms}}function Hu(l,a){const c={};return cn(l.pronunciationHint)&&!cn(a.pronunciationHint)&&(c.pronunciationHint=a.pronunciationHint),cn(l.visualHint)&&!cn(a.visualHint)&&(c.visualHint=a.visualHint),cn(l.notes)&&!cn(a.notes)&&(c.notes=a.notes),c}async function gh(l,a){const f=yd(a).categories;if(f.length===0)return;const d=await sr(),p=await ps(l),h=new Set(p.map(g=>g.categoryId));for(const g of f){const v=g.name.trim();if(!v)continue;let j=d.find(z=>z.name.trim().toLocaleLowerCase()===v.toLocaleLowerCase());j||(j=await ld({name:v}),d.push(j)),!h.has(j.categoryId)&&(await sd(l,j.categoryId,g.level||"common"),h.add(j.categoryId))}}async function yh(l,a){const c=gd(l),f=new Set(c.map(j=>j.rowNumber));let d;if(a.target.type==="personal"){const j=await an(a.target.dictionaryId);if(!j)throw new Error("目标个人词库不存在");d=j.id}else d=(await nd({name:a.target.name.trim(),description:a.target.description})).id;let p=0,h=0,g=0,v=0;for(let j=0;j<l.length;j++){const z=l[j],I=j+2;if(f.has(I)){g++;continue}try{const P=hh(z);let T=await fs(d,P.word),O;if(T){const D=Vu(T,P),R=Hu(T,z);await Du(T.wordId,{data:D,...R}),O=T.wordId,h++}else{const D=await od({data:P,dictionaryId:d});if(T=await fs(d,P.word),!T)throw new Error("单词写入后无法读取");if(O=T.wordId,D==="added")p++;else{const R=Vu(T,P);await Du(T.wordId,{data:R,...Hu(T,z)}),h++}}a.importCategories&&await gh(O,z)}catch(P){v++,c.push({rowNumber:I,field:"",message:P instanceof Error?P.message:"导入失败"})}}return{dictionaryId:d,total:l.length,added:p,merged:h,skipped:g,failed:v,errors:c}}function qu(l){if(l==null)return"";const a=String(l);return/[",\r\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a}function xh(l){const a=Uu.join(","),c=l.map(f=>Uu.map(d=>{const p=f[d];return qu(d==="meanings"||d==="synonyms"||d==="antonyms"||d==="categories"?typeof p=="string"?p:JSON.stringify(p??[]):p)}).join(","));return[a,...c].join(`\r
`)}function vh(l){const a=xh(l);return new Blob(["\uFEFF",a],{type:"text/csv;charset=utf-8;"})}function wh(l,a){const c=vh(l),f=URL.createObjectURL(c),d=document.createElement("a");d.href=f,d.download=a.toLowerCase().endsWith(".csv")?a:`${a}.csv`,document.body.appendChild(d),d.click(),document.body.removeChild(d),URL.revokeObjectURL(f)}async function jh(l){const a=await ps(l),c=await sr();return a.flatMap(f=>{const d=c.find(p=>p.categoryId===f.categoryId);return d?[{name:d.name,level:f.level}]:[]})}async function kh(l,a,c){const f=l,d=await jh(l.wordId);return{dictionaryName:a,dictionaryType:c,word:f.word,phonetic:f.phonetic,meaning:f.meaning,partOfSpeech:f.partOfSpeech,example:f.example,exampleTranslation:f.exampleTranslation,audioUrl:f.audioUrl||"",meanings:JSON.stringify(f.meanings??[]),synonyms:JSON.stringify(f.synonyms??[]),antonyms:JSON.stringify(f.antonyms??[]),pronunciationHint:l.pronunciationHint??"",visualHint:l.visualHint??"",notes:l.notes??"",categories:JSON.stringify(d)}}function Sh(l){return`${l.trim().replace(/[\\/:*?"<>|]/g,"_")||"words"}_${Date.now()}.csv`}async function ml(l,a){const c=await Qr(),f=new Map(c.map(g=>[g.id,g]));let d=[],p="words";if(l==="dictionary"){if(!a)throw new Error("请指定要导出的词库");const g=await an(a);if(!g)throw new Error("指定的词库不存在");d=await um(a),p=g.name}if(l==="category"){if(!a)throw new Error("请指定要导出的分类");const g=await ad(a);if(!g)throw new Error("指定的分类不存在");const v=await zn(),j=[];for(const z of v)(await ps(z.wordId)).some(P=>P.categoryId===a)&&j.push(z);d=j,p=g.name}l==="all"&&(d=await zn(),p="全部自有词库");const h=[];for(const g of d){const v=f.get(g.dictionaryId);v&&h.push(await kh(g,v.name,v.type))}if(h.length===0)throw new Error("没有可导出的单词");wh(h,Sh(p))}function Nh({onBack:l}){const a=L.useRef(null),[c,f]=L.useState("import"),[d,p]=L.useState(!1),[h,g]=L.useState(""),[v,j]=L.useState(""),[z,I]=L.useState([]),[P,T]=L.useState([]),[O,D]=L.useState("personal"),[R,G]=L.useState("personal"),[ce,te]=L.useState(""),[oe,U]=L.useState(""),[re,de]=L.useState(!0),[H,W]=L.useState(null),[Y,se]=L.useState([]),[ne,Ne]=L.useState(null),[je,me]=L.useState("personal"),[ke,we]=L.useState(""),[b,Q]=L.useState("dictionary");L.useEffect(()=>{N()},[]);async function N(){try{const[_,ae]=await Promise.all([Qr(),sr()]),fe=_.filter(pe=>pe.status==="active");I(fe),T(ae),fe.some(pe=>pe.id===je)||me("personal")}catch(_){console.error(_),j("加载词库和分类失败")}}async function y(_){var fe;const ae=(fe=_.target.files)==null?void 0:fe[0];if(ae){if(j(""),g(""),Ne(null),se([]),W(ae),!ae.name.toLowerCase().endsWith(".csv")){j("请选择 CSV 格式文件");return}p(!0);try{const pe=await fh(ae),B=await mh(pe.records);se(pe.records),Ne(B)}catch(pe){console.error(pe),j(pe instanceof Error?pe.message:"CSV 文件解析失败")}finally{p(!1)}}}async function E(){if(!ne||!H||ne.valid===0){j("请先选择有效的 CSV 文件");return}if(O==="new"&&!ce.trim()){j("请输入新词库名称");return}if(O==="existing"&&!R){j("请选择目标词库");return}p(!0),j(""),g("");try{const _=O==="new"?{type:"topic",name:ce.trim(),description:oe.trim()}:{type:"personal",dictionaryId:O==="personal"?"personal":R};await yh(Y,{target:_,importCategories:re}),g("CSV 导入成功"),W(null),se([]),Ne(null),a.current&&(a.current.value=""),window.dispatchEvent(new Event("qingxue:words-change")),await N()}catch(_){console.error(_),j(_ instanceof Error?_.message:"CSV 导入失败")}finally{p(!1)}}async function q(){p(!0),j(""),g("");try{b==="all"?await ml("all"):b==="category"?await ml("category",ke):await ml("dictionary",je),g("CSV 导出成功")}catch(_){console.error(_),j(_ instanceof Error?_.message:"CSV 导出失败")}finally{p(!1)}}return o.jsxs("div",{className:"page-container",children:[o.jsxs("div",{className:"page-header",children:[o.jsx("button",{type:"button",className:"icon-button",onClick:l,"aria-label":"返回",children:o.jsx(bn,{size:20})}),o.jsxs("div",{children:[o.jsx("h1",{children:"CSV 导入 / 导出"}),o.jsx("p",{children:"管理你的单词数据"})]})]}),o.jsxs("div",{className:"csv-tabs",children:[o.jsxs("button",{type:"button",className:c==="import"?"active":"",onClick:()=>{f("import"),j(""),g("")},children:[o.jsx(ed,{size:17}),"导入"]}),o.jsxs("button",{type:"button",className:c==="export"?"active":"",onClick:()=>{f("export"),j(""),g("")},children:[o.jsx(zu,{size:17}),"导出"]})]}),h&&o.jsxs("div",{className:"csv-message success",children:[o.jsx(yl,{size:18}),h]}),v&&o.jsxs("div",{className:"csv-message error",children:[o.jsx(Pp,{size:18}),v]}),c==="import"&&o.jsxs("section",{className:"csv-section",children:[o.jsx("h2",{children:"导入单词"}),o.jsx("p",{className:"csv-description",children:"选择 CSV 文件，预览数据后确认导入。"}),o.jsxs("button",{type:"button",className:"csv-upload",onClick:()=>{var _;return(_=a.current)==null?void 0:_.click()},disabled:d,children:[d?o.jsx(ds,{size:24,className:"spin"}):o.jsx(Ku,{size:28}),o.jsx("strong",{children:H?H.name:"点击选择 CSV 文件"}),o.jsx("span",{children:"支持轻学单词标准 CSV 格式"})]}),o.jsx("input",{ref:a,type:"file",accept:".csv,text/csv",hidden:!0,onChange:y}),o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"导入目标"}),o.jsxs("div",{className:"csv-radio-list",children:[o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:O==="personal",onChange:()=>D("personal")}),"个人词库"]}),o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:O==="existing",onChange:()=>D("existing")}),"已有主题词库"]}),o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:O==="new",onChange:()=>D("new")}),"新建主题词库"]})]})]}),O==="existing"&&o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"选择主题词库"}),o.jsx("select",{value:R,onChange:_=>G(_.target.value),children:z.filter(_=>_.type==="topic").map(_=>o.jsx("option",{value:_.id,children:_.name},_.id))})]}),O==="new"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"新词库名称"}),o.jsx("input",{value:ce,onChange:_=>te(_.target.value),placeholder:"例如：商务英语",maxLength:50})]}),o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"词库描述（选填）"}),o.jsx("textarea",{value:oe,onChange:_=>U(_.target.value),placeholder:"简单介绍这个词库",rows:3})]})]}),o.jsxs("label",{className:"csv-checkbox",children:[o.jsx("input",{type:"checkbox",checked:re,onChange:_=>de(_.target.checked)}),"同时导入分类及单词分类关联"]}),ne&&o.jsxs("div",{className:"csv-preview",children:[o.jsx("h3",{children:"导入预览"}),o.jsxs("div",{className:"csv-stat-grid",children:[o.jsxs("div",{children:[o.jsx("strong",{children:ne.total}),o.jsx("span",{children:"总记录"})]}),o.jsxs("div",{children:[o.jsx("strong",{children:ne.valid}),o.jsx("span",{children:"有效记录"})]}),o.jsxs("div",{children:[o.jsx("strong",{children:ne.newWords}),o.jsx("span",{children:"新单词"})]}),o.jsxs("div",{children:[o.jsx("strong",{children:ne.duplicateWords}),o.jsx("span",{children:"重复单词"})]})]}),ne.invalid>0&&o.jsxs("div",{className:"csv-errors",children:[o.jsxs("strong",{children:[ne.invalid," 条记录存在问题"]}),ne.errors.map((_,ae)=>o.jsxs("p",{children:["第 ",_.rowNumber," 行",_.field?`（${_.field}）`:"","：",_.message]},`${_.rowNumber}-${ae}`))]}),o.jsx("p",{className:"csv-hint",children:"重复单词将自动合并。已有非空字段会保留， CSV 只补充已有数据中为空的字段。"})]}),o.jsx("button",{type:"button",className:"csv-primary-button",onClick:E,disabled:d||!ne||ne.valid===0||O==="new"&&!ce.trim()||O==="existing"&&!z.some(_=>_.id===R&&_.type==="topic"),children:d?o.jsxs(o.Fragment,{children:[o.jsx(ds,{size:18,className:"spin"}),"正在导入..."]}):"确认导入"})]}),c==="export"&&o.jsxs("section",{className:"csv-section",children:[o.jsx("h2",{children:"导出单词"}),o.jsx("p",{className:"csv-description",children:"将词库数据导出为 CSV 文件，可使用 Excel 打开。"}),o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"导出范围"}),o.jsxs("div",{className:"csv-radio-list",children:[o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:b==="dictionary",onChange:()=>Q("dictionary")}),"整个词库"]}),o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:b==="category",onChange:()=>Q("category")}),"按分类导出"]}),o.jsxs("label",{children:[o.jsx("input",{type:"radio",checked:b==="all",onChange:()=>Q("all")}),"全部自有词库"]})]})]}),b==="dictionary"&&o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"选择词库"}),o.jsx("select",{value:je,onChange:_=>me(_.target.value),children:z.map(_=>o.jsx("option",{value:_.id,children:_.name},_.id))})]}),b==="category"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"csv-field",children:[o.jsx("label",{children:"选择分类"}),o.jsxs("select",{value:ke,onChange:_=>we(_.target.value),children:[o.jsx("option",{value:"",children:"请选择分类"}),P.map(_=>o.jsx("option",{value:_.categoryId,children:_.name},_.categoryId))]})]}),o.jsx("p",{className:"csv-hint",children:"按分类导出时，将导出该分类关联的单词。"})]}),b==="all"&&o.jsx("p",{className:"csv-hint",children:"导出个人词库和所有主题词库，并保留词库名称及类型信息。"}),o.jsx("button",{type:"button",className:"csv-primary-button",onClick:q,disabled:d||b==="category"&&!ke||b==="dictionary"&&!z.some(_=>_.id===je),children:d?o.jsxs(o.Fragment,{children:[o.jsx(ds,{size:18,className:"spin"}),"正在生成..."]}):o.jsxs(o.Fragment,{children:[o.jsx(zu,{size:18}),"导出 CSV 文件"]})})]})]})}const Ch=async(l,a)=>{const c="personal";if(a&&!await ad(a))throw new Error("指定的分类不存在");const f=await od({data:l,dictionaryId:c});let d=f;if(a){const p=await fs(c,l.word);if(!p)throw new Error("单词添加后未能找到对应记录");(await ps(p.wordId)).some(v=>v.categoryId===a)?d=f==="added"?"added":"exists":(await sd(p.wordId,a),d=f==="added"?"added":"linked")}return(d==="added"||d==="linked")&&window.dispatchEvent(new Event("qingxue:words-change")),d};function Eh(){const[l,a]=L.useState("home"),[c,f]=L.useState("formal"),[d,p]=L.useState(null),[h,g]=L.useState("home"),[v,j]=L.useState(null),[z,I]=L.useState("home"),[P,T]=L.useState(null),O=(U,re)=>{p(U),g(re),a("wordDetail")},D=()=>{a(h)},R=U=>{U==="categories"&&j(null),a(U)},G=async()=>{try{const U=await El();f(U.todayCompleted?"free":"formal"),a("learning")}catch(U){console.error("进入学习页面失败：",U),window.alert("暂时无法进入学习，请稍后重试。")}},ce=(U,re)=>{I(U),T(re||null),j(re||null),a("import")},te=()=>{j(null)},oe=()=>{j(P),a(z)};return L.useEffect(()=>{const U=re=>{const de=re.detail;de&&(de==="categories"&&j(null),a(de))};return window.addEventListener("qingxue:navigate",U),()=>{window.removeEventListener("qingxue:navigate",U)}},[]),o.jsxs($p,{activePage:l,onNavigate:R,showMobileNav:l==="home"||l==="library"||l==="mine"||l==="categories"&&!v,children:[l==="home"&&o.jsx(o.Fragment,{children:o.jsx(Bm,{onNavigate:U=>{U==="import"?ce("home"):U==="learning"?G():R(U)}})}),l==="categories"&&(v?o.jsx(Ym,{categoryId:v,onBack:te,onImport:()=>ce("categories",v)}):o.jsx(Qm,{onOpenCategory:U=>{j(U)}})),(l==="learning"||l==="wordDetail"&&h==="learning")&&o.jsx(oh,{mode:c,onBack:()=>R("home"),onViewWord:U=>O(U,"learning")}),l==="mine"&&o.jsx(Xm,{}),l==="devTools"&&o.jsx(th,{}),l==="memoryManagement"&&o.jsx(lh,{}),l==="csv"&&o.jsx(Nh,{onBack:()=>R("mine")}),l==="import"&&o.jsx(Zm,{onBack:oe,onLookup:em,onAddWord:Ch,categoryId:P||void 0}),l==="library"&&o.jsx(eh,{onImport:()=>ce("library")}),l==="wordDetail"&&d&&o.jsx("div",{className:"word-detail-overlay",children:o.jsx(ah,{word:d,onBack:D})})]})}Cp.createRoot(document.getElementById("root")).render(o.jsx(xp.StrictMode,{children:o.jsx(Eh,{})}));
