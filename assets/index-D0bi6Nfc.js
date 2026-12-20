(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))p(f);new MutationObserver(f=>{for(const g of f)if(g.type==="childList")for(const S of g.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&p(S)}).observe(document,{childList:!0,subtree:!0});function a(f){const g={};return f.integrity&&(g.integrity=f.integrity),f.referrerPolicy&&(g.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?g.credentials="include":f.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function p(f){if(f.ep)return;f.ep=!0;const g=a(f);fetch(f.href,g)}})();function gc(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var Hl={exports:{}},Dr={},Bl={exports:{}},de={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zu;function Ef(){if(Zu)return de;Zu=1;var u=Symbol.for("react.element"),c=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),p=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),g=Symbol.for("react.provider"),S=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),C=Symbol.for("react.memo"),w=Symbol.for("react.lazy"),T=Symbol.iterator;function W(y){return y===null||typeof y!="object"?null:(y=T&&y[T]||y["@@iterator"],typeof y=="function"?y:null)}var $={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,V={};function A(y,b,ue){this.props=y,this.context=b,this.refs=V,this.updater=ue||$}A.prototype.isReactComponent={},A.prototype.setState=function(y,b){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,b,"setState")},A.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function ae(){}ae.prototype=A.prototype;function fe(y,b,ue){this.props=y,this.context=b,this.refs=V,this.updater=ue||$}var le=fe.prototype=new ae;le.constructor=fe,G(le,A.prototype),le.isPureReactComponent=!0;var re=Array.isArray,L=Object.prototype.hasOwnProperty,E={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function O(y,b,ue){var K,ie={},se=null,ge=null;if(b!=null)for(K in b.ref!==void 0&&(ge=b.ref),b.key!==void 0&&(se=""+b.key),b)L.call(b,K)&&!M.hasOwnProperty(K)&&(ie[K]=b[K]);var pe=arguments.length-2;if(pe===1)ie.children=ue;else if(1<pe){for(var we=Array(pe),je=0;je<pe;je++)we[je]=arguments[je+2];ie.children=we}if(y&&y.defaultProps)for(K in pe=y.defaultProps,pe)ie[K]===void 0&&(ie[K]=pe[K]);return{$$typeof:u,type:y,key:se,ref:ge,props:ie,_owner:E.current}}function F(y,b){return{$$typeof:u,type:y.type,key:b,ref:y.ref,props:y.props,_owner:y._owner}}function H(y){return typeof y=="object"&&y!==null&&y.$$typeof===u}function ne(y){var b={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(ue){return b[ue]})}var te=/\/+/g;function Te(y,b){return typeof y=="object"&&y!==null&&y.key!=null?ne(""+y.key):b.toString(36)}function De(y,b,ue,K,ie){var se=typeof y;(se==="undefined"||se==="boolean")&&(y=null);var ge=!1;if(y===null)ge=!0;else switch(se){case"string":case"number":ge=!0;break;case"object":switch(y.$$typeof){case u:case c:ge=!0}}if(ge)return ge=y,ie=ie(ge),y=K===""?"."+Te(ge,0):K,re(ie)?(ue="",y!=null&&(ue=y.replace(te,"$&/")+"/"),De(ie,b,ue,"",function(je){return je})):ie!=null&&(H(ie)&&(ie=F(ie,ue+(!ie.key||ge&&ge.key===ie.key?"":(""+ie.key).replace(te,"$&/")+"/")+y)),b.push(ie)),1;if(ge=0,K=K===""?".":K+":",re(y))for(var pe=0;pe<y.length;pe++){se=y[pe];var we=K+Te(se,pe);ge+=De(se,b,ue,we,ie)}else if(we=W(y),typeof we=="function")for(y=we.call(y),pe=0;!(se=y.next()).done;)se=se.value,we=K+Te(se,pe++),ge+=De(se,b,ue,we,ie);else if(se==="object")throw b=String(y),Error("Objects are not valid as a React child (found: "+(b==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return ge}function Ce(y,b,ue){if(y==null)return y;var K=[],ie=0;return De(y,K,"","",function(se){return b.call(ue,se,ie++)}),K}function Me(y){if(y._status===-1){var b=y._result;b=b(),b.then(function(ue){(y._status===0||y._status===-1)&&(y._status=1,y._result=ue)},function(ue){(y._status===0||y._status===-1)&&(y._status=2,y._result=ue)}),y._status===-1&&(y._status=0,y._result=b)}if(y._status===1)return y._result.default;throw y._result}var ve={current:null},z={transition:null},Y={ReactCurrentDispatcher:ve,ReactCurrentBatchConfig:z,ReactCurrentOwner:E};function U(){throw Error("act(...) is not supported in production builds of React.")}return de.Children={map:Ce,forEach:function(y,b,ue){Ce(y,function(){b.apply(this,arguments)},ue)},count:function(y){var b=0;return Ce(y,function(){b++}),b},toArray:function(y){return Ce(y,function(b){return b})||[]},only:function(y){if(!H(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},de.Component=A,de.Fragment=a,de.Profiler=f,de.PureComponent=fe,de.StrictMode=p,de.Suspense=j,de.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,de.act=U,de.cloneElement=function(y,b,ue){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var K=G({},y.props),ie=y.key,se=y.ref,ge=y._owner;if(b!=null){if(b.ref!==void 0&&(se=b.ref,ge=E.current),b.key!==void 0&&(ie=""+b.key),y.type&&y.type.defaultProps)var pe=y.type.defaultProps;for(we in b)L.call(b,we)&&!M.hasOwnProperty(we)&&(K[we]=b[we]===void 0&&pe!==void 0?pe[we]:b[we])}var we=arguments.length-2;if(we===1)K.children=ue;else if(1<we){pe=Array(we);for(var je=0;je<we;je++)pe[je]=arguments[je+2];K.children=pe}return{$$typeof:u,type:y.type,key:ie,ref:se,props:K,_owner:ge}},de.createContext=function(y){return y={$$typeof:S,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:g,_context:y},y.Consumer=y},de.createElement=O,de.createFactory=function(y){var b=O.bind(null,y);return b.type=y,b},de.createRef=function(){return{current:null}},de.forwardRef=function(y){return{$$typeof:N,render:y}},de.isValidElement=H,de.lazy=function(y){return{$$typeof:w,_payload:{_status:-1,_result:y},_init:Me}},de.memo=function(y,b){return{$$typeof:C,type:y,compare:b===void 0?null:b}},de.startTransition=function(y){var b=z.transition;z.transition={};try{y()}finally{z.transition=b}},de.unstable_act=U,de.useCallback=function(y,b){return ve.current.useCallback(y,b)},de.useContext=function(y){return ve.current.useContext(y)},de.useDebugValue=function(){},de.useDeferredValue=function(y){return ve.current.useDeferredValue(y)},de.useEffect=function(y,b){return ve.current.useEffect(y,b)},de.useId=function(){return ve.current.useId()},de.useImperativeHandle=function(y,b,ue){return ve.current.useImperativeHandle(y,b,ue)},de.useInsertionEffect=function(y,b){return ve.current.useInsertionEffect(y,b)},de.useLayoutEffect=function(y,b){return ve.current.useLayoutEffect(y,b)},de.useMemo=function(y,b){return ve.current.useMemo(y,b)},de.useReducer=function(y,b,ue){return ve.current.useReducer(y,b,ue)},de.useRef=function(y){return ve.current.useRef(y)},de.useState=function(y){return ve.current.useState(y)},de.useSyncExternalStore=function(y,b,ue){return ve.current.useSyncExternalStore(y,b,ue)},de.useTransition=function(){return ve.current.useTransition()},de.version="18.3.1",de}var Ju;function ti(){return Ju||(Ju=1,Bl.exports=Ef()),Bl.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ec;function zf(){if(ec)return Dr;ec=1;var u=ti(),c=Symbol.for("react.element"),a=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,f=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function S(N,j,C){var w,T={},W=null,$=null;C!==void 0&&(W=""+C),j.key!==void 0&&(W=""+j.key),j.ref!==void 0&&($=j.ref);for(w in j)p.call(j,w)&&!g.hasOwnProperty(w)&&(T[w]=j[w]);if(N&&N.defaultProps)for(w in j=N.defaultProps,j)T[w]===void 0&&(T[w]=j[w]);return{$$typeof:c,type:N,key:W,ref:$,props:T,_owner:f.current}}return Dr.Fragment=a,Dr.jsx=S,Dr.jsxs=S,Dr}var tc;function bf(){return tc||(tc=1,Hl.exports=zf()),Hl.exports}var s=bf(),I=ti();const _f=gc(I);var Ko={},Kl={exports:{}},nt={},ql={exports:{}},Ql={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nc;function Pf(){return nc||(nc=1,(function(u){function c(z,Y){var U=z.length;z.push(Y);e:for(;0<U;){var y=U-1>>>1,b=z[y];if(0<f(b,Y))z[y]=Y,z[U]=b,U=y;else break e}}function a(z){return z.length===0?null:z[0]}function p(z){if(z.length===0)return null;var Y=z[0],U=z.pop();if(U!==Y){z[0]=U;e:for(var y=0,b=z.length,ue=b>>>1;y<ue;){var K=2*(y+1)-1,ie=z[K],se=K+1,ge=z[se];if(0>f(ie,U))se<b&&0>f(ge,ie)?(z[y]=ge,z[se]=U,y=se):(z[y]=ie,z[K]=U,y=K);else if(se<b&&0>f(ge,U))z[y]=ge,z[se]=U,y=se;else break e}}return Y}function f(z,Y){var U=z.sortIndex-Y.sortIndex;return U!==0?U:z.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var g=performance;u.unstable_now=function(){return g.now()}}else{var S=Date,N=S.now();u.unstable_now=function(){return S.now()-N}}var j=[],C=[],w=1,T=null,W=3,$=!1,G=!1,V=!1,A=typeof setTimeout=="function"?setTimeout:null,ae=typeof clearTimeout=="function"?clearTimeout:null,fe=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function le(z){for(var Y=a(C);Y!==null;){if(Y.callback===null)p(C);else if(Y.startTime<=z)p(C),Y.sortIndex=Y.expirationTime,c(j,Y);else break;Y=a(C)}}function re(z){if(V=!1,le(z),!G)if(a(j)!==null)G=!0,Me(L);else{var Y=a(C);Y!==null&&ve(re,Y.startTime-z)}}function L(z,Y){G=!1,V&&(V=!1,ae(O),O=-1),$=!0;var U=W;try{for(le(Y),T=a(j);T!==null&&(!(T.expirationTime>Y)||z&&!ne());){var y=T.callback;if(typeof y=="function"){T.callback=null,W=T.priorityLevel;var b=y(T.expirationTime<=Y);Y=u.unstable_now(),typeof b=="function"?T.callback=b:T===a(j)&&p(j),le(Y)}else p(j);T=a(j)}if(T!==null)var ue=!0;else{var K=a(C);K!==null&&ve(re,K.startTime-Y),ue=!1}return ue}finally{T=null,W=U,$=!1}}var E=!1,M=null,O=-1,F=5,H=-1;function ne(){return!(u.unstable_now()-H<F)}function te(){if(M!==null){var z=u.unstable_now();H=z;var Y=!0;try{Y=M(!0,z)}finally{Y?Te():(E=!1,M=null)}}else E=!1}var Te;if(typeof fe=="function")Te=function(){fe(te)};else if(typeof MessageChannel<"u"){var De=new MessageChannel,Ce=De.port2;De.port1.onmessage=te,Te=function(){Ce.postMessage(null)}}else Te=function(){A(te,0)};function Me(z){M=z,E||(E=!0,Te())}function ve(z,Y){O=A(function(){z(u.unstable_now())},Y)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(z){z.callback=null},u.unstable_continueExecution=function(){G||$||(G=!0,Me(L))},u.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<z?Math.floor(1e3/z):5},u.unstable_getCurrentPriorityLevel=function(){return W},u.unstable_getFirstCallbackNode=function(){return a(j)},u.unstable_next=function(z){switch(W){case 1:case 2:case 3:var Y=3;break;default:Y=W}var U=W;W=Y;try{return z()}finally{W=U}},u.unstable_pauseExecution=function(){},u.unstable_requestPaint=function(){},u.unstable_runWithPriority=function(z,Y){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var U=W;W=z;try{return Y()}finally{W=U}},u.unstable_scheduleCallback=function(z,Y,U){var y=u.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?y+U:y):U=y,z){case 1:var b=-1;break;case 2:b=250;break;case 5:b=1073741823;break;case 4:b=1e4;break;default:b=5e3}return b=U+b,z={id:w++,callback:Y,priorityLevel:z,startTime:U,expirationTime:b,sortIndex:-1},U>y?(z.sortIndex=U,c(C,z),a(j)===null&&z===a(C)&&(V?(ae(O),O=-1):V=!0,ve(re,U-y))):(z.sortIndex=b,c(j,z),G||$||(G=!0,Me(L))),z},u.unstable_shouldYield=ne,u.unstable_wrapCallback=function(z){var Y=W;return function(){var U=W;W=Y;try{return z.apply(this,arguments)}finally{W=U}}}})(Ql)),Ql}var rc;function Lf(){return rc||(rc=1,ql.exports=Pf()),ql.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oc;function Tf(){if(oc)return nt;oc=1;var u=ti(),c=Lf();function a(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var p=new Set,f={};function g(e,t){S(e,t),S(e+"Capture",t)}function S(e,t){for(f[e]=t,e=0;e<t.length;e++)p.add(t[e])}var N=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),j=Object.prototype.hasOwnProperty,C=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,w={},T={};function W(e){return j.call(T,e)?!0:j.call(w,e)?!1:C.test(e)?T[e]=!0:(w[e]=!0,!1)}function $(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function G(e,t,n,r){if(t===null||typeof t>"u"||$(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function V(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var A={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){A[e]=new V(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];A[t]=new V(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){A[e]=new V(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){A[e]=new V(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){A[e]=new V(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){A[e]=new V(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){A[e]=new V(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){A[e]=new V(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){A[e]=new V(e,5,!1,e.toLowerCase(),null,!1,!1)});var ae=/[\-:]([a-z])/g;function fe(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ae,fe);A[t]=new V(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ae,fe);A[t]=new V(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ae,fe);A[t]=new V(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){A[e]=new V(e,1,!1,e.toLowerCase(),null,!1,!1)}),A.xlinkHref=new V("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){A[e]=new V(e,1,!1,e.toLowerCase(),null,!0,!0)});function le(e,t,n,r){var o=A.hasOwnProperty(t)?A[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(G(t,n,o,r)&&(n=null),r||o===null?W(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var re=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),E=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),F=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),ne=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),Te=Symbol.for("react.suspense"),De=Symbol.for("react.suspense_list"),Ce=Symbol.for("react.memo"),Me=Symbol.for("react.lazy"),ve=Symbol.for("react.offscreen"),z=Symbol.iterator;function Y(e){return e===null||typeof e!="object"?null:(e=z&&e[z]||e["@@iterator"],typeof e=="function"?e:null)}var U=Object.assign,y;function b(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var ue=!1;function K(e,t){if(!e||ue)return"";ue=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(k){var r=k}Reflect.construct(e,[],t)}else{try{t.call()}catch(k){r=k}e.call(t.prototype)}else{try{throw Error()}catch(k){r=k}e()}}catch(k){if(k&&r&&typeof k.stack=="string"){for(var o=k.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,d=l.length-1;1<=i&&0<=d&&o[i]!==l[d];)d--;for(;1<=i&&0<=d;i--,d--)if(o[i]!==l[d]){if(i!==1||d!==1)do if(i--,d--,0>d||o[i]!==l[d]){var m=`
`+o[i].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=i&&0<=d);break}}}finally{ue=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?b(e):""}function ie(e){switch(e.tag){case 5:return b(e.type);case 16:return b("Lazy");case 13:return b("Suspense");case 19:return b("SuspenseList");case 0:case 2:case 15:return e=K(e.type,!1),e;case 11:return e=K(e.type.render,!1),e;case 1:return e=K(e.type,!0),e;default:return""}}function se(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case M:return"Fragment";case E:return"Portal";case F:return"Profiler";case O:return"StrictMode";case Te:return"Suspense";case De:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ne:return(e.displayName||"Context")+".Consumer";case H:return(e._context.displayName||"Context")+".Provider";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ce:return t=e.displayName||null,t!==null?t:se(e.type)||"Memo";case Me:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}function ge(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return se(t);case 8:return t===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function pe(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function we(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function je(e){var t=we(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function qn(e){e._valueTracker||(e._valueTracker=je(e))}function xn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=we(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ir(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Go(e,t){var n=t.checked;return U({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function si(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=pe(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function li(e,t){t=t.checked,t!=null&&le(e,"checked",t,!1)}function Zo(e,t){li(e,t);var n=pe(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Jo(e,t.type,n):t.hasOwnProperty("defaultValue")&&Jo(e,t.type,pe(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ii(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Jo(e,t,n){(t!=="number"||Ir(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Qn=Array.isArray;function vn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+pe(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function es(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(a(91));return U({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ai(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(a(92));if(Qn(n)){if(1<n.length)throw Error(a(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:pe(n)}}function ui(e,t){var n=pe(t.value),r=pe(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ci(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function di(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ts(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?di(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Ar,fi=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Ar=Ar||document.createElement("div"),Ar.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ar.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Xn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_c=["Webkit","ms","Moz","O"];Object.keys(Xn).forEach(function(e){_c.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xn[t]=Xn[e]})});function pi(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Xn.hasOwnProperty(e)&&Xn[e]?(""+t).trim():t+"px"}function mi(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=pi(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Pc=U({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ns(e,t){if(t){if(Pc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(a(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(a(61))}if(t.style!=null&&typeof t.style!="object")throw Error(a(62))}}function rs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var os=null;function ss(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ls=null,wn=null,kn=null;function hi(e){if(e=xr(e)){if(typeof ls!="function")throw Error(a(280));var t=e.stateNode;t&&(t=lo(t),ls(e.stateNode,e.type,t))}}function gi(e){wn?kn?kn.push(e):kn=[e]:wn=e}function yi(){if(wn){var e=wn,t=kn;if(kn=wn=null,hi(e),t)for(e=0;e<t.length;e++)hi(t[e])}}function xi(e,t){return e(t)}function vi(){}var is=!1;function wi(e,t,n){if(is)return e(t,n);is=!0;try{return xi(e,t,n)}finally{is=!1,(wn!==null||kn!==null)&&(vi(),yi())}}function Gn(e,t){var n=e.stateNode;if(n===null)return null;var r=lo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(a(231,t,typeof n));return n}var as=!1;if(N)try{var Zn={};Object.defineProperty(Zn,"passive",{get:function(){as=!0}}),window.addEventListener("test",Zn,Zn),window.removeEventListener("test",Zn,Zn)}catch{as=!1}function Lc(e,t,n,r,o,l,i,d,m){var k=Array.prototype.slice.call(arguments,3);try{t.apply(n,k)}catch(P){this.onError(P)}}var Jn=!1,Or=null,Fr=!1,us=null,Tc={onError:function(e){Jn=!0,Or=e}};function Dc(e,t,n,r,o,l,i,d,m){Jn=!1,Or=null,Lc.apply(Tc,arguments)}function Rc(e,t,n,r,o,l,i,d,m){if(Dc.apply(this,arguments),Jn){if(Jn){var k=Or;Jn=!1,Or=null}else throw Error(a(198));Fr||(Fr=!0,us=k)}}function on(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ki(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ji(e){if(on(e)!==e)throw Error(a(188))}function Mc(e){var t=e.alternate;if(!t){if(t=on(e),t===null)throw Error(a(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return ji(o),e;if(l===r)return ji(o),t;l=l.sibling}throw Error(a(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,d=o.child;d;){if(d===n){i=!0,n=o,r=l;break}if(d===r){i=!0,r=o,n=l;break}d=d.sibling}if(!i){for(d=l.child;d;){if(d===n){i=!0,n=l,r=o;break}if(d===r){i=!0,r=l,n=o;break}d=d.sibling}if(!i)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function Si(e){return e=Mc(e),e!==null?Ni(e):null}function Ni(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ni(e);if(t!==null)return t;e=e.sibling}return null}var Ci=c.unstable_scheduleCallback,Ei=c.unstable_cancelCallback,Ic=c.unstable_shouldYield,Ac=c.unstable_requestPaint,Pe=c.unstable_now,Oc=c.unstable_getCurrentPriorityLevel,cs=c.unstable_ImmediatePriority,zi=c.unstable_UserBlockingPriority,Wr=c.unstable_NormalPriority,Fc=c.unstable_LowPriority,bi=c.unstable_IdlePriority,Ur=null,St=null;function Wc(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Ur,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Vc,Uc=Math.log,$c=Math.LN2;function Vc(e){return e>>>=0,e===0?32:31-(Uc(e)/$c|0)|0}var $r=64,Vr=4194304;function er(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Hr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var d=i&~o;d!==0?r=er(d):(l&=i,l!==0&&(r=er(l)))}else i=n&~o,i!==0?r=er(i):l!==0&&(r=er(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ht(t),o=1<<n,r|=e[n],t&=~o;return r}function Hc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bc(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-ht(l),d=1<<i,m=o[i];m===-1?((d&n)===0||(d&r)!==0)&&(o[i]=Hc(d,t)):m<=t&&(e.expiredLanes|=d),l&=~d}}function ds(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function _i(){var e=$r;return $r<<=1,($r&4194240)===0&&($r=64),e}function fs(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function Kc(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-ht(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function ps(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var xe=0;function Pi(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Li,ms,Ti,Di,Ri,hs=!1,Br=[],Ot=null,Ft=null,Wt=null,nr=new Map,rr=new Map,Ut=[],qc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Mi(e,t){switch(e){case"focusin":case"focusout":Ot=null;break;case"dragenter":case"dragleave":Ft=null;break;case"mouseover":case"mouseout":Wt=null;break;case"pointerover":case"pointerout":nr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rr.delete(t.pointerId)}}function or(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=xr(t),t!==null&&ms(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Qc(e,t,n,r,o){switch(t){case"focusin":return Ot=or(Ot,e,t,n,r,o),!0;case"dragenter":return Ft=or(Ft,e,t,n,r,o),!0;case"mouseover":return Wt=or(Wt,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return nr.set(l,or(nr.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,rr.set(l,or(rr.get(l)||null,e,t,n,r,o)),!0}return!1}function Ii(e){var t=sn(e.target);if(t!==null){var n=on(t);if(n!==null){if(t=n.tag,t===13){if(t=ki(n),t!==null){e.blockedOn=t,Ri(e.priority,function(){Ti(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ys(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);os=r,n.target.dispatchEvent(r),os=null}else return t=xr(n),t!==null&&ms(t),e.blockedOn=n,!1;t.shift()}return!0}function Ai(e,t,n){Kr(e)&&n.delete(t)}function Yc(){hs=!1,Ot!==null&&Kr(Ot)&&(Ot=null),Ft!==null&&Kr(Ft)&&(Ft=null),Wt!==null&&Kr(Wt)&&(Wt=null),nr.forEach(Ai),rr.forEach(Ai)}function sr(e,t){e.blockedOn===t&&(e.blockedOn=null,hs||(hs=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Yc)))}function lr(e){function t(o){return sr(o,e)}if(0<Br.length){sr(Br[0],e);for(var n=1;n<Br.length;n++){var r=Br[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ot!==null&&sr(Ot,e),Ft!==null&&sr(Ft,e),Wt!==null&&sr(Wt,e),nr.forEach(t),rr.forEach(t),n=0;n<Ut.length;n++)r=Ut[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ut.length&&(n=Ut[0],n.blockedOn===null);)Ii(n),n.blockedOn===null&&Ut.shift()}var jn=re.ReactCurrentBatchConfig,qr=!0;function Xc(e,t,n,r){var o=xe,l=jn.transition;jn.transition=null;try{xe=1,gs(e,t,n,r)}finally{xe=o,jn.transition=l}}function Gc(e,t,n,r){var o=xe,l=jn.transition;jn.transition=null;try{xe=4,gs(e,t,n,r)}finally{xe=o,jn.transition=l}}function gs(e,t,n,r){if(qr){var o=ys(e,t,n,r);if(o===null)Rs(e,t,r,Qr,n),Mi(e,r);else if(Qc(o,e,t,n,r))r.stopPropagation();else if(Mi(e,r),t&4&&-1<qc.indexOf(e)){for(;o!==null;){var l=xr(o);if(l!==null&&Li(l),l=ys(e,t,n,r),l===null&&Rs(e,t,r,Qr,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Rs(e,t,r,null,n)}}var Qr=null;function ys(e,t,n,r){if(Qr=null,e=ss(r),e=sn(e),e!==null)if(t=on(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ki(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Qr=e,null}function Oi(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Oc()){case cs:return 1;case zi:return 4;case Wr:case Fc:return 16;case bi:return 536870912;default:return 16}default:return 16}}var $t=null,xs=null,Yr=null;function Fi(){if(Yr)return Yr;var e,t=xs,n=t.length,r,o="value"in $t?$t.value:$t.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return Yr=o.slice(e,1<r?1-r:void 0)}function Xr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Gr(){return!0}function Wi(){return!1}function ot(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(n=e[d],this[d]=n?n(l):l[d]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Gr:Wi,this.isPropagationStopped=Wi,this}return U(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Gr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Gr)},persist:function(){},isPersistent:Gr}),t}var Sn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vs=ot(Sn),ir=U({},Sn,{view:0,detail:0}),Zc=ot(ir),ws,ks,ar,Zr=U({},ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ss,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ar&&(ar&&e.type==="mousemove"?(ws=e.screenX-ar.screenX,ks=e.screenY-ar.screenY):ks=ws=0,ar=e),ws)},movementY:function(e){return"movementY"in e?e.movementY:ks}}),Ui=ot(Zr),Jc=U({},Zr,{dataTransfer:0}),ed=ot(Jc),td=U({},ir,{relatedTarget:0}),js=ot(td),nd=U({},Sn,{animationName:0,elapsedTime:0,pseudoElement:0}),rd=ot(nd),od=U({},Sn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sd=ot(od),ld=U({},Sn,{data:0}),$i=ot(ld),id={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ad={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ud={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ud[e])?!!t[e]:!1}function Ss(){return cd}var dd=U({},ir,{key:function(e){if(e.key){var t=id[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ad[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ss,charCode:function(e){return e.type==="keypress"?Xr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),fd=ot(dd),pd=U({},Zr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vi=ot(pd),md=U({},ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ss}),hd=ot(md),gd=U({},Sn,{propertyName:0,elapsedTime:0,pseudoElement:0}),yd=ot(gd),xd=U({},Zr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),vd=ot(xd),wd=[9,13,27,32],Ns=N&&"CompositionEvent"in window,ur=null;N&&"documentMode"in document&&(ur=document.documentMode);var kd=N&&"TextEvent"in window&&!ur,Hi=N&&(!Ns||ur&&8<ur&&11>=ur),Bi=" ",Ki=!1;function qi(e,t){switch(e){case"keyup":return wd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qi(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nn=!1;function jd(e,t){switch(e){case"compositionend":return Qi(t);case"keypress":return t.which!==32?null:(Ki=!0,Bi);case"textInput":return e=t.data,e===Bi&&Ki?null:e;default:return null}}function Sd(e,t){if(Nn)return e==="compositionend"||!Ns&&qi(e,t)?(e=Fi(),Yr=xs=$t=null,Nn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Hi&&t.locale!=="ko"?null:t.data;default:return null}}var Nd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Nd[e.type]:t==="textarea"}function Xi(e,t,n,r){gi(r),t=ro(t,"onChange"),0<t.length&&(n=new vs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var cr=null,dr=null;function Cd(e){ma(e,0)}function Jr(e){var t=_n(e);if(xn(t))return e}function Ed(e,t){if(e==="change")return t}var Gi=!1;if(N){var Cs;if(N){var Es="oninput"in document;if(!Es){var Zi=document.createElement("div");Zi.setAttribute("oninput","return;"),Es=typeof Zi.oninput=="function"}Cs=Es}else Cs=!1;Gi=Cs&&(!document.documentMode||9<document.documentMode)}function Ji(){cr&&(cr.detachEvent("onpropertychange",ea),dr=cr=null)}function ea(e){if(e.propertyName==="value"&&Jr(dr)){var t=[];Xi(t,dr,e,ss(e)),wi(Cd,t)}}function zd(e,t,n){e==="focusin"?(Ji(),cr=t,dr=n,cr.attachEvent("onpropertychange",ea)):e==="focusout"&&Ji()}function bd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jr(dr)}function _d(e,t){if(e==="click")return Jr(t)}function Pd(e,t){if(e==="input"||e==="change")return Jr(t)}function Ld(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gt=typeof Object.is=="function"?Object.is:Ld;function fr(e,t){if(gt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!j.call(t,o)||!gt(e[o],t[o]))return!1}return!0}function ta(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function na(e,t){var n=ta(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ta(n)}}function ra(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ra(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function oa(){for(var e=window,t=Ir();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ir(e.document)}return t}function zs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Td(e){var t=oa(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&ra(n.ownerDocument.documentElement,n)){if(r!==null&&zs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=na(n,l);var i=na(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Dd=N&&"documentMode"in document&&11>=document.documentMode,Cn=null,bs=null,pr=null,_s=!1;function sa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_s||Cn==null||Cn!==Ir(r)||(r=Cn,"selectionStart"in r&&zs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),pr&&fr(pr,r)||(pr=r,r=ro(bs,"onSelect"),0<r.length&&(t=new vs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Cn)))}function eo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var En={animationend:eo("Animation","AnimationEnd"),animationiteration:eo("Animation","AnimationIteration"),animationstart:eo("Animation","AnimationStart"),transitionend:eo("Transition","TransitionEnd")},Ps={},la={};N&&(la=document.createElement("div").style,"AnimationEvent"in window||(delete En.animationend.animation,delete En.animationiteration.animation,delete En.animationstart.animation),"TransitionEvent"in window||delete En.transitionend.transition);function to(e){if(Ps[e])return Ps[e];if(!En[e])return e;var t=En[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in la)return Ps[e]=t[n];return e}var ia=to("animationend"),aa=to("animationiteration"),ua=to("animationstart"),ca=to("transitionend"),da=new Map,fa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vt(e,t){da.set(e,t),g(t,[e])}for(var Ls=0;Ls<fa.length;Ls++){var Ts=fa[Ls],Rd=Ts.toLowerCase(),Md=Ts[0].toUpperCase()+Ts.slice(1);Vt(Rd,"on"+Md)}Vt(ia,"onAnimationEnd"),Vt(aa,"onAnimationIteration"),Vt(ua,"onAnimationStart"),Vt("dblclick","onDoubleClick"),Vt("focusin","onFocus"),Vt("focusout","onBlur"),Vt(ca,"onTransitionEnd"),S("onMouseEnter",["mouseout","mouseover"]),S("onMouseLeave",["mouseout","mouseover"]),S("onPointerEnter",["pointerout","pointerover"]),S("onPointerLeave",["pointerout","pointerover"]),g("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),g("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),g("onBeforeInput",["compositionend","keypress","textInput","paste"]),g("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),g("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Id=new Set("cancel close invalid load scroll toggle".split(" ").concat(mr));function pa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Rc(r,t,void 0,e),e.currentTarget=null}function ma(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var d=r[i],m=d.instance,k=d.currentTarget;if(d=d.listener,m!==l&&o.isPropagationStopped())break e;pa(o,d,k),l=m}else for(i=0;i<r.length;i++){if(d=r[i],m=d.instance,k=d.currentTarget,d=d.listener,m!==l&&o.isPropagationStopped())break e;pa(o,d,k),l=m}}}if(Fr)throw e=us,Fr=!1,us=null,e}function Se(e,t){var n=t[Ws];n===void 0&&(n=t[Ws]=new Set);var r=e+"__bubble";n.has(r)||(ha(t,e,2,!1),n.add(r))}function Ds(e,t,n){var r=0;t&&(r|=4),ha(n,e,r,t)}var no="_reactListening"+Math.random().toString(36).slice(2);function hr(e){if(!e[no]){e[no]=!0,p.forEach(function(n){n!=="selectionchange"&&(Id.has(n)||Ds(n,!1,e),Ds(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[no]||(t[no]=!0,Ds("selectionchange",!1,t))}}function ha(e,t,n,r){switch(Oi(t)){case 1:var o=Xc;break;case 4:o=Gc;break;default:o=gs}n=o.bind(null,t,n,e),o=void 0,!as||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Rs(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var d=r.stateNode.containerInfo;if(d===o||d.nodeType===8&&d.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var m=i.tag;if((m===3||m===4)&&(m=i.stateNode.containerInfo,m===o||m.nodeType===8&&m.parentNode===o))return;i=i.return}for(;d!==null;){if(i=sn(d),i===null)return;if(m=i.tag,m===5||m===6){r=l=i;continue e}d=d.parentNode}}r=r.return}wi(function(){var k=l,P=ss(n),D=[];e:{var _=da.get(e);if(_!==void 0){var B=vs,Q=e;switch(e){case"keypress":if(Xr(n)===0)break e;case"keydown":case"keyup":B=fd;break;case"focusin":Q="focus",B=js;break;case"focusout":Q="blur",B=js;break;case"beforeblur":case"afterblur":B=js;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":B=Ui;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":B=ed;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":B=hd;break;case ia:case aa:case ua:B=rd;break;case ca:B=yd;break;case"scroll":B=Zc;break;case"wheel":B=vd;break;case"copy":case"cut":case"paste":B=sd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":B=Vi}var X=(t&4)!==0,Le=!X&&e==="scroll",x=X?_!==null?_+"Capture":null:_;X=[];for(var h=k,v;h!==null;){v=h;var R=v.stateNode;if(v.tag===5&&R!==null&&(v=R,x!==null&&(R=Gn(h,x),R!=null&&X.push(gr(h,R,v)))),Le)break;h=h.return}0<X.length&&(_=new B(_,Q,null,n,P),D.push({event:_,listeners:X}))}}if((t&7)===0){e:{if(_=e==="mouseover"||e==="pointerover",B=e==="mouseout"||e==="pointerout",_&&n!==os&&(Q=n.relatedTarget||n.fromElement)&&(sn(Q)||Q[bt]))break e;if((B||_)&&(_=P.window===P?P:(_=P.ownerDocument)?_.defaultView||_.parentWindow:window,B?(Q=n.relatedTarget||n.toElement,B=k,Q=Q?sn(Q):null,Q!==null&&(Le=on(Q),Q!==Le||Q.tag!==5&&Q.tag!==6)&&(Q=null)):(B=null,Q=k),B!==Q)){if(X=Ui,R="onMouseLeave",x="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(X=Vi,R="onPointerLeave",x="onPointerEnter",h="pointer"),Le=B==null?_:_n(B),v=Q==null?_:_n(Q),_=new X(R,h+"leave",B,n,P),_.target=Le,_.relatedTarget=v,R=null,sn(P)===k&&(X=new X(x,h+"enter",Q,n,P),X.target=v,X.relatedTarget=Le,R=X),Le=R,B&&Q)t:{for(X=B,x=Q,h=0,v=X;v;v=zn(v))h++;for(v=0,R=x;R;R=zn(R))v++;for(;0<h-v;)X=zn(X),h--;for(;0<v-h;)x=zn(x),v--;for(;h--;){if(X===x||x!==null&&X===x.alternate)break t;X=zn(X),x=zn(x)}X=null}else X=null;B!==null&&ga(D,_,B,X,!1),Q!==null&&Le!==null&&ga(D,Le,Q,X,!0)}}e:{if(_=k?_n(k):window,B=_.nodeName&&_.nodeName.toLowerCase(),B==="select"||B==="input"&&_.type==="file")var Z=Ed;else if(Yi(_))if(Gi)Z=Pd;else{Z=bd;var J=zd}else(B=_.nodeName)&&B.toLowerCase()==="input"&&(_.type==="checkbox"||_.type==="radio")&&(Z=_d);if(Z&&(Z=Z(e,k))){Xi(D,Z,n,P);break e}J&&J(e,_,k),e==="focusout"&&(J=_._wrapperState)&&J.controlled&&_.type==="number"&&Jo(_,"number",_.value)}switch(J=k?_n(k):window,e){case"focusin":(Yi(J)||J.contentEditable==="true")&&(Cn=J,bs=k,pr=null);break;case"focusout":pr=bs=Cn=null;break;case"mousedown":_s=!0;break;case"contextmenu":case"mouseup":case"dragend":_s=!1,sa(D,n,P);break;case"selectionchange":if(Dd)break;case"keydown":case"keyup":sa(D,n,P)}var ee;if(Ns)e:{switch(e){case"compositionstart":var oe="onCompositionStart";break e;case"compositionend":oe="onCompositionEnd";break e;case"compositionupdate":oe="onCompositionUpdate";break e}oe=void 0}else Nn?qi(e,n)&&(oe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(oe="onCompositionStart");oe&&(Hi&&n.locale!=="ko"&&(Nn||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Nn&&(ee=Fi()):($t=P,xs="value"in $t?$t.value:$t.textContent,Nn=!0)),J=ro(k,oe),0<J.length&&(oe=new $i(oe,e,null,n,P),D.push({event:oe,listeners:J}),ee?oe.data=ee:(ee=Qi(n),ee!==null&&(oe.data=ee)))),(ee=kd?jd(e,n):Sd(e,n))&&(k=ro(k,"onBeforeInput"),0<k.length&&(P=new $i("onBeforeInput","beforeinput",null,n,P),D.push({event:P,listeners:k}),P.data=ee))}ma(D,t)})}function gr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ro(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=Gn(e,n),l!=null&&r.unshift(gr(e,l,o)),l=Gn(e,t),l!=null&&r.push(gr(e,l,o))),e=e.return}return r}function zn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ga(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var d=n,m=d.alternate,k=d.stateNode;if(m!==null&&m===r)break;d.tag===5&&k!==null&&(d=k,o?(m=Gn(n,l),m!=null&&i.unshift(gr(n,m,d))):o||(m=Gn(n,l),m!=null&&i.push(gr(n,m,d)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Ad=/\r\n?/g,Od=/\u0000|\uFFFD/g;function ya(e){return(typeof e=="string"?e:""+e).replace(Ad,`
`).replace(Od,"")}function oo(e,t,n){if(t=ya(t),ya(e)!==t&&n)throw Error(a(425))}function so(){}var Ms=null,Is=null;function As(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Os=typeof setTimeout=="function"?setTimeout:void 0,Fd=typeof clearTimeout=="function"?clearTimeout:void 0,xa=typeof Promise=="function"?Promise:void 0,Wd=typeof queueMicrotask=="function"?queueMicrotask:typeof xa<"u"?function(e){return xa.resolve(null).then(e).catch(Ud)}:Os;function Ud(e){setTimeout(function(){throw e})}function Fs(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),lr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);lr(t)}function Ht(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function va(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var bn=Math.random().toString(36).slice(2),Nt="__reactFiber$"+bn,yr="__reactProps$"+bn,bt="__reactContainer$"+bn,Ws="__reactEvents$"+bn,$d="__reactListeners$"+bn,Vd="__reactHandles$"+bn;function sn(e){var t=e[Nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[bt]||n[Nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=va(e);e!==null;){if(n=e[Nt])return n;e=va(e)}return t}e=n,n=e.parentNode}return null}function xr(e){return e=e[Nt]||e[bt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function _n(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function lo(e){return e[yr]||null}var Us=[],Pn=-1;function Bt(e){return{current:e}}function Ne(e){0>Pn||(e.current=Us[Pn],Us[Pn]=null,Pn--)}function ke(e,t){Pn++,Us[Pn]=e.current,e.current=t}var Kt={},He=Bt(Kt),Ge=Bt(!1),ln=Kt;function Ln(e,t){var n=e.type.contextTypes;if(!n)return Kt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ze(e){return e=e.childContextTypes,e!=null}function io(){Ne(Ge),Ne(He)}function wa(e,t,n){if(He.current!==Kt)throw Error(a(168));ke(He,t),ke(Ge,n)}function ka(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(a(108,ge(e)||"Unknown",o));return U({},n,r)}function ao(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Kt,ln=He.current,ke(He,e),ke(Ge,Ge.current),!0}function ja(e,t,n){var r=e.stateNode;if(!r)throw Error(a(169));n?(e=ka(e,t,ln),r.__reactInternalMemoizedMergedChildContext=e,Ne(Ge),Ne(He),ke(He,e)):Ne(Ge),ke(Ge,n)}var _t=null,uo=!1,$s=!1;function Sa(e){_t===null?_t=[e]:_t.push(e)}function Hd(e){uo=!0,Sa(e)}function qt(){if(!$s&&_t!==null){$s=!0;var e=0,t=xe;try{var n=_t;for(xe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}_t=null,uo=!1}catch(o){throw _t!==null&&(_t=_t.slice(e+1)),Ci(cs,qt),o}finally{xe=t,$s=!1}}return null}var Tn=[],Dn=0,co=null,fo=0,at=[],ut=0,an=null,Pt=1,Lt="";function un(e,t){Tn[Dn++]=fo,Tn[Dn++]=co,co=e,fo=t}function Na(e,t,n){at[ut++]=Pt,at[ut++]=Lt,at[ut++]=an,an=e;var r=Pt;e=Lt;var o=32-ht(r)-1;r&=~(1<<o),n+=1;var l=32-ht(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,Pt=1<<32-ht(t)+o|n<<o|r,Lt=l+e}else Pt=1<<l|n<<o|r,Lt=e}function Vs(e){e.return!==null&&(un(e,1),Na(e,1,0))}function Hs(e){for(;e===co;)co=Tn[--Dn],Tn[Dn]=null,fo=Tn[--Dn],Tn[Dn]=null;for(;e===an;)an=at[--ut],at[ut]=null,Lt=at[--ut],at[ut]=null,Pt=at[--ut],at[ut]=null}var st=null,lt=null,Ee=!1,yt=null;function Ca(e,t){var n=pt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ea(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,st=e,lt=Ht(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,st=e,lt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=an!==null?{id:Pt,overflow:Lt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=pt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,st=e,lt=null,!0):!1;default:return!1}}function Bs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ks(e){if(Ee){var t=lt;if(t){var n=t;if(!Ea(e,t)){if(Bs(e))throw Error(a(418));t=Ht(n.nextSibling);var r=st;t&&Ea(e,t)?Ca(r,n):(e.flags=e.flags&-4097|2,Ee=!1,st=e)}}else{if(Bs(e))throw Error(a(418));e.flags=e.flags&-4097|2,Ee=!1,st=e}}}function za(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;st=e}function po(e){if(e!==st)return!1;if(!Ee)return za(e),Ee=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!As(e.type,e.memoizedProps)),t&&(t=lt)){if(Bs(e))throw ba(),Error(a(418));for(;t;)Ca(e,t),t=Ht(t.nextSibling)}if(za(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){lt=Ht(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}lt=null}}else lt=st?Ht(e.stateNode.nextSibling):null;return!0}function ba(){for(var e=lt;e;)e=Ht(e.nextSibling)}function Rn(){lt=st=null,Ee=!1}function qs(e){yt===null?yt=[e]:yt.push(e)}var Bd=re.ReactCurrentBatchConfig;function vr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(a(309));var r=n.stateNode}if(!r)throw Error(a(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var d=o.refs;i===null?delete d[l]:d[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(a(284));if(!n._owner)throw Error(a(290,e))}return e}function mo(e,t){throw e=Object.prototype.toString.call(t),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function _a(e){var t=e._init;return t(e._payload)}function Pa(e){function t(x,h){if(e){var v=x.deletions;v===null?(x.deletions=[h],x.flags|=16):v.push(h)}}function n(x,h){if(!e)return null;for(;h!==null;)t(x,h),h=h.sibling;return null}function r(x,h){for(x=new Map;h!==null;)h.key!==null?x.set(h.key,h):x.set(h.index,h),h=h.sibling;return x}function o(x,h){return x=tn(x,h),x.index=0,x.sibling=null,x}function l(x,h,v){return x.index=v,e?(v=x.alternate,v!==null?(v=v.index,v<h?(x.flags|=2,h):v):(x.flags|=2,h)):(x.flags|=1048576,h)}function i(x){return e&&x.alternate===null&&(x.flags|=2),x}function d(x,h,v,R){return h===null||h.tag!==6?(h=Ol(v,x.mode,R),h.return=x,h):(h=o(h,v),h.return=x,h)}function m(x,h,v,R){var Z=v.type;return Z===M?P(x,h,v.props.children,R,v.key):h!==null&&(h.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Me&&_a(Z)===h.type)?(R=o(h,v.props),R.ref=vr(x,h,v),R.return=x,R):(R=Oo(v.type,v.key,v.props,null,x.mode,R),R.ref=vr(x,h,v),R.return=x,R)}function k(x,h,v,R){return h===null||h.tag!==4||h.stateNode.containerInfo!==v.containerInfo||h.stateNode.implementation!==v.implementation?(h=Fl(v,x.mode,R),h.return=x,h):(h=o(h,v.children||[]),h.return=x,h)}function P(x,h,v,R,Z){return h===null||h.tag!==7?(h=yn(v,x.mode,R,Z),h.return=x,h):(h=o(h,v),h.return=x,h)}function D(x,h,v){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ol(""+h,x.mode,v),h.return=x,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case L:return v=Oo(h.type,h.key,h.props,null,x.mode,v),v.ref=vr(x,null,h),v.return=x,v;case E:return h=Fl(h,x.mode,v),h.return=x,h;case Me:var R=h._init;return D(x,R(h._payload),v)}if(Qn(h)||Y(h))return h=yn(h,x.mode,v,null),h.return=x,h;mo(x,h)}return null}function _(x,h,v,R){var Z=h!==null?h.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return Z!==null?null:d(x,h,""+v,R);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case L:return v.key===Z?m(x,h,v,R):null;case E:return v.key===Z?k(x,h,v,R):null;case Me:return Z=v._init,_(x,h,Z(v._payload),R)}if(Qn(v)||Y(v))return Z!==null?null:P(x,h,v,R,null);mo(x,v)}return null}function B(x,h,v,R,Z){if(typeof R=="string"&&R!==""||typeof R=="number")return x=x.get(v)||null,d(h,x,""+R,Z);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case L:return x=x.get(R.key===null?v:R.key)||null,m(h,x,R,Z);case E:return x=x.get(R.key===null?v:R.key)||null,k(h,x,R,Z);case Me:var J=R._init;return B(x,h,v,J(R._payload),Z)}if(Qn(R)||Y(R))return x=x.get(v)||null,P(h,x,R,Z,null);mo(h,R)}return null}function Q(x,h,v,R){for(var Z=null,J=null,ee=h,oe=h=0,We=null;ee!==null&&oe<v.length;oe++){ee.index>oe?(We=ee,ee=null):We=ee.sibling;var ye=_(x,ee,v[oe],R);if(ye===null){ee===null&&(ee=We);break}e&&ee&&ye.alternate===null&&t(x,ee),h=l(ye,h,oe),J===null?Z=ye:J.sibling=ye,J=ye,ee=We}if(oe===v.length)return n(x,ee),Ee&&un(x,oe),Z;if(ee===null){for(;oe<v.length;oe++)ee=D(x,v[oe],R),ee!==null&&(h=l(ee,h,oe),J===null?Z=ee:J.sibling=ee,J=ee);return Ee&&un(x,oe),Z}for(ee=r(x,ee);oe<v.length;oe++)We=B(ee,x,oe,v[oe],R),We!==null&&(e&&We.alternate!==null&&ee.delete(We.key===null?oe:We.key),h=l(We,h,oe),J===null?Z=We:J.sibling=We,J=We);return e&&ee.forEach(function(nn){return t(x,nn)}),Ee&&un(x,oe),Z}function X(x,h,v,R){var Z=Y(v);if(typeof Z!="function")throw Error(a(150));if(v=Z.call(v),v==null)throw Error(a(151));for(var J=Z=null,ee=h,oe=h=0,We=null,ye=v.next();ee!==null&&!ye.done;oe++,ye=v.next()){ee.index>oe?(We=ee,ee=null):We=ee.sibling;var nn=_(x,ee,ye.value,R);if(nn===null){ee===null&&(ee=We);break}e&&ee&&nn.alternate===null&&t(x,ee),h=l(nn,h,oe),J===null?Z=nn:J.sibling=nn,J=nn,ee=We}if(ye.done)return n(x,ee),Ee&&un(x,oe),Z;if(ee===null){for(;!ye.done;oe++,ye=v.next())ye=D(x,ye.value,R),ye!==null&&(h=l(ye,h,oe),J===null?Z=ye:J.sibling=ye,J=ye);return Ee&&un(x,oe),Z}for(ee=r(x,ee);!ye.done;oe++,ye=v.next())ye=B(ee,x,oe,ye.value,R),ye!==null&&(e&&ye.alternate!==null&&ee.delete(ye.key===null?oe:ye.key),h=l(ye,h,oe),J===null?Z=ye:J.sibling=ye,J=ye);return e&&ee.forEach(function(Cf){return t(x,Cf)}),Ee&&un(x,oe),Z}function Le(x,h,v,R){if(typeof v=="object"&&v!==null&&v.type===M&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case L:e:{for(var Z=v.key,J=h;J!==null;){if(J.key===Z){if(Z=v.type,Z===M){if(J.tag===7){n(x,J.sibling),h=o(J,v.props.children),h.return=x,x=h;break e}}else if(J.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===Me&&_a(Z)===J.type){n(x,J.sibling),h=o(J,v.props),h.ref=vr(x,J,v),h.return=x,x=h;break e}n(x,J);break}else t(x,J);J=J.sibling}v.type===M?(h=yn(v.props.children,x.mode,R,v.key),h.return=x,x=h):(R=Oo(v.type,v.key,v.props,null,x.mode,R),R.ref=vr(x,h,v),R.return=x,x=R)}return i(x);case E:e:{for(J=v.key;h!==null;){if(h.key===J)if(h.tag===4&&h.stateNode.containerInfo===v.containerInfo&&h.stateNode.implementation===v.implementation){n(x,h.sibling),h=o(h,v.children||[]),h.return=x,x=h;break e}else{n(x,h);break}else t(x,h);h=h.sibling}h=Fl(v,x.mode,R),h.return=x,x=h}return i(x);case Me:return J=v._init,Le(x,h,J(v._payload),R)}if(Qn(v))return Q(x,h,v,R);if(Y(v))return X(x,h,v,R);mo(x,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,h!==null&&h.tag===6?(n(x,h.sibling),h=o(h,v),h.return=x,x=h):(n(x,h),h=Ol(v,x.mode,R),h.return=x,x=h),i(x)):n(x,h)}return Le}var Mn=Pa(!0),La=Pa(!1),ho=Bt(null),go=null,In=null,Qs=null;function Ys(){Qs=In=go=null}function Xs(e){var t=ho.current;Ne(ho),e._currentValue=t}function Gs(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function An(e,t){go=e,Qs=In=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Je=!0),e.firstContext=null)}function ct(e){var t=e._currentValue;if(Qs!==e)if(e={context:e,memoizedValue:t,next:null},In===null){if(go===null)throw Error(a(308));In=e,go.dependencies={lanes:0,firstContext:e}}else In=In.next=e;return t}var cn=null;function Zs(e){cn===null?cn=[e]:cn.push(e)}function Ta(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Zs(t)):(n.next=o.next,o.next=n),t.interleaved=n,Tt(e,r)}function Tt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Qt=!1;function Js(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Da(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Dt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Yt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(he&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Tt(e,n)}return o=r.interleaved,o===null?(t.next=t,Zs(r)):(t.next=o.next,o.next=t),r.interleaved=t,Tt(e,n)}function yo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ps(e,n)}}function Ra(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function xo(e,t,n,r){var o=e.updateQueue;Qt=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,d=o.shared.pending;if(d!==null){o.shared.pending=null;var m=d,k=m.next;m.next=null,i===null?l=k:i.next=k,i=m;var P=e.alternate;P!==null&&(P=P.updateQueue,d=P.lastBaseUpdate,d!==i&&(d===null?P.firstBaseUpdate=k:d.next=k,P.lastBaseUpdate=m))}if(l!==null){var D=o.baseState;i=0,P=k=m=null,d=l;do{var _=d.lane,B=d.eventTime;if((r&_)===_){P!==null&&(P=P.next={eventTime:B,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var Q=e,X=d;switch(_=t,B=n,X.tag){case 1:if(Q=X.payload,typeof Q=="function"){D=Q.call(B,D,_);break e}D=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=X.payload,_=typeof Q=="function"?Q.call(B,D,_):Q,_==null)break e;D=U({},D,_);break e;case 2:Qt=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,_=o.effects,_===null?o.effects=[d]:_.push(d))}else B={eventTime:B,lane:_,tag:d.tag,payload:d.payload,callback:d.callback,next:null},P===null?(k=P=B,m=D):P=P.next=B,i|=_;if(d=d.next,d===null){if(d=o.shared.pending,d===null)break;_=d,d=_.next,_.next=null,o.lastBaseUpdate=_,o.shared.pending=null}}while(!0);if(P===null&&(m=D),o.baseState=m,o.firstBaseUpdate=k,o.lastBaseUpdate=P,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);pn|=i,e.lanes=i,e.memoizedState=D}}function Ma(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(a(191,o));o.call(r)}}}var wr={},Ct=Bt(wr),kr=Bt(wr),jr=Bt(wr);function dn(e){if(e===wr)throw Error(a(174));return e}function el(e,t){switch(ke(jr,t),ke(kr,e),ke(Ct,wr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ts(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ts(t,e)}Ne(Ct),ke(Ct,t)}function On(){Ne(Ct),Ne(kr),Ne(jr)}function Ia(e){dn(jr.current);var t=dn(Ct.current),n=ts(t,e.type);t!==n&&(ke(kr,e),ke(Ct,n))}function tl(e){kr.current===e&&(Ne(Ct),Ne(kr))}var ze=Bt(0);function vo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var nl=[];function rl(){for(var e=0;e<nl.length;e++)nl[e]._workInProgressVersionPrimary=null;nl.length=0}var wo=re.ReactCurrentDispatcher,ol=re.ReactCurrentBatchConfig,fn=0,be=null,Ie=null,Oe=null,ko=!1,Sr=!1,Nr=0,Kd=0;function Be(){throw Error(a(321))}function sl(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!gt(e[n],t[n]))return!1;return!0}function ll(e,t,n,r,o,l){if(fn=l,be=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,wo.current=e===null||e.memoizedState===null?Xd:Gd,e=n(r,o),Sr){l=0;do{if(Sr=!1,Nr=0,25<=l)throw Error(a(301));l+=1,Oe=Ie=null,t.updateQueue=null,wo.current=Zd,e=n(r,o)}while(Sr)}if(wo.current=No,t=Ie!==null&&Ie.next!==null,fn=0,Oe=Ie=be=null,ko=!1,t)throw Error(a(300));return e}function il(){var e=Nr!==0;return Nr=0,e}function Et(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Oe===null?be.memoizedState=Oe=e:Oe=Oe.next=e,Oe}function dt(){if(Ie===null){var e=be.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var t=Oe===null?be.memoizedState:Oe.next;if(t!==null)Oe=t,Ie=e;else{if(e===null)throw Error(a(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},Oe===null?be.memoizedState=Oe=e:Oe=Oe.next=e}return Oe}function Cr(e,t){return typeof t=="function"?t(e):t}function al(e){var t=dt(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=Ie,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var d=i=null,m=null,k=l;do{var P=k.lane;if((fn&P)===P)m!==null&&(m=m.next={lane:0,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),r=k.hasEagerState?k.eagerState:e(r,k.action);else{var D={lane:P,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null};m===null?(d=m=D,i=r):m=m.next=D,be.lanes|=P,pn|=P}k=k.next}while(k!==null&&k!==l);m===null?i=r:m.next=d,gt(r,t.memoizedState)||(Je=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,be.lanes|=l,pn|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ul(e){var t=dt(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);gt(l,t.memoizedState)||(Je=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Aa(){}function Oa(e,t){var n=be,r=dt(),o=t(),l=!gt(r.memoizedState,o);if(l&&(r.memoizedState=o,Je=!0),r=r.queue,cl(Ua.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||Oe!==null&&Oe.memoizedState.tag&1){if(n.flags|=2048,Er(9,Wa.bind(null,n,r,o,t),void 0,null),Fe===null)throw Error(a(349));(fn&30)!==0||Fa(n,t,o)}return o}function Fa(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=be.updateQueue,t===null?(t={lastEffect:null,stores:null},be.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wa(e,t,n,r){t.value=n,t.getSnapshot=r,$a(t)&&Va(e)}function Ua(e,t,n){return n(function(){$a(t)&&Va(e)})}function $a(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gt(e,n)}catch{return!0}}function Va(e){var t=Tt(e,1);t!==null&&kt(t,e,1,-1)}function Ha(e){var t=Et();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:e},t.queue=e,e=e.dispatch=Yd.bind(null,be,e),[t.memoizedState,e]}function Er(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=be.updateQueue,t===null?(t={lastEffect:null,stores:null},be.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Ba(){return dt().memoizedState}function jo(e,t,n,r){var o=Et();be.flags|=e,o.memoizedState=Er(1|t,n,void 0,r===void 0?null:r)}function So(e,t,n,r){var o=dt();r=r===void 0?null:r;var l=void 0;if(Ie!==null){var i=Ie.memoizedState;if(l=i.destroy,r!==null&&sl(r,i.deps)){o.memoizedState=Er(t,n,l,r);return}}be.flags|=e,o.memoizedState=Er(1|t,n,l,r)}function Ka(e,t){return jo(8390656,8,e,t)}function cl(e,t){return So(2048,8,e,t)}function qa(e,t){return So(4,2,e,t)}function Qa(e,t){return So(4,4,e,t)}function Ya(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xa(e,t,n){return n=n!=null?n.concat([e]):null,So(4,4,Ya.bind(null,t,e),n)}function dl(){}function Ga(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&sl(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Za(e,t){var n=dt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&sl(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Ja(e,t,n){return(fn&21)===0?(e.baseState&&(e.baseState=!1,Je=!0),e.memoizedState=n):(gt(n,t)||(n=_i(),be.lanes|=n,pn|=n,e.baseState=!0),t)}function qd(e,t){var n=xe;xe=n!==0&&4>n?n:4,e(!0);var r=ol.transition;ol.transition={};try{e(!1),t()}finally{xe=n,ol.transition=r}}function eu(){return dt().memoizedState}function Qd(e,t,n){var r=Jt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},tu(e))nu(t,n);else if(n=Ta(e,t,n,r),n!==null){var o=Ye();kt(n,e,r,o),ru(n,t,r)}}function Yd(e,t,n){var r=Jt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(tu(e))nu(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,d=l(i,n);if(o.hasEagerState=!0,o.eagerState=d,gt(d,i)){var m=t.interleaved;m===null?(o.next=o,Zs(t)):(o.next=m.next,m.next=o),t.interleaved=o;return}}catch{}finally{}n=Ta(e,t,o,r),n!==null&&(o=Ye(),kt(n,e,r,o),ru(n,t,r))}}function tu(e){var t=e.alternate;return e===be||t!==null&&t===be}function nu(e,t){Sr=ko=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ru(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ps(e,n)}}var No={readContext:ct,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useInsertionEffect:Be,useLayoutEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useMutableSource:Be,useSyncExternalStore:Be,useId:Be,unstable_isNewReconciler:!1},Xd={readContext:ct,useCallback:function(e,t){return Et().memoizedState=[e,t===void 0?null:t],e},useContext:ct,useEffect:Ka,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,jo(4194308,4,Ya.bind(null,t,e),n)},useLayoutEffect:function(e,t){return jo(4194308,4,e,t)},useInsertionEffect:function(e,t){return jo(4,2,e,t)},useMemo:function(e,t){var n=Et();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Et();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Qd.bind(null,be,e),[r.memoizedState,e]},useRef:function(e){var t=Et();return e={current:e},t.memoizedState=e},useState:Ha,useDebugValue:dl,useDeferredValue:function(e){return Et().memoizedState=e},useTransition:function(){var e=Ha(!1),t=e[0];return e=qd.bind(null,e[1]),Et().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=be,o=Et();if(Ee){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),Fe===null)throw Error(a(349));(fn&30)!==0||Fa(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,Ka(Ua.bind(null,r,l,e),[e]),r.flags|=2048,Er(9,Wa.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Et(),t=Fe.identifierPrefix;if(Ee){var n=Lt,r=Pt;n=(r&~(1<<32-ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Nr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Kd++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Gd={readContext:ct,useCallback:Ga,useContext:ct,useEffect:cl,useImperativeHandle:Xa,useInsertionEffect:qa,useLayoutEffect:Qa,useMemo:Za,useReducer:al,useRef:Ba,useState:function(){return al(Cr)},useDebugValue:dl,useDeferredValue:function(e){var t=dt();return Ja(t,Ie.memoizedState,e)},useTransition:function(){var e=al(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Aa,useSyncExternalStore:Oa,useId:eu,unstable_isNewReconciler:!1},Zd={readContext:ct,useCallback:Ga,useContext:ct,useEffect:cl,useImperativeHandle:Xa,useInsertionEffect:qa,useLayoutEffect:Qa,useMemo:Za,useReducer:ul,useRef:Ba,useState:function(){return ul(Cr)},useDebugValue:dl,useDeferredValue:function(e){var t=dt();return Ie===null?t.memoizedState=e:Ja(t,Ie.memoizedState,e)},useTransition:function(){var e=ul(Cr)[0],t=dt().memoizedState;return[e,t]},useMutableSource:Aa,useSyncExternalStore:Oa,useId:eu,unstable_isNewReconciler:!1};function xt(e,t){if(e&&e.defaultProps){t=U({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function fl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:U({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Co={isMounted:function(e){return(e=e._reactInternals)?on(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ye(),o=Jt(e),l=Dt(r,o);l.payload=t,n!=null&&(l.callback=n),t=Yt(e,l,o),t!==null&&(kt(t,e,o,r),yo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ye(),o=Jt(e),l=Dt(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Yt(e,l,o),t!==null&&(kt(t,e,o,r),yo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ye(),r=Jt(e),o=Dt(n,r);o.tag=2,t!=null&&(o.callback=t),t=Yt(e,o,r),t!==null&&(kt(t,e,r,n),yo(t,e,r))}};function ou(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!fr(n,r)||!fr(o,l):!0}function su(e,t,n){var r=!1,o=Kt,l=t.contextType;return typeof l=="object"&&l!==null?l=ct(l):(o=Ze(t)?ln:He.current,r=t.contextTypes,l=(r=r!=null)?Ln(e,o):Kt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Co,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function lu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Co.enqueueReplaceState(t,t.state,null)}function pl(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Js(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=ct(l):(l=Ze(t)?ln:He.current,o.context=Ln(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(fl(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Co.enqueueReplaceState(o,o.state,null),xo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Fn(e,t){try{var n="",r=t;do n+=ie(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function ml(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function hl(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Jd=typeof WeakMap=="function"?WeakMap:Map;function iu(e,t,n){n=Dt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){To||(To=!0,Pl=r),hl(e,t)},n}function au(e,t,n){n=Dt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){hl(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){hl(e,t),typeof r!="function"&&(Gt===null?Gt=new Set([this]):Gt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Jd;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=mf.bind(null,e,t,n),t.then(e,e))}function cu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function du(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Dt(-1,1),t.tag=2,Yt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var ef=re.ReactCurrentOwner,Je=!1;function Qe(e,t,n,r){t.child=e===null?La(t,null,n,r):Mn(t,e.child,n,r)}function fu(e,t,n,r,o){n=n.render;var l=t.ref;return An(t,o),r=ll(e,t,n,r,l,o),n=il(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Rt(e,t,o)):(Ee&&n&&Vs(t),t.flags|=1,Qe(e,t,r,o),t.child)}function pu(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!Al(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,mu(e,t,l,r,o)):(e=Oo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:fr,n(i,r)&&e.ref===t.ref)return Rt(e,t,o)}return t.flags|=1,e=tn(l,r),e.ref=t.ref,e.return=t,t.child=e}function mu(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(fr(l,r)&&e.ref===t.ref)if(Je=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Rt(e,t,o)}return gl(e,t,n,r,o)}function hu(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ke(Un,it),it|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ke(Un,it),it|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,ke(Un,it),it|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,ke(Un,it),it|=r;return Qe(e,t,o,n),t.child}function gu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function gl(e,t,n,r,o){var l=Ze(n)?ln:He.current;return l=Ln(t,l),An(t,o),n=ll(e,t,n,r,l,o),r=il(),e!==null&&!Je?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Rt(e,t,o)):(Ee&&r&&Vs(t),t.flags|=1,Qe(e,t,n,o),t.child)}function yu(e,t,n,r,o){if(Ze(n)){var l=!0;ao(t)}else l=!1;if(An(t,o),t.stateNode===null)zo(e,t),su(t,n,r),pl(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,d=t.memoizedProps;i.props=d;var m=i.context,k=n.contextType;typeof k=="object"&&k!==null?k=ct(k):(k=Ze(n)?ln:He.current,k=Ln(t,k));var P=n.getDerivedStateFromProps,D=typeof P=="function"||typeof i.getSnapshotBeforeUpdate=="function";D||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d!==r||m!==k)&&lu(t,i,r,k),Qt=!1;var _=t.memoizedState;i.state=_,xo(t,r,i,o),m=t.memoizedState,d!==r||_!==m||Ge.current||Qt?(typeof P=="function"&&(fl(t,n,P,r),m=t.memoizedState),(d=Qt||ou(t,n,d,r,_,m,k))?(D||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),i.props=r,i.state=m,i.context=k,r=d):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Da(e,t),d=t.memoizedProps,k=t.type===t.elementType?d:xt(t.type,d),i.props=k,D=t.pendingProps,_=i.context,m=n.contextType,typeof m=="object"&&m!==null?m=ct(m):(m=Ze(n)?ln:He.current,m=Ln(t,m));var B=n.getDerivedStateFromProps;(P=typeof B=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d!==D||_!==m)&&lu(t,i,r,m),Qt=!1,_=t.memoizedState,i.state=_,xo(t,r,i,o);var Q=t.memoizedState;d!==D||_!==Q||Ge.current||Qt?(typeof B=="function"&&(fl(t,n,B,r),Q=t.memoizedState),(k=Qt||ou(t,n,k,r,_,Q,m)||!1)?(P||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,Q,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,Q,m)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||d===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=Q),i.props=r,i.state=Q,i.context=m,r=k):(typeof i.componentDidUpdate!="function"||d===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),r=!1)}return yl(e,t,n,r,l,o)}function yl(e,t,n,r,o,l){gu(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&ja(t,n,!1),Rt(e,t,l);r=t.stateNode,ef.current=t;var d=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Mn(t,e.child,null,l),t.child=Mn(t,null,d,l)):Qe(e,t,d,l),t.memoizedState=r.state,o&&ja(t,n,!0),t.child}function xu(e){var t=e.stateNode;t.pendingContext?wa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&wa(e,t.context,!1),el(e,t.containerInfo)}function vu(e,t,n,r,o){return Rn(),qs(o),t.flags|=256,Qe(e,t,n,r),t.child}var xl={dehydrated:null,treeContext:null,retryLane:0};function vl(e){return{baseLanes:e,cachePool:null,transitions:null}}function wu(e,t,n){var r=t.pendingProps,o=ze.current,l=!1,i=(t.flags&128)!==0,d;if((d=i)||(d=e!==null&&e.memoizedState===null?!1:(o&2)!==0),d?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ke(ze,o&1),e===null)return Ks(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=i):l=Fo(i,r,0,null),e=yn(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=vl(n),t.memoizedState=xl,e):wl(t,i));if(o=e.memoizedState,o!==null&&(d=o.dehydrated,d!==null))return tf(e,t,i,r,d,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,d=o.sibling;var m={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=tn(o,m),r.subtreeFlags=o.subtreeFlags&14680064),d!==null?l=tn(d,l):(l=yn(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?vl(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=xl,r}return l=e.child,e=l.sibling,r=tn(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function wl(e,t){return t=Fo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Eo(e,t,n,r){return r!==null&&qs(r),Mn(t,e.child,null,n),e=wl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tf(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=ml(Error(a(422))),Eo(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=Fo({mode:"visible",children:r.children},o,0,null),l=yn(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&Mn(t,e.child,null,i),t.child.memoizedState=vl(i),t.memoizedState=xl,l);if((t.mode&1)===0)return Eo(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var d=r.dgst;return r=d,l=Error(a(419)),r=ml(l,r,void 0),Eo(e,t,i,r)}if(d=(i&e.childLanes)!==0,Je||d){if(r=Fe,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|i))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,Tt(e,o),kt(r,e,o,-1))}return Il(),r=ml(Error(a(421))),Eo(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=hf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,lt=Ht(o.nextSibling),st=t,Ee=!0,yt=null,e!==null&&(at[ut++]=Pt,at[ut++]=Lt,at[ut++]=an,Pt=e.id,Lt=e.overflow,an=t),t=wl(t,r.children),t.flags|=4096,t)}function ku(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Gs(e.return,t,n)}function kl(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function ju(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(Qe(e,t,r.children,n),r=ze.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ku(e,n,t);else if(e.tag===19)ku(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ke(ze,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&vo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),kl(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&vo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}kl(t,!0,n,null,l);break;case"together":kl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function zo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Rt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),pn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function nf(e,t,n){switch(t.tag){case 3:xu(t),Rn();break;case 5:Ia(t);break;case 1:Ze(t.type)&&ao(t);break;case 4:el(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ke(ho,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ke(ze,ze.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?wu(e,t,n):(ke(ze,ze.current&1),e=Rt(e,t,n),e!==null?e.sibling:null);ke(ze,ze.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return ju(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ke(ze,ze.current),r)break;return null;case 22:case 23:return t.lanes=0,hu(e,t,n)}return Rt(e,t,n)}var Su,jl,Nu,Cu;Su=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},jl=function(){},Nu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,dn(Ct.current);var l=null;switch(n){case"input":o=Go(e,o),r=Go(e,r),l=[];break;case"select":o=U({},o,{value:void 0}),r=U({},r,{value:void 0}),l=[];break;case"textarea":o=es(e,o),r=es(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=so)}ns(n,r);var i;n=null;for(k in o)if(!r.hasOwnProperty(k)&&o.hasOwnProperty(k)&&o[k]!=null)if(k==="style"){var d=o[k];for(i in d)d.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else k!=="dangerouslySetInnerHTML"&&k!=="children"&&k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&k!=="autoFocus"&&(f.hasOwnProperty(k)?l||(l=[]):(l=l||[]).push(k,null));for(k in r){var m=r[k];if(d=o!=null?o[k]:void 0,r.hasOwnProperty(k)&&m!==d&&(m!=null||d!=null))if(k==="style")if(d){for(i in d)!d.hasOwnProperty(i)||m&&m.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in m)m.hasOwnProperty(i)&&d[i]!==m[i]&&(n||(n={}),n[i]=m[i])}else n||(l||(l=[]),l.push(k,n)),n=m;else k==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,d=d?d.__html:void 0,m!=null&&d!==m&&(l=l||[]).push(k,m)):k==="children"?typeof m!="string"&&typeof m!="number"||(l=l||[]).push(k,""+m):k!=="suppressContentEditableWarning"&&k!=="suppressHydrationWarning"&&(f.hasOwnProperty(k)?(m!=null&&k==="onScroll"&&Se("scroll",e),l||d===m||(l=[])):(l=l||[]).push(k,m))}n&&(l=l||[]).push("style",n);var k=l;(t.updateQueue=k)&&(t.flags|=4)}},Cu=function(e,t,n,r){n!==r&&(t.flags|=4)};function zr(e,t){if(!Ee)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ke(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function rf(e,t,n){var r=t.pendingProps;switch(Hs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(t),null;case 1:return Ze(t.type)&&io(),Ke(t),null;case 3:return r=t.stateNode,On(),Ne(Ge),Ne(He),rl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(po(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,yt!==null&&(Dl(yt),yt=null))),jl(e,t),Ke(t),null;case 5:tl(t);var o=dn(jr.current);if(n=t.type,e!==null&&t.stateNode!=null)Nu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(a(166));return Ke(t),null}if(e=dn(Ct.current),po(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Nt]=t,r[yr]=l,e=(t.mode&1)!==0,n){case"dialog":Se("cancel",r),Se("close",r);break;case"iframe":case"object":case"embed":Se("load",r);break;case"video":case"audio":for(o=0;o<mr.length;o++)Se(mr[o],r);break;case"source":Se("error",r);break;case"img":case"image":case"link":Se("error",r),Se("load",r);break;case"details":Se("toggle",r);break;case"input":si(r,l),Se("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Se("invalid",r);break;case"textarea":ai(r,l),Se("invalid",r)}ns(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var d=l[i];i==="children"?typeof d=="string"?r.textContent!==d&&(l.suppressHydrationWarning!==!0&&oo(r.textContent,d,e),o=["children",d]):typeof d=="number"&&r.textContent!==""+d&&(l.suppressHydrationWarning!==!0&&oo(r.textContent,d,e),o=["children",""+d]):f.hasOwnProperty(i)&&d!=null&&i==="onScroll"&&Se("scroll",r)}switch(n){case"input":qn(r),ii(r,l,!0);break;case"textarea":qn(r),ci(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=so)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=di(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Nt]=t,e[yr]=r,Su(e,t,!1,!1),t.stateNode=e;e:{switch(i=rs(n,r),n){case"dialog":Se("cancel",e),Se("close",e),o=r;break;case"iframe":case"object":case"embed":Se("load",e),o=r;break;case"video":case"audio":for(o=0;o<mr.length;o++)Se(mr[o],e);o=r;break;case"source":Se("error",e),o=r;break;case"img":case"image":case"link":Se("error",e),Se("load",e),o=r;break;case"details":Se("toggle",e),o=r;break;case"input":si(e,r),o=Go(e,r),Se("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=U({},r,{value:void 0}),Se("invalid",e);break;case"textarea":ai(e,r),o=es(e,r),Se("invalid",e);break;default:o=r}ns(n,o),d=o;for(l in d)if(d.hasOwnProperty(l)){var m=d[l];l==="style"?mi(e,m):l==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&fi(e,m)):l==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&Yn(e,m):typeof m=="number"&&Yn(e,""+m):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(f.hasOwnProperty(l)?m!=null&&l==="onScroll"&&Se("scroll",e):m!=null&&le(e,l,m,i))}switch(n){case"input":qn(e),ii(e,r,!1);break;case"textarea":qn(e),ci(e);break;case"option":r.value!=null&&e.setAttribute("value",""+pe(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?vn(e,!!r.multiple,l,!1):r.defaultValue!=null&&vn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=so)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ke(t),null;case 6:if(e&&t.stateNode!=null)Cu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(a(166));if(n=dn(jr.current),dn(Ct.current),po(t)){if(r=t.stateNode,n=t.memoizedProps,r[Nt]=t,(l=r.nodeValue!==n)&&(e=st,e!==null))switch(e.tag){case 3:oo(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&oo(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Nt]=t,t.stateNode=r}return Ke(t),null;case 13:if(Ne(ze),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ee&&lt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ba(),Rn(),t.flags|=98560,l=!1;else if(l=po(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(a(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(a(317));l[Nt]=t}else Rn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ke(t),l=!1}else yt!==null&&(Dl(yt),yt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ze.current&1)!==0?Ae===0&&(Ae=3):Il())),t.updateQueue!==null&&(t.flags|=4),Ke(t),null);case 4:return On(),jl(e,t),e===null&&hr(t.stateNode.containerInfo),Ke(t),null;case 10:return Xs(t.type._context),Ke(t),null;case 17:return Ze(t.type)&&io(),Ke(t),null;case 19:if(Ne(ze),l=t.memoizedState,l===null)return Ke(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)zr(l,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=vo(e),i!==null){for(t.flags|=128,zr(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ke(ze,ze.current&1|2),t.child}e=e.sibling}l.tail!==null&&Pe()>$n&&(t.flags|=128,r=!0,zr(l,!1),t.lanes=4194304)}else{if(!r)if(e=vo(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),zr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!Ee)return Ke(t),null}else 2*Pe()-l.renderingStartTime>$n&&n!==1073741824&&(t.flags|=128,r=!0,zr(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Pe(),t.sibling=null,n=ze.current,ke(ze,r?n&1|2:n&1),t):(Ke(t),null);case 22:case 23:return Ml(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(it&1073741824)!==0&&(Ke(t),t.subtreeFlags&6&&(t.flags|=8192)):Ke(t),null;case 24:return null;case 25:return null}throw Error(a(156,t.tag))}function of(e,t){switch(Hs(t),t.tag){case 1:return Ze(t.type)&&io(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return On(),Ne(Ge),Ne(He),rl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return tl(t),null;case 13:if(Ne(ze),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));Rn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ne(ze),null;case 4:return On(),null;case 10:return Xs(t.type._context),null;case 22:case 23:return Ml(),null;case 24:return null;default:return null}}var bo=!1,qe=!1,sf=typeof WeakSet=="function"?WeakSet:Set,q=null;function Wn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){_e(e,t,r)}else n.current=null}function Sl(e,t,n){try{n()}catch(r){_e(e,t,r)}}var Eu=!1;function lf(e,t){if(Ms=qr,e=oa(),zs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,d=-1,m=-1,k=0,P=0,D=e,_=null;t:for(;;){for(var B;D!==n||o!==0&&D.nodeType!==3||(d=i+o),D!==l||r!==0&&D.nodeType!==3||(m=i+r),D.nodeType===3&&(i+=D.nodeValue.length),(B=D.firstChild)!==null;)_=D,D=B;for(;;){if(D===e)break t;if(_===n&&++k===o&&(d=i),_===l&&++P===r&&(m=i),(B=D.nextSibling)!==null)break;D=_,_=D.parentNode}D=B}n=d===-1||m===-1?null:{start:d,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(Is={focusedElem:e,selectionRange:n},qr=!1,q=t;q!==null;)if(t=q,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,q=e;else for(;q!==null;){t=q;try{var Q=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Q!==null){var X=Q.memoizedProps,Le=Q.memoizedState,x=t.stateNode,h=x.getSnapshotBeforeUpdate(t.elementType===t.type?X:xt(t.type,X),Le);x.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(R){_e(t,t.return,R)}if(e=t.sibling,e!==null){e.return=t.return,q=e;break}q=t.return}return Q=Eu,Eu=!1,Q}function br(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&Sl(t,n,l)}o=o.next}while(o!==r)}}function _o(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Nl(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function zu(e){var t=e.alternate;t!==null&&(e.alternate=null,zu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Nt],delete t[yr],delete t[Ws],delete t[$d],delete t[Vd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function bu(e){return e.tag===5||e.tag===3||e.tag===4}function _u(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=so));else if(r!==4&&(e=e.child,e!==null))for(Cl(e,t,n),e=e.sibling;e!==null;)Cl(e,t,n),e=e.sibling}function El(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(El(e,t,n),e=e.sibling;e!==null;)El(e,t,n),e=e.sibling}var Ue=null,vt=!1;function Xt(e,t,n){for(n=n.child;n!==null;)Pu(e,t,n),n=n.sibling}function Pu(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Ur,n)}catch{}switch(n.tag){case 5:qe||Wn(n,t);case 6:var r=Ue,o=vt;Ue=null,Xt(e,t,n),Ue=r,vt=o,Ue!==null&&(vt?(e=Ue,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ue.removeChild(n.stateNode));break;case 18:Ue!==null&&(vt?(e=Ue,n=n.stateNode,e.nodeType===8?Fs(e.parentNode,n):e.nodeType===1&&Fs(e,n),lr(e)):Fs(Ue,n.stateNode));break;case 4:r=Ue,o=vt,Ue=n.stateNode.containerInfo,vt=!0,Xt(e,t,n),Ue=r,vt=o;break;case 0:case 11:case 14:case 15:if(!qe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&((l&2)!==0||(l&4)!==0)&&Sl(n,t,i),o=o.next}while(o!==r)}Xt(e,t,n);break;case 1:if(!qe&&(Wn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(d){_e(n,t,d)}Xt(e,t,n);break;case 21:Xt(e,t,n);break;case 22:n.mode&1?(qe=(r=qe)||n.memoizedState!==null,Xt(e,t,n),qe=r):Xt(e,t,n);break;default:Xt(e,t,n)}}function Lu(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new sf),t.forEach(function(r){var o=gf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function wt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,d=i;e:for(;d!==null;){switch(d.tag){case 5:Ue=d.stateNode,vt=!1;break e;case 3:Ue=d.stateNode.containerInfo,vt=!0;break e;case 4:Ue=d.stateNode.containerInfo,vt=!0;break e}d=d.return}if(Ue===null)throw Error(a(160));Pu(l,i,o),Ue=null,vt=!1;var m=o.alternate;m!==null&&(m.return=null),o.return=null}catch(k){_e(o,t,k)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Tu(t,e),t=t.sibling}function Tu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(wt(t,e),zt(e),r&4){try{br(3,e,e.return),_o(3,e)}catch(X){_e(e,e.return,X)}try{br(5,e,e.return)}catch(X){_e(e,e.return,X)}}break;case 1:wt(t,e),zt(e),r&512&&n!==null&&Wn(n,n.return);break;case 5:if(wt(t,e),zt(e),r&512&&n!==null&&Wn(n,n.return),e.flags&32){var o=e.stateNode;try{Yn(o,"")}catch(X){_e(e,e.return,X)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,d=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{d==="input"&&l.type==="radio"&&l.name!=null&&li(o,l),rs(d,i);var k=rs(d,l);for(i=0;i<m.length;i+=2){var P=m[i],D=m[i+1];P==="style"?mi(o,D):P==="dangerouslySetInnerHTML"?fi(o,D):P==="children"?Yn(o,D):le(o,P,D,k)}switch(d){case"input":Zo(o,l);break;case"textarea":ui(o,l);break;case"select":var _=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var B=l.value;B!=null?vn(o,!!l.multiple,B,!1):_!==!!l.multiple&&(l.defaultValue!=null?vn(o,!!l.multiple,l.defaultValue,!0):vn(o,!!l.multiple,l.multiple?[]:"",!1))}o[yr]=l}catch(X){_e(e,e.return,X)}}break;case 6:if(wt(t,e),zt(e),r&4){if(e.stateNode===null)throw Error(a(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(X){_e(e,e.return,X)}}break;case 3:if(wt(t,e),zt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{lr(t.containerInfo)}catch(X){_e(e,e.return,X)}break;case 4:wt(t,e),zt(e);break;case 13:wt(t,e),zt(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(_l=Pe())),r&4&&Lu(e);break;case 22:if(P=n!==null&&n.memoizedState!==null,e.mode&1?(qe=(k=qe)||P,wt(t,e),qe=k):wt(t,e),zt(e),r&8192){if(k=e.memoizedState!==null,(e.stateNode.isHidden=k)&&!P&&(e.mode&1)!==0)for(q=e,P=e.child;P!==null;){for(D=q=P;q!==null;){switch(_=q,B=_.child,_.tag){case 0:case 11:case 14:case 15:br(4,_,_.return);break;case 1:Wn(_,_.return);var Q=_.stateNode;if(typeof Q.componentWillUnmount=="function"){r=_,n=_.return;try{t=r,Q.props=t.memoizedProps,Q.state=t.memoizedState,Q.componentWillUnmount()}catch(X){_e(r,n,X)}}break;case 5:Wn(_,_.return);break;case 22:if(_.memoizedState!==null){Mu(D);continue}}B!==null?(B.return=_,q=B):Mu(D)}P=P.sibling}e:for(P=null,D=e;;){if(D.tag===5){if(P===null){P=D;try{o=D.stateNode,k?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(d=D.stateNode,m=D.memoizedProps.style,i=m!=null&&m.hasOwnProperty("display")?m.display:null,d.style.display=pi("display",i))}catch(X){_e(e,e.return,X)}}}else if(D.tag===6){if(P===null)try{D.stateNode.nodeValue=k?"":D.memoizedProps}catch(X){_e(e,e.return,X)}}else if((D.tag!==22&&D.tag!==23||D.memoizedState===null||D===e)&&D.child!==null){D.child.return=D,D=D.child;continue}if(D===e)break e;for(;D.sibling===null;){if(D.return===null||D.return===e)break e;P===D&&(P=null),D=D.return}P===D&&(P=null),D.sibling.return=D.return,D=D.sibling}}break;case 19:wt(t,e),zt(e),r&4&&Lu(e);break;case 21:break;default:wt(t,e),zt(e)}}function zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(bu(n)){var r=n;break e}n=n.return}throw Error(a(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Yn(o,""),r.flags&=-33);var l=_u(e);El(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,d=_u(e);Cl(e,d,i);break;default:throw Error(a(161))}}catch(m){_e(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function af(e,t,n){q=e,Du(e)}function Du(e,t,n){for(var r=(e.mode&1)!==0;q!==null;){var o=q,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||bo;if(!i){var d=o.alternate,m=d!==null&&d.memoizedState!==null||qe;d=bo;var k=qe;if(bo=i,(qe=m)&&!k)for(q=o;q!==null;)i=q,m=i.child,i.tag===22&&i.memoizedState!==null?Iu(o):m!==null?(m.return=i,q=m):Iu(o);for(;l!==null;)q=l,Du(l),l=l.sibling;q=o,bo=d,qe=k}Ru(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,q=l):Ru(e)}}function Ru(e){for(;q!==null;){var t=q;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:qe||_o(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!qe)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:xt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Ma(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ma(t,i,n)}break;case 5:var d=t.stateNode;if(n===null&&t.flags&4){n=d;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var k=t.alternate;if(k!==null){var P=k.memoizedState;if(P!==null){var D=P.dehydrated;D!==null&&lr(D)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}qe||t.flags&512&&Nl(t)}catch(_){_e(t,t.return,_)}}if(t===e){q=null;break}if(n=t.sibling,n!==null){n.return=t.return,q=n;break}q=t.return}}function Mu(e){for(;q!==null;){var t=q;if(t===e){q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,q=n;break}q=t.return}}function Iu(e){for(;q!==null;){var t=q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{_o(4,t)}catch(m){_e(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(m){_e(t,o,m)}}var l=t.return;try{Nl(t)}catch(m){_e(t,l,m)}break;case 5:var i=t.return;try{Nl(t)}catch(m){_e(t,i,m)}}}catch(m){_e(t,t.return,m)}if(t===e){q=null;break}var d=t.sibling;if(d!==null){d.return=t.return,q=d;break}q=t.return}}var uf=Math.ceil,Po=re.ReactCurrentDispatcher,zl=re.ReactCurrentOwner,ft=re.ReactCurrentBatchConfig,he=0,Fe=null,Re=null,$e=0,it=0,Un=Bt(0),Ae=0,_r=null,pn=0,Lo=0,bl=0,Pr=null,et=null,_l=0,$n=1/0,Mt=null,To=!1,Pl=null,Gt=null,Do=!1,Zt=null,Ro=0,Lr=0,Ll=null,Mo=-1,Io=0;function Ye(){return(he&6)!==0?Pe():Mo!==-1?Mo:Mo=Pe()}function Jt(e){return(e.mode&1)===0?1:(he&2)!==0&&$e!==0?$e&-$e:Bd.transition!==null?(Io===0&&(Io=_i()),Io):(e=xe,e!==0||(e=window.event,e=e===void 0?16:Oi(e.type)),e)}function kt(e,t,n,r){if(50<Lr)throw Lr=0,Ll=null,Error(a(185));tr(e,n,r),((he&2)===0||e!==Fe)&&(e===Fe&&((he&2)===0&&(Lo|=n),Ae===4&&en(e,$e)),tt(e,r),n===1&&he===0&&(t.mode&1)===0&&($n=Pe()+500,uo&&qt()))}function tt(e,t){var n=e.callbackNode;Bc(e,t);var r=Hr(e,e===Fe?$e:0);if(r===0)n!==null&&Ei(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ei(n),t===1)e.tag===0?Hd(Ou.bind(null,e)):Sa(Ou.bind(null,e)),Wd(function(){(he&6)===0&&qt()}),n=null;else{switch(Pi(r)){case 1:n=cs;break;case 4:n=zi;break;case 16:n=Wr;break;case 536870912:n=bi;break;default:n=Wr}n=Ku(n,Au.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Au(e,t){if(Mo=-1,Io=0,(he&6)!==0)throw Error(a(327));var n=e.callbackNode;if(Vn()&&e.callbackNode!==n)return null;var r=Hr(e,e===Fe?$e:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Ao(e,r);else{t=r;var o=he;he|=2;var l=Wu();(Fe!==e||$e!==t)&&(Mt=null,$n=Pe()+500,hn(e,t));do try{ff();break}catch(d){Fu(e,d)}while(!0);Ys(),Po.current=l,he=o,Re!==null?t=0:(Fe=null,$e=0,t=Ae)}if(t!==0){if(t===2&&(o=ds(e),o!==0&&(r=o,t=Tl(e,o))),t===1)throw n=_r,hn(e,0),en(e,r),tt(e,Pe()),n;if(t===6)en(e,r);else{if(o=e.current.alternate,(r&30)===0&&!cf(o)&&(t=Ao(e,r),t===2&&(l=ds(e),l!==0&&(r=l,t=Tl(e,l))),t===1))throw n=_r,hn(e,0),en(e,r),tt(e,Pe()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(a(345));case 2:gn(e,et,Mt);break;case 3:if(en(e,r),(r&130023424)===r&&(t=_l+500-Pe(),10<t)){if(Hr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Ye(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Os(gn.bind(null,e,et,Mt),t);break}gn(e,et,Mt);break;case 4:if(en(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-ht(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=Pe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*uf(r/1960))-r,10<r){e.timeoutHandle=Os(gn.bind(null,e,et,Mt),r);break}gn(e,et,Mt);break;case 5:gn(e,et,Mt);break;default:throw Error(a(329))}}}return tt(e,Pe()),e.callbackNode===n?Au.bind(null,e):null}function Tl(e,t){var n=Pr;return e.current.memoizedState.isDehydrated&&(hn(e,t).flags|=256),e=Ao(e,t),e!==2&&(t=et,et=n,t!==null&&Dl(t)),e}function Dl(e){et===null?et=e:et.push.apply(et,e)}function cf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!gt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function en(e,t){for(t&=~bl,t&=~Lo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),r=1<<n;e[n]=-1,t&=~r}}function Ou(e){if((he&6)!==0)throw Error(a(327));Vn();var t=Hr(e,0);if((t&1)===0)return tt(e,Pe()),null;var n=Ao(e,t);if(e.tag!==0&&n===2){var r=ds(e);r!==0&&(t=r,n=Tl(e,r))}if(n===1)throw n=_r,hn(e,0),en(e,t),tt(e,Pe()),n;if(n===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,gn(e,et,Mt),tt(e,Pe()),null}function Rl(e,t){var n=he;he|=1;try{return e(t)}finally{he=n,he===0&&($n=Pe()+500,uo&&qt())}}function mn(e){Zt!==null&&Zt.tag===0&&(he&6)===0&&Vn();var t=he;he|=1;var n=ft.transition,r=xe;try{if(ft.transition=null,xe=1,e)return e()}finally{xe=r,ft.transition=n,he=t,(he&6)===0&&qt()}}function Ml(){it=Un.current,Ne(Un)}function hn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Fd(n)),Re!==null)for(n=Re.return;n!==null;){var r=n;switch(Hs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&io();break;case 3:On(),Ne(Ge),Ne(He),rl();break;case 5:tl(r);break;case 4:On();break;case 13:Ne(ze);break;case 19:Ne(ze);break;case 10:Xs(r.type._context);break;case 22:case 23:Ml()}n=n.return}if(Fe=e,Re=e=tn(e.current,null),$e=it=t,Ae=0,_r=null,bl=Lo=pn=0,et=Pr=null,cn!==null){for(t=0;t<cn.length;t++)if(n=cn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}cn=null}return e}function Fu(e,t){do{var n=Re;try{if(Ys(),wo.current=No,ko){for(var r=be.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}ko=!1}if(fn=0,Oe=Ie=be=null,Sr=!1,Nr=0,zl.current=null,n===null||n.return===null){Ae=1,_r=t,Re=null;break}e:{var l=e,i=n.return,d=n,m=t;if(t=$e,d.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var k=m,P=d,D=P.tag;if((P.mode&1)===0&&(D===0||D===11||D===15)){var _=P.alternate;_?(P.updateQueue=_.updateQueue,P.memoizedState=_.memoizedState,P.lanes=_.lanes):(P.updateQueue=null,P.memoizedState=null)}var B=cu(i);if(B!==null){B.flags&=-257,du(B,i,d,l,t),B.mode&1&&uu(l,k,t),t=B,m=k;var Q=t.updateQueue;if(Q===null){var X=new Set;X.add(m),t.updateQueue=X}else Q.add(m);break e}else{if((t&1)===0){uu(l,k,t),Il();break e}m=Error(a(426))}}else if(Ee&&d.mode&1){var Le=cu(i);if(Le!==null){(Le.flags&65536)===0&&(Le.flags|=256),du(Le,i,d,l,t),qs(Fn(m,d));break e}}l=m=Fn(m,d),Ae!==4&&(Ae=2),Pr===null?Pr=[l]:Pr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var x=iu(l,m,t);Ra(l,x);break e;case 1:d=m;var h=l.type,v=l.stateNode;if((l.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Gt===null||!Gt.has(v)))){l.flags|=65536,t&=-t,l.lanes|=t;var R=au(l,d,t);Ra(l,R);break e}}l=l.return}while(l!==null)}$u(n)}catch(Z){t=Z,Re===n&&n!==null&&(Re=n=n.return);continue}break}while(!0)}function Wu(){var e=Po.current;return Po.current=No,e===null?No:e}function Il(){(Ae===0||Ae===3||Ae===2)&&(Ae=4),Fe===null||(pn&268435455)===0&&(Lo&268435455)===0||en(Fe,$e)}function Ao(e,t){var n=he;he|=2;var r=Wu();(Fe!==e||$e!==t)&&(Mt=null,hn(e,t));do try{df();break}catch(o){Fu(e,o)}while(!0);if(Ys(),he=n,Po.current=r,Re!==null)throw Error(a(261));return Fe=null,$e=0,Ae}function df(){for(;Re!==null;)Uu(Re)}function ff(){for(;Re!==null&&!Ic();)Uu(Re)}function Uu(e){var t=Bu(e.alternate,e,it);e.memoizedProps=e.pendingProps,t===null?$u(e):Re=t,zl.current=null}function $u(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=rf(n,t,it),n!==null){Re=n;return}}else{if(n=of(n,t),n!==null){n.flags&=32767,Re=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ae=6,Re=null;return}}if(t=t.sibling,t!==null){Re=t;return}Re=t=e}while(t!==null);Ae===0&&(Ae=5)}function gn(e,t,n){var r=xe,o=ft.transition;try{ft.transition=null,xe=1,pf(e,t,n,r)}finally{ft.transition=o,xe=r}return null}function pf(e,t,n,r){do Vn();while(Zt!==null);if((he&6)!==0)throw Error(a(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Kc(e,l),e===Fe&&(Re=Fe=null,$e=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Do||(Do=!0,Ku(Wr,function(){return Vn(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=ft.transition,ft.transition=null;var i=xe;xe=1;var d=he;he|=4,zl.current=null,lf(e,n),Tu(n,e),Td(Is),qr=!!Ms,Is=Ms=null,e.current=n,af(n),Ac(),he=d,xe=i,ft.transition=l}else e.current=n;if(Do&&(Do=!1,Zt=e,Ro=o),l=e.pendingLanes,l===0&&(Gt=null),Wc(n.stateNode),tt(e,Pe()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(To)throw To=!1,e=Pl,Pl=null,e;return(Ro&1)!==0&&e.tag!==0&&Vn(),l=e.pendingLanes,(l&1)!==0?e===Ll?Lr++:(Lr=0,Ll=e):Lr=0,qt(),null}function Vn(){if(Zt!==null){var e=Pi(Ro),t=ft.transition,n=xe;try{if(ft.transition=null,xe=16>e?16:e,Zt===null)var r=!1;else{if(e=Zt,Zt=null,Ro=0,(he&6)!==0)throw Error(a(331));var o=he;for(he|=4,q=e.current;q!==null;){var l=q,i=l.child;if((q.flags&16)!==0){var d=l.deletions;if(d!==null){for(var m=0;m<d.length;m++){var k=d[m];for(q=k;q!==null;){var P=q;switch(P.tag){case 0:case 11:case 15:br(8,P,l)}var D=P.child;if(D!==null)D.return=P,q=D;else for(;q!==null;){P=q;var _=P.sibling,B=P.return;if(zu(P),P===k){q=null;break}if(_!==null){_.return=B,q=_;break}q=B}}}var Q=l.alternate;if(Q!==null){var X=Q.child;if(X!==null){Q.child=null;do{var Le=X.sibling;X.sibling=null,X=Le}while(X!==null)}}q=l}}if((l.subtreeFlags&2064)!==0&&i!==null)i.return=l,q=i;else e:for(;q!==null;){if(l=q,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:br(9,l,l.return)}var x=l.sibling;if(x!==null){x.return=l.return,q=x;break e}q=l.return}}var h=e.current;for(q=h;q!==null;){i=q;var v=i.child;if((i.subtreeFlags&2064)!==0&&v!==null)v.return=i,q=v;else e:for(i=h;q!==null;){if(d=q,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:_o(9,d)}}catch(Z){_e(d,d.return,Z)}if(d===i){q=null;break e}var R=d.sibling;if(R!==null){R.return=d.return,q=R;break e}q=d.return}}if(he=o,qt(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Ur,e)}catch{}r=!0}return r}finally{xe=n,ft.transition=t}}return!1}function Vu(e,t,n){t=Fn(n,t),t=iu(e,t,1),e=Yt(e,t,1),t=Ye(),e!==null&&(tr(e,1,t),tt(e,t))}function _e(e,t,n){if(e.tag===3)Vu(e,e,n);else for(;t!==null;){if(t.tag===3){Vu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Gt===null||!Gt.has(r))){e=Fn(n,e),e=au(t,e,1),t=Yt(t,e,1),e=Ye(),t!==null&&(tr(t,1,e),tt(t,e));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ye(),e.pingedLanes|=e.suspendedLanes&n,Fe===e&&($e&n)===n&&(Ae===4||Ae===3&&($e&130023424)===$e&&500>Pe()-_l?hn(e,0):bl|=n),tt(e,t)}function Hu(e,t){t===0&&((e.mode&1)===0?t=1:(t=Vr,Vr<<=1,(Vr&130023424)===0&&(Vr=4194304)));var n=Ye();e=Tt(e,t),e!==null&&(tr(e,t,n),tt(e,n))}function hf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Hu(e,n)}function gf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(a(314))}r!==null&&r.delete(t),Hu(e,n)}var Bu;Bu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ge.current)Je=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Je=!1,nf(e,t,n);Je=(e.flags&131072)!==0}else Je=!1,Ee&&(t.flags&1048576)!==0&&Na(t,fo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;zo(e,t),e=t.pendingProps;var o=Ln(t,He.current);An(t,n),o=ll(null,t,r,e,o,n);var l=il();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(l=!0,ao(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Js(t),o.updater=Co,t.stateNode=o,o._reactInternals=t,pl(t,r,e,n),t=yl(null,t,r,!0,l,n)):(t.tag=0,Ee&&l&&Vs(t),Qe(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(zo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=xf(r),e=xt(r,e),o){case 0:t=gl(null,t,r,e,n);break e;case 1:t=yu(null,t,r,e,n);break e;case 11:t=fu(null,t,r,e,n);break e;case 14:t=pu(null,t,r,xt(r.type,e),n);break e}throw Error(a(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:xt(r,o),gl(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:xt(r,o),yu(e,t,r,o,n);case 3:e:{if(xu(t),e===null)throw Error(a(387));r=t.pendingProps,l=t.memoizedState,o=l.element,Da(e,t),xo(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Fn(Error(a(423)),t),t=vu(e,t,r,n,o);break e}else if(r!==o){o=Fn(Error(a(424)),t),t=vu(e,t,r,n,o);break e}else for(lt=Ht(t.stateNode.containerInfo.firstChild),st=t,Ee=!0,yt=null,n=La(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Rn(),r===o){t=Rt(e,t,n);break e}Qe(e,t,r,n)}t=t.child}return t;case 5:return Ia(t),e===null&&Ks(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,As(r,o)?i=null:l!==null&&As(r,l)&&(t.flags|=32),gu(e,t),Qe(e,t,i,n),t.child;case 6:return e===null&&Ks(t),null;case 13:return wu(e,t,n);case 4:return el(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Mn(t,null,r,n):Qe(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:xt(r,o),fu(e,t,r,o,n);case 7:return Qe(e,t,t.pendingProps,n),t.child;case 8:return Qe(e,t,t.pendingProps.children,n),t.child;case 12:return Qe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,ke(ho,r._currentValue),r._currentValue=i,l!==null)if(gt(l.value,i)){if(l.children===o.children&&!Ge.current){t=Rt(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var d=l.dependencies;if(d!==null){i=l.child;for(var m=d.firstContext;m!==null;){if(m.context===r){if(l.tag===1){m=Dt(-1,n&-n),m.tag=2;var k=l.updateQueue;if(k!==null){k=k.shared;var P=k.pending;P===null?m.next=m:(m.next=P.next,P.next=m),k.pending=m}}l.lanes|=n,m=l.alternate,m!==null&&(m.lanes|=n),Gs(l.return,n,t),d.lanes|=n;break}m=m.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(a(341));i.lanes|=n,d=i.alternate,d!==null&&(d.lanes|=n),Gs(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}Qe(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,An(t,n),o=ct(o),r=r(o),t.flags|=1,Qe(e,t,r,n),t.child;case 14:return r=t.type,o=xt(r,t.pendingProps),o=xt(r.type,o),pu(e,t,r,o,n);case 15:return mu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:xt(r,o),zo(e,t),t.tag=1,Ze(r)?(e=!0,ao(t)):e=!1,An(t,n),su(t,r,o),pl(t,r,o,n),yl(null,t,r,!0,e,n);case 19:return ju(e,t,n);case 22:return hu(e,t,n)}throw Error(a(156,t.tag))};function Ku(e,t){return Ci(e,t)}function yf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pt(e,t,n,r){return new yf(e,t,n,r)}function Al(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xf(e){if(typeof e=="function")return Al(e)?1:0;if(e!=null){if(e=e.$$typeof,e===te)return 11;if(e===Ce)return 14}return 2}function tn(e,t){var n=e.alternate;return n===null?(n=pt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Oo(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")Al(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case M:return yn(n.children,o,l,t);case O:i=8,o|=8;break;case F:return e=pt(12,n,t,o|2),e.elementType=F,e.lanes=l,e;case Te:return e=pt(13,n,t,o),e.elementType=Te,e.lanes=l,e;case De:return e=pt(19,n,t,o),e.elementType=De,e.lanes=l,e;case ve:return Fo(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case H:i=10;break e;case ne:i=9;break e;case te:i=11;break e;case Ce:i=14;break e;case Me:i=16,r=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return t=pt(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function yn(e,t,n,r){return e=pt(7,e,r,t),e.lanes=n,e}function Fo(e,t,n,r){return e=pt(22,e,r,t),e.elementType=ve,e.lanes=n,e.stateNode={isHidden:!1},e}function Ol(e,t,n){return e=pt(6,e,null,t),e.lanes=n,e}function Fl(e,t,n){return t=pt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function vf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fs(0),this.expirationTimes=fs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Wl(e,t,n,r,o,l,i,d,m){return e=new vf(e,t,n,d,m),t===1?(t=1,l===!0&&(t|=8)):t=0,l=pt(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Js(l),e}function wf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:E,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function qu(e){if(!e)return Kt;e=e._reactInternals;e:{if(on(e)!==e||e.tag!==1)throw Error(a(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(a(171))}if(e.tag===1){var n=e.type;if(Ze(n))return ka(e,n,t)}return t}function Qu(e,t,n,r,o,l,i,d,m){return e=Wl(n,r,!0,e,o,l,i,d,m),e.context=qu(null),n=e.current,r=Ye(),o=Jt(n),l=Dt(r,o),l.callback=t??null,Yt(n,l,o),e.current.lanes=o,tr(e,o,r),tt(e,r),e}function Wo(e,t,n,r){var o=t.current,l=Ye(),i=Jt(o);return n=qu(n),t.context===null?t.context=n:t.pendingContext=n,t=Dt(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Yt(o,t,i),e!==null&&(kt(e,o,i,l),yo(e,o,i)),i}function Uo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Yu(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ul(e,t){Yu(e,t),(e=e.alternate)&&Yu(e,t)}function kf(){return null}var Xu=typeof reportError=="function"?reportError:function(e){console.error(e)};function $l(e){this._internalRoot=e}$o.prototype.render=$l.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));Wo(e,t,null,null)},$o.prototype.unmount=$l.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;mn(function(){Wo(null,e,null,null)}),t[bt]=null}};function $o(e){this._internalRoot=e}$o.prototype.unstable_scheduleHydration=function(e){if(e){var t=Di();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ut.length&&t!==0&&t<Ut[n].priority;n++);Ut.splice(n,0,e),n===0&&Ii(e)}};function Vl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Vo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Gu(){}function jf(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var k=Uo(i);l.call(k)}}var i=Qu(t,r,e,0,null,!1,!1,"",Gu);return e._reactRootContainer=i,e[bt]=i.current,hr(e.nodeType===8?e.parentNode:e),mn(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var d=r;r=function(){var k=Uo(m);d.call(k)}}var m=Wl(e,0,!1,null,null,!1,!1,"",Gu);return e._reactRootContainer=m,e[bt]=m.current,hr(e.nodeType===8?e.parentNode:e),mn(function(){Wo(t,m,n,r)}),m}function Ho(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var d=o;o=function(){var m=Uo(i);d.call(m)}}Wo(t,i,e,o)}else i=jf(n,t,e,o,r);return Uo(i)}Li=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=er(t.pendingLanes);n!==0&&(ps(t,n|1),tt(t,Pe()),(he&6)===0&&($n=Pe()+500,qt()))}break;case 13:mn(function(){var r=Tt(e,1);if(r!==null){var o=Ye();kt(r,e,1,o)}}),Ul(e,1)}},ms=function(e){if(e.tag===13){var t=Tt(e,134217728);if(t!==null){var n=Ye();kt(t,e,134217728,n)}Ul(e,134217728)}},Ti=function(e){if(e.tag===13){var t=Jt(e),n=Tt(e,t);if(n!==null){var r=Ye();kt(n,e,t,r)}Ul(e,t)}},Di=function(){return xe},Ri=function(e,t){var n=xe;try{return xe=e,t()}finally{xe=n}},ls=function(e,t,n){switch(t){case"input":if(Zo(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=lo(r);if(!o)throw Error(a(90));xn(r),Zo(r,o)}}}break;case"textarea":ui(e,n);break;case"select":t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}},xi=Rl,vi=mn;var Sf={usingClientEntryPoint:!1,Events:[xr,_n,lo,gi,yi,Rl]},Tr={findFiberByHostInstance:sn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Nf={bundleType:Tr.bundleType,version:Tr.version,rendererPackageName:Tr.rendererPackageName,rendererConfig:Tr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:re.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Si(e),e===null?null:e.stateNode},findFiberByHostInstance:Tr.findFiberByHostInstance||kf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bo.isDisabled&&Bo.supportsFiber)try{Ur=Bo.inject(Nf),St=Bo}catch{}}return nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Sf,nt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vl(t))throw Error(a(200));return wf(e,t,null,n)},nt.createRoot=function(e,t){if(!Vl(e))throw Error(a(299));var n=!1,r="",o=Xu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Wl(e,1,!1,null,null,n,!1,r,o),e[bt]=t.current,hr(e.nodeType===8?e.parentNode:e),new $l(t)},nt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=Si(t),e=e===null?null:e.stateNode,e},nt.flushSync=function(e){return mn(e)},nt.hydrate=function(e,t,n){if(!Vo(t))throw Error(a(200));return Ho(null,e,t,!0,n)},nt.hydrateRoot=function(e,t,n){if(!Vl(e))throw Error(a(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Xu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Qu(t,null,e,1,n??null,o,!1,l,i),e[bt]=t.current,hr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new $o(t)},nt.render=function(e,t,n){if(!Vo(t))throw Error(a(200));return Ho(null,e,t,!1,n)},nt.unmountComponentAtNode=function(e){if(!Vo(e))throw Error(a(40));return e._reactRootContainer?(mn(function(){Ho(null,null,e,!1,function(){e._reactRootContainer=null,e[bt]=null})}),!0):!1},nt.unstable_batchedUpdates=Rl,nt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Vo(n))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return Ho(e,t,n,!1,r)},nt.version="18.3.1-next-f1338f8080-20240426",nt}var sc;function Df(){if(sc)return Kl.exports;sc=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(c){console.error(c)}}return u(),Kl.exports=Tf(),Kl.exports}var lc;function Rf(){if(lc)return Ko;lc=1;var u=Df();return Ko.createRoot=u.createRoot,Ko.hydrateRoot=u.hydrateRoot,Ko}var Mf=Rf();const If=gc(Mf);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=u=>u.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),yc=(...u)=>u.filter((c,a,p)=>!!c&&c.trim()!==""&&p.indexOf(c)===a).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Of={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=I.forwardRef(({color:u="currentColor",size:c=24,strokeWidth:a=2,absoluteStrokeWidth:p,className:f="",children:g,iconNode:S,...N},j)=>I.createElement("svg",{ref:j,...Of,width:c,height:c,stroke:u,strokeWidth:p?Number(a)*24/Number(c):a,className:yc("lucide",f),...N},[...S.map(([C,w])=>I.createElement(C,w)),...Array.isArray(g)?g:[g]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=(u,c)=>{const a=I.forwardRef(({className:p,...f},g)=>I.createElement(Ff,{ref:g,iconNode:c,className:yc(`lucide-${Af(u)}`,p),...f}));return a.displayName=`${u}`,a};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mr=me("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ic=me("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=me("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=me("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gl=me("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=me("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=me("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=me("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=me("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qo=me("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac=me("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yl=me("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=me("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=me("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=me("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=me("Folder",[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=me("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=me("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vc=me("Languages",[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=me("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=me("ListOrdered",[["path",{d:"M10 12h11",key:"6m4ad9"}],["path",{d:"M10 18h11",key:"11hvi2"}],["path",{d:"M10 6h11",key:"c7qv1k"}],["path",{d:"M4 10h2",key:"16xx2s"}],["path",{d:"M4 6h1v4",key:"cnovpq"}],["path",{d:"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1",key:"m9a95d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=me("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rr=me("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uc=me("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ni=me("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=me("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jl=me("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yf=me("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=me("StickyNote",[["path",{d:"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z",key:"qazsjp"}],["path",{d:"M15 3v4a2 2 0 0 0 2 2h4",key:"40519r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=me("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=me("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=me("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=me("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sc=me("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),cc=[{id:"home",label:"首页",icon:Kf},{id:"categories",label:"分类",icon:xc},{id:"library",label:"词库",icon:mt},{id:"settings",label:"我的",icon:Qf}];function Jf({activePage:u,onNavigate:c,showMobileNav:a,children:p}){return s.jsxs("div",{className:"app-shell",children:[s.jsxs("aside",{className:"sidebar",children:[s.jsxs("div",{className:"brand-lockup",children:[s.jsx("div",{className:"brand-icon",children:s.jsx(mt,{size:23})}),s.jsxs("div",{children:[s.jsx("div",{className:"brand-name",children:"轻学单词"}),s.jsx("div",{className:"brand-subtitle",children:"QINGXUE WORDS"})]})]}),s.jsx("div",{className:"sidebar-label",children:"学习空间"}),s.jsx("nav",{className:"side-nav","aria-label":"主导航",children:cc.map(({id:f,label:g,icon:S})=>s.jsxs("button",{className:`nav-item ${u===f?"active":""}`,onClick:()=>c(f),children:[s.jsx(S,{size:19,strokeWidth:1.9}),s.jsx("span",{children:g}),u===f&&s.jsx("span",{className:"active-dot"})]},f))}),s.jsxs("div",{className:"sidebar-bottom",children:[s.jsxs("div",{className:"sidebar-note",children:[s.jsx("div",{className:"note-mark",children:"✦"}),s.jsxs("p",{children:["每天一点点，",s.jsx("br",{}),"慢慢记住更多。"]})]}),s.jsx("div",{className:"version-text",children:"轻学单词 · 初版 0.1"})]})]}),s.jsxs("div",{className:"main-column",children:[s.jsx("main",{className:"page-content",children:p}),a&&s.jsx("nav",{className:"mobile-nav","aria-label":"底部导航",children:cc.map(({id:f,label:g,icon:S})=>s.jsxs("button",{className:`mobile-nav-item ${u===f?"active":""}`,onClick:()=>c(f),children:[s.jsx(S,{size:21,strokeWidth:1.9}),s.jsx("span",{children:g})]},f))})]})]})}const ep="qingxue-words",tp=4,ce={words:"words",dailyRecords:"dailyRecords",reviewRecords:"reviewRecords",categories:"categories",learningSessions:"learningSessions",learningHistory:"learningHistory"};function Ve(){return new Promise((u,c)=>{if(!("indexedDB"in window)){c(new Error("当前浏览器不支持本地数据库"));return}const a=indexedDB.open(ep,tp);a.onupgradeneeded=()=>{const p=a.result,f=a.transaction;let g;p.objectStoreNames.contains(ce.words)?g=f.objectStore(ce.words):(g=p.createObjectStore(ce.words,{keyPath:"wordKey"}),g.createIndex("word","word",{unique:!1}),g.createIndex("createdAt","createdAt",{unique:!1}));const S=g.openCursor();if(S.onsuccess=()=>{const N=S.result;if(!N)return;const j=N.value;j.masteryStatus||(j.masteryStatus="new",N.update(j)),N.continue()},p.objectStoreNames.contains(ce.dailyRecords)||p.createObjectStore(ce.dailyRecords,{keyPath:"date"}).createIndex("date","date",{unique:!0}),!p.objectStoreNames.contains(ce.reviewRecords)){const N=p.createObjectStore(ce.reviewRecords,{keyPath:"wordKey"});N.createIndex("nextReviewAt","nextReviewAt",{unique:!1}),N.createIndex("masteryStatus","masteryStatus",{unique:!1})}if(!p.objectStoreNames.contains(ce.categories)){const N=p.createObjectStore(ce.categories,{keyPath:"id"});N.createIndex("name","name",{unique:!1}),N.createIndex("createdAt","createdAt",{unique:!1})}if(!p.objectStoreNames.contains(ce.learningSessions)){const N=p.createObjectStore(ce.learningSessions,{keyPath:"id"});N.createIndex("status","status",{unique:!1}),N.createIndex("updatedAt","updatedAt",{unique:!1})}p.objectStoreNames.contains(ce.learningHistory)||p.createObjectStore(ce.learningHistory,{keyPath:"id"}).createIndex("completedAt","completedAt",{unique:!1})},a.onsuccess=()=>{const p=a.result;p.onversionchange=()=>{p.close()},u(p)},a.onerror=()=>{c(a.error||new Error("数据库打开失败"))},a.onblocked=()=>{c(new Error("数据库升级被其他页面阻止，请关闭其他轻学单词页面后重试"))}})}function Yo(){const u=new Date,c=u.getFullYear(),a=String(u.getMonth()+1).padStart(2,"0"),p=String(u.getDate()).padStart(2,"0");return`${c}-${a}-${p}`}function np(u,c,a){const p=u.get(c);p.onsuccess=()=>{const f=p.result||{date:c,newWords:0,reviewCount:0,updatedAt:Date.now()};f[a]+=1,f.updatedAt=Date.now(),u.put(f)}}function rp(u,c){const a=Yo(),p=u.get(a);p.onsuccess=()=>{const f=p.result;if(f!=null&&f.completedAt)return;const g={date:a,newWords:(f==null?void 0:f.newWords)??0,reviewCount:(f==null?void 0:f.reviewCount)??0,completed:!0,targetCount:c.targetCount,completedCount:c.completedCount,wordKeys:[...c.wordKeys],completedAt:c.completedAt,updatedAt:c.completedAt};u.put(g)}}async function op(u){const c=await Ve();return new Promise((a,p)=>{const f=c.transaction(ce.dailyRecords,"readonly"),S=f.objectStore(ce.dailyRecords).get(u);S.onsuccess=()=>{a(S.result)},S.onerror=()=>{p(S.error)},f.oncomplete=()=>{c.close()},f.onerror=()=>{c.close(),p(f.error)}})}async function Nc(){return op(Yo())}async function sp(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction(ce.dailyRecords,"readonly"),g=p.objectStore(ce.dailyRecords).getAll();g.onsuccess=()=>{const S=g.result;S.sort((N,j)=>N.date.localeCompare(j.date)),c(S)},g.onerror=()=>{a(g.error)},p.oncomplete=()=>{u.close()},p.onerror=()=>{u.close(),a(p.error)}})}async function lp(){const u=await Nc();return!!(u!=null&&u.completedAt)}const rt=ce.words,Qo=ce.dailyRecords,Bn=ce.reviewRecords,dc=[1,3,7,15,30];function Kn(u){return u.trim().toLowerCase()}async function ip(u){const c=Kn(u.word);if(!c)throw new Error("单词不能为空");const a=await Ve();return new Promise((p,f)=>{const g=a.transaction(rt,"readwrite"),S=g.objectStore(rt),N=Date.now(),j={...u,word:u.word.trim(),wordKey:c,pronunciationHint:"",visualHint:"",notes:"",categoryIds:[],categoryLevels:{},createdAt:N,updatedAt:N,masteryStatus:"new"},C=S.add(j);C.onsuccess=()=>{p("added")},C.onerror=w=>{var T;if(((T=C.error)==null?void 0:T.name)==="ConstraintError"){w.preventDefault(),w.stopPropagation(),p("exists");return}f(C.error||new Error("单词添加失败"))},g.oncomplete=()=>a.close(),g.onerror=()=>{a.close(),f(g.error||new Error("数据库写入失败"))},g.onabort=()=>a.close()})}async function ei(u){const c=await Ve();return new Promise((a,p)=>{const f=c.transaction(rt,"readonly"),S=f.objectStore(rt).get(Kn(u));S.onsuccess=()=>{a(S.result)},S.onerror=()=>p(S.error),f.oncomplete=()=>c.close(),f.onerror=()=>{c.close(),p(f.error)}})}async function Xo(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction(rt,"readonly"),g=p.objectStore(rt).getAll();g.onsuccess=()=>{const S=g.result;S.sort((N,j)=>j.createdAt-N.createdAt),c(S)},g.onerror=()=>a(g.error),p.oncomplete=()=>u.close(),p.onerror=()=>{u.close(),a(p.error)}})}async function ap(u,c,a){const p=Kn(u),f=await Ve();return new Promise((g,S)=>{const N=f.transaction(rt,"readwrite"),j=N.objectStore(rt),C=j.get(p);C.onsuccess=()=>{const w=C.result;if(!w){N.abort(),S(new Error("没有找到这个单词"));return}if(!(w.categoryIds||[]).includes(c)){N.abort(),S(new Error("这个单词尚未关联当前分类"));return}const T={...w.categoryLevels||{}};a===null?delete T[c]:T[c]=a;const W={...w,categoryLevels:T,updatedAt:Date.now()};j.put(W)},C.onerror=()=>{S(C.error||new Error("等级设置失败"))},N.oncomplete=()=>{f.close(),g()},N.onerror=()=>{f.close(),S(N.error||new Error("等级设置失败"))},N.onabort=()=>{f.close()}})}async function up(u){const c=await Ve();return new Promise((a,p)=>{const f=c.transaction([rt,Bn],"readwrite");f.objectStore(rt).delete(Kn(u)),f.objectStore(Bn).delete(Kn(u)),f.oncomplete=()=>{c.close(),a()},f.onerror=()=>{c.close(),p(f.error)},f.onabort=()=>c.close()})}async function cp(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction(Bn,"readonly"),f=p.objectStore(Bn).getAll();f.onsuccess=()=>{c(f.result)},f.onerror=()=>a(f.error),p.oncomplete=()=>u.close(),p.onerror=()=>{u.close(),a(p.error)}})}async function dp(){return sp()}async function fp(){const[u,c]=await Promise.all([Xo(),dp()]),a=Yo(),p=c.find(f=>f.date===a);return{totalWords:u.length,learnedWords:u.filter(f=>f.masteryStatus!=="new").length,todayNewWords:(p==null?void 0:p.newWords)||0,todayReviewCount:(p==null?void 0:p.reviewCount)||0,todayTargetCount:(p==null?void 0:p.targetCount)||0,todayCompletedCount:(p==null?void 0:p.completedCount)||0,todayCompleted:!!(p!=null&&p.completedAt)}}async function pp(u,c){const a=Kn(u.word);if(!a)throw new Error("单词不能为空");const p=await Ve();return new Promise((f,g)=>{const S=p.transaction(rt,"readwrite"),N=S.objectStore(rt);let j=null;const C=N.get(a);C.onsuccess=()=>{const w=C.result;if(w){const $=w.categoryIds||[];if($.includes(c)){j="exists";return}N.put({...w,categoryIds:[...$,c],categoryLevels:w.categoryLevels||{},updatedAt:Date.now()}),j="linked";return}const T=Date.now(),W={...u,word:u.word.trim(),wordKey:a,pronunciationHint:"",visualHint:"",notes:"",categoryIds:[c],categoryLevels:{},createdAt:T,updatedAt:T,masteryStatus:"new"};N.add(W),j="added"},C.onerror=()=>{g(C.error||new Error("单词查询失败"))},S.oncomplete=()=>{if(p.close(),j===null){g(new Error("单词导入失败"));return}f(j)},S.onerror=()=>{p.close(),g(S.error||new Error("单词导入失败"))},S.onabort=()=>{p.close()}})}async function mp(u){const c=await Ve(),a=[...new Set(u.wordKeys)];if(a.length===0)throw c.close(),new Error("没有可学习的单词");const p=Date.now(),f={id:crypto.randomUUID(),wordKeys:a,currentIndex:0,answers:{},mode:u.mode,source:u.source,categoryIds:u.categoryIds||[],order:u.order,targetCount:u.targetCount,wordTypes:u.wordTypes||{},status:"active",startedAt:p,updatedAt:p};return new Promise((g,S)=>{const N=c.transaction(ce.learningSessions,"readwrite");N.objectStore(ce.learningSessions).add(f),N.oncomplete=()=>{c.close(),g(f)},N.onerror=()=>{c.close(),S(N.error||new Error("创建学习任务失败"))},N.onabort=()=>{c.close(),S(N.error||new Error("创建学习任务失败"))}})}async function Cc(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction(ce.learningSessions,"readonly"),f=p.objectStore(ce.learningSessions).getAll();let g=null;f.onsuccess=()=>{g=f.result.filter(j=>j.status==="active").sort((j,C)=>C.updatedAt-j.updatedAt)[0]||null},f.onerror=()=>a(f.error),p.oncomplete=()=>{u.close(),c(g)},p.onerror=()=>{u.close(),a(p.error)}})}async function Ec(u,c){const a=await Ve();return new Promise((p,f)=>{const g=a.transaction(ce.learningSessions,"readwrite"),S=g.objectStore(ce.learningSessions),N=S.get(u);N.onsuccess=()=>{const j=N.result;if(!j||j.status!=="active"){g.abort(),f(new Error("学习任务不存在或已经结束"));return}j.currentIndex=Math.max(0,Math.min(c,j.wordKeys.length)),j.updatedAt=Date.now(),S.put(j)},N.onerror=()=>f(N.error),g.oncomplete=()=>{a.close(),p()},g.onerror=()=>{a.close(),f(g.error||new Error("学习进度保存失败"))},g.onabort=()=>a.close()})}async function hp(u,c,a){const p=await Ve();return new Promise((f,g)=>{const S=p.transaction([ce.learningSessions,rt,Bn,Qo],"readwrite"),N=S.objectStore(ce.learningSessions),j=S.objectStore(rt),C=S.objectStore(Bn),w=S.objectStore(Qo),T=N.get(u);let W;T.onsuccess=()=>{const $=T.result;if(!$||$.status!=="active"){S.abort(),g(new Error("学习任务不存在或已经结束"));return}const G=$.wordKeys.indexOf(c);if(G===-1||G>$.currentIndex){S.abort(),g(new Error("当前单词与学习进度不匹配"));return}const V=j.get(c),A=C.get(c);let ae=!1,fe=!1,le,re;const L=()=>{var Ce;if(!ae||!fe)return;if(!le){S.abort(),g(new Error("没有找到这个单词"));return}const E=Date.now(),M=!Object.prototype.hasOwnProperty.call($.answers,c);M&&($.reviewSnapshots||($.reviewSnapshots={}),$.reviewSnapshots[c]=re?{...re}:null);const O=((Ce=$.reviewSnapshots)==null?void 0:Ce[c])??null,F=(O==null?void 0:O.reviewCount)||0;let H,ne=(O==null?void 0:O.intervalIndex)||0,te;a==="familiar"?(H="familiar",te=null):a==="known"?(H="review",ne=Math.min(((O==null?void 0:O.intervalIndex)||0)+1,dc.length-1),te=E+dc[ne]*24*60*60*1e3):(H="learning",ne=0,te=E+1440*60*1e3);const Te=F+(O?1:0),De={wordKey:c,firstLearnedAt:(O==null?void 0:O.firstLearnedAt)||E,lastLearnedAt:E,reviewCount:Te,intervalIndex:ne,nextReviewAt:te,masteryStatus:H};C.put(De),j.put({...le,masteryStatus:H,updatedAt:E}),M&&np(w,Yo(),O?"reviewCount":"newWords"),$.answers[c]=a,G===$.currentIndex&&($.currentIndex=Math.min($.currentIndex+1,$.wordKeys.length)),$.updatedAt=E,N.put($),W=$};V.onsuccess=()=>{le=V.result,ae=!0,L()},A.onsuccess=()=>{re=A.result,fe=!0,L()},V.onerror=()=>{S.abort(),g(V.error)},A.onerror=()=>{S.abort(),g(A.error)}},T.onerror=()=>{S.abort(),g(T.error)},S.oncomplete=()=>{if(p.close(),!W){g(new Error("学习反馈保存失败"));return}f(W)},S.onerror=()=>{p.close(),g(S.error||new Error("学习反馈保存失败"))},S.onabort=()=>{p.close()}})}async function gp(u){const c=await Ve();return new Promise((a,p)=>{const f=c.transaction([ce.learningSessions,ce.learningHistory,Qo],"readwrite"),g=f.objectStore(ce.learningSessions),S=f.objectStore(ce.learningHistory),N=f.objectStore(Qo),j=g.get(u);let C;j.onsuccess=()=>{const w=j.result;if(!w||w.status!=="active"){f.abort(),p(new Error("学习任务不存在或已经结束"));return}if(w.currentIndex<w.wordKeys.length||w.wordKeys.some(V=>!Object.prototype.hasOwnProperty.call(w.answers,V))){f.abort(),p(new Error("还有单词没有完成学习"));return}const T=Object.values(w.answers),W=Date.now(),$=w.wordKeys.filter(V=>w.wordTypes[V]==="new").length,G=w.wordKeys.filter(V=>w.wordTypes[V]==="review").length;C={id:w.id,totalWords:w.wordKeys.length,newWords:$,reviewWords:G,familiarCount:T.filter(V=>V==="familiar").length,knownCount:T.filter(V=>V==="known").length,forgottenCount:T.filter(V=>V==="forgotten").length,startedAt:w.startedAt,completedAt:W,durationMs:W-w.startedAt},w.status="completed",w.updatedAt=W,w.completedAt=W,g.put(w),S.put(C),rp(N,{targetCount:w.targetCount,completedCount:w.wordKeys.length,wordKeys:[...w.wordKeys],completedAt:W})},j.onerror=()=>p(j.error),f.oncomplete=()=>{if(c.close(),!C){p(new Error("学习结果保存失败"));return}a(C)},f.onerror=()=>{c.close(),p(f.error||new Error("学习结果保存失败"))},f.onabort=()=>c.close()})}function yp({onNavigate:u}){const[c,a]=I.useState({totalWords:0,learnedWords:0,todayNewWords:0,todayReviewCount:0,todayTargetCount:0,todayCompletedCount:0,todayCompleted:!1}),[p,f]=I.useState(()=>{const C=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(C)&&C>=1&&C<=1e3?C:10});I.useEffect(()=>{let C=!1;const w=async()=>{try{const T=await fp();C||a(T)}catch(T){console.error("首页统计读取失败：",T)}};return w(),window.addEventListener("focus",w),window.addEventListener("qingxue:words-change",w),window.addEventListener("qingxue:learning-change",w),()=>{C=!0,window.removeEventListener("focus",w),window.removeEventListener("qingxue:words-change",w),window.removeEventListener("qingxue:learning-change",w)}},[]),I.useEffect(()=>{const C=()=>{const w=Number(localStorage.getItem("qingxue-daily-target"));Number.isInteger(w)&&w>=1&&w<=1e3&&f(w)};return window.addEventListener("focus",C),window.addEventListener("qingxue:daily-target-change",C),()=>{window.removeEventListener("focus",C),window.removeEventListener("qingxue:daily-target-change",C)}},[]);const g=c.todayCompleted?c.todayCompletedCount:0,S=c.todayCompleted&&c.todayTargetCount>0?c.todayTargetCount:p,N=Math.min(g/Math.max(S,1)*100,100),j=c.todayCompleted;return s.jsxs("div",{className:"home-page",children:[s.jsxs("section",{className:"home-stats",children:[s.jsxs("div",{className:"home-stat",children:[s.jsx("div",{className:"stat-icon purple",children:s.jsx(mt,{size:17})}),s.jsxs("div",{children:[s.jsx("strong",{children:c.totalWords}),s.jsx("span",{children:"词库单词"})]})]}),s.jsx("div",{className:"stat-divider"}),s.jsxs("div",{className:"home-stat",children:[s.jsx("div",{className:"stat-icon green",children:s.jsx(ac,{size:17})}),s.jsxs("div",{children:[s.jsx("strong",{children:c.learnedWords}),s.jsx("span",{children:"已学习单词"})]})]})]}),s.jsxs("section",{className:"daily-card",children:[s.jsxs("div",{className:"daily-top",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"daily-kicker",children:[s.jsx(Gf,{size:14}),"DAILY GOAL"]}),s.jsx("h2",{children:"今日学习计划"})]}),s.jsx("div",{className:"daily-date-icon",children:s.jsx(Bf,{size:19})})]}),s.jsxs("div",{className:"daily-number-row",children:[s.jsxs("div",{className:"daily-number",children:[s.jsx("strong",{children:g}),s.jsxs("span",{children:["/ ",S," 个"]})]}),s.jsxs("span",{className:"daily-percent",children:[Math.round(N),"%"]})]}),s.jsx("div",{className:"daily-progress",children:s.jsx("div",{className:"daily-progress-inner",style:{width:`${N}%`}})}),s.jsxs("div",{className:"daily-bottom",children:[s.jsx("span",{children:j?"太棒了，今天的计划已经完成！":`今天还需要学习 ${Math.max(S-g,0)} 个单词`}),j&&s.jsx(ac,{size:16})]})]}),s.jsxs("button",{className:"home-start-button",onClick:()=>u("learning"),children:[s.jsx("span",{className:"start-icon",children:s.jsx(mt,{size:21})}),s.jsxs("span",{className:"start-text",children:[s.jsx("strong",{children:"开始背单词"}),s.jsx("small",{children:"Let's start learning"})]}),s.jsx(ic,{size:21,className:"start-arrow"})]}),s.jsxs("button",{className:"home-import",onClick:()=>u("import"),children:[s.jsx(Zf,{size:14}),s.jsx("span",{children:"导入单词"}),s.jsx(ic,{size:13})]}),s.jsxs("div",{className:"home-footer",children:["轻学单词 ",s.jsx("span",{children:"·"})," 不求快，只求记得住。"]}),s.jsx("style",{children:`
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
      `})]})}async function xp(u,c=""){const a=u.trim();if(!a)throw new Error("分类名称不能为空");const p=await Ve();return new Promise((f,g)=>{const S=p.transaction(ce.categories,"readwrite"),N=S.objectStore(ce.categories),j=N.getAll();let C;j.onsuccess=()=>{if(j.result.some($=>$.name.toLowerCase()===a.toLowerCase())){S.abort();return}const W=Date.now();C={id:crypto.randomUUID(),name:a,description:c.trim(),createdAt:W,updatedAt:W},N.add(C)},S.oncomplete=()=>{p.close(),C&&f(C)},S.onabort=()=>{if(p.close(),j.result&&j.result.some(W=>W.name.toLowerCase()===a.toLowerCase())){g(new Error("这个分类已经存在"));return}g(S.error||new Error("分类创建失败"))},S.onerror=()=>{p.close(),g(S.error||new Error("分类创建失败"))}})}async function ri(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction(ce.categories,"readonly"),f=p.objectStore(ce.categories).getAll();f.onsuccess=()=>{const g=f.result;g.sort((S,N)=>S.createdAt-N.createdAt),c(g)},f.onerror=()=>{a(f.error||new Error("分类读取失败"))},p.oncomplete=()=>u.close(),p.onerror=()=>{u.close(),a(p.error)}})}async function vp(){const u=await Ve();return new Promise((c,a)=>{const p=u.transaction([ce.categories,ce.words],"readonly"),f=p.objectStore(ce.categories).getAll(),g=p.objectStore(ce.words).getAll();let S=[],N=[],j=!1,C=!1;const w=()=>{if(!j||!C)return;const T=S.map(W=>({categoryId:W.id,count:N.filter($=>Array.isArray($.categoryIds)&&$.categoryIds.includes(W.id)).length}));c(T)};f.onsuccess=()=>{S=f.result,j=!0,w()},g.onsuccess=()=>{N=g.result,C=!0,w()},p.oncomplete=()=>u.close(),p.onerror=()=>{u.close(),a(p.error||new Error("分类统计失败"))}})}function wp({onOpenCategory:u}){const[c,a]=I.useState([]),[p,f]=I.useState(!1),[g,S]=I.useState(""),[N,j]=I.useState(""),[C,w]=I.useState(""),[T,W]=I.useState(!0),$=async()=>{try{W(!0);const[A,ae]=await Promise.all([ri(),vp()]),fe=new Map(ae.map(le=>[le.categoryId,le.count]));a(A.map(le=>({id:le.id,name:le.name,wordCount:fe.get(le.id)??0})))}catch(A){console.error("加载分类失败：",A),w("分类加载失败，请刷新页面重试。")}finally{W(!1)}};I.useEffect(()=>{$()},[]);const G=async()=>{const A=g.trim();if(!A){w("请先输入分类名称。");return}try{await xp(A),S(""),w(""),f(!1),await $()}catch(ae){console.error("创建分类失败：",ae),w(ae instanceof Error?ae.message:"创建失败，请稍后重试。")}},V=c.filter(A=>A.name.toLowerCase().includes(N.toLowerCase()));return s.jsxs("div",{className:"page-stack",children:[s.jsxs("div",{className:"page-title-row",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"MY VOCABULARY"}),s.jsx("h1",{children:"我的分类"}),s.jsx("p",{className:"page-description",children:"按主题整理单词，让学习更有条理。"})]}),s.jsxs("button",{className:"primary-button title-action",onClick:()=>{S(""),w(""),f(!0)},children:[s.jsx(Rr,{size:17})," 新建分类"]})]}),s.jsxs("div",{className:"category-toolbar",children:[s.jsxs("div",{className:"search-box",children:[s.jsx(ni,{size:17}),s.jsx("input",{value:N,onChange:A=>j(A.target.value),placeholder:"搜索分类"})]}),s.jsxs("span",{className:"muted-count",children:[c.length," 个分类"]})]}),T?s.jsx("section",{className:"empty-panel",children:s.jsx("p",{children:"正在加载分类..."})}):C&&!p?s.jsx("section",{className:"empty-panel",children:s.jsx("p",{children:C})}):V.length===0?s.jsxs("section",{className:"empty-panel",children:[s.jsxs("div",{className:"empty-art",children:[s.jsx("div",{className:"empty-folder",children:s.jsx(xc,{size:42,strokeWidth:1.4})}),s.jsx("span",{className:"empty-leaf",children:"✦"})]}),s.jsx("h2",{children:N?"没有找到这个分类":"还没有创建分类"}),!N&&s.jsxs("button",{className:"outline-button",onClick:()=>{S(""),w(""),f(!0)},children:[s.jsx(Rr,{size:16})," 创建第一个分类"]})]}):s.jsx("div",{className:"category-grid",children:V.map(A=>s.jsxs("article",{className:"category-card",onClick:()=>u(A.id),role:"button",tabIndex:0,onKeyDown:ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),u(A.id))},children:[s.jsx("div",{className:"category-card-name",children:A.name}),s.jsxs("div",{className:"category-card-meta",children:[A.wordCount," 个单词"]})]},A.id))}),p&&s.jsx("div",{className:"modal-backdrop",role:"presentation",onMouseDown:A=>{A.target===A.currentTarget&&f(!1)},children:s.jsxs("section",{className:"modal-card",role:"dialog","aria-modal":"true","aria-labelledby":"new-category-title",children:[s.jsxs("div",{className:"modal-heading",children:[s.jsxs("div",{children:[s.jsx("div",{className:"eyebrow",children:"NEW COLLECTION"}),s.jsx("h2",{id:"new-category-title",children:"创建分类"})]}),s.jsx("button",{className:"icon-button","aria-label":"关闭",onClick:()=>f(!1),children:s.jsx(Sc,{size:20})})]}),s.jsx("label",{className:"field-label",htmlFor:"category-name",children:"分类名称"}),s.jsx("input",{id:"category-name",className:"text-input",value:g,onChange:A=>{S(A.target.value),w("")},placeholder:"例如：蔬菜",autoFocus:!0,onKeyDown:A=>{A.key==="Enter"&&G()}}),s.jsx("div",{className:"modal-hint",children:"创建后，可以向这个分类添加单词。"}),C&&s.jsx("div",{className:"form-error",children:C}),s.jsxs("div",{className:"modal-actions",children:[s.jsx("button",{className:"outline-button",onClick:()=>f(!1),children:"取消"}),s.jsx("button",{className:"primary-button",onClick:G,children:"创建分类"})]})]})}),s.jsx("style",{children:`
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
      `})]})}const kp=[{key:"all",label:"全部"},{key:"common",label:"常用"},{key:"uncommon",label:"不常用"},{key:"rare",label:"生僻"}],fc=[{value:null,label:"未分类"},{value:"common",label:"常用"},{value:"uncommon",label:"不常用"},{value:"rare",label:"生僻"}];function jp({categoryId:u,onBack:c,onImport:a}){const[p,f]=I.useState(""),[g,S]=I.useState([]),[N,j]=I.useState("all"),[C,w]=I.useState(!1),[T,W]=I.useState(null),[$,G]=I.useState(!0),V=async()=>{try{G(!0);const[E,M]=await Promise.all([ri(),Xo()]),O=E.find(H=>H.id===u);f((O==null?void 0:O.name)||"分类详情");const F=M.filter(H=>{var ne;return(ne=H.categoryIds)==null?void 0:ne.includes(u)});S(F)}catch(E){console.error("加载分类单词失败：",E)}finally{G(!1)}};I.useEffect(()=>{V()},[u]);const A=E=>{var M;return((M=E.categoryLevels)==null?void 0:M[u])||null},ae=I.useMemo(()=>({all:g.length,common:g.filter(E=>A(E)==="common").length,uncommon:g.filter(E=>A(E)==="uncommon").length,rare:g.filter(E=>A(E)==="rare").length}),[g,u]),fe=I.useMemo(()=>N==="all"?g:g.filter(E=>A(E)===N),[g,N,u]),le=async(E,M)=>{try{await ap(E.word,u,M),W(null),await V()}catch(O){console.error("修改单词等级失败：",O),alert("修改失败，请重试")}},re=E=>{if(E.audioUrl){new Audio(E.audioUrl).play().catch(O=>{console.error("播放发音失败：",O)});return}if("speechSynthesis"in window){window.speechSynthesis.cancel();const M=new SpeechSynthesisUtterance(E.word);M.lang="en-US",M.rate=.9,window.speechSynthesis.speak(M)}},L=E=>{var M;return((M=fc.find(O=>O.value===E))==null?void 0:M.label)||"未分类"};return s.jsxs("div",{className:"category-detail-page",children:[s.jsxs("header",{className:"detail-header",children:[s.jsx("button",{className:"back-button",onClick:c,"aria-label":"返回",children:s.jsx(Mr,{size:20})}),s.jsx("h2",{children:p}),s.jsxs("button",{className:"add-word-button",onClick:a,children:[s.jsx(Rr,{size:17}),"添加单词"]})]}),s.jsxs("div",{className:"detail-toolbar",children:[s.jsx("div",{className:"filter-tabs",children:kp.map(E=>s.jsxs("button",{className:`filter-tab ${N===E.key?"active":""}`,onClick:()=>j(E.key),children:[E.label,s.jsx("span",{children:ae[E.key]})]},E.key))}),s.jsxs("button",{className:`chinese-toggle ${C?"enabled":""}`,onClick:()=>w(E=>!E),children:[C&&s.jsx(Xe,{size:14}),"显示中文"]})]}),$?s.jsx("div",{className:"empty-state",children:"正在加载..."}):fe.length===0?s.jsx("div",{className:"empty-state",children:g.length===0?"这个分类还没有单词，点击添加单词开始学习。":"当前分类下还没有对应等级的单词。"}):s.jsx("div",{className:"word-list",children:fe.map(E=>{const M=A(E);return s.jsxs("div",{className:"word-row",children:[s.jsx("button",{className:"pronunciation-button",onClick:()=>re(E),"aria-label":`播放 ${E.word} 的发音`,title:"播放美式发音",children:s.jsx(At,{size:21})}),s.jsxs("div",{className:"word-main",children:[s.jsx("div",{className:"english-word",children:E.word}),E.phonetic&&s.jsx("div",{className:"word-phonetic",children:E.phonetic})]}),s.jsxs("div",{className:"word-level-area",children:[s.jsxs("button",{className:`word-level-button ${M?`level-${M}`:""}`,onClick:()=>W(T===E.wordKey?null:E.wordKey),children:[L(M),s.jsx(Uf,{size:14})]}),C&&s.jsx("div",{className:"word-meaning",children:E.meaning||"暂无中文释义"}),T===E.wordKey&&s.jsx("div",{className:"level-menu",children:fc.map(O=>s.jsxs("button",{className:`level-option ${M===O.value?"selected":""}`,onClick:()=>le(E,O.value),children:[O.label,M===O.value&&s.jsx(Xe,{size:15})]},O.label))})]})]},E.wordKey)})}),s.jsx("style",{children:`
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
      `})]})}const Sp=()=>{const u=Number(localStorage.getItem("qingxue-daily-target"));return Number.isInteger(u)&&u>=1&&u<=1e3?u:10};function Np({onBack:u,initialMode:c,onSave:a}){const[p,f]=I.useState([]),[g,S]=I.useState(!0),[N,j]=I.useState((c==null?void 0:c.name)||""),[C,w]=I.useState((c==null?void 0:c.config.source)||"all"),[T,W]=I.useState((c==null?void 0:c.config.categoryIds)||[]),[$,G]=I.useState((c==null?void 0:c.config.order)||"sequential"),[V,A]=I.useState((c==null?void 0:c.config.mode)||"image"),[ae,fe]=I.useState((c==null?void 0:c.config.useDailyTarget)??!0),[le]=I.useState(Sp),[re,L]=I.useState((c==null?void 0:c.config.customCount)||20),[E,M]=I.useState((c==null?void 0:c.config.recentFilter)||"20"),[O,F]=I.useState((c==null?void 0:c.config.recentCount)||20),[H,ne]=I.useState((c==null?void 0:c.config.recentStartDate)||""),[te,Te]=I.useState((c==null?void 0:c.config.recentEndDate)||"");I.useEffect(()=>{(async()=>{var Y;try{const U=await ri();if(f(U),(Y=c==null?void 0:c.config.categoryIds)!=null&&Y.length){const y=U.map(b=>b.id);W(c.config.categoryIds.filter(b=>y.includes(b)))}}catch(U){console.error("读取分类失败：",U)}finally{S(!1)}})()},[c]);const De=z=>{W(Y=>Y.includes(z)?Y.filter(U=>U!==z):[...Y,z])},Ce=z=>{M(z),z!=="custom"&&F(Number(z))},Me=N.trim().length>0&&(C!=="categories"||T.length>0)&&re>=1&&O>=1,ve=()=>{if(!Me)return;const z={mode:V,source:C,categoryIds:C==="categories"?T:[],order:$,useDailyTarget:ae,customCount:re,recentFilter:E,recentCount:O,recentStartDate:H,recentEndDate:te};a(N.trim(),z)};return s.jsxs("div",{className:"learning-setup",children:[s.jsxs("header",{className:"setup-header",children:[s.jsx("button",{className:"back-button",onClick:u,children:s.jsx(Mr,{size:19})}),s.jsxs("div",{children:[s.jsx("h1",{children:c?"编辑记忆模式":"创建记忆模式"}),s.jsx("p",{children:"设置这个模式的学习规则"})]})]}),s.jsxs("section",{className:"setup-section mode-name-section",children:[s.jsxs("div",{className:"section-heading",children:[s.jsx(mt,{size:17}),s.jsx("h2",{children:"记忆模式名称"})]}),s.jsx("input",{className:"mode-name-input",type:"text",maxLength:20,placeholder:"例如：日常背单词、商务英语",value:N,onChange:z=>j(z.target.value)}),s.jsx("p",{className:"mode-name-tip",children:"给这个记忆模式起一个容易辨认的名字。"})]}),s.jsxs("section",{className:"setup-section",children:[s.jsxs("div",{className:"section-heading",children:[s.jsx(mt,{size:17}),s.jsx("h2",{children:"学习范围"})]}),s.jsxs("div",{className:"source-options",children:[s.jsxs("button",{className:`source-option ${C==="all"?"active":""}`,onClick:()=>w("all"),children:[s.jsx("span",{className:"source-icon",children:"📚"}),s.jsx("strong",{children:"全部词库"}),s.jsx("small",{children:"学习所有单词"}),C==="all"&&s.jsx(Xe,{className:"selected-check",size:17})]}),s.jsxs("button",{className:`source-option ${C==="categories"?"active":""}`,onClick:()=>w("categories"),children:[s.jsx("span",{className:"source-icon",children:"🗂️"}),s.jsx("strong",{children:"选择分类"}),s.jsx("small",{children:"自主选择学习内容"}),C==="categories"&&s.jsx(Xe,{className:"selected-check",size:17})]}),s.jsxs("button",{className:`source-option ${C==="recent"?"active":""}`,onClick:()=>w("recent"),children:[s.jsx("span",{className:"source-icon",children:"🆕"}),s.jsx("strong",{children:"最近新增"}),s.jsx("small",{children:"复习新录入的单词"}),C==="recent"&&s.jsx(Xe,{className:"selected-check",size:17})]})]}),C==="categories"&&s.jsxs("div",{className:"category-panel",children:[s.jsxs("div",{className:"panel-title",children:[s.jsx("span",{children:"选择分类"}),s.jsx("small",{children:"可多选"})]}),g?s.jsx("p",{className:"empty-tip",children:"正在读取分类..."}):p.length===0?s.jsx("p",{className:"empty-tip",children:"还没有分类，请先创建分类。"}):s.jsx("div",{className:"category-list",children:p.map(z=>{const Y=T.includes(z.id);return s.jsxs("button",{className:`category-item ${Y?"selected":""}`,onClick:()=>De(z.id),children:[s.jsx("span",{className:"category-emoji",children:"📁"}),s.jsx("span",{className:"category-name",children:z.name}),s.jsx("span",{className:`category-check ${Y?"checked":""}`,children:Y&&s.jsx(Xe,{size:13})})]},z.id)})})]}),C==="recent"&&s.jsxs("div",{className:"category-panel",children:[s.jsx("div",{className:"panel-title",children:s.jsx("span",{children:"新增范围"})}),s.jsxs("div",{className:"filter-label",children:[s.jsx(Zl,{size:14}),"按新增数量"]}),s.jsx("div",{className:"choice-row",children:["10","20","50","custom"].map(z=>s.jsx("button",{className:`choice-button ${E===z?"active":""}`,onClick:()=>Ce(z),children:z==="custom"?"自定义":`最近 ${z} 个`},z))}),E==="custom"&&s.jsxs("div",{className:"custom-count",children:[s.jsx("span",{children:"单词数量"}),s.jsx("input",{type:"number",min:1,max:1e3,value:O,onChange:z=>F(Math.max(1,Math.min(1e3,Number(z.target.value)||1)))})]}),s.jsxs("div",{className:"filter-label date-label",children:[s.jsx(Yl,{size:14}),"或按新增日期"]}),s.jsxs("div",{className:"date-fields",children:[s.jsxs("label",{children:[s.jsx("span",{children:"开始日期"}),s.jsx("input",{type:"date",value:H,onChange:z=>ne(z.target.value)})]}),s.jsxs("label",{children:[s.jsx("span",{children:"结束日期"}),s.jsx("input",{type:"date",value:te,onChange:z=>Te(z.target.value),min:H||void 0})]})]}),s.jsx("p",{className:"filter-tip",children:"不设置日期时，按最近新增数量筛选；设置日期时，按日期范围筛选。"})]})]}),s.jsxs("section",{className:"setup-section",children:[s.jsxs("div",{className:"section-heading",children:[s.jsx(Hn,{size:17}),s.jsx("h2",{children:"记忆方式"})]}),s.jsxs("div",{className:"segmented-options",children:[s.jsxs("button",{className:V==="image"?"active":"",onClick:()=>A("image"),children:[s.jsx(Hn,{size:16}),"图片记忆"]}),s.jsxs("button",{className:V==="english"?"active":"",onClick:()=>A("english"),children:[s.jsx(vc,{size:16}),"英文记忆"]})]})]}),s.jsxs("section",{className:"setup-section",children:[s.jsxs("div",{className:"section-heading",children:[s.jsx(Jl,{size:17}),s.jsx("h2",{children:"学习顺序"})]}),s.jsxs("div",{className:"segmented-options",children:[s.jsxs("button",{className:$==="sequential"?"active":"",onClick:()=>G("sequential"),children:[s.jsx(kc,{size:16}),"顺序学习"]}),s.jsxs("button",{className:$==="random"?"active":"",onClick:()=>G("random"),children:[s.jsx(Jl,{size:16}),"随机学习"]})]})]}),s.jsxs("section",{className:"setup-section",children:[s.jsxs("div",{className:"section-heading",children:[s.jsx(Yl,{size:17}),s.jsx("h2",{children:"学习数量"})]}),s.jsxs("div",{className:"segmented-options",children:[s.jsxs("button",{className:ae?"active":"",onClick:()=>fe(!0),children:[s.jsx(Yl,{size:16}),"每日目标（",le,"）"]}),s.jsxs("button",{className:ae?"":"active",onClick:()=>fe(!1),children:[s.jsx(Xe,{size:16}),"自定义数量"]})]}),!ae&&s.jsxs("div",{className:"custom-quantity",children:[s.jsx("button",{onClick:()=>L(z=>Math.max(1,z-5)),disabled:re<=1,children:"−"}),s.jsx("strong",{children:re}),s.jsx("button",{onClick:()=>L(z=>Math.min(1e3,z+5)),disabled:re>=1e3,children:"+"}),s.jsx("span",{children:"个单词"})]})]}),s.jsxs("button",{className:"setup-start-button",onClick:ve,disabled:!Me,children:[s.jsx(Xe,{size:18}),c?"保存修改":"创建记忆模式"]}),!N.trim()&&s.jsx("p",{className:"start-tip",children:"请先填写记忆模式名称"}),C==="categories"&&T.length===0&&s.jsx("p",{className:"start-tip",children:"请至少选择一个分类"}),s.jsx("style",{children:`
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
      `})]})}const pc="qingxue-daily-target";function Cp(){const[u,c]=I.useState(10),[a,p]=I.useState(!1),[f,g]=I.useState("10");I.useEffect(()=>{const j=localStorage.getItem(pc);if(j){const C=Number(j);Number.isInteger(C)&&C>=1&&C<=1e3&&(c(C),g(String(C)))}},[]);const S=()=>{g(String(u)),p(!0)},N=()=>{const j=Number(f);!Number.isInteger(j)||j<1||j>1e3||(c(j),localStorage.setItem(pc,String(j)),p(!1),window.dispatchEvent(new Event("qingxue:daily-target-change")))};return s.jsxs("div",{className:"page-stack settings-page",children:[s.jsx("div",{className:"settings-header",children:s.jsxs("div",{children:[s.jsx("div",{className:"settings-eyebrow",children:"PERSONAL"}),s.jsx("p",{children:"学习偏好与个人管理"})]})}),s.jsxs("section",{className:"settings-card",children:[s.jsx("div",{className:"settings-section-title",children:s.jsx("span",{children:"学习设置"})}),s.jsxs("div",{className:"setting-item",children:[s.jsxs("div",{className:"setting-item-left",children:[s.jsx("div",{className:"setting-icon blue",children:s.jsx(At,{size:18})}),s.jsx("span",{children:"发音偏好"})]}),s.jsx("span",{className:"setting-muted",children:"美式发音"})]}),s.jsxs("div",{className:"setting-item",children:[s.jsxs("div",{className:"setting-item-left",children:[s.jsx("div",{className:"setting-icon purple",children:s.jsx(Zl,{size:18})}),s.jsx("span",{children:"每日学习数量"})]}),s.jsxs("button",{className:"target-display",onClick:S,children:[s.jsx("strong",{children:u}),s.jsx("span",{children:"个"}),s.jsx(qo,{size:15})]})]})]}),s.jsxs("section",{className:"settings-card",children:[s.jsx("div",{className:"settings-section-title",children:s.jsx("span",{children:"个人管理"})}),s.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"memoryManagement"}))},children:[s.jsxs("div",{className:"setting-item-left",children:[s.jsx("div",{className:"setting-icon blue",children:s.jsx(Gl,{size:18})}),s.jsx("span",{children:"记忆管理"})]}),s.jsx(qo,{size:18,className:"menu-arrow"})]}),s.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"wordManagement"}))},children:[s.jsxs("div",{className:"setting-item-left",children:[s.jsx("div",{className:"setting-icon green",children:s.jsx(Hf,{size:18})}),s.jsx("span",{children:"词库管理"})]}),s.jsx(qo,{size:18,className:"menu-arrow"})]}),s.jsxs("button",{className:"setting-menu-item",onClick:()=>{window.dispatchEvent(new CustomEvent("qingxue:navigate",{detail:"calendar"}))},children:[s.jsxs("div",{className:"setting-item-left",children:[s.jsx("div",{className:"setting-icon orange",children:s.jsx(Zl,{size:18})}),s.jsx("span",{children:"学习日历"})]}),s.jsx(qo,{size:18,className:"menu-arrow"})]})]}),a&&s.jsx("div",{className:"target-modal-mask",onClick:()=>p(!1),children:s.jsxs("div",{className:"target-modal",onClick:j=>j.stopPropagation(),children:[s.jsxs("div",{className:"modal-header",children:[s.jsxs("div",{children:[s.jsx("h3",{children:"每日学习数量"}),s.jsx("p",{children:"设置每天计划学习的单词数量"})]}),s.jsx("button",{className:"modal-close",onClick:()=>p(!1),children:s.jsx(Sc,{size:19})})]}),s.jsxs("div",{className:"modal-input-area",children:[s.jsx("input",{autoFocus:!0,type:"number",min:"1",max:"1000",value:f,onChange:j=>g(j.target.value),onKeyDown:j=>{j.key==="Enter"&&N(),j.key==="Escape"&&p(!1)},placeholder:"请输入数量"}),s.jsx("span",{children:"个 / 天"})]}),s.jsx("div",{className:"modal-tip",children:"可设置 1 至 1000 个单词"}),s.jsxs("div",{className:"modal-actions",children:[s.jsx("button",{className:"modal-cancel",onClick:()=>p(!1),children:"取消"}),s.jsxs("button",{className:"modal-save",onClick:N,disabled:!Number.isInteger(Number(f))||Number(f)<1||Number(f)>1e3||f.trim()==="",children:[s.jsx(Xe,{size:16}),"保存"]})]})]})}),s.jsx("style",{children:`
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
      `})]})}function Ep({onBack:u,onLookup:c,onAddWord:a,categoryId:p}){const[f,g]=I.useState(""),[S,N]=I.useState([]),[j,C]=I.useState(!1),w=I.useRef(null),[T,W]=I.useState(null),[$,G]=I.useState(null),V=()=>{w.current&&(w.current.pause(),w.current.currentTime=0,w.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel(),W(null)},A=L=>{if(!("speechSynthesis"in window)){W(null),G(L);return}V();const E=new SpeechSynthesisUtterance(L);E.lang="en-US",E.rate=.85,E.pitch=1,E.volume=1;const M=window.speechSynthesis.getVoices(),O=M.find(F=>F.lang.toLowerCase()==="en-us")||M.find(F=>F.lang.toLowerCase().startsWith("en-us"));O&&(E.voice=O),E.onstart=()=>{W(L),G(null)},E.onend=()=>{W(null)},E.onerror=F=>{F.error==="canceled"||F.error==="interrupted"||(console.error("浏览器语音合成失败：",F),W(null),G(L))},W(L),G(null),window.speechSynthesis.speak(E)},ae=async(L,E)=>{if(T===L){V();return}if(V(),G(null),!E){A(L);return}try{const M=E.startsWith("//")?`https:${E}`:E,O=new Audio(M);w.current=O,O.onended=()=>{w.current===O&&(w.current=null,W(null))},O.onerror=()=>{w.current===O&&(w.current=null,console.warn("词典音频无法播放，切换浏览器语音：",L),A(L))},W(L),await O.play()}catch(M){w.current&&(w.current=null,console.warn("词典音频播放失败，切换浏览器语音：",M),A(L))}},fe=async()=>{const L=Array.from(new Set(f.split(/[\s,，;；]+/).map(M=>M.trim().toLowerCase()).filter(M=>/[a-z]/i.test(M))));if(!L.length||j)return;V(),G(null),C(!0),N([]);const E=L.map(M=>({id:M,data:{word:M,phonetic:"",meaning:"",partOfSpeech:"",example:"",exampleTranslation:""},status:"error"}));N(E);for(const M of L)try{const O=await c(M);N(F=>F.map(H=>H.id===M?{...H,data:O||H.data,status:O?"ready":"error"}:H))}catch{N(O=>O.map(F=>F.id===M?{...F,status:"error"}:F))}C(!1)},le=async L=>{if(L.status==="ready")try{const E=await a(L.data,p);N(M=>M.map(O=>O.id===L.id?{...O,status:E}:O))}catch(E){console.error("添加单词失败：",E)}},re=async L=>{try{const E=await c(L);N(M=>M.map(O=>O.id===L?{...O,data:E||O.data,status:E?"ready":"error"}:O))}catch{N(E=>E.map(M=>M.id===L?{...M,status:"error"}:M))}};return s.jsxs("div",{className:"import-page",children:[s.jsxs("header",{className:"import-header",children:[s.jsx("button",{className:"back-button",onClick:u,children:s.jsx(Mr,{size:20})}),s.jsx("h2",{children:"导入单词"})]}),s.jsxs("section",{className:"import-input-card",children:[s.jsx("div",{className:"input-title",children:"输入英文单词"}),s.jsx("textarea",{value:f,onChange:L=>g(L.target.value),placeholder:`例如：
vegetable
potato
tomato`,rows:5}),s.jsxs("div",{className:"input-bottom",children:[s.jsx("span",{children:"支持一次输入多个单词"}),s.jsxs("button",{className:"search-button",onClick:fe,disabled:j||!f.trim(),children:[s.jsx(ni,{size:15}),j?"查询中...":"开始查询"]})]})]}),S.length>0&&s.jsxs("section",{className:"results-section",children:[s.jsxs("div",{className:"results-title",children:[s.jsx("strong",{children:"查询结果"}),s.jsxs("span",{children:["共 ",S.length," 个单词"]})]}),s.jsx("div",{className:"results-list",children:S.map(L=>s.jsxs("article",{className:"word-result",children:[s.jsxs("div",{className:"word-info",children:[s.jsx("div",{className:"word-name",children:L.data.word}),L.status==="ready"||L.status==="added"||L.status==="linked"||L.status==="exists"?s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"word-phonetic",children:L.data.phonetic}),s.jsxs("div",{className:"word-meaning",children:[L.data.partOfSpeech?`${L.data.partOfSpeech} · `:"",L.data.meaning]}),L.data.example&&s.jsx("div",{className:"word-example",children:L.data.example}),L.data.exampleTranslation&&s.jsx("div",{className:"word-translation",children:L.data.exampleTranslation}),s.jsxs("button",{className:"audio-button",onClick:()=>ae(L.data.word,L.data.audioUrl),children:[s.jsx(At,{size:14}),T===L.data.word?"播放中...":"美式发音"]}),$===L.data.word&&s.jsx("div",{className:"audio-error",children:"暂时无法播放发音，请检查浏览器语音设置"})]}):s.jsxs("div",{className:"word-error",children:[j?"等待查询...":"查询失败",!j&&s.jsx("button",{onClick:()=>re(L.id),children:"重新查询"})]})]}),s.jsxs("div",{className:"word-action",children:[L.status==="ready"&&s.jsx("button",{className:"add-button",onClick:()=>le(L),children:p?"添加到分类":"添加"}),L.status==="added"&&s.jsxs("span",{className:"added-status",children:[s.jsx(Xe,{size:14}),"已导入并添加"]}),L.status==="linked"&&s.jsxs("span",{className:"added-status",children:[s.jsx(Xe,{size:14}),"已加入分类"]}),L.status==="exists"&&s.jsx("span",{className:"exists-status",children:"已在当前分类"})]})]},L.id))})]}),s.jsx("style",{children:`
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
      `})]})}function zp({onImport:u}){const[c,a]=I.useState([]),[p,f]=I.useState(""),[g,S]=I.useState("newest"),[N,j]=I.useState(!0),[C,w]=I.useState(""),[T,W]=I.useState(null),[$,G]=I.useState(null),[V,A]=I.useState(1),ae=10,fe=async()=>{try{j(!0),w("");const F=await Xo();a(F)}catch(F){console.error("读取词库失败：",F),w("读取词库失败，请稍后重试")}finally{j(!1)}},le=I.useRef(null);I.useEffect(()=>{fe()},[]);const re=I.useMemo(()=>{const F=p.trim().toLowerCase();let H=c.filter(ne=>F?ne.word.toLowerCase().includes(F)||ne.meaning.toLowerCase().includes(F)||ne.phonetic.toLowerCase().includes(F)||ne.partOfSpeech.toLowerCase().includes(F)||ne.pronunciationHint.toLowerCase().includes(F):!0);return g==="alphabetical"?H=[...H].sort((ne,te)=>ne.word.localeCompare(te.word)):H=[...H].sort((ne,te)=>te.createdAt-ne.createdAt),H},[c,p,g]);I.useEffect(()=>{A(1)},[p,g]);const L=Math.max(1,Math.ceil(re.length/ae));I.useEffect(()=>{V>L&&A(L)},[V,L]);const E=I.useMemo(()=>{const F=(V-1)*ae;return re.slice(F,F+ae)},[re,V]),M=F=>{const H=F.word;le.current&&(le.current.pause(),le.current.currentTime=0,le.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel();const ne=()=>{if(!("speechSynthesis"in window)){G(null),alert("当前浏览器不支持语音朗读");return}const te=new SpeechSynthesisUtterance(H);te.lang="en-US",te.rate=.85,te.pitch=1;const De=window.speechSynthesis.getVoices().find(Ce=>Ce.lang.toLowerCase()==="en-us");De&&(te.voice=De),te.onstart=()=>{G(H)},te.onend=()=>{G(null)},te.onerror=Ce=>{Ce.error!=="canceled"&&Ce.error!=="interrupted"&&console.error("语音播放失败：",Ce.error),G(null)},G(H),window.speechSynthesis.speak(te)};if(F.audioUrl){const te=new Audio(F.audioUrl);le.current=te,te.onplay=()=>{G(H)},te.onended=()=>{G(null),le.current=null},te.onerror=()=>{le.current===te&&(le.current=null,ne())},te.play().catch(()=>{le.current===te&&(le.current=null,ne())});return}ne()},O=async F=>{if(window.confirm(`确定要从词库中删除 "${F}" 吗？`))try{W(F),await up(F),a(ne=>ne.filter(te=>te.word.toLowerCase()!==F.toLowerCase()))}catch(ne){console.error("删除单词失败：",ne),alert("删除失败，请重试")}finally{W(null)}};return s.jsxs("div",{className:"word-library",children:[s.jsxs("header",{className:"library-header",children:[s.jsx("div",{children:s.jsx("h1",{children:"我的词库"})}),s.jsxs("div",{className:"header-actions",children:[s.jsxs("button",{className:"import-button",onClick:u,children:[s.jsx(Rr,{size:15}),s.jsx("span",{children:"导入单词"})]}),s.jsx("button",{className:"refresh-button",onClick:fe,disabled:N,title:"刷新词库",children:s.jsx(uc,{size:17})})]})]}),s.jsxs("section",{className:"library-summary",children:[s.jsx("div",{className:"summary-icon",children:s.jsx(mt,{size:22})}),s.jsx("div",{className:"summary-info",children:s.jsx("span",{children:"全部单词"})}),s.jsxs("div",{className:"summary-info summary-unit",children:[s.jsx("strong",{children:c.length}),s.jsx("span",{children:"个单词"})]})]}),s.jsxs("div",{className:"library-search",children:[s.jsx(ni,{size:18}),s.jsx("input",{type:"text",placeholder:"搜索英文、中文释义或音标",value:p,onChange:F=>f(F.target.value)}),p&&s.jsx("button",{className:"clear-search",onClick:()=>f(""),children:"清空"})]}),s.jsxs("div",{className:"library-toolbar",children:[s.jsx("span",{children:p?`找到 ${re.length} 个单词`:`共 ${c.length} 个单词`}),s.jsxs("div",{className:"sort-options",children:[s.jsx(Wf,{size:14}),s.jsx("button",{className:g==="newest"?"active":"",onClick:()=>S("newest"),children:"最新"}),s.jsx("button",{className:g==="alphabetical"?"active":"",onClick:()=>S("alphabetical"),children:"A-Z"})]})]}),s.jsx("section",{className:"word-list",children:N?s.jsxs("div",{className:"library-state",children:[s.jsx(uc,{size:24,className:"loading-icon"}),s.jsx("p",{children:"正在读取词库..."})]}):C?s.jsxs("div",{className:"library-state",children:[s.jsx("p",{children:C}),s.jsx("button",{onClick:fe,children:"重新加载"})]}):re.length===0?s.jsxs("div",{className:"library-empty",children:[s.jsx(mt,{size:38,strokeWidth:1.4}),s.jsx("h3",{children:p?"没有找到相关单词":"词库还是空的"}),s.jsx("p",{children:p?"试试其他英文单词或中文关键词":"先去导入单词，建立自己的英语词库吧"})]}):E.map(F=>s.jsxs("article",{className:"word-item",children:[s.jsxs("div",{className:"word-content",children:[s.jsxs("div",{className:"word-title-row",children:[s.jsx("h3",{children:F.word}),F.partOfSpeech&&s.jsx("span",{className:"word-type",children:F.partOfSpeech})]}),F.phonetic&&s.jsx("div",{className:"word-phonetic",children:F.phonetic}),F.meaning&&s.jsx("div",{className:"word-meaning",children:F.meaning}),F.pronunciationHint&&s.jsxs("div",{className:"word-hint",children:["谐音：",F.pronunciationHint]})]}),s.jsxs("div",{className:"word-actions",children:[s.jsx("button",{className:`word-action audio ${$===F.word?"playing":""}`,onClick:()=>M(F),title:"美式发音",children:s.jsx(At,{size:17})}),s.jsx("button",{className:"word-action delete",onClick:()=>O(F.word),disabled:T===F.word,title:"删除单词",children:s.jsx(jc,{size:16})})]})]},F.wordKey))}),!N&&!C&&re.length>0&&L>1&&s.jsxs("div",{className:"library-pagination",children:[s.jsx("button",{disabled:V===1,onClick:()=>A(F=>F-1),children:"上一页"}),s.jsxs("span",{children:["第 ",s.jsx("strong",{children:V})," / ",L," 页"]}),s.jsx("button",{disabled:V===L,onClick:()=>A(F=>F+1),children:"下一页"})]}),s.jsx("style",{children:`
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
      `})]})}function bp({word:u,isImageMode:c,onPronunciation:a,onFlip:p}){function f(g){(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),p())}return s.jsx("div",{className:"study-front",children:s.jsxs("div",{className:"study-front-card",role:"button",tabIndex:0,"aria-label":"点击翻转记忆卡片",onClick:p,onKeyDown:f,children:[c?s.jsxs("div",{className:"study-front-image",children:[s.jsx(Hn,{size:38}),s.jsx("span",{children:"暂无图片"})]}):s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"study-front-word",children:u.word}),s.jsxs("div",{className:"study-front-pronunciation",children:[s.jsx("span",{children:u.phonetic||"暂无音标"}),s.jsx("button",{type:"button",onClick:g=>{g.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:s.jsx(At,{size:21})})]})]}),c&&s.jsx("button",{type:"button",onClick:g=>{g.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:s.jsx(At,{size:21})})]})})}function _p({word:u,isImageMode:c,onPronunciation:a,onFlip:p}){function f(g){(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),p())}return s.jsx("div",{className:"study-back",children:s.jsx("div",{className:"study-back-card",role:"button",tabIndex:0,"aria-label":"点击翻回记忆卡片",onClick:p,onKeyDown:f,children:c?s.jsxs("div",{className:"study-back-word-content",children:[s.jsx("div",{className:"study-back-word",children:u.word}),s.jsx("div",{className:"study-back-phonetic",children:u.phonetic||"暂无音标"}),s.jsx("button",{type:"button",onClick:g=>{g.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:s.jsx(At,{size:21})})]}):s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"study-back-image",children:[s.jsx(Hn,{size:38}),s.jsx("span",{children:"暂无图片"})]}),s.jsx("button",{type:"button",onClick:g=>{g.stopPropagation(),a()},title:"播放美式发音",className:"study-speak-button",children:s.jsx(At,{size:21})})]})})})}function Pp(u){if(!u.config.useDailyTarget)return Math.max(1,u.config.customCount||20);const c=localStorage.getItem("qingxue-daily-target"),a=Number(c);return Number.isFinite(a)&&a>0?a:20}function Lp(u){const c=[...u];for(let a=c.length-1;a>0;a--){const p=Math.floor(Math.random()*(a+1));[c[a],c[p]]=[c[p],c[a]]}return c}function mc(u,c=!1){if(!u)return null;const a=u.split("-").map(Number);if(a.length!==3||a.some(S=>!Number.isFinite(S)))return null;const[p,f,g]=a;return c?new Date(p,f-1,g,23,59,59,999).getTime():new Date(p,f-1,g).getTime()}async function Tp(u){const[c,a]=await Promise.all([Xo(),cp()]),p=Date.now(),f=new Map(a.map(j=>[j.wordKey,j]));let g=c.filter(j=>{if(j.masteryStatus==="familiar")return!1;if(j.masteryStatus==="new")return!0;const C=f.get(j.wordKey);return!C||C.masteryStatus==="familiar"||C.nextReviewAt===null?!1:C.nextReviewAt<=p});if(u.config.source==="categories"){const j=u.config.categoryIds||[];j.length===0?g=[]:g=g.filter(C=>(C.categoryIds||[]).some(w=>j.includes(w)))}if(u.config.source==="recent"){const j=mc(u.config.recentStartDate),C=mc(u.config.recentEndDate,!0);g=g.filter(T=>!(j!==null&&T.createdAt<j||C!==null&&T.createdAt>C)),g.sort((T,W)=>W.createdAt-T.createdAt);const w=u.config.recentFilter==="custom"?u.config.recentCount:Number(u.config.recentFilter);w>0&&(g=g.slice(0,w))}const S={};for(const j of g)j.masteryStatus==="new"?S[j.wordKey]="new":S[j.wordKey]="review";u.config.order==="random"?g=Lp(g):u.config.source!=="recent"&&g.sort((j,C)=>j.createdAt-C.createdAt);const N=Pp(u);return g=g.slice(0,N),{words:g,wordTypes:S,targetCount:N}}async function Dp(){return Cc()}async function Rp(u){const c=await Cc();if(c)return c;const a=await Tp(u);if(a.words.length===0)throw new Error("当前没有可学习的单词，请先添加新单词或等待复习时间到达。");const p={wordKeys:a.words.map(f=>f.wordKey),mode:u.config.mode,source:u.config.source,categoryIds:u.config.categoryIds||[],order:u.config.order,targetCount:a.words.length,wordTypes:Object.fromEntries(a.words.map(f=>[f.wordKey,a.wordTypes[f.wordKey]]))};return mp(p)}async function Mp(u,c){await Ec(u,c)}async function Ip(u,c,a){return hp(u,c,a)}async function hc(u){return gp(u)}async function Ap(u,c){await Ec(u,c)}async function Op(){var a;const u=await Nc();return!(u!=null&&u.completedAt)||!((a=u.wordKeys)!=null&&a.length)?[]:(await Promise.all(u.wordKeys.map(p=>ei(p)))).filter(p=>!!p)}const zc="qingxue-memory-modes",jt=5,bc={mode:"image",source:"all",categoryIds:[],order:"random",useDailyTarget:!0,customCount:20,recentFilter:"20",recentCount:20,recentStartDate:"",recentEndDate:""};function oi(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`mode_${Date.now()}_${Math.random().toString(36).slice(2,10)}`}function Xl(){const u=Date.now();return{id:oi(),name:"默认模式",isDefault:!0,config:{...bc},createdAt:u,updatedAt:u}}function It(u){localStorage.setItem(zc,JSON.stringify(u))}function rn(){const u=localStorage.getItem(zc);if(!u){const c=Xl();return It([c]),[c]}try{const c=JSON.parse(u);if(!Array.isArray(c)||c.length===0){const f=Xl();return It([f]),[f]}let a=!1;const p=c.slice(0,jt).map(f=>{var S;const g=!a&&f.isDefault===!0;return g&&(a=!0),{...f,isDefault:g,config:{...bc,...f.config||{},categoryIds:Array.isArray((S=f.config)==null?void 0:S.categoryIds)?f.config.categoryIds:[]}}});return a||(p[0].isDefault=!0),It(p),p}catch(c){console.error("读取记忆模式失败：",c);const a=Xl();return It([a]),[a]}}function Fp(){const u=rn();return u.find(c=>c.isDefault)||u[0]}function Wp(u,c){const a=rn();if(a.length>=jt)return null;const p=Date.now(),f={id:oi(),name:u.trim()||`记忆模式 ${a.length+1}`,isDefault:!1,config:{...c,categoryIds:[...c.categoryIds]},createdAt:p,updatedAt:p};return It([...a,f]),f}function Up(u,c){const a=rn(),p=a.findIndex(f=>f.id===u);return p===-1?!1:(a[p]={...a[p],name:c.name!==void 0&&c.name.trim()||a[p].name,config:c.config?{...c.config,categoryIds:[...c.config.categoryIds]}:a[p].config,updatedAt:Date.now()},It(a),!0)}function $p(u){const c=rn();if(c.length>=jt)return null;const a=c.find(g=>g.id===u);if(!a)return null;const p=Date.now(),f={id:oi(),name:`${a.name}（副本）`,isDefault:!1,config:{...a.config,categoryIds:[...a.config.categoryIds]},createdAt:p,updatedAt:p};return It([...c,f]),f}function Vp(u){const c=rn();if(!c.some(p=>p.id===u))return!1;const a=c.map(p=>({...p,isDefault:p.id===u}));return It(a),!0}function Hp(u){const c=rn();if(c.length<=1)return!1;const a=c.find(f=>f.id===u);if(!a)return!1;const p=c.filter(f=>f.id!==u);return a.isDefault&&(p[0].isDefault=!0),It(p),!0}function Bp({mode:u,wordKeys:c,onBack:a,onViewWord:p}){const[f,g]=I.useState(null),[S,N]=I.useState([]),[j,C]=I.useState(0),[w,T]=I.useState(!1),[W,$]=I.useState(!0),[G,V]=I.useState(!1),[A,ae]=I.useState(!1),[fe,le]=I.useState(!1),[re,L]=I.useState("");I.useEffect(()=>{let K=!1;async function ie(){try{if($(!0),u==="free"){let je;if(c&&c.length>0?je=(await Promise.all(c.map(xn=>ei(xn)))).filter(xn=>!!xn):je=await Op(),K)return;if(je.length===0)throw new Error("当前没有可以记忆的单词。");g(null),N(je),C(0),T(!1);return}let se=await Dp();if(!se){const je=Fp();if(!je)throw new Error("暂时没有默认记忆模式，请先创建一个记忆模式。");se=await Rp(je)}const ge=await Promise.all(se.wordKeys.map(je=>ei(je)));if(ge.some(je=>!je))throw new Error("部分单词数据不存在，请检查词库。");const pe=ge;if(K)return;g(se),N(pe);const we=Math.min(se.currentIndex,pe.length);C(we),T(!1),we>=pe.length&&(await hc(se.id),K||ae(!0))}catch(se){K||L(se instanceof Error?se.message:"学习内容加载失败")}finally{K||$(!1)}}return ie(),()=>{K=!0}},[]);const E=S[j],M=S.length,O=M>0?Math.min(j/M*100,100):0,F=E&&f?f.answers[E.wordKey]:void 0,H=(f==null?void 0:f.mode)==="image";async function ne(){if(!E)return;const K=()=>{if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const ie=new SpeechSynthesisUtterance(E.word);ie.lang="en-US",ie.rate=.85;const ge=window.speechSynthesis.getVoices().find(pe=>pe.lang==="en-US");ge&&(ie.voice=ge),window.speechSynthesis.speak(ie)};if(E.audioUrl)try{await new Audio(E.audioUrl).play();return}catch{K();return}K()}async function te(K){if(!(!f||!E||G)&&F!==K)try{V(!0);const ie=await Ip(f.id,E.wordKey,K);g(ie);const se=j+1;se>=M?(await hc(f.id),window.dispatchEvent(new Event("qingxue:learning-change")),ae(!0)):(C(se),T(!1))}catch(ie){L(ie instanceof Error?ie.message:"保存学习反馈失败")}finally{V(!1)}}function Te(){if(G)return;const K=j+1;if(K>=M){le(!0);return}C(K),T(!1)}async function De(){if(j<=0||G)return;const K=j-1;if(u==="free"){C(K),T(!1);return}if(f)try{await Mp(f.id,K),C(K),T(!1)}catch{L("返回上一个失败，请重试。")}}function Ce(){T(K=>!K)}async function Me(){if(u==="free"){a();return}if(f)try{await Ap(f.id,j)}catch{L("保存学习进度失败，请稍后重试。");return}a()}function ve(){a()}const z=f?Object.keys(f.answers).length:0,Y=f?Object.values(f.answers).filter(K=>K==="familiar").length:0,U=f?Object.values(f.answers).filter(K=>K==="known").length:0,y=f?Object.values(f.answers).filter(K=>K==="forgotten").length:0,b=f?Object.entries(f.answers).filter(([K])=>f.wordTypes[K]==="new").length:0,ue=f?Object.entries(f.answers).filter(([K])=>f.wordTypes[K]==="review").length:0;return W?s.jsx("div",{className:"study-page study-loading",children:s.jsxs("div",{className:"study-loading-content",children:[s.jsx("div",{className:"study-loading-icon",children:"📖"}),s.jsx("p",{children:"正在准备学习内容..."})]})}):re&&(u==="free"||!f)?s.jsx("div",{className:"study-page study-empty",children:s.jsxs("div",{className:"study-empty-content",children:[s.jsx(mt,{size:36,color:"#a394d5",strokeWidth:1.5}),s.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),s.jsx("p",{className:"study-empty-description",children:re}),s.jsx("button",{onClick:a,className:"study-back-button",children:"返回首页"})]})}):fe?s.jsx("div",{className:"study-page study-completed",children:s.jsxs("div",{className:"study-complete-card",children:[s.jsx("div",{className:"study-complete-icon",children:s.jsx(Xe,{size:34})}),s.jsx("h1",{className:"study-complete-title",children:"自由记忆完成"}),s.jsx("p",{className:"study-complete-description",children:"本次记忆已经结束，继续保持学习习惯。"}),s.jsx("div",{className:"study-stat-grid",children:s.jsxs("div",{className:"study-stat-item",children:[s.jsx("div",{className:"study-stat-number",children:M}),s.jsx("div",{className:"study-stat-label",children:"记忆单词"})]})}),s.jsx("button",{onClick:ve,className:"study-home-button",children:"返回首页"})]})}):A?s.jsx("div",{className:"study-page study-completed",children:s.jsxs("div",{className:"study-complete-card",children:[s.jsx("div",{className:"study-complete-icon",children:s.jsx(Xe,{size:34})}),s.jsx("h1",{className:"study-complete-title",children:"今日学习完成"}),s.jsx("p",{className:"study-complete-description",children:"坚持每天学习，让记忆更加牢固。"}),s.jsxs("div",{className:"study-stat-grid",children:[s.jsxs("div",{className:"study-stat-item",children:[s.jsx("div",{className:"study-stat-number",children:z}),s.jsx("div",{className:"study-stat-label",children:"已反馈单词"})]}),s.jsxs("div",{className:"study-stat-item",children:[s.jsx("div",{className:"study-stat-number",children:M}),s.jsx("div",{className:"study-stat-label",children:"本次学习数量"})]}),s.jsxs("div",{className:"study-stat-item",children:[s.jsx("div",{className:"study-stat-number",children:Y}),s.jsx("div",{className:"study-stat-label",children:"很熟悉"})]}),s.jsxs("div",{className:"study-stat-item",children:[s.jsx("div",{className:"study-stat-number",children:U+y}),s.jsx("div",{className:"study-stat-label",children:"需要继续记忆"})]})]}),s.jsxs("div",{className:"study-complete-detail",children:["新单词 ",b," 个 · 复习单词 ",ue," 个"]}),s.jsx("button",{onClick:ve,className:"study-home-button",children:"返回首页"})]})}):E?s.jsxs("div",{className:"study-page study-layout",children:[s.jsx("header",{className:"study-fixed-header",children:s.jsxs("div",{className:"study-fixed-header-inner",children:[s.jsxs("div",{className:"study-toolbar",children:[s.jsxs("button",{type:"button",onClick:Me,className:"study-toolbar-back",disabled:G,children:[s.jsx($f,{size:20}),s.jsx("span",{children:"返回"})]}),s.jsxs("div",{className:"study-toolbar-progress",children:[s.jsx("span",{className:"study-toolbar-current",children:Math.min(j+1,M)}),s.jsx("span",{className:"study-toolbar-separator",children:"/"}),s.jsx("span",{className:"study-toolbar-total",children:M})]}),s.jsx("button",{type:"button",onClick:De,disabled:j===0||G,className:"study-toolbar-previous",children:"上一个"})]}),s.jsx("div",{className:"study-progress",children:s.jsx("div",{className:"study-progress-inner",style:{width:`${O}%`}})})]})}),s.jsx("div",{className:"study-detail-toolbar",children:s.jsx("button",{type:"button",className:"study-detail-button",onClick:()=>p(E),title:"查看单词详情","aria-label":"查看单词详情",children:s.jsx(wc,{size:19})})}),s.jsx("main",{className:"study-main study-middle",children:s.jsx("div",{className:"study-content",children:s.jsx("div",{className:"study-flip-container",children:s.jsxs("div",{className:`study-flip-inner ${w?"is-flipped":""}`,children:[s.jsx("div",{className:"study-flip-face study-flip-front",children:s.jsx(bp,{word:E,isImageMode:H,onPronunciation:ne,onFlip:Ce})}),s.jsx("div",{className:"study-flip-face study-flip-back",children:s.jsx(_p,{word:E,isImageMode:H,onPronunciation:ne,onFlip:Ce})})]})})})}),!w&&s.jsx("footer",{className:"study-fixed-footer",children:s.jsx("div",{className:"study-footer-inner",children:u==="free"?s.jsx("button",{type:"button",onClick:Te,disabled:G,className:"study-rating-button",style:{width:"100%"},children:"下一个"}):s.jsxs("div",{className:"study-rating-grid",children:[s.jsx("button",{type:"button",onClick:()=>te("familiar"),disabled:G,className:"study-rating-button",children:"很熟悉"}),s.jsx("button",{type:"button",onClick:()=>te("known"),disabled:G,className:"study-rating-button",children:"认识"}),s.jsx("button",{type:"button",onClick:()=>te("forgotten"),disabled:G,className:"study-rating-button",children:"不认识"})]})})}),re&&s.jsxs("div",{className:"study-error-toast",children:[s.jsx("span",{children:re}),s.jsx("button",{onClick:()=>L(""),children:"关闭"})]})]}):s.jsx("div",{className:"study-page study-empty",children:s.jsxs("div",{className:"study-empty-content",children:[s.jsx(mt,{size:36,color:"#a394d5",strokeWidth:1.5}),s.jsx("div",{className:"study-empty-title",children:"暂时没有学习内容"}),s.jsx("p",{className:"study-empty-description",children:"请先添加新单词，或等待复习时间到达"}),s.jsx("button",{onClick:a,className:"study-back-button",children:"返回首页"})]})})}function Kp({onBack:u,onCreate:c,onEdit:a}){const[p,f]=I.useState([]),g=()=>{f(rn())};I.useEffect(()=>{g()},[]);const S=w=>{Vp(w)&&g()},N=w=>{if(p.length>=jt){window.alert("最多只能保存 5 个记忆模式，请先删除一个模式。");return}$p(w)&&g()},j=w=>{if(p.length<=1){window.alert("至少需要保留一个记忆模式。");return}if(!window.confirm(`确定删除「${w.name}」吗？删除后无法恢复。`))return;Hp(w.id)&&g()},C=w=>{const T=w.config;return T.source==="all"?"全部词库":T.source==="categories"?`选择分类 · ${T.categoryIds.length} 个`:T.source==="recent"?"最近新增":"未设置"};return s.jsxs("div",{className:"memory-management-page",children:[s.jsxs("header",{className:"memory-header",children:[s.jsx("button",{className:"memory-back-button",onClick:u,children:s.jsx(Mr,{size:19})}),s.jsxs("div",{children:[s.jsx("h1",{children:"记忆管理"}),s.jsx("p",{children:"管理不同场景下的单词记忆方式"})]})]}),s.jsxs("div",{className:"memory-count-card",children:[s.jsx("div",{className:"memory-count-icon",children:s.jsx(Gl,{size:22})}),s.jsxs("div",{className:"memory-count-info",children:[s.jsx("strong",{children:"我的记忆模式"}),s.jsx("span",{children:"可以根据不同学习目标创建专属模式"})]}),s.jsxs("div",{className:"memory-count-number",children:[s.jsx("strong",{children:p.length}),s.jsxs("span",{children:[" / ",jt]})]})]}),s.jsxs("div",{className:"memory-list-heading",children:[s.jsx("h2",{children:"已保存的模式"}),s.jsxs("span",{children:[p.length," 个模式"]})]}),s.jsx("div",{className:"memory-mode-list",children:p.map(w=>s.jsxs("section",{className:`memory-mode-card ${w.isDefault?"default-mode":""}`,children:[s.jsxs("div",{className:"memory-mode-top",children:[s.jsxs("div",{className:"memory-mode-title",children:[s.jsx("div",{className:"memory-mode-icon",children:s.jsx(Gl,{size:19})}),s.jsxs("div",{children:[s.jsx("h3",{children:w.name}),w.isDefault&&s.jsxs("span",{className:"default-label",children:[s.jsx(Xe,{size:12}),"当前默认模式"]})]})]}),!w.isDefault&&s.jsxs("button",{className:"set-default-button",onClick:()=>S(w.id),children:[s.jsx(Yf,{size:14}),"设为默认"]})]}),s.jsxs("div",{className:"memory-mode-details",children:[s.jsxs("div",{className:"memory-detail-item",children:[s.jsx(mt,{size:14}),s.jsx("span",{children:C(w)})]}),s.jsxs("div",{className:"memory-detail-item",children:[w.config.mode==="image"?s.jsx(Hn,{size:14}):s.jsx(vc,{size:14}),s.jsx("span",{children:w.config.mode==="image"?"图片记忆":"英文记忆"})]}),s.jsxs("div",{className:"memory-detail-item",children:[w.config.order==="random"?s.jsx(Jl,{size:14}):s.jsx(kc,{size:14}),s.jsx("span",{children:w.config.order==="random"?"随机学习":"顺序学习"})]}),s.jsxs("div",{className:"memory-detail-item",children:[s.jsx(Xe,{size:14}),s.jsx("span",{children:w.config.useDailyTarget?"跟随每日目标":`自定义 ${w.config.customCount} 个`})]})]}),w.config.source==="recent"&&s.jsx("div",{className:"memory-recent-info",children:w.config.recentStartDate||w.config.recentEndDate?`日期范围：${w.config.recentStartDate||"不限"} 至 ${w.config.recentEndDate||"不限"}`:`最近新增 ${w.config.recentCount} 个单词`}),s.jsxs("div",{className:"memory-mode-actions",children:[s.jsxs("button",{onClick:()=>a(w),children:[s.jsx(qf,{size:15}),"编辑"]}),s.jsxs("button",{onClick:()=>N(w.id),disabled:p.length>=jt,children:[s.jsx(Vf,{size:15}),"复制"]}),s.jsxs("button",{className:"delete-mode-button",onClick:()=>j(w),disabled:p.length<=1,children:[s.jsx(jc,{size:15}),"删除"]})]})]},w.id))}),s.jsxs("button",{className:"create-memory-button",onClick:c,disabled:p.length>=jt,children:[s.jsx(Rr,{size:19}),p.length>=jt?"已达到 5 个模式上限":"新建记忆模式"]}),s.jsx("p",{className:"memory-bottom-tip",children:"每个记忆模式都可以独立设置学习范围、记忆方式和学习数量。"}),s.jsx("style",{children:`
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
      `})]})}function qp({word:u,onBack:c}){function a(){if(u.audioUrl){new Audio(u.audioUrl).play().catch(()=>{p()});return}p()}function p(){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const f=new SpeechSynthesisUtterance(u.word);f.lang="en-US",f.rate=.85;const S=window.speechSynthesis.getVoices().find(N=>N.lang==="en-US");S&&(f.voice=S),window.speechSynthesis.speak(f)}return s.jsxs("div",{className:"word-detail-page",children:[s.jsxs("header",{className:"word-detail-header",children:[s.jsxs("button",{type:"button",className:"word-detail-back",onClick:c,children:[s.jsx(Mr,{size:20}),s.jsx("span",{children:"返回"})]}),s.jsx("h2",{children:"单词详情"})]}),s.jsxs("main",{className:"word-detail-content",children:[s.jsxs("section",{className:"word-detail-hero",children:[s.jsx("h1",{children:u.word}),s.jsx("p",{className:"word-detail-phonetic",children:u.phonetic||"暂无音标"}),s.jsxs("button",{type:"button",className:"word-detail-audio",onClick:a,children:[s.jsx(At,{size:19}),s.jsx("span",{children:"美式发音"})]})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsx("h3",{children:"图片记忆"}),s.jsxs("div",{className:"word-detail-image-placeholder",children:[s.jsx(Hn,{size:36}),s.jsx("span",{children:"暂无图片"})]})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsx("h3",{children:"单词释义"}),s.jsxs("div",{className:"word-detail-meaning",children:[u.partOfSpeech&&s.jsx("span",{className:"word-detail-pos",children:u.partOfSpeech}),s.jsx("p",{children:u.meaning||"暂无释义"})]})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsxs("h3",{children:[s.jsx(mt,{size:17}),"常用例句"]}),s.jsxs("div",{className:"word-detail-example",children:[s.jsx("p",{children:u.example||"暂无例句"}),u.exampleTranslation&&s.jsx("p",{className:"word-detail-translation",children:u.exampleTranslation})]})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsx("h3",{children:"中文谐音"}),s.jsx("div",{className:"word-detail-info",children:u.pronunciationHint||"还没有录入中文谐音"})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsxs("h3",{children:[s.jsx(wc,{size:17}),"记忆提示"]}),s.jsx("div",{className:"word-detail-info",children:u.visualHint||"还没有录入记忆提示"})]}),s.jsxs("section",{className:"word-detail-section",children:[s.jsxs("h3",{children:[s.jsx(Xf,{size:17}),"我的备注"]}),s.jsx("div",{className:"word-detail-info",children:u.notes||"还没有添加备注"})]})]})]})}const Qp=async(u,c)=>{const a=c?await pp(u,c):await ip(u);return a!=="exists"&&window.dispatchEvent(new Event("qingxue:words-change")),a};async function Yp(u){var a,p,f;const c=u.trim().toLowerCase();if(!c)return null;try{const g=["https://api.opendictionary.dev/api/v2/entries/en/","https://api.dictionaryapi.dev/api/v2/entries/en/"];let S=null;for(const L of g)try{const E=await fetch(`${L}${encodeURIComponent(c)}`);if(!E.ok){console.warn("词典查询失败，尝试下一个词典：",L);continue}const M=await E.json();if(Array.isArray(M)&&M.length>0){S=M;break}}catch(E){console.warn("词典接口连接失败：",L,E)}if(!S)throw new Error("两个免费词典都没有查询到这个单词");const N=S[0];if(!N)return null;const j=N.phonetics||[],C=N.phonetic||((a=j.find(L=>L.text))==null?void 0:a.text)||"",w=j.find(L=>L.audio?/(?:-|\/|_)us(?:[._/?-]|$)/i.test(L.audio):!1),T=(w==null?void 0:w.audio)||"",W=T?T.startsWith("//")?`https:${T}`:T:void 0,$=(p=N.meanings)==null?void 0:p[0],G=(f=$==null?void 0:$.definitions)==null?void 0:f[0],V=(G==null?void 0:G.definition)||"",A=(G==null?void 0:G.example)||"",ae=($==null?void 0:$.partOfSpeech)||"";async function fe(L){var E;if(!L)return"";try{const M=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(L)}&langpair=en|zh-CN`,O=await fetch(M);if(!O.ok)throw new Error("翻译服务请求失败");const F=await O.json();if(F.responseStatus!==200)throw new Error("翻译服务暂时不可用");return((E=F.responseData)==null?void 0:E.translatedText)||L}catch(M){return console.warn("中文翻译失败，暂时显示英文原文：",M),L}}const[le,re]=await Promise.all([fe(V),fe(A)]);return{word:N.word||c,phonetic:C,meaning:le,partOfSpeech:ae,example:A,exampleTranslation:re,audioUrl:W}}catch(g){return console.error("单词查询失败：",g),null}}function Xp(){const[u,c]=I.useState("home"),[a,p]=I.useState("formal"),[f,g]=I.useState(null),[S,N]=I.useState("home"),j=(H,ne)=>{g(H),N(ne),c("wordDetail")},C=()=>{c(S)},[w,T]=I.useState(null),[W,$]=I.useState(null),[G,V]=I.useState("home"),[A,ae]=I.useState(null),fe=H=>{H==="categories"&&$(null),c(H)},le=async()=>{try{const H=await lp();p(H?"free":"formal"),c("learning")}catch(H){console.error("进入学习页面失败：",H),window.alert("暂时无法进入学习，请稍后重试。")}},re=(H,ne)=>{V(H),ae(ne||null),$(ne||null),c("import")},L=()=>{$(null)},E=()=>{$(A),c(G)},M=()=>{if(rn().length>=jt){window.alert(`最多只能创建 ${jt} 个记忆模式`);return}T(null),c("study")},O=H=>{T(H),c("study")},F=(H,ne)=>{if(w){if(!Up(w.id,{name:H,config:ne})){window.alert("保存失败，请重新尝试");return}}else if(!Wp(H,ne)){window.alert(`最多只能创建 ${jt} 个记忆模式`);return}T(null),c("memoryManagement")};return I.useEffect(()=>{const H=ne=>{const te=ne.detail;te&&(te==="categories"&&$(null),c(te))};return window.addEventListener("qingxue:navigate",H),()=>{window.removeEventListener("qingxue:navigate",H)}},[]),s.jsxs(Jf,{activePage:u,onNavigate:fe,showMobileNav:u==="home"||u==="library"||u==="settings"||u==="categories"&&!W,children:[u==="home"&&s.jsx(yp,{onNavigate:H=>{H==="import"?re("home"):H==="learning"?le():fe(H)}}),u==="categories"&&(W?s.jsx(jp,{categoryId:W,onBack:L,onImport:()=>re("categories",W)}):s.jsx(wp,{onOpenCategory:H=>{$(H)}})),u==="study"&&s.jsx(Np,{onBack:()=>{T(null),c("memoryManagement")},initialMode:w,onSave:F}),(u==="learning"||u==="wordDetail"&&S==="learning")&&s.jsx(Bp,{mode:a,onBack:()=>fe("home"),onViewWord:H=>j(H,"learning")}),u==="settings"&&s.jsx(Cp,{}),u==="memoryManagement"&&s.jsx(Kp,{onBack:()=>fe("settings"),onCreate:M,onEdit:O}),u==="import"&&s.jsx(Ep,{onBack:E,onLookup:Yp,onAddWord:Qp,categoryId:A||void 0}),u==="library"&&s.jsx(zp,{onImport:()=>re("library")}),u==="wordDetail"&&f&&s.jsx("div",{className:"word-detail-overlay",children:s.jsx(qp,{word:f,onBack:C})})]})}If.createRoot(document.getElementById("root")).render(s.jsx(_f.StrictMode,{children:s.jsx(Xp,{})}));
